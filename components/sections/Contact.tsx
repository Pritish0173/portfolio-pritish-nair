"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Icon, type IconName } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { profile } from "@/data/profile";

type Channel = { icon: IconName; label: string; value: string; href: string };

const channels: Channel[] = [
  ...(profile.email
    ? [{ icon: "mail" as const, label: "Email", value: profile.email, href: `mailto:${profile.email}` }]
    : []),
  { icon: "phone", label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
  { icon: "linkedin", label: "LinkedIn", value: "Connect with me", href: profile.linkedin },
];

const field =
  "w-full rounded-2xl border border-white/10 bg-ink/60 px-4 py-3 text-sm text-white transition placeholder:text-mist/50 focus:border-iris focus:ring-4 focus:ring-iris/15 focus:outline-none";

function CopyEmail() {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = window.setTimeout(() => setStatus("idle"), 2200);
    return () => clearTimeout(timer);
  }, [status]);

  const label = { idle: "Copy email address", copied: "Copied!", failed: "Couldn't copy" }[status];

  return (
    <button
      type="button"
      className="glass flex cursor-pointer items-center gap-2 overflow-hidden rounded-full px-5 py-3 text-sm font-medium transition-colors hover:border-iris/60"
      onClick={() =>
        navigator.clipboard.writeText(profile.email).then(
          () => setStatus("copied"),
          () => setStatus("failed"),
        )
      }
    >
      <Icon name={status === "copied" ? "check" : "copy"} className="size-4" />
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={status}
          aria-live="polite"
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -16, opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          {label}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

function MessageForm() {
  return (
    <form
      className="glass space-y-4 rounded-3xl p-6 sm:p-8"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const subject = encodeURIComponent(String(data.get("subject")));
        const body = encodeURIComponent(`${data.get("message")}\n\n— ${data.get("name")}`);
        window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm text-mist">
          <span className="mb-2 block">Your name</span>
          <input name="name" required autoComplete="name" placeholder="Your name" className={field} />
        </label>
        <label className="block text-sm text-mist">
          <span className="mb-2 block">Subject</span>
          <input name="subject" required placeholder="An opportunity" className={field} />
        </label>
      </div>
      <label className="block text-sm text-mist">
        <span className="mb-2 block">Message</span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Tell me a little about it…"
          className={`${field} resize-y`}
        />
      </label>
      <motion.button
        type="submit"
        whileHover={{ scale: 1.015 }}
        whileTap={{ scale: 0.98 }}
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-azure to-iris py-3.5 text-sm font-semibold shadow-lg shadow-iris/25"
      >
        Compose email
        <Icon name="arrow" className="size-4" />
      </motion.button>
      <p className="text-center text-xs text-mist/70">Opens your email app with the message filled in.</p>
    </form>
  );
}

/** Shown instead of the form while no contact email is configured. */
function LinkedInPanel() {
  return (
    <div className="glass flex h-full flex-col items-center justify-center rounded-3xl p-8 text-center">
      <span className="grid size-16 animate-float place-items-center rounded-3xl bg-gradient-to-br from-azure to-iris">
        <Icon name="linkedin" className="size-8" />
      </span>
      <h3 className="mt-6 font-display text-2xl font-semibold">Let&apos;s talk</h3>
      <p className="mt-3 max-w-sm text-mist">Send me a message on LinkedIn and tell me what you&apos;re working on.</p>
      <a
        href={profile.linkedin}
        target="_blank"
        rel="noreferrer"
        className="mt-7 flex items-center gap-2 rounded-full bg-gradient-to-r from-azure to-iris px-7 py-3.5 text-sm font-semibold shadow-lg shadow-iris/25 transition-transform hover:scale-105"
      >
        Message on LinkedIn
        <Icon name="arrow" className="size-4" />
      </a>
    </div>
  );
}

export default function Contact() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <SectionHeading
        eyebrow="Contact"
        title="Let's build something"
        accent="remarkable."
        description="Have a role, a project or a hard performance problem in mind? I'd love to hear about it."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr]">
        <div className="flex min-w-0 flex-col gap-4">
          {channels.map((channel, i) => (
            <Reveal key={channel.label} delay={i * 0.1} from="left">
              <a
                href={channel.href}
                {...(channel.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                className="block"
              >
                <SpotlightCard className="group flex items-center gap-4 p-5">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-azure/25 to-iris/25 text-azure transition-transform group-hover:scale-110">
                    <Icon name={channel.icon} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs text-mist">{channel.label}</span>
                    <span className="block truncate font-medium">{channel.value}</span>
                  </span>
                  <Icon
                    name="arrow"
                    className="size-5 shrink-0 -rotate-45 text-mist transition group-hover:rotate-0 group-hover:text-white"
                  />
                </SpotlightCard>
              </a>
            </Reveal>
          ))}
          {profile.email && (
            <Reveal delay={0.35}>
              <CopyEmail />
            </Reveal>
          )}
        </div>

        <Reveal from="right" className="min-w-0">
          {profile.email ? <MessageForm /> : <LinkedInPanel />}
        </Reveal>
      </div>
    </section>
  );
}
