import { Github } from "lucide-react";

const projects = [
  {
    title: "AI Finance Tracker",
    problem: "Manual expense tracking lacked visibility and consumed time.",
    solution: "Desktop analytics app with automated categorization and spending insights.",
    stack: ["Python", "PyQt5", "SQLite"],
    impact: "Automated financial tracking with real-time analytics dashboard.",
  },
  {
    title: "Smart Automation Tool",
    problem: "Repetitive workflow tasks drained engineering hours.",
    solution: "Logic-driven automation prototype that eliminates manual processes.",
    stack: ["Python", "Logic Design"],
    impact: "Measurable reduction in manual effort across target workflows.",
  },
  {
    title: "Civic-Tech Intelligence Platform",
    problem: "Public information was fragmented and difficult to act on.",
    solution: "Scalable data architecture for aggregating and surfacing civic data.",
    stack: ["System Design", "Data Structuring"],
    impact: "Actionable intelligence framework for civic decision-making.",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-28 md:py-36 border-t border-border">
      <div className="max-w-[1100px] mx-auto px-6 md:px-10">
        <span className="text-xs text-primary font-medium tracking-widest mb-6 block uppercase">Projects</span>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-14">
          Selected Work<span className="text-primary">.</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-5">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group flex flex-col p-6 rounded-lg border border-border bg-card hover:border-primary/30 hover:-translate-y-1 hover:shadow-[0_8px_30px_-12px_hsl(217_91%_60%/0.15)] transition-all duration-300"
            >
              <h3 className="font-heading text-lg font-semibold text-foreground mb-5 group-hover:text-primary transition-colors">
                {project.title}
              </h3>

              <div className="space-y-4 text-sm mb-6 flex-1">
                <div>
                  <span className="text-xs font-medium tracking-wider text-foreground/50 uppercase block mb-1">Problem</span>
                  <span className="text-muted-foreground leading-relaxed">{project.problem}</span>
                </div>
                <div>
                  <span className="text-xs font-medium tracking-wider text-foreground/50 uppercase block mb-1">Solution</span>
                  <span className="text-muted-foreground leading-relaxed">{project.solution}</span>
                </div>
                <div>
                  <span className="text-xs font-medium tracking-wider text-primary/70 uppercase block mb-1">Impact</span>
                  <span className="text-muted-foreground leading-relaxed">{project.impact}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-primary/10 text-primary/80 border border-primary/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href="#"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mt-auto"
              >
                <Github className="w-4 h-4" />
                Source Code
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
