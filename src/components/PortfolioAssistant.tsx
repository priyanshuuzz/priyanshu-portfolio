import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  ArrowUp,
  ArrowLeft,
  ArrowRight,
  LoaderCircle,
  Square,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import { projects, projectPath } from "@/portfolio";
import { type Language, type Reply, respond, introduction, tour } from "@/assistant";

import FairyTrigger from "./FairyTrigger";
import Pip from "./Pip";
import "./pip.css";

type Phase = "idle" | "permission" | "listening" | "thinking";
function supportsVoice() {
  return !!(
    navigator.mediaDevices?.getUserMedia &&
    window.MediaRecorder &&
    window.Worker &&
    window.DecompressionStream &&
    window.TransformStream &&
    window.OfflineAudioContext
  );
}
function allowWarmup() {
  const net = (
    navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string; type?: string } }
  ).connection;
  return !net?.saveData && net?.type !== "cellular" && !/2g|3g/.test(net?.effectiveType ?? "");
}
const examples = {
  en: ["Give me a tour", "Open passport", "Play WordBlitz", "Open résumé"],
  hi: ["टूर दिखाओ", "पासपोर्ट खोलो", "गेम खेलो", "रिज़्यूमे खोलो"],
};

export default function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [language, setLanguage] = useState<Language>("en");
  const [speak, setSpeak] = useState(true);
  const [startTour, setStartTour] = useState(false);
  useEffect(() => {
    try {
      setLanguage(sessionStorage.getItem("pip-lang") === "hi" ? "hi" : "en");
      setSpeak(sessionStorage.getItem("pip-speak") !== "off");
    } catch {
      /* Storage is optional. */
    }
    if (location.pathname !== "/" || location.hash !== "#tour") return;
    history.replaceState(null, "", location.pathname + location.search);
    setStartTour(true);
    setOpen(true);
  }, []);
  function remember(lang: Language, sound: boolean) {
    setLanguage(lang);
    setSpeak(sound);
    try {
      sessionStorage.setItem("pip-lang", lang);
      sessionStorage.setItem("pip-speak", sound ? "on" : "off");
    } catch {
      /* Keep preferences in memory when storage is disabled. */
    }
  }
  return (
    <Dialog.Root
      modal={false}
      open={open}
      onOpenChange={(value) => {
        setOpen(value);
        if (!value) setStartTour(false);
      }}
    >
      <FairyTrigger open={open} />
      <Dialog.Portal>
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
            onLanguage={(lang) => remember(lang, speak)}
            speak={speak}
            setSpeak={(sound) => remember(language, sound)}
            startTour={startTour}
            close={() => {
              setOpen(false);
              setStartTour(false);
            }}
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
  speak,
  setSpeak,
  startTour,
}: {
  speak: boolean;
  setSpeak: (value: boolean) => void;
  startTour: boolean;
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
  const [step, setStep] = useState<number | null>(startTour ? 0 : null);
  const stop = step === null ? null : tour[step];
  const [progress, setProgress] = useState<number | null>(null);
  const ready = progress === 100;
  const prepare = useCallback(() => {
    if (worker.current) return worker.current;
    const w = new Worker(new URL("../recognizer.worker.ts", import.meta.url), { type: "module" });
    worker.current = w;
    setProgress(0);
    w.onmessage = ({ data }) => {
      if (!alive.current || worker.current !== w) return;
      if (data.error) {
        w.terminate();
        worker.current = undefined;
        setProgress(null);
      } else if (data.ready) setProgress(100);
      else if (typeof data.progress === "number") setProgress(data.progress);
    };
    w.onerror = () => {
      if (worker.current !== w) return;
      w.terminate();
      worker.current = undefined;
      setProgress(null);
    };
    w.postMessage({ lang });
    return w;
  }, [lang]);
  const [speaking, setSpeaking] = useState(false);
  const alive = useRef(true);
  const worker = useRef<Worker>();
  const timer = useRef<number>();
  const rec = useRef<MediaRecorder>();
  const stream = useRef<MediaStream>();
  const utterance = useRef<SpeechSynthesisUtterance>();
  const request = useRef(0);
  const voiceEnabled = useRef(speak);

  function stopMic() {
    window.clearTimeout(timer.current);
    if (rec.current?.state === "recording") rec.current.stop();
    stream.current?.getTracks().forEach((t) => t.stop());
    stream.current = undefined;
  }
  const quiet = useCallback(() => {
    if (utterance.current) {
      utterance.current.onend = null;
      utterance.current.onerror = null;
      window.speechSynthesis?.cancel();
      utterance.current = undefined;
    }
  }, []);
  const say = useCallback(
    (answer: string) => {
      quiet();
      const synth = window.speechSynthesis;
      if (!synth) {
        setError(hi ? "इस ब्राउज़र में आवाज़ उपलब्ध नहीं है।" : "Speech is unavailable in this browser.");
        return;
      }
      const voices = synth.getVoices().filter((v) => v.lang.toLowerCase().startsWith(lang));
      const voice =
        voices.find((v) => /Zira|Sonia|Swara|Heera|Samantha|Veena|Google UK English Female/i.test(v.name)) ??
        voices.find((v) => v.localService) ??
        voices[0];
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
    },
    [hi, lang, quiet],
  );
  useEffect(() => {
    alive.current = true;
    if (voiceEnabled.current) say(startTour ? (hi ? tour[0].hindi : tour[0].text) : introduction(lang));
    // Only prepare recognition after Pip opens. Never request a microphone here.
    const warmup = window.setTimeout(() => {
      if (!startTour && !request.current && supportsVoice() && allowWarmup()) {
        try {
          prepare();
        } catch {
          setProgress(null);
        }
      }
    }, 600);
    return () => {
      window.clearTimeout(warmup);
      alive.current = false;
      stopMic();
      worker.current?.terminate();
      worker.current = undefined;
      quiet();
    };
  }, [hi, lang, quiet, say, startTour, prepare]);
  function visit(index: number) {
    if (location.pathname !== "/") {
      location.assign("/#tour");
      return;
    }
    const item = tour[index];
    request.current++;
    setStep(index);
    setError("");
    setReply(undefined);
    quiet();
    setSpeaking(false);
    document.getElementById(item.id)?.scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
    if (voiceEnabled.current) say(hi ? item.hindi : item.text);
  }
  function ask(value: string) {
    const q = value.trim();
    if (!q) return;
    request.current++;
    quiet();
    setSpeaking(false);
    setError("");
    setQuestion(q);
    setDraft("");
    const project = projects.find((p) => projectPath(p) === location.pathname);
    const context = project && /this project|इस प्रोजेक्ट/i.test(q) ? q + " " + project.title : q;
    const result = respond(context, lang);
    if (result.action === "tour") return visit(0);
    if (result.action) {
      const passport = result.action === "passport";
      const button = document.querySelector<HTMLButtonElement>(passport ? ".closed-book" : ".machine");
      close();
      if (!button) location.assign(passport ? "/#passport" : "/#play-wordblitz");
      else requestAnimationFrame(() => button.click());
      return;
    }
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
    setProgress(null);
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
    if (!supportsVoice()) {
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
      const w = prepare();
      w.onerror = () => {
        if (current()) fail(problem);
      };
      w.onmessage = ({ data }) => {
        if (worker.current !== w || !alive.current) return;
        if (typeof data.progress === "number") {
          setProgress(data.progress);
          return;
        }
        if (data.ready) {
          setProgress(100);
          return;
        }
        if (data.error) {
          fail(
            hi
              ? "स्पीच मॉडल शुरू नहीं हुआ। फिर कोशिश करें।"
              : "Speech model unavailable. Check your connection or type below.",
          );
          return;
        }
        if (!current()) return;
        setPhase("idle");
        if (data.text) ask(data.text);
        else setError(hi ? "सुनाई नहीं दिया। फिर से बोलें।" : "No speech detected. Try again.");
      };
      await record();
    } catch {
      fail(problem);
    }
  }
  const labels = {
    idle: hi ? "बोलने के लिए दबाएँ" : "Tap to speak",
    permission: hi ? "माइक की अनुमति दें" : "Waiting for microphone access",
    listening: hi ? "सुन रही हूँ। रोकने के लिए दबाएँ।" : "Listening… tap to finish",
    thinking: ready
      ? hi
        ? "समझ रही हूँ…"
        : "Recognizing speech…"
      : hi
        ? "सवाल मिल गया है…"
        : "Got your audio…",
  };
  const busy = phase !== "idle";
  return (
    <div lang={lang} data-stop={stop?.id} className={stop ? "pip-tour" : "pip-chat"}>
      <div className="ask-top">
        <span className="pip-actor" key={reply?.gesture ?? stop?.id ?? phase} data-gesture={reply?.gesture}>
          <Pip mood={speaking ? "speaking" : phase} />
        </span>
        <Dialog.Title>{stop ? (hi ? stop.hi : stop.en) : hi ? "मैं पिप हूँ!" : "Hi, I’m Pip!"}</Dialog.Title>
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
      <Dialog.Description className="ask-desc" aria-live="polite">
        {stop
          ? hi
            ? stop.hindi
            : stop.text
          : hi
            ? "प्रियांशु ओझा फरीदाबाद में कंप्यूटर साइंस के छात्र हैं। उनके वेब ऐप और मशीन लर्निंग प्रोजेक्ट के बारे में पूछें।"
            : "Priyanshu Ojha studies computer science in Faridabad. Ask me about his apps and machine learning projects."}
      </Dialog.Description>
      {stop && step !== null ? (
        <>
          {error && <p className="ask-error">{error}</p>}
          <div className="pip-controls">
            <button aria-label="Previous stop" disabled={!step} onClick={() => visit(step - 1)}>
              <ArrowLeft />
            </button>
            <span>
              {step + 1} / {tour.length}
            </span>
            <button
              aria-label={speaking ? "Stop audio" : "Replay narration"}
              onClick={() => {
                if (speaking) {
                  quiet();
                  setSpeaking(false);
                } else say(hi ? stop.hindi : stop.text);
              }}
            >
              {speaking ? <Square /> : <RotateCcw />}
            </button>
            <button onClick={() => (step + 1 < tour.length ? visit(step + 1) : close())}>
              {step + 1 < tour.length ? (hi ? "आगे" : "Next") : hi ? "समाप्त" : "Finish"} <ArrowRight />
            </button>
          </div>
        </>
      ) : (
        <>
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
              {phase === "listening" ? (
                <Square fill="currentColor" />
              ) : busy ? (
                <LoaderCircle className="animate-spin" />
              ) : (
                <i className="pip-wave" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </i>
              )}
            </span>
            <b aria-live="polite">{labels[phase]}</b>
          </button>
          {progress !== null && !ready && (
            <div className="pip-progress">
              <progress max={100} value={progress} aria-label={hi ? "स्पीच मॉडल" : "Speech model"} />
              <span>
                {hi ? "आवाज़ की तैयारी" : "Preparing voice input"} · {progress}%
              </span>
            </div>
          )}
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
            {ready ? "TinyASR" : hi ? "पहली बार लगभग 33 MiB डाउनलोड।" : "First voice download ≈ 35 MiB."}
          </p>
        </>
      )}
    </div>
  );
}
