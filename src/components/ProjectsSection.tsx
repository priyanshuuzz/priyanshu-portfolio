import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { profile, projectPath, projects, repo } from "@/portfolio";

export default function ProjectsSection() {
  const [active, setActive] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const wrap = (i: number) => (i + projects.length) % projects.length;
  useEffect(() => {
    const list = tabs.current;
    const tab = list?.querySelector<HTMLButtonElement>('[aria-selected="true"]');
    if (!tab || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({
      left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }, [active]);
  return (
    <section className="band files" id="projects" aria-labelledby="selected-work">
      <div className="frame">
        <div className="section-head">
          <h2 id="selected-work">
            Selected <em>projects</em>
          </h2>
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
