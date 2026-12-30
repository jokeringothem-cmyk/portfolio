"use client";
import { useState } from "react";
import paths from "@/data/campus.json";
export function Campus({ en }: { en: boolean }) {
  const [leg, choose] = useState(0),
    [index, move] = useState(0);
  const path = paths[leg],
    [x, y] = path[index];
  return (
    <section className="campus">
      <div className="eyebrow">
        {en
          ? "EARLIER ROUTE · POSE-ASSISTED SIMULATION"
          : "早期校园往返 · 使用仿真位姿"}
      </div>
      <div className="poseTabs">
        {(en ? ["Outbound", "Return"] : ["去程", "返程"]).map((s, i) => (
          <button
            key={i}
            aria-pressed={i === leg}
            onClick={() => {
              choose(i);
              move(0);
            }}
          >
            {s} · {["385.34", "184.05"][i]} m
          </button>
        ))}
      </div>
      <svg viewBox="0 0 720 160" aria-label="SYSU">
        <defs>
          <pattern
            id="dots"
            width="12"
            height="12"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r="1" fill="#49827f" />
          </pattern>
        </defs>
        <rect width="720" height="160" fill="url(#dots)" />
        <polyline
          points={path.join(" ")}
          stroke="#7ab3ac"
          strokeWidth="3"
          strokeDasharray="5 5"
          fill="none"
        />
        <polyline
          points={path.slice(0, index + 1).join(" ")}
          stroke="#ff9151"
          strokeWidth="4"
          fill="none"
        />
        {paths[0]
          .filter((_, j) => !j || j === paths[0].length - 1)
          .map(([a, b], n) => (
            <circle key={n} cx={a} cy={b} r="6" fill="#cfeae5" />
          ))}
        <circle
          cx={x}
          cy={y}
          r="9"
          stroke="#fff"
          strokeWidth="3"
          fill="#ff8035"
        />
      </svg>
      <input
        aria-label={en ? "Route position" : "轨迹位置"}
        type="range"
        min="0"
        max={path.length - 1}
        value={index}
        onChange={(e) => move(+e.target.value)}
      />
      <div className="routeText">
        <span>{en ? "East Dorm 1" : "东园宿舍 1 栋"}</span>
        <span>
          {[6, 5][leg]} {en ? "replans" : "次重规划"}
        </span>
        <span>{en ? "East Canteen" : "东园食堂"}</span>
      </div>
    </section>
  );
}
