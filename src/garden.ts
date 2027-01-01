import { useEffect, useRef } from "react";

export function daylight(hour: number) {
  return hour >= 6 && hour < 11 ? "morning" : hour >= 11 && hour < 16 ? "noon" : "golden";
}
export function useGarden() {
  const vine = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const plant = vine.current!;
    const root = document.documentElement;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const update = () => (root.dataset.light = daylight(new Date().getHours()));
    update();
    const timer = window.setInterval(update, 60000);
    let bent = false;
    function settle() {
      plant.style.removeProperty("rotate");
      bent = false;
    }
    function move(e: PointerEvent) {
      if (!motion.matches || e.pointerType !== "mouse" || e.clientX < innerWidth - 450 || e.clientY > 500) {
        if (bent) settle();
        return;
      }
      const area = plant.getBoundingClientRect();
      const distance = Math.hypot(
        e.clientX - area.left - area.width * 0.5,
        e.clientY - area.top - area.height * 0.5,
      );
      const influence = Math.max(0, 1 - distance / (area.width * 0.95));
      plant.style.rotate = influence * (e.clientY < area.top + area.height * 0.5 ? -9 : 11) + "deg";
      bent = true;
    }
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", settle);
    motion.addEventListener("change", settle);
    return () => {
      delete root.dataset.light;
      clearInterval(timer);
      window.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", settle);
      motion.removeEventListener("change", settle);
    };
  }, []);
  return vine;
}
