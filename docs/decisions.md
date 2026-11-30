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

**Decision:** Use `/ru/` and `/en/` prefixes for all pages. `/` sends visitors to `/ru/`. The language control keeps the page slug when switching locale.

**Invariants:** Each localized page has its own canonical; `hreflang` pairs only equivalent pages; `x-default` points to Russian.

**Consequences:** Predictable shared links, explicit indexing, and no browser-language redirect ambiguity.
