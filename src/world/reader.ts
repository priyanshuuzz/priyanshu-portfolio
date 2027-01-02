// TypeScript adaptation of Blood Browser's enter/leave Markdown traversal.
// pkg/extract/markdown.blood @ 964bbcdd3333c7bab84d083195aee281812829a8.
// Copyright (c) 2026 Context.dev and Blood Browser contributors, MIT.
// See public/blood-browser-license.txt. Parsing is inert, no scripts or asset loads.
import { Parser } from "htmlparser2";
export function readPage(html: string) {
  let out = "",
    mute = 0;
  const stack: { ignored: boolean; block: boolean; start: number; marker: string }[] = [];
  const parser = new Parser({
    onopentag(tag, attrs) {
      const ignored =
        /^(head|script|style|noscript|iframe|form|svg|nav|footer|template)$/.test(tag) ||
        "hidden" in attrs ||
        attrs["aria-hidden"] === "true";
      if (ignored) mute++;
      const block = /^(h[1-6]|p|br|div|li|section|article|blockquote|tr|hr|pre)$/.test(tag);
      const marker = /^h[1-6]$/.test(tag)
        ? "#".repeat(Number(tag[1])) + " "
        : tag === "li"
          ? "• "
          : tag === "blockquote"
            ? "> "
            : "";
      if (!mute && block) out += "\n";
      stack.push({ ignored, block, marker, start: out.length });
      if (!mute) out += marker;
    },
    ontext(text) {
      if (!mute) out += text.replace(/\s+/g, " ");
    },
    onclosetag() {
      const frame = stack.pop();
      if (!frame) return;
      if (!mute && frame.block) {
        if (out.length === frame.start + frame.marker.length) out = out.slice(0, frame.start);
        else out += "\n";
      }
      if (frame.ignored) mute--;
    },
  });
  parser.end(html);
  return out
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean)
    .join("\n\n");
}
export function destination(input: string) {
  const text = input.trim();
  if (!text || /^(javascript|file|data|http|blob):/i.test(text)) return null;
  if (!/^https:\/\//i.test(text) && !/^([a-z0-9-]+\.)+[a-z]{2,}(\/|$)/i.test(text))
    return "https://duckduckgo.com/?q=" + encodeURIComponent(text);
  try {
    const url = new URL(/^https:/i.test(text) ? text : "https://" + text);
    if (url.protocol !== "https:" || url.username || url.password) return null;
    for (const key of [...url.searchParams.keys()])
      if (/^(utm_.*|fbclid|gclid|mc_eid|msclkid)$/i.test(key)) url.searchParams.delete(key);
    return url.href;
  } catch {
    return null;
  }
}
