import { ArrowDown, FileText } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[180px]" />
      <div className="absolute bottom-1/4 left-1/4 w-[300px] h-[300px] bg-accent/5 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 w-full pt-32 pb-20">
        <div className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
          <span className="w-2 h-2 rounded-full bg-accent" />
          <span>Open to opportunities</span>
        </div>

        <h1 className="font-heading text-5xl sm:text-7xl md:text-8xl font-bold leading-[0.95] tracking-tighter text-foreground mb-4">
          Priyanshu
          <br />
          Ojha<span className="text-primary">.</span>
        </h1>

        <p className="font-heading text-xl md:text-2xl font-medium text-primary mb-3">
          Systems Innovator | AI-Driven Problem Solver
        </p>

        <p className="text-muted-foreground max-w-lg leading-relaxed mb-10">
          I build intelligent systems that transform ideas into scalable digital solutions.
        </p>

        <div className="flex flex-wrap gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-md font-medium hover:bg-primary/90 transition-colors"
          >
            View Projects
            <ArrowDown className="w-4 h-4" />
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 border border-border text-foreground px-6 py-3 rounded-md font-medium hover:bg-secondary transition-colors"
          >
            <FileText className="w-4 h-4" />
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
