"use client";

import { motion } from "motion/react";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  from?: "bottom" | "left" | "right";
};

const offsets = {
  bottom: { x: 0, y: 36 },
  left: { x: -36, y: 0 },
  right: { x: 36, y: 0 },
};

/** Fades and un-blurs its children the first time they scroll into view. */
export function Reveal({ children, className, delay = 0, from = "bottom" }: RevealProps) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, filter: "blur(8px)", ...offsets[from] }}
      whileInView={{ opacity: 1, filter: "blur(0px)", x: 0, y: 0, transitionEnd: { filter: "none" } }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
