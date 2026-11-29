import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, Sora } from "next/font/google";
import { Providers } from "@/components/Providers";
import { profile } from "@/data/profile";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const title = `${profile.name} — ${profile.title}`;

export const metadata: Metadata = {
  // Origin only: Next.js already adds the base path to generated asset links.
  metadataBase: new URL(new URL(siteUrl).origin),
  title,
  description: profile.description,
  keywords: [profile.name, "Full Stack Developer", "React", "Next.js", "TypeScript", "Node.js", "Front End Developer"],
  authors: [{ name: profile.name, url: profile.linkedin }],
  alternates: { canonical: `${siteUrl}/` },
  openGraph: { title, description: profile.description, url: `${siteUrl}/`, siteName: profile.name, type: "website" },
  twitter: { card: "summary_large_image", title, description: profile.description },
};

export const viewport: Viewport = {
  themeColor: "#05060b",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.currentRole,
  description: profile.description,
  url: siteUrl,
  worksFor: { "@type": "Organization", name: profile.company },
  sameAs: [profile.linkedin],
  knowsAbout: ["React", "Next.js", "TypeScript", "JavaScript", "Node.js", "Express.js", "MongoDB"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable} ${instrument.variable}`}>
      <body className="font-sans antialiased">
        {/* Without JavaScript, never hide content behind the loader or entrance animations. */}
        <noscript>
          <style>{`.preloader{display:none!important}[data-reveal]{opacity:1!important;transform:none!important;filter:none!important}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
