import { Target, Sparkles } from "lucide-react";

import { ScrollReveal } from "@/components/ui/scroll-reveal";

const VisionSection = () => {
  return (
    <section className="py-28 md:py-36 border-t border-border">
      <div className="max-w-[1100px] mx-auto px-6 md:px-10">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-6">
            <Target className="w-5 h-5 text-primary" />
            <span className="text-xs text-primary font-medium tracking-widest uppercase">Future Focus</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
            Building Tomorrow's AI Infrastructure<span className="text-primary">.</span>
          </h2>
        <ScrollReveal direction="up" delay={100}>
          <div className="space-y-6">
            <p className="text-muted-foreground text-base leading-[1.8]">
              Autonomous AI agents that learn and adapt in real-time. Intelligent systems that 
              anticipate needs before they arise. Scalable infrastructure that powers the next 
              generation of digital experiences.
            </p>
            <ScrollReveal direction="up" delay={200}>
              <div className="grid md:grid-cols-3 gap-6 pt-4">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-heading font-semibold text-foreground mb-1">Autonomous Systems</h4>
                    <p className="text-sm text-muted-foreground">Self-learning AI that operates with minimal human intervention</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-heading font-semibold text-foreground mb-1">Civic Intelligence</h4>
                    <p className="text-sm text-muted-foreground">Democratizing access to data-driven decision making</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-heading font-semibold text-foreground mb-1">Compound Technology</h4>
                    <p className="text-sm text-muted-foreground">Systems that increase in value and capability over time</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;
