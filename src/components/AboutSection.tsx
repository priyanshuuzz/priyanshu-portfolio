const AboutSection = () => {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <span className="text-sm text-primary font-medium tracking-wider mb-4 block">ABOUT</span>

        <div className="grid md:grid-cols-2 gap-12 md:gap-20">
          <h2 className="font-heading text-3xl md:text-5xl font-bold leading-tight text-foreground">
            Building Systems,
            <br />
            Not Just Code<span className="text-primary">.</span>
          </h2>

          <div className="flex flex-col justify-center">
            <p className="text-muted-foreground leading-relaxed text-lg">
              I am a Computer Science Engineering student focused on AI, automation,
              and scalable system design. I enjoy transforming curiosity into functional
              technology products that solve real-world problems.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg mt-4">
              My long-term vision is to build intelligent systems that create
              meaningful impact.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
