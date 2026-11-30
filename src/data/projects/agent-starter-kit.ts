import type { Project } from '../project-types';

export const agentStarterKit: Project = {
    slug: 'agent-starter-kit',
    repo: 'AVP-Dev/agent-starter-kit',
    category: 'Developer standards',
    categoryRu: 'Инженерные стандарты',
    accent: 'lime',
    symbol: 'standard',
    featured: true,
    order: 3,
    docs: 'https://github.com/AVP-Dev/agent-starter-kit#readme',
    platforms: ['Codex', 'Antigravity', 'Claude Code', 'Copilot'],
    copy: {
      ru: {
        eyebrow: 'Инженерные правила для AI-разработки',
        title: 'Agent Starter Kit',
        cardTitle: 'Пусть агент соблюдает архитектуру, а не угадывает её.',
        summary: 'Практический набор правил, архитектурных шаблонов и проверок для разработки с автономными AI-агентами.',
        description: 'Набор помогает перенести инженерные договорённости в существующий или новый репозиторий. Он задаёт единое место для правил, адаптируемые границы модулей, проверяемые критерии приёмки и безопасный процесс обновления проектной документации.',
        type: 'Открытый набор стандартов',
        platform: 'GitHub · кроссплатформенный',
        features: [
          'AGENTS.md как основная точка входа для проектных правил.',
          'Онбординг с сохранением существующей архитектуры и документации.',
          'Настраиваемый verification gate под реальные команды проекта.',
        ],
        useCases: [
          { title: 'Новый проект', text: 'Зафиксировать стек, структуру и рабочие ограничения до роста кодовой базы.' },
          { title: 'Существующий проект', text: 'Исследовать текущие решения и добавить недостающие инструкции без перезаписи.' },
          { title: 'Приёмка', text: 'Запускать явные проверки и отделять диагностику от полной приёмки.' },
        ],
        primaryAction: 'Открыть репозиторий',
        secondaryAction: 'Читать обзор набора',
      },
      en: {
        eyebrow: 'Engineering standards for AI-assisted development',
        title: 'Agent Starter Kit',
        cardTitle: 'Give agents architecture to follow, not guesswork.',
        summary: 'Practical rules, architecture patterns, and verification gates for autonomous AI coding agents.',
        description: 'The kit adapts engineering guidance to new and existing repositories. It establishes a clear home for project rules, flexible module boundaries, verifiable acceptance criteria, and a safe process for evolving project documentation.',
        type: 'Open-source engineering standard',
        platform: 'GitHub · cross-platform',
        features: [
          'AGENTS.md as the primary entry point for project rules.',
          'Onboarding that preserves existing architecture and documentation.',
          'A verification gate shaped around the project’s real commands.',
        ],
        useCases: [
          { title: 'Greenfield', text: 'Record the stack, structure, and operating constraints before the codebase grows.' },
          { title: 'Brownfield', text: 'Discover existing decisions and add missing guidance without overwriting them.' },
          { title: 'Acceptance', text: 'Run explicit checks and distinguish diagnostics from full acceptance.' },
        ],
        primaryAction: 'Open repository',
        secondaryAction: 'Read the kit overview',
      },
    },
  };
