import { useEffect, useRef } from "react";
import {useExplore} from "@/collection";
import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import AboutSection from "@/components/AboutSection";
import ExpertiseSection from "@/components/ExpertiseSection";
import VisionSection from "@/components/VisionSection";

export default function Index() {
  useExplore();
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!("IntersectionObserver" in window) || !matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    let ended = false;
    const animations = new Set<{kill: () => void}>();
    const observer = new IntersectionObserver(async (entries) => {
      const visible = entries.filter(item => item.isIntersecting);
      if (!visible.length) return;
      visible.forEach(item => observer.unobserve(item.target));
      const { gsap } = await import("gsap");
      if (ended || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const reveal = gsap.from(visible.map(item => item.target), {
        y: 24, rotation: (i: number) => i % 2 ? 1.2 : -1.2, opacity: .78, duration: .72, stagger: .08, ease: "power3.out", clearProps:"transform,opacity",
      });
      animations.add(reveal);
    });
    body.current?.querySelectorAll("[data-reveal]").forEach(el => observer.observe(el));
    return () => {
      ended = true;
      observer.disconnect();
      animations.forEach(animation => animation.kill());
    };
  }, []);
  return (
    <>
      <HeroSection />
      <div ref={body}>
        <ProjectsSection />
        <AboutSection />
        <ExpertiseSection />
        <VisionSection />
      </div>
    </>
  );
}
