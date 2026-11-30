import type { Project } from '../project-types';

export const nyxVox: Project = {
  slug: 'nyx-vox',
  repo: 'AVP-Dev/nyx-vox',
  category: 'Desktop tools',
  categoryRu: 'Настольные инструменты',
  accentColor: '#7DD3FC',
  symbolText: 'NV',
  iconUrl: '/assets/nyx-vox-icon.png',
  featured: true,
  order: 1,
  website: 'https://nyx-vox.avpdev.com/',
  docs: 'https://github.com/AVP-Dev/nyx-vox#readme',
  platforms: ['macOS', 'Windows'],
  copy: {
    ru: {
      eyebrow: 'Голосовой интерфейс',
      title: 'NYX Vox',
      cardTitle: 'Говорите. Текст появляется там, где вы работаете.',
      summary: 'Настольный голосовой ввод на Rust и Tauri 2 с задержкой до 500 мс. Потоковое распознавание, локальный Whisper, умный VAD и мгновенная авто-вставка в активное окно.',
      description: 'Настольный голосовой интерфейс на Rust и Tauri 2 с задержкой до 500 мс. Потоковое распознавание, локальный Whisper, умный VAD и мгновенная авто-вставка в любое приложение.',
      type: 'Настольное приложение',
      platform: 'macOS (Apple Silicon) · Windows x64',
      versionBadge: '1.6.3',
      stack: 'Rust · Tauri 2 · Whisper · MIT',
      previewTitle: 'На рабочем столе',
      previewSubtitle: 'Мгновенная вставка в активное окно.',
      capabilities: [
        {
          number: '01',
          title: 'Потоковый ввод',
          text: 'Речь преобразуется в текст в реальном времени и передаётся напрямую в активное приложение.',
        },
        {
          number: '02',
          title: 'Локальный Whisper',
          text: 'Полностью офлайн-распознавание на устройстве или подключение облачных провайдеров.',
        },
        {
          number: '03',
          title: 'Умный VAD',
          text: 'Автоматическое определение начала и конца фразы без ложных срабатываний на фоне.',
        },
        {
          number: '04',
          title: 'Защита от потери',
          text: 'Резервная история и сценарии восстановления при сбое сети или системных разрешений.',
        },
      ],
      installTitle: 'Быстрый старт',
      installSubtitle: 'Минимум настройки. Сразу к работе.',
      installSteps: [
        {
          number: '01',
          title: 'Установить через Homebrew (macOS)',
          description: 'Устанавливает приложение в /Applications из официального tap-репозитория AVP-Dev.',
          command: 'brew install --cask avp-dev/apps/nyx-vox',
        },
        {
          number: '02',
          title: 'Скачать установщик v1.6.3',
          downloads: [
            {
              label: 'macOS (.dmg)',
              sublabel: 'Apple Silicon · 13.5 MB',
              url: 'https://github.com/AVP-Dev/nyx-vox/releases/download/v1.6.3/NYX.Vox_1.6.3_aarch64.dmg',
            },
            {
              label: 'Windows (.exe)',
              sublabel: 'x64 Setup · 7.4 MB',
              url: 'https://github.com/AVP-Dev/nyx-vox/releases/download/v1.6.3/NYX.Vox_1.6.3_x64-setup.exe',
            },
            {
              label: 'Windows (.msi)',
              sublabel: 'x64 Installer · 10.1 MB',
              url: 'https://github.com/AVP-Dev/nyx-vox/releases/download/v1.6.3/NYX.Vox_1.6.3_x64_en-US.msi',
            },
          ],
        },
      ],
      faq: [
        {
          question: 'Что нового в v1.6.3?',
          answer: 'Улучшена стабильность авто-вставки в macOS, обновлены подписи автообновления и оптимизирована работа локального VAD.',
        },
        {
          question: 'Нужно ли подключение к интернету?',
          answer: 'Нет, при выборе локальной модели Whisper распознавание полностью выполняется на вашем устройстве.',
        },
        {
          question: 'Как проверить подлинность сборки?',
          answer: 'Для каждой сборки в GitHub Release v1.6.3 приложены файлы .sig и манифест latest.json для проверки подписи.',
        },
      ],
      primaryAction: 'Подробнее',
      secondaryAction: 'Установить',
    },
    en: {
      eyebrow: 'Voice Interface',
      title: 'NYX Vox',
      cardTitle: 'Speak. Text lands where you work.',
      summary: 'Desktop voice input built with Rust and Tauri 2 with sub-500ms latency. Streaming transcription, local Whisper, smart VAD, and instant auto-paste into the active window.',
      description: 'Desktop voice interface built with Rust and Tauri 2 with sub-500ms latency. Streaming transcription, local Whisper, smart VAD, and instant auto-paste into any application.',
      type: 'Desktop application',
      platform: 'macOS (Apple Silicon) · Windows x64',
      versionBadge: '1.6.3',
      stack: 'Rust · Tauri 2 · Whisper · MIT',
      previewTitle: 'On Desktop',
      previewSubtitle: 'Instant insertion into the active window.',
      capabilities: [
        {
          number: '01',
          title: 'Streaming input',
          text: 'Speech is converted to text in real time and passed directly to the active application.',
        },
        {
          number: '02',
          title: 'Local Whisper',
          text: 'Fully offline on-device speech recognition or connection to cloud providers.',
        },
        {
          number: '03',
          title: 'Smart VAD',
          text: 'Automatic detection of speech start and end without background noise false triggers.',
        },
        {
          number: '04',
          title: 'Loss protection',
          text: 'Backup history and recovery workflows in case of network or system permission disruptions.',
        },
      ],
      installTitle: 'Quick Start',
      installSubtitle: 'Minimal setup. Straight to work.',
      installSteps: [
        {
          number: '01',
          title: 'Install via Homebrew (macOS)',
          description: 'Installs the app into /Applications from the official AVP-Dev tap repository.',
          command: 'brew install --cask avp-dev/apps/nyx-vox',
        },
        {
          number: '02',
          title: 'Download v1.6.3 installer',
          downloads: [
            {
              label: 'macOS (.dmg)',
              sublabel: 'Apple Silicon · 13.5 MB',
              url: 'https://github.com/AVP-Dev/nyx-vox/releases/download/v1.6.3/NYX.Vox_1.6.3_aarch64.dmg',
            },
            {
              label: 'Windows (.exe)',
              sublabel: 'x64 Setup · 7.4 MB',
              url: 'https://github.com/AVP-Dev/nyx-vox/releases/download/v1.6.3/NYX.Vox_1.6.3_x64-setup.exe',
            },
            {
              label: 'Windows (.msi)',
              sublabel: 'x64 Installer · 10.1 MB',
              url: 'https://github.com/AVP-Dev/nyx-vox/releases/download/v1.6.3/NYX.Vox_1.6.3_x64_en-US.msi',
            },
          ],
        },
      ],
      faq: [
        {
          question: "What's new in v1.6.3?",
          answer: 'Improved auto-paste stability on macOS, updated auto-updater signatures, and optimized local VAD performance.',
        },
        {
          question: 'Does it require an internet connection?',
          answer: 'No, when local Whisper is selected, speech recognition runs entirely on your device.',
        },
        {
          question: 'How to verify binary authenticity?',
          answer: 'Every build in GitHub Release v1.6.3 includes .sig signatures and a latest.json manifest for verification.',
        },
      ],
      primaryAction: 'Learn more',
      secondaryAction: 'Install',
    },
  },
};
