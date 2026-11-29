"use client";

import { motion } from "motion/react";
import { Counter } from "@/components/ui/Counter";

const bars = [
  { label: "Before", width: "100%", color: "bg-white/20" },
  { label: "After SSR", width: "70%", color: "bg-gradient-to-r from-azure to-iris" },
];

export function SpeedDemo() {
  return (
    <div className="flex h-40 flex-col justify-between">
      <p className="font-display text-5xl font-bold">
        <span className="text-gradient animate-gradient">
          <Counter value={30} suffix="%" />
        </span>
        <span className="ml-2 text-base font-medium text-mist">faster</span>
      </p>
      <div className="space-y-3" role="img" aria-label="Relative page-load time went from 100 to 70">
        {bars.map((bar, i) => (
          <div key={bar.label}>
            <p className="mb-1.5 text-xs text-mist">{bar.label} · load time</p>
            <div className="h-2.5 rounded-full bg-white/5">
              <motion.div
                className={`h-full rounded-full ${bar.color}`}
                initial={{ width: 0 }}
                whileInView={{ width: bar.width }}
                viewport={{ once: true }}
                transition={{ duration: 1.3, delay: 0.3 + i * 0.35, ease: "easeOut" }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
