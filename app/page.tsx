import { Background } from "@/components/background/Background";
import { CursorGlow } from "@/components/CursorGlow";
import { Footer } from "@/components/Footer";
import { LazySection } from "@/components/LazySection";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Hero } from "@/components/sections/Hero";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[120] rounded-full bg-white px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <Background />
      <CursorGlow />
      <ScrollProgress />
      <Navbar />

      <main id="main" className="overflow-x-clip">
        <Hero />
        <noscript>
          <p className="px-6 py-16 text-center">
            {profile.description}{" "}
            <a className="underline" href={profile.resume}>
              Read the full résumé (PDF)
            </a>
            .
          </p>
        </noscript>
        <LazySection id="about" minHeight={900} />
        <LazySection id="skills" minHeight={820} />
        <LazySection id="experience" minHeight={1300} />
        <LazySection id="highlights" minHeight={1100} />
        <LazySection id="education" minHeight={460} />
        <LazySection id="contact" minHeight={760} />
      </main>

      <Footer />
    </>
  );
}
