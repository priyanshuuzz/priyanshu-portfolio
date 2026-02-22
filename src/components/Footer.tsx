const Footer = () => {
  return (
    <footer className="border-t border-border py-8">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-heading text-sm font-bold text-foreground">
          PO<span className="text-primary">.</span>
        </span>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Priyanshu Ojha. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
