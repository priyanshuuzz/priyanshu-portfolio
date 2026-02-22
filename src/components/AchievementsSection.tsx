import { Award, BookOpen, Zap, Cpu } from "lucide-react";

const achievements = [
  { icon: Award, title: "Techno-Cultural Fest Coordinator", detail: "Led student organizing team" },
  { icon: BookOpen, title: "AI/ML Deep Dive", detail: "Self-directed learning path" },
  { icon: Zap, title: "Hackathon Builder", detail: "Competitive problem solving" },
  { icon: Cpu, title: "IoT Workshop", detail: "Hardware-software integration" },
];

const AchievementsSection = () => {
  return (
    <section className="py-28 md:py-36 border-t border-border">
      <div className="max-w-[1100px] mx-auto px-6 md:px-10">
        <span className="text-xs text-primary font-medium tracking-widest mb-6 block uppercase">Track Record</span>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-14">
          Milestones<span className="text-primary">.</span>
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {achievements.map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-4 p-5 rounded-lg border border-border bg-card"
            >
              <div className="w-9 h-9 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                <item.icon className="w-4.5 h-4.5 text-primary" />
              </div>
              <div>
                <span className="font-heading text-sm font-semibold text-foreground block mb-0.5">
                  {item.title}
                </span>
                <span className="text-xs text-muted-foreground">{item.detail}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
