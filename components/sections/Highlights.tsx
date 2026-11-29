"use client";

import { MarketsDemo } from "@/components/demos/MarketsDemo";
import { OddsDemo } from "@/components/demos/OddsDemo";
import { SpeedDemo } from "@/components/demos/SpeedDemo";
import { TerminalDemo } from "@/components/demos/TerminalDemo";
import { VirtualListDemo } from "@/components/demos/VirtualListDemo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const cards = [
  {
    title: "Custom virtualization",
    text: "Only what's on screen gets rendered — the technique I used for screens with thousands of selections. Scroll it.",
    Demo: VirtualListDemo,
    className: "lg:col-span-3",
  },
  {
    title: "Real-time updates",
    text: "Live price-change detection with efficient re-rendering, built on RxJS and WebSockets in production.",
    Demo: OddsDemo,
    className: "lg:col-span-3",
  },
  {
    title: "SSR migration",
    text: "Moving to Next.js server-side rendering improved page-load time and strengthened SEO and FCP.",
    Demo: SpeedDemo,
    className: "lg:col-span-2",
  },
  {
    title: "Five markets",
    text: "One scalable application with multi-language localization and market-specific configuration.",
    Demo: MarketsDemo,
    className: "lg:col-span-2",
  },
  {
    title: "AI-first workflow",
    text: "Claude Code for implementation, debugging, tests and docs — with all generated code reviewed.",
    Demo: TerminalDemo,
    className: "md:col-span-2 lg:col-span-2",
  },
];

export default function Highlights() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <SectionHeading
        eyebrow="Engineering highlights"
        title="Ideas you can"
        accent="see in motion."
        description="Small interactive illustrations of problems I've solved. The data inside them is simulated."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        {cards.map(({ title, text, Demo, className }, i) => (
          <Reveal key={title} delay={(i % 3) * 0.1} className={`min-w-0 ${className}`}>
            <SpotlightCard className="flex h-full flex-col p-6">
              <h3 className="font-display text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{text}</p>
              <div className="mt-auto pt-6">
                <Demo />
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
