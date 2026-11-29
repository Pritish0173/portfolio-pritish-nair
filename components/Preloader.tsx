"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

const DURATION = 1700;
const FAILSAFE = 4500;

export function Preloader({ done, onDone }: { done: boolean; onDone: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (done) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";

    let frame = 0;
    let fontsReady = false;
    let finishTimer = 0;
    const start = performance.now();
    document.fonts.ready.then(() => (fontsReady = true));

    const tick = (now: number) => {
      const t = Math.min(Math.max((now - start) / DURATION, 0), 1);
      const eased = 1 - Math.pow(1 - t, 3);
      // Hold just short of 100% until web fonts are in, to avoid a visible swap.
      const value = Math.round(eased * (fontsReady ? 100 : 92));
      setProgress(value);
      if (value >= 100) finishTimer = window.setTimeout(onDone, 250);
      else frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    const failsafe = window.setTimeout(onDone, FAILSAFE);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(finishTimer);
      clearTimeout(failsafe);
      root.style.overflow = "";
    };
  }, [done, onDone]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="preloader fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
          exit={{ y: "-100%", borderBottomLeftRadius: "50% 18%", borderBottomRightRadius: "50% 18%" }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          role="status"
          aria-label="Loading portfolio"
        >
          <div className="relative grid size-36 place-items-center">
            <div className="absolute inset-0 animate-spin rounded-full bg-[conic-gradient(from_0deg,transparent_10%,#3b9bff,#8b6cff,#c77dff,transparent_90%)] [mask:radial-gradient(farthest-side,transparent_calc(100%-3px),#000_calc(100%-2px))]" />
            <div className="absolute inset-4 animate-[spin_2.4s_linear_infinite_reverse] rounded-full border border-dashed border-white/15" />
            <motion.span
              className="text-gradient font-display text-3xl font-bold"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              {profile.initials}
            </motion.span>
          </div>

          <p className="mt-10 flex font-display text-sm tracking-[0.5em] text-mist uppercase" aria-hidden>
            {profile.name.split("").map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.045 }}
              >
                {char === " " ? " " : char}
              </motion.span>
            ))}
          </p>

          <div className="mt-6 h-px w-56 overflow-hidden bg-white/10">
            <div
              className="h-full origin-left bg-gradient-to-r from-azure via-iris to-orchid"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
          <p className="mt-3 font-mono text-xs text-mist tabular-nums">{progress}%</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
