import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border py-12">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          <Link to="/" className="font-heading text-2xl font-bold text-foreground">
            NAKULA<span className="text-primary">®</span>
          </Link>

          <div className="flex flex-wrap gap-6 md:justify-center">
            <Link to="/works" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Works</Link>
            <Link to="/blog" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Blog</Link>
            <Link to="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Contact</Link>
          </div>

          <p className="text-sm text-muted-foreground md:text-right">
            © 2025 Nakula. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
