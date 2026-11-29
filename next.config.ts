import type { NextConfig } from "next";

// GitHub Pages only serves static files, under /<repository-name>/ for project
// sites. The deploy workflow sets both variables; other hosts leave them unset.
const isGitHubPages = process.env.DEPLOY_TARGET === "github-pages";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: isGitHubPages ? "export" : undefined,
  basePath,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
    // The image optimizer needs a server, which static hosting doesn't have.
    unoptimized: isGitHubPages,
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
