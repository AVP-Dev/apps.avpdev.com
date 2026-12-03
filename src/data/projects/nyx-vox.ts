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
      summary: 'Диктовка для macOS и Windows с локальным Whisper, облачным распознаванием и вставкой текста в активное окно.',
      description: 'Запускайте диктовку горячей клавишей в редакторе, чате или браузере. NYX Vox распознаёт речь, может отформатировать текст и вставляет готовый результат в активное поле ввода при включённой автовставке.',
      type: 'Настольное приложение',
      platform: 'macOS (Apple Silicon) · Windows x64',
      stack: 'Rust · Tauri 2 · Whisper',
      previewTitle: 'На рабочем столе',
      previewSubtitle: 'Диктовка, выбор движка и работа с результатом.',
      previewShots: [
        {
          src: '/images/shots/nyx-vox/live-streaming.gif',
          title: 'Потоковое распознавание',
          caption: 'Промежуточный текст появляется в плавающей панели во время диктовки.',
        },
        {
          src: '/images/shots/nyx-vox/standard-waveform.gif',
          title: 'Стандартная запись',
          caption: 'Плавающая панель показывает индикатор уровня звука во время записи.',
        },
        {
          src: '/images/shots/nyx-vox/result-quick-menu.png',
          title: 'Результат и быстрое меню',
          caption: 'Готовый текст можно отредактировать, скопировать или вставить в активное поле.',
        },
        {
          src: '/images/shots/nyx-vox/engine-settings.png',
          title: 'Настройки движков',
          caption: 'Выберите облачный движок или загрузите локальную модель Whisper.',
        },
        {
          src: '/images/shots/nyx-vox/dictation-history.png',
          title: 'История диктовки',
          caption: 'Просматривайте и копируйте сохранённые расшифровки.',
        },
      ],
      support: {
        eyebrow: 'NYX VOX / ПОМОЩЬ',
        title: 'Разберёмся.',
        description: 'Установка, разрешения macOS, настройка Whisper и сообщения об ошибках.',
        sections: [
          {
            title: 'Установка и обновление',
            text: 'На macOS используйте Homebrew или DMG и запускайте приложение из «Программ». На Windows скачайте EXE или MSI для x64. Актуальные установщики находятся на странице приложения.',
          },
          {
            title: 'Что-то не работает?',
            items: [
              'На macOS проверьте доступ к микрофону для записи и «Универсальный доступ» для автовставки.',
              'На Windows проверьте доступ к микрофону для классических приложений в параметрах конфиденциальности.',
              'Проверьте, что скачана актуальная версия для вашей архитектуры (Apple Silicon или Windows x64).',
              'Для локального распознавания загрузите модель Whisper. Для облачного движка проверьте ключ API и лимиты провайдера.',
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
        title: 'Как NYX Vox обрабатывает данные',
        description: 'Как текущая сборка NYX Vox обрабатывает аудио, историю диктовки и сетевые запросы.',
        sections: [
          {
            title: 'Локальное хранение данных',
            text: 'Приложение не требует учётной записи и не собирает телеметрию. Настройки, резервная история распознавания и загруженные модели Whisper хранятся локально в каталоге данных пользователя.',
          },
          {
            title: 'Обработка аудио и режимы работы',
            text: 'При локальном распознавании Whisper обрабатывает аудио на устройстве. Облачный движок получает аудио, а облачный форматтер получает распознанный текст. Запросы используют ключ API выбранного провайдера.',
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
          text: 'Во время диктовки можно видеть промежуточный текст. Готовый результат можно вставить в активное поле или скопировать.',
        },
        {
          number: '02',
          title: 'Локальный Whisper',
          text: 'После загрузки модели Whisper распознаёт речь без интернета. Облачные движки можно выбрать в настройках.',
        },
        {
          number: '03',
          title: 'Фильтрация фонового звука',
          text: 'Порог чувствительности помогает отсеивать тихий фон. Его можно настроить под микрофон и комнату.',
        },
        {
          number: '04',
          title: 'История диктовки',
          text: 'Сохранённые расшифровки можно просмотреть и скопировать из локальной истории.',
        },
      ],
      installTitle: 'Быстрый старт',
      installSubtitle: 'Установка на macOS и Windows',
      installSteps: [
        {
          number: '01',
          title: 'Установить через Homebrew (macOS)',
          description: 'Устанавливает приложение в /Applications из официального tap-репозитория AVP-Dev.',
          command: 'brew install --cask avp-dev/apps/nyx-vox',
        },
        {
          number: '02',
          title: 'Скачать установщик',
          latestReleaseDownloads: true,
        },
      ],
      faq: [
        {
          question: 'Как начать диктовку?',
          answer: 'Откройте поле ввода и нажмите ⌥ Option + пробел на macOS или Ctrl + пробел на Windows. Нажмите ещё раз, чтобы завершить запись. Готовый текст можно отредактировать, скопировать или автоматически вставить при включённой автовставке.',
        },
        {
          question: 'Как установить NYX Vox?',
          answer: 'На Mac с Apple Silicon установите приложение через Homebrew или скачайте DMG и перетащите приложение в «Программы». На Windows x64 запустите скачанный EXE или MSI и следуйте указаниям установщика.',
        },
        {
          question: 'Как обновить приложение?',
          answer: 'Проверьте обновления в настройках NYX Vox. Если установили приложение через Homebrew, используйте brew upgrade --cask avp-dev/apps/nyx-vox. Для ручного обновления скачайте актуальный установщик из раздела выше.',
        },
        {
          question: 'Зачем NYX Vox запрашивает разрешения на macOS?',
          answer: 'Микрофон нужен для записи, «Универсальный доступ» — для автовставки. Оба разрешения находятся в «Системные настройки → Конфиденциальность и безопасность». После замены приложения проверьте доступ у копии, которую запускаете из «Программ».',
        },
        {
          question: 'Можно ли диктовать без интернета?',
          answer: 'Выберите локальный Whisper в настройках движков и сначала загрузите модель. После этого распознавание работает офлайн. Облачные движки распознавания и облачное форматирование требуют интернета.',
        },
        {
          question: 'Что делает ИИ-форматирование?',
          answer: 'Если включить форматирование, выбранный облачный провайдер получит расшифровку и сможет поправить пунктуацию, регистр и разбивку на абзацы. Форматирование можно отключить в настройках движков.',
        },
        {
          question: 'Где настроить ключ API?',
          answer: 'Создайте ключ в кабинете выбранного облачного провайдера и добавьте его в разделе «Ключи» настроек NYX Vox. Если запрос не проходит, проверьте разрешения ключа и лимиты в кабинете провайдера.',
        },
        {
          question: 'Что проверить, если нет текста или он не вставляется?',
          answer: 'Если нет текста, проверьте доступ к микрофону и выбранный движок: для Whisper должна быть загружена модель, для облачного провайдера нужен действующий ключ. Если текст появился, проверьте автовставку, активное поле ввода и «Универсальный доступ» на macOS. Текст можно скопировать из карточки результата.',
        },
      ],
      primaryAction: 'Подробнее',
      secondaryAction: 'Установить',
    },
    en: {
      eyebrow: 'Voice Interface',
      title: 'NYX Vox',
      cardTitle: 'Speak. Text lands where you work.',
      summary: 'Dictation for macOS and Windows with local Whisper, cloud speech recognition, and automatic pasting into the active window.',
      description: 'Start dictating with a keyboard shortcut in an editor, chat, or browser. NYX Vox transcribes speech, can format the text, and pastes the result into the active field when Auto-paste is enabled.',
      type: 'Desktop application',
      platform: 'macOS (Apple Silicon) · Windows x64',
      stack: 'Rust · Tauri 2 · Whisper',
      previewTitle: 'On Desktop',
      previewSubtitle: 'Dictation, engine selection, and transcript editing.',
      previewShots: [
        {
          src: '/images/shots/nyx-vox/live-streaming.gif',
          title: 'Streaming transcription',
          caption: 'The floating panel shows partial text as you dictate.',
        },
        {
          src: '/images/shots/nyx-vox/standard-waveform.gif',
          title: 'Standard recording',
          caption: 'The floating panel shows an audio waveform while recording.',
        },
        {
          src: '/images/shots/nyx-vox/result-quick-menu.png',
          title: 'Transcript and quick menu',
          caption: 'Edit, copy, or paste the completed transcript into the active field.',
        },
        {
          src: '/images/shots/nyx-vox/engine-settings.png',
          title: 'Engine settings',
          caption: 'Choose a cloud speech engine or download a local Whisper model.',
        },
        {
          src: '/images/shots/nyx-vox/dictation-history.png',
          title: 'Dictation history',
          caption: 'Review and copy saved transcripts.',
        },
      ],
      support: {
        eyebrow: 'NYX VOX / HELP',
        title: 'Let\'s sort it out.',
        description: 'Installation, macOS permissions, Whisper setup, and bug reporting.',
        sections: [
          {
            title: 'Installation and updates',
            text: 'On macOS, install through Homebrew or the DMG and launch the app from Applications. On Windows, download the x64 EXE or MSI. Current installers are on the app page.',
          },
          {
            title: 'Troubleshooting checklist',
            items: [
              'On macOS, check Microphone access for recording and Accessibility access for automatic pasting.',
              'On Windows, allow desktop apps to access the microphone in Privacy & Security settings.',
              'Ensure you downloaded the proper release for your architecture (Apple Silicon vs Windows x64).',
              'Download a model for local Whisper. For a cloud engine, check the API key and usage limits in the provider’s dashboard.',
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
        title: 'How NYX Vox handles data',
        description: 'How current builds of NYX Vox process audio, dictation history, and network calls.',
        sections: [
          {
            title: 'Local data storage',
            text: 'The app requires no user accounts and collects zero telemetry. Preferences and models remain on your device.',
          },
          {
            title: 'Audio processing & operating modes',
            text: 'Local Whisper processes audio on your device. A cloud speech engine receives audio, and a cloud formatter receives the transcript. Requests use the selected provider’s API key.',
          },
          {
            title: 'Network requests',
            text: 'Update checks query GitHub Releases and latest.json. Package downloads connect to GitHub hosting infrastructure.',
          },
          {
            title: 'Data removal',
            text: 'Quit NYX Vox and remove its local data folder to delete stored models, settings, and dictation history.',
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
          text: 'See partial text as you dictate. Paste or copy the completed transcript.',
        },
        {
          number: '02',
          title: 'Local Whisper',
          text: 'Once you download a model, Whisper can transcribe offline. Cloud engines are also available in Settings.',
        },
        {
          number: '03',
          title: 'Background noise filtering',
          text: 'Adjust the sensitivity threshold to help filter quiet background sound in your room.',
        },
        {
          number: '04',
          title: 'Dictation history',
          text: 'Review and copy saved transcripts from your local history.',
        },
      ],
      installTitle: 'Quick Start',
      installSubtitle: 'Install on macOS and Windows',
      installSteps: [
        {
          number: '01',
          title: 'Install via Homebrew (macOS)',
          description: 'Installs the app into /Applications from the official AVP-Dev tap repository.',
          command: 'brew install --cask avp-dev/apps/nyx-vox',
        },
        {
          number: '02',
          title: 'Download an installer',
          latestReleaseDownloads: true,
        },
      ],
      faq: [
        {
          question: 'How do I start dictating?',
          answer: 'Focus a text field and press Option + Space on macOS or Ctrl + Space on Windows. Press the shortcut again to stop recording. You can edit or copy the transcript, or have it pasted automatically when Auto-paste is enabled.',
        },
        {
          question: 'How do I install NYX Vox?',
          answer: 'On an Apple Silicon Mac, install via Homebrew or open the DMG and drag the app into Applications. On Windows x64, run the downloaded EXE or MSI and follow the setup wizard.',
        },
        {
          question: 'How do I update the app?',
          answer: 'Check for updates in NYX Vox settings. For a Homebrew installation, run brew upgrade --cask avp-dev/apps/nyx-vox. To update manually, download the latest installer from the section above.',
        },
        {
          question: 'Why does NYX Vox need permissions on macOS?',
          answer: 'Microphone access lets NYX Vox record. Accessibility access lets it paste automatically. Both are under System Settings → Privacy & Security. After replacing the app, check permissions for the copy you open from Applications.',
        },
        {
          question: 'Can I dictate offline?',
          answer: 'Select local Whisper in engine settings and download a model first. Once downloaded, speech recognition works offline. Cloud transcription and formatting require an internet connection.',
        },
        {
          question: 'What does AI formatting do?',
          answer: 'When formatting is enabled, the selected cloud provider receives the transcript and can adjust punctuation, capitalization, and paragraphs. You can turn formatting off in engine settings.',
        },
        {
          question: 'Where do I set up an API key?',
          answer: 'Create a key in your cloud provider’s dashboard and add it in the Keys section of NYX Vox settings. If a request fails, check the key’s permissions and your usage limits in the provider’s dashboard.',
        },
        {
          question: 'What should I check if no text appears or it does not paste?',
          answer: 'If there is no transcript, check Microphone access and the selected engine. Whisper needs a downloaded model and cloud providers need a valid key. If a transcript appears, check Auto-paste, the focused text field and Accessibility on macOS. You can also copy the transcript from the result card.',
        },
      ],
      primaryAction: 'Learn more',
      secondaryAction: 'Install',
    },
  },
};
