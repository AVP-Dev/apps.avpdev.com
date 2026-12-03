import type { Project } from '../project-types';

export const pairMailbox: Project = {
  slug: 'pair-mailbox',
  repo: 'AVP-Dev/pair-mailbox',
  category: 'Agents & workflows',
  categoryRu: 'Агенты и процессы',
  accentColor: '#9AA4AA',
  symbolText: 'PM',
  iconUrl: '/assets/pair-mailbox-icon.svg',
  featured: false,
  order: 3,
  website: 'https://github.com/AVP-Dev/pair-mailbox',
  docs: 'https://github.com/AVP-Dev/pair-mailbox#readme',
  platforms: ['Python 3.10+', 'MCP stdio'],
  copy: {
    ru: {
      eyebrow: 'MCP-протокол',
      title: 'Pair Mailbox',
      cardTitle: 'Один пишет, второй проверяет.',
      summary: 'Автономный протокол парного программирования для AI-агентов: Single-Writer, запечатанные патчи, атомарные блокировки и проверка SHA-256.',
      description: 'Автономный протокол парного программирования для AI coding CLIs (Claude, Codex, OpenCode, Antigravity, Pi, OMP). Безопасный обмен патчами до готового PR без сторонних зависимостей.',
      type: 'MCP-протокол',
      platform: 'Python · Zero dependencies',
      capabilityBadge: 'stdio · JSON-RPC 2.0',
      stack: 'Python 3.10+ · stdio',
      previewTitle: 'Обмен патчами',
      previewSubtitle: 'Разделение прав записи исключает конфликты между агентами.',
      previewShots: [
        {
          src: '/images/shots/pair-mailbox/01-flow.svg',
          title: 'Диаграмма протокола',
          caption: 'Цикл передачи хода: Writer -> Reviewer -> Handoff.',
        },
        {
          src: '/images/shots/pair-mailbox/02-banner.svg',
          title: 'Архитектура Mailbox',
          caption: 'Атомарные блокировки и запечатанные патчи.',
        },
        {
          src: '/images/shots/pair-mailbox/03-mcp.svg',
          title: 'MCP-интеграция',
          caption: 'Стандартный протокол stdio без внешних пакетов.',
        },
      ],
      support: {
        eyebrow: 'PAIR MAILBOX / ПОМОЩЬ',
        title: 'Синхронная работа агентов.',
        description: 'Подключение stdio, профили CLI, атомарные блокировки и хранение задач.',
        sections: [
          {
            title: 'Подключение через MCP (stdio)',
            text: 'Pair Mailbox работает как MCP-сервер по протоколу JSON-RPC 2.0 через стандартный ввод/вывод (stdio). Не требует установки pip-зависимостей — используется чистый Python 3.10+.',
          },
          {
            title: 'Интеграция с клиентами',
            text: 'Поддерживаются Claude Code, Codex, Antigravity, OpenCode и любые среды с поддержкой MCP. Конфигурация добавляется в настройки mcp_servers.',
          },
          {
            title: 'Диагностика очереди задач',
            items: [
              'Запустите скрипт pairdoctor для проверки локального почтового ящика.',
              'Очередь сообщений хранится локально в .pair/ репозитория.',
              'При зависании блокировки выполните pairrestart для сброса состояния.',
            ],
          },
        ],
        issuesNotice: 'GitHub Issues публичны. Не публикуйте токены и конфиденциальные данные.',
      },
      privacy: {
        eyebrow: 'PAIR MAILBOX / ДАННЫЕ И ПРИВАТНОСТЬ',
        title: 'Нулевая утечка. Локальный сокет.',
        description: 'Как протокол Pair Mailbox обеспечивает полную приватность коммуникации агентов.',
        sections: [
          {
            title: 'Изоляция коммуникации',
            text: 'Обмен патчами и сообщениями между агентами происходит исключительно через локальные файлы и пайпы в рамках рабочего репозитория.',
          },
          {
            title: 'Сетевой трафик',
            text: 'Сервер Pair Mailbox не совершает исходящих сетевых вызовов и не обращается к удалённым эндпоинтам.',
          },
          {
            title: 'Очистка данных',
            text: 'Удаление каталога .pair/ в репозитории полностью стирает историю раундов, конверты сообщений и логи блокировок.',
          },
        ],
        notice: 'Составлено на основе официальной документации проекта Pair Mailbox.',
      },
      capabilities: [
        {
          number: '01',
          title: 'Single-Writer',
          text: 'В каждый момент времени файлы меняет только один агент, второй работает строго на ревью.',
        },
        {
          number: '02',
          title: 'Запечатанные патчи',
          text: 'Изменения передаются как иммутабельные конверты с контрольной суммой SHA-256.',
        },
        {
          number: '03',
          title: 'Atomic Locks',
          text: 'Атомарные файловые блокировки гарантируют целостность очереди сообщений.',
        },
        {
          number: '04',
          title: 'Без зависимостей',
          text: 'Чистый Python на стандартной библиотеке — работает через stdio в любом MCP-клиенте.',
        },
      ],
      installTitle: 'Быстрый старт',
      installSubtitle: 'Подключение к вашим CLI за минуту.',
      installSteps: [
        {
          number: '01',
          title: 'Запустить скрипт установки',
          description: 'Устанавливает протокол и генерирует конфигурации для AI CLI.',
          command: 'curl -fsSL https://raw.githubusercontent.com/AVP-Dev/pair-mailbox/master/install.sh | sh',
        },
        {
          number: '02',
          title: 'Завершить и проверить PR',
          description: 'Завершает раунд парной работы, проверяет тесты и готовит pull request.',
          command: './finish.sh',
        },
      ],
      faq: [
        {
          question: 'Какие AI CLI поддерживаются?',
          answer: 'Готовые профили включены в cli-profiles.json для Claude Code, Codex, OpenCode, Antigravity, Pi и Oh My Pi (OMP).',
        },
        {
          question: 'Есть ли документация на русском?',
          answer: 'Да, в репозитории поддерживаются README.md, README.ru.md и папка docs/ с описанием протокола.',
        },
      ],
      primaryAction: 'Подробнее',
      secondaryAction: 'Исходный код',
    },
    en: {
      eyebrow: 'MCP Protocol',
      title: 'Pair Mailbox',
      cardTitle: 'One writes, one reviews.',
      summary: 'Autonomous pair programming protocol for AI agents: Single-Writer, sealed patches, atomic locks, and SHA-256 verification.',
      description: 'Autonomous pair programming protocol for AI coding CLIs (Claude, Codex, OpenCode, Antigravity, Pi, OMP). Safe patch exchange up to verified PR with zero dependencies.',
      type: 'MCP Protocol',
      platform: 'Python · Zero dependencies',
      capabilityBadge: 'stdio · JSON-RPC 2.0',
      stack: 'Python 3.10+ · stdio',
      previewTitle: 'Patch Exchange',
      previewSubtitle: 'Single-writer isolation prevents conflicts between agents.',
      previewShots: [
        {
          src: '/images/shots/pair-mailbox/01-flow.svg',
          title: 'Protocol Diagram',
          caption: 'Turn cycle: Writer -> Reviewer -> Handoff.',
        },
        {
          src: '/images/shots/pair-mailbox/02-banner.svg',
          title: 'Mailbox Architecture',
          caption: 'Atomic locking and sealed patches.',
        },
        {
          src: '/images/shots/pair-mailbox/03-mcp.svg',
          title: 'MCP Integration',
          caption: 'Standard stdio protocol with zero third-party packages.',
        },
      ],
      support: {
        eyebrow: 'PAIR MAILBOX / HELP',
        title: 'Synchronous agent orchestration.',
        description: 'Stdio connection, CLI profiles, atomic locking, and task queues.',
        sections: [
          {
            title: 'Connecting via MCP (stdio)',
            text: 'Pair Mailbox acts as an MCP server using JSON-RPC 2.0 over standard I/O. Requires zero pip dependencies — pure standard library Python 3.10+.',
          },
          {
            title: 'Client integrations',
            text: 'Supports Claude Code, Codex, Antigravity, OpenCode, and any MCP-compliant harness.',
          },
          {
            title: 'Queue diagnostics',
            items: [
              'Run pairdoctor to verify mailbox status.',
              'Task queues are stored locally under your repository\'s .pair/ folder.',
              'Execute pairrestart to clear stale file locks.',
            ],
          },
        ],
        issuesNotice: 'GitHub Issues are public. Never submit private tokens or sensitive code.',
      },
      privacy: {
        eyebrow: 'PAIR MAILBOX / DATA & PRIVACY',
        title: 'Zero data leakage. Local socket.',
        description: 'How Pair Mailbox ensures complete privacy during agent communication.',
        sections: [
          {
            title: 'Local communication only',
            text: 'Patch and message exchange happens solely through local files and pipes within your repository boundary.',
          },
          {
            title: 'Network requests',
            text: 'Pair Mailbox never initiates outbound network connections or calls external tracking endpoints.',
          },
          {
            title: 'Data cleanup',
            text: 'Deleting the repository .pair/ directory completely wipes all rounds, message envelopes, and locks.',
          },
        ],
        notice: 'Based on official open-source Pair Mailbox project documentation.',
      },
      capabilities: [
        {
          number: '01',
          title: 'Single-Writer',
          text: 'Only one agent edits files at any given moment; the second strictly conducts review.',
        },
        {
          number: '02',
          title: 'Sealed Patches',
          text: 'Changes are exchanged as immutable envelopes validated with SHA-256.',
        },
        {
          number: '03',
          title: 'Atomic Locks',
          text: 'Atomic file locking ensures message queue integrity under concurrent calls.',
        },
        {
          number: '04',
          title: 'Zero Dependencies',
          text: 'Pure standard-library Python — connects via stdio in any MCP client.',
        },
      ],
      installTitle: 'Quick Start',
      installSubtitle: 'Connect to your CLIs in one minute.',
      installSteps: [
        {
          number: '01',
          title: 'Run install script',
          description: 'Installs the protocol and generates configs for AI CLIs.',
          command: 'curl -fsSL https://raw.githubusercontent.com/AVP-Dev/pair-mailbox/master/install.sh | sh',
        },
        {
          number: '02',
          title: 'Finalize and verify PR',
          description: 'Closes the pair programming round, verifies tests, and readies PR.',
          command: './finish.sh',
        },
      ],
      faq: [
        {
          question: 'Which AI CLIs are supported?',
          answer: 'Ready profiles are included in cli-profiles.json for Claude Code, Codex, OpenCode, Antigravity, Pi, and Oh My Pi (OMP).',
        },
        {
          question: 'Is Russian documentation available?',
          answer: 'Yes, README.md, README.ru.md, and docs/ with detailed protocol specifications are provided.',
        },
      ],
      primaryAction: 'Learn more',
      secondaryAction: 'Source code',
    },
  },
};
