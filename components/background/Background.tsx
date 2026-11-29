"use client";

import dynamic from "next/dynamic";

// The canvas is purely decorative, so it is loaded after the page, client-side only.
const ParticleCanvas = dynamic(() => import("@/components/background/ParticleCanvas"), { ssr: false });

export function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="absolute -top-[25vh] -left-[15vw] size-[70vmax] animate-aurora rounded-full bg-[radial-gradient(closest-side,rgb(36_112_255/0.22),transparent)]" />
      <div className="absolute top-[15vh] -right-[25vw] size-[75vmax] animate-aurora rounded-full bg-[radial-gradient(closest-side,rgb(138_77_255/0.2),transparent)] [animation-delay:-7s]" />
      <div className="absolute -bottom-[35vh] left-[15vw] size-[60vmax] animate-aurora rounded-full bg-[radial-gradient(closest-side,rgb(20_184_220/0.12),transparent)] [animation-delay:-13s]" />
      <div className="grid-backdrop absolute inset-0" />
      <ParticleCanvas />
    </div>
  );
}
