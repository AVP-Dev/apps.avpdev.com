import type { Project } from '../project-types';

export const clipText: Project = {
    slug: 'cliptext',
    repo: 'AVP-Dev/ClipText',
    category: 'Desktop tools',
    categoryRu: 'Настольные инструменты',
    accent: 'coral',
    symbol: 'clip',
    featured: false,
    order: 4,
    docs: 'https://github.com/AVP-Dev/ClipText#readme',
    platforms: ['Go', 'Chrome Extension'],
    copy: {
      ru: {
        eyebrow: 'Локальная расшифровка видео',
        title: 'ClipText',
        cardTitle: 'Из видео — в текст, который можно использовать.',
        summary: 'Локальный инструмент для транскрибации YouTube: субтитры, Whisper, экспорт и компактное веб-приложение.',
        description: 'ClipText сначала извлекает готовые субтитры, а при необходимости запускает локальный Whisper или подключённый OpenAI-совместимый API. Результат можно сохранить как текст, субтитры SRT или сегменты с временными метками.',
        type: 'Открытое приложение на Go',
        platform: 'Локальный веб-интерфейс · Chrome Extension',
        features: [
          'Сначала использует доступные субтитры, чтобы быстро получить текст.',
          'Поддерживает whisper.cpp и OpenAI-совместимые API.',
          'Экспортирует обычный текст, SRT и сегменты с временными метками.',
        ],
        useCases: [
          { title: 'Получить расшифровку', text: 'Вставить ссылку на YouTube и начать обработку локально.' },
          { title: 'Выбрать движок', text: 'Использовать субтитры, локальный Whisper или свой API.' },
          { title: 'Сохранить результат', text: 'Скопировать текст или скачать TXT/SRT.' },
        ],
        primaryAction: 'Открыть репозиторий',
        secondaryAction: 'Читать документацию',
      },
      en: {
        eyebrow: 'Local video transcription',
        title: 'ClipText',
        cardTitle: 'Turn a video into text you can use.',
        summary: 'A local YouTube transcription tool with subtitle-first processing, Whisper, exports, and a compact web UI.',
        description: 'ClipText uses available subtitles first, then can run local Whisper or a compatible API. Export plain text, timestamped segments, or SRT subtitles.',
        type: 'Open-source Go application',
        platform: 'Local web UI · Chrome Extension',
        features: [
          'Uses available subtitles first for a fast transcript.',
          'Supports whisper.cpp and OpenAI-compatible APIs.',
          'Exports plain text, SRT, and timestamped segments.',
        ],
        useCases: [
          { title: 'Transcribe', text: 'Paste a YouTube link and process it locally.' },
          { title: 'Choose an engine', text: 'Use subtitles, local Whisper, or your own API.' },
          { title: 'Export', text: 'Copy the transcript or download TXT/SRT.' },
        ],
        primaryAction: 'Open repository',
        secondaryAction: 'Read the documentation',
      },
    },
  };
