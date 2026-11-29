import type { ComponentType } from "react";

/** Below-the-fold sections. Each one is its own JavaScript chunk. */
const loaders = {
  about: () => import("@/components/sections/About"),
  skills: () => import("@/components/sections/Skills"),
  experience: () => import("@/components/sections/Experience"),
  highlights: () => import("@/components/sections/Highlights"),
  education: () => import("@/components/sections/Education"),
  contact: () => import("@/components/sections/Contact"),
} satisfies Record<string, () => Promise<{ default: ComponentType }>>;

export type SectionId = keyof typeof loaders;

export const sectionIds = Object.keys(loaders) as SectionId[];

const loaded: Partial<Record<SectionId, ComponentType>> = {};
const listeners = new Set<() => void>();

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const getSection = (id: SectionId) => loaded[id];

export async function loadSection(id: SectionId) {
  if (loaded[id]) return;
  const mod = await loaders[id]();
  loaded[id] = mod.default;
  listeners.forEach((listener) => listener());
}

/**
 * Smooth-scroll to a section. Every section is loaded first so the page height
 * doesn't shift underneath the scroll animation.
 */
export async function goToSection(id: string) {
  await Promise.allSettled(sectionIds.map(loadSection));
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

  const element = document.getElementById(id);
  if (!element) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  element.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  window.history.replaceState(null, "", id === "home" ? window.location.pathname : `#${id}`);
}
