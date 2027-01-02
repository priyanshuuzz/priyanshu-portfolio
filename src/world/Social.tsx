import { useEffect, useRef, useState } from "react";
import { Users, MessageCircle, Shirt, Map, Send, X, Heart, Hand, Armchair } from "lucide-react";
import { Doll } from "./Resident";
import { places, moods, near, type Look, type Avatar } from "./paths";
import type { Village } from "./useVillage";
import type { Run } from "./World";
export type Page = "people" | "outfit" | "map" | "chat" | "person" | "home" | "quest" | "cafe" | "";
const wardrobe: Record<keyof Look, string[]> = {
  kind: ["Human", "Kitten", "Elf"],
  hair: ["Chestnut", "Midnight", "Ginger", "Honey"],
  skin: ["Peach", "Caramel", "Umber", "Sand"],
  outfit: ["Poppy", "Fern", "Lilac", "Mango", "Lagoon", "Rose · 30 XP"],
  shoes: ["Cocoa", "Pearl", "Charcoal", "Red"],
  hat: ["None", "Sprout", "Beanie", "Crown · 60 XP"],
  pet: ["None", "Chick", "Cat", "Forest fox"],
  home: ["Sunflower", "Rose", "Orchard", "Lavender"],
  status: [...moods],
};
export function SocialPanel({
  v,
  page,
  setPage,
  target,
  select,
  open,
  run,
  xp,
  travel,
  live,
  invites,
}: {
  v: Village;
  page: Page;
  setPage: (p: Page) => void;
  target: string;
  select: (p: string) => void;
  open: (i: number) => void;
  run: Run;
  xp: number;
  travel: (z: number, r?: number) => Promise<boolean>;
  live: boolean;
  invites: { from: string; code: string }[];
}) {
  const { state, send, busy, problem, warn } = v;
  const [draft, type] = useState(""),
    [look, dress] = useState<Look>(),
    [privateMode, whisper] = useState(false);
  const [last, read] = useState(0);
  const end = useRef<HTMLDivElement>(null);
  const stamp = state?.mail.at(-1)?.at;
  useEffect(() => {
    type("");
    whisper(false);
    dress(undefined);
  }, [page, target]);
  useEffect(() => {
    if (page === "person") {
      end.current?.scrollIntoView({ block: "nearest" });
      read(stamp ?? 0);
    }
  }, [stamp, page, target]);
  if (!state) return <div className="v-start">{problem || "Finding islanders…"}</div>;
  const { people, self, friends, blocked, requests, sent, mail } = state;
  const close = () => setPage("");
  const peer = people.find((p) => p.name === target);
  const friend = friends.includes(target);
  const local = peer && self.zone === peer.zone && self.room === peer.room;
  const nearby = peer && near(self, peer);
  const act = (op: string) => send(op, { target });
  const emote = (pose: string) => {
    void send("emote", { pose });
    close();
  };
  const unread = mail.filter((m) => m.to === self.name && m.at > last);
  const alerts = requests.length + unread.length + invites.length;
  const list = [
    ...new Set([...requests, ...unread.map((m) => m.from), ...people.map((p) => p.name), ...friends]),
  ];
  const owner = page === "home" && peer ? peer : self;
  const wear = look ?? self.look;
  const moveTo = async (z: number, r?: number) => {
    if (await travel(z, r)) close();
  };
  const row = (name: string, p?: Avatar) => (
    <button key={name} className="v-person" onClick={() => select(name)}>
      {p ? <Doll look={p.look} /> : <Users />}
      <span>
        <b>
          {name}
          {friends.includes(name) ? " ♥" : ""}
        </b>
        <small>{p ? places[p.zone] + " · " + moods[p.look.status] + " · #" + p.room : "Offline"}</small>
      </span>
      <strong>
        {requests.includes(name)
          ? "Request"
          : unread.some((m) => m.from === name)
            ? "Whisper"
            : p && near(self, p)
              ? "Nearby"
              : "›"}
      </strong>
    </button>
  );
  const compose = (dm: boolean) => (
    <form
      className="v-compose"
      onSubmit={async (e) => {
        e.preventDefault();
        if (await send(dm ? "whisper" : "say", { target, text: draft })) {
          type("");
          if (!dm) close();
        }
      }}
    >
      <input
        maxLength={150}
        required
        value={draft}
        onChange={(e) => type(e.target.value)}
        placeholder={dm ? "Whisper to " + target : "Say something nearby…"}
        aria-label={dm ? "Private message" : "Nearby message"}
      />
      <button className="pw-go" disabled={busy || !draft.trim()} aria-label="Send">
        <Send size={18} />
      </button>
    </form>
  );
  return (
    <>
      <div className="v-controls">
        <button
          className="pw-chip"
          aria-label="Online islanders"
          onClick={() => {
            setPage("people");
            void run("status");
          }}
        >
          <Users size={17} />
          {people.length + 1} online {alerts > 0 && <b>{alerts}</b>}
        </button>
        <button className="pw-chip" title="Island map" aria-label="Island map" onClick={() => setPage("map")}>
          <Map size={19} />
        </button>
        <button className="pw-chip" title="Wardrobe" aria-label="Wardrobe" onClick={() => setPage("outfit")}>
          <Shirt size={19} />
        </button>
        <button
          className="pw-chip"
          title="Talk nearby"
          aria-label="Talk nearby"
          onClick={() => setPage("chat")}
        >
          <MessageCircle size={19} />
        </button>
      </div>
      {problem && (
        <button className="v-error" role="alert" onClick={() => warn("")}>
          {problem} ×
        </button>
      )}
      {page && (
        <div className="v-cover" onClick={close}>
          <section aria-label="Island actions" className="v-panel" onClick={(e) => e.stopPropagation()}>
            <div className="v-heading">
              <h2>
                {
                  {
                    people: "Islanders",
                    map: "Island map",
                    outfit: "Wardrobe",
                    chat: "Nearby",
                    person: target,
                    home: "My cottage",
                    quest: "Forest gate",
                    cafe: "Riverside café",
                  }[page]
                }
              </h2>
              <button aria-label="Close island actions" onClick={close}>
                <X />
              </button>
            </div>
            {page === "people" && (
              <>
                <small>
                  {live ? "Live" : "Refreshing"} · {places[self.zone]} #{self.room} · {people.length + 1}{" "}
                  online
                </small>
                {invites.map((i) => (
                  <button
                    className="pw-go"
                    key={i.code}
                    onClick={async () => {
                      if (await run("join", i.code)) {
                        open(2);
                        close();
                      }
                    }}
                  >
                    Play WordBlitz with {i.from}
                  </button>
                ))}
                {list.map((n) =>
                  row(
                    n,
                    people.find((p) => p.name === n),
                  ),
                )}
                {!list.length && <p>You’re first here. Invite a friend to sign in on another device.</p>}
                <button
                  className="pw-alt"
                  onClick={async () => {
                    const url = location.origin + "/#pip-world";
                    try {
                      await navigator.clipboard.writeText(url);
                      warn("Island link copied.");
                    } catch {
                      window.prompt("Invite link", url);
                    }
                  }}
                >
                  Copy island link
                </button>
                {blocked.map((n) => (
                  <button key={n} className="pw-alt" onClick={() => send("unblock", { target: n })}>
                    Unblock {n}
                  </button>
                ))}
              </>
            )}
            {page === "map" &&
              places.map((z, i) => (
                <button
                  className="v-destination"
                  key={z}
                  onClick={() => moveTo(i)}
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg,#172b19bd,transparent),url(/pip-" +
                      ["island", "harbor", "cove"][i] +
                      ".webp)",
                  }}
                >
                  <b>{z}</b>
                  <small>
                    {
                      [
                        "Arcade · Post office · Mill",
                        "Pip Chatroom · Pip Browser",
                        "Forest · Cottage · Café · Beach",
                      ][i]
                    }
                  </small>
                </button>
              ))}
            {page === "outfit" && (
              <>
                <div className="v-portrait">
                  <Doll look={wear} />
                  <b>
                    {self.name} · {xp} XP
                  </b>
                </div>
                {(Object.keys(wardrobe) as (keyof Look)[]).map((k) => (
                  <label className="v-style" key={k}>
                    {k}
                    <select value={wear[k]} onChange={(e) => dress({ ...wear, [k]: Number(e.target.value) })}>
                      {wardrobe[k].map((opt, n) => (
                        <option
                          key={opt}
                          value={n}
                          disabled={
                            (k === "outfit" && n === 5 && xp < 30) ||
                            (k === "hat" && n === 3 && xp < 60) ||
                            (k === "pet" && n === 3 && !state.treasures.includes(0))
                          }
                        >
                          {opt}
                        </option>
                      ))}
                    </select>
                  </label>
                ))}
                <button
                  className="pw-go"
                  disabled={busy}
                  onClick={async () => {
                    if (await send("dress", { look: wear })) close();
                  }}
                >
                  Save look
                </button>
              </>
            )}
            {page === "person" && (
              <>
                {peer && (
                  <div className="v-portrait">
                    <Doll look={peer.look} />
                    <b>
                      {moods[peer.look.status]} · {places[peer.zone]}
                    </b>
                  </div>
                )}
                {peer && (
                  <button
                    className="pw-go"
                    onClick={async () => {
                      if (!local && !(await travel(peer.zone, peer.room))) return;
                      if (await send("meet", { target, zone: peer.zone })) close();
                    }}
                  >
                    Walk to {target}
                  </button>
                )}
                <div className="v-options">
                  <button disabled={sent.includes(target)} onClick={() => act(friend ? "remove" : "friend")}>
                    {friend
                      ? "Remove friend"
                      : requests.includes(target)
                        ? "Accept friend"
                        : sent.includes(target)
                          ? "Requested"
                          : "Add friend"}
                  </button>
                  {requests.includes(target) && <button onClick={() => act("remove")}>Decline</button>}
                  {peer && (
                    <button
                      onClick={async () => {
                        if (await run("challenge", target)) {
                          open(2);
                          close();
                        } else close();
                      }}
                    >
                      Challenge
                    </button>
                  )}
                  {peer && <button onClick={() => setPage("home")}>Visit cottage</button>}
                  <button onClick={() => emote("wave")}>Wave</button>
                  <button onClick={() => emote("heart")}>Heart</button>
                  <button
                    onClick={async () => {
                      if (await act("block")) close();
                    }}
                  >
                    Block
                  </button>
                </div>
                {(friend || nearby) && (
                  <button className="pw-alt" onClick={() => whisper(!privateMode)}>
                    {privateMode ? "Nearby chat" : "Whisper"}
                  </button>
                )}
                {privateMode ? (
                  <>
                    <small>Private to you two · visible for up to 24 hours</small>
                    <div className="v-private">
                      {mail
                        .filter((m) => m.from === target || m.to === target)
                        .map((m) => (
                          <p key={m.at}>
                            <b>{m.from}</b> {m.text}
                          </p>
                        ))}
                      <div ref={end} />
                    </div>
                    {compose(true)}
                  </>
                ) : nearby ? (
                  <>
                    <small>Everyone nearby can see this bubble.</small>
                    {compose(false)}
                  </>
                ) : (
                  <small>Meet nearby or become friends to whisper.</small>
                )}
                <button
                  onClick={() => {
                    setPage("people");
                    void run("status");
                  }}
                >
                  All islanders
                </button>
              </>
            )}
            {page === "chat" && (
              <>
                <p>Nearby players can read your bubble for 11 seconds.</p>
                {compose(false)}
                <div className="v-options">
                  <button onClick={() => emote("wave")}>
                    <Hand /> Wave
                  </button>
                  <button onClick={() => emote("heart")}>
                    <Heart /> Heart
                  </button>
                  <button onClick={() => emote("laugh")}>Laugh</button>
                  <button onClick={() => emote(self.pose === "sit" ? "idle" : "sit")}>
                    <Armchair />
                    {self.pose === "sit" ? "Stand" : "Sit"}
                  </button>
                </div>
                {people.filter((p) => near(self, p)).map((p) => row(p.name, p))}
              </>
            )}
            {page === "home" && (
              <>
                <div className={"v-home home-" + owner.look.home}>
                  <Doll look={owner.look} />
                </div>
                <h3>
                  {owner.name}’s {wardrobe.home[owner.look.home]} cottage
                </h3>
                {owner === self ? (
                  <>
                    <p>Change the garden in Wardrobe. Your discoveries stay with your account.</p>
                    <button className="pw-alt" onClick={() => setPage("outfit")}>
                      Customize
                    </button>
                    <button
                      className="pw-go"
                      onClick={() => {
                        close();
                        open(0);
                      }}
                    >
                      View profile
                    </button>
                  </>
                ) : (
                  <button className="pw-alt" onClick={() => setPage("person")}>
                    Back to {owner.name}
                  </button>
                )}
              </>
            )}
            {(page === "quest" || page === "cafe") && (
              <>
                <p>
                  Collect three keepsakes around Sunset Cove. Discover the forest gate to unlock your fox
                  companion.
                </p>
                {["Forest gate · Fox", "Sunset beach · Shell", "Riverside café · Tea"].map((title, i) => (
                  <button
                    className="pw-alt"
                    key={title}
                    onClick={async () => {
                      if (await send("move", { node: [4, 23, 11][i], zone: 2 })) {
                        await send("find");
                        close();
                      }
                    }}
                  >
                    {state.treasures.includes(i) ? "✓ " : ""}
                    {title}
                  </button>
                ))}
                {page === "cafe" && (
                  <button
                    className="pw-go"
                    onClick={async () => {
                      if (await send("move", { node: 11, zone: 2 })) {
                        await send("emote", { pose: "sit" });
                        setPage("chat");
                      }
                    }}
                  >
                    Sit & talk
                  </button>
                )}
              </>
            )}
          </section>
        </div>
      )}
    </>
  );
}
