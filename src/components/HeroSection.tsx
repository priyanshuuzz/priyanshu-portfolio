import { ArrowDown, FileText } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      <div className="absolute inset-0 bg-background" />
      <div className="absolute top-1/3 right-[10%] w-[600px] h-[600px] bg-primary/[0.03] rounded-full blur-[200px]" />

      <div className="relative z-10 max-w-[1100px] mx-auto px-6 md:px-10 w-full pt-36 pb-24">
        <div className="mb-8 inline-flex items-center gap-2.5 text-xs tracking-wider text-muted-foreground border border-border rounded-full px-4 py-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          Open to Internships & Collaborations
        </div>

        <h1 className="font-heading text-6xl sm:text-8xl md:text-9xl font-bold leading-[0.9] tracking-tighter text-foreground mb-5">
          Priyanshu
          <br />
          Ojha<span className="text-primary">.</span>
        </h1>

        <p className="font-heading text-lg md:text-xl font-medium text-foreground/70 mb-3 tracking-tight">
          Systems Innovator{" "}
          <span className="inline-block w-1 h-1 rounded-full bg-primary mx-2 align-middle" />
          {" "}AI-Driven Problem Solver
        </p>

        <p className="text-muted-foreground max-w-md leading-relaxed text-[15px] mb-12">
          Engineering intelligent systems that turn complex problems into scalable, production-ready solutions.
        </p>

        <div className="flex flex-wrap gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2.5 bg-primary text-primary-foreground px-7 py-3.5 rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors"
          >
            View Projects
            <ArrowDown className="w-4 h-4" />
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2.5 border border-border text-foreground/80 px-7 py-3.5 rounded-lg font-medium text-sm hover:bg-secondary hover:text-foreground transition-colors"
          >
            <FileText className="w-4 h-4" />
            Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
