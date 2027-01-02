import { social, excluded } from "./social";
import { randomBytes, scrypt, timingSafeEqual, createHash } from "node:crypto";
import { promisify } from "node:util";
import { validateWord, WORD_LIST } from "./words";

const derive = promisify(scrypt);
const token = () => randomBytes(32).toString("hex");
const hash = (value: string) => createHash("sha256").update(value).digest("hex");
type Player = {
  invites?: { from: string; code: string }[];
  name: string;
  wins: number;
  games: number;
  xp: number;
  history: string[];
};
type Room = {
  code: string;
  players: string[];
  words: string[];
  deadline: number;
  quick: boolean;
  winner?: string;
  dismissed?: string[];
};
type ChatLine = { id: string; from: string; text: string; at: number };
type Town = { rooms: Room[]; players: Record<string, Player> };
export interface Storage {
  live?: { host: string; key: string };
  notify?: (channel: "world" | "chat") => Promise<void>;
  read(key: string): Promise<{ data: unknown; etag?: string } | null>;
  write(key: string, value: unknown, etag?: string): Promise<boolean>;
  remove(key: string): Promise<void>;
}
class Problem extends Error {}
const fail = (message: string): never => {
  throw new Problem(message);
};
const turn = (r: Room) => r.players[(r.words.length - 1) % 2];
function finish(town: Town, r: Room, loser: string) {
  r.winner = loser ? r.players.find((n) => n !== loser)! : "Draw";
  r.deadline = Date.now() + 86400000;
  for (const n of r.players) {
    if (n === "Pip") continue;
    const p = town.players[n];
    const win = n === r.winner;
    p.games++;
    if (win) p.wins++;
    p.xp += r.players.includes("Pip") ? (win ? 10 : 0) : win ? 30 : 5;
    p.history = [
      (r.winner === "Draw" ? "Drew" : win ? "Won" : "Lost") +
        " vs " +
        r.players.find((x) => x !== n) +
        " · " +
        r.words.length +
        " words",
      ...p.history,
    ].slice(0, 10);
  }
}
function play(town: Town, name: string, action: string, value: string, code: string, blocked: Set<string>) {
  const now = Date.now();
  const raw = value.trim();
  value = raw.toLowerCase();
  const me = (town.players[name] ??= { name, wins: 0, games: 0, xp: 0, history: [] });
  const contains = (r: Room) => r.players.includes(name) && !r.dismissed?.includes(name);
  for (const r of town.rooms) {
    if (!r.winner && r.players.length === 2 && r.deadline <= now) finish(town, r, turn(r));
  }
  town.rooms = town.rooms.filter((r) => r.deadline > now);
  let room = town.rooms.find((r) => contains(r) && !r.winner) ?? town.rooms.find((r) => contains(r));
  if (action === "invite") {
    if (!room || room.code !== code || room.players.length !== 1 || room.quick)
      return fail("Create a private room first.");
    if (!Object.prototype.hasOwnProperty.call(town.players, value) || value === name)
      return fail("Enter a friend’s Pip World username.");
    const friend = town.players[value];
    friend.invites = [{ from: name, code }, ...(friend.invites ?? []).filter((x) => x.from !== name)].slice(
      0,
      8,
    );
  }
  if (["bot", "quick", "create", "join", "challenge"].includes(action)) {
    if (action === "join" && room?.code === value.toUpperCase() && !room.winner)
      fail("You’re already here. Your friend needs a separate account on another device or browser.");
    if (room && !room.winner) fail("Finish or leave your current room first.");
    for (const old of town.rooms) if (old.winner && contains(old)) (old.dismissed ??= []).push(name);
    const waiting = town.rooms.filter((r) => r.players.length === 1 && !blocked.has(r.players[0]));
    const match =
      action === "quick"
        ? waiting.find((r) => r.quick)
        : action === "join"
          ? waiting.find((r) => r.code === value.toUpperCase())
          : undefined;
    if (!match && action === "join") fail("Check the room code. It may be full or expired.");
    if (match) {
      room = match;
      room.players.push(name);
      room.deadline = now + 30000;
    } else {
      let id: string;
      do {
        id = randomBytes(4).toString("hex").toUpperCase();
      } while (town.rooms.some((r) => r.code === id));
      room = {
        code: id,
        players: action === "bot" ? [name, "Pip"] : [name],
        quick: action === "quick",
        deadline: now + (action === "bot" ? 30000 : 600000),
        words: [WORD_LIST[Math.floor(Math.random() * WORD_LIST.length)]],
      };
      town.rooms.unshift(room);
      if (action === "challenge") {
        if (!Object.prototype.hasOwnProperty.call(town.players, value) || value === name)
          return fail("Player unavailable.");
        const p = town.players[value];
        p.invites = [{ from: name, code: id }, ...(p.invites ?? []).filter((i) => i.from !== name)].slice(
          0,
          8,
        );
      }
    }
  } else if (action === "word" || action === "leave") {
    if (!room || room.code !== code) return fail("This room has closed.");
    if (action === "leave") {
      if (!room.winner && room.players.length === 2) finish(town, room, name);
      else {
        if (room.winner) (room.dismissed ??= []).push(name);
        else town.rooms = town.rooms.filter((r) => r !== room);
        room = undefined;
      }
    } else if (!room.winner) {
      if (room.players.length !== 2 || turn(room) !== name) fail("Wait for your turn.");
      const check = validateWord(value, room.words.at(-1)!, new Set(room.words));
      if (!check.valid) fail(check.reason || "Try another word.");
      room.words.push(value);
      room.deadline = now + 30000;
      if (turn(room) === "Pip") {
        const options = WORD_LIST.filter((w) => w.startsWith(value.slice(-1)) && !room!.words.includes(w));
        if (options.length) room.words.push(options[Math.floor(Math.random() * options.length)]);
        else finish(town, room, "Pip");
      }
      if (!room.winner && room.words.length >= 21) finish(town, room, "");
    }
  }
  if (me.invites)
    me.invites = me.invites.filter((invite) =>
      town.rooms.some((r) => r.code === invite.code && r.players.length === 1),
    );
  const ranks = Object.values(town.players)
    .filter((p) => p.games)
    .sort((a, b) => b.xp - a.xp)
    .slice(0, 20)
    .map(({ name, wins, xp }) => ({ name, wins, xp }));
  return {
    me: { ...me, invites: me.invites?.filter((i) => !blocked.has(i.from)) },
    room: room ?? null,
    ranks,
    now,
  };
}
export async function handle(request: Request, store: Storage, ip: string) {
  const headers = new Headers({ "Cache-Control": "no-store" });
  function reply(value: unknown, status = 200) {
    return Response.json(value, { status, headers });
  }
  try {
    const url = new URL(request.url);
    if (
      request.method !== "POST" ||
      request.headers.get("origin") !== url.origin ||
      request.headers.get("content-type") !== "application/json"
    )
      return reply({ error: "Invalid request" }, 403);
    const body = await request.text();
    if (body.length > 1500) fail("Request too long.");
    const { action, value = "", password = "", code = "" } = JSON.parse(body);
    if (![action, value, password, code].every((x) => typeof x === "string")) fail("Invalid fields.");
    const id = request.headers.get("cookie")?.match(/(?:^|; )pip_session=([a-f0-9]{64})/)?.[1];
    const cookie = (sid: string, age: number) =>
      headers.set(
        "Set-Cookie",
        "pip_session=" +
          sid +
          "; Path=/; HttpOnly; SameSite=Lax; Max-Age=" +
          age +
          (url.protocol === "https:" ? "; Secure" : ""),
      );
    const sessionKey = "session/" + hash(id ?? "");
    if (action === "logout") {
      const active = id ? ((await store.read(sessionKey))?.data as { name: string } | undefined) : undefined;
      if (active)
        await social(store, active.name, sessionKey, JSON.stringify({ op: "depart" }), fail).catch(() => {});
      if (id) await store.remove(sessionKey);
      cookie("", 0);
      return reply({ me: null });
    }
    let name = "";
    if (action === "register" || action === "login") {
      name = value.trim().toLowerCase();
      if (
        !/^[a-z][a-z0-9_]{2,19}$/.test(name) ||
        Object.prototype.hasOwnProperty.call(Object.prototype, name)
      )
        fail("Use 3–20 letters, numbers or underscores. Start with a letter.");
      if (password.length < 10 || password.length > 128) fail("Use a password of 10–128 characters.");
      const rateKey = "rate/" + hash(ip);
      const rate = await store.read(rateKey);
      const quota = rate?.data as { until: number; count: number } | undefined;
      const next = quota && quota.until > Date.now() ? quota : { until: Date.now() + 300000, count: 0 };
      if (++next.count > 20 || !(await store.write(rateKey, next, rate?.etag)))
        fail("Too many attempts. Try again in five minutes.");
      const key = "person/" + name;
      const account = (await store.read(key))?.data as { salt: string; pass: string } | undefined;
      const salt = account?.salt ?? token();
      const pass = (await derive(password, salt, 64)) as Buffer;
      if (action === "register") {
        if (account || !(await store.write(key, { salt, pass: pass.toString("hex") })))
          fail("That name is taken. Try signing in.");
      } else if (!account || !timingSafeEqual(pass, Buffer.from(account.pass, "hex")))
        fail("Check your username and password.");
      const sid = token();
      if (!(await store.write("session/" + hash(sid), { name, expires: Date.now() + 604800000 })))
        fail("Please sign in again.");
      cookie(sid, 604800);
    } else {
      const session = id
        ? ((await store.read(sessionKey))?.data as { name: string; expires: number } | undefined)
        : null;
      if (!session || session.expires <= Date.now()) return reply({ me: null }, 401);
      name = session.name;
    }
    if (action === "social") return reply(await social(store, name, sessionKey, value, fail));
    const blocked = await excluded(store, name);
    if (["challenge", "invite"].includes(action) && blocked.has(value.toLowerCase().trim()))
      fail("Player unavailable.");
    if (["chat", "unsend", "messages"].includes(action)) {
      for (let attempt = 0; attempt < 6; attempt++) {
        const entry = await store.read("chatroom");
        const now = Date.now();
        const previous = (entry?.data ?? []) as ChatLine[];
        let chat = previous.filter((m) => now - m.at < 86400000);
        if (action === "chat") {
          const text = value.trim().replace(/\s+/g, " ");
          if (!text || text.length > 280) fail("Write 1–280 characters.");
          if (chat.some((m) => m.from === name && now - m.at < 1500))
            fail("Give it a moment before sending again.");
          chat = [...chat, { id: randomBytes(12).toString("hex"), from: name, text, at: now }].slice(-50);
        }
        if (action === "unsend") chat = chat.filter((m) => m.from !== name || m.id !== value);
        if (action !== "chat" && chat.length === previous.length)
          return reply({ chat: chat.filter((m) => !blocked.has(m.from)) });
        if (await store.write("chatroom", chat, entry?.etag)) {
          await store.notify?.("chat").catch((e) => console.warn("Chat sync unavailable", e.name, e.code));
          return reply({ chat: chat.filter((m) => !blocked.has(m.from)) });
        }
      }
      fail("Chat busy. Try again.");
    }
    // Compare-and-swap prevents simultaneous joins or submissions overwriting one another.
    for (let attempt = 0; attempt < 6; attempt++) {
      const snapshot = await store.read("town");
      const town = (snapshot?.data ?? { rooms: [], players: {} }) as Town;
      const before = JSON.stringify(town);
      const result = { ...play(town, name, action, value, code, blocked), live: store.live };
      if (JSON.stringify(town) === before) return reply(result);
      if (await store.write("town", town, snapshot?.etag)) {
        // A failed event must never invalidate an already committed move.
        if (!["login", "register"].includes(action))
          await store.notify?.("world").catch((e) => console.warn("Live sync unavailable", e.name, e.code));
        return reply(result);
      }
    }
    return fail("Room busy. Try again.");
  } catch (error) {
    if (error instanceof Problem || error instanceof SyntaxError) return reply({ error: error.message }, 400);
    console.error("Pip World storage error", error instanceof Error ? error.name : "Unknown");
    return reply({ error: "World service unavailable. Please retry." }, 503);
  }
}
