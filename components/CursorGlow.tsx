"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

/** Soft light that trails the mouse. Disabled on touch devices. */
export function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const x = useMotionValue(-600);
  const y = useMotionValue(-600);
  const springX = useSpring(x, { stiffness: 120, damping: 22 });
  const springY = useSpring(y, { stiffness: 120, damping: 22 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    const update = () => setEnabled(fine.matches);
    const move = (event: PointerEvent) => {
      x.set(event.clientX - 240);
      y.set(event.clientY - 240);
    };
    update();
    fine.addEventListener("change", update);
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      fine.removeEventListener("change", update);
      window.removeEventListener("pointermove", move);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 -z-[5] size-[480px] rounded-full bg-[radial-gradient(closest-side,rgb(100_120_255/0.14),transparent)]"
      style={{ x: springX, y: springY }}
    />
  );
}
