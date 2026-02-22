import { Brain, Code, Layers, Rocket } from "lucide-react";

const expertise = [
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description: "Python, data handling, ML fundamentals",
  },
  {
    icon: Code,
    title: "Full Stack Development",
    description: "HTML, CSS, JavaScript, backend basics",
  },
  {
    icon: Layers,
    title: "System Design Thinking",
    description: "Architecture mindset, scalability focus",
  },
  {
    icon: Rocket,
    title: "Product Development",
    description: "Idea to MVP execution",
  },
];

const ExpertiseSection = () => {
  return (
    <section id="expertise" className="py-24 md:py-32 border-t border-border">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <span className="text-sm text-primary font-medium tracking-wider mb-4 block">CORE EXPERTISE</span>
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-16">
          What I Do<span className="text-primary">.</span>
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {expertise.map((item) => (
            <div
              key={item.title}
              className="group p-6 rounded-lg border border-border bg-card hover:border-primary/40 transition-colors"
            >
              <item.icon className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExpertiseSection;
