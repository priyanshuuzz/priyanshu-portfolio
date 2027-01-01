import { useEffect, useRef } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { MessageCircleMore } from "lucide-react";
import Pip from "./Pip";
import PipCursor from "./PipCursor";

export default function FairyTrigger({ open }: { open: boolean }) {
  const dock = useRef<HTMLSpanElement>(null);
  const sprite = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const button = sprite.current!;
    const slot = dock.current!;
    const name = document.querySelector(".desk-title em");
    const desk = document.querySelector(".scene");
    const book = document.querySelector(".closed-book");
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    let frame = 0;
    let rest = 0;
    let last = "";
    let previous = "";

    function position() {
      frame = 0;
      const w = innerWidth,
        h = innerHeight;
      const mobile = w <= 760;
      const anchor = slot.getBoundingClientRect();
      let x = anchor.left + anchor.width / 2,
        y = anchor.top + anchor.height / 2;
      let size = mobile ? 52 : 64;
      let place = "dock";
      const current = sections.filter((s) => s.getBoundingClientRect().top <= h * 0.45).pop();
      // Perch in the space beside the signature or above the passport on phones.
      if (name && desk && book && scrollY < 100) {
        const box = (mobile ? desk : name).getBoundingClientRect();
        const center = mobile ? box.top + Math.min(box.width * 0.087, 52) : box.top + box.height * 0.52;
        if (center > 132 && center < h - 50) {
          place = "welcome";
          const edge = book.getBoundingClientRect().left;
          const room = edge - box.right;
          size = mobile ? Math.min(108, w * 0.247) : Math.min(158, room * 0.51, box.height * 1.13);
          x = mobile ? box.left + box.width * 0.812 : edge - size * 0.43;
          y = center;
        }
      } else if (w >= 1100 && h >= 520) {
        place = current?.id || "page";
        const left = place === "about" || place === "questions";
        const margin = document.querySelector(".frame")?.getBoundingClientRect().left || 0;
        size = Math.min(115, margin * 0.98);
        x = left ? margin / 2 : w - margin / 2;
        y =
          h * (place === "projects" ? 0.44 : place === "expertise" ? 0.58 : place === "contact" ? 0.38 : 0.7);
      }
      if (place === "dock" && current && current.id !== "home") {
        // Small screens have no side gutters. Follow the empty strip above each section.
        const start = current.getBoundingClientRect().top;
        const gap = parseFloat(getComputedStyle(current).paddingTop);
        if (gap >= 49 && start >= anchor.bottom + 10 && start <= 0.45 * h) {
          y = start + gap / 2;
          x = w * (current.id === "about" || current.id === "contact" ? 0.22 : 0.78);
          size = Math.min(64, gap);
          place = current.id;
        }
      }
      const next = [place, Math.round(x), Math.round(y), size].join(":");
      if (previous === next) return;
      previous = next;
      if (last && last !== place) {
        button.classList.add("in-flight");
        clearTimeout(rest);
        rest = window.setTimeout(() => button.classList.remove("in-flight"), 850);
      }
      last = place;
      button.dataset.perch = place;
      button.style.setProperty("--pip-size", size + "px");
      button.style.transform =
        "translate3d(" + Math.round(x - size / 2) + "px," + Math.round(y - size / 2) + "px,0)";
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(position);
    }
    position();
    const resize = new ResizeObserver(schedule);
    resize.observe(slot);
    if (name) resize.observe(name);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(rest);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return (
    <span className="pip-dock" ref={dock}>
      <Dialog.Trigger
        ref={sprite}
        className="ask-trigger"
        title="Talk to Pip, your portfolio fairy"
        aria-label="Talk to me! Open voice assistant, Pip the portfolio fairy"
        data-hidden={open}
      >
        <Pip />
        <MessageCircleMore className="pip-chat-icon" aria-hidden="true" />
        <span className="pip-invite">
          <svg viewBox="0 0 168 86" fill="#fffef6" stroke="#6d643f" strokeWidth="1.8" aria-hidden="true">
            <path d="M28 67C2 68-4 35 21 30C21 15 38 6 53 13C65 -2 94 0 105 14C120 5 141 15 141 30C162 35 160 64 138 66C132 80 111 81 101 74C88 85 66 84 55 75C44 80 32 77 28 67Z" />
            <circle cx="150" cy="72" r="5.4" />
            <circle cx="164" cy="76" r="2.7" />
          </svg>
          <span>Talk to me!</span>
        </span>
      </Dialog.Trigger>
      {!open && <PipCursor />}
    </span>
  );
}
