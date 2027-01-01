import { useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Plane } from "lucide-react";
import { profile } from "@/portfolio";
import { Button } from "./ui/button";

export default function CTASection() {
  const [flight, setFlight] = useState(0);
  const [draft, setDraft] = useState("");
  const [message, setMessage] = useState("");
  const email = useRef<HTMLAnchorElement>(null);
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setMessage("Email copied");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(email.current);
      window.getSelection()?.removeAllRanges();
      window.getSelection()?.addRange(range);
      setMessage("Email selected. Copy it manually.");
    }
    setTimeout(() => setMessage(""), 2800);
  }
  return (
    <section className="contact" id="contact">
      <div className="frame stationery">
        <div className="letter">
          <h2>
            Let’s <em>talk</em>
            <span className="accent">.</span>
          </h2>
          <p className="copy">
            I’m open to internships, hackathons and collaborations on AI and web projects.
          </p>
          <label htmlFor="note" className="sr-only">
            Write a note to Priyanshu
          </label>
          <textarea
            id="note"
            value={draft}
            rows={3}
            maxLength={800}
            placeholder="Hi Priyanshu, I’d like to…"
            onChange={(e) => setDraft(e.target.value)}
          />
          <a
            className="action primary"
            aria-label="Open email app to email Priyanshu"
            onClick={() => setFlight((n) => n + 1)}
            href={"mailto:" + profile.email + "?subject=Hello%20Priyanshu&body=" + encodeURIComponent(draft)}
          >
            Open email app <ArrowUpRight />
          </a>
        </div>
        {flight > 0 && (
          <div key={flight} className="paper-flight" aria-hidden="true">
            <svg viewBox="0 0 110 76">
              <path d="M4 15L106 2L49 45Z" fill="#fff9d9" />
              <path d="M49 45L106 2L38 69Z" fill="#9a986c" />
              <path d="M38 69L106 2L83 73L60 55Z" fill="#e9ddb0" />
              <path d="M49 45L106 2L60 55L83 73Z" fill="#fffceb" />
            </svg>
          </div>
        )}
        <div className="addressee">
          <div className="postage" aria-hidden="true">
            <span>
              <Plane />
              India
            </span>
            <img src="/mascot.webp" loading="lazy" width="96" height="96" alt="" />
          </div>
          <p className="pencil">To Priyanshu Ojha</p>
          <div className="email-line">
            <a className="text-link" href={"mailto:" + profile.email} ref={email}>
              {profile.email}
              <ArrowUpRight />
            </a>
            <Button
              className="copy-email"
              aria-label="Copy email address"
              variant="ghost"
              size="icon"
              onClick={copy}
            >
              {message === "Email copied" ? <Check /> : <Copy />}
            </Button>
            <span className="status" role="status">
              {message}
            </span>
          </div>
          <p className="post-location">{profile.location}</p>
        </div>
      </div>
    </section>
  );
}
