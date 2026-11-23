@AGENTS.md

- All site content lives in `data/site.ts`. Components read from it, so don't hard-code copy in components.
- Design tokens and rules are in `DESIGN.md`. Follow them for any visual change.
- The site is a static export (`output: "export"`), so server-only features (Server Actions, route handlers that read the request, the default image optimizer) aren't available.
