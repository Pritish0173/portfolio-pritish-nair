"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

const markets = [
  { code: "UK", country: "United Kingdom", greeting: "Hello", lang: "en" },
  { code: "DE", country: "Germany", greeting: "Hallo", lang: "de" },
  { code: "ES", country: "Spain", greeting: "Hola", lang: "es" },
  { code: "JP", country: "Japan", greeting: "こんにちは", lang: "ja" },
  { code: "TR", country: "Turkey", greeting: "Merhaba", lang: "tr" },
];

export function MarketsDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const timer = window.setTimeout(() => setActive((i) => (i + 1) % markets.length), 2000);
    return () => clearTimeout(timer);
  }, [inView, active]);

  const market = markets[active];

  return (
    <div ref={ref} className="flex h-40 flex-col justify-between">
      <div className="relative h-20 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={market.code}
            initial={{ y: 36, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -36, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p lang={market.lang} className="font-serif text-5xl leading-tight whitespace-nowrap italic">
              {market.greeting}
            </p>
            <p className="text-xs text-mist">{market.country}</p>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex gap-2">
        {markets.map((entry, i) => (
          <button
            key={entry.code}
            type="button"
            aria-label={entry.country}
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className="relative flex-1 cursor-pointer rounded-xl border border-white/10 py-2.5 font-mono text-xs"
          >
            {i === active && (
              <motion.span
                layoutId="market-pill"
                className="absolute inset-0 rounded-xl bg-gradient-to-br from-azure/60 to-iris/60"
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
              />
            )}
            <span className="relative">{entry.code}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
