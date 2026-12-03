# Verification and Acceptance

## Required local commands

```bash
bun install --frozen-lockfile
bun run check
bun run build:static
docker compose config -q
docker compose build web
```

For a fresh clone before the first lockfile commit, the bootstrap workflow runs `bun install`, creates `bun.lock`, completes the checks, and commits the lockfile. Subsequent runs use the frozen lockfile.

## CI behavior

- `verify.yml` runs for pull requests and pushes to `main` or `dev`.
- It checks Astro/TypeScript content, builds the static site and production container, and validates Compose YAML.
- `sync-catalog.yml` runs on a 15-minute schedule, on allowlist changes to `main`, or by manual dispatch. It commits only a changed complete snapshot to `main`.

## Acceptance conditions

- All 8 localized routes (four projects in two languages) are generated.
- Each indexable page has a unique title/description, canonical URL, reciprocal RU/EN `hreflang`, Open Graph/Twitter metadata, and relevant JSON-LD.
- `/`, localized index pages, each project page, sitemap, robots, favicon, manifest, and social artwork exist in the final static output.
- No private repository data, secrets, or remote runtime assets appear in generated HTML.
- The container serves static output on port 8080 as an unprivileged user with a read-only root filesystem.
- A sync failure leaves the prior metadata snapshot unchanged and prevents a partial commit.
- A private or unavailable repository is absent from the complete snapshot and from the next generated catalog.

## Reporting

Report which commands ran and their actual results. A locally generated static build is not equivalent to a successful container build or a live Coolify deployment.
