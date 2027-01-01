import { ArrowUpRight, MapPin } from "lucide-react";
import { profile } from "@/portfolio";
import MemoryWall from "./MemoryWall";
import AchievementsSection from "./AchievementsSection";

export default function AboutSection() {
  return (
    <section id="about" className="band scrapbook">
      <div className="frame">
        <div className="desk-portrait">
          <span className="pencil">Behind the screen</span>
          <img
            width="680"
            height="680"
            src="/studio-mascot.webp"
            srcSet="/studio-mascot-small.webp 480w, /studio-mascot.webp 760w"
            sizes="(max-width: 760px) min(80vw, 370px), min(38vw, 560px)"
            loading="lazy"
            alt="My red-cap mascot coding on a laptop"
          />
          <span className="location-slip">
            <MapPin />
            {profile.location}
          </span>
        </div>
        <div className="journal">
          <h2>
            About <em>me</em>
          </h2>
          <p className="copy">{profile.bio}</p>
          <p className="copy">
            I like making the invisible parts of software easy to follow. In WordBlitz, that means showing
            whose turn it is and how much time is left. In NETRA, it means showing how two events in a case
            are connected.
          </p>
          <a href="/resume/" className="text-link">
            View résumé <ArrowUpRight />
          </a>
          <AchievementsSection />
        </div>
      </div>
      <MemoryWall />
    </section>
  );
}
