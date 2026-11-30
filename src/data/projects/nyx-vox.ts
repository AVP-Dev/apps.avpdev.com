import type { Project } from '../project-types';

export const nyxVox: Project = {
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
  };
