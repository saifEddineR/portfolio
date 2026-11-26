import { Cloud, KeyRound, Network, type LucideIcon } from "lucide-react";
import type { CSSProperties } from "react";
import {
  siAntdesign,
  siCloudflare,
  siCloudflareworkers,
  siConvex,
  siDocker,
  siElasticsearch,
  siExpress,
  siGitlab,
  siHono,
  siHtml5,
  siJavascript,
  siJenkins,
  siKubernetes,
  siLinux,
  siMongodb,
  siMui,
  siMysql,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siPostgresql,
  siPwa,
  siReact,
  siRedux,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  siVite,
  siVuedotjs,
  type SimpleIcon,
} from "simple-icons";

/**
 * Logos for the skill names used in data/site.ts. Brand marks come from
 * simple-icons (rendered as inline SVG at build time, so no client JS).
 * To give a new skill a logo, import its `si…` icon and add the name here.
 */
const brands: Record<string, SimpleIcon> = {
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  React: siReact,
  "Next.js": siNextdotjs,
  "Vue.js": siVuedotjs,
  Redux: siRedux,
  "HTML & CSS": siHtml5,
  "Tailwind CSS": siTailwindcss,
  MUI: siMui,
  "Ant Design": siAntdesign,
  "Node.js": siNodedotjs,
  "Express.js": siExpress,
  Hono: siHono,
  PostgreSQL: siPostgresql,
  Supabase: siSupabase,
  Convex: siConvex,
  MongoDB: siMongodb,
  MySQL: siMysql,
  Elasticsearch: siElasticsearch,
  Linux: siLinux,
  Docker: siDocker,
  "Docker Compose": siDocker,
  Kubernetes: siKubernetes,
  "GitLab CI": siGitlab,
  Jenkins: siJenkins,
  Nginx: siNginx,
  Cloudflare: siCloudflare,
  "Cloudflare Pages & Workers": siCloudflareworkers,
  "Cloudflare Workers": siCloudflareworkers,
  "Cloudflare R2": siCloudflare,
  Vercel: siVercel,
  PWA: siPwa,
  Vite: siVite,
};

/** Concepts without a brand, and brands simple-icons no longer ships. */
const glyphs: Record<string, LucideIcon> = {
  "REST APIs": Network,
  Authentication: KeyRound,
  Heroku: Cloud,
};

/** WCAG relative luminance of a 6-digit hex color. */
function luminance(hex: string): number {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * The logo for a skill in its brand color, or nothing if there isn't one.
 * Decorative: the skill name is always written next to it.
 */
export function TechIcon({ name, className = "size-4" }: { name: string; className?: string }) {
  const brand = brands[name];
  if (brand) {
    const lum = luminance(brand.hex);
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
        className={`tech-icon ${className}`}
        style={{ "--brand": `#${brand.hex}` } as CSSProperties}
        // Near-black and very light logos get theme-aware colors in globals.css.
        data-tone={lum < 0.1 ? "dark" : lum > 0.55 ? "light" : undefined}
      >
        <path d={brand.path} />
      </svg>
    );
  }

  const Glyph = glyphs[name];
  return Glyph ? <Glyph aria-hidden="true" className={`tech-icon tech-icon-glyph ${className}`} /> : null;
}
