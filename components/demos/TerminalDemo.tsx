"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const lines = [
  { text: "$ claude", color: "text-white" },
  { text: "> upgrade the gallery module", color: "text-azure" },
  { text: "✓ plan drafted", color: "text-mist" },
  { text: "✓ code implemented", color: "text-mist" },
  { text: "✓ tests generated", color: "text-mist" },
  { text: "✓ human review: approved", color: "text-emerald-300" },
];

const total = lines.reduce((sum, line) => sum + line.text.length, 0);
const PAUSE = 60; // extra ticks to hold the finished output before replaying

export function TerminalDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduceMotion = useReducedMotion();
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const timer = window.setInterval(() => setTyped((n) => (n >= total + PAUSE ? 0 : n + 1)), 45);
    return () => clearInterval(timer);
  }, [inView, reduceMotion]);

  let remaining = reduceMotion ? total : typed;

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Illustration of an AI-assisted workflow ending in human review"
      className="h-40 overflow-hidden rounded-2xl border border-white/8 bg-ink/80 px-4 py-3 font-mono text-xs leading-[1.4rem]"
    >
      {lines.map((line) => {
        const shown = line.text.slice(0, Math.max(0, remaining));
        remaining -= line.text.length;
        return (
          <p key={line.text} className={`truncate ${line.color}`}>
            {shown || " "}
          </p>
        );
      })}
    </div>
  );
}
