import { live, notify } from "./events";
import { createServer } from "node:http";
import { createDatabaseConnector } from "@aws-amplifygen3/db-js";
import pg from "pg";
import { handle, type Storage } from "./world";

let pool: Promise<pg.Pool> | undefined;
async function connect() {
  const config = await createDatabaseConnector().pgConfig();
  const db = new pg.Pool({ ...config, max: 3, idleTimeoutMillis: 15000, connectionTimeoutMillis: 8000 });
  db.on("error", () => console.error("Idle database connection closed"));
  return db;
}
function database() {
  return (pool ??= connect().catch((error) => {
    pool = undefined;
    throw error;
  }));
}
const storage: Storage = {
  live,
  notify,
  async read(key) {
    const db = await database();
    const rows = await db.query("select data, version::text as etag from public.pip_records where key=$1", [
      key,
    ]);
    return rows.rows[0] ?? null;
  },
  async write(key, value, etag) {
    const db = await database();
    const data = JSON.stringify(value);
    const result = etag
      ? await db.query(
          "update public.pip_records set data=$2,version=version+1 where key=$1 and version=$3",
          [key, data, etag],
        )
      : await db.query("insert into public.pip_records(key,data) values($1,$2) on conflict do nothing", [
          key,
          data,
        ]);
    return result.rowCount === 1;
  },
  async remove(key) {
    await (await database()).query("delete from public.pip_records where key=$1", [key]);
  },
};

createServer(async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST" || req.url !== "/api/world") return res.writeHead(404).end();
  try {
    let body = "";
    req.setEncoding("utf8");
    for await (const chunk of req) {
      body += chunk;
      if (body.length > 1500) return res.writeHead(413).end();
    }
    const host = req.headers.host;
    const request = new Request("https://" + host + "/api/world", {
      method: "POST",
      body,
      headers: {
        origin: req.headers.origin ?? "",
        cookie: req.headers.cookie ?? "",
        "content-type": req.headers["content-type"] ?? "",
      },
    });
    const ip = String(req.headers["x-forwarded-for"] ?? req.socket.remoteAddress)
      .split(",")
      .at(-1)!
      .trim();
    const reply = await handle(request, storage, ip);
    res.writeHead(reply.status, Object.fromEntries(reply.headers));
    res.end(await reply.text());
  } catch {
    res
      .writeHead(503, { "content-type": "application/json" })
      .end(JSON.stringify({ error: "Please retry in a moment." }));
  }
}).listen(Number(process.env.PORT ?? 3000), process.env.HOST ?? "127.0.0.1");
