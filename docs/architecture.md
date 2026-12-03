# Architecture

## Purpose

`apps.avpdev.com` is a statically generated, bilingual directory for selected AVP-Dev tools and projects. It combines a curated editorial layer with automatically refreshed public facts from GitHub.

## Runtime shape

```mermaid
flowchart LR
  GH["Public GitHub repositories"] --> SYNC["Scheduled GitHub Actions sync"]
  SYNC --> SNAP["Generated metadata snapshot"]
  CONTENT["Curated RU/EN project content"] --> BUILD["Astro static build"]
  SNAP --> BUILD
  BUILD --> IMAGE["Static files in Caddy container"]
  IMAGE --> CF["Coolify / reverse proxy"]
  CF --> VISITOR["Visitor"]
```

## Boundaries

- `src/data/projects.json` is the explicit repository allowlist. It deliberately does not discover every account repository.
- `src/data/projects/*.ts` owns editorial copy, categories, ordering, local visual keys, and public links in both languages. `src/data/projects.ts` assembles the catalog.
- `src/data/github-snapshot.json` is generated from the GitHub REST API. It contains public repository description, URL, counts, language, license, timestamps, latest release, and release asset links.
- The English card summary and page SEO description use the GitHub repository description. Russian summaries and the longer product narratives remain curated translations.
- `scripts/sync-github.ts` refreshes the allowlist and writes a complete snapshot atomically. Private or unavailable repositories are omitted; other API errors leave the last snapshot untouched.
- Astro renders complete RU and EN HTML during the build. The live site makes no GitHub requests and has no API, database, or user state.
- Docker's builder stage uses the pinned Bun release. The runtime stage contains only Caddy and `dist/`; the Compose file describes the service as YAML.
- Caddy listens on internal port `8080`; Compose publishes it on host port `18473` by default to avoid collisions with common server ports. Coolify's domain route should target the container's internal port `8080`.

## Failure behavior

- GitHub API errors, rate limits, and invalid responses fail the sync. The last committed snapshot stays untouched; the deployment does not publish partial metadata.
- If a repository becomes private or unavailable, the next successful snapshot excludes it. Astro then omits its cards and detail pages from the next build.
- A repository with no GitHub Release is a valid state and renders without a download action.
- Caddy returns normal static files and a real 404 for missing routes. TLS terminates at the configured Coolify/reverse proxy.
- If metadata does not change, the scheduled sync makes no commit and triggers no redeployment.

## SEO and locale behavior

- All content pages have stable prefixed routes (`/ru/…`, `/en/…`), one canonical URL, reciprocal `hreflang` links, and `x-default` pointing to Russian.
- The root page uses the browser's preferred languages to redirect to `/en/` or `/ru/`, with Russian as the fallback. Language switching maps the same page in the other locale.
- The build emits a sitemap, robots file, Open Graph/Twitter metadata, and JSON-LD for the directory and individual source repositories.
- Repository metadata does not control SEO title or product copy. Those are reviewed editorial fields.
