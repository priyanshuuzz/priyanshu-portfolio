import { Quote } from "lucide-react";

const FeaturedTestimonial = () => {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <Quote className="w-16 h-16 text-primary mb-8" />
            <blockquote className="font-heading text-2xl md:text-4xl font-bold leading-tight text-foreground mb-8">
              "NAKULA TRANSFORMED OUR BRAND FROM THE GROUND UP. THE ATTENTION TO
              DETAIL AND STRATEGIC THINKING EXCEEDED ALL EXPECTATIONS."
            </blockquote>
            <div className="flex items-center gap-4">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face"
                alt="Client photo"
                className="w-14 h-14 rounded-full object-cover"
                loading="lazy"
              />
              <div>
                <p className="font-heading font-bold text-foreground">JAMES CHEN</p>
                <p className="text-sm text-muted-foreground">CEO, TechVision Inc.</p>
              </div>
            </div>
          </div>

          <div className="relative h-[400px] md:h-[500px] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&h=500&fit=crop"
              alt="Team working"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedTestimonial;
