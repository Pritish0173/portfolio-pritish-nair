"use client";

import { Counter } from "@/components/ui/Counter";
import { Icon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { about } from "@/data/profile";

export default function About() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <SectionHeading eyebrow="About me" title="Engineering that feels" accent="effortless." />

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-5 text-lg leading-relaxed text-mist">
          {about.paragraphs.map((text, i) => (
            <Reveal key={i} delay={i * 0.12} from="left">
              <p>{text}</p>
            </Reveal>
          ))}
        </div>

        <dl className="grid grid-cols-2 gap-4">
          {about.stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1} className="h-full">
              <SpotlightCard className="flex h-full flex-col-reverse justify-end p-5 sm:p-6">
                <dt className="mt-2 text-sm text-mist">{stat.label}</dt>
                <dd className="text-gradient animate-gradient font-display text-4xl font-bold sm:text-5xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </dd>
              </SpotlightCard>
            </Reveal>
          ))}
        </dl>
      </div>

      <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {about.pillars.map((pillar, i) => (
          <Reveal key={pillar.title} delay={i * 0.1} className="h-full">
            <SpotlightCard className="group h-full p-6">
              <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-azure/25 to-iris/25 text-azure transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                <Icon name={pillar.icon} className="size-6" />
              </span>
              <h3 className="mt-5 font-display font-semibold">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{pillar.text}</p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
