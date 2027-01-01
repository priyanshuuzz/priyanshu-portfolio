import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight, MapPin, Plane, X } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import { profile } from "@/portfolio";
import SocialLinks from "./SocialLinks";
import PassportBook from "./PassportBook";
import { Computer, DeskTools } from "./DeskTools";
import { collect, useCollection } from "@/collection";
import { useGarden } from "@/garden";
import WordBlitz from "./WordBlitz";

export default function HeroSection() {
  const [open, setOpen] = useState<"passport" | "game" | "computer" | null>(null);
  const items = useCollection();
  const vine = useGarden();
  const computer = useRef<HTMLButtonElement>(null);
  const desktop = open === "computer";
  const returnFocus = useRef<HTMLButtonElement | null>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const game = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const playing = open === "game";

  useEffect(() => {
    const target = location.hash === "#passport" ? opener : location.hash === "#play-wordblitz" ? game : null;
    if (!target) return;
    history.replaceState(null, "", location.pathname + location.search);
    target.current?.click();
  }, []);

  return (
    <section className="desk" id="home" aria-label="Introduction">
      <div className="frame desk-layout">
        <div className="intro">
          <p className="hello">
            Hey, I’m
            <svg aria-hidden="true" viewBox="0 0 42 40">
              <path d="M4 21Q6 14 7 4M15 26Q22 15 30 9M21 34L38 30" />
            </svg>
          </p>
          <h1 className="desk-title">
            Priyanshu{" "}
            <em>
              Ojha<span>.</span>
              <svg aria-hidden="true" viewBox="0 0 250 26">
                <path d="M4 23Q92 3 240 7Q155 6 67 23Q148 12 218 14" />
              </svg>
            </em>
          </h1>
          <p className="role">{profile.role}</p>
          <p className="intro-blurb">
            I build real-time web apps and machine learning tools, from multiplayer games to image captioning.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="action primary">
              View projects <ArrowDownRight />
            </a>
            <a href="/resume/" className="action secondary">
              Résumé <ArrowUpRight />
            </a>
          </div>
          <DeskTools />
        </div>
        <div className="scene">
          <div className="mat" aria-hidden="true">
            <span>
              {Array.from({ length: 20 }, (_, i) => (
                <i key={i}>{i + 1}</i>
              ))}
            </span>
          </div>
          <a className="ticket" href="/resume/">
            <span>
              <Plane /> BOARDING PASS
            </span>
            <strong>
              Résumé <ArrowUpRight />
            </strong>
            <i />
          </a>
          <button
            className="closed-book"
            ref={opener}
            onClick={() => {
              returnFocus.current = opener.current;
              setOpen("passport");
            }}
            aria-label="Open me! Priyanshu's portfolio passport"
            aria-haspopup="dialog"
          >
            <picture>
              <source media="(max-width: 760px)" srcSet="/passport-mobile.webp" />
              <img src="/passport.webp" alt="" width="904" height="1130" draggable="false" />
            </picture>
            <span className="invitation">
              Open me!
              <svg viewBox="0 0 135 74" fill="none">
                <path d="M126 4C126 45 58 59 69 31C80 4 94 66 7 60M21 47L6 60L23 70" />
              </svg>
            </span>
          </button>
          <div className="computer-prop">
            <button
              ref={computer}
              className="os-launch"
              aria-label="Open desk computer"
              aria-haspopup="dialog"
              onClick={() => {
                returnFocus.current = computer.current;
                setOpen("computer");
              }}
            >
              <img src="/computer.svg" alt="" width="200" height="237" />
            </button>
            <button
              className="machine"
              ref={game}
              aria-label="WordBlitz ▶ Play solo demo"
              aria-haspopup="dialog"
              onClick={() => {
                returnFocus.current = game.current;
                setOpen("game");
              }}
            >
              <span>WordBlitz</span>
            </button>
          </div>
        </div>
        <div className="hero-meta">
          <SocialLinks />
          <span className="location">
            <MapPin />
            {profile.location}
          </span>
        </div>
      </div>
      <div className="light" aria-hidden="true" />
      <div className="desk-horizon" aria-hidden="true" />
      <picture>
        <source media="(max-width: 760px)" srcSet="/vine-mobile.webp" />
        <img ref={vine} className="vine" src="/vine.webp" alt="" width="580" height="580" />
      </picture>
      <button
        className="firefly"
        aria-label="Catch the firefly"
        aria-pressed={items.includes("firefly")}
        onClick={() => collect("firefly")}
      >
        <i />
        <span>Firefly collected!</span>
      </button>
      <Dialog.Root open={open !== null} onOpenChange={(value) => !value && setOpen(null)}>
        <Dialog.Portal>
          <Dialog.Overlay
            className={playing || desktop ? "desk-overlay" : "desk-overlay studio"}
            data-lenis-prevent=""
          >
            <Dialog.Content
              className={"desk-dialog" + (playing ? " arcade" : desktop ? " computer-dialog" : "")}
              onCloseAutoFocus={(e) => {
                e.preventDefault();
                returnFocus.current?.focus({ preventScroll: true });
              }}
            >
              <Dialog.Title className="sr-only">
                {desktop ? "Desk OS" : playing ? "WordBlitz mini game" : "Priyanshu's portfolio passport"}
              </Dialog.Title>
              <Dialog.Description className="sr-only">
                {desktop
                  ? "Explore the projects, collection and game."
                  : playing
                    ? "Connect words by matching letters."
                    : "Browse my profile, work and skills."}
              </Dialog.Description>
              <Dialog.Close
                className="desk-close"
                aria-label={desktop ? "Close computer" : playing ? "Close WordBlitz" : "Close passport"}
                ref={close}
              >
                <X />
              </Dialog.Close>
              {desktop ? (
                <Computer play={() => setOpen("game")} />
              ) : playing ? (
                <>
                  <WordBlitz />
                  <button className="game-home" onClick={() => setOpen("computer")}>
                    Back to Desk OS
                  </button>
                </>
              ) : (
                <PassportBook
                  onPlay={() => {
                    setOpen("game");
                    close.current?.focus();
                  }}
                />
              )}
            </Dialog.Content>
          </Dialog.Overlay>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
