import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border py-8">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-heading text-sm font-bold text-foreground">
          PO<span className="text-primary">.</span>
        </span>
        
        <div className="flex items-center gap-3">
          {/* Email */}
          <a
            href="mailto:priyanshuojha09@gmail.com"
            aria-label="Send email to priyanshuojha09@gmail.com"
            className="group inline-flex items-center gap-2.5 px-3 py-2 rounded-lg bg-muted/30 hover:bg-primary/10 border border-border/50 hover:border-primary/20 transition-all duration-200"
          >
            <Mail className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
            <span className="hidden sm:inline text-sm text-muted-foreground group-hover:text-primary transition-colors">
              priyanshuojha09@gmail.com
            </span>
            <span className="sm:hidden text-sm text-muted-foreground group-hover:text-primary transition-colors">
              Email
            </span>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/priyanshuz/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit LinkedIn profile"
            className="group inline-flex items-center justify-center w-10 h-10 rounded-lg bg-muted/30 hover:bg-primary/10 border border-border/50 hover:border-primary/20 transition-all duration-200 hover:scale-105"
          >
            <Linkedin className="w-4.5 h-4.5 text-muted-foreground group-hover:text-primary transition-colors" />
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/priyanshuuzz"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit GitHub profile"
            className="group inline-flex items-center justify-center w-10 h-10 rounded-lg bg-muted/30 hover:bg-primary/10 border border-border/50 hover:border-primary/20 transition-all duration-200 hover:scale-105"
          >
            <Github className="w-4.5 h-4.5 text-muted-foreground group-hover:text-primary transition-colors" />
          </a>
        </div>
        
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Priyanshu Ojha. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
