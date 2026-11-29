"use client";

import { goToSection } from "@/lib/sections";

type Props = React.ComponentProps<"a"> & { to: string };

/** In-page link that loads lazy sections before scrolling to the target. */
export function SectionLink({ to, onClick, children, ...props }: Props) {
  return (
    <a
      {...props}
      href={`#${to}`}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        onClick?.(event);
        goToSection(to);
      }}
    >
      {children}
    </a>
  );
}
