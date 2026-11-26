# Design brief

**Direction: "Harbour light".** A quiet, precise, left-aligned page that reads like a well-kept working document. A recruiter scanning for 10 seconds sees name, role, location, availability and the CV button on the first screen, with nothing in the way.

The look takes its cues from two places in the subject's world:

- **The Monastir coast.** Whitewashed light, and the blue of Tunisian doors and shutters as the single accent.
- **An engineer's precision.** A strict grid, one shared left edge, tabular figures for dates, and no ornament that doesn't carry information.

**The one bold move** is the name, set large in Archivo at an expanded width. Everything else stays quiet.

**At-a-glance expertise.** The hero shows the main stack as labelled tech logos in their brand colors, so a recruiter recognises the profile before reading a word. The same logos mark every skill chip.

## Palette

One accent color. Everything else is neutral gray with a slight cool tint.

| Token | Light | Dark | Use |
|---|---|---|---|
| `bg` | `#F6F7F7` whitewash | `#0E141B` night harbour | Page background |
| `surface` | `#FFFFFF` | `#151C24` | Screenshot frames, chips, form fields |
| `ink` | `#15191D` | `#E6E9EC` | Headings and body text |
| `muted` | `#56606A` | `#9AA4AE` | Secondary text (6.0:1 light, 7.3:1 dark) |
| `line` | `#DDE1E4` | `#26303A` | Dividers and chip borders (decorative only) |
| `field` | `#868F98` | `#6B7682` | Input and button borders (3:1 or more against surface) |
| `accent` | `#1B5CA8` Tunisian blue | `#7DB0F2` | Primary button, links on hover, focus ring, timeline dots |

Accent contrast: 6.2:1 on `bg` in light mode, 7.4:1 in dark mode. Text on an accent fill is 6.6:1 (white) in light mode and 8.4:1 (`#0A1424`) in dark mode. Every text pair meets WCAG AA.

## Type

**Archivo** is the only typeface. It's a variable font with weight and width axes, loaded through `next/font`.

| Role | Size / line-height | Weight | Notes |
|---|---|---|---|
| Name (display) | `clamp(3rem, 8.5vw, 6.75rem)` / 0.95 | 720 | Width 118, tracking −0.025em. The only expanded text. |
| Section title (h2) | 1.75rem / 1.2 | 600 | Sentence case |
| Item title (h3) | 1.25rem / 1.3 | 600 | |
| Lead | 1.25rem / 1.5 | 400 | Hero statement, About |
| Body | 1.0625rem (17px) / 1.6 | 400 | Max 65 characters per line |
| Small | 0.875rem / 1.45 | 400–500 | Labels, chips, dates (tabular figures) |

Rules: sentence case everywhere. No all-caps labels, no eyebrow text above headings, no monospace "data" labels.

## Spacing

4px base. The scale is **4, 8, 12, 16, 24, 32, 48, 72, 112**.

- Section padding is 72 on mobile and 112 on desktop.
- The side gutter is 20 on mobile and 32 from 768px up.
- The max content width is **1100px**.

## Layout

```
┌──────────────────────────────────────────────────────────────┐
│ Saif Romdhane            About Skills Projects Experience  ◐ │ sticky, solid bg, hairline
├──────────────────────────────────────────────────────────────┤
│ SAIF                                                         │
│ ROMDHANE                (expanded, heavy, left)              │
│ Fullstack Web Developer                                      │
│ One-line value statement in muted lead text                  │
│ [Download CV] [View projects] [Contact]  | GH IN             │
│ ──────────────────────────────                               │
│ Based in              Availability                           │
│ Monastir, Tunisia     Remote and international               │
├───────────────┬──────────────────────────────────────────────┤
│ About         │ 3–4 sentences, 65ch max                      │
├───────────────┼──────────────────────────────────────────────┤
│ Skills        │ Frontend      Backend                        │
│               │ [chip][chip]  [chip][chip]                   │
├───────────────┼──────────────────────────────────────────────┤
│ Projects      │ ┌screenshot┐  ┌screenshot┐                   │
│               │ Title         Title                          │
│               │ Role/Outcome  Role/Outcome                   │
├───────────────┼──────────────────────────────────────────────┤
│ Experience    │ ● dates / title at company / 2 bullets       │
├───────────────┼──────────────────────────────────────────────┤
│ Contact       │ email (large) + links │ form                 │
└───────────────┴──────────────────────────────────────────────┘
```

- **Desktop (1024px and up).** A 12-column grid. Section titles sit in columns 1–3 and content in columns 4–12, so every section shares one left content edge.
- **Below 1024px.** Titles stack above content in a single column.
- **Alignment.** Everything is left aligned. Nothing is centered except icons inside buttons.

## Motion rules

Motion level is **balanced**: the page should feel alive, but content is always readable at once.

- **Name.** Each letter rises out of a mask, 32ms apart, over 900ms with `cubic-bezier(.22, 1, .36, 1)`. This is pure CSS, so it plays at first paint.
- **Hero copy.** Role, statement, the main-stack logos (one after another), the CV action and the facts follow, starting at 380ms (700ms each, same curve). The copy drifts up slightly as the hero scrolls away.
- **Section titles.** Each line rises out of a mask (GSAP SplitText) when the title is 12% from the bottom of the viewport. Plays once.
- **Content.** Blocks fade up 28px in small staggered groups (ScrollTrigger.batch), 800ms. Plays once.
- **Scroll-linked.** Project screenshots drift ±5% inside their frames. The experience timeline draws down in accent blue as you read it.
- **Project clips.** Muted loops that play only while at least half on screen and pause when scrolled away. The visitor's pause or play choice sticks. With reduced motion or Save-Data they never start by themselves.
- **Pointer.** The Download CV button, social icons and the contact email lean toward the cursor (magnetic, fine pointers only).
- **Hover.** Color and underline changes take 150ms. A project screenshot scales to 1.03 over 500ms, and its frame border darkens.
- **Allowed properties.** Only opacity and transform. No particles, custom cursor, scroll-jacking or loading screen.
- **Reduced motion.** With `prefers-reduced-motion: reduce`, every animation is off and content shows immediately.
- **No JavaScript.** Nothing is hidden waiting for JS. The name and hero copy still play their CSS entrance.

## Components

- **Buttons.** 44px tall with 8px radius. *Download CV* is the only button in the hero (the navbar covers navigation); it's filled with the accent.
- **Chips.** 1px `line` border, 6px radius, 14px text, `surface` fill, with a 16px tech logo. They aren't interactive, so they have no hover state.
- **Main-stack pills (hero).** Like chips but a step up: 8px radius, 15px medium text, 18px logo.
- **Tech logos.** From simple-icons, in brand colors. Near-black logos (Next.js, Express, Vercel) switch to the ink color so they show in dark mode; very light ones (JavaScript, React, Linux) are darkened slightly on the light page. Concepts without a brand (REST APIs, Authentication) and Heroku use muted line icons.
- **Screenshot frame.** 1px `line` border, 10px radius, 16:10 ratio. No shadow.
- **Project clip.** An optional short silent MP4 in the same frame, over its screenshot (the still frame). It fades in once it starts playing. A 44px pause/play button sits 12px from the frame's bottom-right corner: solid `surface` fill, 1px `line` border, `ink` icon, and a `field` border on hover.
- **Private note.** For work with no public link. A lock icon and muted body text (for example "Private company project, no public demo") sit where the project links would be.
- **Focus.** A 2px accent outline with a 3px offset on every interactive element.

## Defaults rejected after review

- **Monospace labels for dates and tags.** Replaced with Archivo tabular figures.
- **Numbered section markers (01 / 02).** The sections aren't a sequence. Only the experience timeline is ordered, and it uses dates.
- **Warm cream background with a clay accent.** Replaced with a cool whitewash and the Tunisian blue tied to the location.
- **Identical boxed cards with soft shadows.** Projects are open compositions instead: a framed screenshot plus text, with no card box.
- **Frosted-glass sticky header.** Replaced with a solid background and a hairline border.
- **3D hero, particle fields, custom cursors.** A three.js sea was tried and removed: it didn't earn its place. Expertise logos make the hero informative instead of decorative.
- **Template chrome.** No all-caps eyebrows, no "A · B · C" meta strings, and no arrows appended to button text.
