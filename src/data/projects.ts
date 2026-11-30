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
        cardTitle: 'Говорите. Текст появляется там, где вы работаете.',
        summary: 'Настольный голосовой интерфейс с потоковой транскрибацией, локальным режимом и управляемой AI-обработкой.',
        description: 'NYX Vox превращает речь в текст и передаёт его в активное приложение. В проекте предусмотрены облачные и локальные движки распознавания, история и сценарии восстановления, если сеть или системные разрешения недоступны.',
        type: 'Настольное приложение',
        platform: 'macOS · Windows',
        features: [
          'Потоковое распознавание речи и локальный Whisper.',
          'Подключение нескольких провайдеров транскрибации и языковых моделей.',
          'Резервные сценарии, чтобы не потерять распознанную речь при сбое.',
        ],
        useCases: [
          { title: 'Надиктовать', text: 'Преобразовать речь в текст в активном приложении.' },
          { title: 'Обработать', text: 'Настроить пунктуацию и форматирование через выбранную модель.' },
          { title: 'Работать локально', text: 'Использовать локальное распознавание для офлайн-сценариев.' },
        ],
        primaryAction: 'Открыть страницу приложения',
        secondaryAction: 'Посмотреть исходный код',
      },
      en: {
        eyebrow: 'Voice input for your desktop',
        title: 'NYX Vox',
        cardTitle: 'Speak. Your words land where you work.',
        summary: 'A desktop voice interface with streaming transcription, local processing, and configurable AI refinement.',
        description: 'NYX Vox turns speech into text and sends it to the active application. It supports cloud and local transcription engines, history, and recovery paths for network or permission failures.',
        type: 'Desktop application',
        platform: 'macOS · Windows',
        features: [
          'Streaming speech recognition and local Whisper.',
          'Multiple transcription and language-model providers.',
          'Recovery paths that preserve recognized speech when a provider fails.',
        ],
        useCases: [
          { title: 'Dictate', text: 'Turn speech into text in the application you are using.' },
          { title: 'Refine', text: 'Configure punctuation and formatting with a model you choose.' },
          { title: 'Work locally', text: 'Use on-device recognition for offline workflows.' },
        ],
        primaryAction: 'Visit the product site',
        secondaryAction: 'Explore the source code',
      },
    },
  },
  {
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
        