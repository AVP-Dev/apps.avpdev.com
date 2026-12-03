# DESIGN: AVP-Dev Apps directory, first release

## Goal

Ship a polished RU/EN project directory at `apps.avpdev.com` that feels like an AVP-Dev product but is independent from the portfolio site's visual resources.

## Invariants

- Main site and apps hub remain separate deployments and asset trees.
- Static-first delivery: a request returns generated HTML and assets; it never depends on GitHub availability.
- Only explicitly curated public repositories appear.
- GitHub facts refresh atomically; editorial claims are not inferred from star counts or generated summaries.
- RU/EN pages preserve stable and equivalent localized URLs.
- Every external link is explicit; new-window links use `noopener noreferrer`.

## Data flow

`projects.json allowlist` → GitHub Actions → public repo and latest-release APIs → validated complete snapshot → Astro pages → container image → Coolify.

One catalog workflow refreshes every allowlisted repository on a schedule, when the list changes on main, or when dispatched. Release badges use only GitHub release tags.

The bilingual project copy, categories, ordering, and visual design are reviewed content. Repository stats, timestamps, language, license, releases, and release files are generated facts.

## Failure modes and recovery

- API unavailable/rate-limited: stop before writing; retain the old snapshot; retry via workflow dispatch.
- Repository made private or unavailable: omit it from the next complete snapshot and remove its generated cards/pages in the next build.
- No release: show the repository and a neutral no-release state; do not fabricate a download.
- Deployment unavailable: retain the previous running container; investigate the Coolify build/logs after CI passes.

## Acceptance

Use the criteria in [verification.md](verification.md). Confirm route generation, localized metadata, static output, container build, and the live deployment independently.
