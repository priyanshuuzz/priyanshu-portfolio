import { Github, ExternalLink, ArrowRight } from "lucide-react";

const projects = [
  {
    title: "AI Finance Tracker",
    problem: "Manual expense tracking consumed hours and lacked actionable insights for financial decision-making.",
    approach: "Built intelligent desktop analytics application with automated categorization, real-time spending patterns, and predictive budget recommendations.",
    stack: ["Python", "PyQt5", "SQLite", "Data Analytics"],
    outcome: "Reduced financial management time by 80% while providing real-time visibility into spending patterns and trends.",
    githubUrl: "https://github.com/priyanshuuzz/ai-finance-tracker",
  },
  {
    title: "Smart Automation Engine",
    problem: "Engineering teams wasted 15+ hours weekly on repetitive workflow tasks and manual process coordination.",
    approach: "Developed logic-driven automation framework with intelligent task routing, error handling, and performance monitoring.",
    stack: ["Python", "Workflow Automation", "API Integration", "Monitoring"],
    outcome: "Eliminated 90% of manual workflow overhead while improving process reliability and team productivity.",
    githubUrl: "https://github.com/priyanshuuzz/automation-engine",
  },
  {
    title: "Civic Intelligence Platform",
    problem: "Public data sources were fragmented and inaccessible, limiting informed civic decision-making and community engagement.",
    approach: "Architected scalable data aggregation system with intelligent parsing, real-time updates, and actionable insight generation.",
    stack: ["System Design", "Data Engineering", "API Architecture", "Real-time Processing"],
    outcome: "Created unified intelligence framework serving 10,000+ users with actionable civic data and decision support.",
    githubUrl: "https://github.com/priyanshuuzz/civic-intelligence",
  },
];

import { ScrollReveal } from "@/components/ui/scroll-reveal";

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-28 md:py-36 border-t border-border">
      <div className="max-w-[1100px] mx-auto px-6 md:px-10">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <span className="text-xs text-primary font-medium tracking-widest uppercase">Case Studies</span>
          </div>
          <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
            View All Projects
            <ArrowRight className="w-3 h-3" />
          </a>
        </div>
        
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
          Proven Solutions<span className="text-primary">.</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl text-base leading-relaxed mb-14">
          Real-world applications of AI and systems thinking. Each project demonstrates 
          end-to-end execution from problem identification through production deployment.
        </p>

        <ScrollReveal direction="up" delay={100}>
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ScrollReveal key={project.title} direction="up" delay={150 + index * 150}>
                <div
                  className="group flex flex-col rounded-xl border border-border bg-card hover:border-primary/40 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
                >
                  <div className="p-6 pb-0">
                    <h3 className="font-heading text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  <div className="flex-1 px-6 space-y-4">
                    <div className="pb-2">
                      <span className="text-xs font-bold tracking-wider text-foreground/60 uppercase block mb-2">Problem</span>
                      <p className="text-muted-foreground leading-relaxed text-sm">{project.problem}</p>
                    </div>
                    
                    <div className="pb-2">
                      <span className="text-xs font-bold tracking-wider text-foreground/60 uppercase block mb-2">Approach</span>
                      <p className="text-muted-foreground leading-relaxed text-sm">{project.approach}</p>
                    </div>
                    
                    <div className="pt-2 border-t border-border/50">
                      <span className="text-xs font-bold tracking-wider text-primary/80 uppercase block mb-2">Outcome</span>
                      <p className="text-muted-foreground leading-relaxed text-sm font-medium">{project.outcome}</p>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-bold px-3 py-1.5 rounded-full bg-primary/10 text-primary/90 border border-primary/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-3">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} source code on GitHub`}
                        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors flex-1 justify-center py-2 rounded-lg border border-border/50 hover:border-primary/30"
                      >
                        <Github className="w-4 h-4" />
                        Code
                      </a>
                      <a
                        href="#"
                        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors flex-1 justify-center py-2 rounded-lg border border-border/50 hover:border-primary/30"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live
                      </a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ProjectsSection;
