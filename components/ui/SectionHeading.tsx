"use client";

import { motion } from "motion/react";
import { Reveal } from "@/components/ui/Reveal";

type Props = { eyebrow: string; title: string; accent: string; description?: string };

export function SectionHeading({ eyebrow, title, accent, description }: Props) {
  return (
    <Reveal className="mb-14 max-w-2xl">
      <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-azure uppercase">
        <motion.span
          className="h-px bg-gradient-to-r from-azure to-iris"
          initial={{ width: 0 }}
          whileInView={{ width: 44 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        />
        {eyebrow}
      </p>
      <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
        {title} <em className="text-gradient animate-gradient pr-1 font-serif font-normal">{accent}</em>
      </h2>
      {description && <p className="mt-4 leading-relaxed text-mist">{description}</p>}
    </Reveal>
  );
}
