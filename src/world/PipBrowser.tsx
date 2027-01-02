import { useState, useEffect, useRef } from "react";
import { Compass, ExternalLink, ArrowLeft, BookOpen } from "lucide-react";
import { readPage, destination } from "./reader";
type Page = { title: string; body: string; url?: string };
export function PipBrowser() {
  const [address, type] = useState(""),
    [pages, set] = useState<Page[]>([]),
    [loading, load] = useState(false);
  const request = useRef<AbortController>();
  useEffect(() => () => request.current?.abort(), []);
  const url = destination(address),
    page = pages.at(-1);
  function add(p: Page) {
    set((old) => [...old.slice(-4), p]);
  }
  async function read(input: string) {
    const topic = input.trim();
    if (!topic) return;
    const target = destination(topic);
    if (!target) return;
    const search = new URL(target).hostname === "duckduckgo.com" && !topic.includes("duckduckgo.com");
    const link = search
      ? "https://en.wikipedia.org/api/rest_v1/page/html/" + encodeURIComponent(topic.replace(/ /g, "_"))
      : target;
    const ctrl = new AbortController();
    request.current = ctrl;
    load(true);
    try {
      const res = await fetch(link, {
        credentials: "omit",
        referrerPolicy: "no-referrer",
        cache: "no-store",
        signal: AbortSignal.any([ctrl.signal, AbortSignal.timeout(9000)]),
      });
      if (!res.ok || !res.body || !res.headers.get("content-type")?.includes("text/html")) throw Error();
      const stream = res.body.getReader();
      const decoder = new TextDecoder();
      let text = "";
      while (text.length < 1000000) {
        const part = await stream.read();
        if (part.done) break;
        text += decoder.decode(part.value, { stream: true });
      }
      await stream.cancel();
      const body = readPage(text).slice(0, 32000);
      if (!body) throw Error();
      add({
        title: search ? topic : new URL(link).hostname,
        body,
        url: search ? "https://en.wikipedia.org/wiki/" + encodeURIComponent(topic) : link,
      });
    } catch {
      if (!ctrl.signal.aborted)
        add({
          title: "Reader unavailable",
          body: "This page cannot be read here. Open it in a new tab or import a saved HTML file.",
          url: target,
        });
    } finally {
      load(false);
    }
  }
  return (
    <>
      <div className="harbor-label">
        <b>
          <Compass size={18} /> Pip Browser
        </b>
        <button
          onClick={() => {
            request.current?.abort();
            type("");
            set([]);
          }}
        >
          Clear session
        </button>
      </div>
      <form
        className="pw-row"
        onSubmit={(e) => {
          e.preventDefault();
          void read(address);
        }}
      >
        <input
          value={address}
          onChange={(e) => type(e.target.value)}
          aria-label="Topic or URL"
          autoComplete="off"
          placeholder="Wikipedia topic or HTTPS URL"
        />
        <button disabled={loading || !url} className="pw-go">
          {loading ? "Reading…" : "Read"}
        </button>
      </form>
      {url && (
        <a className="pw-alt" target="_blank" rel="noopener noreferrer" href={url}>
          {new URL(url).hostname === "duckduckgo.com" ? "Search DuckDuckGo" : "Open " + new URL(url).hostname}
          <ExternalLink size={16} />
        </a>
      )}
      {page ? (
        <>
          <button className="harbor-label" onClick={() => set(pages.slice(0, -1))}>
            <ArrowLeft size={18} /> Back
          </button>
          <h3>{page.title}</h3>
          <article className="pip-read">{page.body}</article>
          {page.url && (
            <a target="_blank" rel="noreferrer noopener" href={page.url}>
              Open source ↗
            </a>
          )}
        </>
      ) : (
        <>
          <div className="pw-discover">
            <BookOpen />
            <h2>Discover</h2>
            <p>Explore Wikipedia in text mode.</p>
            {["Lighthouse", "Butterfly", "Milky Way"].map((t) => (
              <button
                disabled={loading}
                key={t}
                onClick={() => {
                  type(t);
                  void read(t);
                }}
              >
                {t}
              </button>
            ))}
          </div>
          <label>
            Read saved HTML on this device
            <input
              aria-label="Import saved HTML"
              type="file"
              accept=".html,.htm"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                add({
                  title: file.name,
                  body:
                    file.size > 1000000
                      ? "Choose a file under 1 MB."
                      : readPage(await file.text()) || "No readable text.",
                });
              }}
            />
          </label>
        </>
      )}
      <small>
        Reader keeps pages in memory and skips scripts. Sites can see your IP. No Tor routing. External tabs
        use your usual browser settings.{" "}
        <a href="/blood-browser-license.txt" target="_blank" rel="noreferrer">
          Blood Browser credits
        </a>
      </small>
    </>
  );
}
