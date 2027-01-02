import { it, expect, vi } from "vitest";
import { handle, type Storage } from "../../server/world";

function island() {
  const db = new Map<string, { data: unknown; etag: string }>();
  let version = 0;
  const storage: Storage = {
    async read(k) {
      return structuredClone(db.get(k) ?? null);
    },
    async write(k, data, etag) {
      if (db.get(k)?.etag !== etag) return false;
      db.set(k, { data: structuredClone(data), etag: String(++version) });
      return true;
    },
    async remove(k) {
      db.delete(k);
    },
  };
  return function browser() {
    let cookie = "";
    return async (action: string, value = "", code = "", password = "test-only-credential") => {
      const origin = "https://example.test";
      const res = await handle(
        new Request(origin + "/world", {
          method: "POST",
          headers: { origin, cookie, "content-type": "application/json" },
          body: JSON.stringify({ action, value, code, password }),
        }),
        storage,
        "test",
      );
      cookie = res.headers.get("set-cookie")?.split(";")[0] ?? cookie;
      return { status: res.status, ...(await res.json()) };
    };
  };
}
it("rejects unsigned play, duplicate registration and incorrect passwords", async () => {
  const browser = island(),
    a = browser(),
    b = browser();
  expect((await a("quick")).status).toBe(401);
  expect((await a("register", "apple")).status).toBe(200);
  expect((await b("register", "APPLE")).status).toBe(400);
  expect((await b("login", "apple", "", "incorrect-password")).status).toBe(400);
  await a("logout");
  expect((await a("status")).status).toBe(401);
  expect((await b("login", "apple")).me.name).toBe("apple");
});
it("allows one concurrent join, enforces turns and awards timeout XP once", async () => {
  const browser = island(),
    a = browser(),
    b = browser(),
    c = browser();
  await a("register", "apple");
  await b("register", "berry");
  await c("register", "cider");
  const { room } = await a("create");
  await a("invite", "berry", room.code);
  expect((await b("status")).me.invites[0].code).toBe(room.code);
  const joined = await Promise.all([b, c].map((player) => player("join", room.code)));
  expect(joined.map((x) => x.status).sort()).toEqual([200, 400]);
  const other = joined[0].status === 200 ? b : c;
  expect((await other("word", "apple", room.code)).error).toMatch(/turn/);
  expect((await a("word", room.words[0], room.code)).error).toMatch(/Already/);
  const clock = vi.spyOn(Date, "now").mockReturnValue(room.deadline + 1000);
  try {
    expect((await other("status")).me.xp).toBe(30);
    expect((await other("status")).me.games).toBe(1);
    expect((await a("status")).me.wins).toBe(0);
  } finally {
    clock.mockRestore();
  }
});

it("isolates guest access, preserves case, limits chat and restricts deletion to the author", async () => {
  const browser = island(),
    a = browser(),
    b = browser();
  expect((await a("chat", "Hello")).status).toBe(401);
  await a("register", "alice");
  await b("register", "berry");
  const msg = (await a("chat", "Hello Harbor")).chat[0];
  expect(msg.text).toBe("Hello Harbor");
  expect((await a("chat", "again")).status).toBe(400);
  expect((await b("unsend", msg.id)).chat).toHaveLength(1);
  expect((await a("unsend", msg.id)).chat).toHaveLength(0);
  expect((await b("chat", "x".repeat(281))).status).toBe(400);
});
it("keeps presence, speech, friends, whispers, challenges and blocks scoped", async () => {
  const browser = island(),
    a = browser(),
    b = browser(),
    c = browser();
  await a("register", "alice");
  await b("register", "berry");
  await c("register", "carol");
  const send = (user: ReturnType<typeof browser>, op: string, params = {}) =>
    user("social", JSON.stringify({ op, ...params }));
  await send(a, "enter");
  const seen = await send(b, "enter");
  expect(seen.people[0].name).toBe("alice");
  expect(seen.people[0].node).not.toBe(seen.self.node);
  await send(c, "travel", { zone: 2 });
  await send(a, "say", { text: "Hi!" });
  expect((await send(b, "watch")).people[0].said).toBe("Hi!");
  expect((await send(c, "watch")).people[0].said).toBeUndefined();
  await send(a, "friend", { target: "berry" });
  expect((await send(b, "friend", { target: "alice" })).friends).toContain("alice");
  await send(b, "whisper", { target: "alice", text: "Private" });
  expect((await send(a, "watch")).mail).toHaveLength(1);
  expect((await send(c, "watch")).mail).toHaveLength(0);
  const room = (await a("challenge", "berry")).room;
  expect((await b("status")).me.invites[0].code).toBe(room.code);
  await send(b, "block", { target: "alice" });
  expect((await send(a, "watch")).people.map((p: { name: string }) => p.name)).not.toContain("berry");
  expect((await b("join", room.code)).status).toBe(400);
  expect((await send(a, "friend", { target: "berry" })).status).toBe(400);
  await c("logout");
  expect((await send(a, "watch")).people).toHaveLength(0);
});
it("expires idle players and rejects out-of-map positions", async () => {
  const browser = island(),
    a = browser(),
    b = browser();
  await a("register", "alice");
  await b("register", "berry");
  await a("social", '{"op":"enter"}');
  expect((await a("social", '{"op":"move","zone":0,"node":99}')).status).toBe(400);
  const clock = vi.spyOn(Date, "now").mockReturnValue(Date.now() + 40000);
  try {
    expect((await b("social", '{"op":"enter"}')).people).toHaveLength(0);
  } finally {
    clock.mockRestore();
  }
});

it("splits crowded islands and keeps clothing changes on the account", async () => {
  const browser = island();
  let last;
  for (let i = 0; i < 13; i++) {
    const user = browser();
    await user("register", "guest" + i);
    last = await user("social", JSON.stringify({ op: "enter" }));
    expect(last.self.room).toBe(i === 12 ? 2 : 1);
  }
  expect(last.people).toHaveLength(12);
  const user = browser();
  await user("login", "guest0");
  const old = await user("social", JSON.stringify({ op: "watch" }));
  expect(
    (await user("social", JSON.stringify({ op: "dress", look: { ...old.self.look, hat: 3 } }))).status,
  ).toBe(400);
  await user("social", JSON.stringify({ op: "dress", look: { ...old.self.look, kind: 2 } }));
  await user("logout");
  await user("login", "guest0");
  expect((await user("social", JSON.stringify({ op: "enter" }))).self.look.kind).toBe(2);
}, 15000);
