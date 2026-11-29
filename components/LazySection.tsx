"use client";

import { motion } from "motion/react";
import { createElement, useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { SectionSkeleton } from "@/components/ui/SectionSkeleton";
import { getSection, loadSection, subscribe, type SectionId } from "@/lib/sections";

/** Downloads and mounts a section only when the visitor gets close to it. */
export function LazySection({ id, minHeight }: { id: SectionId; minHeight: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const section = useSyncExternalStore(
    subscribe,
    () => getSection(id),
    () => undefined,
  );

  const load = useCallback(() => {
    setFailed(false);
    loadSection(id).catch(() => setFailed(true));
  }, [id]);

  useEffect(() => {
    const element = ref.current;
    if (section || !element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        load();
      },
      { rootMargin: "150px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [section, load]);

  return (
    <div id={id} ref={ref} className="scroll-mt-20" style={section ? undefined : { minHeight }}>
      {section ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
          {createElement(section)}
        </motion.div>
      ) : failed ? (
        <div className="grid place-items-center py-32 text-center">
          <p className="text-mist">This section didn&apos;t load.</p>
          <button type="button" onClick={load} className="glass mt-4 cursor-pointer rounded-full px-5 py-2 text-sm">
            Try again
          </button>
        </div>
      ) : (
        <SectionSkeleton />
      )}
    </div>
  );
}
