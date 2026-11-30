import type { Project } from '../project-types';

export const talos: Project = {
  slug: 'talos',
  repo: 'AVP-Dev/talos',
  category: 'Agents & workflows',
  categoryRu: 'Агенты и процессы',
  accentColor: '#F87171',
  symbolText: 'TL',
  iconUrl: '/assets/talos-icon.svg',
  featured: false,
  order: 2,
  website: 'https://github.com/AVP-Dev/talos',
  docs: 'https://github.com/AVP-Dev/talos#readme',
  platforms: ['macOS', 'Linux'],
  copy: {
    ru: {
      eyebrow: 'CLI-оркестратор',
      title: 'Talos',
      cardTitle: 'Ваши агенты работают. Вы держите курс.',
      summary: 'Локальный CLI-оркестратор на Rust для запуска AI coding CLIs в режимах Team и Pair. Бинарные релизы с SHA-256 и формулой Homebrew.',
      description: 'Локальный CLI-оркестратор на Rust для координации AI coding CLIs в режимах Team и Pair. Прозрачные состояния задач, лог шагов и быстрый возврат к нужному diff.',
      type: 'CLI-оркестратор',
      platform: 'macOS & Linux (aarch64, x86_64)',
      versionBadge: '0.1.2',
      stack: 'Rust · Homebrew',
      previewTitle: 'В терминале',
      previewSubtitle: 'Детерминированный цикл Team и Pair прямо из локальной консоли.',
      capabilities: [
        {
          number: '01',
          title: 'Режимы Team и Pair',
          text: 'Разделение ролей на автора кода и ревьюера или параллельная работа команды агентов.',
        },
        {
          number: '02',
          title: 'Один бинарник',
          text: 'Скомпилирован на Rust под macOS и Linux без тяжёлых runtime-зависимостей.',
        },
        {
          number: '03',
          title: 'Контроль SHA-256',
          text: 'Каждый архив релиза сопровождается отдельной контрольной суммой для проверки.',
        },
        {
          number: '04',
          title: 'Локальные логи',
          text: 'Вся история выполнения и патчи остаются в вашем репозитории, без сторонних облаков.',
        },
      ],
      installTitle: 'Быстрый старт',
      installSubtitle: 'Установка за одну команду.',
      installSteps: [
        {
          number: '01',
          title: 'Установить через Homebrew',
          description: 'Официальная формула Homebrew для macOS и Linux.',
          command: 'brew install avp-dev/apps/talos',
        },
        {
          number: '02',
          title: 'Или через скрипт установки',
          description: 'Автоматическая загрузка архитектурного архива с проверкой SHA-256.',
          command: 'curl -fsSL https://raw.githubusercontent.com/AVP-Dev/talos/main/install.sh | sh',
        },
        {
          number: '03',
          title: 'Инициализация в проекте',
          description: 'Проверка версии и настройка ролей в проекте.',
          command: 'talos --version && talos init',
        },
      ],
      faq: [
        {
          question: 'Что нового в v0.1.2?',
          answer: 'Добавлены сборки под Linux aarch64 и x86_64, формула Homebrew (talos.rb) и автоматическая генерация .sha256 для каждого архива.',
        },
        {
          question: 'Как проверить контрольную сумму SHA-256?',
          answer: 'Скачайте архив и соответствующий .sha256 файл из релиза, затем выполните shasum -a 256 -c talos-*.tar.gz.sha256.',
        },
      ],
      primaryAction: 'Подробнее',
      secondaryAction: 'Установить',
    },
    en: {
      eyebrow: 'CLI Orchestrator',
      title: 'Talos',
      cardTitle: 'Your agents work. You keep the course.',
      summary: 'Local CLI orchestrator in Rust for running AI coding CLIs in Team and Pair modes. Binary releases with SHA-256 and Homebrew formula.',
      description: 'Local CLI orchestrator in Rust for coordinating AI coding CLIs in Team and Pair modes. Transparent task states, step logs, and fast recovery to the right diff.',
      type: 'CLI orchestrator',
      platform: 'macOS & Linux (aarch64, x86_64)',
      versionBadge: '0.1.2',
      stack: 'Rust · Homebrew',
      previewTitle: 'In Terminal',
      previewSubtitle: 'Deterministic Team and Pair cycle directly from your local console.',
      capabilities: [
        {
          number: '01',
          title: 'Team & Pair Modes',
          text: 'Separation into author and reviewer roles or parallel agent team workflow.',
        },
        {
          number: '02',
          title: 'Single Binary',
          text: 'Compiled with Rust for macOS and Linux with zero heavy runtime dependencies.',
        },
        {
          number: '03',
          title: 'SHA-256 Verification',
          text: 'Every release archive is accompanied by a dedicated checksum file.',
        },
        {
          number: '04',
          title: 'Local Logs',
          text: 'Execution history and diffs stay inside your repository, free from external clouds.',
        },
      ],
      installTitle: 'Quick Start',
      installSubtitle: 'Installation in a single command.',
      installSteps: [
        {
          number: '01',
          title: 'Install via Homebrew',
          description: 'Official Homebrew formula for macOS and Linux.',
          command: 'brew install avp-dev/apps/talos',
        },
        {
          number: '02',
          title: 'Or via install script',
          description: 'Automatic architecture detection with SHA-256 verification.',
          command: 'curl -fsSL https://raw.githubusercontent.com/AVP-Dev/talos/main/install.sh | sh',
        },
        {
          number: '03',
          title: 'Initialize in project',
          description: 'Verify version and initialize roles in repository.',
          command: 'talos --version && talos init',
        },
      ],
      faq: [
        {
          question: "What's new in v0.1.2?",
          answer: 'Added Linux aarch64 and x86_64 builds, Homebrew formula (talos.rb), and automatic .sha256 generation for every archive.',
        },
        {
          question: 'How to verify SHA-256 checksum?',
          answer: 'Download the archive and matching .sha256 file from the release, then run shasum -a 256 -c talos-*.tar.gz.sha256.',
        },
      ],
      primaryAction: 'Learn more',
      secondaryAction: 'Install',
    },
  },
};
