# Project State

**Current stage:** Initial implementation — private repository bootstrap.

## Agreed

- Domain: `https://apps.avpdev.com/`.
- Independent site and visual assets; no reuse of main-site CSS, fonts, logos, or images.
- Astro 7+, TypeScript, Bun 1.4.5, static output, Docker multi-stage build, Compose YAML, Caddy.
- RU and EN with prefixed routes.
- Curated public projects: pair-mailbox, NYX Vox, Agent Starter Kit, and ClipText.
- GitHub metadata and Releases refresh hourly; hand-authored product copy remains bilingual and curated.

## Implemented in this initial source set

- Responsive directory page and localized product detail templates.
- Local identity mark, favicon source, app manifest, social preview artwork, SEO metadata, sitemap configuration, robots file, and JSON-LD.
- Explicit GitHub allowlist, atomic sync script, CI/container workflow, Compose definition, and project working documents.

## Operational items to verify after repository publication

- First GitHub Actions run creates and commits `bun.lock` if it is missing.
- Add `dev` branch from the initial accepted source commit.
- Configure Coolify's private repository connection, deployment branch (`main`), and the `apps.avpdev.com` domain.
- Confirm the DNS record and production HTTPS after Coolify deployment.
