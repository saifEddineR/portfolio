/**
 * All portfolio content lives in this file. Edit it to change the site;
 * no component changes are needed.
 *
 * Missing content is marked TODO. Search this file for "TODO" to find it all.
 * Any text or link that starts with "TODO" shows on the page as a dashed
 * placeholder, so nothing unfinished can slip through unnoticed.
 *
 * Lines marked DRAFT were written from your notes. Rewrite them in your own words.
 */

export type SkillGroup = {
  name: string;
  items: string[];
};

export type Project = {
  title: string;
  /** One line: what it does. */
  summary: string;
  /** Your role on the project. */
  role: string;
  /** The result. A number helps (users, speed, time saved). */
  outcome: string;
  tags: string[];
  liveUrl: string;
  repoUrl: string;
  /** WebP screenshot in public/projects/, shown at 16:10. */
  image?: { src: string; alt: string };
};

export type Job = {
  company: string;
  title: string;
  start: string;
  end: string;
  /** Exactly two bullets, matching your CV. */
  bullets: [string, string];
};

export type Site = {
  name: string;
  role: string;
  valueStatement: string;
  /** Used for the meta description and social cards (about 150 characters). */
  seoDescription: string;
  location: { city: string; country: string; countryCode: string };
  availability: string;
  /** Your live domain, without a trailing slash. */
  url: string;
  /** Date of the last content update (YYYY-MM-DD), used in the sitemap. */
  lastUpdated: string;
  /** Path to your CV inside public/. */
  cv: string;
  links: { email: string; github: string; linkedin: string };
  about: string[];
  skills: SkillGroup[];
  projects: Project[];
  experience: Job[];
  contact: {
    availability: string;
    /** The ID from your Formspree form URL: https://formspree.io/f/<this-part>. */
    formspreeId: string;
  };
};

export const site: Site = {
  // TODO: confirm your name as you want it shown. It was taken from your account.
  name: "Saif Romdhane",
  role: "Fullstack Web Developer",
  // DRAFT
  valueStatement:
    "I build web apps from the database to the interface and deploy them on Cloudflare’s edge network.",
  // DRAFT
  seoDescription:
    "Fullstack web developer in Monastir, Tunisia. I build web apps end to end and deploy them on Cloudflare. Open to remote and international roles.",
  location: { city: "Monastir", country: "Tunisia", countryCode: "TN" },
  availability: "Open to remote and international roles",

  // TODO: replace with your real domain (for example https://yourname.pages.dev).
  // It's used for canonical URLs, the sitemap, robots.txt and social cards.
  url: "https://example.com",
  lastUpdated: "2026-11-23",

  // TODO: add your CV as public/cv.pdf. The "Download CV" button links here.
  cv: "/cv.pdf",

  links: {
    email: "TODO: your email address",
    github: "TODO: https://github.com/your-username",
    linkedin: "TODO: https://www.linkedin.com/in/your-profile",
  },

  // DRAFT: written from your notes. Check every claim and rewrite in your own words.
  about: [
    "I’m a fullstack web developer. I work across the interface, the API and the database, and I take features all the way to production.",
    "I deploy to the edge on Cloudflare, so the apps I ship load quickly wherever their users are. A DevOps foundation means I can also set up the pipelines and environments my code runs on.",
    "My background is in electrical engineering, which is where I learned to work methodically and think about whole systems.",
  ],

  // TODO: list only the skills on your CV. One string per chip.
  skills: [
    { name: "Frontend", items: ["TODO: frontend skills from your CV"] },
    { name: "Backend", items: ["TODO: backend skills from your CV"] },
    { name: "Databases", items: ["TODO: databases from your CV"] },
    { name: "DevOps", items: ["TODO: DevOps tools from your CV"] },
  ],

  // TODO: add 3–4 projects. For each screenshot, save a WebP at
  // public/projects/<name>.webp (1600×1000 works well), then set
  // image: { src: "/projects/<name>.webp", alt: "What the screenshot shows" }.
  projects: [
    {
      title: "TODO: Project 1 name",
      summary: "TODO: what it does, in one line",
      role: "TODO: your role, e.g. sole developer",
      outcome: "TODO: the result, ideally with a number",
      tags: ["TODO: tech used"],
      liveUrl: "TODO: live demo URL",
      repoUrl: "TODO: GitHub repo URL",
    },
    {
      title: "TODO: Project 2 name",
      summary: "TODO: what it does, in one line",
      role: "TODO: your role",
      outcome: "TODO: the result, ideally with a number",
      tags: ["TODO: tech used"],
      liveUrl: "TODO: live demo URL",
      repoUrl: "TODO: GitHub repo URL",
    },
    {
      title: "TODO: Project 3 name",
      summary: "TODO: what it does, in one line",
      role: "TODO: your role",
      outcome: "TODO: the result, ideally with a number",
      tags: ["TODO: tech used"],
      liveUrl: "TODO: live demo URL",
      repoUrl: "TODO: GitHub repo URL",
    },
  ],

  // TODO: match your CV. Newest first.
  experience: [
    {
      company: "TODO: Company",
      title: "TODO: Job title",
      start: "TODO: Start, e.g. Mar 2024",
      end: "TODO: End, or Present",
      bullets: ["TODO: first achievement from your CV", "TODO: second achievement from your CV"],
    },
    {
      company: "TODO: Company",
      title: "TODO: Job title",
      start: "TODO: Start",
      end: "TODO: End",
      bullets: ["TODO: first achievement from your CV", "TODO: second achievement from your CV"],
    },
  ],

  contact: {
    // DRAFT
    availability: "Open to remote and international roles. Email is the quickest way to reach me.",
    formspreeId: "TODO: your Formspree form ID",
  },
};
