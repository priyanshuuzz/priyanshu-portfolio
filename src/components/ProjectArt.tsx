import { useId } from "react";

// Letter outlines keep the tiles identical across browsers and installed fonts.
const letters = {
  W: "M-30-24 -18 24 -13 24 0-8 13 24 18 24 30-24",
  O: "M0-25A22 25 0 1 0 .01-25Z",
  R: "M-17 25V-25H3C29-25 29 4 3 4H-17M5 4 21 25",
  D: "M-17 25V-25H-3C32-25 32 25-3 25Z",
  A: "M-21 24-2-24H2L21 24M-14 10H14",
  Y: "M-20-24 0 3 20-24M0 3V25",
};

function WordBlitz({ id }: { id: string }) {
  return (
    <>
      <defs>
        <radialGradient id={id} cy=".2" r=".85">
          <stop stopColor="#ffdf96" /><stop offset=".53" stopColor="#ffb162" /><stop offset="1" stopColor="#ed6936" />
        </radialGradient>
        <linearGradient id={id + "ivory"} x2=".25" y2="1">
          <stop stopColor="#fff" /><stop offset="1" stopColor="#ffefd3" />
        </linearGradient>
        <linearGradient id={id + "gold"} x2=".2" y2="1">
          <stop stopColor="#fff296" /><stop offset="1" stopColor="#ffbf3c" />
        </linearGradient>
        <pattern id={id + "board"} width="116" height="116" x="-58" y="-58" patternUnits="userSpaceOnUse">
          <rect x="4" y="4" width="108" height="108" rx="21" fill="#ae4426" opacity=".16" />
        </pattern>
        <filter id={id + "shade"} x="-30%" y="-30%" width="160%" height="180%">
          <feGaussianBlur stdDeviation="13" />
        </filter>
        <path id={id + "star"} d="M0-22 Q2-3 18 0 Q2 3 0 22 Q-2 3-18 0 Q-2-3 0-22" />
      </defs>
      <rect width="800" height="450" fill={`url(#${id})`} />
      <g transform="translate(201 186) matrix(1 -.2 .32 .87 0 0)">
        <rect x="-420" y="-320" width="1180" height="870" fill={`url(#${id}board)`} />
        <path d="M-62-14H388V299H282V79H-62Z" opacity=".64" filter={`url(#${id}shade)`} fill="#832618" />
        {(["W", "O", "R", "D", "A", "Y"] as const).map((letter, i) => {
          const gold = i === 3;
          return (
            <g key={letter} transform={`translate(${116 * Math.min(3, i)} ${116 * Math.max(0, i - 3)})`}>
              <rect x="-55" y="-52" width="106" height="120" rx="21" fill={gold ? "#b55b0a" : "#df9966"} />
              <rect x="-53" y="-53" width="106" height="106" rx="21" fill={`url(#${id}${gold ? "gold" : "ivory"})`} />
              <rect x="-51" y="-51" width="102" height="102" rx="19" fill="none" stroke="white" strokeOpacity=".55" strokeWidth="3" />
              <path d={letters[letter]} fill="none" stroke={gold ? "#a4481b" : "#692e23"} strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          );
        })}
      </g>
      <g fill="#fff9bb">
        <use href={`#${id}star`} x="157" y="85" />
        <use href={`#${id}star`} x="643" y="128" />
        <use href={`#${id}star`} x="439" y="284" />
        <use href={`#${id}star`} transform="translate(415 303) scale(.55)" />
      </g>
      <path d="M83 156l28 20m-29 20 17 2m-3-73 21 27m517-96 25-21m-18 42 32-11" stroke="#ffe66a" strokeWidth="9" strokeLinecap="round" />
      <path d="M93 350q108-96 275-91M183 340q75-49 179-63" fill="none" stroke="#fff2ce" opacity=".74" strokeWidth="5" strokeLinecap="round" />
    </>
  );
}

const network = [[89, 126], [182, 189], [289, 106], [277, 308], [448, 198], [486, 356], [596, 127], [690, 250], [741, 340]];

function Netra({ id }: { id: string }) {
  return (
    <>
      <defs>
        <radialGradient id={id} cx=".56" cy=".44" r=".61">
          <stop stopColor="#f5aa87" /><stop offset=".6" stopColor="#fff0de" /><stop offset="1" stopColor="#ffe1ca" />
        </radialGradient>
        <radialGradient id={id + "light"}>
          <stop stopColor="#ee3319" /><stop offset=".24" stopColor="#ee3319" stopOpacity=".48" /><stop offset="1" stopColor="#e93719" stopOpacity="0" />
        </radialGradient>
        <pattern id={id + "grid"} width="84" height="84" patternUnits="userSpaceOnUse" x="-14" y="-12">
          <path d="M0 0V84H84" fill="none" stroke="#bb461e" strokeOpacity=".14" />
          <path d="M37 42h10m-5-5v10" stroke="#b03518" strokeOpacity=".44" />
        </pattern>
        <g id={id + "contours"} fill="none" stroke="#bf4926">
          {Array.from({ length: 25 }, (_, i) => (
            <path key={i} transform={`scale(${0.08 + i * .067}) rotate(${i * .53})`} strokeWidth={i % 5 ? ".75" : "1.55"}
              d="M-150 5C-130-73-60-27-44-90S50-181 120-151S248-31 177 8S94 25 89 92S37 144-17 129S-191 152-150 5Z" />
          ))}
        </g>
      </defs>
      <rect width="800" height="450" fill={`url(#${id})`} />
      <g opacity=".53">
        <use href={`#${id}contours`} transform="translate(75 86) rotate(38)" />
        <use href={`#${id}contours`} transform="translate(327 445) rotate(-18) scale(.95 .58)" />
        <use href={`#${id}contours`} transform="translate(555 44) scale(.76 .66)" />
        <use href={`#${id}contours`} transform="translate(807 322) rotate(114) scale(.72 .86)" />
      </g>
      <rect width="800" height="450" fill={`url(#${id}grid)`} />
      <g fill="none" stroke="#b13b1c" strokeWidth="1.5">
        <path opacity=".55" d="M-5 165 89 126 182 189 277 308 486 356 690 250 741 340 815 362M-10 410 182 189 289 106 448 198 486 356 596 127 740-10M289 106 277 308 146 463M596 127 690 250 823 210M89 126 145-10M486 356 543 460" />
        <path opacity=".65" strokeDasharray="5 5" d="M89 126 289 106 596 127 830 92M448 198 182 189M741 340 486 356M277 308 16 293" />
        <path d="M182 189 277 308 448 198 596 127M448 198 690 250" stroke="#8f2716" strokeWidth="3" />
      </g>
      {network.map(([x, y]) => (
        <g transform={`translate(${x} ${y})`} key={x}>
          <circle r="32" fill={`url(#${id}light)`} opacity=".54" />
          <circle r="8" stroke="#962918" fill="#fffcf0" />
          <circle r="4" fill="#bc3018" />
        </g>
      ))}
      <g transform="translate(448 198)" fill="none" stroke="#ae2714">
        <circle r="120" opacity=".48" strokeDasharray="1 6" strokeWidth="7" />
        <circle r="105" opacity=".68" />
        <circle r="78" strokeWidth="4" strokeDasharray="10 112.5" />
        <circle r="78" opacity=".36" />
        <circle r="55" stroke="none" fill={`url(#${id}light)`} />
        <circle r="44" opacity=".86" />
        <circle r="25" strokeWidth="2.5" />
        <circle r="13" fill="#b02815" stroke="#fffaf1" strokeWidth="3" />
      </g>
    </>
  );
}

function Landscape({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor="#e4a380" /><stop offset=".42" stopColor="#fe887c" /><stop offset=".73" stopColor="#ffca8d" /><stop offset="1" stopColor="#ea6468" />
        </linearGradient>
        <linearGradient id={id + "water"} x2="0" y2="1">
          <stop stopColor="#ffc889" /><stop offset=".55" stopColor="#dd7587" /><stop offset="1" stopColor="#e49075" />
        </linearGradient>
        <path id={id + "fir"} d="M0 0-11 0-4-11-10-10-4-20-8-19-3-28-6-26 0-43 6-26 3-28 8-19 4-20 10-10 4-11 11 0Z" />
      </defs>
      <rect width="800" height="450" fill={`url(#${id})`} />
      <circle cx="519" cy="160" r="85" fill="#ffda87" opacity=".17" />
      <circle cx="519" cy="160" r="68" fill="#fff2bf" />
      <path d="M12 127 211 109 187 117 322 111 262 120ZM430 111 549 107 521 111 659 113 561 117ZM587 79 706 72 674 79 800 76V80Z" fill="#ffe9c9" opacity=".52" />
      <path d="M0 223 104 134 212 203 330 165 450 235 487 205 539 218 648 132 743 184 800 130V320H0Z" fill="#dc7d61" />
      <path d="M0 236 103 195 155 211 250 149 278 157 348 82 385 131 412 136 476 205 524 237 605 194 629 202 745 141 800 189V320H0Z" fill="#bc5f46" />
      <path d="M348 82 385 131 412 136 476 205 524 237 605 194 566 235 456 284 392 218 367 180 394 199 346 135 323 177Z" fill="#fb9a85" />
      <path d="M274 174 348 82 385 131 412 136 448 176 390 147 403 162 361 135 351 129 329 155 339 118 311 144 315 134Z" fill="#ffe9bc" />
      <path d="M191 205 250 149 278 157 251 164 253 185 239 165ZM648 132 691 154 681 155 655 146 637 156Z" fill="#ffbf9a" />
      <path d="M0 147 67 177 104 216 183 232 240 258 369 283 438 285 546 263 586 219 634 204 708 159 800 141V312H0Z" fill="#944e40" />
      <path d="M0 205 144 248 213 277 369 303 560 284 800 181V327H0Z" fill="#78423a" />
      <path d="M0 303H800V450H0Z" fill={`url(#${id}water)`} />
      <path d="M0 309 219 316 291 336 384 311 469 304 614 320 800 310V303H0Z" fill="#bc6554" opacity=".64" />
      <path d="M399 317H537M480 325H570M401 335H525M445 345H493M190 348H369M277 374H415M467 374H584M532 362H643M286 393H304M487 398H585" stroke="#ffd19d" strokeWidth="3" />
      <g fill="#56342e">
        <path d="M0 282 179 315 311 334 155 346 0 352ZM800 259 563 306 490 311 800 323Z" />
        {Array.from({ length: 27 }, (_, i) => (
          <use key={i} href={`#${id}fir`} transform={`translate(${800 - i * 10} ${270 + i * 1.58}) scale(${(1 - i / 30) * (1.7 + Math.sin(i * 6.9))})`} />
        ))}
      </g>
      <g fill="#432f26">
        <path d="M0 299 144 369 216 384 342 425 421 450H0ZM800 324 641 375 561 423 467 450H800Z" />
        {Array.from({ length: 22 }, (_, i) => (
          <use key={i} href={`#${id}fir`} transform={`translate(${i * 16} ${316 + 6 * i}) scale(${(1 - i / 25) * (2.5 + 1.5 * Math.sin(i * 4.7))})`} />
        ))}
      </g>
      <path d="M83 114V69H139M661 69H717V114M717 336V381H661M139 381H83V336" fill="none" stroke="white" strokeWidth="5" strokeLinecap="round" />
      <path d="M385 225H415M400 210V240" stroke="white" strokeWidth="2" />
    </>
  );
}

// Towers and trees are grouped by block, back to front in the isometric projection.
const towers = [
  [16, 25, .85, .7], [228, 25, .92, 1], [301, 18, .7, .6], [537, 15, 1, .8], [603, 24, .65, 1],
  [66, 93, .9, .75], [142, 93, .87, 1.2], [102, 121, .74, .6],
  [351, 93, .8, 1.1], [448, 90, .9, 1.18], [663, 106, .86, .63], [732, 92, .9, .94],
  [7, 193, .92, 1.1], [215, 179, .94, 1.1], [296, 183, .94, 1.52], [246, 214, .7, .67],
  [785, 183, .92, 1.12], [656, 250, .72, .9], [729, 252, 1, 1.36], [694, 290, .85, .65],
  [65, 434, .8, .94], [143, 442, .88, .66], [365, 440, .9, .69], [441, 455, .84, 1.08],
  [651, 435, .86, .69], [721, 437, .78, 1.22],
];
const trees = [
  [53, 117], [150, 130], [639, 115], [685, 140], [758, 106],
  [75, 244], [139, 264], [119, 293], [164, 293], [169, 271], [65, 292], [29, 271],
  [182, 197], [282, 218], [327, 191], [489, 259],
  [531, 154], [564, 168], [610, 174], [624, 190], [569, 208], [506, 195], [631, 283],
  [790, 270], [756, 291], [187, 427], [309, 433], [597, 435], [631, 458], [779, 449],
];

function CivicConnect({ id }: { id: string }) {
  return (
    <>
      <defs>
        <pattern id={id} width="170" height="170" x="-85" y="-85" patternUnits="userSpaceOnUse">
          <rect width="170" height="170" fill="#fffaf1" />
          <rect x="13" y="13" width="144" height="144" rx="10" fill="#d5e4cf" />
          <path d="M0 0V170H170" fill="none" stroke="#91a38d" strokeDasharray="8 4" strokeWidth="3" />
        </pattern>
        <linearGradient id={id + "pin"} x1=".22" x2=".82" y2="1">
          <stop stopColor="#ff9666" /><stop offset=".4" stopColor="#ff5344" /><stop offset="1" stopColor="#d62747" />
        </linearGradient>
        <g id={id + "tree"}>
          <ellipse rx="15" ry="7" cx="7" cy="-2" fill="#396751" opacity=".23" />
          <path d="M0-18V0" stroke="#435d40" strokeWidth="4" />
          <ellipse cy="-20" rx="10" ry="14" fill="#529264" />
          <ellipse cx="-3" cy="-23" rx="7" ry="11" fill="#93c476" />
        </g>
        <g id={id + "tower"}>
          <path d="M-41 0 23-38 96-5 38 26 0 24Z" fill="#396751" opacity=".24" />
          <path d="M-41-71 0-47V24L-41 0Z" fill="#abc6ab" />
          <path d="M0-47 41-71V0L0 24Z" fill="#76a687" />
          <path d="M-41-71 0-95 41-71 0-47Z" fill="#fff" />
          <path d="M-25-71 0-86 25-71 0-56Z" fill="#e0ecde" />
          <path d="M-34-54-7-38M-34-37-7-21M-34-20-7-4" stroke="#689773" strokeWidth="7" strokeDasharray="7 5" />
          <path d="M34-54 7-38M34-37 7-21M34-20 7-4" stroke="#477c60" strokeWidth="7" strokeDasharray="7 5" />
        </g>
      </defs>
      <g transform="matrix(.86 .5 -.86 .5 400 272)">
        <rect x="-580" y="-580" width="1160" height="1160" fill={`url(#${id})`} />
        <rect x="-72" y="-242" width="144" height="144" rx="10" fill="#b3d89a" />
        <rect x="-242" y="98" width="144" height="144" rx="10" fill="#b3d89a" />
      </g>
      <path d="M-6 328C170 328 265 377 464 368S711 335 807 360" stroke="#77c6ad" strokeWidth="53" fill="none" />
      <path d="M96 364l98-57M313 307l170 99M591 416l171-99" stroke="#fffaf1" strokeWidth="24" />
      <path d="M96 364l98-57M313 307l170 99M591 416l171-99" stroke="#a6ac95" strokeDasharray="8 5" strokeWidth="1.5" />
      {towers.map(([x, y, w, h]) => (
        <use key={x} href={`#${id}tower`} transform={`translate(${x} ${y}) scale(${w} ${h})`} />
      ))}
      {trees.map(([x, y]) => (
        <use key={x + "-" + y} href={`#${id}tree`} x={x} y={y} />
      ))}
      <g transform="translate(400 272)">
        <ellipse rx="74" ry="40" fill="#ff725a" fillOpacity=".26" stroke="#ff725a" strokeWidth="3" />
        <ellipse rx="47" ry="25" fill="#ff725a" fillOpacity=".46" stroke="#ff725a" strokeWidth="3" />
        <ellipse cy="1" rx="20" ry="9" fill="#b3284c" />
        <path d="M0 0C-22-27-79-95-79-136A79 79 0 1 1 79-136C79-95 22-27 0 0Z" fill={`url(#${id}pin)`} />
        <circle cy="-136" r="35" fill="#fff5e6" stroke="#d2393c" strokeWidth="5" />
      </g>
    </>
  );
}

const illustrations = { wordblitz: WordBlitz, "netra-platform": Netra, "image-captioning": Landscape, civicconnect: CivicConnect };

export default function ProjectArt({ slug }: { slug: string }) {
  // Each instance needs local paint servers, including repeated covers in a dialog.
  const id = "cover-" + useId().replace(/:/g, "");
  const Illustration = illustrations[slug as keyof typeof illustrations];
  if (!Illustration) return null;
  return (
    <svg width="100%" height="100%" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <Illustration id={id} />
    </svg>
  );
}

