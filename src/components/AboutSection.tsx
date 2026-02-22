const AboutSection = () => {
  return (
    <section id="about" className="py-28 md:py-36 border-t border-border">
      <div className="max-w-[1100px] mx-auto px-6 md:px-10">
        <span className="text-xs text-primary font-medium tracking-widest mb-6 block uppercase">About</span>

        <div className="grid md:grid-cols-5 gap-12 md:gap-16">
          <h2 className="md:col-span-2 font-heading text-3xl md:text-4xl font-bold leading-tight text-foreground">
            Building Systems,
            <br />
            Not Just Code<span className="text-primary">.</span>
          </h2>

          <div className="md:col-span-3 flex flex-col justify-center">
            <p className="text-muted-foreground leading-[1.8] text-[15px]">
              I'm a Computer Science Engineering student specializing in AI, automation,
              and scalable architecture. I focus on turning complex technical challenges
              into functional products — from concept through deployment.
            </p>
            <p className="text-muted-foreground leading-[1.8] text-[15px] mt-4">
              My goal is to build systems that compound in value — intelligent, maintainable,
              and designed for real-world impact.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
