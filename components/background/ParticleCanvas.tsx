"use client";

import { useEffect, useRef } from "react";

type Particle = { x: number; y: number; vx: number; vy: number; r: number; phase: number };
type Meteor = { x: number; y: number; vx: number; vy: number; life: number };

const LINK_DISTANCE = 130;
const POINTER_DISTANCE = 180;

/** Drifting constellation with an occasional shooting star. */
export default function ParticleCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: -9999, y: -9999 };
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let meteor: Meteor | null = null;
    let nextMeteor = performance.now() + 3000;
    let frame = 0;
    let last = 0;

    const resize = () => {
      const previousWidth = width;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Mobile browsers fire resize when the address bar hides; keep the field stable then.
      if (width !== previousWidth) {
        const count = Math.min(90, Math.round((width * height) / 17000));
        particles = Array.from({ length: count }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          r: Math.random() * 1.5 + 0.4,
          phase: Math.random() * Math.PI * 2,
        }));
      }
    };

    const line = (x1: number, y1: number, x2: number, y2: number, alpha: number) => {
      ctx.strokeStyle = `rgba(122, 138, 255, ${alpha})`;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };

    const draw = (now: number) => {
      // Normalise movement to 60fps so high refresh screens aren't faster.
      const step = Math.min(Math.max((now - last) / 16.7, 0), 3);
      last = now;
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x = (p.x + p.vx * step + width) % width;
        p.y = (p.y + p.vy * step + height) % height;

        const twinkle = 0.45 + 0.35 * Math.sin(now / 900 + p.phase);
        ctx.fillStyle = `rgba(190, 208, 255, ${twinkle})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < LINK_DISTANCE) line(p.x, p.y, q.x, q.y, 0.16 * (1 - d / LINK_DISTANCE));
        }

        const dp = Math.hypot(p.x - pointer.x, p.y - pointer.y);
        if (dp < POINTER_DISTANCE) line(p.x, p.y, pointer.x, pointer.y, 0.4 * (1 - dp / POINTER_DISTANCE));
      }

      if (!meteor && now > nextMeteor) {
        meteor = { x: Math.random() * width * 0.7, y: Math.random() * height * 0.35, vx: 11, vy: 4.5, life: 1 };
      }
      if (meteor) {
        const tailX = meteor.x - meteor.vx * 14;
        const tailY = meteor.y - meteor.vy * 14;
        const trail = ctx.createLinearGradient(meteor.x, meteor.y, tailX, tailY);
        trail.addColorStop(0, `rgba(200, 220, 255, ${meteor.life})`);
        trail.addColorStop(1, "rgba(139, 108, 255, 0)");
        ctx.strokeStyle = trail;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(meteor.x, meteor.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        meteor.x += meteor.vx * step;
        meteor.y += meteor.vy * step;
        meteor.life -= 0.014 * step;
        if (meteor.life <= 0) {
          meteor = null;
          nextMeteor = now + 4000 + Math.random() * 6000;
        }
      }
    };

    const loop = (now: number) => {
      draw(now);
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      last = performance.now();
      if (motionQuery.matches) {
        meteor = null;
        nextMeteor = Number.POSITIVE_INFINITY;
        frame = requestAnimationFrame(() => draw(last));
      } else {
        if (!Number.isFinite(nextMeteor)) nextMeteor = last + 3000;
        frame = requestAnimationFrame(loop);
      }
    };

    const onResize = () => {
      resize();
      start();
    };
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };
    const onPointerLeave = () => {
      pointer.x = pointer.y = -9999;
    };
    const onVisibility = () => (document.hidden ? cancelAnimationFrame(frame) : start());

    resize();
    start();
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);
    motionQuery.addEventListener("change", start);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      motionQuery.removeEventListener("change", start);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 size-full animate-[fade-in_1.5s_ease_both]" />;
}
