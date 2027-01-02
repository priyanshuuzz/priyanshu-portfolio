import { paths, closest, baseLook, near, type Avatar, type Look, type Social } from "../src/world/paths";
import type { Storage } from "./world";

type Resident = Avatar & {
  blocked: string[];
  friends: string[];
  requests: string[];
  treasures: number[];
  lastTalk: number;
  lease: string;
};
type Village = { players: Record<string, Resident>; mail: Social["mail"] };
const ttl = 35000;
const roomLimit = 12;
const fresh = (name: string): Resident => ({
  name,
  look: {
    ...baseLook,
    outfit: name.charCodeAt(0) % 5,
    hair: name.charCodeAt(1) % 4,
    hat: name.charCodeAt(2) % 3,
  },
  zone: 0,
  room: 1,
  node: 0,
  pose: "idle",
  until: 0,
  at: 0,
  blocked: [],
  friends: [],
  requests: [],
  treasures: [],
  lastTalk: 0,
  lease: "",
});
const without = (a: string[], n: string) => a.filter((x) => x !== n);
function hidden(a: Resident, b: Resident) {
  return a.blocked.includes(b.name) || b.blocked.includes(a.name);
}
export async function excluded(store: Storage, name: string) {
  const v = (await store.read("village"))?.data as Village | undefined;
  const self = v?.players[name];
  return new Set(
    self && v
      ? Object.values(v.players)
          .filter((p) => hidden(self, p))
          .map((p) => p.name)
      : [],
  );
}
export async function social(
  store: Storage,
  name: string,
  lease: string,
  input: string,
  fail: (s: string) => never,
) {
  const { op, target = "", text = "", zone, node, look, pose, room } = JSON.parse(input);
  if (typeof target !== "string" || typeof text !== "string") return fail("Invalid input.");
  for (let retry = 0; retry < 8; retry++) {
    const entry = await store.read("village");
    const village = (entry?.data ?? { players: {}, mail: [] }) as Village;
    const players = village.players;
    const now = Date.now(),
      current = (p: Resident) => p.at > now - ttl;
    const self = (players[name] ??= fresh(name));
    const all = Object.values(players);
    const other = Object.prototype.hasOwnProperty.call(players, target) ? players[target] : undefined;
    const online = all.filter((p) => p !== self && current(p));
    const at = (z: number, r: number) => online.filter((p) => p.zone === z && p.room === r);
    const before = JSON.stringify(village);
    const arrive = !current(self);
    village.mail = village.mail.filter((m) => m.at > now - 86400000);
    for (const p of all) if (p.until <= now && p.said) p.said = "";
    let changed = arrive;
    if (op === "depart") {
      if (self.lease !== lease) return { ok: true };
      self.at = 0;
      self.lease = "";
      changed = true;
    } else {
      if (arrive || op === "travel" || (op === "enter" && zone !== undefined && zone !== self.zone)) {
        const z = zone ?? self.zone;
        if (!Number.isInteger(z) || !paths[z]) return fail("Choose a destination.");
        let r = 1;
        if (room !== undefined) {
          if (!Number.isInteger(room) || room < 1 || room > 1000 || !at(z, room).length)
            return fail("That group moved away.");
          r = room;
          if (at(z, r).length >= roomLimit) return fail("This island is full.");
        } else while (at(z, r).length >= roomLimit) r++;
        self.zone = z;
        self.room = r;
        self.node = closest(
          z,
          paths[z].nodes[0],
          at(z, r).map((p) => p.node),
        );
        self.pose = "idle";
        self.said = "";
        self.until = 0;
        changed = true;
      }
      if (arrive || op !== "watch" || now - self.at > 12000) self.at = now;
      self.lease = lease;
      const otherPlayer = () => {
        if (!other || other === self || hidden(self, other)) return fail("Player unavailable.");
        return other;
      };
      const message = () => {
        const content = text.trim().replace(/\s+/g, " ");
        if (!content || content.length > 150) return fail("Use 1–150 characters.");
        if (now - self.lastTalk < 900) return fail("Wait a second before sending.");
        self.lastTalk = now;
        return content;
      };
      if (op === "move" || op === "meet") {
        const friend = op === "meet" ? otherPlayer() : undefined;
        if (friend && (!current(friend) || friend.zone !== self.zone || friend.room !== self.room))
          return fail("Travel to their island first.");
        const n = friend?.node ?? node;
        if (!Number.isInteger(n) || !paths[self.zone].nodes[n] || zone !== self.zone)
          return fail("Tap a path on this island.");

        self.node = closest(
          self.zone,
          paths[self.zone].nodes[n],
          at(self.zone, self.room).map((p) => p.node),
        );
        self.pose = "idle";
        self.said = "";
        self.until = 0;
        changed = true;
      } else if (op === "emote" || op === "say") {
        if (op === "say") {
          self.said = message();
          self.until = now + 11000;
        } else {
          if (!["sit", "idle", "wave", "heart", "laugh"].includes(pose)) return fail("Unknown action.");
          self.pose = pose;
          self.said = "";
          self.until = now + 3800;
        }
        changed = true;
      } else if (op === "dress") {
        const limits: Look = {
          hair: 4,
          skin: 4,
          outfit: 6,
          shoes: 4,
          hat: 4,
          pet: 4,
          status: 4,
          home: 4,
          kind: 3,
        };
        const next = { ...baseLook };
        for (const k of Object.keys(limits) as (keyof Look)[]) {
          if (!Number.isInteger(look?.[k]) || look[k] < 0 || look[k] >= limits[k])
            return fail("Invalid wardrobe choice.");
          next[k] = look[k];
        }
        const town = (await store.read("town"))?.data as { players: Record<string, { xp: number }> };
        const xp = town?.players[name]?.xp ?? 0;
        if ((next.outfit === 5 && xp < 30) || (next.hat === 3 && xp < 60))
          return fail("Earn more WordBlitz XP first.");
        if (next.pet === 3 && !self.treasures.includes(0)) return fail("Discover the forest portal first.");
        self.look = next;
        changed = true;
      } else if (op === "find") {
        if (self.zone !== 2 || ![4, 23, 11].includes(self.node))
          return fail("Walk to the portal, beach or café.");
        const i = [4, 23, 11].indexOf(self.node);
        if (!self.treasures.includes(i)) self.treasures.push(i);
      } else if (op === "unblock") {
        self.blocked = without(self.blocked, target);
        changed = true;
      } else if (op === "block" || op === "remove") {
        const p = otherPlayer();
        for (const [a, b] of [
          [p, self],
          [self, p],
        ]) {
          a.friends = without(a.friends, b.name);
          a.requests = without(a.requests, b.name);
        }
        if (op === "block") self.blocked.push(target);
        changed = true;
      } else if (op === "friend") {
        const p = otherPlayer();
        if (self.requests.includes(target)) {
          self.requests = without(self.requests, target);
          self.friends.push(target);
          p.friends.push(name);
        } else if (!p.requests.includes(name) && !self.friends.includes(target)) p.requests.push(name);
        changed = true;
      } else if (op === "whisper") {
        const p = otherPlayer();
        if (!self.friends.includes(p.name) && (!current(p) || !near(self, p)))
          return fail("Meet nearby or become friends first.");
        village.mail = [
          ...village.mail.filter((m) => m.at > now - 86400000),
          { from: name, to: p.name, text: message(), at: now },
        ].slice(-400);
        changed = true;
      } else if (!["enter", "watch", "travel"].includes(op)) return fail("Unknown island action.");
    }
    if (JSON.stringify(village) !== before) {
      if (!(await store.write("village", village, entry?.etag))) continue;
      if (changed) await store.notify?.("world").catch(() => console.warn("Island sync delayed"));
    }
    const visible = (p: Resident) => !hidden(self, p);
    const asAvatar = (p: Resident): Avatar => ({
      name: p.name,
      zone: p.zone,
      room: p.room,
      node: p.node,
      look: p.look,
      pose: p.pose === "sit" || p.until > now ? p.pose : "idle",
      said: p.until > now && near(self, p) ? p.said : undefined,
      until: p.until,
      at: p.at,
    });
    const data: Social = {
      self: asAvatar(self),
      people: online.filter(visible).map(asAvatar),
      blocked: self.blocked,
      friends: self.friends,
      requests: self.requests,
      sent: all.filter((p) => p.requests.includes(name)).map((p) => p.name),
      mail: village.mail
        .filter(
          (m) =>
            (m.from === name || m.to === name) &&
            visible(players[m.from]) &&
            visible(players[m.to]) &&
            m.at > now - 86400000,
        )
        .slice(-50),
      now,
      treasures: self.treasures,
    };
    return data;
  }
  return fail("Busy island. Please retry.");
}
