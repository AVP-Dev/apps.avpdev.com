# AVP-Dev Apps Hub — Working Agreement

## Project context

- Purpose: bilingual project directory and product pages for `https://apps.avpdev.com/`.
- Stack: Astro 7.4.13, TypeScript 6, Bun 1.4.5, static output, Docker multi-stage image, Docker Compose `compose.yaml`, Caddy static file server.
- Languages: Russian `/ru/` and English `/en/`; both are explicit URL prefixes. `/` points visitors to `/ru/`.
- Source tree and ownership: see [docs/project-structure.md](docs/project-structure.md).
- Architecture and data boundaries: see [docs/architecture.md](docs/architecture.md).
- Verification: see [docs/verification.md](docs/verification.md).
- Current state: see [docs/state.md](docs/state.md).

## Invariants

1. This site is an independent product directory. Do not import styles, fonts, images, logos, components, or runtime assets from `avpdev.com`; link to that site only where useful.
2. Keep the site static. Do not add a database, API server, runtime GitHub requests, user accounts, analytics, cookies, or third-party scripts without an accepted design decision.
3. Only explicitly curated public repositories in `src/data/projects.json` may be synchronized. Never enumerate all account repositories or expose private repository metadata.
4. Product copy, categories, links, and language-specific wording are curated in `src/data/projects/*.ts`. GitHub sync owns only verified public repository facts and release data in `src/data/github-snapshot.json`.
5. A repository that is private or unavailable is omitted from the next complete snapshot and therefore disappears from generated pages. Other GitHub API errors fail the sync before the snapshot is replaced.
6. Preserve stable localized URLs. Any slug change needs a redirect and updated canonical/hreflang mapping.
7. All visual colors and repeated styles use the local semantic CSS tokens in `src/styles/global.css`. Use semantic HTML, visible keyboard focus, descriptive image text, and honor reduced-motion preferences.
8. Do not add an integration or frontend runtime framework unless an actual feature requires it. This project has no React client bundle.
9. Keep secrets in GitHub Actions or deployment settings; never put tokens or private repository details in `src/`, generated pages, logs, or image metadata.

## Work and decisions

- Make the smallest coherent change and keep responsibilities local. Do not split files mechanically by line count.
- Before changing a stable URL, GitHub data contract, publication allowlist, security boundary, deployment contract, or public-facing brand, update the applicable DESIGN/ADR first.
- Record accepted structural decisions in [docs/decisions.md](docs/decisions.md). Update [docs/state.md](docs/state.md) at meaningful milestones and handoffs.
- Inspect the relevant diff and run the checks required by `docs/verification.md`. Do not claim a complete build if a required command was blocked.
- The `main` branch is the production source. `dev` is the integration branch. Do not publish from `dev`.

## Delivery boundaries

- GitHub Actions verifies content/types and builds both the static output and production container.
- The catalog sync runs on a 15-minute schedule, on allowlist changes to `main`, and by manual dispatch, commits only changed public metadata to `main`, and relies on the repository's configured deployment webhook to update Coolify.
- DNS, Coolify project creation, domain binding, and production deployment are operational settings outside this repository. Record the actual configured state rather than assuming it.
