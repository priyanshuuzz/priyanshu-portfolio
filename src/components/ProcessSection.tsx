import { Star } from "lucide-react";

const steps = [
  { number: "01", title: "DISCOVERY PHASE", description: "We dive deep into your brand, audience, and goals to establish a clear strategic direction." },
  { number: "02", title: "PROJECT KICKOFF", description: "Aligning on scope, timeline, and deliverables to ensure a smooth creative process." },
  { number: "03", title: "RECEIVE & REFINE", description: "Iterative design and development rounds with your feedback baked into every step." },
  { number: "04", title: "CONTINUE & GROW", description: "Post-launch support and optimization to keep your digital presence evolving." },
];

const ProcessSection = () => {
  return (
    <section className="py-24 md:py-32 bg-secondary/30">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <div>
            <span className="text-sm text-muted-foreground tracking-widest mb-4 block">(PROCESS)</span>
            <h2 className="font-heading text-4xl md:text-6xl font-bold text-foreground">
              HOW WE WORK
            </h2>
          </div>
          <div className="mt-6 md:mt-0 flex items-center gap-3 bg-card border border-border px-6 py-4">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-primary text-primary" />
              ))}
            </div>
            <div>
              <span className="font-heading font-bold text-foreground">4.9/5</span>
              <span className="text-muted-foreground text-sm ml-2">300+ Reviews on Clutch</span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div
              key={i}
              className="group border border-border p-8 hover:border-primary/50 transition-all duration-300"
            >
              <span className="font-heading text-5xl font-bold text-muted-foreground/20 group-hover:text-primary/30 transition-colors">
                {step.number}
              </span>
              <h3 className="font-heading text-xl font-bold text-foreground mt-6 mb-4">
                {step.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
