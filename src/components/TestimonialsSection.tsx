import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Working with Nakula was a game-changer for our startup. They understood our vision and brought it to life beautifully.",
    name: "SARAH JOHNSON",
    title: "Founder, Bloom Studio",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face",
  },
  {
    quote: "The team's creative approach and technical expertise delivered a website that truly sets us apart from competitors.",
    name: "MICHAEL PARK",
    title: "CTO, DataFlow",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
  },
  {
    quote: "Exceptional quality and attention to detail. They didn't just design a brand — they created an experience.",
    name: "EMMA DAVIS",
    title: "Creative Director, Luxe",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <span className="text-sm text-muted-foreground tracking-widest mb-4 block">(TESTIMONIALS)</span>
        <h2 className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-16">
          WHAT CLIENTS SAY
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="border border-border p-8 hover:border-primary/30 transition-colors duration-300">
              <Quote className="w-8 h-8 text-primary mb-6" />
              <p className="text-foreground leading-relaxed mb-8 text-lg">"{t.quote}"</p>
              <div className="flex items-center gap-4">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover"
                  loading="lazy"
                />
                <div>
                  <p className="font-heading font-bold text-foreground text-sm">{t.name}</p>
                  <p className="text-muted-foreground text-xs">{t.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
