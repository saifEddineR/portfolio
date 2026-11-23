import type { MetadataRoute } from "next";
import { site } from "@/data/site";

// Required for output: "export": generate this file once at build time.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${site.url}/`,
      lastModified: site.lastUpdated,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
