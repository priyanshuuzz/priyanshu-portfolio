import { useEffect, useState, useRef } from "react";

const stats = [
  { value: 220, suffix: "+", label: "Projects Completed" },
  { value: 10, suffix: "+", label: "Years of Experience" },
  { value: 97, suffix: "%", label: "Client Satisfaction" },
  { value: 5, prefix: "$", suffix: "M", label: "Revenue Growth" },
];

const useCountUp = (target: number, duration = 2000, start = false) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [target, duration, start]);
  return count;
};

const StatItem = ({ stat, inView }: { stat: typeof stats[0]; inView: boolean }) => {
  const count = useCountUp(stat.value, 2000, inView);
  return (
    <div className="text-center md:text-left">
      <div className="font-heading text-5xl md:text-7xl font-bold text-foreground">
        {stat.prefix}
        {count}
        {stat.suffix}
      </div>
      <p className="text-muted-foreground mt-2 text-sm tracking-wider uppercase">{stat.label}</p>
    </div>
  );
};

const StatsSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24 md:py-32 bg-secondary/30" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <span className="text-sm text-muted-foreground tracking-widest mb-4 block">(WHY US)</span>
        <h2 className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-16">
          NUMBERS DON'T LIE
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, i) => (
            <StatItem key={i} stat={stat} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
