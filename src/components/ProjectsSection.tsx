import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "AI Finance Tracker",
    problem: "Manual expense tracking was inefficient.",
    solution: "Built a desktop app with analytics support.",
    stack: ["Python", "PyQt5", "SQLite"],
    impact: "Improved financial visibility and automation.",
  },
  {
    title: "Smart Automation Concept Tool",
    problem: "Repetitive workflow tasks.",
    solution: "Designed automation logic prototype.",
    stack: ["Python", "Logic Design"],
    impact: "Reduced manual effort.",
  },
  {
    title: "Civic-Tech Intelligence Concept",
    problem: "Fragmented public information.",
    solution: "Designed scalable data-driven architecture concept.",
    stack: ["System Design", "Data Structuring"],
    impact: "Framework for actionable intelligence.",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 md:py-32 border-t border-border">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <span className="text-sm text-primary font-medium tracking-wider mb-4 block">PROJECTS</span>
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-16">
          Selected Work<span className="text-primary">.</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group flex flex-col p-6 rounded-lg border border-border bg-card hover:border-primary/40 transition-colors"
            >
              <h3 className="font-heading text-xl font-semibold text-foreground mb-4 group-hover:text-primary transition-colors">
                {project.title}
              </h3>

              <div className="space-y-3 text-sm mb-6 flex-1">
                <div>
                  <span className="text-muted-foreground font-medium">Problem: </span>
                  <span className="text-muted-foreground">{project.problem}</span>
                </div>
                <div>
                  <span className="text-muted-foreground font-medium">Solution: </span>
                  <span className="text-muted-foreground">{project.solution}</span>
                </div>
                <div>
                  <span className="text-accent font-medium">Impact: </span>
                  <span className="text-muted-foreground">{project.impact}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-2.5 py-1 rounded-full bg-secondary text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href="#"
                className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline mt-auto"
              >
                View on GitHub <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
