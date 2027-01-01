import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, ArrowUp, Mic, LoaderCircle, Square, Volume2, VolumeX, X } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import { type Language, type Reply, respond } from "@/assistant";

type Phase = "idle" | "loading" | "permission" | "listening" | "thinking";
const examples = {
  en: ["Show projects", "What is WordBlitz?", "Open résumé", "What is Synapse?"],
  hi: ["प्रोजेक्ट दिखाओ", "WordBlitz क्या है?", "रिज़्यूमे खोलो", "Synapse क्या है?"],
};

export default function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [language, setLanguage] = useState<Language>("en");
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="ask-trigger" title="Ask about my work" aria-label="Open voice assistant">
        <Mic />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="ask-shade" />
        <Dialog.Content
          className="ask-panel"
          data-lenis-prevent=""
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            (e.currentTarget as HTMLElement)?.focus();
          }}
        >
          <Conversation
            key={language}
            lang={language}
            onLanguage={setLanguage}
            close={() => setOpen(false)}
          />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Conversation({
  lang,
  onLanguage,
  close,
}: {
  lang: Language;
  onLanguage: (value: Language) => void;
  close: () => void;
}) {
  const hi = lang === "hi";
  const [phase, setPhase] = useState<Phase>("idle");
  const [draft, setDraft] = useState("");
  const [question, setQuestion] = useState("");
  const [reply, setReply] = useState<Reply>();
  const [error, setError] = useState("");
  const [speak, setSpeak] = useState(true);
  const [ready, setReady] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const alive = useRef(true);
  const worker = useRef<Worker>();
  const timer = useRef<number>();
  const rec = useRef<MediaRecorder>();
  const stream = useRef<MediaStream>();
  const utterance = useRef<SpeechSynthesisUtterance>();
  const request = useRef(0);
  const voiceEnabled = useRef(true);

  function stopMic() {
    window.clearTimeout(timer.current);
    if (rec.current?.state === "recording") rec.current.stop();
    stream.current?.getTracks().forEach((t) => t.stop());
    stream.current = undefined;
  }
  function quiet() {
    if (utterance.current) {
      utterance.current.onend = null;
      utterance.current.onerror = null;
      window.speechSynthesis?.cancel();
      utterance.current = undefined;
    }
  }
  useEffect(() => {
    alive.current = true;
    window.speechSynthesis?.getVoices();
    return () => {
      alive.current = false;
      stopMic();
      worker.current?.terminate();
      quiet();
    };
  }, []);
  function say(answer: string) {
    quiet();
    const synth = window.speechSynthesis;
    if (!synth) {
      setError(hi ? "इस ब्राउज़र में आवाज़ उपलब्ध नहीं है।" : "Speech is unavailable in this browser.");
      return;
    }
    const voices = synth.getVoices().filter((v) => v.lang.toLowerCase().startsWith(lang));
    const voice = voices.find((v) => v.localService) ?? voices[0];
    if (!voice && synth.getVoices().length) {
      setError(
        hi ? "इस डिवाइस पर हिंदी आवाज़ उपलब्ध नहीं है।" : "An English voice is unavailable on this device.",
      );
      return;
    }
    const u = new SpeechSynthesisUtterance(answer);
    if (voice) u.voice = voice;
    u.lang = voice?.lang ?? (hi ? "hi-IN" : "en-IN");
    u.onend = () => setSpeaking(false);
    u.onerror = () => {
      setSpeaking(false);
      setError(hi ? "आवाज़ नहीं चल सकी।" : "Audio unavailable. Read the answer above.");
    };
    utterance.current = u;
    setSpeaking(true);
    synth.speak(u);
  }
  function ask(value: string) {
    const q = value.trim();
    if (!q) return;
    quiet();
    setSpeaking(false);
    setError("");
    setQuestion(q);
    setDraft("");
    const result = respond(q, lang);
    setReply(result);
    if (result.go && result.href) {
      close();
      const dest = new URL(result.href, window.location.origin);
      if (location.pathname === dest.pathname && dest.hash) {
        const target = document.getElementById(dest.hash.slice(1));
        window.history.pushState(null, "", result.href);
        requestAnimationFrame(() => target?.scrollIntoView());
      } else location.assign(dest.href);
    } else if (voiceEnabled.current) say(result.text);
  }
  function submit(e: FormEvent) {
    e.preventDefault();
    if (phase === "idle") ask(draft);
  }
  function fail(msg: string) {
    if (!alive.current) return;
    request.current++;
    stopMic();
    worker.current?.terminate();
    worker.current = undefined;
    setReady(false);
    setPhase("idle");
    setError(msg);
  }
  const problem = hi
    ? "आवाज़ पहचानने में दिक्कत आई। लिखकर भी पूछ सकते हैं।"
    : "Couldn’t recognize audio. Try again or type below.";
  async function listen() {
    if (phase === "listening") {
      stopMic();
      return;
    }
    if (phase !== "idle") return;
    quiet();
    setSpeaking(false);
    setError("");
    setReply(undefined);
    setQuestion("");
    if (
      !navigator.mediaDevices?.getUserMedia ||
      !window.MediaRecorder ||
      !window.Worker ||
      !window.DecompressionStream
    ) {
      setError(
        hi
          ? "माइक के लिए HTTPS और नया ब्राउज़र चाहिए।"
          : "Voice needs HTTPS and a modern browser. You can still type.",
      );
      return;
    }
    const id = ++request.current;
    const current = () => alive.current && id === request.current;
    async function record() {
      if (!current()) return;
      setPhase("permission");
      try {
        const input = await navigator.mediaDevices.getUserMedia({
          audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true },
        });
        if (!current()) {
          input.getTracks().forEach((t) => t.stop());
          return;
        }
        stream.current = input;
        const capture = new MediaRecorder(input);
        rec.current = capture;
        const parts: Blob[] = [];
        capture.ondataavailable = (e) => {
          if (e.data.size) parts.push(e.data);
        };
        capture.onerror = () => {
          if (current()) fail(problem);
        };
        capture.onstop = async () => {
          if (!current()) return;
          input.getTracks().forEach((t) => t.stop());
          window.clearTimeout(timer.current);
          setPhase("thinking");
          try {
            const audio = await new OfflineAudioContext(1, 1, 16000).decodeAudioData(
              await new Blob(parts, { type: capture.mimeType }).arrayBuffer(),
            );
            if (!current()) return;
            const samples = audio.getChannelData(0).slice(0, 16000 * 12);
            worker.current?.postMessage({ audio: samples }, [samples.buffer]);
          } catch {
            if (current()) fail(problem);
          }
        };
        capture.start();
        setPhase("listening");
        timer.current = window.setTimeout(stopMic, 8000);
      } catch {
        if (current()) {
          stopMic();
          setPhase("idle");
          setError(
            hi ? "माइक की अनुमति जाँचें या लिखकर पूछें।" : "Check microphone access or type your question below.",
          );
        }
      }
    }
    try {
      const w =
        worker.current ?? new Worker(new URL("../recognizer.worker.ts", import.meta.url), { type: "module" });
      worker.current = w;
      w.onerror = () => {
        if (current()) fail(problem);
      };
      w.onmessage = ({ data }) => {
        if (!current()) return;
        if (data.error) {
          fail(
            hi
              ? "स्पीच मॉडल शुरू नहीं हुआ। फिर कोशिश करें।"
              : "Speech model unavailable. Check your connection or type below.",
          );
          return;
        }
        if (data.ready) {
          setReady(true);
          void record();
          return;
        }
        setPhase("idle");
        if (data.text) ask(data.text);
        else setError(hi ? "सुनाई नहीं दिया। फिर से बोलें।" : "No speech detected. Try again.");
      };
      if (ready) await record();
      else {
        setPhase("loading");
        w.postMessage({ lang });
      }
    } catch {
      fail(problem);
    }
  }
  const labels = {
    idle: hi ? "बोलने के लिए दबाएँ" : "Tap to speak",
    loading: hi ? "स्पीच मॉडल लोड हो रहा है…" : "Loading the speech model…",
    permission: hi ? "माइक की अनुमति दें" : "Waiting for microphone access",
    listening: hi ? "सुन रहा हूँ। रोकने के लिए दबाएँ।" : "Listening… tap to finish",
    thinking: hi ? "समझ रहा हूँ…" : "Recognizing speech…",
  };
  const busy = phase !== "idle";
  return (
    <div lang={hi ? "hi" : "en"}>
      <div className="ask-top">
        <img src="/mascot.webp" alt="" width="42" height="42" />
        <Dialog.Title>{hi ? "पोर्टफोलियो से पूछें" : "Ask my portfolio"}</Dialog.Title>
        <button
          className="ask-icon"
          aria-label="Spoken answers"
          aria-pressed={speak}
          onClick={() => {
            quiet();
            setSpeaking(false);
            voiceEnabled.current = !speak;
            setSpeak(!speak);
          }}
        >
          {speak ? <Volume2 /> : <VolumeX />}
        </button>
        <Dialog.Close className="ask-icon" aria-label="Close assistant">
          <X />
        </Dialog.Close>
      </div>
      <Dialog.Description className="ask-desc">
        {hi
          ? "मेरे प्रोजेक्ट के बारे में पूछें या किसी पेज का नाम बोलें।"
          : "Ask about a project or tell me where to take you."}
      </Dialog.Description>
      <div className="ask-lang" role="group" aria-label="Recognition language">
        <button aria-pressed={!hi} onClick={() => onLanguage("en")}>
          English
        </button>
        <button aria-pressed={hi} onClick={() => onLanguage("hi")}>
          हिन्दी
        </button>
      </div>
      <button className={"ask-mic " + phase} disabled={busy && phase !== "listening"} onClick={listen}>
        <span>
          {phase === "idle" ? (
            <Mic />
          ) : phase === "listening" ? (
            <Square fill="currentColor" />
          ) : (
            <LoaderCircle className="animate-spin" />
          )}
        </span>
        <b aria-live="polite">{labels[phase]}</b>
      </button>
      {busy && phase !== "listening" && (
        <button className="ask-abort" onClick={() => fail("")}>
          {hi ? "रद्द करें" : "Cancel"}
        </button>
      )}
      <div aria-live="polite">
        {reply && (
          <div className="ask-answer">
            <small>{question}</small>
            <p>{reply.text}</p>
            <div>
              {reply.href && (
                <a href={reply.href} onClick={close}>
                  {reply.label}
                  <ArrowUpRight />
                </a>
              )}
              <button
                onClick={() => {
                  if (speaking) {
                    quiet();
                    setSpeaking(false);
                  } else say(reply.text);
                }}
              >
                {speaking ? (hi ? "रोकें" : "Stop audio") : hi ? "सुनें" : "Read aloud"}
              </button>
            </div>
          </div>
        )}
        {error && <p className="ask-error">{error}</p>}
      </div>
      {!busy && (
        <div className="ask-prompts">
          {examples[lang].map((q) => (
            <button key={q} onClick={() => ask(q)}>
              {q}
            </button>
          ))}
        </div>
      )}
      <form className="ask-form" onSubmit={submit}>
        <input
          value={draft}
          maxLength={180}
          disabled={busy}
          onChange={(e) => setDraft(e.target.value)}
          aria-label="Ask a question"
          placeholder={hi ? "अपना सवाल लिखें…" : "Or type a question…"}
        />
        <button disabled={!draft.trim() || busy} aria-label="Submit question">
          <ArrowUp />
        </button>
      </form>
      <p className="ask-note">
        {hi ? "ऑडियो इसी डिवाइस पर रहता है।" : "Audio stays on this device."}{" "}
        {ready ? "TinyASR" : hi ? "पहली बार लगभग 33 MiB डाउनलोड।" : "First mic use downloads about 35 MiB."}
      </p>
    </div>
  );
}
