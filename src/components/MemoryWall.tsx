import { useRef, useState } from "react";
import { motion } from "motion/react";
import { RotateCcw } from "lucide-react";
import { milestones } from "@/portfolio";

// Small screen-printed souvenirs of the four activities in the journal.
function Print({ index }: { index: number }) {
  const colors = ["#ffcb84", "#ed906a", "#b3d8b0", "#f8d291"];
  return (
    <svg
      viewBox="0 0 200 138"
      aria-hidden="true"
      fill="none"
      stroke="#342d23"
      strokeWidth="3"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d="M0 0H200V138H0Z" stroke="none" fill={colors[index]} />
      <circle cx="149" cy="37" r="27" fill="#fff1ba" stroke="none" />
      {index === 0 ? (
        <>
          <path d="M0 7Q100 67 200 6" />
          {Array.from({ length: 8 }, (_, i) => (
            <path
              key={i}
              transform={"translate(" + (7 + i * 24) + " " + (13 + 23 * Math.sin(i * 0.44)) + ")"}
              d="M0 0L18 2L7 20Z"
              fill={i % 2 ? "#ed5832" : "#35694a"}
              strokeWidth="1.5"
            />
          ))}
          <path d="M42 116V67H154V116M36 67L96 46L162 67Z" fill="#f56b34" />
          <path d="M59 114V76H137V114Z" fill="#39583b" />
          <path d="M90 110L104 79L109 110M6 80L21 95M178 96L193 78" stroke="#ffd066" strokeWidth="6" />
          {[12, 36, 61, 88, 119, 147, 172, 195].map((x, i) => (
            <g key={x} transform={"translate(" + x + " " + (i % 2 ? 106 : 116) + ")"} fill="#2e402b">
              <circle r="9" />
              <path d="M-13 28Q0 -13 13 28L15 40H-13Z" />
            </g>
          ))}
        </>
      ) : index === 1 ? (
        <>
          <path d="M0 109L200 84V139H0" fill="#f8c36e" />
          <path d="M40 43L135 31L145 99L51 109Z" fill="#ffefcc" />
          <path d="M48 49L128 39L136 92L57 100Z" fill="#264431" />
          <path d="M79 60L66 73L81 80M105 56L119 65L107 76M97 53L89 83" stroke="#dfff91" strokeWidth="4" />
          <path d="M51 109L145 99L172 111L79 123Z" fill="#fffbdf" />
          <path d="M12 75H36L32 106H17Z" fill="#ffefcf" />
          <path d="M24 66Q12 58 24 49M156 26L168 11M166 39L187 34" stroke="#ffeecd" />
        </>
      ) : index === 2 ? (
        <>
          <path d="M0 131L200 94V138H0" fill="#80ad70" />
          <path d="M25 67Q2 21 56 27T94 60M137 85Q184 116 193 56" stroke="#ce4c28" strokeWidth="5" />
          <g transform="rotate(-9 100 69)">
            <rect x="43" y="44" width="110" height="72" rx="6" fill="#257458" />
            <rect x="37" y="61" width="31" height="32" fill="#ddd6ad" />
            <rect x="87" y="66" width="41" height="26" fill="#353829" />
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <path key={i} d={"M" + (60 + i * 13) + " 50v6m0 46v7"} stroke="#ffde8a" strokeWidth="5" />
            ))}
          </g>
          <circle cx="159" cy="38" r="13" fill="#ff7638" />
          <path d="M160 15V5M180 28L188 20M175 49L186 55" stroke="#fff5ac" strokeWidth="5" />
        </>
      ) : (
        <>
          <path d="M0 109L200 88V138H0Z" fill="#74a366" />
          <g transform="rotate(-9 92 69)">
            <rect x="37" y="24" width="128" height="94" fill="#fffae7" />
            <path d="M49 34H153V85H49Z" fill="#badaba" />
            <circle cx="125" cy="47" r="10" fill="#f9c045" stroke="none" />
            <path d="M49 77L83 44L110 71L127 57L153 79V85H49Z" fill="#598249" />
            <path d="M53 97H142M53 106H110" strokeWidth="4" stroke="#a47156" />
          </g>
          <path d="M153 107L179 60L191 67L163 114L151 118Z" fill="#f98038" />
        </>
      )}
    </svg>
  );
}

export default function MemoryWall() {
  const board = useRef<HTMLDivElement>(null);
  const [front, setFront] = useState(0);
  const [turned, setTurned] = useState<number | null>(null);
  const [reset, setReset] = useState(0);
  return (
    <section className="memory-wall" aria-label="College memories">
      <div className="wall-head">
        <h3>College keepsakes</h3>
        <button
          onClick={() => {
            setReset(reset + 1);
            setTurned(null);
            setFront(0);
          }}
        >
          <RotateCcw /> Reset
        </button>
      </div>
      <p>Drag the prints or tap to flip.</p>
      <div ref={board} className="prints" key={reset}>
        {milestones.map(([name, detail], i) => (
          <motion.button
            key={name}
            drag
            dragMomentum={false}
            dragConstraints={board}
            dragElastic={0.12}
            onDragStart={() => setFront(i)}
            onFocus={() => setFront(i)}
            onTap={() => {
              setFront(i);
              setTurned(turned === i ? null : i);
            }}
            onKeyDown={(e) => {
              if (e.key === " " && !e.repeat) {
                e.preventDefault();
                setTurned(turned === i ? null : i);
              }
            }}
            style={{ zIndex: front === i ? 4 : 1 }}
            aria-pressed={turned === i}
            aria-label={name + " memory" + (turned === i ? ": " + detail : "")}
            className="polaroid"
          >
            <span className="print-face">
              <Print index={i} />
              <span>{name}</span>
            </span>
            <span className="print-back">{detail}</span>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
