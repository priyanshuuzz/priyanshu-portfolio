import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/portfolio";

export default function SocialLinks() {
  return (
    <div className="socials">
      <a href={profile.github} aria-label="GitHub" target="_blank" rel="noopener noreferrer"><Github /></a>
      <a href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><Linkedin /></a>
      <a href={"mailto:" + profile.email} aria-label="Send email"><Mail /></a>
    </div>
  );
}
