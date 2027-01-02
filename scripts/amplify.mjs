import { build } from "esbuild";
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";

// The language packs exceed the CLI upload window on slow connections.
// Restore only the two pinned public assets when missing from the source archive.
const models = {
  "hi-mr-ur.tzf.gz": "5f537351717b1770462a9d5b5c073e02a8f861b7610afcf517f7b7127cff3840",
  "en-ru-uk.tzf.gz": "5215d4e6c90b9c119f1267862d83833ba5b6ea9c28c5df4ebefe4265e26f2f53",
};
for (const [name, digest] of Object.entries(models)) {
  const path = "public/voice/" + name;
  const local = await readFile(path).catch((error) => {
    if (error.code !== "ENOENT") throw error;
  });
  let bytes = local;
  if (!bytes) {
    const res = await fetch(
      "https://raw.githubusercontent.com/priyanshuuzz/priyanshu-portfolio/48de16fb0b4d38255f6504e1161d41044048ca5e/" +
        path,
    );
    if (!res.ok) throw Error("Missing voice pack " + name);
    bytes = Buffer.from(await res.arrayBuffer());
  }
  if (createHash("sha256").update(bytes).digest("hex") !== digest) throw Error("Invalid voice pack " + name);
  if (!local) await writeFile(path, bytes);
}
await build({
  entryPoints: ["server/amplify.ts"],
  platform: "node",
  format: "esm",
  packages: "external",
  bundle: true,
  outfile: "pip-api.mjs",
  target: "node22",
});
