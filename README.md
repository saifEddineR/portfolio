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

| What | Where |
|---|---|
| Name, role, value statement, location, availability | `site.name`, `site.role`, `site.valueStatement`, `site.location`, `site.availability` |
| Email, GitHub, LinkedIn, phone (optional, off by default) | `site.links` |
| About paragraphs | `site.about` (3–4 short sentences) |
| Skills | `site.skills`: four groups, one string per chip. List only what's on your CV. |
| Projects | `site.projects`: 3 or 4 entries (an even number keeps the grid balanced). Each takes a screenshot, an optional clip, and either links or a `privateNote`. |
| Experience | `site.experience`: newest first, exactly two bullets each |
| Education | `site.education`: newest first. Leave out `start` and `end` to hide an entry's dates. |
| Contact availability line | `site.contact.availability` |
| Live domain | `site.url`, used for SEO, the sitemap, robots.txt and social cards |

### Your CV

Save your CV as **`public/cv.pdf`**. The "Download CV" button links to it.

### Project screenshots

1. Take a screenshot of each project at about 1600×1000 (a 16:10 ratio).
2. Convert it to WebP, for example with `cwebp -q 80 shot.png -o project-1.webp` or [Squoosh](https://squoosh.app).
3. Save it in `public/projects/`.
4. In `data/site.ts`, add `image: { src: "/projects/project-1.webp", alt: "What the screenshot shows" }` to the project.

Screenshots lazy-load, and their 16:10 frame reserves the space so the layout doesn't shift. Because the site is a static export, images are served as-is, which is why they should already be WebP.

### Project clips (optional)

A short silent clip suits a project where movement is the point, such as a dashboard or an editor. Use one on one or two projects at most. A clip plays on a loop only while it's on screen, has a pause button, and downloads nothing until it's first scrolled into view. Visitors who prefer reduced motion or save data see the screenshot until they press play.

1. Screen-record 5–10 seconds of the app. Use demo data, not real users.
2. Trim it, crop it to 16:10, drop the audio and compress it for the web:

   ```bash
   ffmpeg -ss 0 -t 8 -i recording.mp4 -an -vf "crop='min(iw,ih*16/10)':'min(ih,iw*10/16)',scale=1280:800,fps=30" -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -movflags +faststart public/projects/project-1.mp4
   ```

   `-ss` is where to start and `-t` how many seconds to keep. Aim for under 2 MB, and raise `-crf` (to 30 or 32) if it's bigger.
3. Use the clip's first frame as the screenshot, so the switch from still to video is seamless:

   ```bash
   ffmpeg -i public/projects/project-1.mp4 -frames:v 1 -c:v libwebp -quality 80 public/projects/project-1.webp
   ```

4. In `data/site.ts`, set `video: "/projects/project-1.mp4"` and keep the `image` from step 3.

### Private projects

For company or client work you can't link to, leave out `liveUrl` and `repoUrl` and set `privateNote` instead, for example `"Private company project, no public demo"`. It shows with a lock icon where the links would be. The screenshot, summary, role and outcome then carry the project.

Before you publish screenshots or clips of someone else's product:

- Capture a staging or demo account with fake data.
- Blur or crop out client names, logos and real user details.
- Check that the company is fine with you showing it.

### Contact

The Contact section shows your email as its headline, then LinkedIn, GitHub and your location. There's no form, so there's nothing to configure.

Your phone number is in `site.links.phone` but commented out, because public pages get scraped for phone numbers. Uncomment it to show it.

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
lib/content.ts         TODO detection, initials, JSON-LD
```

## Libraries

- **Next.js** with React, TypeScript and Tailwind CSS.
- **next-themes** for dark mode. It follows the system setting until the visitor uses the toggle.
- **lucide-react** for icons. GitHub and LinkedIn logos are inline SVGs, because lucide no longer ships brand icons.
- **gsap** and **@gsap/react** for scroll and pointer animation (ScrollTrigger and SplitText, both free).
- **simple-icons** for the tech logos (rendered as inline SVG at build time, so no extra JavaScript).

Fonts come from `next/font` (Archivo, self-hosted at build).

## Motion

- **`components/motion-root.tsx`** holds every GSAP animation. Section components opt in with data attributes (`data-reveal`, `data-split`, `data-parallax`, `data-magnetic` and others). The full list is at the top of that file.
- **Reduced motion.** Visitors with "reduce motion" turned on get no animation at all.

## Tech logos

Skill chips, project tags and the hero's main stack show a logo for each technology. The logos come from `components/tech-icon.tsx`, which maps skill names to logos.

- **Main stack.** Change the hero row with `site.mainStack` in `data/site.ts`. Use names from `skills`.
- **A new skill without a logo.** It shows as text only. To give it a logo, import its `si…` icon from `simple-icons` in `tech-icon.tsx` and add the name to `brands`. Browse names at [simpleicons.org](https://simpleicons.org).
