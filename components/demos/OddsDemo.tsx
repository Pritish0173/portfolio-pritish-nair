"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

type Row = { name: string; price: number; direction: -1 | 0 | 1; version: number };

const initial: Row[] = [
  { name: "Runner A", price: 2.4, direction: 0, version: 0 },
  { name: "Runner B", price: 3.75, direction: 0, version: 0 },
  { name: "Runner C", price: 5.5, direction: 0, version: 0 },
  { name: "Runner D", price: 9.0, direction: 0, version: 0 },
  { name: "Runner E", price: 13.0, direction: 0, version: 0 },
];

export function OddsDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [rows, setRows] = useState(initial);

  useEffect(() => {
    if (!inView) return;
    const timer = window.setInterval(() => {
      const target = Math.floor(Math.random() * initial.length);
      const delta = (Math.random() > 0.5 ? 1 : -1) * (0.05 + Math.random() * 0.35);
      setRows((current) =>
        current.map((row, i) => {
          if (i !== target) return row;
          const price = Math.max(1.1, row.price + delta);
          return { ...row, price, direction: price > row.price ? 1 : -1, version: row.version + 1 };
        }),
      );
    }, 900);
    return () => clearInterval(timer);
  }, [inView]);

  return (
    <div ref={ref} className="overflow-hidden rounded-2xl border border-white/8 bg-ink/60">
      <ul>
        {rows.map((row) => (
          <li key={row.name} className="flex h-[43.2px] items-center justify-between border-b border-white/5 px-4 text-sm">
            <span className="text-mist">{row.name}</span>
            <span className="relative flex w-24 items-center justify-end overflow-hidden rounded-lg px-3 py-1 font-mono tabular-nums">
              {row.version > 0 && (
                <motion.span
                  key={row.version}
                  className={`absolute inset-0 ${row.direction > 0 ? "bg-emerald-400/30" : "bg-rose-400/30"}`}
                  initial={{ opacity: 1 }}
                  animate={{ opacity: 0 }}
                  transition={{ duration: 1.4 }}
                />
              )}
              <span className={`mr-2 text-[0.6rem] ${row.direction > 0 ? "text-emerald-300" : "text-rose-300"}`}>
                {row.direction === 0 ? "" : row.direction > 0 ? "▲" : "▼"}
              </span>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={row.version}
                  initial={{ y: row.direction * 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {row.price.toFixed(2)}
                </motion.span>
              </AnimatePresence>
            </span>
          </li>
        ))}
      </ul>
      <p className="flex items-center justify-between px-4 py-2.5 font-mono text-xs text-mist">
        <span>simulated feed</span>
        <span className="flex items-center gap-2 text-emerald-300">
          <span className="size-1.5 animate-pulse rounded-full bg-emerald-300" /> live
        </span>
      </p>
    </div>
  );
}
