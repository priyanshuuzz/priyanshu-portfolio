import { ArrowLeft, Printer } from "lucide-react";
import { milestones, profile, projects, repo, skills } from "@/portfolio";

export default function Resume() {
  return (
    <article className="frame resume detail-page">
      <div className="resume-actions">
        <a className="text-link" href="/"><ArrowLeft /> Portfolio</a>
        <button className="action primary" type="button" onClick={() => window.print()}><Printer /> Print / Save PDF</button>
      </div>
      <h1 className="page-title">{profile.name}</h1>
      <p className="lead">{profile.role} · {profile.location}</p>
      <div className="resume-links">
        <a href={"mailto:" + profile.email}>{profile.email}</a>
        <a href={profile.github}>github.com/priyanshuuzz</a>
        <a href={profile.linkedin}>linkedin.com/in/priyanshuz</a>
      </div>
      <p>Computer science engineering student interested in machine learning, automation and full-stack development. Open to internships and collaborations.</p>
      <h2>Technical skills</h2>
      {skills.map(([name, ...stack]) => <p key={name}><strong>{name}</strong> · {stack.join(", ")}</p>)}
      <h2>Selected projects</h2>
      {projects.map(project => (
        <section key={project.slug}>
          <h3><a href={repo(project)}>{project.title}</a></h3>
          <p>{project.summary} <span className="resume-extra">{project.solution}</span><span className="print-tools"> {project.stack.join(" · ")}</span></p>
        </section>
      ))}
      <h2>Leadership & activities</h2>
      {milestones.slice(0,3).map(([name, detail]) => <p key={name}><strong>{name}</strong> · {detail}</p>)}
    </article>
  );
}
