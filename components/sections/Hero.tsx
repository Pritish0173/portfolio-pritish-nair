"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type Variants } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import portrait from "@/assets/profile.jpg";
import { useAppReady } from "@/components/Providers";
import { SectionLink } from "@/components/SectionLink";
import { Icon } from "@/components/ui/Icons";
import { Magnetic } from "@/components/ui/Magnetic";
import { profile } from "@/data/profile";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.35 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

const heading: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045 } },
};

const letter: Variants = {
  hidden: { y: "115%", rotate: 8 },
  show: { y: "0%", rotate: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

const badges = [
  { label: "React", position: "top-[10%] -left-3 sm:-left-10", delay: "0s" },
  { label: "Next.js", position: "top-[32%] -right-3 xl:-right-9", delay: "-1.5s" },
  { label: "TypeScript", position: "bottom-[24%] -left-3 sm:-left-12", delay: "-3s" },
  { label: "Node.js", position: "bottom-[6%] -right-2 xl:-right-6", delay: "-4.5s" },
];

function Typewriter({ words, active }: { words: string[]; active: boolean }) {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const word = words[index];
  // The server can't know the motion preference, so apply it only after mounting.
  const still = mounted && reduceMotion;

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!active || still) return;
    const complete = !deleting && length === word.length;
    const cleared = deleting && length === 0;
    const timer = window.setTimeout(
      () => {
        if (complete) setDeleting(true);
        else if (cleared) {
          setDeleting(false);
          setIndex((i) => (i + 1) % words.length);
        } else setLength((l) => l + (deleting ? -1 : 1));
      },
      complete ? 1800 : cleared ? 250 : deleting ? 30 : 65,
    );
    return () => clearTimeout(timer);
  }, [active, still, deleting, length, word, words.length]);

  return (
    <>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden>
        {still ? words[0] : word.slice(0, length)}
        <span className="ml-1 inline-block h-[1.1em] w-0.5 translate-y-[0.2em] animate-blink bg-azure" />
      </span>
    </>
  );
}

function Portrait({ ready }: { ready: boolean }) {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-10, 10]), { stiffness: 140, damping: 18 });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [10, -10]), { stiffness: 140, damping: 18 });

  return (
    <motion.div
      data-reveal
      className="relative mx-auto w-full max-w-[19rem] sm:max-w-sm lg:max-w-[27rem]"
      style={{ perspective: 1000 }}
      initial={{ opacity: 0, scale: 0.82, y: 40 }}
      animate={ready ? { opacity: 1, scale: 1, y: 0 } : undefined}
      transition={{ duration: 1.1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="absolute -inset-10 rounded-full bg-[radial-gradient(closest-side,rgb(99_102_255/0.35),transparent)]" />

      <motion.div
        className="relative"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        onPointerMove={(event) => {
          if (event.pointerType !== "mouse") return;
          const rect = event.currentTarget.getBoundingClientRect();
          px.set((event.clientX - rect.left) / rect.width - 0.5);
          py.set((event.clientY - rect.top) / rect.height - 0.5);
        }}
        onPointerLeave={() => {
          px.set(0);
          py.set(0);
        }}
      >
        {/* Rotating gradient border */}
        <div className="relative isolate overflow-hidden rounded-[50%_50%_2.5rem_2.5rem/40%_40%_2.5rem_2.5rem] p-[2px]">
          <div className="absolute top-1/2 left-1/2 aspect-square w-[170%] -translate-1/2">
            <div className="size-full animate-spin-slow bg-[conic-gradient(from_0deg,#3b9bff,transparent_25%,#8b6cff_50%,transparent_75%,#3b9bff)]" />
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[50%_50%_calc(2.5rem-2px)_calc(2.5rem-2px)/40%_40%_calc(2.5rem-2px)_calc(2.5rem-2px)] bg-panel">
            <Image
              src={portrait}
              alt={`Portrait of ${profile.name}`}
              fill
              preload
              quality={90}
              placeholder="blur"
              sizes="(min-width: 1024px) 540px, (min-width: 640px) 480px, 380px"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-ink/80 to-transparent" />
          </div>
        </div>

        {badges.map((badge, i) => (
          <motion.span
            key={badge.label}
            data-reveal
            className={`absolute ${badge.position}`}
            style={{ z: 50 }}
            initial={{ opacity: 0, scale: 0 }}
            animate={ready ? { opacity: 1, scale: 1 } : undefined}
            transition={{ delay: 1.3 + i * 0.15, type: "spring", stiffness: 220, damping: 14 }}
          >
            <span
              className="flex animate-float items-center gap-2 rounded-full border border-white/15 bg-panel/80 px-3.5 py-2 text-xs font-medium shadow-xl shadow-black/40 backdrop-blur-md sm:text-sm"
              style={{ animationDelay: badge.delay }}
            >
              <span className="size-1.5 rounded-full bg-gradient-to-r from-azure to-orchid shadow-[0_0_10px_2px_#6c8cff]" />
              {badge.label}
            </span>
          </motion.span>
        ))}
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  const ready = useAppReady();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 90]);
  const opacity = useTransform(scrollY, [350, 900], [1, 0.2]);

  return (
    <section id="home" className="relative flex min-h-svh items-center overflow-x-clip">
      <motion.div
        className="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 pt-28 pb-24 lg:grid-cols-[1.15fr_1fr]"
        style={{ y, opacity }}
      >
        <motion.div
          variants={container}
          initial="hidden"
          animate={ready ? "show" : "hidden"}
          className="min-w-0 text-center lg:text-left"
        >
          <motion.p
            data-reveal
            variants={item}
            className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[0.7rem] text-mist sm:text-sm"
          >
            <span className="relative flex size-2 shrink-0">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            {profile.currentRole} at {profile.company}
          </motion.p>

          <motion.h1
            variants={heading}
            className="mt-7 font-display text-[clamp(3.2rem,10vw,6.5rem)] leading-[0.98] font-bold tracking-tighter"
            aria-label={profile.name}
          >
            {[profile.firstName, profile.lastName].map((word, wordIndex) => (
              <span key={word} className="block overflow-hidden pb-2" aria-hidden>
                {word.split("").map((char, i) => (
                  <motion.span
                    key={i}
                    data-reveal
                    variants={letter}
                    className={`inline-block ${wordIndex === 1 ? "text-gradient animate-gradient pr-[0.04em]" : ""}`}
                    style={wordIndex === 1 ? { animationDelay: `${i * -0.2}s` } : undefined}
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            ))}
          </motion.h1>

          <motion.p
            data-reveal
            variants={item}
            className="mt-4 min-h-8 font-serif text-2xl text-white/90 italic sm:min-h-9 sm:text-3xl"
          >
            <Typewriter words={profile.roles} active={ready} />
          </motion.p>

          <motion.p
            data-reveal
            variants={item}
            className="mx-auto mt-5 max-w-xl leading-relaxed text-mist sm:text-lg lg:mx-0"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            data-reveal
            variants={item}
            className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <Magnetic>
              <SectionLink
                to="experience"
                className="group relative flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-azure to-iris px-7 py-3.5 text-sm font-semibold shadow-lg shadow-iris/30"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                View my work
                <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
              </SectionLink>
            </Magnetic>
            <Magnetic>
              <a
                href={profile.resume}
                download
                className="glass group flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-colors hover:border-iris/60"
              >
                Download résumé
                <Icon name="download" className="size-4 transition-transform group-hover:translate-y-0.5" />
              </a>
            </Magnetic>
          </motion.div>

          <motion.ul
            data-reveal
            variants={item}
            className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-mist lg:justify-start"
          >
            <li className="flex items-center gap-2">
              <Icon name="pin" className="size-4" />
              {profile.location}
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white">
                <Icon name="linkedin" className="size-4" />
                LinkedIn
              </a>
            </li>
            {profile.email && (
              <li>
                <a href={`mailto:${profile.email}`} className="flex items-center gap-2 hover:text-white">
                  <Icon name="mail" className="size-4" />
                  Email
                </a>
              </li>
            )}
          </motion.ul>
        </motion.div>

        <Portrait ready={ready} />
      </motion.div>

      <motion.div
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 [@media(min-width:1024px)_and_(min-height:800px)]:block"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ delay: 1.8 }}
      >
        <SectionLink
          to="about"
          aria-label="Scroll to about"
          className="flex h-11 w-7 justify-center rounded-full border border-white/25 pt-2"
        >
          <motion.span
            className="h-2 w-1 rounded-full bg-white"
            animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
        </SectionLink>
      </motion.div>
    </section>
  );
}
