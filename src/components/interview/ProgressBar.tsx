"use client";

import { INTERVIEW_STEPS } from "@/lib/ai/interview";

interface ProgressBarProps {
  current: number;
  total: number;
}

export function ProgressBar({ current, total }: ProgressBarProps) {
  const pct = ((current) / (total - 1)) * 100;

  return (
    <div
      role="progressbar"
      aria-valuenow={current + 1}
      aria-valuemin={1}
      aria-valuemax={total}
      aria-label={`Adım ${current + 1} / ${total}`}
    >
      <div className="h-1 bg-white/8 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-purple-600 to-cyan-500 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${Math.max(2, pct)}%` }}
        />
      </div>
      <div className="flex gap-1 mt-2">
        {INTERVIEW_STEPS.map((s, i) => (
          <div
            key={s.id}
            className={`flex-1 h-0.5 rounded-full transition-colors duration-300 ${
              i < current
                ? "bg-purple-500"
                : i === current
                ? "bg-purple-400"
                : "bg-white/10"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
