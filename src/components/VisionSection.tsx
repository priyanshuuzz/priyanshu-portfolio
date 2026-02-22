const VisionSection = () => {
  return (
    <section className="py-24 md:py-32 border-t border-border">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="max-w-2xl">
          <span className="text-sm text-primary font-medium tracking-wider mb-4 block">VISION</span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-6">
            What I'm Building Towards<span className="text-primary">.</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            My long-term focus is on building AI-powered assistants, autonomous systems,
            and scalable civic-tech platforms that improve efficiency and decision-making at scale.
          </p>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;
