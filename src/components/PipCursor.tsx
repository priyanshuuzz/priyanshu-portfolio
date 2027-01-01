import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Pip from "./Pip";
import "./pip-cursor.css";

const pointerMode =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)";
const textField = "input, textarea, select, [contenteditable=true], iframe, video";

export default function PipCursor() {
  const [enabled, setEnabled] = useState(false);
  const cursor = useRef<HTMLDivElement>(null);
  const burst = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mode = matchMedia(pointerMode);
    const sync = () => setEnabled(mode.matches);
    sync();
    mode.addEventListener("change", sync);
    return () => mode.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const pip = cursor.current!;
    const art = pip.firstElementChild as HTMLElement;
    const flash = burst.current!;
    const root = document.documentElement;
    let left = false,
      above = false;
    let active = false;
    let positionX = 0,
      positionY = 0;
    let frame = 0;
    let nap = 0;
    let tap: Animation | undefined;

    function hide() {
      cancelAnimationFrame(frame);
      frame = 0;
      clearTimeout(nap);
      active = false;
      root.classList.remove("pip-mouse");
    }

    function paint() {
      frame = 0;
      // Mirror near the edges. Every transform pivots on the tip of the wand.
      const clearance = Math.min(122, Math.max(94, innerWidth * 0.079)) * 1.15;
      if (positionX > innerWidth - clearance) left = true;
      else if (positionX < innerWidth - clearance - 46) left = false;
      if (positionY > innerHeight - clearance) above = true;
      else if (positionY < innerHeight - clearance - 46) above = false;
      pip.classList.toggle("pip-above", above);
      pip.style.transform = `translate3d(${positionX}px,${positionY}px,0) scaleX(${left ? -1 : 1})`;
      if (!active) {
        root.classList.add("pip-mouse");
        active = true;
      }
    }

    function move(event: PointerEvent) {
      if (
        event.pointerType !== "mouse" ||
        (event.target instanceof Element && event.target.closest(textField))
      ) {
        if (active || frame) hide();
        return;
      }
      clearTimeout(nap);
      pip.classList.remove("sleeping");
      const project =
        event.target instanceof Element &&
        event.target.closest(".file-tabs button,.project-file,.pc-project,.case-model");
      pip.classList.toggle("delighted", Boolean(project));
      nap = window.setTimeout(() => {
        pip.classList.remove("delighted");
        pip.classList.add("sleeping");
      }, 5200);
      positionX = event.clientX;
      positionY = event.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    }

    function click(event: PointerEvent) {
      move(event);
      if (event.button !== 0 || !frame) return;
      cancelAnimationFrame(frame);
      paint();
      tap?.cancel();
      tap = art.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(.81) rotate(-12deg)", offset: 0.29 },
          { transform: "scale(1.04) rotate(4deg)", offset: 0.68 },
          { transform: "scale(1)" },
        ],
        { duration: 365, easing: "ease-out" },
      );

      flash.style.transform = `translate3d(${positionX}px,${positionY}px,0)`;
      flash.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
      Array.from(flash.children).forEach((spark, i) => {
        const angle = (i * Math.PI) / 4;
        const distance = i % 2 ? 40 : 56;
        const out = `translate(${distance * Math.cos(angle)}px,${distance * Math.sin(angle)}px)`;
        spark.animate(
          [
            { transform: "scale(.3)", opacity: 1 },
            { transform: out + " scale(1.15) rotate(48deg)", opacity: 1, offset: 0.54 },
            { transform: out + " translateY(9px) scale(.2) rotate(90deg)", opacity: 0 },
          ],
          { duration: 480 + (i % 2) * 100, easing: "ease-out" },
        );
      });
    }

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", click, true);
    window.addEventListener("blur", hide);
    window.addEventListener("resize", hide);
    window.addEventListener("dragstart", hide);
    root.addEventListener("pointerleave", hide);
    return () => {
      hide();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", click, true);
      window.removeEventListener("blur", hide);
      window.removeEventListener("resize", hide);
      window.removeEventListener("dragstart", hide);
      root.removeEventListener("pointerleave", hide);
    };
  }, [enabled]);

  if (!enabled) return null;
  return createPortal(
    <>
      <div className="pip-cursor" aria-hidden="true" ref={cursor}>
        <div>
          <Pip cursor />
        </div>
      </div>
      <div className="pip-burst" aria-hidden="true" ref={burst}>
        {Array.from({ length: 8 }, (_, i) => (
          <i key={i} />
        ))}
      </div>
    </>,
    document.body,
  );
}
