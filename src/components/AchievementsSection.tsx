import { Award, BookOpen, Zap, Cpu } from "lucide-react";

const achievements = [
  { icon: Award, title: "Techno-Cultural Fest Student Coordinator" },
  { icon: BookOpen, title: "AI/ML Learning Journey" },
  { icon: Zap, title: "Hackathon Participation" },
  { icon: Cpu, title: "IoT Workshop Exposure" },
];

const AchievementsSection = () => {
  return (
    <section className="py-24 md:py-32 border-t border-border">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <span className="text-sm text-primary font-medium tracking-wider mb-4 block">ACHIEVEMENTS</span>
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-16">
          Milestones<span className="text-primary">.</span>
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-4 p-5 rounded-lg border border-border bg-card"
            >
              <item.icon className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
              <span className="font-heading text-sm font-medium text-foreground leading-snug">
                {item.title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
