import { useEffect } from "react";
import { getPage } from "./portfolio";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Resume from "./pages/Resume";
import ProjectPage from "./pages/ProjectPage";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CTASection from "./components/CTASection";

export default function App({ pathname }: { pathname: string }) {
  const page = getPage(pathname);
  useEffect(() => {
    document.title = page.title;
    if (!page.home) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine)");
    let stop = () => {};
    let disposed = false;
    const sync = async () => {
      stop();
      if (!motion.matches) return;
      const { default: Lenis } = await import("lenis");
      if (disposed || !motion.matches) return;
      const lenis = new Lenis({ lerp: .16, autoRaf: true });
      stop = () => lenis.destroy();
    };
    sync();
    motion.addEventListener("change", sync);
    return () => {
      disposed = true;
      stop();
      motion.removeEventListener("change", sync);
    };
  }, [page.title, page.home]);

  if (page.missing) return <NotFound />;
  return (
    <>
      <a className="skip" href="#content">Skip to content</a>
      <Navbar home={page.home} />
      <main id="content">
        {page.home && <Index />}
        {page.project && <ProjectPage project={page.project} />}
        {page.resume && <Resume />}
        {!page.resume && <CTASection />}
      </main>
      <Footer />
    </>
  );
}
