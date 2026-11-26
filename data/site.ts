/**
 * All portfolio content lives in this file. Edit it to change the site;
 * no component changes are needed.
 *
 * Missing content is marked TODO. Search this file for "TODO" to find it all.
 * Any text or link that starts with "TODO" shows on the page as a dashed
 * placeholder, so nothing unfinished can slip through unnoticed.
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
  /** Public demo. Leave it out when there isn't one. */
  liveUrl?: string;
  /** Public source code. Leave it out when the code is private. */
  repoUrl?: string;
  /**
   * For work you can't link to (company or client projects). Shows in place of the links
   * with a lock icon, e.g. "Private company project, no public demo".
   */
  privateNote?: string;
  /** WebP screenshot in public/projects/, shown at 16:10. With a `video`, it's the still frame. */
  image?: { src: string; alt: string };
  /**
   * Optional short silent clip (MP4, 5–10 seconds, 16:10) in public/projects/, e.g. "/projects/project-1.mp4".
   * It loops while on screen and has a pause button. The `image` shows until it plays, and instead of it
   * when the visitor prefers reduced motion or saves data.
   */
  video?: string;
};

export type Job = {
  company: string;
  /** Shown after the company, e.g. "Remote" or a city. */
  location?: string;
  title: string;
  start: string;
  end: string;
  /** Exactly two bullets, matching your CV. */
  bullets: [string, string];
};

export type Education = {
  /** Degree or course name. */
  title: string;
  school: string;
  /** Shown after the school, e.g. a city. */
  location?: string;
  /** Leave both out to show no dates. */
  start?: string;
  end?: string;
};

export type Site = {
  name: string;
  role: string;
  valueStatement: string;
  /** Your core technologies, shown as logos in the hero. Use names from `skills` so they get the same logos. */
  mainStack: string[];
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
  links: {
    email: string;
    github: string;
    linkedin: string;
    /** Optional. Shown in Contact only when set. */
    phone?: string;
  };
  about: string[];
  skills: SkillGroup[];
  projects: Project[];
  experience: Job[];
  education: Education[];
  contact: {
    availability: string;
  };
};

export const site: Site = {
  name: "Saif Eddine Romdhane",
  role: "Fullstack Web Developer",
  valueStatement:
    "I build web apps from the database to the interface and ship them to production in the cloud.",
  mainStack: ["JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Docker"],
  seoDescription:
    "Fullstack web developer in Monastir, Tunisia, with 4+ years shipping production apps in React, Next.js, TypeScript and Node.js. Open to remote roles.",
  location: { city: "Monastir", country: "Tunisia", countryCode: "TN" },
  availability: "Open to remote and international roles",

  // TODO: replace with your real domain (for example https://yourname.pages.dev).
  // It's used for canonical URLs, the sitemap, robots.txt and social cards.
  url: "https://example.com",
  lastUpdated: "2026-11-23",

  // TODO: once your CV is final, save it as public/cv.pdf. The "Download CV" button links here.
  cv: "/cv.pdf",

  links: {
    email: "saif.romdhane96@gmail.com",
    github: "https://github.com/saifEddineR",
    linkedin: "https://www.linkedin.com/in/saif-romdhane",
    // Optional: add `phone: "+216 …"` to show it in Contact. It's left out because public
    // pages and repos get scraped for phone numbers.
  },

  about: [
    "I’m a fullstack web developer with 4+ years of experience shipping production web apps for international clients and teams. I build frontends with React and Next.js and APIs with Node.js and Hono, and I’ve deployed them on Cloudflare (Pages, Workers, R2), Vercel and Heroku.",
    "A DevOps foundation in Docker, Kubernetes, CI/CD and Linux lets me own a project from commit to production. I’m comfortable in fully remote teams, where I review code and help split up the work.",
  ],

  skills: [
    {
      name: "Frontend",
      items: ["JavaScript", "TypeScript", "React", "Next.js", "Vue.js", "Redux", "HTML & CSS", "Tailwind CSS", "MUI", "Ant Design"],
    },
    {
      name: "Backend",
      items: ["Node.js", "Express.js", "Hono", "REST APIs", "Authentication"],
    },
    {
      name: "Databases",
      items: ["PostgreSQL", "Supabase", "MongoDB", "MySQL", "Elasticsearch"],
    },
    {
      name: "DevOps",
      items: [
        "Linux",
        "Docker",
        "Docker Compose",
        "Kubernetes",
        "GitLab CI",
        "Jenkins",
        "Nginx",
        "Cloudflare Pages & Workers",
        "Cloudflare R2",
        "Vercel",
        "Heroku",
      ],
    },
  ],

  // TODO: add 3–4 projects (your CV doesn't list any yet). For each one:
  // - Screenshot: save a WebP at public/projects/<name>.webp (1600×1000 works well), then set
  //   image: { src: "/projects/<name>.webp", alt: "What the screenshot shows" }.
  // - Clip (optional, one or two projects at most): save an MP4 at public/projects/<name>.mp4 and set
  //   video: "/projects/<name>.mp4". Keep the screenshot too: it's the still frame. See README.
  // - Links: set liveUrl and/or repoUrl for public work. For private work, delete both and set
  //   privateNote: "Private company project, no public demo" (or "Client project under NDA", etc.).
  projects: [
    {
      title: "Shop Store",
      summary:
        "An Arabic grocery delivery app (PWA) for a local supermarket, with views for customers, the merchant, drivers and order pickers.",
      role: "Main fullstack developer",
      // If there's no usage number to share, the test suite is a solid fallback:
      // "Covered by 760+ automated tests across unit, backend and end-to-end suites."
      outcome: "TODO: the result, e.g. launch date, active customers or orders per week",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Convex", "PWA"],
      privateNote: "Private company project, no public demo",
      image: {
        src: "/projects/shop-store.webp",
        alt: "The store's home page on desktop, with a product page and the shopping cart on two phones",
      },
    },
    {
      title: "RDW School",
      summary:
        "An Arabic learning platform for Saudi schools that connects schools, teachers, students and parents, with lessons, a points system and a built-in store.",
      role: "TODO: your role, e.g. fullstack developer",
      outcome: "TODO: the result, ideally with a number",
      tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "PWA"],
      privateNote: "Private company project, no public demo",
      image: {
        src: "/projects/rdw-school.webp",
        alt: "The platform's Arabic landing page on desktop, with the admin dashboard and school list on two phones",
      },
    },
    {
      title: "GymOS",
      summary:
        "A training guide for gyms: members scan their gym's QR code, answer a few questions and get workouts that fit its machines, in French, English or Arabic.",
      role: "Sole developer",
      outcome: "TODO: the result, ideally with a number",
      tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "PWA"],
      // Your own project, so links are worth adding once it's deployed and pushed.
      // If it stays private, delete both and set privateNote instead.
      liveUrl: "TODO: live demo URL",
      repoUrl: "TODO: GitHub repo URL",
      image: {
        src: "/projects/gymos.webp",
        alt: "GymOS landing page on desktop, with the workout finder and muscle-group picker on two phones",
      },
    },
    {
      title: "Shukak",
      summary:
        "A real estate platform for the Saudi market: a public site to search properties with filters and on a map, an admin dashboard and an API on Cloudflare Workers.",
      role: "Built the public site and API; co-developed the admin dashboard",
      outcome: "TODO: the result, ideally with a number",
      tags: ["Next.js", "TypeScript", "Redux", "Hono", "Cloudflare Workers", "Supabase"],
      privateNote: "Private company project, no public demo",
      image: {
        src: "/projects/shukak.webp",
        alt: "Shukak property search page on desktop, with the map and About page on two phones",
      },
    },
    {
      title: "SSTLI LMS",
      summary:
        "A learning management system for a Saudi training institute: admissions, sections, attendance, grades, finance and administrative requests, with a dashboard for each role.",
      role: "Main fullstack developer",
      outcome: "TODO: the result, ideally with a number",
      tags: ["React", "TypeScript", "Vite", "Hono", "Cloudflare Workers", "Supabase"],
      privateNote: "Private client project, shown with demo data",
      image: {
        src: "/projects/sstli.webp",
        alt: "The institute's landing page on desktop, with the manager dashboard and finance overview on two phones",
      },
    },
  ],

  // Newest first.
  experience: [
    {
      company: "RoyaDigitalWorld",
      location: "Remote (Riyadh, KSA)",
      title: "Fullstack Web Developer",
      start: "Sep 2025",
      end: "Present",
      bullets: [
        "Build and ship production full-stack web applications in a fully remote team.",
        "Develop edge-deployed APIs with Hono on Cloudflare Workers, and frontends with Next.js and Supabase.",
      ],
    },
    {
      company: "Freelance",
      location: "Remote",
      title: "Fullstack Web Developer",
      start: "Aug 2024",
      end: "Jul 2025",
      bullets: [
        "Designed and delivered end-to-end web applications for independent clients, including REST APIs, authentication and databases.",
        "Deployed client projects globally on Cloudflare’s edge network (Pages and Workers).",
      ],
    },
    {
      company: "Sastec",
      location: "Sousse, Tunisia",
      title: "Fullstack Web Developer",
      start: "Sep 2022",
      end: "Jun 2024",
      bullets: [
        "Built a platform for uploading, controlling and manipulating video and audio content at scale, including its statistics and data visualization.",
        "Maintained Go (Gin/GORM) REST APIs on the ELK Stack, and led code reviews and task distribution across the team.",
      ],
    },
    {
      company: "Gomycode",
      location: "Sousse, Tunisia",
      title: "DevOps Instructor (part-time)",
      start: "Oct 2022",
      end: "Mar 2023",
      bullets: [
        "Delivered hands-on DevOps training on CI/CD, containers and Kubernetes with Docker, Jenkins and GitLab CI.",
        "Mentored students through real-world pipeline setups with automated quality gates in SonarQube.",
      ],
    },
    {
      company: "Gomycode",
      location: "Sousse, Tunisia",
      title: "Fullstack Web Instructor",
      start: "Apr 2021",
      end: "Sep 2022",
      bullets: [
        "Taught 100+ students to become professional web developers with the MERN stack.",
        "Built the curriculum (React, Redux, Node.js, Express, MongoDB) and led live debugging sessions and code reviews.",
      ],
    },
  ],

  // Newest first.
  education: [
    {
      title: "DevOps Bootcamp",
      school: "Gomycode",
      location: "Sousse, Tunisia",
      start: "Oct 2021",
      end: "Mar 2022",
    },
    {
      title: "Fullstack JavaScript Bootcamp",
      school: "Gomycode",
      location: "Sousse, Tunisia",
      start: "Oct 2020",
      end: "Mar 2021",
    },
    {
      title: "Bachelor’s Degree in Industrial Electricity",
      school: "ISET Sousse",
      location: "Tunisia",
      start: "2015",
      end: "2018",
    },
  ],

  contact: {
    availability: "Open to remote and international roles. Email is the quickest way to reach me.",
  },
};
