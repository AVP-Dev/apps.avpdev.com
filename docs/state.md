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

- The RU and EN NYX Vox carousels show five new previews: animated streaming and standard recording demos, followed by screenshots of the result and quick menu, engine settings, and dictation history.

- One scheduled workflow refreshes GitHub releases for every allowlisted project. Changes to the allowlist on main request a refresh immediately. Displayed release numbers come from GitHub tags. Pair Mailbox keeps a separate protocol label.

- NYX Vox installer buttons and version use the GitHub release snapshot in RU and EN. When the snapshot has no installers, the download button opens the latest release on GitHub. The bilingual app card, support, and privacy copy describe the actual behavior. Both FAQ locales cover dictation, installation, updates, permissions, offline use, API keys, and troubleshooting.

- Complete dark engineering visual system across `global.css`, `cards.css`, `detail.css`, and `responsive.css`.
- Modular AVP-Dev Apps SVG mark in header, footer, mark assets, and favicon.
- Rich home catalog page with lead NYX Vox interactive carousel, Talos and Pair Mailbox 2-column cards, Agent Starter Kit verification gates, bottom 4-column release/principles strip, and light contrast callout band.
- Localized product detail pages (`/[locale]/[slug].astro`) with interactive frame previews, 4-column capability cards, quick-start command blocks with copy buttons, grouped direct downloads, and expandable FAQ accordions.
- Fully verified with `bun run check` (0 errors) and `bun run build:static` (all 30 routes generated).
- Multi-page support & privacy architecture: global support directory (`/[locale]/support/`), individual product support pages (`/[locale]/[slug]/support/`), and individual product privacy pages (`/[locale]/[slug]/privacy/`).
- Unified interactive `PreviewCarousel` component with real screenshots across all 4 products (`nyx-vox`, `talos`, `pair-mailbox`, `agent-starter-kit`).
- Preview frames stay within the grid on narrow screens. The carousel and zoom dialog fit screenshots of different proportions without cropping.
- Header and footer updated with dedicated Support navigation and localized routes.

## 2026-12-02 · Product links and preview assets

- Product website links use the root `https://apps.avpdev.com/`; installation scripts remain direct GitHub raw links.
- The public ecosystem includes four curated product repositories and the `AVP-Dev/homebrew-apps` tap.
- Catalog screenshots are English-only on both locales. NYX Vox uses the English source captures, and the Agent Starter Kit structure preview uses English labels.

## 2026-12-02 · Dynamic catalog and screenshot previews

- The home catalog and latest-release list render from `listedProjects`; the list also respects the explicit `src/data/projects.json` allowlist.
- Screenshot carousels remain manual, expose localized controls and frame labels, support arrow-key navigation, and open a keyboard-dismissible image lightbox.
- The mobile site header keeps the brand, primary navigation, and locale switcher on one 56px row at 390px viewport width.

## 2026-12-03 · NYX Vox showcase
- Replaced the three NYX Vox carousel images with 2× renders of v1.7.1: live dictation, engine settings, and the result card. Updated captions in both locales.
- Confirmed the starting local revision matched GitHub main at 070e495. Verified frozen dependencies, Astro check, static and Docker builds, and carousel navigation and zoom on the RU and EN product pages.

## 2026-12-25 · Obol added
- Added `AVP-Dev/obol` to `src/data/projects.json`, curated bilingual product/support/privacy copy in `src/data/projects/obol.ts`, and synced `src/data/github-snapshot.json` (5 public repositories).
- Added the `Self-hosted apps` / `Self-hosted сервисы` category to `src/data/project-types.ts` and `src/data/projects.ts`, plus the support directory subtitle in `src/pages/[locale]/support.astro`.
- Bundled local Obol icon (`public/assets/obol-icon.svg`) and 6 README screenshots (`public/images/shots/obol/`).
- Verified `bun run check` (0 errors, 0 warnings) and `bun run build:static` (36 pages generated).
