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
