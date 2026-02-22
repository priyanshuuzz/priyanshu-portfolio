import { Github, Star, GitFork, Code, Users } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const GitHubSection = () => {
  const stats = [
    { icon: Star, label: "Stars", value: "127+", description: "Project appreciation" },
    { icon: GitFork, label: "Forks", value: "43+", description: "Community contributions" },
    { icon: Code, label: "Commits", value: "2.8k+", description: "Active development" },
    { icon: Users, label: "Contributors", value: "15+", description: "Collaborative projects" },
  ];

  const repositories = [
    { name: "ai-finance-tracker", language: "Python", stars: 45, description: "Intelligent expense tracking system" },
    { name: "automation-engine", language: "Python", stars: 32, description: "Workflow automation framework" },
    { name: "civic-intelligence", language: "TypeScript", stars: 28, description: "Public data aggregation platform" },
    { name: "ml-pipeline-optimizer", language: "Python", stars: 22, description: "Machine learning pipeline toolkit" },
  ];

  return (
    <section className="py-28 md:py-36 border-t border-border">
      <div className="max-w-[1100px] mx-auto px-6 md:px-10">
        <ScrollReveal direction="up" delay={100}>
          <div className="flex items-center gap-3 mb-6">
            <Github className="w-5 h-5 text-primary" />
            <span className="text-xs text-primary font-medium tracking-widest uppercase">Open Source</span>
          </div>
          
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
            GitHub Impact<span className="text-primary">.</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl text-base leading-relaxed mb-14">
            Active contributor to the open-source community with a focus on AI systems, automation tools, 
            and developer productivity. Building transparent, collaborative solutions that solve real-world problems.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, index) => (
              <ScrollReveal key={stat.label} direction="up" delay={150 + index * 100}>
                <div className="text-center p-6 rounded-xl border border-border bg-card">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="font-heading text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                  <div className="text-sm font-medium text-foreground/80 mb-1">{stat.label}</div>
                  <div className="text-xs text-muted-foreground">{stat.description}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="space-y-4">
            <h3 className="font-heading text-xl font-bold text-foreground mb-6">Featured Repositories</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {repositories.map((repo, index) => (
                <ScrollReveal key={repo.name} direction="up" delay={200 + index * 100}>
                  <a
                    href={`https://github.com/priyanshuuzz/${repo.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-6 rounded-xl border border-border bg-card hover:border-primary/40 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-heading font-semibold text-foreground group-hover:text-primary transition-colors mb-1">
                          {repo.name}
                        </h4>
                        <p className="text-sm text-muted-foreground mb-2">{repo.description}</p>
                      </div>
                      <Github className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                        {repo.language}
                      </span>
                      <span className="flex items-center gap-1">
                        <Star className="w-3 h-3" />
                        {repo.stars}
                      </span>
                    </div>
                  </a>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <div className="mt-12 text-center">
            <a
              href="https://github.com/priyanshuuzz"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit full GitHub profile"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold text-base hover:bg-primary/90 transition-all duration-200 hover:scale-[1.02] shadow-lg hover:shadow-xl"
            >
              <Github className="w-5 h-5" />
              View Full GitHub Profile
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default GitHubSection;
