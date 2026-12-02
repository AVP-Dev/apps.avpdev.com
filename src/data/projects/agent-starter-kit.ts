import type { Project } from '../project-types';

export const agentStarterKit: Project = {
  slug: 'agent-starter-kit',
  repo: 'AVP-Dev/agent-starter-kit',
  category: 'Developer standards',
  categoryRu: 'Инженерные стандарты',
  accentColor: '#9AA4AA',
  symbolText: 'AK',
  iconUrl: '/assets/agent-starter-kit-icon.svg',
  featured: false,
  order: 4,
  website: 'https://github.com/AVP-Dev/agent-starter-kit',
  docs: 'https://github.com/AVP-Dev/agent-starter-kit#readme',
  platforms: ['Claude Code', 'Codex', 'Antigravity'],
  copy: {
    ru: {
      eyebrow: 'Инженерные стандарты',
      title: 'Agent Starter Kit',
      cardTitle: 'Единые правила и проверки для AI-разработки.',
      summary: 'Набор инженерных правил, verification gates, шаблонов и автоматических проверок качества для воспроизводимой работы агентов в репозитории.',
      description: 'Производственные стандарты, verification gates, шаблоны и скрипты контроля качества, которые задают агентам предсказуемые границы и не дают ломать архитектуру.',
      type: 'Инженерные стандарты',
      platform: 'Claude Code · Codex · Antigravity',
      versionBadge: '2026.5.1',
      stack: 'Shell · Markdown',
      previewTitle: 'Verification Gates',
      previewSubtitle: 'Стандарты качества, встроенные прямо в репозиторий.',
      previewShots: [
        {
          src: '/images/shots/agent-starter-kit/01-verify.svg',
          title: 'Контроль гейтов',
          caption: 'Скрипт verify-project.sh проверяет инварианты и типы.',
        },
        {
          src: '/images/shots/agent-starter-kit/02-structure.svg?v=20261202-en',
          title: 'Структура репозитория',
          caption: 'Стандартизированные каталоги docs/ и AGENTS.md.',
        },
        {
          src: '/images/shots/agent-starter-kit/03-changelog.svg',
          title: 'История версий',
          caption: 'Прослеживаемость изменений и верификация релизов.',
        },
      ],
      support: {
        eyebrow: 'AGENT STARTER KIT / ПОМОЩЬ',
        title: 'Стандарты без трения.',
        description: 'Шаблоны правил, проверки verify-project.sh, контракты и обновление стандартов.',
        sections: [
          {
            title: 'Интеграция стандартов в репозиторий',
            text: 'Используйте init-project.sh для автоматического развёртывания AGENTS.md, архитектурных шаблонов docs/ и скриптов проверки.',
          },
          {
            title: 'Настройка Verification Gates',
            text: 'Скрипт verify-project.sh выполняет строгие проверки перед коммитом: соответствие AGENTS.md, статическую типизацию, линтинг и тесты.',
          },
          {
            title: 'Диагностика сбоев',
            items: [
              'Если проверка падает на шаге инвариантов, проверьте актуальность docs/decisions.md.',
              'Проверьте права на исполнение скриптов: chmod +x scripts/*.sh.',
              'Убедитесь, что симлинк CLAUDE.md указывает на AGENTS.md.',
            ],
          },
        ],
        issuesNotice: 'GitHub Issues публичны. Не публикуйте токены и конфиденциальные данные.',
      },
      privacy: {
        eyebrow: 'AGENT STARTER KIT / ДАННЫЕ И ПРИВАТНОСТЬ',
        title: 'Локальные шаблоны. Открытый код.',
        description: 'Как шаблоны Agent Starter Kit гарантируют безопасность вашего кода.',
        sections: [
          {
            title: 'Полностью офлайн',
            text: 'Шаблоны, спецификации и проверочные скрипты хранятся непосредственно в вашем Git-репозитории и не зависят от внешних облаков.',
          },
          {
            title: 'Защита от утечки секретов',
            text: 'Встроенные verification gates запрещают коммит токенов, ключей доступа и приватных конфигураций.',
          },
          {
            title: 'Удаление',
            text: 'Удаление шаблонов и скриптов из репозитория выполняется обычными командами Git.',
          },
        ],
        notice: 'Составлено на основе официальной документации проекта Agent Starter Kit.',
      },
      capabilities: [
        {
          number: '01',
          title: 'Правила агентов',
          text: 'Готовые шаблоны AGENTS.md и инварианты архитектуры для любого репозитория.',
        },
        {
          number: '02',
          title: 'Verification Gates',
          text: 'Скрипты проверки перед завершением задачи: типы, сборка, контракты и тесты.',
        },
        {
          number: '03',
          title: 'Модульность',
          text: 'Изолированные компоненты и чёткие границы ответственности без лишней связанности.',
        },
        {
          number: '04',
          title: 'Совместимость',
          text: 'Работает одинаково в Claude Code, Codex, Copilot и Antigravity.',
        },
      ],
      installTitle: 'Быстрый старт',
      installSubtitle: 'Использование в новом проекте.',
      installSteps: [
        {
          number: '01',
          title: 'Клонировать шаблон',
          description: 'Скачивает готовую структуру репозитория с настроенными правилами.',
          command: 'git clone https://github.com/AVP-Dev/agent-starter-kit.git',
        },
        {
          number: '02',
          title: 'Запустить проверки',
          description: 'Запускает verification gates для контроля чистоты кода и структуры.',
          command: './scripts/verify.sh',
        },
      ],
      faq: [
        {
          question: 'Что нового в v2026.5.1?',
          answer: 'Обновлены verification gates, структура документации и шаблоны правил работы для Claude Code, Codex и Antigravity.',
        },
      ],
      primaryAction: 'Подробнее',
      secondaryAction: 'Исходный код',
    },
    en: {
      eyebrow: 'Engineering Standards',
      title: 'Agent Starter Kit',
      cardTitle: 'Unified rules and verification gates for AI engineering.',
      summary: 'Engineering rules, verification gates, templates, and quality checks for reproducible agent performance in repositories.',
      description: 'Production standards, verification gates, templates, and quality scripts establishing predictable boundaries and preserving architecture.',
      type: 'Engineering standards',
      platform: 'Claude Code · Codex · Antigravity',
      versionBadge: '2026.5.1',
      stack: 'Shell · Markdown',
      previewTitle: 'Verification Gates',
      previewSubtitle: 'Quality standards embedded right into the repository.',
      previewShots: [
        {
          src: '/images/shots/agent-starter-kit/01-verify.svg',
          title: 'Gate Control',
          caption: 'verify-project.sh runner validates invariants and types.',
        },
        {
          src: '/images/shots/agent-starter-kit/02-structure.svg',
          title: 'Repository Structure',
          caption: 'Standardized docs/ directories and AGENTS.md.',
        },
        {
          src: '/images/shots/agent-starter-kit/03-changelog.svg',
          title: 'Version History',
          caption: 'Traceability of changes and release verification.',
        },
      ],
      support: {
        eyebrow: 'AGENT STARTER KIT / HELP',
        title: 'Frictionless standards.',
        description: 'Rule templates, verify-project.sh gates, contracts, and guideline upgrades.',
        sections: [
          {
            title: 'Repository integration',
            text: 'Use init-project.sh to bootstrap AGENTS.md, docs/ architecture templates, and verification scripts into your codebase.',
          },
          {
            title: 'Configuring Verification Gates',
            text: 'verify-project.sh runs strict pre-commit checks: invariant compliance, strict typing, linting, and regression tests.',
          },
          {
            title: 'Diagnostics',
            items: [
              'If gate fails on invariants, verify docs/decisions.md.',
              'Ensure scripts have executable permissions: chmod +x scripts/*.sh.',
              'Confirm CLAUDE.md symlink points to AGENTS.md.',
            ],
          },
        ],
        issuesNotice: 'GitHub Issues are public. Never submit private tokens or keys.',
      },
      privacy: {
        eyebrow: 'AGENT STARTER KIT / DATA & PRIVACY',
        title: 'Local templates. Open code.',
        description: 'How Agent Starter Kit standards safeguard repository source code.',
        sections: [
          {
            title: 'Fully offline',
            text: 'Templates, specifications, and gate scripts live directly in your Git repository with no cloud dependencies.',
          },
          {
            title: 'Secret leak protection',
            text: 'Built-in verification gates block accidental commits of credentials, private keys, and environment files.',
          },
          {
            title: 'Removal',
            text: 'Delete templates and gate scripts using normal Git file operations.',
          },
        ],
        notice: 'Based on official open-source Agent Starter Kit documentation.',
      },
      capabilities: [
        {
          number: '01',
          title: 'Agent Rules',
          text: 'Ready-to-use AGENTS.md templates and architectural invariants for any repository.',
        },
        {
          number: '02',
          title: 'Verification Gates',
          text: 'Verification scripts before task completion: types, build, contracts, and tests.',
        },
        {
          number: '03',
          title: 'Modularity',
          text: 'Isolated components and strict responsibility boundaries without unnecessary coupling.',
        },
        {
          number: '04',
          title: 'Compatibility',
          text: 'Works consistently across Claude Code, Codex, Copilot, and Antigravity.',
        },
      ],
      installTitle: 'Quick Start',
      installSubtitle: 'Using in a new project.',
      installSteps: [
        {
          number: '01',
          title: 'Clone template',
          description: 'Downloads ready repository skeleton with pre-configured rules.',
          command: 'git clone https://github.com/AVP-Dev/agent-starter-kit.git',
        },
        {
          number: '02',
          title: 'Run verification',
          description: 'Executes verification gates checking code cleanliness and contracts.',
          command: './scripts/verify.sh',
        },
      ],
      faq: [
        {
          question: "What's new in v2026.5.1?",
          answer: 'Updated verification gates, documentation structure, and rule templates for Claude Code, Codex, and Antigravity.',
        },
      ],
      primaryAction: 'Learn more',
      secondaryAction: 'Source code',
    },
  },
};
