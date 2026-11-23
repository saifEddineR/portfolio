import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export to `out/`, deployable on Cloudflare Pages, Vercel or any static host.
  output: "export",
  // The default image optimizer needs a server. Images are served as-is,
  // so add screenshots already in WebP (see README).
  images: { unoptimized: true },
  // Cache Components is off: it adds nothing to a fully static site, and it
  // blocks the `dynamic = "force-static"` that sitemap.ts and robots.ts need for export.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
