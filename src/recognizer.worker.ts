// TinyASR single-thread WebAssembly, file API. The worker holds just one language.
type Engine = Record<string, (...args: number[]) => number> & { memory: WebAssembly.Memory };
let x: Engine, model: number, language: string;
const scope = self as unknown as { postMessage: (msg: object) => void; onmessage: (e: MessageEvent) => void };
const memory = () => new Uint8Array(x.memory.buffer);
const decoder = new TextDecoder();
function read(p: number) {
  if (!p) return "";
  const bytes = memory();
  return decoder.decode(bytes.subarray(p, bytes.indexOf(0, p)));
}
function put(bytes: Uint8Array) {
  const p = x.tinyasr_alloc(bytes.length);
  memory().set(bytes, p);
  return p;
}
async function get(name: string) {
  const res = await fetch("/voice/" + name);
  if (!res.ok || !res.body) throw Error("Download failed");
  if (!name.endsWith(".gz")) return new Uint8Array(await res.arrayBuffer());
  const data = new Uint8Array(await res.arrayBuffer());
  if (data[0] !== 31 || data[1] !== 139) return data;
  const stream = new Blob([data]).stream().pipeThrough(new DecompressionStream("gzip"));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}
async function load(lang: string) {
  language = lang;
  const [wasm, vad, asr] = await Promise.all([
    get("tinyasr.wasm"),
    get("silero_vad.onnx.gz"),
    get(lang === "hi" ? "hi-mr-ur.tzf.gz" : "en-ru-uk.tzf.gz"),
  ]);
  const engine = await WebAssembly.instantiate(wasm, { env: { now: () => performance.now() / 1000 } });
  x = engine.instance.exports as unknown as Engine;
  const a = put(asr),
    v = put(vad),
    error = put(new Uint8Array(512));
  model = x.tinyasr_load(a, asr.length, v, vad.length, error, 512);
  if (!model) throw Error(read(error));
  x.tinyasr_dealloc(a, asr.length);
  x.tinyasr_dealloc(v, vad.length);
  x.tinyasr_dealloc(error, 512);
}
function recognize(audio: Float32Array) {
  const lang = new TextEncoder().encode(language + "\0");
  const name = put(lang),
    error = put(new Uint8Array(512));
  const f = x.tinyasr_file_new(model, name, 1, error, 512);
  if (!f) throw Error(read(error));
  x.tinyasr_dealloc(name, lang.length);
  x.tinyasr_dealloc(error, 512);
  let text = "";
  function drain() {
    for (let r = x.tinyasr_file_next(f); r; r = x.tinyasr_file_next(f)) {
      for (const w of JSON.parse(read(r))) text += (w.join ? "" : " ") + w.text;
    }
  }
  try {
    for (let i = 0; i < audio.length; i += 80000) {
      const chunk = audio.subarray(i, i + 80000);
      const pcm = put(new Uint8Array(chunk.buffer, chunk.byteOffset, chunk.byteLength));
      x.tinyasr_file_push(f, pcm, chunk.length);
      x.tinyasr_dealloc(pcm, chunk.byteLength);
      drain();
    }
    x.tinyasr_file_finish(f);
    drain();
    return text.trim();
  } finally {
    x.tinyasr_file_free(f);
  }
}
scope.onmessage = async ({ data }) => {
  try {
    if (data.lang) {
      await load(data.lang);
      scope.postMessage({ ready: true });
    } else scope.postMessage({ text: recognize(data.audio) });
  } catch {
    scope.postMessage({ error: true });
  }
};
export {};
