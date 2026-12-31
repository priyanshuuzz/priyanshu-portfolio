import { useState } from "react";

const records = [
  ["Decision", "Keep search scoped to the open project."],
  ["Interface", "Use one React view for desktop and web."],
  ["Storage", "Archive an old decision to keep its history."],
];

export function MemoryDemo() {
  const [search, setSearch] = useState("");
  const matches = records.filter((record) =>
    record.join(" ").toLowerCase().includes(search.trim().toLowerCase()),
  );
  return (
    <div className="trial">
      <h3>Search a sample project</h3>
      <label>
        Find a note
        <input
          type="search"
          value={search}
          placeholder="Try “desktop”"
          onChange={(event) => setSearch(event.target.value)}
        />
      </label>
      <div aria-live="polite">
        {matches.map(([tag, note]) => (
          <p key={tag}>
            <b>{tag}</b> {note}
          </p>
        ))}
        {!matches.length && <p>No sample notes match. Try “project” or clear the search.</p>}
      </div>
    </div>
  );
}

// Same weights as AgriShield's computeRisk, with rain deficit entered as a percentage.
function riskScore(deficit: number, temp: number, delay: number) {
  const heat = Math.max(0, (temp - 25) / 15) * 100;
  return Math.min(100, Math.max(0, Math.round(deficit * 0.4 + heat * 0.3 + (delay / 30) * 100 * 0.3)));
}

export function WeatherDemo() {
  const [rain, setRain] = useState(25);
  const [temp, setTemp] = useState(30);
  const [days, setDays] = useState(10);
  const score = riskScore(rain, temp, days);
  return (
    <div className="trial">
      <h3>Try the risk calculation</h3>
      <label>
        Rainfall deficit <b>{rain}%</b>
        <input type="range" min="0" max="100" value={rain} onChange={(e) => setRain(+e.target.value)} />
      </label>
      <label>
        Temperature <b>{temp} °C</b>
        <input type="range" min="18" max="42" value={temp} onChange={(e) => setTemp(+e.target.value)} />
      </label>
      <label>
        Monsoon delay <b>{days} days</b>
        <input type="range" min="0" max="30" value={days} onChange={(e) => setDays(+e.target.value)} />
      </label>
      <output>
        Simulated risk <b>{score} / 100</b>
      </output>
      <p>Illustrative conditions. No live weather data.</p>
    </div>
  );
}
