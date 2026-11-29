"use client";

import { motion } from "motion/react";
import { Icon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { education, languages } from "@/data/profile";

export default function Education() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <SectionHeading eyebrow="Education" title="Always" accent="learning." />

      <div className="grid gap-4 md:grid-cols-2">
        {education.map((entry, i) => (
          <Reveal key={entry.degree} delay={i * 0.12} from={i ? "right" : "left"} className="h-full">
            <SpotlightCard className="group h-full p-7">
              <div className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-azure/25 to-iris/25 text-azure transition-transform duration-500 group-hover:rotate-12">
                  <Icon name="cap" className="size-6" />
                </span>
                <span className="font-display text-4xl font-bold text-white/15 transition-colors group-hover:text-white/40">
                  {entry.year}
                </span>
              </div>
              <h3 className="mt-6 font-display text-lg font-semibold">{entry.degree}</h3>
              <p className="mt-2 text-mist">{entry.school}</p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10 flex flex-wrap items-center gap-3">
        <h3 className="mr-2 text-xs font-semibold tracking-[0.3em] text-mist uppercase">Languages</h3>
        <ul className="flex flex-wrap gap-3">
          {languages.map((language, i) => (
            <motion.li
              key={language}
              data-reveal
              className="glass rounded-full px-5 py-2 text-sm"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.1 }}
            >
              {language}
            </motion.li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
