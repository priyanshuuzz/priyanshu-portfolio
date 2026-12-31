import { ArrowUp } from "lucide-react";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="frame footer">
      <span>© <span suppressHydrationWarning>{new Date().getFullYear()}</span> Priyanshu Ojha</span>
      <SocialLinks />
      <a href="#content" className="text-link">Back to top <ArrowUp /></a>
    </footer>
  );
}
