# Project State

**Current stage:** Design system transfer from Google Stitch completed.

## Agreed

- Domain: `https://apps.avpdev.com/`.
- Independent site and visual assets; Disciplined Dark Engineering theme (`#131617` surface, `#1A1E20` cards, `#2A3033` borders, `#7DD3FC` and `#F87171` accents).
- Astro 7+, TypeScript 6, Bun 1.4+, static output, Docker multi-stage build, Compose YAML, Caddy.
- Self-hosted local fonts via `@fontsource`: Wix Madefor Display, PT Sans, PT Mono. Zero third-party runtime CDN dependencies.
- RU and EN with prefixed routes (`/ru/`, `/en/`). `/` redirects to `/ru/`.
- Curated 4 public projects: `AVP-Dev/nyx-vox`, `AVP-Dev/talos`, `AVP-Dev/pair-mailbox`, and `AVP-Dev/agent-starter-kit`.
- GitHub metadata and Releases refreshed with `scripts/sync-github.ts`; hand-authored product copy remains bilingual and curated.

## Implemented

- Complete dark engineering visual system across `global.css`, `cards.css`, `detail.css`, and `responsive.css`.
- Modular AVP-Dev Apps SVG mark in header, footer, mark assets, and favicon.
- Rich home catalog page with lead NYX Vox interactive carousel, Talos and Pair Mailbox 2-column cards, Agent Starter Kit verification gates, bottom 4-column release/principles strip, and light contrast callout band.
- Localized product detail pages (`/[locale]/[slug].astro`) with interactive frame previews, 4-column capability cards, quick-start command blocks with copy buttons, grouped direct downloads, and expandable FAQ accordions.
- Fully verified with `bun run check` (0 errors) and `bun run build:static` (all 12 routes generated).
