import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1504805572947-34fad45aed93?w=1200&h=600&fit=crop"
          alt="Creative workspace"
          className="w-full h-full object-cover opacity-20"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/80" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 text-center">
        <h2 className="font-heading text-5xl md:text-8xl lg:text-9xl font-bold text-foreground mb-8 leading-[0.9]">
          LET'S WORK<br />TOGETHER
        </h2>
        <p className="text-muted-foreground max-w-md mx-auto mb-12 text-lg">
          Have a project in mind? Let's create something extraordinary together.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-12 py-6 font-heading text-lg tracking-wider hover:bg-primary/90 transition-colors"
        >
          GET IN TOUCH <ArrowUpRight className="w-5 h-5" />
        </Link>
      </div>
    </section>
  );
};

export default CTASection;
