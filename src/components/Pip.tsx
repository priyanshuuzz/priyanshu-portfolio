import { useId } from "react";

// Each moving part pivots around its joint in this 144 × 148 drawing.
export default function Pip({ mood = "idle", cursor = false }: { mood?: string; cursor?: boolean }) {
  const id = useId().replace(/:/g, "");
  const paint = (name: string) => "url(#" + id + name + ")";
  return (
    <svg
      className={"pip pip-" + mood}
      viewBox="0 0 144 148"
      aria-hidden="true"
      fill="none"
      stroke="#542e20"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <linearGradient id={id + "wing"} x2=".7" y2="1">
          <stop stopColor="#fffdea" />
          <stop offset=".52" stopColor="#def8d2" />
          <stop offset="1" stopColor="#80c8af" />
        </linearGradient>
        <radialGradient id={id + "hair"} cx=".38" cy=".18" r=".85">
          <stop stopColor="#e4803a" />
          <stop offset=".55" stopColor="#ab4625" />
          <stop offset="1" stopColor="#6c2c20" />
        </radialGradient>
        <radialGradient id={id + "skin"} cy=".32" r=".7">
          <stop stopColor="#ffebc5" />
          <stop offset="1" stopColor="#ffc08c" />
        </radialGradient>
        <path id={id + "spark"} d="M0 -9 Q1 -1 7 0 Q1 1 0 9 Q-1 1 -7 0 Q-1 -1 0 -9Z" />
      </defs>
      <g className="pip-float">
        {[false, true].map((flip) => (
          <g key={String(flip)} transform={flip ? "translate(144 0) scale(-1 1)" : undefined}>
            <g className="pip-wing" stroke="#387060" fill={paint("wing")}>
              <path d="M62 97C46 50 3 37 4 59Q5 81 31 88C5 90 17 119 37 111Q52 106 62 97Z" />
              <path
                d="M56 95Q23 82 12 60M30 79L27 65M30 88Q40 88 52 94L26 102"
                fill="none"
                stroke="#75ae88"
                strokeWidth="1.7"
              />
              <circle cx="15" cy="72" r="3" fill="white" stroke="none" />
            </g>
          </g>
        ))}
        <g fill={paint("skin")}>
          <g className="pip-kick">
            <path d="M78 111L85 124L95 118Q101 116 100 125Q91 137 82 135L69 117Z" />
            <path d="M92 119Q99 110 103 118Q105 125 97 129Z" fill="#58833c" />
          </g>
          <path d="M57 111L68 112L64 137Q59 145 55 135Z" />
          <path d="M54 132Q60 136 65 132Q67 144 58 144Q52 144 54 132Z" fill="#6c993d" />
          <path d="M84 85Q92 95 102 94Q111 92 109 100Q99 109 80 96Z" />
          <g className="pip-wand">
            <path d="M61 83Q49 94 39 87L36 94Q48 105 64 95Z" />
            {cursor ? (
              <g className="pip-pointer-wand">
                <path d="M41 102L-6 26" strokeWidth="5" />
                <path d="M41 102L-6 26" stroke="#f9cb54" strokeWidth="2" />
                <path
                  d="M-14 14L-2 20L8 14L7 26L16 34L3 36L-2 47L-9 36L-22 34L-12 26Z"
                  fill="#ffcd38"
                  stroke="#693011"
                  strokeWidth="2.6"
                />
                <path d="M-9 20L-6 26L-12 31" stroke="#fff7af" strokeWidth="3" />
              </g>
            ) : (
              <>
                <path d="M39 104L22 66" strokeWidth="4" />
                <path d="M39 104L22 66" stroke="#f6bb46" strokeWidth="1.5" />
                <path
                  d="M19 53L24 61L33 61L27 69L30 78L20 74L12 79L13 69L6 63L16 62Z"
                  fill="#ffcf41"
                  stroke="#9f571b"
                />
                <path d="M20 60L19 65L14 66" stroke="#fff6c7" />
              </>
            )}
            <circle cx="33" cy="89" r="5.4" />
          </g>
        </g>
        <path
          d="M57 83Q70 78 85 83L82 97Q94 102 99 115Q92 120 84 116Q80 126 69 120Q60 126 54 118Q46 120 42 115Q46 104 58 97Z"
          fill="#4d843a"
        />
        <path
          d="M69 96Q66 111 54 118Q65 123 70 119Q79 125 84 116Z"
          fill="#9bc653"
          stroke="#355626"
          strokeWidth="1.6"
        />
        <path d="M59 97Q70 100 82 97" stroke="#ffcc43" strokeWidth="4" />
        <g className="pip-head">
          <circle cx="91" cy="26" r="21" fill={paint("hair")} />
          <path d="M78 18Q87 7 98 13" stroke="#ffb15a" strokeWidth="3" />
          <path d="M42 83Q25 84 35 64C24 26 64 9 92 26Q116 40 107 69Q119 86 92 85Z" fill={paint("hair")} />
          <path d="M42 63L26 56Q25 72 43 74M99 62L116 54Q115 70 100 74" fill="#ffb985" />
          <path d="M38 60Q40 33 70 34Q102 34 103 61Q106 89 70 89Q34 88 38 60" fill={paint("skin")} />
          <path
            d="M37 66Q27 40 50 28Q69 17 89 28Q113 42 103 67Q93 60 86 43Q86 50 89 53Q76 51 68 40Q61 54 45 56L49 48Q40 54 37 66Z"
            fill={paint("hair")}
          />
          <path d="M43 43Q47 35 55 33M60 31L64 30" stroke="#ffb763" strokeWidth="3.5" />
          <g fill="#f37b64" opacity=".68" stroke="none">
            <ellipse cx="48" cy="73" rx="7" ry="4" />
            <ellipse cx="91" cy="73" rx="7" ry="4" />
          </g>
          <g className="pip-eyes" fill="#391f1a">
            {[55, 83].map((x) => (
              <g key={x}>
                <ellipse cx={x} cy="64" rx="5.4" ry="7.5" stroke="none" />
                <path d={x === 55 ? "M52 61L48 58" : "M86 61L90 58"} />
                <circle cx={x - 1.5} cy="61" r="2.2" fill="white" stroke="none" />
                <circle cx={x + 1} cy="68" r="1.25" fill="#ffbd64" stroke="none" />
              </g>
            ))}
          </g>
          {cursor && <g className="pip-expression" strokeWidth="3" fill="none">
             <path className="happy-eyes" d="M49 65Q55 54 61 65 M77 65Q83 54 89 65"/>
             <path className="sleep-eyes" d="M49 63Q55 70 61 63 M77 63Q83 70 89 63"/>
             <path className="sleep-eyes" d="M118 43h10l-10 10h10M126 22h14l-14 14h14" stroke="#31542c"/>
             <path className="happy-eyes" fill="#f76840" stroke="#88311c" d="M128 23C113 8 105 29 128 43C150 27 140 10 128 23Z"/>
          </g>}
          <path
            className="pip-mouth"
            d="M64 74Q69 76 74 74C73 82 65 82 64 74Z"
            fill="#ad4231"
            strokeWidth="1.9"
          />
          <path
            d="M87 34Q74 28 77 14Q89 17 90 30Q99 15 116 23Q110 36 94 36Z"
            fill="#81af41"
            stroke="#385928"
          />
          <g transform="translate(97 39)" stroke="#9f341c" strokeWidth="1.7" fill="#f5613c">
            {[0, 72, 144, 216, 288].map((turn) => (
              <ellipse key={turn} cy="-7.7" rx="6.3" ry="7" transform={"rotate(" + turn + ")"} />
            ))}
            <circle r="5.7" fill="#ffda59" />
          </g>
        </g>
      </g>
      <g className="pip-stars" fill="#ffcf3c" stroke="#a15c19" strokeWidth="1">
        <use href={"#" + id + "spark"} x="18" y="32" />
        <use href={"#" + id + "spark"} x="124" y="111" />
        <use href={"#" + id + "spark"} transform="translate(31 119) scale(.65)" />
      </g>
    </svg>
  );
}
