import type { Plugin } from "vite";

import { handle, type Storage } from "./world";
import type { Connect } from "vite";

// One shared, ephemeral store per local Vite process. Production uses Netlify Blobs.
function mount(middlewares: Connect.Server) {
  const data = new Map<string, { data: unknown; etag: string }>();
  let version = 0;
  const storage: Storage = {
    async read(key) {
      return structuredClone(data.get(key) ?? null);
    },
    async write(key, value, etag) {
      if (data.get(key)?.etag !== etag) return false;
      data.set(key, { data: structuredClone(value), etag: String(++version) });
      return true;
    },
    async remove(key) {
      data.delete(key);
    },
  };
  middlewares.use("/.netlify/functions/world", async (req, res) => {
    try {
      let body = "";
      for await (const chunk of req) {
        body += chunk;
        if (body.length > 1500) {
          res.writeHead(413).end();
          return;
        }
      }
      const request = new Request("http://" + req.headers.host + "/.netlify/functions/world", {
        method: "POST",
        headers: {
          origin: req.headers.origin ?? "",
          cookie: req.headers.cookie ?? "",
          "content-type": req.headers["content-type"] ?? "",
        },
        body,
      });
      const response = await handle(request, storage, req.socket.remoteAddress ?? "local");
      res.writeHead(response.status, Object.fromEntries(response.headers));
      res.end(await response.text());
    } catch {
      res.writeHead(500).end();
    }
  });
}
export const localWorld: Plugin = {
  name: "pip-local",
  configureServer(server) {
    mount(server.middlewares);
  },
  configurePreviewServer(server) {
    mount(server.middlewares);
  },
};
