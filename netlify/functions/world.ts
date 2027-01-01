import { getStore } from "@netlify/blobs";
import { handle } from "../../server/world";
export default async function world(request: Request, context: { ip: string; deploy: { id: string } }) {
  const production = [
    "priyanshu-ojha.netlify.app",
    "buildwithpriyanshu.tech",
    "www.buildwithpriyanshu.tech",
  ].includes(new URL(request.url).hostname);
  const name = production ? "pip-world-live" : "pip-preview-" + context.deploy.id;
  const store = getStore({ name, consistency: "strong" });
  return handle(
    request,
    {
      read: (key) => store.getWithMetadata(key, { type: "json" }),
      write: async (key, data, etag) =>
        (await store.setJSON(key, data, etag ? { onlyIfMatch: etag } : { onlyIfNew: true })).modified,
      remove: (key) => store.delete(key),
    },
    context.ip,
  );
}
