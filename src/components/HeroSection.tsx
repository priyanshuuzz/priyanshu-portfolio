import { ArrowDown, FileText, Activity, Mail, Github, Linkedin } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      <div className="absolute inset-0 bg-background" />
      <div className="absolute top-1/3 right-[10%] w-[600px] h-[600px] bg-primary/[0.03] rounded-full blur-[200px]" />

      <div className="relative z-10 max-w-[1100px] mx-auto px-6 md:px-10 w-full pt-36 pb-24">
        <div className="mb-8 inline-flex items-center gap-2.5 text-xs tracking-wider text-muted-foreground border border-border rounded-full px-4 py-1.5">
          <Activity className="w-3 h-3 text-primary" />
          Currently Building AI Systems
        </div>

        <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black leading-[0.85] tracking-tighter text-foreground mb-6">
          Priyanshu
          <br />
          <span className="relative">
            Ojha
            <span className="absolute -bottom-2 left-0 w-full h-1 bg-primary/60 rounded-full"></span>
          </span>
        </h1>

        <div className="mb-6">
          <p className="font-heading text-xl md:text-2xl font-bold text-foreground/90 tracking-tight mb-2">
            Systems Innovator
          </p>
          <p className="font-heading text-lg md:text-xl font-medium text-primary/80 tracking-tight">
            AI-Driven Problem Solver
          </p>
        </div>

        <p className="text-muted-foreground max-w-lg leading-relaxed text-base mb-10 font-medium">
          Engineering intelligent systems that transform complex challenges into scalable, production-ready AI solutions.
        </p>

        <div className="flex flex-wrap gap-3 mb-6">
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground/70 border border-border/50 rounded-full px-3 py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
            Open to Internships
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground/70 border border-border/50 rounded-full px-3 py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
            Hackathons
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground/70 border border-border/50 rounded-full px-3 py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
            AI Collaborations
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-2.5 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold text-base hover:bg-primary/90 transition-all duration-200 hover:scale-[1.02] shadow-lg hover:shadow-xl"
          >
            View Projects
            <ArrowDown className="w-4 h-4" />
          </a>
          <a
            href="mailto:priyanshuojha09@gmail.com"
            className="inline-flex items-center justify-center gap-2.5 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold text-base hover:bg-primary/90 transition-all duration-200 hover:scale-[1.02] shadow-lg hover:shadow-xl"
            aria-label="Email priyanshuojha09@gmail.com"
          >
            <Mail className="w-4 h-4" />
            Contact Me
          </a>
          <a
            href="https://drive.google.com/file/d/your-resume-link/view"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 border-2 border-border text-foreground/90 px-8 py-4 rounded-lg font-semibold text-base hover:border-primary hover:text-primary transition-all duration-200 hover:scale-[1.02]"
            aria-label="View Resume"
          >
            <FileText className="w-4 h-4" />
            Resume
          </a>
        </div>

        <div className="flex items-center gap-3">
          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/priyanshuz/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit LinkedIn profile"
            className="group inline-flex items-center justify-center w-12 h-12 rounded-lg bg-muted/20 hover:bg-primary/10 border border-border/50 hover:border-primary/20 transition-all duration-200 hover:scale-105"
          >
            <Linkedin className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/priyanshuuzz"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit GitHub profile"
            className="group inline-flex items-center justify-center w-12 h-12 rounded-lg bg-muted/20 hover:bg-primary/10 border border-border/50 hover:border-primary/20 transition-all duration-200 hover:scale-105"
          >
            <Github className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
