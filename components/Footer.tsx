"use client";

import { SectionLink } from "@/components/SectionLink";
import { Icon } from "@/components/ui/Icons";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-white/8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-6 py-8 text-sm text-mist sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with Next.js &amp; Motion.
        </p>
        <SectionLink to="home" className="group flex items-center gap-2 transition-colors hover:text-white">
          Back to top
          <span className="glass btn-ring grid size-9 place-items-center rounded-full">
            <Icon name="up" className="size-4 transition-transform duration-700 ease-out group-hover:-translate-y-0.5" />
          </span>
        </SectionLink>
      </div>
    </footer>
  );
}
