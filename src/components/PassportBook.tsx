import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plane, RotateCcw, Stamp } from "lucide-react";
import { profile, projects, projectPath, skills, questions, repo } from "@/portfolio";

import { Album } from "./DeskTools";

const chapters = ["Profile", "Projects", ...projects.map((p) => p.title), "Contact", "Postcard"];
const contact = chapters.length - 2;
export default function PassportBook({ onPlay }: { onPlay: () => void }) {
  const [album, setAlbum] = useState(false);
  const [page, setPage] = useState(0);
  const [stamped, setStamped] = useState(false);
  const [back, setBack] = useState(false);
  const work = projects[page - 2];
  const end = page === contact + 1;
  const touch = useRef<{ x: number; y: number } | null>(null);
  const sheet = useRef<HTMLDivElement>(null);

  // A departing half sheet folds over the spine to meet the next printed face.
  function turn(to: number) {
    if (to < 0 || to >= chapters.length || to === page) return;
    if (
      sheet.current &&
      window.matchMedia("(min-width: 721px) and (prefers-reduced-motion: no-preference)").matches
    ) {
      const departing = sheet.current.querySelector(to < page ? ".leaf:first-child" : ".leaf:last-child");
      if (departing) {
        const old = departing.cloneNode(true) as HTMLElement;
        old.inert = true;
        old.classList.add("folding", to < page ? "out-left" : "out-right");
        const parent = sheet.current.parentElement;
        parent?.querySelector(".folding")?.remove();
        parent?.appendChild(old);
        old.addEventListener("animationend", () => old.remove(), { once: true });
        window.setTimeout(() => old.remove(), 650);
      }
    }
    setBack(to < page);
    setPage(to);
  }
  useEffect(() => {
    function keypress(event: KeyboardEvent) {
      if (album) return;
      if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
      if (event.key === "ArrowLeft") turn(page - 1);
      if (event.key === "ArrowRight") turn(page + 1);
    }
    window.addEventListener("keydown", keypress);
    return () => window.removeEventListener("keydown", keypress);
  });

  return (
    <div className={"passport" + (end ? " last" : "")}>
      <nav aria-label="Passport chapters">
        {[0, 1, contact].map((i) => (
          <button
            aria-current={!album && (page === i || (i === 1 && work)) ? "page" : undefined}
            key={i}
            onClick={() => {
              setAlbum(false);
              turn(i);
            }}
          >
            {chapters[i]}
          </button>
        ))}
        <button
          className="album-tab"
          aria-label="Collected stamps"
          aria-pressed={album}
          onClick={() => setAlbum(!album)}
        >
          <Stamp />
        </button>
      </nav>
      {album ? (
        <div className="book-album">
          <Album />
          <button className="action secondary" onClick={() => setAlbum(false)}>
            Back to passport
          </button>
        </div>
      ) : (
        <>
          <div
            className="pages"
            onTouchStart={(e) => {
              touch.current =
                e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
            }}
            onTouchCancel={() => {
              touch.current = null;
            }}
            onTouchEnd={(e) => {
              if (!touch.current) return;
              const dx = e.changedTouches[0].clientX - touch.current.x;
              const dy = e.changedTouches[0].clientY - touch.current.y;
              if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.7) turn(page + (dx < 0 ? 1 : -1));
              touch.current = null;
            }}
          >
            {page === 0 && (
              <span className="hello-tag" aria-hidden="true">
                <b>HELLO</b>Priyanshu
              </span>
            )}
            <div ref={sheet} className={"spread chapter-" + page + (back ? " reverse" : "")} key={page}>
              {page === 0 && (
                <>
                  <div className="leaf identity">
                    <p className="rubric">
                      Developer passport <Plane />
                    </p>
                    <img src="/logo.jpg" width="144" height="144" alt="Red-cap mascot" />
                    <h3>{profile.name}</h3>
                    <p>{profile.role}</p>
                    <p>{profile.location}</p>
                    <span className="signature">Priyanshu Ojha</span>
                  </div>
                  <div className="leaf">
                    <p className="rubric">
                      Personal details <span>01</span>
                    </p>
                    <p>{profile.bio}</p>
                    <p>{questions[0][1]}</p>
                    <button
                      className={"imprint" + (stamped ? " punched" : "")}
                      aria-pressed={stamped}
                      onClick={() => setStamped(!stamped)}
                    >
                      {stamped ? (
                        <>
                          <Plane /> Faridabad · India
                          <br />
                          Visited
                        </>
                      ) : (
                        <>
                          <Stamp /> Stamp my passport
                        </>
                      )}
                    </button>
                  </div>
                </>
              )}
              {page === 1 && (
                <>
                  <div className="leaf">
                    <p className="rubric">
                      Selected work <Plane />
                    </p>
                    {projects.map((p) => (
                      <a className="passport-link directory-link" key={p.slug} href={projectPath(p)}>
                        <img src={"/" + p.slug + "-small.webp"} alt="" width="66" height="44" />
                        <span>
                          {p.title}
                          <small>{p.category}</small>
                        </span>
                        <ArrowUpRight />
                      </a>
                    ))}
                  </div>
                  <div className="leaf">
                    <p className="rubric">
                      My toolkit <span>02</span>
                    </p>
                    {skills.map(([group, ...items]) => (
                      <p key={group}>
                        <strong>{group}</strong>
                        {items.join(" · ")}
                      </p>
                    ))}
                    <button className="action primary" onClick={onPlay}>
                      Play WordBlitz <ArrowUpRight />
                    </button>
                  </div>
                </>
              )}
              {work && (
                <>
                  <div className={"leaf travel-print print-" + work.slug}>
                    <p className="rubric">
                      Project {String(page - 1).padStart(2, "0")} <Plane />
                    </p>
                    <h3>{work.title}</h3>
                    <div className="souvenir">
                      <img src={"/" + work.slug + ".webp"} width="440" height="293" alt="" />
                      <span>{work.category}</span>
                    </div>
                    <p className="print-stack">{work.stack.join(" · ")}</p>
                  </div>
                  <div className="leaf">
                    <p className="rubric">
                      Field notes <span>0{page + 1}</span>
                    </p>
                    <h4>{work.question}</h4>
                    <p>{work.solution}</p>
                    <a className="passport-link" href={projectPath(work)}>
                      Read case study <ArrowUpRight />
                    </a>
                    <a className="passport-link" href={repo(work)}>
                      GitHub source <ArrowUpRight />
                    </a>
                    {work.slug === "wordblitz" && (
                      <button className="action primary" onClick={onPlay}>
                        Play WordBlitz <ArrowUpRight />
                      </button>
                    )}
                  </div>
                </>
              )}
              {page === contact && (
                <>
                  <div className="leaf book-address">
                    <p className="rubric">
                      Next stop <Plane />
                    </p>
                    <h3>Let’s work together.</h3>
                    <p>Send me a short description of your project or internship.</p>
                    <a className="passport-link" href={"mailto:" + profile.email}>
                      {profile.email}
                      <ArrowUpRight />
                    </a>
                  </div>
                  <div className="leaf">
                    <p className="rubric">
                      Contact details <span>0{page + 1}</span>
                    </p>
                    <a className="passport-link" href={profile.github}>
                      GitHub <ArrowUpRight />
                    </a>
                    <a className="passport-link" href={profile.linkedin}>
                      LinkedIn <ArrowUpRight />
                    </a>
                    <a className="passport-link" href="/resume/">
                      Résumé <ArrowUpRight />
                    </a>
                    <img
                      className="signed-mascot"
                      src="/studio-mascot-small.webp"
                      width="106"
                      height="106"
                      alt=""
                    />
                    <span className="signature">Priyanshu Ojha</span>
                  </div>
                </>
              )}
              {end && (
                <>
                  <div className="leaf back-cover" aria-hidden="true">
                    <Plane />
                    <span>Priyanshu Ojha</span>
                  </div>
                  <div className="leaf postcard">
                    <p className="rubric">
                      One last stop <Plane />
                    </p>
                    <img src="/computer.svg" alt="" width="135" height="160" />
                    <h3>Play WordBlitz</h3>
                    <p>Visit the Pip World Arcade to challenge a friend.</p>
                    <button className="action primary" onClick={onPlay}>
                      Play WordBlitz <ArrowUpRight />
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
          <div className="book-controls">
            <button disabled={!page} aria-label="Previous passport page" onClick={() => turn(page - 1)}>
              <ArrowLeft />
            </button>
            <span aria-live="polite">
              {chapters[page]} · {page + 1} / {chapters.length}
            </span>
            <button
              aria-label={end ? "Return to profile" : "Next passport page"}
              onClick={() => turn(end ? 0 : page + 1)}
            >
              {end ? <RotateCcw /> : <ArrowRight />}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
