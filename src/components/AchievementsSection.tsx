import { useEffect, useRef, useState } from "react";
import type Core from "smooothy";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { milestones } from "@/portfolio";

export default function AchievementsSection() {
  const [index, setIndex] = useState(0);
  const wrapper = useRef<HTMLDListElement>(null);
  const slider = useRef<Core | null>(null);
  useEffect(() => {
    const deck = wrapper.current;
    if (!deck || !("IntersectionObserver" in window)) return;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let disposed = false;
    let frame = 0;
    function stop() {
      cancelAnimationFrame(frame);
      slider.current?.destroy();
      slider.current = null;
      deck.classList.remove("gliding");
      deck.style.removeProperty("cursor");
      for (const child of deck.children) child.removeAttribute("style");
    }
    async function setup() {
      stop();
      if (!motion.matches) return;
      const { default: Slider } = await import("smooothy");
      if (disposed || !motion.matches || slider.current) return;
      deck.classList.add("gliding");
      const engine = new Slider(deck, {
        infinite: true,
        lerpFactor: 0.17,
        onSlideChange: (current) => setIndex(current),
      });
      slider.current = engine;
      engine.current = engine.target = -Array.from(deck.children).findIndex((child) =>
        child.classList.contains("top-scrap"),
      );
      tick();
    }
    let visible = false;
    const tick = () => {
      if (visible && slider.current) {
        slider.current.update();
        frame = requestAnimationFrame(tick);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      visible = entry.isIntersecting;
      tick();
    });
    observer.observe(deck);
    setup();
    motion.addEventListener("change", setup);
    return () => {
      disposed = true;
      motion.removeEventListener("change", setup);
      observer.disconnect();
      cancelAnimationFrame(frame);
      stop();
    };
  }, []);
  function step(n: number) {
    setIndex((i) => (i + n + milestones.length) % milestones.length);
    if (n > 0) slider.current?.goToNext();
    else slider.current?.goToPrev();
  }
  return (
    <div className="scraps">
      <div className="scrap-head">
        <h3>Beyond coursework</h3>
        <div>
          <button aria-label="Previous activity" onClick={() => step(-1)}>
            <ArrowLeft />
          </button>
          <span aria-live="polite">
            {index + 1}/{milestones.length}
          </span>
          <button aria-label="Next activity" onClick={() => step(1)}>
            <ArrowRight />
          </button>
        </div>
      </div>
      <dl ref={wrapper}>
        {milestones.map(([name, detail], i) => (
          <div key={name} className={i === index ? "top-scrap" : ""}>
            <dt>{name}</dt>
            <dd>{detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
