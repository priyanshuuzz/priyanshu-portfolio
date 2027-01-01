import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { profile, projectPath, projects, repo } from "@/portfolio";

export default function ProjectsSection() {
  const [active, setActive] = useState(0);
  const section = useRef<HTMLElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const wrap = (i: number) => (i + projects.length) % projects.length;
  // Native scrolling drives the sticky folder. Manual tab selections stay put
  // until the next scroll checkpoint. Never hide a focused project link.
  useEffect(() => {
    const root = section.current!;
    const frame = root.querySelector<HTMLElement>(".frame")!;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let last = -1,
      travel = 0,
      header = 0,
      raf = 0;
    function sync() {
      raf = 0;
      if (!travel) return;
      const distance = header - root.getBoundingClientRect().top;
      const index = Math.round(Math.min(1, Math.max(0, distance / travel)) * (projects.length - 1));
      if (index === last) return;
      last = index;
      if (
        distance < -innerHeight ||
        distance > travel + innerHeight ||
        root.querySelector(".file-sleeve :focus-visible, .file-tabs :focus-visible")
      )
        return;
      setActive(index);
    }
    function scroll() {
      if (travel && !raf) raf = requestAnimationFrame(sync);
    }
    function measure() {
      header = document.querySelector(".site-header")?.clientHeight ?? 0;
      root.toggleAttribute("data-static", frame.offsetHeight + header + 48 > innerHeight);
      travel =
        getComputedStyle(frame).position === "sticky" ? root.offsetHeight - frame.offsetHeight - 48 : 0;
      scroll();
    }
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    observer?.observe(frame);
    motion.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", scroll, { passive: true });
    measure();
    return () => {
      observer?.disconnect();
      motion.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", scroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  useEffect(() => {
    const list = tabs.current;
    const tab = list?.querySelector<HTMLButtonElement>('[aria-selected="true"]');
    if (!tab) return;
    function centerTab() {
      if (list.scrollWidth <= list.clientWidth) return;
      list.scrollTo({
        left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2,
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    }
    centerTab();
    window.addEventListener("resize", centerTab);
    return () => window.removeEventListener("resize", centerTab);
  }, [active]);
  return (
    <section ref={section} className="band files" id="projects" aria-labelledby="selected-work">
      <div className="frame">
        <div className="section-head">
          <h2 id="selected-work">
            Selected <em>projects</em>
          </h2>
          <span className="file-cue" aria-hidden="true">
            Scroll to turn the files ↓
          </span>
          <a
            className="text-link"
            href={profile.github + "?tab=repositories"}
            target="_blank"
            rel="noopener noreferrer"
          >
            All on GitHub <ArrowUpRight />
          </a>
        </div>
        <div className={"file-box scene-" + projects[active].slug} data-reveal>
          <div
            className="file-tabs"
            role="tablist"
            aria-label="Projects"
            ref={tabs}
            onKeyDown={(e) => {
              const next: Record<string, number> = {
                ArrowLeft: wrap(active - 1),
                ArrowRight: wrap(active + 1),
                Home: 0,
                End: projects.length - 1,
              };
              if (typeof next[e.key] !== "number") return;
              e.preventDefault();
              setActive(next[e.key]);
              tabs.current?.querySelectorAll("button")[next[e.key]]?.focus();
            }}
          >
            {projects.map((p, i) => (
              <button
                key={p.slug}
                className={"scene-" + p.slug}
                role="tab"
                id={"tab-" + p.slug}
                aria-selected={active === i}
                tabIndex={active === i ? 0 : -1}
                aria-controls={"file-" + p.slug}
                onClick={() => setActive(i)}
              >
                <span aria-hidden="true">0{i + 1}</span>
                {p.title}
              </button>
            ))}
          </div>
          <div
            className="file-sleeve"
            onTouchStart={(e) => {
              start.current =
                e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
            }}
            onTouchCancel={() => {
              start.current = null;
            }}
            onTouchEnd={(e) => {
              if (!start.current) return;
              const dx = e.changedTouches[0].clientX - start.current.x;
              const dy = e.changedTouches[0].clientY - start.current.y;
              start.current = null;
              if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.6)
                setActive(wrap(active + (dx < 0 ? 1 : -1)));
            }}
          >
            {projects.map((p, i) => (
              <article
                id={"file-" + p.slug}
                role="tabpanel"
                aria-labelledby={"tab-" + p.slug}
                key={p.slug}
                className={"project-file scene-" + p.slug + (active === i ? " current-file" : "")}
              >
                <a className="model" href={projectPath(p)} tabIndex={-1} aria-label={"View " + p.title}>
                  <img
                    src={"/" + p.slug + ".webp"}
                    srcSet={"/" + p.slug + "-small.webp 480w, /" + p.slug + ".webp 940w"}
                    sizes="(max-width: 760px) min(75vw, 350px), min(42vw, 600px)"
                    alt=""
                    loading="lazy"
                    width="900"
                    height="600"
                  />
                </a>
                <div className="file-description">
                  <p className="pencil">{p.category}</p>
                  <h3>{p.title}</h3>
                  <p className="copy">{p.summary}</p>
                  <p className="tech">{p.stack.join(" · ")}</p>
                  <div className="file-links">
                    <a
                      className="action primary"
                      href={projectPath(p)}
                      aria-label={"Explore project · " + p.title}
                    >
                      Explore project <ArrowUpRight />
                    </a>
                    <a className="text-link" href={repo(p)} target="_blank" rel="noopener noreferrer">
                      <Github />
                      Source
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="file-pager">
            <button aria-label="Previous project" onClick={() => setActive(wrap(active - 1))}>
              <ArrowLeft />
            </button>
            <span aria-live="polite">
              <span className="sr-only">{projects[active].title} </span>0{active + 1} / 0{projects.length}
            </span>
            <button aria-label="Next project" onClick={() => setActive(wrap(active + 1))}>
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
