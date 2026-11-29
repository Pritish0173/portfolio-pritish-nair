"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useAppReady } from "@/components/Providers";
import { SectionLink } from "@/components/SectionLink";
import { Icon } from "@/components/ui/Icons";
import { navItems, profile } from "@/data/profile";

export function Navbar() {
  const ready = useAppReady();
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 20);
      const line = window.innerHeight * 0.4;
      let current = "home";
      for (const { id } of navItems) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= line) current = id;
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setActive(atBottom && window.scrollY > 0 ? "contact" : current);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const wide = window.matchMedia("(min-width: 768px)");
    const close = () => setOpen(false);
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && close();
    root.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", close);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <motion.header
      data-reveal
      className="fixed inset-x-0 top-0 z-[60] px-4 pt-4"
      initial={{ y: -90, opacity: 0 }}
      animate={ready ? { y: 0, opacity: 1 } : undefined}
      transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav
        aria-label="Primary"
        className={`mx-auto flex max-w-5xl items-center justify-between rounded-full border py-2 pr-2 pl-3 transition-colors duration-500 ${
          scrolled || open
            ? "border-white/10 bg-panel/80 shadow-2xl shadow-black/30 backdrop-blur-xl"
            : "border-transparent"
        }`}
      >
        <SectionLink to="home" onClick={() => setOpen(false)} className="group flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-azure to-iris font-display text-sm font-bold transition-transform duration-500 group-hover:rotate-[360deg]">
            {profile.initials}
          </span>
          <span className="font-display text-sm font-semibold">{profile.name}</span>
        </SectionLink>

        <ul className="hidden items-center md:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <SectionLink
                to={item.id}
                aria-current={active === item.id ? "true" : undefined}
                className={`relative isolate block rounded-full px-4 py-2 text-sm transition-colors ${
                  active === item.id ? "text-white" : "text-mist hover:text-white"
                }`}
              >
                {active === item.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/10"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {item.label}
              </SectionLink>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="grid size-10 cursor-pointer place-items-center rounded-full bg-white/5 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            id="mobile-menu"
            className="mx-auto mt-2 max-w-5xl rounded-3xl border border-white/10 bg-panel/95 p-3 backdrop-blur-xl md:hidden"
            initial="hidden"
            animate="show"
            exit="hidden"
            variants={{
              hidden: { opacity: 0, y: -16, scale: 0.97 },
              show: { opacity: 1, y: 0, scale: 1, transition: { staggerChildren: 0.05 } },
            }}
          >
            {navItems.map((item) => (
              <motion.li key={item.id} variants={{ hidden: { opacity: 0, x: -18 }, show: { opacity: 1, x: 0 } }}>
                <SectionLink
                  to={item.id}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3.5 font-display ${
                    active === item.id ? "bg-white/8 text-white" : "text-mist"
                  }`}
                >
                  {item.label}
                  <Icon name="arrow" className="size-4" />
                </SectionLink>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
