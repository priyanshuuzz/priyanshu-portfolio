import { Brain, Code, Layers, Rocket, Zap } from "lucide-react";

const expertise = [
  {
    icon: Brain,
    title: "AI Systems",
    skills: ["Machine Learning", "Data Pipelines", "Neural Networks", "Model Optimization"],
  },
  {
    icon: Code,
    title: "Full Stack Engineering",
    skills: ["React/TypeScript", "Node.js", "System Architecture", "API Design"],
  },
  {
    icon: Layers,
    title: "Scalable Design",
    skills: ["Distributed Systems", "Cloud Architecture", "Performance", "Security"],
  },
  {
    icon: Rocket,
    title: "Product Execution",
    skills: ["Rapid Prototyping", "MVP Development", "User Research", "Go-to-Market"],
  },
];

import { ScrollReveal } from "@/components/ui/scroll-reveal";

const ExpertiseSection = () => {
  return (
    <section id="expertise" className="py-28 md:py-36 border-t border-border">
      <div className="max-w-[1100px] mx-auto px-6 md:px-10">
        <div className="flex items-center gap-3 mb-6">
          <Zap className="w-5 h-5 text-primary" />
          <span className="text-xs text-primary font-medium tracking-widest uppercase">Technical Arsenal</span>
        </div>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
          Core Competencies<span className="text-primary">.</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl text-base leading-relaxed mb-14">
          Deep expertise across the AI development stack — from data engineering and model architecture 
          to production deployment and user experience optimization.
        </p>

        <ScrollReveal direction="up" delay={100}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {expertise.map((item, index) => (
              <ScrollReveal key={item.title} direction="up" delay={150 + index * 100}>
                <div
                  className="group p-6 rounded-xl border border-border bg-card hover:border-primary/40 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-foreground mb-4">
                    {item.title}
                  </h3>
                  <ul className="space-y-2">
                    {item.skills.map((skill) => (
                      <li key={skill} className="text-sm text-muted-foreground flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/60 flex-shrink-0"></span>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ExpertiseSection;
