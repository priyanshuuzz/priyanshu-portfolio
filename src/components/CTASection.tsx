import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";

const CTASection = () => {
  return (
    <section id="contact" className="py-28 md:py-36 border-t border-border">
      <div className="max-w-[1100px] mx-auto px-6 md:px-10 text-center">
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-3">
          Let's Build Together<span className="text-primary">.</span>
        </h2>
        <p className="text-muted-foreground text-[15px] mb-10 max-w-sm mx-auto">
          Open to internships, collaborations, and ambitious projects.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="mailto:hello@example.com"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-7 py-3.5 rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors"
          >
            <Mail className="w-4 h-4" />
            Get in Touch
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 border border-border text-foreground/80 px-6 py-3.5 rounded-lg font-medium text-sm hover:bg-secondary hover:text-foreground transition-colors"
          >
            <Github className="w-4 h-4" />
            GitHub
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 border border-border text-foreground/80 px-6 py-3.5 rounded-lg font-medium text-sm hover:bg-secondary hover:text-foreground transition-colors"
          >
            <Linkedin className="w-4 h-4" />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
