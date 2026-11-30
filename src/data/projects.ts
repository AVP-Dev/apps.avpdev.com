export type Locale = 'ru' | 'en';

export interface ProjectCopy {
  eyebrow: string;
  title: string;
  cardTitle: string;
  summary: string;
  description: string;
  type: string;
  platform: string;
  features: string[];
  useCases: { title: string; text: string }[];
  primaryAction: string;
  secondaryAction: string;
}

export interface Project {
  slug: string;
  repo: string;
  category: 'Agents & workflows' | 'Desktop tools' | 'Developer standards';
  categoryRu: string;
  accent: string;
  symbol: 'pair' | 'voice' | 'standard' | 'clip';
  featured: boolean;
  order: number;
  website?: string;
  docs?: string;
  platforms: string[];
  copy: Record<Locale, ProjectCopy>;
}

export const projects: Project[] = [
  {
    slug: 'pair-mailbox',
    repo: 'AVP-Dev/pair-mailbox',
    category: 'Agents & workflows',
    categoryRu: 'Агенты и процессы',
    accent: 'blue',
    symbol: 'pair',
    featured: true,
    order: 1,
    docs: 'https://github.com/AVP-Dev/pair-mailbox#readme',
    platforms: ['Codex', 'Antigravity', 'Claude Code', 'OpenCode', 'Pi'],
    copy: {
      ru: {
        eyebrow: 'Протокол совместной работы CLI-агентов',
        title: 'pair-mailbox',
        cardTitle: 'Два агента. Один проверяемый результат.',
        summary: 'Организует парную работу двух кодовых агентов через локальный MCP mailbox, задачи и журнал доказательств.',
        description: 'Писатель вносит изменения, критик независимо проверяет результат. pair-mailbox связывает отдельные CLI-сессии общей почтой, задачами и evidence log, сохраняя изоляцию рабочих деревьев и понятный контроль над передачей изменений.',
        type: 'Открытый MCP-инструмент',
        platform: 'macOS · Linux',
        features: [
          'Single-writer: в каждый момент код меняет только назначенный исполнитель.',
          'Проверяемая передача патчей с SHA-256 и изолированными Git worktree.',
          'Локальный MCP mailbox, список задач и журнал подтверждений.',
        ],
        useCases: [
          { title: 'Писатель', text: 'Берёт задачу и подготавливает изменения в своём рабочем контексте.' },
          { title: 'Критик', text: 'Проверяет патч независимо и возвращает замечания через mailbox.' },
          { title: 'Интеграция', text: 'Принимает только запечатанный патч, который можно проверить и применить.' },
        ],
        primaryAction: 'Открыть репозиторий',
        secondaryAction: 'Читать документацию',
      },
      en: {
        eyebrow: 'A collaboration protocol for CLI agents',
        title: 'pair-mailbox',
        cardTitle: 'Two agents. One verifiable result.',
        summary: 'Coordinates two coding agents through a local MCP mailbox, task list, and evidence log.',
        description: 'A writer makes the change while a critic reviews it independently. pair-mailbox connects separate CLI sessions through shared messages, tasks, and an evidence log, with isolated Git worktrees and explicit handoffs.',
        type: 'Open-source MCP tool',
        platform: 'macOS · Linux',
        features: [
          'Single writer: only the assigned executor changes code at a time.',
          'Verifiable SHA-256 sealed patches and isolated Git worktrees.',
          'A local MCP mailbox, task list, and evidence log.',
        ],
        useCases: [
          { title: 'Writer', text: 'Takes a task and prepares changes in an isolated work context.' },
          { title: 'Critic', text: 'Reviews the patch independently and sends findings through the mailbox.' },
          { title: 'Integration', text: 'Accepts only a sealed patch that can be inspected and applied.' },
        ],
        primaryAction: 'Open repository',
        secondaryAction: 'Read the documentation',
      },
    },
  },
  {
    slug: 'nyx-vox',
    repo: 'AVP-Dev/nyx-vox',
    category: 'Desktop tools',
    categoryRu: 'Настольные инструменты',
    accent: 'violet',
    symbol: 'voice',
    featured: true,
    order: 2,
    website: 'https://nyx-vox.avpdev.com/',
    docs: 'https://github.com/AVP-Dev/nyx-vox#readme',
    platforms: ['macOS', 'Windows'],
    copy: {
      ru: {
        eyebrow: 'Голосовой ввод для рабочего стола',
        title: 'NYX Vox',
        cardTitle: 'Говорите. Текст появляет