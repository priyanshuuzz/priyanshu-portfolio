import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import PortfolioAssistant from "./PortfolioAssistant";
import { motion } from "motion/react";

const destinations = [
  ["home", "Home"], ["projects", "Projects"], ["about", "About"], ["expertise", "Expertise"],
];

export default function Navbar({ home }: { home: boolean }) {
  const [active, setActive] = useState(home ? "home" : "");
  const [opened, setOpened] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!home) return;
    const sections = [...destinations.map(([id]) => id), "contact"]
      .map(id => document.getElementById(id)).filter(Boolean);
    const follow = () => {
      const current = sections.filter(el => el.getBoundingClientRect().top <= window.innerHeight * .33).pop();
      setActive(window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4
        ? "contact" : current?.id || "home");
    };
    follow();
    window.addEventListener("scroll", follow, { passive:true });
    window.addEventListener("resize", follow);
    return () => {
      window.removeEventListener("scroll", follow);
      window.removeEventListener("resize", follow);
    };
  }, [home]);

  useEffect(() => {
    if (!opened) return;
    const dismiss = (event: Event) => {
      if (event.type === "keydown") {
        if ((event as KeyboardEvent).key !== "Escape") return;
        menu.current?.focus();
      } else if (bar.current?.contains(event.target as Node)) return;
      setOpened(false);
    };
    document.addEventListener("focusin", dismiss);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", dismiss);
    return () => {
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", dismiss);
    };
  }, [opened]);

  const close = () => setOpened(false);
  const links = destinations.map(([id, text]) => (
    <a key={id} href={(home ? "" : "/") + "#" + id} onClick={close}
       aria-current={active === id ? "location" : undefined}>
      {text}
      {active === id && <motion.span className="active-mark" layoutId="active" transition={{duration: .22}} />}
    </a>
  ));
  return (
    <header className="site-header" ref={bar}>
      <div className="frame header-content">
        <a className="brand" aria-label="Priyanshu Ojha home" href={home ? "#home" : "/"} onClick={close}>
          <img src="/mascot.webp" alt="" width="48" height="48" />
          <span>Priyanshu<span className="accent">.</span></span>
        </a>
        <nav aria-label="Main" className="desktop-links">{links}</nav>
        <div className="header-actions">
          <span className="availability">Open to internships</span>
          <PortfolioAssistant />
          <a href={home ? "#contact" : "/#contact"} className="action contact-action" onClick={close}>
            Let’s talk <ArrowUpRight />
          </a>
          <button type="button" aria-label={opened ? "Close menu" : "Open menu"} ref={menu}
                  aria-expanded={opened} aria-controls="mobile-links" className="menu-trigger" onClick={() => setOpened(!opened)}>
            {opened ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="mobile-links" aria-label="Mobile" hidden={!opened}>
          {opened && links}
        </nav>
      </div>
    </header>
  );
}
