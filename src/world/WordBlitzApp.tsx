import { useState } from "react";
import { Check, Copy } from "lucide-react";
import WordBlitz from "../components/WordBlitz";
import type { Data, Run } from "./World";
export function WordBlitzApp({
  invite,
  data,
  run,
  now,
  busy,
}: {
  invite: string;
  data: Data;
  run: Run;
  now: number;
  busy: boolean;
}) {
  const [friend, setFriend] = useState("");
  const [sent, setSent] = useState("");
  const [code, update] = useState(invite);
  const [shared, share] = useState(false);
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
            autoComplete="off"
            onChange={(e) => update(e.target.value.trim().toUpperCase())}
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
      {invite && r.winner && r.code !== invite && (
        <button className="pw-go" disabled={busy} onClick={() => run("join", invite)}>
          Join room {invite}
        </button>
      )}
      <small>
        WordBlitz · {r.players.includes("Pip") ? "Against Pip" : r.quick ? "Quick match" : "Private table"}
      </small>
      {waiting ? (
        <>
          <h2>{r.quick ? "Finding a player…" : "Invite a friend"}</h2>
          <p>
            {invite === r.code
              ? "You’re the host. Send this link to a friend using their own account."
              : "Share this room code. The match starts when they join."}
          </p>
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
          <button
            className="pw-alt"
            onClick={async () => {
              const link = location.origin + "/#play-wordblitz/" + r.code;
              try {
                await navigator.clipboard.writeText(link);
                share(true);
              } catch {
                window.prompt("Copy invite", link);
              }
            }}
          >
            {shared ? "Link copied" : "Copy invite link"}
          </button>
          <small>
            {r.quick ? "Waiting for another player to select Quick match. " : ""}Use another account on a
            different browser or device. Room expires in {Math.max(0, Math.ceil((r.deadline - now) / 60000))}{" "}
            min.
          </small>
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
