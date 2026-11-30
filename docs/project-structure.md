# Project Structure

```text
.
├── AGENTS.md
├── astro.config.mjs
├── compose.yaml
├── Dockerfile
├── Caddyfile
├── src/
│   ├── components/       # Reusable visual pieces (project cards and marks)
│   ├── data/             # Curated content, allowlist, generated GitHub snapshot
│   │   └── projects/     # Bilingual editorial records per product
│   ├── layouts/          # Shared document shell and SEO metadata
│   ├── pages/            # Static routes: locale home, project pages, 404
│   └── styles/           # Independent design system and responsive rules
├── public/
│   ├── assets/           # Local logo and social preview artwork
│   └── robots.txt, favicon.svg, site.webmanifest
├── scripts/              # GitHub snapshot sync
├── docs/                 # Architecture, project rules, decisions, state, checks
└── .github/workflows/    # Verify/build and scheduled metadata sync
```

Keep route rendering in `pages`, reusable presentation in `components`, and content records in `data/projects/`, one module per product. A shared package or monorepo is not justified while this site is the only consumer of its design system.

Generated output belongs in `dist/`. Do not edit the generated GitHub snapshot by hand; run `bun run sync:github` or dispatch the catalog workflow.
