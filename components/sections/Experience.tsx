"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { Icon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { experience } from "@/data/profile";

export default function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 70%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
      <SectionHeading
        eyebrow="Experience"
        title="Where I've made an"
        accent="impact."
        description={`${experience.role} · ${experience.company}`}
      />

      <ol ref={ref} className="relative space-y-12 pl-8 sm:pl-14">
        {/* Timeline that draws itself as you scroll */}
        <span aria-hidden className="absolute top-2 bottom-2 left-[7px] w-px bg-white/10 sm:left-[15px]" />
        <motion.span
          aria-hidden
          className="absolute top-2 bottom-2 left-[7px] w-px origin-top bg-gradient-to-b from-azure via-iris to-orchid shadow-[0_0_12px_1px_#7c6cff] sm:left-[15px]"
          style={{ scaleY }}
        />

        {experience.projects.map((project) => (
          <li key={project.name} className="relative">
            <motion.span
              aria-hidden
              className="absolute top-8 -left-8 grid size-[15px] place-items-center rounded-full border-2 border-iris bg-ink sm:-left-12"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, margin: "0px 0px -120px 0px" }}
              transition={{ type: "spring", stiffness: 300, damping: 14 }}
            >
              {project.current && <span className="absolute size-full animate-ping rounded-full bg-iris/60" />}
              <span className="size-1.5 rounded-full bg-white" />
            </motion.span>

            <Reveal from="right">
              <SpotlightCard className="p-6 sm:p-9">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-2xl font-semibold sm:text-3xl">{project.name}</h3>
                    <p className="mt-1.5 text-sm text-mist">{project.kind}</p>
                  </div>
                  <p className="rounded-full border border-iris/40 bg-iris/10 px-4 py-1.5 font-mono text-xs text-white">
                    {project.period}
                  </p>
                </div>

                {project.award && (
                  <div className="mt-6 flex gap-4 rounded-2xl border border-amber-300/25 bg-amber-300/[0.06] p-4 sm:p-5">
                    <Icon name="award" className="size-7 shrink-0 text-amber-300" />
                    <p className="text-sm leading-relaxed text-amber-50/90">{project.award}</p>
                  </div>
                )}

                <ul className="mt-6 space-y-3.5">
                  {project.points.map((point, i) => (
                    <motion.li
                      key={i}
                      data-reveal
                      className="flex gap-3 text-sm leading-relaxed text-mist sm:text-[0.95rem]"
                      initial={{ opacity: 0, x: 24 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "0px 0px -40px 0px" }}
                      transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                    >
                      <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rotate-45 bg-azure" />
                      {point}
                    </motion.li>
                  ))}
                </ul>

                <ul className="mt-7 flex flex-wrap gap-2 border-t border-white/8 pt-6" aria-label="Technologies">
                  {project.stack.map((tech) => (
                    <li key={tech} className="rounded-full bg-white/6 px-3 py-1 font-mono text-xs text-white/80">
                      {tech}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
