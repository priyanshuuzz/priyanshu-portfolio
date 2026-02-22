import { Github, Code } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const GitHubSection = () => {
  const systems = [
    { 
      name: "AI Finance Tracker", 
      description: "Intelligent expense tracking with automated categorization and predictive insights",
      stack: ["Python", "PyQt5", "SQLite", "Data Analytics"],
      url: "https://github.com/priyanshuuzz/ai-finance-tracker"
    },
    { 
      name: "Automation Engine", 
      description: "Workflow automation framework with intelligent task routing and error handling",
      stack: ["Python", "Workflow Automation", "API Integration"],
      url: "https://github.com/priyanshuuzz/automation-engine"
    },
    { 
      name: "Civic Intelligence", 
      description: "Public data aggregation platform with real-time processing and insights",
      stack: ["TypeScript", "System Design", "Data Engineering"],
      url: "https://github.com/priyanshuuzz/civic-intelligence"
    },
    { 
      name: "ML Pipeline Optimizer", 
      description: "Machine learning pipeline toolkit for automated model optimization",
      stack: ["Python", "Machine Learning", "Performance Monitoring"],
      url: "https://github.com/priyanshuuzz/ml-pipeline-optimizer"
    },
  ];

  return (
    <section className="py-28 md:py-36 border-t border-border">
      <div className="max-w-[1100px] mx-auto px-6 md:px-10">
        <ScrollReveal direction="up" delay={100}>
          <div className="flex items-center gap-3 mb-6">
            <Code className="w-5 h-5 text-primary" />
            <span className="text-xs text-primary font-medium tracking-widest uppercase">Systems</span>
          </div>
          
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
            Selected<span className="text-primary"> Systems</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl text-base leading-relaxed mb-16">
            Curated collection of production-ready systems showcasing intelligent architecture, 
            scalable design patterns, and real-world impact across AI, automation, and data engineering domains.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {systems.map((system, index) => (
              <ScrollReveal key={system.name} direction="up" delay={150 + index * 100}>
                <div className="group relative p-8 rounded-2xl border border-border/50 bg-card hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1">
                  {/* GitHub Icon - Top Right */}
                  <a
                    href={system.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${system.name} on GitHub`}
                    className="absolute top-6 right-6 p-2 rounded-lg bg-muted/50 hover:bg-primary/10 transition-colors"
                  >
                    <Github className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
                  </a>

                  {/* Content */}
                  <div className="pr-12">
                    <h3 className="font-heading text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                      {system.name}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {system.description}
                    </p>
                    
                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2">
                      {system.stack.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs font-medium px-3 py-1.5 rounded-full bg-primary/10 text-primary/90 border border-primary/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-16 text-center">
            <a
              href="https://github.com/priyanshuuzz"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit full GitHub profile"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold text-base hover:bg-primary/90 transition-all duration-200 hover:scale-[1.02] shadow-lg hover:shadow-xl"
            >
              <Github className="w-5 h-5" />
              View Complete Portfolio
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default GitHubSection;
