const brands = [
  "SPOTIFY", "GOOGLE", "AIRBNB", "STRIPE", "SLACK",
  "NOTION", "FIGMA", "WEBFLOW", "FRAMER", "VERCEL",
];

const MarqueeSection = () => {
  return (
    <section className="py-12 border-y border-border overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...brands, ...brands].map((brand, i) => (
          <span
            key={i}
            className="mx-12 text-2xl md:text-3xl font-heading font-bold text-muted-foreground/30 hover:text-muted-foreground/60 transition-colors duration-300 cursor-default"
          >
            {brand}
          </span>
        ))}
      </div>
    </section>
  );
};

export default MarqueeSection;
