import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const services = [
  {
    number: "01",
    title: "WEB DESIGN & DEVELOPMENT",
    description: "We craft high-performance websites that combine stunning visuals with seamless functionality.",
    items: ["UI/UX Design", "Frontend Development", "CMS Integration", "Performance Optimization"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
  },
  {
    number: "02",
    title: "BRANDING",
    description: "We build bold brand identities that capture your essence and resonate with your audience.",
    items: ["Brand Strategy", "Visual Identity", "Brand Guidelines", "Logo Design"],
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop",
  },
  {
    number: "03",
    title: "SOCIAL MEDIA",
    description: "Strategic social media campaigns that build communities and drive engagement.",
    items: ["Content Strategy", "Campaign Management", "Community Building", "Analytics & Reporting"],
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=300&fit=crop",
  },
  {
    number: "04",
    title: "MOTION DESIGN",
    description: "Dynamic motion graphics and animations that bring your brand to life.",
    items: ["Motion Graphics", "Video Production", "Animation", "Interactive Experiences"],
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=300&fit=crop",
  },
];

const ServicesSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <span className="text-sm text-muted-foreground tracking-widest mb-4 block">(SERVICES)</span>
        <h2 className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-16">
          HOW WE CAN HELP
        </h2>

        <div className="space-y-0">
          {services.map((service, i) => (
            <div key={i} className="border-t border-border">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between py-8 group text-left"
              >
                <div className="flex items-center gap-6 md:gap-12">
                  <span className="font-heading text-2xl text-muted-foreground/40">{service.number}</span>
                  <h3 className="font-heading text-xl md:text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                </div>
                {openIndex === i ? (
                  <Minus className="w-6 h-6 text-primary shrink-0" />
                ) : (
                  <Plus className="w-6 h-6 text-muted-foreground shrink-0" />
                )}
              </button>

              <div
                className={`overflow-hidden transition-all duration-500 ${
                  openIndex === i ? "max-h-[500px] opacity-100 pb-8" : "max-h-0 opacity-0"
                }`}
              >
                <div className="grid md:grid-cols-[1fr_auto] gap-8 pl-0 md:pl-[calc(2rem+3rem)]">
                  <div>
                    <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                    <div className="flex flex-wrap gap-3">
                      {service.items.map((item, j) => (
                        <span
                          key={j}
                          className="text-xs px-4 py-2 border border-border text-muted-foreground uppercase tracking-wider"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="w-full md:w-[250px] h-[180px] overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
          <div className="border-t border-border" />
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
