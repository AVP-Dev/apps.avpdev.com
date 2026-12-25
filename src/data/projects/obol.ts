import type { Project } from '../project-types';

export const obol: Project = {
  slug: 'obol',
  repo: 'AVP-Dev/obol',
  category: 'Self-hosted apps',
  categoryRu: 'Self-hosted сервисы',
  accentColor: '#EF4444',
  symbolText: 'OB',
  iconUrl: '/assets/obol-icon.svg',
  featured: false,
  order: 5,
  website: 'https://github.com/AVP-Dev/obol',
  docs: 'https://github.com/AVP-Dev/obol#readme',
  platforms: ['Docker', 'Linux', 'macOS', 'Windows', 'PWA'],
  copy: {
    ru: {
      eyebrow: 'Self-hosted мини-CRM',
      title: 'Obol',
      cardTitle: 'Учёт работы и заработка. Без облаков и лишней бухгалтерии.',
      summary: 'Лёгкая self-hosted мини-CRM и система учёта заработка по разным направлениям: один Go-бинарник, SQLite, React PWA и встроенный Telegram-бот.',
      description: 'Личный self-hosted инструмент для учёта работы и дохода по нескольким независимым направлениям — основная работа, подработки, фриланс и разовые заказы. Один Go-бинарник, единая база SQLite без PostgreSQL/Redis, адаптивное PWA и встроенный Telegram-бот для быстрого ввода работ, напоминаний, опросов и бэкапов.',
      type: 'Self-hosted веб-приложение',
      platform: 'Docker (amd64/arm64) · Go · PWA',
      stack: 'Go · React 19 · SQLite · Telegram Bot',
      previewTitle: 'В браузере и на телефоне',
      previewSubtitle: 'Дашборд месяца, календарь посещаемости, заказы, выплаты и настройки.',
      previewShots: [
        {
          src: '/images/shots/obol/01-dashboard-light.png',
          title: 'Дашборд и план/факт месяца',
          caption: 'Формула месяца: выполненные работы, оклад, доп. начисления и выплаты за прошлый месяц.',
        },
        {
          src: '/images/shots/obol/02-calendar-dark.png',
          title: 'Календарь посещаемости (тёмная тема)',
          caption: 'Пересчёт оклада по рабочим дням, отпускам, больничным и дополнительным сменам.',
        },
        {
          src: '/images/shots/obol/03-orders.png',
          title: 'Заказы и клиенты',
          caption: 'Мини-CRM со статусами, дедлайнами, кастомными полями и историей изменений.',
        },
        {
          src: '/images/shots/obol/04-accruals.png',
          title: 'Оклад, выплаты и начисления',
          caption: 'Контроль аванса, основной зарплаты, премий и переносов выплат.',
        },
        {
          src: '/images/shots/obol/05-period-stats.png',
          title: 'Статистика за период',
          caption: 'Интерактивный график с произвольным диапазоном, пресетами и производственным календарём.',
        },
        {
          src: '/images/shots/obol/06-settings.png',
          title: 'Настройки и Telegram-бот',
          caption: 'Управление профилями, страной календаря, уведомлениями и ротируемыми SQLite-бэкапами.',
        },
      ],
      support: {
        eyebrow: 'OBOL / ПОМОЩЬ',
        title: 'Свой сервер, свои данные.',
        description: 'Запуск в Docker или одиночным Go-бинарником, настройка Telegram-бота, бэкапов и производственного календаря.',
        sections: [
          {
            title: 'Запуск через Docker Compose',
            text: 'Клонируйте репозиторий, скопируйте .env.example в .env (при необходимости поменяйте TZ) и выполните docker compose up -d --build. Интерфейс откроется на http://localhost:8080. Готовые multi-arch образы публикуются в GHCR для linux/amd64 и linux/arm64.',
          },
          {
            title: 'Подключение Telegram-бота',
            text: 'Создайте бота через @BotFather, вставьте токен в Настройки → Система, Telegram и бэкапы (или задайте TELEGRAM_BOT_TOKEN в .env) и привяжите аккаунт одноразовым кодом /link КОД.',
          },
          {
            title: 'Восстановление и диагностика',
            items: [
              'Проверка здоровья контейнера: wget -qO- http://127.0.0.1:8080/api/health.',
              'Восстановление локальной БД SQLite: ./scripts/restore.sh ./backups/backup.sqlite /path/to/obol.sqlite.',
              'В Telegram-бэкапах токен бота и активные сессии автоматически вырезаются — после восстановления задайте токен заново.',
            ],
          },
        ],
        issuesNotice: 'GitHub Issues публичны. Не публикуйте токены Telegram-бота, пароли или дампы базы данных.',
      },
      privacy: {
        eyebrow: 'OBOL / ДАННЫЕ И ПРИВАТНОСТЬ',
        title: 'Все данные остаются у вас.',
        description: 'Как self-hosted приложение Obol хранит рабочие записи, защищает доступ и обрабатывает резервные копии.',
        sections: [
          {
            title: 'Локальная база SQLite',
            text: 'Все профили, заказы, работы, выплаты и настройки хранятся в едином файле SQLite (WAL mode) на вашем сервере или компьютере. Внешних облаков, аналитики и CDN-шрифтов нет.',
          },
          {
            title: 'Авторизация и безопасность',
            text: 'Пароли хранятся в виде bcrypt-хэшей, сессии — в виде SHA-256 хэшей в SQLite с cookie HttpOnly и SameSite=Lax (Secure при HTTPS). Встроен rate-limiter на вход и экранирование формул при CSV-экспорте.',
          },
          {
            title: 'Telegram и производственный календарь',
            text: 'При включении Telegram-бота сообщения и бэкапы отправляются напрямую через Bot API в указанный вами чат; токен бота и активные сессии автоматически вырезаются из копий. Для производственного календаря используется isdayoff.ru (можно отключить через OBOL_CALENDAR_COUNTRY=off).',
          },
        ],
        notice: 'Составлено на основе официальной документации проекта Obol.',
      },
      capabilities: [
        {
          number: '01',
          title: 'Независимые профили',
          text: 'Отдельные разделы, валюта, график работы и правила расчёта дохода для каждого направления.',
        },
        {
          number: '02',
          title: 'План / Факт и календарь',
          text: 'Автопересчёт оклада по рабочим дням, больничным и отпускам, статистика за любой период.',
        },
        {
          number: '03',
          title: 'Мини-CRM и мультивалюта',
          text: 'Заказы, клиенты, дедлайны, кастомные поля, неизменяемый снимок тарифа и поддержка BYN, RUB, USD, EUR, USDT.',
        },
        {
          number: '04',
          title: 'Telegram-бот и бэкапы',
          text: 'Ввод работ из чата, напоминания, опросы посещаемости и отправка очищенных SQLite-снимков по расписанию.',
        },
      ],
      installTitle: 'Быстрый старт',
      installSubtitle: 'Запуск через Docker Compose или одиночный Go-бинарник.',
      installSteps: [
        {
          number: '01',
          title: 'Клонировать и создать .env',
          description: 'Скачайте репозиторий и задайте часовой пояс TZ при необходимости.',
          command: 'git clone https://github.com/AVP-Dev/obol.git && cd obol && cp .env.example .env',
        },
        {
          number: '02',
          title: 'Запустить через Docker Compose',
          description: 'Сборка multi-arch контейнера с именованным томом obol_data для SQLite.',
          command: 'docker compose up -d --build',
        },
        {
          number: '03',
          title: 'Открыть и настроить',
          description: 'Создайте аккаунт владельца, выберите шаблоны профилей и при желании подключите Telegram-бота через /link.',
          command: 'open http://localhost:8080',
        },
      ],
      faq: [
        {
          question: 'Это домашняя бухгалтерия расходов?',
          answer: 'Нет. Obol сфокусирован только на доходе от работы: выполненных операциях, заказах/клиентах, окладе, премиях, авансах и выплатах. Категорий расходов и чеков здесь нет.',
        },
        {
          question: 'Нужны ли PostgreSQL или Redis?',
          answer: 'Нет. Всё хранится в едином файле SQLite (WAL mode) с встроенными миграциями и снимками VACUUM INTO.',
        },
        {
          question: 'Можно ли запустить без Docker?',
          answer: 'Да. Бэкенд использует pure-Go драйвер modernc.org/sqlite (CGO_ENABLED=0), поэтому собирается в один бинарник для Linux, macOS и Windows.',
        },
        {
          question: 'Как сменить валюту и страну производственного календаря?',
          answer: 'Валюта настраивается внутри каждого профиля в веб-интерфейсе (доступны пресеты и любой ISO-код). Страна календаря задаётся переменной OBOL_CALENDAR_COUNTRY или в Настройки → Система (можно указать off).',
        },
      ],
      primaryAction: 'Подробнее',
      secondaryAction: 'Установить',
    },
    en: {
      eyebrow: 'Self-hosted Mini-CRM',
      title: 'Obol',
      cardTitle: 'Work and earnings tracking. Self-hosted, no bloat.',
      summary: 'Lightweight self-hosted mini-CRM and earnings tracker across multiple work streams: single Go binary, SQLite, React PWA, and built-in Telegram bot.',
      description: 'A personal self-hosted tool for tracking work and income across independent streams — full-time job, side gigs, freelance, and one-off orders. One Go binary, single SQLite database with no PostgreSQL/Redis, responsive PWA, and a built-in Telegram bot for logging work, reminders, check-ins, and backups.',
      type: 'Self-hosted web app',
      platform: 'Docker (amd64/arm64) · Go · PWA',
      stack: 'Go · React 19 · SQLite · Telegram Bot',
      previewTitle: 'Web & Mobile PWA',
      previewSubtitle: 'Monthly dashboard, attendance calendar, orders, payouts, and system settings.',
      previewShots: [
        {
          src: '/images/shots/obol/01-dashboard-light.png',
          title: 'Monthly Dashboard (Light Theme)',
          caption: 'Transparent monthly formula: completed work, base salary, extra accruals, and prior-month payouts.',
        },
        {
          src: '/images/shots/obol/02-calendar-dark.png',
          title: 'Attendance Calendar (Dark Theme)',
          caption: 'Automatic salary recalculation for working days, vacations, sick leave, and extra shifts.',
        },
        {
          src: '/images/shots/obol/03-orders.png',
          title: 'Orders & Clients',
          caption: 'Mini-CRM with statuses, deadlines, custom fields, and status change history.',
        },
        {
          src: '/images/shots/obol/04-accruals.png',
          title: 'Salary, Payouts & Accruals',
          caption: 'Track advances, main salary payouts, bonuses, and carried-over payments.',
        },
        {
          src: '/images/shots/obol/05-period-stats.png',
          title: 'Period Statistics',
          caption: 'Interactive chart with custom date ranges, presets, and public holiday calendar.',
        },
        {
          src: '/images/shots/obol/06-settings.png',
          title: 'Settings & Telegram Bot',
          caption: 'Manage profiles, calendar country, reminders, and rotated SQLite backups.',
        },
      ],
      support: {
        eyebrow: 'OBOL / HELP',
        title: 'Your server, your data.',
        description: 'Running with Docker or a standalone Go binary, configuring the Telegram bot, backups, and work calendar.',
        sections: [
          {
            title: 'Docker Compose Setup',
            text: 'Clone the repository, copy .env.example to .env (adjust TZ if needed), and run docker compose up -d --build. The UI runs at http://localhost:8080. Prebuilt multi-arch images are published to GHCR for linux/amd64 and linux/arm64.',
          },
          {
            title: 'Connecting the Telegram Bot',
            text: 'Create a bot via @BotFather, paste the token in Settings → System, Telegram & Backups (or set TELEGRAM_BOT_TOKEN in .env), and link your account with the one-time /link CODE command.',
          },
          {
            title: 'Restore & Diagnostics',
            items: [
              'Container health check: wget -qO- http://127.0.0.1:8080/api/health.',
              'Restore a local SQLite database: ./scripts/restore.sh ./backups/backup.sqlite /path/to/obol.sqlite.',
              'Telegram backups automatically strip the bot token and active sessions — re-enter the token after restoring.',
            ],
          },
        ],
        issuesNotice: 'GitHub Issues are public. Do not post Telegram bot tokens, passwords, or database dumps.',
      },
      privacy: {
        eyebrow: 'OBOL / DATA & PRIVACY',
        title: 'Your data stays with you.',
        description: 'How self-hosted Obol stores records, protects access, and handles backups.',
        sections: [
          {
            title: 'Single Local SQLite Database',
            text: 'All profiles, orders, work logs, payouts, and settings live in a single SQLite file (WAL mode) on your server or machine. Zero external clouds, analytics, or CDN fonts.',
          },
          {
            title: 'Authentication & Security',
            text: 'Passwords use bcrypt hashes, sessions use SHA-256 hashes in SQLite with HttpOnly and SameSite=Lax cookies (Secure over HTTPS). Includes login rate-limiting and CSV formula escaping.',
          },
          {
            title: 'Telegram & Work Calendar',
            text: 'When enabled, the Telegram bot talks directly to the Bot API for your chat; tokens and sessions are stripped from backups. Public holidays use isdayoff.ru (disable with OBOL_CALENDAR_COUNTRY=off).',
          },
        ],
        notice: 'Based on official open-source Obol project documentation.',
      },
      capabilities: [
        {
          number: '01',
          title: 'Independent Profiles',
          text: 'Dedicated modules, currency, schedule, and income rules for each work stream.',
        },
        {
          number: '02',
          title: 'Plan / Fact & Calendar',
          text: 'Automatic salary recalculation for working days, sick leave, and vacations plus period statistics.',
        },
        {
          number: '03',
          title: 'Mini-CRM & Multi-Currency',
          text: 'Orders, clients, deadlines, custom fields, immutable rate snapshots, and BYN, RUB, USD, EUR, USDT support.',
        },
        {
          number: '04',
          title: 'Telegram Bot & Backups',
          text: 'Log work from chat, get reminders and attendance check-ins, and receive sanitized SQLite backups.',
        },
      ],
      installTitle: 'Quick Start',
      installSubtitle: 'Run with Docker Compose or a single Go binary.',
      installSteps: [
        {
          number: '01',
          title: 'Clone and create .env',
          description: 'Download the repository and set your TZ timezone if needed.',
          command: 'git clone https://github.com/AVP-Dev/obol.git && cd obol && cp .env.example .env',
        },
        {
          number: '02',
          title: 'Start with Docker Compose',
          description: 'Builds the container with a persistent obol_data volume for SQLite.',
          command: 'docker compose up -d --build',
        },
        {
          number: '03',
          title: 'Open and configure',
          description: 'Create the owner account, choose profile templates, and optionally link Telegram with /link.',
          command: 'open http://localhost:8080',
        },
      ],
      faq: [
        {
          question: 'Is this a personal expense tracker?',
          answer: 'No. Obol focuses strictly on work income: completed tasks, orders/clients, base salary, bonuses, advances, and payouts. It does not track everyday expenses or receipts.',
        },
        {
          question: 'Does it require PostgreSQL or Redis?',
          answer: 'No. Everything is stored in a single SQLite file (WAL mode) with embedded migrations and VACUUM INTO snapshots.',
        },
        {
          question: 'Can I run it without Docker?',
          answer: 'Yes. The backend uses the pure-Go modernc.org/sqlite driver (CGO_ENABLED=0) and compiles into a single binary for Linux, macOS, and Windows.',
        },
        {
          question: 'How do I change the currency and holiday calendar?',
          answer: 'Currency is configured per profile in the web UI (presets plus any ISO code). The calendar country is set via OBOL_CALENDAR_COUNTRY or Settings → System (use off to disable).',
        },
      ],
      primaryAction: 'Learn more',
      secondaryAction: 'Install',
    },
  },
};
