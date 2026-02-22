import { Github, Linkedin, Mail } from "lucide-react";

const CTASection = () => {
  return (
    <section id="contact" className="py-24 md:py-32 border-t border-border">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 text-center">
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-4">
          Let's Build Something Impactful<span className="text-primary">.</span>
        </h2>
        <p className="text-muted-foreground text-lg mb-10 max-w-md mx-auto">
          Always open to exciting projects and collaborations.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="mailto:hello@example.com"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-md font-medium hover:bg-primary/90 transition-colors"
          >
            <Mail className="w-4 h-4" />
            Contact Me
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 border border-border text-foreground px-6 py-3 rounded-md font-medium hover:bg-secondary transition-colors"
          >
            <Github className="w-4 h-4" />
            GitHub
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 border border-border text-foreground px-6 py-3 rounded-md font-medium hover:bg-secondary transition-colors"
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
