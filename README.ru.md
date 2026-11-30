# AVP-Dev Apps

Двуязычная витрина выбранных инструментов и программных проектов AVP-Dev. Сайт собирается Astro в статические страницы и отдаётся небольшим Docker-контейнером.

**Домен:** <https://apps.avpdev.com/>  
**Языки:** русский `/ru/`, английский `/en/`  
**Стек:** Astro 7 · TypeScript · Bun 1.4.5 · Docker Compose · Caddy

## Проекты в каталоге

- [pair-mailbox](https://github.com/AVP-Dev/pair-mailbox) — протокол совместной работы CLI-агентов.
- [NYX Vox](https://github.com/AVP-Dev/nyx-vox) — голосовой интерфейс для рабочего стола.
- [Agent Starter Kit](https://github.com/AVP-Dev/agent-starter-kit) — инженерные правила и проверки для AI-разработки.
- [ClipText](https://github.com/AVP-Dev/ClipText) — локальная расшифровка видео с YouTube.

## Разработка

```bash
bun install
bun run dev
```

Синхронизация GitHub требует доступа к сети. Чтобы собрать сайт по последнему сохранённому снимку данных:

```bash
bun run build:static
```

## Контейнер

```bash
docker compose up --build -d
```

Сайт будет доступен на `http://localhost:18473`. Порт на хосте меняется переменной `PORT`; внутри контейнера приложение слушает `8080`.

## Данные GitHub

Список репозиториев для синхронизации хранится в `src/data/projects.json`. GitHub Actions раз в час обновляет описание репозитория на английском, публичные факты и последние релизы в `src/data/github-snapshot.json`. Английская сводка и SEO-описание берутся из GitHub; русские тексты, порядок карточек, категории и подробные описания проекта курируются в `src/data/projects/`.

Подробнее: [архитектура](docs/architecture.md), [состояние проекта](docs/state.md), [проверки](docs/verification.md).
