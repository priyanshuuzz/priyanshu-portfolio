import { Github, Linkedin, Mail, ArrowUpRight, Send } from "lucide-react";
import SocialIcon from "@/components/ui/SocialIcon";

const CTASection = () => {
  return (
    <section id="contact" className="py-28 md:py-36 border-t border-border">
      <div className="max-w-[1100px] mx-auto px-6 md:px-10 text-center">
        <div className="mb-8 inline-flex items-center gap-2.5 text-xs tracking-wider text-primary font-medium border border-primary/20 rounded-full px-4 py-1.5">
          <Send className="w-3 h-3" />
          Let's Connect
        </div>
        
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-4">
          Ready to Build Something<span className="text-primary"> Extraordinary?</span>
        </h2>
        <p className="text-muted-foreground text-base mb-10 max-w-2xl mx-auto leading-relaxed">
          Open to internships, collaborations, and AI projects. Let's discuss how we can create impact together.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-8">
          <a
            href="mailto:priyanshuojha09@gmail.com"
            aria-label="Send email to priyanshuojha09@gmail.com"
            className="inline-flex items-center gap-2.5 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold text-base hover:bg-primary/90 transition-all duration-200 hover:scale-[1.02] shadow-lg hover:shadow-xl"
          >
            <Mail className="w-4 h-4" />
            Email
          </a>
          <SocialIcon 
            platform="linkedin" 
            href="https://www.linkedin.com/in/priyanshuz/" 
            variant="button"
            ariaLabel="Visit LinkedIn profile"
          >
            LinkedIn
          </SocialIcon>
          <SocialIcon 
            platform="github" 
            href="https://github.com/priyanshuuzz" 
            variant="button"
            ariaLabel="Visit GitHub profile"
          >
            GitHub
          </SocialIcon>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Open to Internships
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
            Collaborations
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-purple-500"></span>
            AI Projects
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
