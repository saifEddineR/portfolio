import { site } from "@/data/site";

/** True for content that hasn't been filled in yet (empty, or starting with "TODO"). */
export function isTodo(value: string | undefined | null): boolean {
  return !value || value.trimStart().startsWith("TODO");
}

/** First and last initials: "Saif Eddine Romdhane" → "SR". */
export function initials(name: string): string {
  const parts = name.split(/\s+/).filter(Boolean);
  const letters = parts.length > 1 ? [parts[0], parts[parts.length - 1]] : parts;
  return letters.map((part) => part[0]?.toUpperCase()).join("");
}

export const pageTitle = `${site.name} – ${site.role}`;

export const socialImageAlt = `${site.name}, ${site.role}`;

/** schema.org Person, rendered as JSON-LD on the home page. */
export function personJsonLd() {
  const sameAs = [site.links.github, site.links.linkedin].filter((url) => !isTodo(url));
  const knowsAbout = site.skills.flatMap((group) => group.items).filter((item) => !isTodo(item));

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    url: site.url,
    description: site.seoDescription,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.city,
      addressCountry: site.location.countryCode,
    },
    ...(isTodo(site.links.email) ? {} : { email: `mailto:${site.links.email}` }),
    ...(site.links.phone ? { telephone: site.links.phone } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    ...(knowsAbout.length ? { knowsAbout } : {}),
  };
}
