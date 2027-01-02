import { useState, useEffect, useRef, useCallback, type ReactNode } from "react";
import {
  Eye,
  EyeOff,
  House,
  Trophy,
  Gamepad2,
  Wind,
  Mail,
  Settings,
  ArrowLeft,
  Minus,
  Maximize2,
  X,
  Search,
  Leaf,
  NotebookPen,
  LogOut,
  Paintbrush,
  Code2,
  ShoppingBag,
  Check,
  Copy,
  MessageCircle,
} from "lucide-react";
import Pip from "../components/Pip";
import WordBlitz from "../components/WordBlitz";
import "./world.css";

const apps = [
  ["My cottage", House, 23, 35],
  ["Hall of Fame", Trophy, 50, 29],
  ["Arcade", Gamepad2, 80, 39],
  ["Focus mill", Wind, 27, 73],
  ["Post office", Mail, 74, 73],
  ["Notebook", NotebookPen],
  ["Settings", Settings],
  ["Studio", Paintbrush],
  ["Code lab", Code2],
  ["Market", ShoppingBag],
  ["Pip", MessageCircle],
] as const;
type Room = {
  players: string[];
  code: string;
  quick: boolean;
  deadline: number;
  words: string[];
  winner?: string;
};
type Player = {
  invites?: { from: string; code: string }[];
  name: string;
  wins: number;
  xp: number;
  games: number;
  history: string[];
};
type Data = { me: Player; room: Room | null; ranks: Player[]; now: number };
type Run = (action: string, value?: string, password?: string) => Promise<boolean>;
const badges = ["🌱", "🍓", "🌻", "🍄", "🦊", "🐝"];
function useSaved<T>(key: string, initial: T): [T, (next: T) => void] {
  const [v, set] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key) ?? "null") ?? initial;
    } catch {
      return initial;
    }
  });
  return [
    v,
    (next: T) => {
      set(next);
      try {
        localStorage.setItem(key, JSON.stringify(next));
      } catch {
        /* storage unavailable */
      }
    },
  ];
}
function WindowBox({
  i,
  front,
  hidden,
  focus,
  close,
  minimize,
  children,
}: {
  i: number;
  front: boolean;
  hidden: boolean;
  focus: () => void;
  close: () => void;
  minimize: () => void;
  children: ReactNode;
}) {
  const [full, setFull] = useState(false);
  const box = useRef<HTMLElement>(null);
  const drag = useRef<number[]>();
  const [title, Icon] = apps[i];
  return (
    <section
      className={"pw-window" + (full ? " full" : "")}
      hidden={hidden}
      ref={box}
      aria-label={title}
      style={{ zIndex: front ? 15 : 5 }}
      onPointerDown={focus}
      onFocus={focus}
    >
      <header
        onPointerDown={(e) => {
          if (full || innerWidth < 701 || (e.target as Element).closest("button")) return;
          const b = box.current!.getBoundingClientRect();
          drag.current = [e.clientX - b.x, e.clientY - b.y];
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onLostPointerCapture={() => (drag.current = undefined)}
        onPointerMove={(e) => {
          if (!drag.current) return;
          const el = box.current!;
          el.style.transform = "none";
          el.style.left =
            Math.max(0, Math.min(innerWidth - el.offsetWidth, e.clientX - drag.current[0])) + "px";
          el.style.top =
            Math.max(0, Math.min(innerHeight - el.offsetHeight, e.clientY - drag.current[1])) + "px";
        }}
      >
        <Icon />
        <b>{title}</b>
        <button aria-label="Minimize" onClick={minimize}>
          <Minus />
        </button>
        <button className="pw-expand" aria-label="Resize" onClick={() => setFull(!full)}>
          <Maximize2 />
        </button>
        <button aria-label="Close app" onClick={close}>
          <X />
        </button>
      </header>
      <div className="pw-body">{children}</div>
    </section>
  );
}
function Arcade({ data, run, now, busy }: { data: Data; run: Run; now: number; busy: boolean }) {
  const [friend, setFriend] = useState("");
  const [sent, setSent] = useState("");
  const [code, update] = useState("");
  const [word, type] = useState("");
  const [solo, practice] = useState(false);
  const [copied, copy] = useState(false);
  const r = data.room;
  if (!r && solo)
    return (
      <>
        <button onClick={() => practice(false)}>← Lobby</button>
        <WordBlitz />
      </>
    );
  if (!r)
    return (
      <>
        <div className="pw-banner">
          <h2>WordBlitz</h2>
          <p>Last letter starts the next word. 30 seconds per turn. Draw after 20 moves.</p>
        </div>
        <div className="pw-row">
          <button className="pw-go" disabled={busy} onClick={() => run("quick")}>
            Quick match
          </button>
          <button className="pw-alt" disabled={busy} onClick={() => run("create")}>
            Create room
          </button>
        </div>
        <form
          className="pw-row"
          onSubmit={(e) => {
            e.preventDefault();
            run("join", code);
          }}
        >
          <input
            aria-label="Room code"
            placeholder="Room code"
            required
            maxLength={8}
            value={code}
            onChange={(e) => update(e.target.value.toUpperCase())}
          />
          <button className="pw-go" disabled={busy}>
            Join
          </button>
        </form>
        <button className="pw-alt" disabled={busy} onClick={() => run("bot")}>
          Play against Pip
        </button>
        <button className="pw-alt" onClick={() => practice(true)}>
          Solo practice
        </button>
      </>
    );
  const mine = r.players[(r.words.length - 1) % 2] === data.me.name;
  const waiting = r.players.length === 1;
  return (
    <>
      <small>
        WordBlitz · {r.players.includes("Pip") ? "Against Pip" : r.quick ? "Quick match" : "Private table"}
      </small>
      {waiting ? (
        <>
          <h2>{r.quick ? "Finding a player…" : "Invite a friend"}</h2>
          <p>Share this room code. The match starts when they join.</p>
          <button
            className="pw-code"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(r.code);
                copy(true);
              } catch {
                copy(false);
              }
            }}
          >
            {r.code}
            {copied ? <Check /> : <Copy />}
          </button>
          {!r.quick && (
            <>
              <form
                className="pw-row"
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (await run("invite", friend)) {
                    setSent(friend);
                    setFriend("");
                  }
                }}
              >
                <input
                  aria-label="Friend username"
                  placeholder="Friend’s username"
                  required
                  value={friend}
                  onChange={(e) => {
                    setFriend(e.target.value);
                    setSent("");
                  }}
                />
                <button className="pw-go" disabled={busy}>
                  Invite
                </button>
              </form>
              {sent && <p role="status">Sent to {sent}’s Post office.</p>}
            </>
          )}
        </>
      ) : (
        <>
          <h2>
            {r.winner
              ? r.winner === "Draw"
                ? "It’s a draw"
                : r.winner === data.me.name
                  ? "You won!"
                  : "Well played"
              : mine
                ? "Your turn"
                : r.players.find((n) => n !== data.me.name) + "’s turn"}
          </h2>
          <p>
            {r.players.join(" vs ")} ·{" "}
            {r.winner
              ? r.winner === "Draw"
                ? "20 moves"
                : r.winner + " won"
              : Math.max(0, Math.ceil((r.deadline - now) / 1000)) + "s left"}
          </p>
          <div className="pw-chain">
            {r.words.map((w) => (
              <span key={w}>{w}</span>
            ))}
          </div>
          {!r.winner && (
            <form
              className="pw-row"
              onSubmit={async (e) => {
                e.preventDefault();
                if (await run("word", word)) type("");
              }}
            >
              <input
                autoComplete="off"
                aria-label="Your word"
                placeholder={"Start with " + r.words.at(-1).slice(-1).toUpperCase()}
                required
                disabled={!mine || busy}
                value={word}
                onChange={(e) => type(e.target.value)}
              />
              <button className="pw-go" disabled={!mine || busy}>
                Play
              </button>
            </form>
          )}
        </>
      )}
      <button className="pw-alt" disabled={busy} onClick={() => run("leave")}>
        {r.winner ? "Back to lobby" : waiting ? "Cancel" : "Forfeit match"}
      </button>
    </>
  );
}
export default function World({ arcade, back }: { arcade: boolean; back: () => void }) {
  const [data, set] = useState<Data | null>(null);
  const [loading, load] = useState(true);
  const [busy, lock] = useState(false);
  const [error, warn] = useState("");
  const [signup, register] = useState(() => {
    try {
      return localStorage.getItem("pip-returning") !== "yes";
    } catch {
      return true;
    }
  });
  const [visible, reveal] = useState(false);
  const [fieldError, invalid] = useState<"name" | "pass" | null>(null);
  const [active, show] = useState<number[]>(arcade ? [2] : []);
  const [mini, hide] = useState<number[]>([]);
  const [search, query] = useState<string | null>(null);
  const [time, tick] = useState(Date.now());
  const sync = useRef(0),
    seq = useRef(0),
    polling = useRef(false),
    pending = useRef(false);
  const roomCode = data?.room?.code;
  const loggedIn = !!data;
  const playing = !!roomCode && !data?.room?.winner;
  const run: Run = useCallback(
    async (action, value = "", password = "") => {
      if (pending.current) return false;
      const write = action !== "status";
      if (!write) {
        if (polling.current) return false;
        polling.current = true;
      }
      if (write) {
        pending.current = true;
        lock(true);
        warn("");
      }
      const index = ++seq.current;
      try {
        const res = await fetch("/.netlify/functions/world", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action, value, password, code: roomCode }),
          signal: AbortSignal.timeout(15000),
        });
        const result = await res.json();
        if (index !== seq.current) return false;
        if (res.status === 401 || (action === "logout" && res.ok)) {
          if (action === "logout" || loggedIn) register(false);
          reveal(false);
          invalid(null);
          set(null);
          show(arcade ? [2] : []);
          hide([]);
          query(null);
          return false;
        }
        if (!res.ok) {
          warn(result.error || "Try again");
          return false;
        }
        if (!loggedIn) {
          try {
            localStorage.setItem("pip-returning", "yes");
          } catch {
            /* Storage may be disabled. */
          }
          reveal(false);
        }
        sync.current = result.now - Date.now();
        set(result);
        if (result.room && !roomCode) show((a) => [...a.filter((i) => i !== 2), 2]);
        return true;
      } catch {
        if (index === seq.current) warn("Connection lost. Check your network and retry.");
        return false;
      } finally {
        if (!write) polling.current = false;
        load(false);
        if (write) {
          lock(false);
          pending.current = false;
        }
      }
    },
    [roomCode, arcade, loggedIn],
  );
  useEffect(() => {
    run("status");
  }, [run]);
  useEffect(() => {
    if (!loggedIn) return;
    const timer = setInterval(() => tick(Date.now()), 1000);
    const poll = setInterval(
      () => {
        if (!document.hidden) run("status");
      },
      playing ? 1800 : 30000,
    );
    return () => {
      clearInterval(timer);
      clearInterval(poll);
    };
  }, [loggedIn, playing, run]);
  function open(i: number) {
    show((a) => [...a.filter((n) => n !== i), i]);
    hide((a) => a.filter((n) => n !== i));
    query(null);
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        query("");
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  if (loading) return <div className="pw-loading">Opening Pip World…</div>;
  if (!data)
    return (
      <div className="pw-world pw-login">
        <button className="pw-chip pw-back" onClick={back}>
          <ArrowLeft />
          Desk OS
        </button>
        <form
          noValidate
          onChange={() => {
            invalid(null);
            warn("");
          }}
          onSubmit={(e) => {
            e.preventDefault();
            const fields = new FormData(e.currentTarget);
            const name = String(fields.get("name")).trim();
            const pass = String(fields.get("pass"));
            function problem(field: "name" | "pass", message: string) {
              invalid(field);
              warn(message);
              (e.currentTarget.elements.namedItem(field) as HTMLInputElement).focus();
            }
            if (!/^[a-z][a-z0-9_]{2,19}$/i.test(name))
              return problem(
                "name",
                name.includes("@")
                  ? "Use a player name like priya_07, not an email address."
                  : "Start with a letter. Use 3–20 letters, numbers or underscores, without spaces.",
              );
            if (pass.length < 10 || pass.length > 128)
              return problem(
                "pass",
                signup
                  ? "Choose a password with 10–128 characters."
                  : "Your Pip World password has at least 10 characters.",
              );
            invalid(null);
            run(signup ? "register" : "login", name, pass);
          }}
        >
          <div className="pw-fairy">
            <Pip />
          </div>
          <h1>Pip World</h1>
          <div className="pw-modes" role="group" aria-label="Account options">
            {[true, false].map((create) => (
              <button
                key={String(create)}
                type="button"
                disabled={busy}
                aria-pressed={signup === create}
                className={signup === create ? "" : "pw-switch"}
                onClick={() => {
                  register(create);
                  invalid(null);
                  warn("");
                  reveal(false);
                }}
              >
                {create ? "Create account" : "Log in"}
              </button>
            ))}
          </div>
          <label>
            Username
            <input
              name="name"
              autoCapitalize="none"
              spellCheck={false}
              autoCorrect="off"
              aria-invalid={fieldError === "name"}
              placeholder="Your player name"
              autoComplete="username"
              required
            />
            {fieldError === "name" ? (
              <span role="alert">{error}</span>
            ) : (
              signup && <small>3–20 letters, numbers or underscores. Start with a letter.</small>
            )}
          </label>
          <label htmlFor="pip-password">Password</label>
          <div className="pw-password">
            <input
              id="pip-password"
              name="pass"
              aria-invalid={fieldError === "pass"}
              type={visible ? "text" : "password"}
              placeholder="10 or more characters"
              minLength={10}
              autoComplete={signup ? "new-password" : "current-password"}
              required
            />
            <button
              type="button"
              aria-label={visible ? "Hide password" : "Show password"}
              onClick={() => reveal(!visible)}
            >
              {visible ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          {error && fieldError !== "name" && <p role="alert">{error}</p>}
          <button className="pw-go" disabled={busy}>
            {busy ? "Opening…" : signup ? "Create account & enter" : "Log in to Pip World"}
          </button>
        </form>
      </div>
    );
  return (
    <Island
      key={data.me.name}
      {...{ data, run, back, busy, error, warn, active, show, mini, hide, search, query, open, time }}
      now={time + sync.current}
    />
  );
}
type IslandProps = {
  data: Data;
  run: Run;
  back: () => void;
  busy: boolean;
  error: string;
  warn: (x: string) => void;
  active: number[];
  show: (x: number[]) => void;
  mini: number[];
  hide: (x: number[]) => void;
  search: string | null;
  query: (x: string | null) => void;
  open: (i: number) => void;
  time: number;
  now: number;
};
function Island({
  data,
  run,
  back,
  busy,
  error,
  warn,
  active,
  show,
  mini,
  hide,
  search,
  query,
  open,
  time,
  now,
}: IslandProps) {
  const me = data.me;
  const key = "pip-" + me.name + "-";
  const [avatar, choose] = useSaved(key + "avatar", 0);
  const [note, write] = useSaved(key + "note", "");
  const [quiet, reduce] = useSaved(key + "still", false);
  const [end, start] = useSaved(key + "timer", 0);
  const [gold, sunset] = useSaved(key + "gold", false);
  const [finds, collect] = useSaved<number[]>(key + "finds", []);
  const [skin, decorate] = useSaved(key + "skin", 0);
  const [script, edit] = useState("<h1>Hello, island!</h1>");
  const [ink, color] = useState("#37623c");
  const map = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = map.current;
    el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
  }, []);
  const canvas = useRef<HTMLCanvasElement>(null);
  const remaining = Math.max(0, Math.ceil((end - time) / 1000));
  const front = active.filter((i) => !mini.includes(i)).at(-1);
  const r = data.room;
  function app(i: number) {
    switch (i) {
      case 0:
        return (
          <>
            <h2>
              {badges[avatar]} {me.name}
            </h2>
            <p>
              {me.xp} XP · {me.games} matches · {me.wins} wins
            </p>
            <div className="pw-row">
              {badges.map((b, n) => (
                <button className="pw-alt" aria-pressed={n === avatar} key={b} onClick={() => choose(n)}>
                  {b}
                </button>
              ))}
            </div>
            <h3>Island badges</h3>
            <p>
              {me.wins ? "First win ✓" : "Win your first match"} · {finds.length}/3 golden leaves
            </p>
            <h3>Match history</h3>
            {me.history.map((h, n) => (
              <p key={n}>{h}</p>
            ))}
            {!me.games && (
              <button className="pw-go" onClick={() => open(2)}>
                Try WordBlitz
              </button>
            )}
          </>
        );
      case 1:
        return (
          <>
            <h2>WordBlitz champions</h2>
            {data.ranks.length ? (
              data.ranks.map((p, n) => (
                <p className="pw-score" key={p.name}>
                  {n + 1}. {p.name}
                  <b>
                    {p.wins} wins · {p.xp} XP
                  </b>
                </p>
              ))
            ) : (
              <p>Finish a match to earn a spot here.</p>
            )}
          </>
        );
      case 2:
        return <Arcade {...{ data, run, busy, now }} />;
      case 3:
        return (
          <>
            <h2>
              {!end
                ? "25:00"
                : remaining
                  ? Math.floor(remaining / 60) + ":" + String(remaining % 60).padStart(2, "0")
                  : "Time for a break!"}
            </h2>
            <p>A quiet stretch of time for one task.</p>
            <button className="pw-go" onClick={() => start(end ? 0 : Date.now() + 1500000)}>
              {end ? "Reset" : "Start focus session"}
            </button>
          </>
        );
      case 4:
        return (
          <>
            <h2>Match invitations</h2>
            <button className="pw-alt" onClick={() => run("status")}>
              Refresh inbox
            </button>
            {me.invites?.map((invite) => (
              <button
                key={invite.code}
                className="pw-go"
                disabled={busy}
                onClick={async () => {
                  if (await run("join", invite.code)) open(2);
                }}
              >
                Join {invite.from}
              </button>
            ))}
            <p>
              {r && !r.winner && r.players.length === 1
                ? "Send your friend this code to meet in the Arcade."
                : "Start a private match or join a friend with a room code."}
            </p>
            {r?.players.length === 1 && <strong>{r.code}</strong>}
            <button className="pw-go" onClick={() => open(2)}>
              Visit Arcade
            </button>
          </>
        );
      case 5:
        return (
          <>
            <textarea
              placeholder="Ideas for tomorrow…"
              aria-label="Notebook"
              value={note}
              onChange={(e) => write(e.target.value)}
            />
            <small>Saved on this device</small>
          </>
        );
      case 6:
        return (
          <>
            <button className="pw-alt" onClick={() => reduce(!quiet)}>
              Motion · {quiet ? "Off" : "On"}
            </button>
            <button className="pw-alt" onClick={() => sunset(!gold)}>
              Light · {gold ? "Golden" : "Morning"}
            </button>
            <button className="pw-go" onClick={() => run("logout")}>
              <LogOut />
              Sign out
            </button>
          </>
        );
      case 7:
        return (
          <>
            <canvas
              width="600"
              height="380"
              ref={canvas}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                e.currentTarget.getContext("2d").beginPath();
              }}
              onPointerMove={(e) => {
                const c = e.currentTarget;
                if (!c.hasPointerCapture(e.pointerId)) return;
                const b = c.getBoundingClientRect(),
                  ctx = c.getContext("2d");
                ctx.strokeStyle = ink;
                ctx.lineWidth = 5;
                ctx.lineTo(((e.clientX - b.x) * 600) / b.width, ((e.clientY - b.y) * 380) / b.height);
                ctx.stroke();
              }}
            />
            <div className="pw-row">
              <input
                aria-label="Paint colour"
                type="color"
                value={ink}
                onChange={(e) => color(e.target.value)}
              />
              <button onClick={() => canvas.current.getContext("2d").clearRect(0, 0, 600, 380)}>Clear</button>
              <button
                onClick={() => {
                  const link = document.createElement("a");
                  link.download = "pip.png";
                  link.href = canvas.current.toDataURL();
                  link.click();
                }}
              >
                Save PNG
              </button>
            </div>
          </>
        );
      case 8:
        return (
          <>
            <p>HTML & CSS playground</p>
            <textarea value={script} aria-label="HTML" onChange={(e) => edit(e.target.value)} />
            <iframe
              title="Preview"
              sandbox=""
              srcDoc={
                '<meta http-equiv="Content-Security-Policy" content="default-src ' +
                "'none'; style-src 'unsafe-inline'" +
                '">' +
                script
              }
            />
          </>
        );
      case 9:
        return (
          <>
            <h2>Cottage garden</h2>
            {["Daisies", "Sunflowers", "Cherry blossom"].map((s, n) => (
              <button className="pw-alt" key={s} disabled={me.xp < n * 30} onClick={() => decorate(n)}>
                {s} · {n === skin ? "Planted" : n * 30 + " XP"}
              </button>
            ))}
          </>
        );
      default:
        return (
          <>
            <div className="pw-fairy">
              <Pip />
            </div>
            <h2>Hi, {me.name}!</h2>
            <p>
              Tap a building to step inside. The red joystick is WordBlitz. Find three golden leaves by the
              water, or press Ctrl K for all apps.
            </p>
            <button className="pw-go" onClick={() => query("")}>
              Show all apps
            </button>
          </>
        );
    }
  }
  return (
    <div className={"pw-world" + (quiet ? " still" : "") + (gold ? " golden" : "")}>
      <div ref={map} className="pw-map">
        <div className="pw-art">
          {apps.slice(0, 5).map(([title, Icon, x, y], i) => (
            <button
              key={title}
              className="pw-place"
              style={{ left: x + "%", top: y + "%" }}
              onClick={() => open(i)}
            >
              <span>
                <Icon />
                {i === 0 ? me.name + "’s home" : title}
              </span>
            </button>
          ))}
          <span className="pw-flowers">{["🌼", "🌻", "🌸"][skin]}</span>
          {[
            [12, 54],
            [56, 66],
            [88, 78],
          ].map(([x, y], n) =>
            finds.includes(n) ? null : (
              <button
                key={n}
                aria-label="Collect golden leaf"
                className="pw-leaf"
                style={{ left: x + "%", top: y + "%" }}
                onClick={() => collect([...finds, n])}
              >
                <Leaf />
              </button>
            ),
          )}
          <button className="pw-guide" aria-label="Talk to Pip" onClick={() => open(10)}>
            <Pip />
          </button>
        </div>
      </div>
      <span className="pw-swipe">← Swipe to explore →</span>
      <div className="pw-bar">
        <button className="pw-chip" onClick={back}>
          <ArrowLeft /> Desk OS
        </button>
        <button className="pw-chip" onClick={() => open(0)}>
          {badges[avatar]} {me.name} · {me.xp} XP
        </button>
      </div>
      <div className="pw-dock">
        {[0, 2, 1, 3, 4, 5, 6, ...active.filter((i) => i > 6)].map((i) => {
          const [title, Icon] = apps[i];
          return (
            <button
              title={title}
              aria-label={title}
              key={i}
              data-inbox={i === 4 && !!me.invites?.length}
              data-open={active.includes(i)}
              onClick={() => open(i)}
            >
              <Icon />
            </button>
          );
        })}
        <button aria-label="All apps" onClick={() => query("")}>
          <Search />
        </button>
        <time>{new Date(time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</time>
      </div>
      {active.map((i) => (
        <WindowBox
          key={i}
          i={i}
          front={i === front}
          hidden={mini.includes(i)}
          focus={() => {
            if (front !== i) open(i);
          }}
          close={() => {
            show(active.filter((n) => n !== i));
            if (i === 2) warn("");
          }}
          minimize={() => hide([...mini, i])}
        >
          {app(i)}
        </WindowBox>
      ))}
      {search !== null && (
        <div className="pw-shade" onClick={() => query(null)}>
          <div className="pw-search" onClick={(e) => e.stopPropagation()}>
            <input
              autoFocus
              placeholder="Search PipOS"
              value={search}
              onChange={(e) => query(e.target.value)}
            />
            {apps.map(
              ([title, Icon], i) =>
                title.toLowerCase().includes(search.toLowerCase()) && (
                  <button key={i} onClick={() => open(i)}>
                    <Icon />
                    {title}
                  </button>
                ),
            )}
            <button onClick={() => query(null)}>Close</button>
          </div>
        </div>
      )}
      {error ? (
        <button className="pw-alert" role="alert" onClick={() => warn("")}>
          {error} ×
        </button>
      ) : r && front !== 2 ? (
        <button className="pw-alert" onClick={() => open(2)}>
          {r.winner
            ? "Match finished"
            : r.players.length === 1
              ? "Waiting for player"
              : "WordBlitz · " + Math.max(0, Math.ceil((r.deadline - now) / 1000)) + "s"}{" "}
          ↗
        </button>
      ) : end && !remaining && front !== 3 ? (
        <button className="pw-alert" onClick={() => open(3)}>
          Focus complete
        </button>
      ) : null}
    </div>
  );
}
