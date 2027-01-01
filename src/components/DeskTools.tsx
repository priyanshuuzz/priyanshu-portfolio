import { useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowUpRight,
  IdCard,
  Stamp,
  House,
  FolderOpen,
  MapPin,
  Cpu,
  MessageCircle,
  Mail,
  Lightbulb,
  Coffee,
  Save,
  X,
  Trees,
  Monitor,
  FileText,
  Check,
} from "lucide-react";
import { milestones, profile, projects, projectPath, skills } from "@/portfolio";
import { collect, stops, treasures, useCollection } from "@/collection";

const marks = [House, FolderOpen, MapPin, Cpu, MessageCircle, Mail];
const labels = ["Desk", "Projects", "About", "Toolkit", "Q & A", "Contact"];
const hints = ["Look in the leaves", "Take a coffee break", "Check the computer"];
const extras = [Lightbulb, Coffee, Save];
export function Album() {
  const items = useCollection();
  const count = stops.filter((id) => items.includes(id)).length;
  const all = count === 6 && treasures.every((id) => items.includes(id));
  return (
    <div className="album">
      <h3>Passport stamps</h3>
      <p>
        {all
          ? "All nine collected! You found every corner of the desk."
          : count + " of 6 stops visited. Explore each section to collect its stamp."}
      </p>
      <div className="impressions">
        {stops.map((id, i) => {
          const Icon = marks[i];
          const earned = items.includes(id);
          return (
            <Dialog.Close asChild key={id}>
              <a
                href={"#" + id}
                data-earned={earned}
                aria-label={labels[i] + (earned ? ", collected" : ", visit to collect")}
              >
                <Icon />
                {labels[i]}
              </a>
            </Dialog.Close>
          );
        })}
      </div>
      <h4>Hidden finds</h4>
      <div className="bonus">
        {treasures.map((id, i) => {
          const Icon = extras[i];
          return (
            <span key={id} data-earned={items.includes(id)}>
              <Icon />
              {items.includes(id) ? id : hints[i]}
            </span>
          );
        })}
      </div>
    </div>
  );
}
export function DeskTools() {
  const items = useCollection();
  const [panel, setPanel] = useState<"recruiter" | "album" | null>(null);
  const hiring = panel === "recruiter";
  const launcher = useRef<HTMLButtonElement | null>(null);
  return (
    <div className="desk-tools">
      <Dialog.Root
        open={!!panel}
        onOpenChange={(v) => {
          if (!v) setPanel(null);
        }}
      >
        <Dialog.Trigger
          className="desk-shortcut"
          onClick={(event) => {
            launcher.current = event.currentTarget;
            setPanel("recruiter");
          }}
        >
          <IdCard />
          Recruiter mode
        </Dialog.Trigger>
        <Dialog.Trigger
          className="desk-shortcut"
          onClick={(event) => {
            launcher.current = event.currentTarget;
            setPanel("album");
          }}
        >
          <Stamp />
          Stamps <span>{stops.filter((id) => items.includes(id)).length}/6</span>
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="desk-overlay" data-lenis-prevent="">
            <Dialog.Content
              className={"desk-dialog desk-sheet " + (hiring ? "brief" : "")}
              aria-describedby={undefined}
              onCloseAutoFocus={(event) => {
                event.preventDefault();
                launcher.current?.focus({ preventScroll: true });
              }}
            >
              <Dialog.Title className="sr-only">
                {hiring ? "Recruiter mode" : "My stamp collection"}
              </Dialog.Title>
              <Dialog.Close className="desk-close" aria-label="Close summary">
                <X />
              </Dialog.Close>
              {hiring ? <Recruiter /> : <Album />}
            </Dialog.Content>
          </Dialog.Overlay>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
function Recruiter() {
  return (
    <div>
      <h3>{profile.name}</h3>
      <p className="brief-role">
        {profile.role} · {profile.location}
      </p>
      <p>Computer science engineering student open to machine learning and full-stack internships.</p>
      <div className="brief-actions">
        <a className="action primary" href="/resume/">
          Résumé <ArrowUpRight />
        </a>
        <a className="text-link" href={"mailto:" + profile.email}>
          Email
        </a>
        <a className="text-link" href={profile.github}>
          GitHub
        </a>
        <a className="text-link" href={profile.linkedin}>
          LinkedIn
        </a>
      </div>
      <div className="brief-body">
        <div>
          <h4>Projects</h4>
          {projects.map((p) => (
            <a key={p.slug} href={projectPath(p)}>
              <strong>
                {p.title} <ArrowUpRight />
              </strong>{" "}
              {p.summary}
            </a>
          ))}
        </div>
        <div>
          <h4>Technical skills</h4>
          {skills.map(([k, ...list]) => (
            <p key={k}>
              <strong>{k}</strong>
              {list.join(", ")}
            </p>
          ))}
          <h4>Leadership & activities</h4>
          {milestones.slice(0, 3).map(([k, v]) => (
            <p key={k}>{v}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Computer({ play }: { play: () => void }) {
  const [app, setApp] = useState("Desktop");
  const items = useCollection();
  return (
    <div className="mini-pc">
      <div className="pc-screen">
        <div className="sysbar">
          <button onClick={() => setApp("Desktop")}>
            <Monitor /> Desk OS
          </button>
          <span>{app}</span>
        </div>
        {app === "Desktop" ? (
          <div className="desktop-icons">
            <button onClick={() => setApp("Projects")}>
              <FolderOpen />
              Projects
            </button>
            <button className="world-entry" onClick={play}>
              <Trees />
              Pip World <small>Log in to enter</small>
            </button>
            <a href="/resume/">
              <FileText />
              Résumé
            </a>
            <button onClick={() => setApp("Stamps")}>
              <Stamp />
              Stamps
            </button>
            <button
              onClick={() => {
                collect("floppy");
                setApp("Disk");
              }}
            >
              <Save />
              A:
            </button>
          </div>
        ) : (
          <div className="pc-body">
            {app === "Stamps" ? (
              <Album />
            ) : app === "Disk" ? (
              <div className="pc-disk">
                <Check /> Floppy disk collected.
                <br />
                Try the coffee cup and the leaves, too.
                <p>{items.filter((id) => treasures.includes(id)).length}/3 finds</p>
              </div>
            ) : (
              projects.map((p) => (
                <a className="pc-project" key={p.slug} href={projectPath(p)}>
                  <img src={"/" + p.slug + "-small.webp"} width="64" alt="" />
                  <span>
                    {p.title}
                    <small>{p.category}</small>
                  </span>
                  <ArrowUpRight />
                </a>
              ))
            )}
            <button className="pc-return" onClick={() => setApp("Desktop")}>
              Back to desktop
            </button>
          </div>
        )}
      </div>
      <div className="pc-label">
        <span>PO / 01</span>
        <i />
      </div>
    </div>
  );
}
