import { useCallback, useEffect, useRef, useState } from "react";
import type { Social } from "./paths";
type Params = { op: string; [key: string]: unknown };
const packet = (command: Params) => JSON.stringify({ action: "social", value: JSON.stringify(command) });
export function useVillage(name: string | undefined, initial: number) {
  const [state, set] = useState<Social>();
  const [problem, warn] = useState("");
  const [busy, lock] = useState(false);
  const seq = useRef(0),
    writing = useRef(false),
    reading = useRef(false),
    start = useRef(initial);
  const send = useCallback(
    async (op: string, props: Record<string, unknown> = {}) => {
      if (!name || writing.current || (op === "watch" && reading.current)) return false;
      const n = ++seq.current;
      const write = op !== "watch";
      if (write) {
        writing.current = true;
        lock(true);
        warn("");
      } else reading.current = true;
      try {
        const res = await fetch("/api/world", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: packet({ op, ...props }),
          signal: AbortSignal.timeout(11000),
        });
        const data = await res.json();
        if (n !== seq.current) return false;
        if (!res.ok) {
          warn(data.error || "Please sign in again.");
          return false;
        }
        warn((old) => (old.startsWith("Island offline") ? "" : old));
        set(data);
        return true;
      } catch {
        if (n === seq.current) warn("Island offline. Reconnecting…");
        return false;
      } finally {
        if (write) {
          writing.current = false;
          lock(false);
        } else reading.current = false;
      }
    },
    [name],
  );
  useEffect(() => {
    if (!name) {
      set(undefined);
      return;
    }
    void send("enter", { zone: start.current });
    const update = () => {
      if (!document.hidden) void send("watch");
    };
    const leave = () =>
      navigator.sendBeacon?.(
        "/api/world",
        new Blob([packet({ op: "depart" })], { type: "application/json" }),
      );
    const invalidate = () => {
      seq.current += 1;
    };
    const id = setInterval(update, 6000);
    window.addEventListener("pagehide", leave);
    document.addEventListener("visibilitychange", update);
    return () => {
      invalidate();
      writing.current = false;
      reading.current = false;
      clearInterval(id);
      window.removeEventListener("pagehide", leave);
      document.removeEventListener("visibilitychange", update);
      leave();
    };
  }, [name, send]);
  return { state: state?.self.name === name ? state : undefined, send, problem, warn, busy };
}
export type Village = ReturnType<typeof useVillage>;
