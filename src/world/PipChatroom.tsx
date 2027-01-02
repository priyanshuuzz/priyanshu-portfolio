import { useState, useEffect, useRef, useCallback } from "react";
import { Send, Trash2 } from "lucide-react";
import { useLive } from "./useLive";
type Line = { id: string; from: string; text: string; at: number };
export function PipChatroom({ me, config }: { me: string; config?: { host: string; key: string } }) {
  const [lines, set] = useState<Line[]>([]);
  const [busy, lock] = useState(false);
  const [error, warn] = useState("");
  const version = useRef(0);
  const writing = useRef(false);
  const run = useCallback(async (action = "messages", value = "") => {
    if (writing.current) return false;
    const write = action !== "messages";
    if (write) {
      writing.current = true;
      lock(true);
      warn("");
    }
    const seq = ++version.current;
    try {
      const res = await fetch("/api/world", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, value }),
        signal: AbortSignal.timeout(12000),
      });
      const data = await res.json();
      if (seq !== version.current) return false;
      if (!res.ok) {
        warn(data.error || "Sign in again to chat.");
        return false;
      }
      set(data.chat);
      if (write) warn("");
      return true;
    } catch {
      warn("Chat connection interrupted. Please retry.");
      return false;
    } finally {
      if (write) {
        lock(false);
        writing.current = false;
      }
    }
  }, []);
  const live = useLive(config?.host, config?.key, run, "chat");
  useEffect(() => {
    const refresh = () => {
      if (!document.hidden) void run();
    };
    refresh();
    const timer = setInterval(refresh, live ? 8000 : 2500);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [run, live]);
  const [draft, type] = useState("");
  const [muted, mute] = useState<string[]>([]);
  const lastId = lines.at(-1)?.id;
  const log = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = log.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lastId]);
  return (
    <>
      <div className="harbor-label">
        <b>Island chat</b>
        <small data-live={live}>{live ? "● Live" : "Syncing by refresh"}</small>
      </div>
      <small>
        Everyone signed in can read the last 50 messages for up to a day. Keep personal details private.
      </small>
      <div className="cafe-log" ref={log} role="log" aria-label="Island messages">
        {!lines.length && <p>First one here? Say hello to the island.</p>}
        {lines
          .filter((l) => !muted.includes(l.from))
          .map((l) => (
            <div key={l.id} className={me === l.from ? "mine" : ""}>
              <div className="harbor-label">
                <b>{l.from}</b>
                <time>{new Date(l.at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</time>
                {me === l.from ? (
                  <button aria-label="Delete my message" onClick={() => run("unsend", l.id)}>
                    <Trash2 size={15} />
                  </button>
                ) : (
                  <button onClick={() => mute([...muted, l.from])}>Mute</button>
                )}
              </div>
              <p>{l.text}</p>
            </div>
          ))}
      </div>
      {!!muted.length && <button onClick={() => mute([])}>Unmute everyone</button>}
      {error && <p role="alert">{error}</p>}
      <form
        className="pw-row"
        onSubmit={async (e) => {
          e.preventDefault();
          const sent = draft;
          if (await run("chat", sent)) type((v) => (v === sent ? "" : v));
        }}
      >
        <input
          aria-label="Chat message"
          placeholder="Message the café…"
          value={draft}
          onChange={(e) => type(e.target.value)}
          maxLength={280}
          required
        />
        <button className="pw-go" disabled={busy || !draft.trim()} aria-label="Send message">
          <Send size={18} />
        </button>
      </form>
    </>
  );
}
