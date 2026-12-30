"use client";
import { useState } from "react";
const cases = [
  ["正放", "Upright", 12, 11, 10],
  ["侧放", "Side", 12, 12, 10],
  ["倒置", "Inverted", 12, 12, 10],
  ["随机", "Random", 96, 96, 87],
  ["多工件", "Multiple", 48, 48, 38],
] as const;
export function PoseResults({ en }: { en: boolean }) {
  const [active, select] = useState(3);
  const [, , n, correct, within] = cases[active];
  return (
    <section className="posePanel">
      <div className="eyebrow">
        {en ? "SIMULATION · REGRESSION" : "仿真回归 · 姿态分组"}
      </div>
      <div className="poseTabs">
        {cases.map((row, i) => (
          <button onClick={() => select(i)} key={i} aria-pressed={i === active}>
            {row[en ? 1 : 0]}
          </button>
        ))}
      </div>
      <div className="poseStats" aria-live="polite">
        <div>
          <strong>
            {correct}
            <small> / {n}</small>
          </strong>
          {en ? "Part identified" : "识别出正确型号"}
        </div>
        <div>
          <strong>
            {within}
            <small> / {n}</small>
          </strong>
          {en ? "Identified and within 10°" : "型号正确且角误差 ≤ 10°"}
        </div>
      </div>
    </section>
  );
}
