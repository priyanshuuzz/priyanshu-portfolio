import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

const Scene = lazy(() => import("@/art/Scene"));
const forms = ["Trefoil", "Bloom", "Infinity", "Network"];

// A failed graphics chunk or lost WebGL context must never take the page down.
class ArtworkBoundary extends Component<{children: ReactNode; onError: () => void}> {
  state = { failed:false };
  static getDerivedStateFromError() { return { failed:true }; }
  componentDidCatch() { this.props.onError(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function Sculpture() {
  const [form, setForm] = useState(0);
  const [gpu, setGpu] = useState(false);
  const [paused, pause] = useState(true);
  const [visible, setVisible] = useState(false);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => pause(motion.matches);
    sync();
    motion.addEventListener("change", sync);
    const io = "IntersectionObserver" in window ?
      new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting)) : null;
    io?.observe(ref.current);
    return () => {
      motion.removeEventListener("change", sync);
      io?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (started || paused || !visible) return;
    // Phones keep the lightweight animated print. Only the larger, pointer-driven
    // scene needs to allocate a WebGL context or download the 3D runtime.
    if (matchMedia("(min-width: 701px) and (pointer: fine)").matches) {
      const context = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
      if (context) {
        setGpu(true);
        context.getExtension("WEBGL_lose_context")?.loseContext();
      }
    }
    setStarted(true);
  }, [paused, visible, started]);

  const total = gpu ? forms.length : forms.length - 1;
  const poster = <picture>
    <source media="(max-width: 700px)" srcSet={"/sculpture-" + form + "-small.webp"} />
    <img src={"/sculpture-" + form + ".webp"} width="1120" height="1120"
      className={gpu ? "print" : "print moving"} style={{animationPlayState: !paused && visible ? "running" : "paused"}} alt="" />
  </picture>;
  return (
    <figure className="sculpture" ref={ref} aria-label="Interactive generative artwork">
      <div className="art-area" aria-hidden="true">
        <div className="art-stage">
          {gpu ?
            <ArtworkBoundary onError={() => {setGpu(false); setForm(0);}}>
              <Suspense fallback={form === 3 ? null : poster}>
                <Scene form={form} paused={!visible || paused} fallback={poster}/>
              </Suspense>
            </ArtworkBoundary> : poster}
        </div>
      </div>
      <figcaption>
        <span aria-live="polite" aria-atomic="true">Fig. 0{form + 1} <span className="figure-line" /> {forms[form]}</span>
        <div className="art-controls">
          <button type="button" aria-label="Previous artwork" onClick={() => setForm((form+total-1) % total)}><ChevronLeft /></button>
          <button type="button" aria-label={paused ? "Play animation" : "Pause animation"} onClick={() => pause(!paused)}>
            {paused ? <Play /> : <Pause />}
          </button>
          <button type="button" aria-label="Next artwork" onClick={() => setForm((form+1) % total)}><ChevronRight /></button>
        </div>
      </figcaption>
    </figure>
  );
}
