"use client";

import { MotionConfig } from "motion/react";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { Preloader } from "@/components/Preloader";
import { goToSection } from "@/lib/sections";

const ReadyContext = createContext(false);

/** True once the intro loader has finished, so entrance animations can start. */
export const useAppReady = () => useContext(ReadyContext);

export function Providers({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const finish = useCallback(() => setReady(true), []);

  // Honour deep links such as /#contact once the page is revealed.
  useEffect(() => {
    if (ready && window.location.hash) goToSection(window.location.hash.slice(1));
  }, [ready]);

  return (
    <MotionConfig reducedMotion="user">
      <ReadyContext.Provider value={ready}>
        <Preloader done={ready} onDone={finish} />
        {children}
      </ReadyContext.Provider>
    </MotionConfig>
  );
}
