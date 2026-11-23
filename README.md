# Portfolio

A one-page portfolio built with Next.js (App Router), TypeScript and Tailwind CSS. It exports to plain static files, so it can be hosted for free on Cloudflare Pages or Vercel.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Edits show up as you save.

## Edit your content

All content lives in **`data/site.ts`**. You never need to touch a component to change text, projects, skills or links.

- Anything still missing is marked **`TODO`**. Search the file for `TODO`.
- Any text or link that starts with `TODO` shows on the page as a dashed placeholder, so you can see what's left.
- Lines marked **`DRAFT`** (value statement, About, availability) were written from your notes. Rewrite them in your own words.

| What | Where |
|---|---|
| Name, role, value statement, location, availability | `site.name`, `site.role`, `site.valueStatement`, `site.location`, `site.availability` |
| Email, GitHub, LinkedIn | `site.links` |
| About paragraphs | `site.about` (3–4 short sentences) |
| Skills | `site.skills`: four groups, one string per chip. List only what's on your CV. |
| Projects | `site.projects`: 3 or 4 entries (an even number keeps the grid balanced) |
| Experience | `site.experience`: newest first, exactly two bullets each |
| Contact form | `site.contact.formspreeId` (see below) |
| Live domain | `site.url`, used for SEO, the sitemap, robots.txt and social cards |

### Your CV

Save your CV as **`public/cv.pdf`**. The "Download CV" button links to it.

### Project screenshots

1. Take a screenshot of each project at about 1600×1000 (a 16:10 ratio).
2. Convert it to WebP, for example with `cwebp -q 80 shot.png -o project-1.webp` or [Squoosh](https://squoosh.app).
3. Save it in `public/projects/`.
4. In `data/site.ts`, add `image: { src: "/projects/project-1.webp", alt: "What the screenshot shows" }` to the project.

Screenshots lazy-load, and their 16:10 frame reserves the space so the layout doesn't shift. Because the site is a static export, images are served as-is, which is why they should already be WebP.

### Contact form (Formspree)

1. Create a free form at [formspree.io](https://formspree.io).
2. Copy the ID from its endpoint: `https://formspree.io/f/`**`abcdwxyz`**.
3. Set `site.contact.formspreeId` to that ID.

Until an ID is set, the form shows a note and its submit button stays disabled. Submissions arrive in your email. The form includes a hidden spam trap (`_gotcha`).

To use your own backend instead (for example a Cloudflare Worker), change the endpoint in `lib/content.ts` (`formEndpoint`). The form sends a `POST` with `name`, `email` and `message` as form data, and treats any 2xx response as success.

### Name, favicon and social card

The favicon (`/favicon.png`), Apple touch icon and Open Graph/Twitter image (`/og.png`) are generated at build time from your name, role and location in `data/site.ts`. There's nothing to update by hand.

## Check before you deploy

```bash
npm run lint
npm run build
```

`npm run build` writes the finished site to **`out/`**. To preview it exactly as it will be served:

```bash
python3 -m http.server 4173 --directory out
```

Then open http://localhost:4173.

## Deploy

### Cloudflare Pages

**From Git (recommended).** Push this folder to GitHub. In the Cloudflare dashboard, go to **Workers & Pages → Create → Pages → Connect to Git** and use these settings:

- Framework preset: **Next.js (Static HTML Export)**
- Build command: `npm run build`
- Build output directory: `out`

Every push to your main branch redeploys the site.

**From your machine:**

```bash
npm run build
```

```bash
npx wrangler pages deploy out --project-name=portfolio
```

### Vercel

Import the repository at [vercel.com/new](https://vercel.com/new). It detects Next.js and the static export automatically.

### After the first deploy

Set `site.url` in `data/site.ts` to your real domain and redeploy. Canonical URLs, the sitemap, robots.txt and social-card links all use it.

## Project structure

```
data/site.ts           all content (edit this)
DESIGN.md              design brief: palette, type, spacing, motion rules
app/layout.tsx         metadata (SEO, Open Graph, Twitter), font, theme provider
app/page.tsx           section order and JSON-LD Person schema
app/og.png/            social card, generated at build
app/favicon.png/       favicon, generated at build
app/sitemap.ts         sitemap.xml
app/robots.ts          robots.txt
components/            one file per section, plus header, footer and helpers
lib/content.ts         TODO detection, form endpoint, JSON-LD
```

## Libraries

Only four libraries are installed:

- **Next.js** with React, TypeScript and Tailwind CSS
- **next-themes** for dark mode. It follows the system setting until the visitor uses the toggle.
- **lucide-react** for icons. GitHub and LinkedIn logos are inline SVGs, because lucide no longer ships brand icons.
- **motion** for the scroll reveals, loaded through `LazyMotion` to keep the bundle small.

Fonts come from `next/font` (Archivo, self-hosted at build). All motion is turned off for visitors who set "reduce motion".
