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
  website: 'https://apps.avpdev.com/',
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
      stack: 'Rust · Tauri 2 · Whisper',
      previewTitle: 'На рабочем столе',
      previewSubtitle: 'Мгновенная вставка в активное окно.',
      previewShots: [
        {
          src: '/images/shots/nyx-vox/01-recording-en.png',
          title: 'Активная запись',
          caption: 'Распознанная речь появляется в пилюле во время диктовки.',
        },
        {
          src: '/images/shots/nyx-vox/02-settings-en.png',
          title: 'Настройки движков',
          caption: 'Выбор движка и локальной модели Whisper. Боковая панель показывает иконки в свёрнутом виде.',
        },
        {
          src: '/images/shots/nyx-vox/03-result-en.png',
          title: 'Карточка результата',
          caption: 'Правка, копирование и вставка готового текста в активное окно.',
        },
      ],
      support: {
        eyebrow: 'NYX VOX / ПОМОЩЬ',
        title: 'Разберёмся.',
        description: 'Установка, системные разрешения, настройка локального Whisper и прямой канал в проект. Без форм, которые уходят в никуда.',
        sections: [
          {
            title: 'NYX Vox 1.6.3: авто-вставка и подписи обновлений',
            text: 'В релизе v1.6.3 улучшена стабильность вставки текста в активное окно на macOS и обновлены файлы проверки подписи (.sig и latest.json). Если авто-вставка не срабатывает в конкретном редакторе или терминале, проверьте, что NYX Vox добавлен в Системные настройки → Конфиденциальность и безопасность → Универсальный доступ.',
          },
          {
            title: 'Установка и обновление через Homebrew',
            text: 'На macOS используйте один способ установки: либо Homebrew Cask (brew install --cask avp-dev/apps/nyx-vox), либо ручную установку из .dmg. При переходе на Homebrew удалите старую копию из /Applications, сохранив настройки и модели.',
          },
          {
            title: 'Что-то не работает?',
            items: [
              'Убедитесь, что выданы разрешения на Микрофон и Универсальный доступ (Accessibility).',
              'Проверьте, что скачана актуальная версия для вашей архитектуры (Apple Silicon или Windows x64).',
              'При локальном распознавании убедитесь, что выбранная модель Whisper загружена и не блокируется защитными средствами.',
            ],
          },
          {
            title: 'Как сообщить об ошибке',
            text: 'Укажите версию ОС, версию NYX Vox, шаги воспроизведения и ожидаемый результат. Не прикладывайте к публичному обращению фрагменты продиктованных личных текстов или ключи API.',
          },
          {
            title: 'Удаление приложения и данных',
            items: [
              'Закройте NYX Vox и удалите приложение из /Applications (или выполните brew uninstall --cask avp-dev/apps/nyx-vox).',
              'Чтобы удалить загруженные модели Whisper и конфигурацию, сотрите локальный каталог данных приложения.',
            ],
          },
        ],
        issuesNotice: 'GitHub Issues публичны и требуют учётную запись GitHub. Не публикуйте токены и личные данные.',
      },
      privacy: {
        eyebrow: 'NYX VOX / ДАННЫЕ И ПРИВАТНОСТЬ',
        title: 'Ваш голос. На вашем устройстве.',
        description: 'Как текущая сборка NYX Vox обрабатывает аудио, историю диктовки и сетевые запросы.',
        sections: [
          {
            title: 'Локальное хранение данных',
            text: 'Приложение не требует учётной записи и не собирает телеметрию. Настройки, резервная история распознавания и загруженные модели Whisper хранятся локально в каталоге данных пользователя.',
          },
          {
            title: 'Обработка аудио и режимы работы',
            text: 'В локальном режиме аудиопоток обрабатывается на вашем процессоре с помощью Whisper и не покидает компьютер. При явном выборе внешнего провайдера аудио передаётся напрямую по вашему API-ключу в соответствии с политикой выбранного сервиса.',
          },
          {
            title: 'Сетевые запросы',
            text: 'Проверка обновлений использует манифест latest.json и релизы GitHub; установка через Homebrew обращается к формулам GitHub/Homebrew. Инфраструктура раздачи получает стандартные технические метаданные HTTP-запроса (включая IP-адрес).',
          },
          {
            title: 'Удаление данных',
            text: 'Закройте приложение, удалите бинарный файл и сотрите локальный каталог конфигурации. После этого на устройстве не остаётся сохранённых моделей и истории диктовки.',
          },
          {
            title: 'Вопросы по приватности',
            text: 'Используйте страницу поддержки. Обращения в GitHub Issues публичны — не включайте в них конфиденциальные данные.',
          },
        ],
        notice: 'Составлено на основе открытой документации проекта NYX Vox.',
      },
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
      stack: 'Rust · Tauri 2 · Whisper',
      previewTitle: 'On Desktop',
      previewSubtitle: 'Instant insertion into the active window.',
      previewShots: [
        {
          src: '/images/shots/nyx-vox/01-recording-en.png',
          title: 'Active Recording',
          caption: 'Recognized speech appears in the pill as you dictate.',
        },
        {
          src: '/images/shots/nyx-vox/02-settings-en.png',
          title: 'Engine Settings',
          caption: 'Select a speech engine or an on-device Whisper model. The collapsed sidebar shows icons.',
        },
        {
          src: '/images/shots/nyx-vox/03-result-en.png',
          title: 'Result Card',
          caption: 'Edit, copy, or paste the completed transcript into the active window.',
        },
      ],
      support: {
        eyebrow: 'NYX VOX / HELP',
        title: 'Let\'s sort it out.',
        description: 'Installation, system permissions, on-device Whisper setup, and direct project channel.',
        sections: [
          {
            title: 'NYX Vox 1.6.3: auto-paste & update signatures',
            text: 'Release v1.6.3 improves window paste stability on macOS and updates cryptographic signature assets (.sig and latest.json). Grant Accessibility permissions if typing does not trigger.',
          },
          {
            title: 'Homebrew installation & updates',
            text: 'On macOS, pick one installation route: either Homebrew Cask (brew install --cask avp-dev/apps/nyx-vox) or manual .dmg installation.',
          },
          {
            title: 'Troubleshooting checklist',
            items: [
              'Verify Microphone and Accessibility permissions are granted.',
              'Ensure you downloaded the proper release for your architecture (Apple Silicon vs Windows x64).',
              'Check that the on-device Whisper model is fully downloaded and unblocked.',
            ],
          },
          {
            title: 'Filing a bug report',
            text: 'Include your OS version, NYX Vox version, exact reproduction steps, and expected outcome. Never attach private voice recordings or secret API keys.',
          },
          {
            title: 'Data & application removal',
            items: [
              'Quit NYX Vox and delete the application from /Applications.',
              'Remove the user configuration directory to clear models and local transcription cache.',
            ],
          },
        ],
        issuesNotice: 'GitHub Issues are public. Do not submit sensitive tokens or private information.',
      },
      privacy: {
        eyebrow: 'NYX VOX / DATA & PRIVACY',
        title: 'Your voice. On your device.',
        description: 'How current builds of NYX Vox process audio, dictation history, and network calls.',
        sections: [
          {
            title: 'Local data storage',
            text: 'The app requires no user accounts and collects zero telemetry. Preferences and models remain on your device.',
          },
          {
            title: 'Audio processing & operating modes',
            text: 'In local mode, speech is transcribed on your hardware via Whisper and never leaves your computer. Cloud STT only sends audio when explicitly chosen using your personal API key.',
          },
          {
            title: 'Network requests',
            text: 'Update checks query GitHub Releases and latest.json. Package downloads connect to GitHub hosting infrastructure.',
          },
          {
            title: 'Data removal',
            text: 'Delete the app and erase the application support folder to leave zero local footprints.',
          },
          {
            title: 'Privacy inquiries',
            text: 'Use the support page and GitHub Issues for project questions.',
          },
        ],
        notice: 'Based on official open-source NYX Vox project documentation.',
      },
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
