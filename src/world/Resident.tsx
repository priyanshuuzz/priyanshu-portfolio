import { useId, useRef, useEffect, useState } from "react";
import { paths, route, distance, type Avatar, type Look } from "./paths";
import Pip from "../components/Pip";
const shades = ["#d95436", "#448552", "#9172be", "#f19e35", "#288b97", "#d94687"];
const skins = ["#ffc993", "#d98c56", "#995332", "#ffe1c0"];
const hairs = ["#512c20", "#241920", "#c55925", "#e9ad53"];
export function Doll({ look: l, pose = "idle" }: { look: Look; pose?: string }) {
  const id = useId().replace(/:/g, ""),
    skin = skins[l.skin],
    hair = hairs[l.hair],
    color = shades[l.outfit],
    shoe = ["#743c27", "#fff4ce", "#26343d", "#db5034"][l.shoes];
  return (
    <svg viewBox="0 0 86 106" className={"pw-doll " + pose} aria-hidden>
      <defs>
        <radialGradient id={id} cx=".34" cy=".2" r=".78">
          <stop stopColor="#fff" stopOpacity=".27" />
          <stop offset=".55" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#5f301c" stopOpacity=".23" />
        </radialGradient>
      </defs>
      <g stroke="#572e24" strokeWidth="2.1" strokeLinejoin="round">
        {l.hair === 1 && <rect x="13" y="21" width="60" height="57" rx="19" fill={hair} />}
        {[0, 1].map((i) => (
          <g key={i} className={"leg l" + i}>
            <rect x={26 + 19 * i} y="78" width="15" height="19" rx="7" fill="#495563" />
            <rect x={22 + 21 * i} y="90" width="20" height="12" rx="6" fill={shoe} />
            <path stroke="#f8deae" d={`M${26 + i * 21} 98h12`} />
          </g>
        ))}
        <g className="torso">
          {[0, 1].map((i) => (
            <g key={i} className={"arm l" + i}>
              <circle cx={18 + 50 * i} cy="80" r="7" fill={skin} />
              <path
                d={i ? "M57 62Q71 61 74 76L62 79 54 71Z" : "M29 62Q15 61 12 76L24 79 32 71Z"}
                fill={color}
              />
            </g>
          ))}
          <rect x="23" y="56" width="40" height="32" rx="12" fill={color} />
          <rect x="23" y="56" width="40" height="32" rx="12" fill={`url(#${id})`} />
          <path d="M29 63L43 75 57 63" fill="#fff7c8" />
          <circle cx="43" cy="80" r="3" fill="#ffd650" />
          <g className="doll-head">
            {l.kind === 1 && <path fill={hair} d="M15 35L13 5 38 18H48L73 5 71 35Z" />}
            {l.kind === 2 && <path fill={skin} d="M20 43L1 33Q6 57 20 55 M66 43L85 33Q80 57 66 55" />}
            <rect x="11" y="10" width="64" height="55" rx="27" fill={hair} />
            {l.hair === 2 && (
              <g fill={hair}>
                <circle cx="16" cy="22" r="13" />
                <circle cx="70" cy="22" r="13" />
              </g>
            )}
            <rect x="14" y="20" width="58" height="46" rx="22" fill={skin} />
            <rect x="14" y="20" width="58" height="46" rx="22" fill={`url(#${id})`} />
            <path
              fill={hair}
              d={
                l.hair === 3
                  ? "M12 39 Q7 10 43 9Q78 8 74 39L63 28 55 36 45 28 30 36 26 28Z"
                  : "M12 40Q7 8 41 9Q75 7 74 39Q64 37 57 21Q46 35 29 34L34 27Q23 37 12 40"
              }
            />
            {[29, 57].map((x) => (
              <g key={x} stroke="none">
                <ellipse cx={x} cy="46" rx="4" ry="6" fill="#30201c" />
                <circle cx={x - 1} cy="44" r="1.5" fill="white" />
                <ellipse cx={x} cy="54" rx="6" ry="3" fill="#f66a62" opacity=".52" />
              </g>
            ))}
            <path d="M38 54Q43 61 48 54" fill="none" strokeLinecap="round" />
            {l.hat === 1 ? (
              <path d="M43 14Q22 17 25 2Q39 0 43 14Q48 0 60 4Q61 18 43 14" fill="#80bc48" />
            ) : l.hat === 2 ? (
              <g fill={color}>
                <path d="M12 27Q15 3 43 3Q70 3 74 27Z" />
                <rect x="10" y="20" width="66" height="11" rx="5" />
              </g>
            ) : l.hat === 3 ? (
              <path d="M24 19L20 3 34 11 43 1 52 11 66 3 62 19Z" fill="#ffd752" />
            ) : null}
          </g>
        </g>
      </g>
    </svg>
  );
}
export function Resident({
  p,
  mine,
  tap,
  now,
  quiet,
  guide,
}: {
  p: Avatar;
  mine: boolean;
  tap: () => void;
  now: number;
  quiet: boolean;
  guide: () => void;
}) {
  const el = useRef<HTMLDivElement>(null),
    prev = useRef(p.node);
  const [walking, walk] = useState(false);
  const [x, y] = paths[p.zone].nodes[p.node];
  useEffect(() => {
    const item = el.current!,
      start = prev.current;
    prev.current = p.node;
    if (start === p.node || quiet || !item.animate) {
      walk(false);
      return;
    }
    const steps = route(p.zone, start, p.node).map((i) => paths[p.zone].nodes[i]);
    let total = 0;
    const frames = steps.map(([a, b], i) => {
      if (i) total += distance([a, b], steps[i - 1]);
      return { left: a + "%", top: b + "%", offset: total };
    });
    walk(true);
    const motion = item.animate(
      frames.map((f) => ({ ...f, offset: f.offset / total })),
      { duration: Math.min(total * 48, 4000), easing: "ease-in-out" },
    );
    motion.onfinish = () => walk(false);
    return () => motion.cancel();
  }, [p.zone, p.node, quiet]);
  const pose = p.pose === "sit" || now < p.until ? p.pose : "idle";
  return (
    <div
      ref={el}
      className={"resident" + (walking ? " walking" : "") + (mine ? " is-me" : "")}
      style={{ left: x + "%", top: y + "%", zIndex: Math.round(y) }}
    >
      {p.said && now < p.until && (
        <div className="speech" role="status">
          {p.said}
        </div>
      )}
      {["heart", "laugh", "wave"].includes(pose) && (
        <span className="gesture">{pose === "heart" ? "❤️" : pose === "wave" ? "👋" : "😄"}</span>
      )}
      <button className="doll-hit" aria-label={"Meet " + p.name} onClick={tap}>
        <Doll look={p.look} pose={walking ? "walk" : pose} />
        <span className="resident-tag">
          <i />
          {p.name}
        </span>
      </button>
      {p.look.pet > 0 && <span className="pet">{["", "🐥", "🐈", "🦊"][p.look.pet]}</span>}
      {mine && (
        <button className="mini-pip" aria-label="Talk to Pip" onClick={guide}>
          <Pip />
        </button>
      )}
    </div>
  );
}
