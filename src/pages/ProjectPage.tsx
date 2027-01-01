import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { WeatherDemo, MemoryDemo } from "@/components/ProjectExamples";
import { type Project, projectPath, projects, repo } from "@/portfolio";

export default function ProjectPage({ project }: { project: Project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <article className="frame detail-page">
      <a className="text-link" href="/#projects">
        <ArrowLeft /> All projects
      </a>
      <div className="case-intro">
        <div>
          <h1 className="page-title">{project.title}</h1>
          <p className="lead">{project.summary}</p>
          <p className="tech">{project.stack.join("  ·  ")}</p>
          <a href={repo(project)} className="action primary" target="_blank" rel="noopener noreferrer">
            View on GitHub <ArrowUpRight />
          </a>
        </div>
        <div className={"case-model scene-" + project.slug}>
          <img src={"/" + project.slug + ".webp"} alt="" width="940" height="627" />
        </div>
      </div>
      <section className="band split case-body">
        <h2>{project.question}</h2>
        <div>
          <p className="copy">{project.context}</p>
          <h3>How it works</h3>
          <p className="copy">{project.solution}</p>
          <p className="copy">{project.detail}</p>
          {project.slug === "agrishield" && <WeatherDemo />}
          {project.slug === "synapse" && <MemoryDemo />}
          {project.slug === "wordblitz" && (
            <div className="inline-game">
              <a href="/#play-wordblitz" className="action primary">Play in Pip World <ArrowUpRight /></a>
            </div>
          )}
          <a href={projectPath(next)} className="text-link">
            Next project · {next.title} <ArrowRight />
          </a>
        </div>
      </section>
    </article>
  );
}
