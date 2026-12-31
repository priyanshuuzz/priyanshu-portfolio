import { useEffect, useState, useRef } from "react";
import { profile } from "@/portfolio";
import { RotateCcw, Undo2 } from "lucide-react";

const puzzles = [
  ["ORBIT", "ECHO", "HARBOR", "TABLE", "ORANGE", "EARTH", "EAGLE"],
  ["GRASS", "TEA", "NEST", "ORBIT", "SUN", "APPLE", "ECHO"],
  ["CODE", "DEW", "EAST", "TIDE", "WIND", "ELM", "MUD"],
];
export default function WordBlitz() {
  const panel = useRef<HTMLDivElement>(null);
  const [round, setRound] = useState(0);
  const [chain, setChain] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [start, ...keys] = puzzles[round];
  const current = chain.at(-1) ?? start;
  const letter = current.slice(-1);
  const win = chain.length === keys.length;
  const stuck = !win && !keys.some((key) => key.startsWith(letter) && !chain.includes(key));

  useEffect(() => {
    const shortcut = (e: KeyboardEvent) => {
      if (!panel.current) return;
      const { top, bottom } = panel.current.getBoundingClientRect();
      if (bottom <= 0 || top >= innerHeight) return;
      if (e.ctrlKey || e.altKey || e.metaKey || e.repeat) return;
      if (/^[1-6]$/.test(e.key)) panel.current.querySelector<HTMLButtonElement>("#key-" + e.key)?.click();
    };
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);

  function change(next: string[]) {
    setChain(next);
    setError("");
  }
  return (
    <div className="word-game" ref={panel}>
      <h3>
        WordBlitz <small>Solo demo</small>
      </h3>
      <p>Use each word once. The last letter starts the next word.</p>
      <div className="lcd" role="status">
        <span>
          ROUND 0{round + 1} · {chain.length}/6
        </span>
        <div>{[start, ...chain].join(" → ")}</div>
        <strong>
          {win
            ? "Chain complete!"
            : stuck
              ? "Dead end. Undo and try again."
              : error || "Find a word starting with " + letter}
        </strong>
      </div>
      <div className="word-keys">
        {keys.map((word, i) => (
          <button
            id={"key-" + (i + 1)}
            key={word}
            disabled={chain.includes(word)}
            onClick={() =>
              word.startsWith(letter)
                ? change([...chain, word])
                : setError(word + " starts with " + word[0] + ". Try " + letter + ".")
            }
          >
            <kbd>{i + 1}</kbd> {word}
          </button>
        ))}
      </div>
      <div className="game-controls">
        <button onClick={() => change(chain.slice(0, -1))} disabled={!chain.length}>
          <Undo2 />
          Undo
        </button>
        <button onClick={() => change([])}>
          <RotateCcw />
          Reset
        </button>
        <button
          className="action primary"
          onClick={() => {
            change([]);
            setRound((round + 1) % puzzles.length);
          }}
        >
          New chain
        </button>
      </div>
      <p>
        Tap a word or press 1–6. <a href={profile.github + "/wordblitz"}>Source code ↗</a>
      </p>
    </div>
  );
}
