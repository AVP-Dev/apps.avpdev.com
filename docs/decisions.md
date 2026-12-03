# Architecture Decision Records

## ADR-001 — Independent static directory

**Status:** Accepted

**Context:** The main AVP-Dev website has its own portfolio and blog visual identity. The project directory must be deployable and maintainable separately.

**Decision:** Build a dedicated Astro static site at `apps.avpdev.com`, with local fonts, logo, icon, styles, and social images. Reuse only proven SEO conventions such as explicit RU/EN URLs, canonical URLs, `hreflang`, sitemap, and structured metadata.

**Invariants:** No visual/runtime dependency on `avpdev.com`; no server-side application runtime or database.

**Consequences:** Independent branding and deployment; editorial content must be intentionally maintained in the hub.

## ADR-002 — Curated GitHub allowlist and generated public facts

**Status:** Accepted

**Context:** The directory should reflect GitHub updates automatically while excluding private, experimental, or unpublished projects.

**Decision:** Keep an explicit list of public repositories. Hourly GitHub Actions syncs repository facts and the latest public Release into an atomically replaced JSON snapshot. Editorial RU/EN copy remains in the site repository.

**Invariants:** No repository-wide discovery; private or unavailable repositories are omitted from a complete snapshot; failed sync never overwrites the last good snapshot; no GitHub API calls at visitor request time.

**Consequences:** Stars, language, license, pushed date, release version, and release assets refresh automatically. New projects require an intentional allowlist and editorial entry.

## ADR-003 — Locale URL structure

**Status:** Accepted

**Context:** Russian is the default language; both language variants need stable SEO identity and direct links.

**Decision:** Use `/ru/` and `/en/` prefixes for all pages. `/` detects the browser's preferred supported language and redirects to `/en/` or `/ru/`, falling back to Russian. The language control keeps the page slug when switching locale.

**Invariants:** Each localized page has its own canonical; `hreflang` pairs only equivalent pages; `x-default` points to Russian.

**Consequences:** Predictable shared links and explicit indexing, with a browser-language redirect only at the unprefixed root path.

## ADR-004 — Disciplined Dark Engineering design system and catalog composition

**Status:** Accepted

**Context:** The visual identity and catalog were designed in Google Stitch (`stitch_avp_dev_apps_hub`) with a disciplined dark developer-tool aesthetic, strict typography, direct command/download interactions, and an approved 4-product catalog.

**Decision:**
- Adopt the **Disciplined Dark Engineering** system: deep slate surfaces (`#131617`), elevated cards (`#1A1E20`), 1px borders (`#2A3033`), modular AVP-Dev brand mark, and self-hosted fonts (`Wix Madefor Display`, `PT Sans`, `PT Mono`) via `@fontsource`.
- Curate exactly 4 products: `AVP-Dev/nyx-vox`, `AVP-Dev/talos`, `AVP-Dev/pair-mailbox`, and `AVP-Dev/agent-starter-kit`. Temporarily exclude `ClipText` until its license and first release are published.
- Implement rich interactive showcase on the home page (live NYX Vox carousel, terminal previews, verification gates, and bottom release strip).
- Implement structured product detail pages with quick-start commands, direct downloads grouped by OS, and expandable FAQ accordions.

## ADR-005 — Single product hub and English preview assets

**Status:** Accepted

**Context:** Product-specific microsites have been retired. The public directory is the single product website, while installation scripts and releases remain hosted by the corresponding public GitHub repositories.

**Decision:** Product website links point to `https://apps.avpdev.com/` without product-specific paths. Shell install commands fetch the maintained installer from `raw.githubusercontent.com`. Screenshots shown in the catalog use English-language assets in both localized site versions.

**Invariants:** No retired product subdomains in current public links; no Cyrillic characters embedded in catalog screenshot assets.

**Consequences:** Visitors use one canonical product directory; installation remains directly verifiable from GitHub; screenshot language is consistent across RU and EN pages.
