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
      previewShots: [
        {
          src: '/images/shots/talos/01-cockpit.png',
          title: 'Кокпит задач',
          caption: 'Мониторинг очереди задач и статусов агентов.',
        },
        {
          src: '/images/shots/talos/02-review.png',
          title: 'Ревью шагов',
          caption: 'Атомарный лог выполнения и проверка diff.',
        },
        {
          src: '/images/shots/talos/03-settings.png',
          title: 'Настройки и профили',
          caption: 'Конфигурация CLI и политики выполнения.',
        },
      ],
      support: {
        eyebrow: 'TALOS / ПОМОЩЬ',
        title: 'Оркестрация под контролем.',
        description: 'Установка бинарников, настройка Homebrew, контракты безопасности и ранбук оператора.',
        sections: [
          {
            title: 'Установка и проверка SHA-256',
            text: 'Релизы v0.1.2 доступны через Homebrew (brew install avp-dev/apps/talos) или прямым скриптом. Каждый архив сопровождается файлом .sha256 для проверки контрольной суммы перед запуском.',
          },
          {
            title: 'Интеграция с AI coding CLIs',
            text: 'Talos координирует Claude Code, Codex и Antigravity. Убедитесь, что необходимые CLI установлены в PATH и авторизованы.',
          },
          {
            title: 'Диагностика и логи',
            items: [
              'Проверьте статус раннера командой talos status.',
              'Логи выполнения сохраняются локально в директории .talos/ репозитория.',
              'При сбое сессии используйте talos doctor для проверки окружения.',
            ],
          },
        ],
        issuesNotice: 'GitHub Issues публичны. Не публикуйте токены и конфиденциальные данные.',
      },
      privacy: {
        eyebrow: 'TALOS / ДАННЫЕ И ПРИВАТНОСТЬ',
        title: 'Локальное исполнение. Без облаков.',
        description: 'Как CLI-оркестратор Talos изолирует задачи и защищает ваши исходники.',
        sections: [
          {
            title: 'Полная автономность',
            text: 'Talos исполняется исключительно локально на вашей машине. Он не отправляет код, логи или телеметрию на внешние серверы AVP-Dev.',
          },
          {
            title: 'Сетевые запросы',
            text: 'Единственные сетевые обращения осуществляются менеджером пакетов при установке/обновлении формулы Homebrew или бинарника с GitHub Releases.',
          },
          {
            title: 'Удаление данных',
            text: 'Удалите исполняемый файл talos и каталог .talos/ в рабочем репозитории для полной очистки локальных состояний.',
          },
        ],
        notice: 'Составлено на основе официальной документации проекта Talos.',
      },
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
          command: 'curl -fsSL https://raw.githubusercontent.com/AVP-Dev/talos/master/install.sh | sh',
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
      previewShots: [
        {
          src: '/images/shots/talos/01-cockpit.png',
          title: 'Task Cockpit',
          caption: 'Task queue monitoring and live agent statuses.',
        },
        {
          src: '/images/shots/talos/02-review.png',
          title: 'Step Review',
          caption: 'Atomic execution trace and diff validation.',
        },
        {
          src: '/images/shots/talos/03-settings.png',
          title: 'Config & Profiles',
          caption: 'CLI profile configuration and execution security policies.',
        },
      ],
      support: {
        eyebrow: 'TALOS / HELP',
        title: 'Orchestration under control.',
        description: 'Binary setup, Homebrew configuration, security contracts, and operator runbook.',
        sections: [
          {
            title: 'Installation & SHA-256 validation',
            text: 'Release v0.1.2 is distributed via Homebrew (brew install avp-dev/apps/talos) and shell install scripts. Checksum files are verified before execution.',
          },
          {
            title: 'AI coding CLI integration',
            text: 'Talos coordinates Claude Code, Codex, and Antigravity. Ensure CLI binaries are available in PATH and authenticated.',
          },
          {
            title: 'Diagnostics & logs',
            items: [
              'Check orchestrator status with talos status.',
              'Logs are preserved locally in your repository\'s .talos/ folder.',
              'Run talos doctor to diagnose runtime environments.',
            ],
          },
        ],
        issuesNotice: 'GitHub Issues are public. Do not post tokens or sensitive credentials.',
      },
      privacy: {
        eyebrow: 'TALOS / DATA & PRIVACY',
        title: 'Local execution. Zero clouds.',
        description: 'How the Talos CLI orchestrator isolates tasks and keeps source code confidential.',
        sections: [
          {
            title: 'Strictly on-device',
            text: 'Talos runs completely on your machine. No source code, diffs, or logs are transmitted to external AVP-Dev servers.',
          },
          {
            title: 'Network requests',
            text: 'Network activity is limited to package managers updating formulas or pulling releases from GitHub.',
          },
          {
            title: 'Data cleanup',
            text: 'Erase the talos binary and the repository .talos/ directory to clear all execution state.',
          },
        ],
        notice: 'Based on official open-source Talos project documentation.',
      },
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
          command: 'curl -fsSL https://raw.githubusercontent.com/AVP-Dev/talos/master/install.sh | sh',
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
