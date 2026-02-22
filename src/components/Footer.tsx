import SocialIcon from "@/components/ui/SocialIcon";
import { Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border py-8">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-heading text-sm font-bold text-foreground">
          PO<span className="text-primary">.</span>
        </span>
        
        <div className="flex items-center gap-4">
          <a
            href="mailto:priyanshuojha09@gmail.com"
            aria-label="Send email to priyanshuojha09@gmail.com"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">priyanshuojha09@gmail.com</span>
            <span className="sm:hidden">Email</span>
          </a>
          <SocialIcon 
            platform="linkedin" 
            href="https://www.linkedin.com/in/priyanshuz/" 
            size="md"
          />
          <SocialIcon 
            platform="github" 
            href="https://github.com/priyanshuuzz" 
            size="md"
          />
        </div>
        
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Priyanshu Ojha. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
