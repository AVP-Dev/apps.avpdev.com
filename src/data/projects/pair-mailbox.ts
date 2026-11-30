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
      versionBadge: 'stdio · JSON-RPC 2.0',
      stack: 'Python 3.10+ · stdio',
      previewTitle: 'Обмен патчами',
      previewSubtitle: 'Разделение прав записи исключает конфликты между агентами.',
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
          command: 'curl -fsSL https://raw.githubusercontent.com/AVP-Dev/pair-mailbox/main/install.sh | sh',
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
      versionBadge: 'stdio · JSON-RPC 2.0',
      stack: 'Python 3.10+ · stdio',
      previewTitle: 'Patch Exchange',
      previewSubtitle: 'Single-writer isolation prevents conflicts between agents.',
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
          command: 'curl -fsSL https://raw.githubusercontent.com/AVP-Dev/pair-mailbox/main/install.sh | sh',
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
