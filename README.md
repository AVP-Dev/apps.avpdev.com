# AVP-Dev Apps

Bilingual project directory for selected AVP-Dev tools and software. The site is built with Astro and delivered as static files from a small Docker container.

**Production domain:** <https://apps.avpdev.com/>  
**Locales:** Russian `/ru/`, English `/en/`  
**Stack:** Astro 7 · TypeScript · Bun 1.4.5 · Docker Compose · Caddy

## Included projects

- [pair-mailbox](https://github.com/AVP-Dev/pair-mailbox) — a collaboration protocol for CLI coding agents.
- [NYX Vox](https://github.com/AVP-Dev/nyx-vox) — a desktop voice interface.
- [Agent Starter Kit](https://github.com/AVP-Dev/agent-starter-kit) — engineering standards and verification for AI-assisted development.
- [ClipText](https://github.com/AVP-Dev/ClipText) — a local-first YouTube transcription tool.

## Local development

```bash
bun install
bun run dev
```

The live GitHub synchronization requires network access. To render using the last committed snapshot:

```bash
bun run build:static
```

## Container

```bash
docker compose up --build -d
```

The static site is served on `http://localhost:18473` by default. Set `PORT` to change the host port; the container listens on port `8080`.

## GitHub data flow

The allowlist is `src/data/projects.json`. Hourly GitHub Actions refresh public repository facts, the English repository description, and latest Releases into `src/data/github-snapshot.json`. The English catalog summary and SEO description use that GitHub description; Russian copy, page order, categories, and product narratives are curated in `src/data/projects/`.

See [architecture](docs/architecture.md), [project state](docs/state.md), and [verification](docs/verification.md).
