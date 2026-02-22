const VisionSection = () => {
  return (
    <section className="py-28 md:py-36 border-t border-border">
      <div className="max-w-[1100px] mx-auto px-6 md:px-10">
        <div className="max-w-xl">
          <span className="text-xs text-primary font-medium tracking-widest mb-6 block uppercase">Vision</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
            Where I'm Headed<span className="text-primary">.</span>
          </h2>
          <p className="text-muted-foreground text-[15px] leading-[1.8]">
            AI-powered assistants. Autonomous decision systems. Scalable civic-tech infrastructure.
            I'm focused on building technology that compounds — systems that get smarter, more efficient,
            and more impactful over time.
          </p>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;
