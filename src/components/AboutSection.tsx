const AboutSection = () => {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <span className="text-sm text-muted-foreground tracking-widest mb-8 block">(ABOUT)</span>

        <div className="grid md:grid-cols-2 gap-12 md:gap-20">
          <h2 className="font-heading text-4xl md:text-6xl font-bold leading-tight text-foreground">
            COMBINING YEARS OF EXPERTISE WITH A PASSION FOR INNOVATION
          </h2>

          <div className="flex flex-col justify-end">
            <p className="text-muted-foreground leading-relaxed text-lg">
              We are a creative studio specializing in building brands and
              digital products that stand out. Our approach blends strategy,
              design, and technology to create experiences that resonate deeply
              with your audience and drive measurable results.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg mt-6">
              From ambitious startups to established enterprises, we partner
              with visionary teams ready to push boundaries and redefine their
              digital presence.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
