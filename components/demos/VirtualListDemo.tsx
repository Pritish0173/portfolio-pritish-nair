"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const TOTAL = 10_000;
const ROW = 36;
const HEIGHT = 216;
const OVERSCAN = 2;

export function VirtualListDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduceMotion = useReducedMotion();
  const [scrollTop, setScrollTop] = useState(0);
  const [paused, setPaused] = useState(false);

  // Gentle auto-scroll while visible; stops as soon as the visitor interacts.
  useEffect(() => {
    const element = ref.current;
    if (!element || !inView || paused || reduceMotion) return;
    let frame = 0;
    let position = element.scrollTop;
    let last = performance.now();
    const tick = (now: number) => {
      position += (Math.max(now - last, 0) / 1000) * 40;
      last = now;
      element.scrollTop = position;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, paused, reduceMotion]);

  const start = Math.max(0, Math.floor(scrollTop / ROW) - OVERSCAN);
  const end = Math.min(TOTAL, Math.ceil((scrollTop + HEIGHT) / ROW) + OVERSCAN);

  return (
    <div className="overflow-hidden rounded-2xl border border-white/8 bg-ink/60">
      <div
        ref={ref}
        tabIndex={0}
        role="region"
        aria-label="Virtualized list demo"
        className="overflow-y-auto overscroll-contain [scrollbar-width:thin]"
        style={{ height: HEIGHT }}
        onScroll={(event) => setScrollTop(event.currentTarget.scrollTop)}
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <ul className="relative" style={{ height: TOTAL * ROW }}>
          {Array.from({ length: end - start }, (_, i) => {
            const index = start + i;
            return (
              <li
                key={index}
                className="absolute inset-x-0 flex items-center gap-3 border-b border-white/5 px-4 text-xs text-mist"
                style={{ height: ROW, top: index * ROW }}
              >
                <span className="w-12 shrink-0 font-mono text-white/80">#{index + 1}</span>
                <span
                  className="h-1.5 rounded-full bg-gradient-to-r from-azure/70 to-iris/70"
                  style={{ width: `${20 + ((index * 37) % 55)}%` }}
                />
              </li>
            );
          })}
        </ul>
      </div>
      <p className="flex justify-between border-t border-white/8 px-4 py-2.5 font-mono text-xs text-mist">
        <span>rows in DOM</span>
        <span>
          <strong className="text-emerald-300">{end - start}</strong> / {TOTAL.toLocaleString("en-US")}
        </span>
      </p>
    </div>
  );
}
