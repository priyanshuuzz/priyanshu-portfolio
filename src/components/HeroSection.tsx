import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown } from "lucide-react";

const HeroSection = () => {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
          timeZoneName: "short",
        })
      );
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-secondary/20" />
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 w-full pt-32 pb-20">
        <div className="mb-8 flex items-center gap-3 text-sm text-muted-foreground">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span>Available for project</span>
          <span className="ml-auto font-mono text-xs">{time}</span>
        </div>

        <h1 className="font-heading text-[clamp(4rem,15vw,14rem)] font-bold leading-[0.85] tracking-tighter text-foreground mb-8">
          NAKULA<span className="text-primary">®</span>
        </h1>

        <div className="grid md:grid-cols-2 gap-8 items-end">
          <div>
            <p className="text-xl md:text-2xl font-heading font-medium text-foreground mb-2">
              Beyond Visuals. Built with Vision.
            </p>
            <p className="text-muted-foreground max-w-md leading-relaxed">
              We build brands, websites, and digital experiences that captivate
              audiences and drive real business growth.
            </p>
          </div>

          <div className="flex md:justify-end">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-4 bg-primary text-primary-foreground px-10 py-5 font-heading text-lg tracking-wider hover:bg-primary/90 transition-all duration-300"
            >
              LET'S TALK
              <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground text-xs">
        <span>SCROLL</span>
        <div className="w-px h-12 bg-muted-foreground/30 relative overflow-hidden">
          <div className="w-full h-4 bg-primary animate-bounce absolute top-0" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
