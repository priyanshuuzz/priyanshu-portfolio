import { Brain, Code, Layers, Rocket } from "lucide-react";

const expertise = [
  {
    icon: Brain,
    title: "AI & Machine Learning",
    skills: ["Python", "Data Pipelines", "ML Fundamentals"],
  },
  {
    icon: Code,
    title: "Full Stack Development",
    skills: ["JavaScript", "HTML/CSS", "Backend Architecture"],
  },
  {
    icon: Layers,
    title: "System Design",
    skills: ["Scalable Architecture", "API Design", "Data Modeling"],
  },
  {
    icon: Rocket,
    title: "Product Engineering",
    skills: ["Idea → MVP", "Rapid Prototyping", "User-Centric Design"],
  },
];

const ExpertiseSection = () => {
  return (
    <section id="expertise" className="py-28 md:py-36 border-t border-border">
      <div className="max-w-[1100px] mx-auto px-6 md:px-10">
        <span className="text-xs text-primary font-medium tracking-widest mb-6 block uppercase">Expertise</span>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-14">
          Core Competencies<span className="text-primary">.</span>
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {expertise.map((item) => (
            <div
              key={item.title}
              className="group p-6 rounded-lg border border-border bg-card hover:border-primary/30 transition-all duration-200"
            >
              <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center mb-5">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-heading text-base font-semibold text-foreground mb-3">
                {item.title}
              </h3>
              <ul className="space-y-1.5">
                {item.skills.map((skill) => (
                  <li key={skill} className="text-sm text-muted-foreground flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-primary/50 flex-shrink-0" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExpertiseSection;
