"use client";

import { motion } from "motion/react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { skillGroups } from "@/data/profile";

const rows = [
  ["React.js", "Next.js", "TypeScript", "JavaScript", "Node.js", "Express.js", "MongoDB", "Redux Toolkit"],
  ["RxJS", "WebSockets", "SSR", "Code Splitting", "Virtualization", "Storybook", "Monorepo", "Claude Code"],
];

function Marquee({ items, reverse }: { items: string[]; reverse?: boolean }) {
  return (
    <div className="marquee marquee-mask flex overflow-hidden py-2" aria-hidden>
      <div
        className="flex w-max shrink-0 animate-marquee"
        style={reverse ? { animationDirection: "reverse" } : undefined}
      >
        {/* Rendered twice so the loop is seamless. */}
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0">
            {items.map((name) => (
              <li
                key={name}
                className="mr-12 flex items-center gap-12 font-display text-2xl font-semibold whitespace-nowrap text-white/30 transition-colors hover:text-white sm:text-4xl"
              >
                {name}
                <span className="size-2 rotate-45 bg-gradient-to-br from-azure to-orchid" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Toolbox"
          title="Technologies I"
          accent="work with."
          description="From pixel to database — the stack I use to design, ship and maintain production web applications."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={(i % 3) * 0.1} className="h-full">
              <SpotlightCard className="h-full p-6">
                <h3 className="flex items-baseline justify-between font-display font-semibold">
                  {group.title}
                  <span className="font-mono text-xs text-mist/60">0{i + 1}</span>
                </h3>
                <motion.ul
                  className="mt-5 flex flex-wrap gap-2"
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.2 } } }}
                >
                  {group.skills.map((skill) => (
                    <motion.li
                      key={skill}
                      data-reveal
                      variants={{ hidden: { opacity: 0, scale: 0.6 }, show: { opacity: 1, scale: 1 } }}
                      whileHover={{ y: -3 }}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-mist transition-colors hover:border-azure/60 hover:text-white"
                    >
                      {skill}
                    </motion.li>
                  ))}
                </motion.ul>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-20 space-y-3">
        <Marquee items={rows[0]} />
        <Marquee items={rows[1]} reverse />
      </div>
    </section>
  );
}
