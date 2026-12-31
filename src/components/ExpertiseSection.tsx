import { useState } from "react";
import { ArrowUpRight, Binary, Braces, Database } from "lucide-react";
import { projects, projectPath, skills } from "@/portfolio";

const findProject = (slug: string) => projects.find((project) => project.slug === slug)!;
const examples = [
  {
    icon: Binary,
    project: findProject("image-captioning"),
    text: "I used Xception to find visual features and an LSTM to turn them into a sentence.",
  },
  {
    icon: Braces,
    project: findProject("synapse"),
    text: "I built a search interface that talks to the desktop app or the web server depending on where it runs.",
  },
  {
    icon: Database,
    project: findProject("wordblitz"),
    text: "I used Socket.IO to keep the timer and word chain in sync for two players.",
  },
];

export default function ExpertiseSection() {
  const [active, setActive] = useState(0);
  return (
    <section className="band frame toolkit" id="expertise">
      <div className="kit-title">
        <h2>
          My <em>toolkit</em>
        </h2>
        <p className="pencil">Pick a key to see it in action</p>
      </div>
      <div className="tool-deck" data-reveal>
        <div className="keybed">
          {skills.map(([area, ...stack], i) => {
            const Icon = examples[i].icon;
            return (
              <button
                className="keycap"
                key={area}
                aria-pressed={i === active}
                aria-controls="usage"
                onClick={() => setActive(i)}
              >
                <Icon />
                <span>{area}</span>
                <small>{stack.join(" · ")}</small>
              </button>
            );
          })}
        </div>
        <div className="usage" id="usage" aria-live="polite">
          {examples.map(({ project, text }, i) => (
            <div key={project.slug} className={i === active ? "selected-example" : ""}>
              <img loading="lazy" width="260" height="174" src={"/" + project.slug + "-small.webp"} alt="" />
              <div>
                <h3>{project.title}</h3>
                <p>{text}</p>
                <a className="text-link" href={projectPath(project)}>
                  See case study <ArrowUpRight />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
