<div align="center">
  <h1>AVP-Dev Apps</h1>
</div>

<div align="center">
  <img src="public/assets/apps-social.png" alt="AVP-Dev Apps" />
</div>

Bilingual product directory and release hub for open-source AVP-Dev tools. Built as a static Astro site with scheduled GitHub release synchronization and served via Caddy in Docker.

**Production:** <https://apps.avpdev.com/>  
**Locales:** English `/en/` · Russian `/ru/`  
**Stack:** Astro 7 · TypeScript · Bun 1.4.5 · Docker Compose · Caddy

## Included projects

| Project | Category | Stack & Platforms |
| --- | --- | --- |
| [NYX Vox](https://github.com/AVP-Dev/nyx-vox) | Desktop voice input with local Whisper & VAD | Rust · Tauri 2 · macOS / Windows |
| [Talos](https://github.com/AVP-Dev/talos) | Local CLI orchestrator for AI coding agents | Rust · macOS & Linux · Homebrew |
| [Pair Mailbox](https://github.com/AVP-Dev/pair-mailbox) | Autonomous MCP pair-programming protocol | Python · Zero dependencies · JSON-RPC 2.0 |
| [Agent Starter Kit](https://github.com/AVP-Dev/agent-starter-kit) | Engineering standards & verification gates | Shell · Markdown · Claude Code / Codex |

The site provides localized support and privacy pages for each product and links to the [AVP-Dev/homebrew-apps](https://github.com/AVP-Dev/homebrew-apps) tap.

## Local development

```bash
bun install
bun run dev
```

Live GitHub synchronization requires network access. To build using the last committed snapshot:

```bash
bun run build:static
```

## Container

```bash
docker compose up --build -d
```

The static site is served on `http://localhost:18473` by default. Set `PORT` to change the host port; the container listens on port `8080`.

## GitHub data flow & adding a project

The allowlist is `src/data/projects.json`. A single GitHub Actions workflow refreshes public repository facts, the English repository description, and latest Releases into `src/data/github-snapshot.json`. The English catalog summary and SEO description use that GitHub description; curated bilingual copy, categories, and product narratives live in `src/data/projects/`.

The workflow runs every 15 minutes on the GitHub Actions schedule, on changes to the allowlist on `main`, and on manual dispatch. GitHub may delay scheduled runs. The workflow commits changed data and Coolify deploys from `main`. Individual app repositories need no credentials or workflows for scheduled updates.

To add a project:

1. Add its public `AVP-Dev/<repo>` slug to `src/data/projects.json`.
2. Create `src/data/projects/<slug>.ts` with curated EN/RU copy and metadata, then register it in `src/data/projects.ts`.
3. Add the product icon and English-language preview screenshots under `public/assets/` and `public/images/shots/`.
4. Verify with `bun run check && bun run build:static`.

See [architecture](docs/architecture.md), [project structure](docs/project-structure.md), [project state](docs/state.md), and [verification](docs/verification.md).

---

<div align="center">
  <sub>AVPdev · Software Development &amp; Automation · <a href="https://apps.avpdev.com/">AVP-Dev Apps</a> · <a href="https://avpdev.com/">avpdev.com</a></sub>
</div>
