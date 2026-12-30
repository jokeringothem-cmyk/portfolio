"use client";
import { useEffect, useState } from "react";
import { Play, Pause } from "lucide-react";
export function FlightReplay({ en }: { en: boolean }) {
  const [rows, setRows] = useState<number[][]>([]),
    [i, set] = useState(0),
    [run, toggle] = useState(true);
  useEffect(() => {
    fetch("/lab/flight.json")
      .then((r) => r.json())
      .then(setRows);
  }, []);
  useEffect(() => {
    if (!rows.length || !run) return;
    const t = setInterval(() => set((n) => (n + 1) % rows.length), 40);
    return () => clearInterval(t);
  }, [rows, run]);
  const row = rows[i];
  if (!row) return <span>…</span>;
  const pos = (r: number[], k: number) => [
    240 + r[k] * 244,
    170 - r[k + 1] * 244,
  ];
  return (
    <div className="flight">
      <svg viewBox="0 0 480 340" role="img" aria-label="XY · m">
        <defs>
          <pattern
            id="grid"
            width="30.5"
            height="30.5"
            patternUnits="userSpaceOnUse"
            x="240"
            y="170"
          >
            <path
              d="M30.5 0H0V30.5"
              stroke="#abd6cb"
              strokeOpacity=".22"
              fill="none"
            />
          </pattern>
        </defs>
        <rect width="480" height="340" fill="url(#grid)" />
        <text x="15" y="26" fill="#ecf7f2" fontSize="12">
          T + {row[0].toFixed(2)} s · {row[0] < 2 ? "DOCKED" : "FREE FLIGHT"}
        </text>
        {[1, 4].map((k, j) => {
          const c = j ? "#71edd8" : "#ff894f",
            [x, y] = pos(row, k);
          return (
            <g key={k} stroke={c} fill="none">
              <polyline
                points={rows.map((r) => pos(r, k).join(",")).join(" ")}
                strokeDasharray="3 4"
                opacity=".6"
              />
              <polyline
                points={rows
                  .slice(0, i + 1)
                  .map((r) => pos(r, k).join(","))
                  .join(" ")}
                strokeWidth="2"
              />
              <g transform={`translate(${x},${y})`} strokeWidth="2">
                <path d="M-11 -11L11 11M-11 11L11 -11" />
                {[
                  [-11, -11],
                  [-11, 11],
                  [11, 11],
                  [11, -11],
                ].map(([a, b]) => (
                  <circle key={a + "," + b} cx={a} cy={b} r="8" />
                ))}
                <circle r="5" fill={c} />
              </g>
              <text
                x={j ? 466 : 14}
                y="324"
                textAnchor={j ? "end" : "start"}
                fill={c}
                stroke="none"
                fontSize="11"
              >
                {j ? "B" : "A"} · {row[k].toFixed(3)}, {row[k + 1].toFixed(3)} m
              </text>
            </g>
          );
        })}
      </svg>
      <div>
        <button
          aria-label={run ? "Pause" : "Play"}
          onClick={() => toggle(!run)}
        >
          {run ? <Pause /> : <Play />}
        </button>
        <input
          type="range"
          min={0}
          max={rows.length - 1}
          value={i}
          aria-label={en ? "Flight time" : "飞行时间"}
          onChange={(e) => {
            toggle(false);
            set(+e.target.value);
          }}
        />
      </div>
    </div>
  );
}
