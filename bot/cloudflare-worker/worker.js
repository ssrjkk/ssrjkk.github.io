// projects.json
var projects_default = {
  github: "ssrjkk",
  hub: "https://ssrjkk.github.io/",
  bot: "https://t.me/ssrjkk_bot",
  projects: [
    {
      name: "bothive",
      title: "BotHive",
      lang: "TypeScript",
      stars: 0,
      desc: "Self-hosted оркестратор ботов для восьми платформ: очереди BullMQ и DLQ, скрипты в песочнице, подписанные вебхуки и метрики Prometheus. На сайте интерактивное демо панели.\nСтек: TypeScript, Fastify, React, Redis, PostgreSQL",
      desc_en: "Self-hosted bot orchestration for eight platforms: BullMQ and dead-letter queues, sandboxed scripts, signed webhooks and Prometheus metrics. The site includes an interactive dashboard demo.\nStack: TypeScript, Fastify, React, Redis, PostgreSQL",
      repo: "https://github.com/ssrjkk/bothive",
      site: "https://ssrjkk.github.io/bothive/",
      shot: "https://raw.githubusercontent.com/ssrjkk/ssrjkk/c509459b84545495dd3b43d6a204204a1bef4a3e/assets/shots/bothive.jpg",
      links: [
        {
          name: "API",
          url: "https://github.com/ssrjkk/bothive/blob/main/docs/api.md"
        },
        {
          name: "ADR",
          url: "https://github.com/ssrjkk/bothive/blob/main/docs/adr/README.md"
        },
        {
          name: "Deploy",
          url: "https://github.com/ssrjkk/bothive/blob/main/docs/deployment.md"
        }
      ]
    },
    {
      name: "fruktovy",
      title: "Фруктовая лавка",
      lang: "HTML, CSS, JavaScript",
      stars: 0,
      desc: "Витрина фруктовой лавки в Санкт-Петербурге: 25 позиций, поиск, корзина с повтором заказа, конструктор 3D-ящика и сезонный календарь. Сайт готовит заявку; покупатель отправляет её сам в Telegram. Оплаты на сайте нет.\nСтек: HTML, CSS, JavaScript, Node (гейт качества), GitHub Actions (Pages)",
      desc_en: "Fruit shop storefront in Saint Petersburg: 25 items, search, a cart with reorder, a 3D crate builder and a seasonal calendar. The site prepares a draft; buyers send it in Telegram themselves. No on-site payment.\nStack: HTML, CSS, JavaScript, Node (quality gate), GitHub Actions (Pages)",
      repo: "https://github.com/ssrjkk/fruktovy",
      site: "https://ssrjkk.github.io/fruktovy/",
      shot: "https://raw.githubusercontent.com/ssrjkk/ssrjkk/c509459b84545495dd3b43d6a204204a1bef4a3e/assets/shots/fruktovy.jpg",
      links: [
        {
          name: "Документация / Docs",
          url: "https://github.com/ssrjkk/fruktovy/blob/main/README.ru.md"
        },
        {
          name: "Deploy",
          url: "https://github.com/ssrjkk/fruktovy/blob/main/AGENT_DEPLOY.md"
        }
      ]
    },
    {
      name: "our-jamon",
      title: "Наш Хамон",
      lang: "TypeScript, Next.js, JavaScript",
      stars: 0,
      desc: "Демо-витрина лавки на Сытном рынке: наборы, каталог, поиск, корзина и доставка. GitHub Pages готовит черновик заявки для Telegram, WhatsApp или почты. Цены, вес и доставку подтверждает лавка; онлайн-оплата в демо не подключена.\nСтек: TypeScript, Next.js, JavaScript, Playwright, GitHub Actions",
      desc_en: "Demo storefront for a deli at Sytny Market: tasting sets, catalogue, search, cart and delivery. GitHub Pages prepares a draft for Telegram, WhatsApp or email. The shop confirms prices, weight and delivery; the demo does not take payments.\nStack: TypeScript, Next.js, JavaScript, Playwright, GitHub Actions",
      repo: "https://github.com/ssrjkk/our-jamon",
      site: "https://ssrjkk.github.io/our-jamon/",
      shot: "https://raw.githubusercontent.com/ssrjkk/ssrjkk/8968a646e915e23b521620f4d1d1a89da8da7c6c/assets/shots/our-jamon.jpg",
      links: [
        {
          name: "Releases",
          url: "https://github.com/ssrjkk/our-jamon/blob/main/RELEASE.md"
        },
        {
          name: "Shop guide",
          url: "https://github.com/ssrjkk/our-jamon/blob/main/shop/README.md"
        }
      ]
    },
    {
      name: "watix-demo",
      title: "Watix",
      lang: "JavaScript, HTML, CSS",
      stars: 0,
      private: true,
      desc: "Демо магазина часов и навигации: каталог, поиск, карточки товаров и корзина. Цены тестовые, заказы и оплата отключены.\nСтек: HTML, CSS, JavaScript",
      desc_en: "Demo storefront for watches and navigation gear: catalogue, search, product pages and cart. Sample prices only; ordering and payment are disabled.\nStack: HTML, CSS, JavaScript",
      site: "https://ssrjkk.github.io/watix-demo/",
      shot: "https://raw.githubusercontent.com/ssrjkk/ssrjkk/0d9f854a6d9f89fdde181bd7f63052394cde48e7/assets/shots/watix-demo.jpg"
    },
    {
      name: "dn-s-Deli",
      title: "Dikman’s Deli",
      lang: "HTML, CSS, JavaScript",
      stars: 0,
      desc: "Сайт кухни «Дикман’s Deli» на Сытном рынке: меню, предзаказ, офисные обеды и условия для HoReCa. Форма HoReCa готовит письмо, которое посетитель отправляет сам.\nСтек: HTML, CSS, JavaScript; продакшен: REG.RU",
      desc_en: "Website for Dikman’s Deli at Sytny Market: menu, pre-orders, office lunches and HoReCa. The HoReCa form drafts an email; the visitor sends it themselves.\nStack: HTML, CSS, JavaScript; production hosting: REG.RU",
      repo: "https://github.com/ssrjkk/dn-s-Deli",
      site: "https://dikmansdeli.ru/",
      shot: "https://raw.githubusercontent.com/ssrjkk/ssrjkk/c509459b84545495dd3b43d6a204204a1bef4a3e/assets/shots/dn-s-Deli.jpg",
      links: [
        {
          name: "Menu PDF",
          url: "https://dikmansdeli.ru/docs/dikmans-deli-menu.pdf"
        },
        {
          name: "HoReCa PDF",
          url: "https://dikmansdeli.ru/dikmans-deli-horeca.pdf"
        }
      ]
    },
    {
      name: "raven",
      title: "Raven",
      lang: "Python, TS, Go, Rust",
      stars: 3,
      desc: "Self-hosted MCP-сервер: 66 инструментов по stdio и HTTP, изоляция воркспейса, авторизация по ключам, MIT.\nСтек: Python, FastAPI, MCP, Rust/Go",
      desc_en: "Self-hosted MCP server: 66 tools over stdio and HTTP, workspace confinement, keyed auth, MIT licensed.\nStack: Python, FastAPI, MCP, Rust/Go",
      repo: "https://github.com/ssrjkk/raven",
      site: "https://ssrjkk.github.io/raven/",
      shot: "https://raw.githubusercontent.com/ssrjkk/ssrjkk/c509459b84545495dd3b43d6a204204a1bef4a3e/assets/shots/raven.jpg",
      links: [
        {
          name: "Docs",
          url: "https://ssrjkk.github.io/raven/docs/"
        },
        {
          name: "Security",
          url: "https://ssrjkk.github.io/raven/security.html"
        },
        {
          name: "Changelog",
          url: "https://github.com/ssrjkk/raven/blob/main/CHANGELOG.md"
        }
      ]
    },
    {
      name: "wake",
      title: "Wake",
      lang: "Python, TS",
      stars: 0,
      desc: "Веб-терминал Wake: публичные рынки, funding и позиции Lighter по адресу. Для входа, подписок, копитрейдинга, Predict и AI-агента нужен недоступный сейчас сервер Wake.\nСтек: React, FastAPI, PostgreSQL, Telegram bot",
      desc_en: "Wake web terminal: public markets, funding, and Lighter positions by account. Sign-in, subscriptions, copy trading, Predict and the AI agent require the currently unavailable Wake backend.\nStack: React, FastAPI, PostgreSQL, Telegram bot",
      repo: "https://github.com/ssrjkk/wake",
      site: "https://wake-7k6.pages.dev",
      bot: "https://t.me/waketrade_bot",
      shot: "https://raw.githubusercontent.com/ssrjkk/ssrjkk/c509459b84545495dd3b43d6a204204a1bef4a3e/assets/shots/wake.jpg",
      links: [
        {
          name: "Whitepaper",
          url: "https://github.com/ssrjkk/wake/blob/main/WHITEPAPER.md"
        },
        {
          name: "Changelog",
          url: "https://github.com/ssrjkk/wake/blob/main/CHANGELOG.md"
        },
        {
          name: "Deploy",
          url: "https://github.com/ssrjkk/wake/blob/main/docs/RAILWAY_DEPLOY.md"
        }
      ]
    },
    {
      name: "tippy-on-base",
      title: "Tippy",
      lang: "Python",
      stars: 0,
      desc: "Tippy: чаевые в USDC, донат-страницы, рынки предсказаний и Mini App на Base. Публичный лендинг сейчас работает как демо, API не отвечает JSON. Открывайте Telegram-бота по прямой ссылке из карточки.\nСтек: Python, aiogram, Base/USDC, Mini App",
      desc_en: "Tippy: USDC tips, donation pages, prediction markets and a Mini App on Base. The public landing is in demo mode and its API does not return JSON. Use the direct Telegram link on the card.\nStack: Python, aiogram, Base/USDC, Mini App",
      repo: "https://github.com/ssrjkk/tippy-on-base",
      site: "https://tippy-egi.pages.dev/",
      bot: "https://t.me/tippy_on_base_bot",
      shot: "https://raw.githubusercontent.com/ssrjkk/ssrjkk/c509459b84545495dd3b43d6a204204a1bef4a3e/assets/shots/tippy-on-base.jpg",
      links: [
        {
          name: "GitHub Pages · Demo",
          url: "https://ssrjkk.github.io/tippy/"
        },
        {
          name: "Whitepaper",
          url: "https://github.com/ssrjkk/tippy-on-base/blob/main/docs/WHITEPAPER.md"
        },
        {
          name: "User guide",
          url: "https://github.com/ssrjkk/tippy-on-base/blob/main/docs/USER_GUIDE.md"
        },
        {
          name: "Security",
          url: "https://github.com/ssrjkk/tippy-on-base/blob/main/SECURITY.md"
        }
      ]
    },
    {
      name: "drafter",
      title: "Drafter",
      lang: "TypeScript",
      stars: 1,
      desc: "Браузерный AI QA-ассистент: тест-планы, кейсы, автотесты и баг-репорты. Восемь провайдеров со своим ключом; сравнение требований работает локально без ключа.\nСтек: TypeScript, React, LLM providers",
      desc_en: "Browser-based AI QA assistant for test plans, cases, automation and bug reports. Eight providers with your own key; compare requirements locally without a key.\nStack: TypeScript, React, LLM providers",
      repo: "https://github.com/ssrjkk/drafter",
      site: "https://ssrjkk.github.io/drafter/",
      shot: "https://raw.githubusercontent.com/ssrjkk/ssrjkk/c509459b84545495dd3b43d6a204204a1bef4a3e/assets/shots/drafter.jpg",
      links: [
        {
          name: "Changelog",
          url: "https://github.com/ssrjkk/drafter/blob/main/CHANGELOG.md"
        },
        {
          name: "Security",
          url: "https://github.com/ssrjkk/drafter/blob/main/SECURITY.md"
        },
        {
          name: "Compare requirements",
          url: "https://github.com/ssrjkk/drafter#working-copies-and-project-backups"
        }
      ]
    },
    {
      name: "ezzoffer",
      title: "EZOffer",
      lang: "TypeScript",
      stars: 0,
      desc: "Витрина EZOffer: подбор вакансий, сопроводительные и уведомления в Telegram. GitHub Pages показывает возможности; обработка откликов требует развёрнутого сервиса и подключения hh.ru.\nСтек: TypeScript, Next.js, hh.ru API",
      desc_en: "EZOffer showcase: vacancy matching, cover letters and Telegram alerts. GitHub Pages explains the features; submitting applications requires a deployed service and an hh.ru connection.\nStack: TypeScript, Next.js, hh.ru API",
      repo: "https://github.com/ssrjkk/ezzoffer",
      site: "https://ssrjkk.github.io/ezzoffer/",
      bot: "https://t.me/ezzoffer_bot",
      shot: "https://raw.githubusercontent.com/ssrjkk/ssrjkk/c509459b84545495dd3b43d6a204204a1bef4a3e/assets/shots/ezzoffer.jpg",
      links: [
        {
          name: "FAQ",
          url: "https://ssrjkk.github.io/ezzoffer/faq"
        },
        {
          name: "Pricing",
          url: "https://ssrjkk.github.io/ezzoffer/pricing"
        },
        {
          name: "About",
          url: "https://ssrjkk.github.io/ezzoffer/about"
        }
      ]
    },
    {
      name: "harvest",
      title: "Harvest",
      lang: "Python",
      stars: 0,
      desc: "QA-стенд для EVM-тестнетов: кошельки, сценарии и отчёты. В браузере показана симуляция. Она не создаёт нагрузку на RPC и не проверяет переключение узлов. Есть Telegram-бот оператора.\nСтек: Python, EVM testnets, Telegram bot",
      desc_en: "QA toolkit for EVM testnets: wallets, scenarios and run reports. The browser demo is a simulation; it does not load-test RPCs or validate failover. An operator Telegram bot is included.\nStack: Python, EVM testnets, Telegram bot",
      repo: "https://github.com/ssrjkk/harvest",
      site: "https://ssrjkk.github.io/harvest/",
      bot: "https://t.me/harvest_testnet_bot",
      shot: "https://raw.githubusercontent.com/ssrjkk/ssrjkk/c509459b84545495dd3b43d6a204204a1bef4a3e/assets/shots/harvest.jpg",
      links: [
        {
          name: "Docs",
          url: "https://ssrjkk.github.io/harvest/docs.html"
        },
        {
          name: "Симуляция / Simulation",
          url: "https://ssrjkk.github.io/harvest/demo.html"
        },
        {
          name: "Changelog",
          url: "https://github.com/ssrjkk/harvest/blob/main/CHANGELOG.md"
        }
      ]
    },
    {
      name: "shroud",
      title: "Shroud",
      lang: "Rust, Solidity, TS",
      stars: 0,
      desc: "Исследовательский прототип: обучение ML на шифрованных данных и контракты fhEVM. В devnet проверка имитируется; внешнего аудита нет.\nСтек: Solidity, TypeScript, Rust, fhEVM",
      desc_en: "Research prototype: ML training over encrypted data and fhEVM contracts. The devnet verifier is simulated; no external audit.\nStack: Solidity, TypeScript, Rust, fhEVM",
      repo: "https://github.com/ssrjkk/shroud",
      site: "https://ssrjkk.github.io/shroud/",
      shot: "https://raw.githubusercontent.com/ssrjkk/ssrjkk/c509459b84545495dd3b43d6a204204a1bef4a3e/assets/shots/shroud.jpg",
      links: [
        {
          name: "Protocol",
          url: "https://ssrjkk.github.io/shroud/protocol.html"
        },
        {
          name: "Security",
          url: "https://ssrjkk.github.io/shroud/security.html"
        },
        {
          name: "User guide",
          url: "https://github.com/ssrjkk/shroud/blob/main/USER_GUIDE.md"
        },
        {
          name: "Ограничения / Limitations",
          url: "https://github.com/ssrjkk/shroud/blob/main/docs/05-honest-limitations.md"
        }
      ]
    },
    {
      name: "agent-skills",
      title: "Agent Skills",
      lang: "Python",
      stars: 2,
      desc: "121 навык на русском и английском, 20 учебных проектов с 87 этапами и 24 гайда. Есть учебная библиотека, публичный реестр и Python CLI/SDK.\nСтек: Python, Agent Skills, SDK/CLI",
      desc_en: "121 bilingual skills, 20 hands-on projects with 87 checkpoints and 24 guides. Includes an Academy library, public registry, and Python CLI/SDK.\nStack: Python, Agent Skills, SDK/CLI",
      repo: "https://github.com/ssrjkk/agent-skills",
      site: "https://ssrjkk.github.io/agent-skills/",
      links: [
        {
          name: "Академия / Academy",
          url: "https://ssrjkk.github.io/agent-skills/academy/library.ru.html"
        },
        {
          name: "Registry JSON",
          url: "https://ssrjkk.github.io/agent-skills/skills_catalog.json"
        },
        {
          name: "Roadmaps",
          url: "https://ssrjkk.github.io/agent-skills/roadmaps.html"
        },
        {
          name: "Guides",
          url: "https://ssrjkk.github.io/agent-skills/guides.html"
        },
        {
          name: "Architecture",
          url: "https://github.com/ssrjkk/agent-skills/blob/main/docs/ARCHITECTURE.md"
        }
      ],
      shot: "https://raw.githubusercontent.com/ssrjkk/ssrjkk/c509459b84545495dd3b43d6a204204a1bef4a3e/assets/shots/agent-skills.jpg"
    },
    {
      name: "qualix",
      title: "Qualix",
      lang: "Python",
      stars: 1,
      desc: "Автоматизация тестирования: unit, integration, API, contract, E2E и security-проверки. Развёртывание в Kubernetes.\nСтек: Python, FastAPI, pytest, Playwright, Locust",
      desc_en: "Test automation: unit, integration, API, contract, E2E and security checks. Deploys to Kubernetes.\nStack: Python, FastAPI, pytest, Playwright, Locust",
      repo: "https://github.com/ssrjkk/qualix",
      site: "https://ssrjkk.github.io/qualix/",
      shot: "https://raw.githubusercontent.com/ssrjkk/ssrjkk/c509459b84545495dd3b43d6a204204a1bef4a3e/assets/shots/qualix.jpg",
      links: [
        {
          name: "ADR",
          url: "https://github.com/ssrjkk/qualix/blob/main/docs/adr/README.md"
        },
        {
          name: "Changelog",
          url: "https://github.com/ssrjkk/qualix/blob/main/CHANGELOG.md"
        }
      ]
    },
    {
      name: "qa-arsenal",
      title: "QA Arsenal",
      lang: "Python",
      stars: 0,
      desc: "Монорепозиторий проверок API, UI, нагрузки, БД и Kafka. CI запускает изолированные проверки, а тесты интеграций с hh.ru, ГУАП и amoCRM запускаются отдельно.\nСтек: Python, pytest, Playwright, Go, Kafka",
      desc_en: "A monorepo for API, UI, load, database and Kafka tests. CI runs isolated checks; integrations with hh.ru, GUAP and amoCRM run separately.\nStack: Python, pytest, Playwright, Go, Kafka",
      repo: "https://github.com/ssrjkk/qa-arsenal",
      site: "https://ssrjkk.github.io/qa-arsenal/",
      shot: "https://raw.githubusercontent.com/ssrjkk/ssrjkk/c509459b84545495dd3b43d6a204204a1bef4a3e/assets/shots/qa-arsenal.jpg",
      links: [
        {
          name: "Quick Start",
          url: "https://github.com/ssrjkk/qa-arsenal#quick-start"
        }
      ]
    },
    {
      name: "mobius",
      title: "Mobius",
      lang: "Python",
      stars: 0,
      desc: "Мобильная автоматизация Android и iOS: Appium 2.x, screen objects, пул устройств и параллельные прогоны.\nСтек: Python, Appium 2.x, pytest",
      desc_en: "Mobile automation for Android and iOS: Appium 2.x, screen objects, device pooling and parallel runs.\nStack: Python, Appium 2.x, pytest",
      repo: "https://github.com/ssrjkk/mobius",
      site: "https://ssrjkk.github.io/mobius/",
      shot: "https://raw.githubusercontent.com/ssrjkk/ssrjkk/c509459b84545495dd3b43d6a204204a1bef4a3e/assets/shots/mobius.jpg",
      links: [
        {
          name: "Usage",
          url: "https://github.com/ssrjkk/mobius/blob/main/docs/USAGE.md"
        },
        {
          name: "Changelog",
          url: "https://github.com/ssrjkk/mobius/blob/main/CHANGELOG.md"
        }
      ]
    },
    {
      name: "noema",
      title: "Noema",
      lang: "Python",
      stars: 0,
      desc: "Нейросимвольный движок: модель предлагает решение, Z3 проверяет его по формальному контракту. Интеграционный сценарий «инцидент → PR» не заявлен как готовый к продакшену.\nСтек: Python, Z3, FastAPI, gRPC",
      desc_en: "Neuro-symbolic engine: a model proposes a fix and Z3 checks it against a formal contract. The incident-to-PR integration is not claimed to be production-ready.\nStack: Python, Z3, FastAPI, gRPC",
      repo: "https://github.com/ssrjkk/noema",
      site: "https://ssrjkk.github.io/noema/",
      links: [
        {
          name: "Usage guide",
          url: "https://github.com/ssrjkk/noema/blob/main/docs/usage-guide.md"
        },
        {
          name: "Whitepaper",
          url: "https://github.com/ssrjkk/noema/blob/main/docs/WHITEPAPER.md"
        }
      ],
      shot: "https://raw.githubusercontent.com/ssrjkk/ssrjkk/c509459b84545495dd3b43d6a204204a1bef4a3e/assets/shots/noema.jpg"
    },
    {
      name: "volley",
      title: "Volley",
      lang: "C++",
      stars: 0,
      desc: "Нагрузочное тестирование HTTP: асинхронное ядро C++20, YAML-сценарии, OAuth2/mTLS/Vault, OTLP, Prometheus и Python SDK. Браузерный планировщик не отправляет нагрузку.\nСтек: C++20, Boost.Beast, gRPC",
      desc_en: "HTTP load testing: C++20 async core, YAML scenarios, OAuth2/mTLS/Vault, OTLP, Prometheus and a Python SDK. The browser planner does not send load.\nStack: C++20, Boost.Beast, gRPC",
      repo: "https://github.com/ssrjkk/volley",
      site: "https://ssrjkk.github.io/volley/",
      shot: "https://raw.githubusercontent.com/ssrjkk/ssrjkk/c509459b84545495dd3b43d6a204204a1bef4a3e/assets/shots/volley.jpg",
      links: [
        {
          name: "Планировщик / Scenario planner",
          url: "https://ssrjkk.github.io/volley/showcase/"
        },
        {
          name: "Architecture",
          url: "https://github.com/ssrjkk/volley/blob/main/docs/architecture.md"
        }
      ]
    },
    {
      name: "b2w-crypto-tg-bot",
      title: "B2W Crypto",
      lang: "JavaScript, Python, FastAPI, aiogram, SQLite",
      stars: 0,
      desc: "Публичные котировки, графики, ручной портфель и локальные ценовые алерты. Telegram-уведомления доступны только в закрытом пилоте. На публичном сайте нет регистрации и сделок.\nСтек: JavaScript, Python, FastAPI, aiogram, SQLite",
      desc_en: "Public quotes, charts, a manual portfolio and local price alerts. Telegram notifications are private-pilot only. The public site has no signup or trading.\nStack: JavaScript, Python, FastAPI, aiogram, SQLite",
      repo: "https://github.com/ssrjkk/b2w-crypto-tg-bot",
      site: "https://ssrjkk.github.io/b2w-crypto-tg-bot/",
      shot: "https://raw.githubusercontent.com/ssrjkk/ssrjkk/c509459b84545495dd3b43d6a204204a1bef4a3e/assets/shots/b2w-crypto-tg-bot.jpg",
      links: [
        {
          name: "Architecture",
          url: "https://github.com/ssrjkk/b2w-crypto-tg-bot/blob/main/docs/architecture.md"
        },
        {
          name: "Pilot deployment",
          url: "https://github.com/ssrjkk/b2w-crypto-tg-bot/blob/main/docs/pilot-deployment.md"
        }
      ]
    },
    {
      name: "tt_bot",
      title: "TT Bot",
      lang: "Python",
      stars: 0,
      desc: "Мониторинг сервисов из Telegram: HTTP/HTTPS, SSL и TCP-проверки, дерево зависимостей с подавлением симптомных алертов, SLA и P50/P95, история в SQLite.\nСтек: Python, aiogram 3, aiosqlite",
      desc_en: "Service monitoring from Telegram: HTTP/HTTPS, SSL and TCP probes, a dependency tree that suppresses symptom alerts, SLA with P50/P95, SQLite history.\nStack: Python, aiogram 3, aiosqlite",
      repo: "https://github.com/ssrjkk/tt_bot",
      site: "https://ssrjkk.github.io/tt_bot/",
      shot: "https://raw.githubusercontent.com/ssrjkk/ssrjkk/c509459b84545495dd3b43d6a204204a1bef4a3e/assets/shots/tt_bot.jpg",
      links: [
        {
          name: "Architecture",
          url: "https://github.com/ssrjkk/tt_bot/blob/main/ARCHITECTURE.md"
        }
      ]
    },
    {
      name: "twinby-swipe-bot",
      title: "<3",
      lang: "Python",
      stars: 1,
      desc: "Дейтинг-агент: UI Vision, Web Vision и экспериментальный API-режим. В реестре спецификации 28 платформ, а не подтверждённая совместимость; управление через локальную панель FastAPI.\nСтек: Python, Appium, uiautomator2, FastAPI",
      desc_en: "Dating agent with UI Vision, Web Vision and an experimental API mode. The registry contains specs for 28 platforms, not verified compatibility; controls run in a local FastAPI panel.\nStack: Python, Appium, uiautomator2, FastAPI",
      repo: "https://github.com/ssrjkk/twinby-swipe-bot",
      site: "https://ssrjkk.github.io/twinby-swipe-bot/",
      shot: "https://raw.githubusercontent.com/ssrjkk/ssrjkk/c509459b84545495dd3b43d6a204204a1bef4a3e/assets/shots/twinby-swipe-bot.jpg",
      links: [
        {
          name: "Integration guide",
          url: "https://github.com/ssrjkk/twinby-swipe-bot/blob/main/AGENT_INTEGRATION_GUIDE.md"
        },
        {
          name: "Security",
          url: "https://github.com/ssrjkk/twinby-swipe-bot/blob/main/SECURITY.md"
        }
      ]
    },
    {
      name: "corvid_crm",
      title: "Corvid CRM",
      lang: "TypeScript",
      stars: 0,
      desc: "Self-hosted CRM для фриланса: сделки, счета, клиенты, задачи и аналитика. Принимает заявки из Verso через подписанный вебхук. На сайте обзор и скриншоты, а не облачный кабинет.\nСтек: TypeScript, Next.js 16, Tailwind v4",
      desc_en: "Self-hosted freelance CRM for deals, invoices, clients, tasks and analytics. Supports lead intake from Verso through a signed webhook. The site is a showcase, not a hosted workspace.\nStack: TypeScript, Next.js 16, Tailwind v4",
      repo: "https://github.com/ssrjkk/corvid_crm",
      site: "https://ssrjkk.github.io/corvid_crm/",
      shot: "https://raw.githubusercontent.com/ssrjkk/ssrjkk/8968a646e915e23b521620f4d1d1a89da8da7c6c/assets/shots/corvid_crm.jpg",
      links: [
        {
          name: "Русская документация",
          url: "https://github.com/ssrjkk/corvid_crm/blob/main/README.ru.md"
        }
      ]
    },
    {
      name: "verso",
      title: "Verso",
      lang: "TypeScript",
      stars: 0,
      desc: "Редакционная headless CMS: коллекции, записи, ревизии, канбан и блочный конструктор. Формы могут отправлять заявки в Corvid CRM. На сайте интерактивное демо канбана.\nСтек: TypeScript, Next.js 16, tRPC, Prisma",
      desc_en: "Editorial headless CMS with collections, records, revisions, a kanban board and a block editor. Forms can send leads to Corvid CRM. The site includes an interactive kanban demo.\nStack: TypeScript, Next.js 16, tRPC, Prisma",
      repo: "https://github.com/ssrjkk/verso",
      site: "https://ssrjkk.github.io/verso/",
      shot: "https://raw.githubusercontent.com/ssrjkk/ssrjkk/c509459b84545495dd3b43d6a204204a1bef4a3e/assets/shots/verso.jpg",
      links: [
        {
          name: "Decisions",
          url: "https://github.com/ssrjkk/verso/blob/main/docs/DECISIONS.md"
        },
        {
          name: "Deploy",
          url: "https://github.com/ssrjkk/verso/blob/main/docs/DEPLOYMENT.md"
        }
      ]
    },
    {
      name: "ssrjkk.github.io",
      title: "Projects hub",
      lang: "HTML, CSS, JavaScript",
      stars: 0,
      desc: "Хаб проектов: живые сайты, боты, документация и контакты. Здесь же каталог-бот @ssrjkk_bot на Cloudflare Workers.\nСтек: HTML, CSS, GitHub Pages, Cloudflare Workers",
      desc_en: "Project hub: live sites, bots, docs and contacts. Also home to the @ssrjkk_bot catalogue on Cloudflare Workers.\nStack: HTML, CSS, GitHub Pages, Cloudflare Workers",
      repo: "https://github.com/ssrjkk/ssrjkk.github.io",
      site: "https://ssrjkk.github.io/",
      bot: "https://t.me/ssrjkk_bot",
      shot: "https://raw.githubusercontent.com/ssrjkk/ssrjkk/c509459b84545495dd3b43d6a204204a1bef4a3e/assets/shots/ssrjkk.github.io.jpg",
      links: [
        {
          name: "Bot docs",
          url: "https://github.com/ssrjkk/ssrjkk.github.io/blob/main/bot/README.md"
        }
      ]
    }
  ],
  channels: [
    {
      name: "B2W Main",
      url: "https://t.me/b2wmain"
    },
    {
      name: "B2W Shitpost",
      url: "https://t.me/+zxyfRXblOINkNjNi"
    }
  ],
  links: [
    {
      name: "GitHub",
      url: "https://github.com/ssrjkk"
    },
    {
      name: "Telegram",
      url: "https://t.me/ssrjkk"
    },
    {
      name: "Projects hub",
      url: "https://ssrjkk.github.io/"
    },
    {
      name: "Bot catalogue",
      url: "https://t.me/ssrjkk_bot"
    }
  ]
};

// src/worker.js
var GITHUB_USERNAME = projects_default.github;
var BOT_URL = projects_default.bot;
var PROJECTS = projects_default.projects;
var CHANNELS = projects_default.channels;
var LINKS = projects_default.links;
var API = "https://api.telegram.org";
var GH_API = "https://api.github.com/repos";
var GH_USERS_API = "https://api.github.com/users";
var STARS_TTL = 3600;
var NEWS_TTL = 900;
var NEWS_STALE_TTL = 86400;
var STACK_FACETS = 6;
var PAGE_SIZE = 3;
var API_RETRY_STATUS = /* @__PURE__ */ new Set([429, 502, 503, 504]);
var API_RETRY_ATTEMPTS = 3;
var API_RETRY_BUDGET = 3e3;
var API_RETRY_FALLBACK = 400;
var LANG = {
  ru: {
    menu: "Главное меню:",
    projectsTitle: "<b>Мои проекты:</b>",
    linksTitle: "Все ссылки:",
    channelsTitle: "Telegram-каналы:",
    sitesTitle: "<b>Сайты проектов:</b>",
    botsTitle: "<b>Telegram-боты:</b>",
    help: "/start - запуск\n/projects - проекты GitHub\n/news - обновления с GitHub\n/sites - сайты проектов\n/bots - Telegram-боты\n/search <запрос> - поиск проектов\n/top - топ по звёздам\n/links - ссылки\n/channels - каналы\n/about - обо мне\n/feedback <текст> - написать владельцу\n/stats - статистика (владелец)\n/myid - мой ID\n/help - справка",
    unknown: "Не знаю такой команды.\n\n",
    page: (cur, total) => `Стр. ${cur}/${total}`,
    prev: "←",
    next: "→",
    projects: "Проекты",
    top: "Топ",
    links: "Ссылки",
    channels: "Каналы",
    sites: "Сайты",
    bots: "Боты",
    helpBtn: "Помощь",
    lang: "Язык",
    aboutBtn: "Обо мне",
    langMenu: "Выбери язык:",
    langSet: "Язык: Русский",
    back: "Назад",
    toMenu: "В меню",
    toProjects: "К проектам",
    siteLabel: "Сайт",
    botLabel: "Бот",
    shotLabel: "Скриншот",
    projectsPhotoHint: "Нажми на название проекта под списком, чтобы открыть карточку со скриншотом.",
    privateLabel: "исходники закрыты",
    invite: "Пригласить",
    share: "Поделиться",
    shareText: (title) => `Мои проекты у ${GITHUB_USERNAME}: ${title}`,
    shareProject: "Поделиться проектом",
    shareProjectText: (title, description) => `${title} — ${description}`,
    newsBtn: "Обновления",
    newsTitle: "<b>Что произошло на GitHub:</b>",
    newsEmpty: "Свежих событий нет: публичный API GitHub не ответил или репозитории молчат.",
    newsPush: (branch) => `push в ${branch}`,
    newsRelease: (tag) => `релиз ${tag}`,
    newsCreate: (type, ref) => `создан ${type} ${ref}`,
    newsDelete: (type, ref) => `удалён ${type} ${ref}`,
    newsPull: (action, title) => `pull request ${action}: ${title}`,
    feedbackNote: (note, id) => `<b>Обратная связь</b>

${note}

от <code>${id}</code>`,
    stackTitle: (token) => `<b>Мои проекты — ${token}:</b>`,
    stackAll: "Все стеки",
    stackEmpty: (token) => `Проектов со стеком «${token}» в каталоге нет.`,
    feedbackPrompt: "Формат: /feedback <текст>",
    feedbackDone: "Сообщение передано владельцу. Спасибо!",
    feedbackFailed: "Не удалось передать сообщение, попробуй позже.",
    inviteLink: (url) => `Твоя ссылка: <code>${url}</code>

Первый <code>/start</code> по ней попадёт в раздел «Рефералы» в /stats.`,
    notFound: "Проект не найден.",
    notOwner: "Команда доступна только владельцу.",
    notConfigured: "Владелец не настроен (OWNER_ID).",
    databaseUnavailable: "Статистика временно недоступна. Каталог работает.",
    statsEmpty: "Пока нет данных.",
    stats: (s) => `<b>Статистика</b>

Пользователей: <b>${s.users}</b>
Сообщений: <b>${s.msgs}</b>
Сегодня: <b>${s.today}</b>
Команд: <b>${s.cmds}</b>
Открытий карточек: <b>${s.opens}</b>
Выборов из inline: <b>${s.inlinePicks}</b>
Отзывов: <b>${s.feedback}</b>

7 дней: ${s.week}

По командам:
${s.cmdList}

По разделам меню:
${s.navList}

Какие проекты открывали:
${s.topProjects}

Поиск:
${s.searchList}

Топ пользователей:
${s.topUsers}

Рефералы:
${s.refList}`,
    searchPrompt: "Формат: /search <запрос>\nНапример: /search python",
    searchEmpty: (q) => `По запросу «${q}» ничего не найдено.`,
    searchTitle: (q) => `<b>Результаты по запросу «${q}»:</b>`,
    topTitle: "<b>Топ проектов по звёздам:</b>",
    about: (projects) => `<b>Обо мне</b>

Боты, AI-инструменты, Web3 и QA. Открытый код на GitHub.

Стек: Python, TypeScript, Go, Rust, C++, Solidity
Проектов: ${projects}
Канал: @b2wmain`,
    broadcastPrompt: "Формат: /broadcast <текст>",
    broadcastDone: (ok, fail) => `Отправлено: <b>${ok}</b>, не доставлено: <b>${fail}</b>.`,
    broadcastEmpty: "В рассылке нет ни одного пользователя."
  },
  en: {
    menu: "Main menu:",
    projectsTitle: "<b>My projects:</b>",
    linksTitle: "All links:",
    channelsTitle: "Telegram channels:",
    sitesTitle: "<b>Project sites:</b>",
    botsTitle: "<b>Telegram bots:</b>",
    help: "/start - start\n/projects - GitHub projects\n/news - what happened on GitHub\n/sites - project sites\n/bots - Telegram bots\n/search <query> - search projects\n/top - top by stars\n/links - links\n/channels - channels\n/about - about me\n/feedback <text> - write to the owner\n/stats - stats (owner)\n/myid - my ID\n/help - help",
    unknown: "Unknown command.\n\n",
    page: (cur, total) => `Page ${cur}/${total}`,
    prev: "←",
    next: "→",
    projects: "Projects",
    top: "Top",
    links: "Links",
    channels: "Channels",
    sites: "Sites",
    bots: "Bots",
    helpBtn: "Help",
    lang: "Language",
    aboutBtn: "About me",
    langMenu: "Choose language:",
    langSet: "Language: English",
    back: "Back",
    toMenu: "Menu",
    toProjects: "Projects",
    siteLabel: "Site",
    botLabel: "Bot",
    shotLabel: "Screenshot",
    projectsPhotoHint: "Tap a project name below to open its card with a screenshot.",
    privateLabel: "source private",
    invite: "Invite",
    share: "Share",
    shareText: (title) => `${GITHUB_USERNAME}'s projects: ${title}`,
    shareProject: "Share this project",
    shareProjectText: (title, description) => `${title} — ${description}`,
    newsBtn: "Updates",
    newsTitle: "<b>What happened on GitHub:</b>",
    newsEmpty: "No fresh events: the public GitHub API did not answer or the repositories are quiet.",
    newsPush: (branch) => `pushed to ${branch}`,
    newsRelease: (tag) => `release ${tag}`,
    newsCreate: (type, ref) => `created ${type} ${ref}`,
    newsDelete: (type, ref) => `deleted ${type} ${ref}`,
    newsPull: (action, title) => `pull request ${action}: ${title}`,
    feedbackNote: (note, id) => `<b>Feedback</b>

${note}

from <code>${id}</code>`,
    stackTitle: (token) => `<b>My projects — ${token}:</b>`,
    stackAll: "All stacks",
    stackEmpty: (token) => `No catalogue project uses «${token}».`,
    feedbackPrompt: "Format: /feedback <text>",
    feedbackDone: "Message passed to the owner. Thanks!",
    feedbackFailed: "Could not deliver the message, try again later.",
    inviteLink: (url) => `Your link: <code>${url}</code>

The first <code>/start</code> through it appears under Referrals in /stats.`,
    notFound: "Project not found.",
    notOwner: "Only the owner can use this command.",
    notConfigured: "Owner is not configured (OWNER_ID).",
    databaseUnavailable: "Statistics are temporarily unavailable. The catalogue still works.",
    statsEmpty: "No data yet.",
    stats: (s) => `<b>Statistics</b>

Users: <b>${s.users}</b>
Messages: <b>${s.msgs}</b>
Today: <b>${s.today}</b>
Commands: <b>${s.cmds}</b>
Cards opened: <b>${s.opens}</b>
Inline picks: <b>${s.inlinePicks}</b>
Feedback: <b>${s.feedback}</b>

7 days: ${s.week}

By command:
${s.cmdList}

By menu section:
${s.navList}

Projects opened:
${s.topProjects}

Search:
${s.searchList}

Top users:
${s.topUsers}

Referrals:
${s.refList}`,
    searchPrompt: "Format: /search <query>\nExample: /search python",
    searchEmpty: (q) => `Nothing found for «${q}».`,
    searchTitle: (q) => `<b>Results for «${q}»:</b>`,
    topTitle: "<b>Top projects by stars:</b>",
    about: (projects) => `<b>About me</b>

Bots, AI tools, Web3 and QA. Open source on GitHub.

Stack: Python, TypeScript, Go, Rust, C++, Solidity
Projects: ${projects}
Channel: @b2wmain`,
    broadcastPrompt: "Format: /broadcast <text>",
    broadcastDone: (ok, fail) => `Sent: <b>${ok}</b>, failed: <b>${fail}</b>.`,
    broadcastEmpty: "No users to broadcast to."
  }
};
var COMMANDS = {
  ru: [
    { command: "start", description: "Запуск" },
    { command: "projects", description: "Проекты GitHub" },
    { command: "news", description: "Обновления с GitHub" },
    { command: "sites", description: "Сайты проектов" },
    { command: "bots", description: "Telegram-боты" },
    { command: "search", description: "Поиск проектов" },
    { command: "top", description: "Топ по звёздам" },
    { command: "links", description: "Все ссылки" },
    { command: "channels", description: "Telegram-каналы" },
    { command: "about", description: "Обо мне" },
    { command: "feedback", description: "Написать владельцу" },
    { command: "stats", description: "Статистика (владелец)" },
    { command: "myid", description: "Мой ID" },
    { command: "help", description: "Справка" }
  ],
  en: [
    { command: "start", description: "Start" },
    { command: "projects", description: "GitHub projects" },
    { command: "news", description: "GitHub updates" },
    { command: "sites", description: "Project sites" },
    { command: "bots", description: "Telegram bots" },
    { command: "search", description: "Search projects" },
    { command: "top", description: "Top by stars" },
    { command: "links", description: "All links" },
    { command: "channels", description: "Telegram channels" },
    { command: "about", description: "About me" },
    { command: "feedback", description: "Write to the owner" },
    { command: "stats", description: "Statistics (owner)" },
    { command: "myid", description: "My ID" },
    { command: "help", description: "Help" }
  ]
};
var langCache = /* @__PURE__ */ new Map();
var LANG_CACHE_LIMIT = 2e3;
var starsCache = null;
var starsFetchedAt = 0;
function resetCaches() {
  langCache.clear();
  starsCache = null;
  starsFetchedAt = 0;
}
function esc(value) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function retryAfterMs(res, body, attempt) {
  const seconds = Number(body?.parameters?.retry_after ?? res.headers.get("retry-after"));
  return Number.isFinite(seconds) && seconds > 0 ? seconds * 1e3 : API_RETRY_FALLBACK * attempt;
}
async function callApi(token, method, payload) {
  let budget = API_RETRY_BUDGET;
  for (let attempt = 1; ; attempt++) {
    let res;
    try {
      res = await fetch(`${API}/bot${token}/${method}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(1e4)
      });
    } catch {
      console.error(`Telegram API ${method}: transport error`);
      throw new Error("Telegram API transport error");
    }
    const body = await res.json().catch(() => null);
    const retriable = API_RETRY_STATUS.has(res.status) && budget > 0;
    if (retriable && attempt < API_RETRY_ATTEMPTS) {
      const wait = Math.min(retryAfterMs(res, body, attempt), budget);
      budget -= wait;
      console.error(`Telegram API ${method}: HTTP ${res.status}, повтор через ${wait}мс (${attempt})`);
      await new Promise((resolve) => setTimeout(resolve, wait));
      continue;
    }
    if (!res.ok) {
      console.error(`Telegram API ${method}: HTTP ${res.status}`);
      return null;
    }
    if (!body?.ok) {
      console.error(`Telegram API ${method}: invalid or negative API response (HTTP ${res.status})`);
      return null;
    }
    return body.result;
  }
}
async function sendMessage(token, chatId, text, keyboard) {
  const payload = {
    chat_id: chatId,
    text,
    parse_mode: "HTML",
    link_preview_options: { is_disabled: true }
  };
  if (keyboard) payload.reply_markup = { inline_keyboard: keyboard };
  return callApi(token, "sendMessage", payload);
}
async function sendPhoto(token, chatId, photo, caption, keyboard) {
  const payload = { chat_id: chatId, photo, caption, parse_mode: "HTML" };
  if (keyboard) payload.reply_markup = { inline_keyboard: keyboard };
  return callApi(token, "sendPhoto", payload);
}
async function editMessage(token, chatId, messageId, text, keyboard) {
  const payload = {
    chat_id: chatId,
    message_id: messageId,
    text,
    parse_mode: "HTML",
    link_preview_options: { is_disabled: true }
  };
  if (keyboard) payload.reply_markup = { inline_keyboard: keyboard };
  return callApi(token, "editMessageText", payload);
}
async function getLang(env, chatId) {
  if (langCache.has(chatId)) return langCache.get(chatId);
  let lang = "ru";
  try {
    const value = await env.BOT_KV?.get(`lang:${chatId}`);
    if (value === "en") lang = "en";
  } catch (error) {
    console.error("getLang error:", error);
  }
  langCacheSet(chatId, lang);
  return lang;
}
async function fetchGithub(url, label) {
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "ssrjkk-bot", Accept: "application/vnd.github+json" },
      signal: AbortSignal.timeout(8e3)
    });
    if (res.status === 202 || !res.ok) {
      console.error(`GitHub ${label}: HTTP ${res.status}`);
      return null;
    }
    return await res.json();
  } catch (error) {
    console.error(`GitHub ${label}:`, error);
    return null;
  }
}
async function kvJson(env, key) {
  try {
    const raw = await env.BOT_KV?.get(key);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.error(`KV ${key}:`, error);
    return null;
  }
}
async function getStars(env, ctx) {
  const now = Date.now();
  if (starsCache && now - starsFetchedAt < STARS_TTL * 1e3) return starsCache;
  const cached = await kvJson(env, "stars");
  if (cached && now - cached.ts < STARS_TTL * 1e3) {
    starsCache = cached.data;
    starsFetchedAt = cached.ts;
    return starsCache;
  }
  const result = {};
  await Promise.allSettled(
    PROJECTS.filter((project) => !project.private).map(async (project) => {
      const body = await fetchGithub(`${GH_API}/${GITHUB_USERNAME}/${project.name}`, project.name);
      if (body && typeof body.stargazers_count === "number") {
        result[project.name] = { stars: body.stargazers_count };
      }
    })
  );
  starsCache = result;
  starsFetchedAt = now;
  if (env.BOT_KV && ctx && typeof ctx.waitUntil === "function") {
    ctx.waitUntil(
      env.BOT_KV.put("stars", JSON.stringify({ ts: now, data: result }), {
        expirationTtl: STARS_TTL
      }).catch((error) => console.error("stars KV put:", error))
    );
  }
  return result;
}
async function getNews(env, ctx) {
  const now = Date.now();
  const cached = await kvJson(env, "news");
  const stored = cached && Array.isArray(cached.data) ? cached.data : null;
  if (stored && now - cached.ts < NEWS_TTL * 1e3) return stored;
  const body = await fetchGithub(`${GH_USERS_API}/${GITHUB_USERNAME}/events/public?per_page=30`, "events");
  const seen = /* @__PURE__ */ new Set();
  const result = (Array.isArray(body) ? body : []).map(describeEvent).filter(Boolean).filter((item) => {
    const key = `${item.repo}|${item.what.join("|")}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).slice(0, 10);
  if (!result.length && stored) return stored;
  if (env.BOT_KV && ctx && typeof ctx.waitUntil === "function") {
    ctx.waitUntil(
      env.BOT_KV.put("news", JSON.stringify({ ts: now, data: result }), { expirationTtl: NEWS_STALE_TTL }).catch((error) => console.error("news KV put:", error))
    );
  }
  return result;
}
function describeEvent(event) {
  const repo = event.repo && event.repo.name;
  if (!repo) return null;
  const payload = event.payload || {};
  const base = { repo: repo.split("/")[1] || repo, url: `https://github.com/${repo}` };
  if (event.type === "PushEvent") {
    const branch = (payload.ref || "").split("/").pop();
    if (!branch || payload.head === payload.before) return null;
    return { ...base, what: ["push", branch] };
  }
  if (event.type === "ReleaseEvent") {
    const tag = (payload.release || {}).tag_name;
    return tag ? { ...base, what: ["release", tag] } : null;
  }
  if (event.type === "CreateEvent") {
    return payload.ref && payload.ref_type ? { ...base, what: ["create", payload.ref_type, payload.ref] } : null;
  }
  if (event.type === "DeleteEvent") {
    return payload.ref && payload.ref_type ? { ...base, what: ["delete", payload.ref_type, payload.ref] } : null;
  }
  if (event.type === "PullRequestEvent") {
    const title = (payload.pull_request || {}).title;
    return payload.action && title ? { ...base, what: ["pull", payload.action, title] } : null;
  }
  return null;
}
function newsLine(item, lang) {
  const [kind, first, second] = item.what;
  const what = kind === "push" ? LANG[lang].newsPush(first) : kind === "release" ? LANG[lang].newsRelease(first) : kind === "create" ? LANG[lang].newsCreate(first, second) : kind === "delete" ? LANG[lang].newsDelete(first, second) : LANG[lang].newsPull(first, second);
  return `• <b>${esc(item.repo)}</b> — ${esc(what)}`;
}
function stackTokens(project) {
  return String(project.lang || "").split(",").map((token) => token.trim()).filter(Boolean);
}
function stackFacets(limit = STACK_FACETS) {
  const counts = /* @__PURE__ */ new Map();
  for (const project of PROJECTS) {
    for (const name of stackTokens(project)) {
      counts.set(name, (counts.get(name) || 0) + 1);
    }
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, limit).map(([name]) => name);
}
function langCacheSet(chatId, lang) {
  if (langCache.size >= LANG_CACHE_LIMIT && !langCache.has(chatId)) {
    langCache.delete(langCache.keys().next().value);
  }
  langCache.set(chatId, lang);
}
function matchesStack(project, stack) {
  const needle = stack.toLowerCase();
  return stackTokens(project).some((token) => token.toLowerCase() === needle);
}
function desc(project, lang) {
  return lang === "en" && project.desc_en ? project.desc_en : project.desc;
}
function displayName(project) {
  return project.title || project.name;
}
function starCountFor(project, stars) {
  const live = stars && stars[project.name];
  if (live) return live.stars || 0;
  return project.stars || 0;
}
function isGithubUrl(url) {
  try {
    const hostname = new URL(url).hostname;
    return hostname === "github.com" || hostname.endsWith(".github.com");
  } catch {
    return false;
  }
}
function docLinks(project) {
  return (project.links || []).filter((link) => !(project.private && isGithubUrl(link.url)));
}
function projectCard(project, stars, lang) {
  const star = starCountFor(project, stars);
  const starCount = star > 0 ? ` ${star}★` : "";
  const links = [];
  if (project.site) links.push(`<a href="${project.site}">${LANG[lang].siteLabel}</a>`);
  if (project.repo && !project.private) links.push(`<a href="${project.repo}">GitHub</a>`);
  if (project.bot) links.push(`<a href="${project.bot}">${LANG[lang].botLabel}</a>`);
  for (const link of docLinks(project)) links.push(`<a href="${esc(link.url)}">${esc(link.name)}</a>`);
  if (project.private) links.push(LANG[lang].privateLabel);
  return `<b>${esc(displayName(project))}</b> [${esc(project.lang)}]${starCount}
${esc(desc(project, lang))}
${links.join(" · ")}`;
}
function sortByStars(projects, stars) {
  return [...projects].sort((a, b) => starCountFor(b, stars) - starCountFor(a, stars));
}
var BARS = ["▁", "▂", "▄", "▆", "█"];
function weekBars(rows) {
  const byDay = new Map(rows.map((row) => [row.d, row.c]));
  const days = [];
  for (let offset = 6; offset >= 0; offset -= 1) {
    days.push(new Date(Date.now() - offset * 864e5).toISOString().slice(0, 10));
  }
  const counts = days.map((day) => byDay.get(day) || 0);
  const max = Math.max(...counts, 1);
  return days.map(
    (day, index) => `${day.slice(8, 10)}.${day.slice(5, 7)} ${BARS[Math.min(BARS.length - 1, Math.floor(counts[index] / max * BARS.length))]} ${counts[index]}`
  ).join(" · ");
}
function titleOf(name) {
  const project = PROJECTS.find((item) => item.name === name);
  return project ? displayName(project) : name;
}
function shareProjectUrl(lang, project) {
  const link = `${BOT_URL}?start=p_${project.name}`;
  const text = LANG[lang].shareProjectText(displayName(project), desc(project, lang));
  return `https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(text)}`;
}
function projectDetailKeyboard(lang, project, userId = null) {
  const row = [];
  if (project.site) row.push({ text: `${LANG[lang].siteLabel} ↗`, url: project.site });
  if (project.repo && !project.private) row.push({ text: "GitHub", url: project.repo });
  if (project.bot) row.push({ text: `${LANG[lang].botLabel} ↗`, url: project.bot });
  const rows = [];
  if (row.length) rows.push(row);
  if (project.links?.length) rows.push(docLinks(project).map((link) => ({ text: link.name, url: link.url })));
  const shareRow = [{ text: LANG[lang].shareProject, url: shareProjectUrl(lang, project) }];
  if (userId !== null) shareRow.push({ text: LANG[lang].invite, callback_data: `ref:${project.name}` });
  rows.push(shareRow);
  rows.push([
    { text: LANG[lang].toProjects, callback_data: "page:0" },
    { text: LANG[lang].toMenu, callback_data: "show:menu" }
  ]);
  return rows;
}
async function sendProjectDetail(env, ctx, chatId, name, lang, userId = null) {
  const project = PROJECTS.find((item) => item.name === name);
  if (!project) {
    await sendMessage(env.BOT_TOKEN, chatId, LANG[lang].notFound);
    return;
  }
  const stars = await getStars(env, ctx);
  const caption = projectCard(project, stars, lang);
  const keyboard = projectDetailKeyboard(lang, project, userId);
  if (project.shot) {
    const sent = await sendPhoto(env.BOT_TOKEN, chatId, project.shot, caption, keyboard);
    if (sent) return;
  }
  const text = project.shot ? `${caption}
<a href="${project.shot}">${LANG[lang].shotLabel}</a>` : caption;
  await sendMessage(env.BOT_TOKEN, chatId, text, keyboard);
}
async function projectsList(env, ctx, lang, page, stack = null) {
  const stars = await getStars(env, ctx);
  const pool = stack ? PROJECTS.filter((project) => matchesStack(project, stack)) : PROJECTS;
  const pages = Math.max(1, Math.ceil(pool.length / PAGE_SIZE));
  const safe = Math.min(Math.max(page, 0), pages - 1);
  const slice = pool.slice(safe * PAGE_SIZE, safe * PAGE_SIZE + PAGE_SIZE);
  const lines = slice.map((project) => projectCard(project, stars, lang));
  const pageData = (index) => stack ? `stack:${stack}:${index}` : `page:${index}`;
  const rows = slice.map((project) => [
    {
      text: displayName(project),
      callback_data: `p:${project.name}`
    }
  ]);
  const nav = [];
  if (safe > 0) nav.push({ text: LANG[lang].prev, callback_data: pageData(safe - 1) });
  nav.push({ text: LANG[lang].page(safe + 1, pages), callback_data: "noop" });
  if (safe < pages - 1) nav.push({ text: LANG[lang].next, callback_data: pageData(safe + 1) });
  rows.push(nav);
  const facetRow = stackFacets().map((token) => ({
    text: token === stack ? `✓ ${token}` : token,
    callback_data: `stack:${token}:0`
  }));
  if (facetRow.length) rows.push(facetRow);
  if (stack) rows.push([{ text: LANG[lang].stackAll, callback_data: "page:0" }]);
  rows.push([{ text: LANG[lang].back, callback_data: "show:menu" }]);
  return {
    text: `${stack ? LANG[lang].stackTitle(stack) : LANG[lang].projectsTitle}

${lines.length ? `${lines.join("\n\n")}

${LANG[lang].projectsPhotoHint}` : LANG[lang].stackEmpty(stack)}`,
    keyboard: rows,
    page: safe,
    pages
  };
}
async function startText(env, ctx, lang) {
  let sum = 0;
  try {
    const stars = await getStars(env, ctx);
    for (const project of PROJECTS) sum += starCountFor(project, stars);
  } catch {
  }
  const sites = PROJECTS.filter((project) => project.site).length;
  const bots = PROJECTS.filter((project) => project.bot).length;
  if (lang === "ru") {
    return `Привет! Я бот ssrjkk.

Проектов: ${PROJECTS.length} · Сайтов: ${sites} · Ботов: ${bots} · Звёзд: ${sum}★

/projects — каталог, /sites — сайты, /bots — боты, /search — поиск, /help — команды.`;
  }
  return `Hi! I'm ssrjkk bot.

Projects: ${PROJECTS.length} · Sites: ${sites} · Bots: ${bots} · Stars: ${sum}★

/projects — catalogue, /sites — sites, /bots — bots, /search — search, /help — commands.`;
}
async function topText(env, ctx, lang) {
  const stars = await getStars(env, ctx);
  const lines = sortByStars(PROJECTS, stars).slice(0, 3).map((project, index) => {
    const count = starCountFor(project, stars);
    return `${index + 1}. <b>${esc(displayName(project))}</b> [${esc(project.lang)}] — ${count}★`;
  });
  return `${LANG[lang].topTitle}

${lines.join("\n")}`;
}
function mainMenu(lang) {
  return [
    [
      { text: LANG[lang].projects, callback_data: "page:0" },
      { text: LANG[lang].top, callback_data: "show:top" }
    ],
    [
      { text: LANG[lang].sites, callback_data: "show:sites" },
      { text: LANG[lang].bots, callback_data: "show:bots" }
    ],
    [
      { text: LANG[lang].links, callback_data: "show:links" },
      { text: LANG[lang].channels, callback_data: "show:channels" }
    ],
    [
      { text: LANG[lang].helpBtn, callback_data: "show:help" },
      { text: LANG[lang].lang, callback_data: "show:lang" }
    ],
    [
      { text: LANG[lang].newsBtn, callback_data: "show:news" },
      { text: LANG[lang].aboutBtn, callback_data: "show:about" }
    ]
  ];
}
function urlKeyboard(lang, items) {
  const rows = items.map((item) => [{ text: item.name, url: item.url }]);
  rows.push([{ text: LANG[lang].back, callback_data: "show:menu" }]);
  return rows;
}
function langKeyboard(lang) {
  return [
    [
      { text: "Русский", callback_data: "lang:ru" },
      { text: "English", callback_data: "lang:en" }
    ],
    [{ text: LANG[lang].back, callback_data: "show:menu" }]
  ];
}
function track(env, ctx, userId, kind, value) {
  if (!userId || !env.BOT_DB || !ctx || typeof ctx.waitUntil !== "function") return;
  ctx.waitUntil(
    env.BOT_DB.prepare("INSERT INTO events (user_id, kind, value) VALUES (?, ?, ?)").bind(userId, kind, value ?? null).run().catch((error) => console.error("track error:", error))
  );
}
async function sendSites(env, ctx, chatId, lang) {
  const items = PROJECTS.filter((project) => project.site).map((project) => ({
    name: `${displayName(project)} — ${new URL(project.site).host}`,
    url: project.site
  }));
  await sendMessage(env.BOT_TOKEN, chatId, LANG[lang].sitesTitle, urlKeyboard(lang, items));
}
async function sendBots(env, ctx, chatId, lang) {
  const items = PROJECTS.filter((project) => project.bot).map((project) => ({
    name: `${displayName(project)} — @${new URL(project.bot).pathname.slice(1)}`,
    url: project.bot
  }));
  await sendMessage(env.BOT_TOKEN, chatId, LANG[lang].botsTitle, urlKeyboard(lang, items));
}
async function handleMessage(env, ctx, msg) {
  const token = env.BOT_TOKEN;
  const chatId = msg.chat.id;
  const userId = msg.from ? msg.from.id : null;
  const raw = (msg.text || "").trim();
  track(env, ctx, userId, "msg");
  const [head, ...rest] = raw.split(/\s+/);
  const cmd = (head || "").split("@")[0].toLowerCase();
  if (cmd === "/start") {
    const lang2 = await getLang(env, chatId);
    const payload = rest[0] || "";
    if (payload.startsWith("p_")) {
      const name = payload.slice(2, 64);
      if (PROJECTS.some((project) => project.name === name)) {
        track(env, ctx, userId, "open", name);
        await sendProjectDetail(env, ctx, chatId, name, lang2, userId);
        return;
      }
    }
    const ref = /^ref[_=]?(\d{1,20})$/.exec(payload);
    if (ref && ref[1] !== String(userId)) track(env, ctx, userId, "ref", ref[1]);
    await sendMessage(token, chatId, await startText(env, ctx, lang2), mainMenu(lang2));
    return;
  }
  const lang = await getLang(env, chatId);
  if (cmd === "/projects") {
    track(env, ctx, userId, "cmd", "projects");
    const { text, keyboard } = await projectsList(env, ctx, lang, 0);
    await sendMessage(token, chatId, text, keyboard);
    return;
  }
  if (cmd === "/sites") {
    track(env, ctx, userId, "cmd", "sites");
    await sendSites(env, ctx, chatId, lang);
    return;
  }
  if (cmd === "/bots") {
    track(env, ctx, userId, "cmd", "bots");
    await sendBots(env, ctx, chatId, lang);
    return;
  }
  if (cmd === "/top") {
    track(env, ctx, userId, "cmd", "top");
    await sendMessage(token, chatId, await topText(env, ctx, lang));
    return;
  }
  if (cmd === "/news") {
    track(env, ctx, userId, "cmd", "news");
    await sendNews(env, ctx, chatId, lang);
    return;
  }
  if (cmd === "/feedback") {
    track(env, ctx, userId, "cmd", "feedback");
    await handleFeedback(env, ctx, token, chatId, userId, lang, raw);
    return;
  }
  if (cmd === "/search") {
    track(env, ctx, userId, "cmd", "search");
    const query = rest.join(" ").trim();
    if (!query) {
      await sendMessage(token, chatId, LANG[lang].searchPrompt);
      return;
    }
    track(env, ctx, userId, "search", query.slice(0, 64));
    const needle = query.toLowerCase();
    const stars = await getStars(env, ctx);
    const found = sortByStars(
      PROJECTS.filter(
        (project) => project.name.toLowerCase().includes(needle) || (project.title || "").toLowerCase().includes(needle) || (project.lang || "").toLowerCase().includes(needle) || (project.desc || "").toLowerCase().includes(needle) || (project.desc_en || "").toLowerCase().includes(needle)
      ),
      stars
    ).slice(0, 10);
    if (!found.length) {
      await sendMessage(token, chatId, LANG[lang].searchEmpty(esc(query)));
      return;
    }
    const lines = found.map((project) => projectCard(project, stars, lang));
    await sendMessage(token, chatId, `${LANG[lang].searchTitle(esc(query))}

${lines.join("\n\n")}`);
    return;
  }
  if (cmd === "/links") {
    track(env, ctx, userId, "cmd", "links");
    await sendMessage(token, chatId, LANG[lang].linksTitle, urlKeyboard(lang, LINKS));
    return;
  }
  if (cmd === "/channels") {
    track(env, ctx, userId, "cmd", "channels");
    await sendMessage(token, chatId, LANG[lang].channelsTitle, urlKeyboard(lang, CHANNELS));
    return;
  }
  if (cmd === "/about") {
    track(env, ctx, userId, "cmd", "about");
    await sendMessage(token, chatId, LANG[lang].about(PROJECTS.length), urlKeyboard(lang, LINKS));
    return;
  }
  if (cmd === "/help") {
    track(env, ctx, userId, "cmd", "help");
    await sendMessage(token, chatId, LANG[lang].help);
    return;
  }
  if (cmd === "/stats") {
    track(env, ctx, userId, "cmd", "stats");
    await showStats(env, ctx, chatId, lang);
    return;
  }
  if (cmd === "/myid") {
    await sendMessage(token, chatId, `Your ID: <code>${userId}</code>`);
    return;
  }
  if (cmd === "/broadcast") {
    track(env, ctx, userId, "cmd", "broadcast");
    await handleBroadcast(env, token, chatId, lang, raw);
    return;
  }
  if (cmd.startsWith("/")) track(env, ctx, userId, "cmd", cmd);
  await sendMessage(token, chatId, LANG[lang].unknown + LANG[lang].help);
}
async function newsContent(env, ctx, lang) {
  const items = await getNews(env, ctx);
  const rows = [];
  if (!items.length) {
    return { text: LANG[lang].newsEmpty, rows: [[{ text: LANG[lang].toMenu, callback_data: "show:menu" }]] };
  }
  for (const name of [...new Set(items.map((item) => item.repo))].slice(0, 4)) {
    rows.push([{ text: name, url: items.find((item) => item.repo === name).url }]);
  }
  rows.push([{ text: LANG[lang].toMenu, callback_data: "show:menu" }]);
  return {
    text: `${LANG[lang].newsTitle}

${items.map((item) => newsLine(item, lang)).join("\n")}`,
    rows
  };
}
async function sendNews(env, ctx, chatId, lang) {
  const content = await newsContent(env, ctx, lang);
  await sendMessage(env.BOT_TOKEN, chatId, content.text, content.rows);
}
async function handleFeedback(env, ctx, token, chatId, userId, lang, raw) {
  const note = raw.replace(/^\/feedback(?:@\w+)?/i, "").trim();
  if (!note) {
    await sendMessage(token, chatId, LANG[lang].feedbackPrompt);
    return;
  }
  if (!env.OWNER_ID) {
    await sendMessage(token, chatId, LANG[lang].notConfigured);
    return;
  }
  const delivered = await sendMessage(
    token,
    env.OWNER_ID,
    LANG[lang].feedbackNote(esc(note.slice(0, 900)), esc(userId))
  );
  if (delivered) track(env, ctx, userId, "feedback");
  await sendMessage(token, chatId, delivered ? LANG[lang].feedbackDone : LANG[lang].feedbackFailed);
}
async function handleBroadcast(env, token, chatId, lang, raw) {
  const owner = env.OWNER_ID;
  if (!owner) {
    await sendMessage(token, chatId, LANG[lang].notConfigured);
    return;
  }
  if (String(chatId) !== String(owner)) {
    await sendMessage(token, chatId, LANG[lang].notOwner);
    return;
  }
  const text = raw.split(/\s+/).slice(1).join(" ").trim();
  if (!text) {
    await sendMessage(token, chatId, LANG[lang].broadcastPrompt);
    return;
  }
  if (!env.BOT_DB) {
    await sendMessage(token, chatId, LANG[lang].databaseUnavailable);
    return;
  }
  const rows = await env.BOT_DB.prepare(
    "SELECT DISTINCT user_id FROM events WHERE user_id IS NOT NULL"
  ).all();
  const ids = (rows.results || []).map((row) => row.user_id);
  if (!ids.length) {
    await sendMessage(token, chatId, LANG[lang].broadcastEmpty);
    return;
  }
  let ok = 0;
  let fail = 0;
  for (let index = 0; index < ids.length; index += 10) {
    const chunk = ids.slice(index, index + 10);
    const results = await Promise.allSettled(chunk.map((id) => sendMessage(token, id, text)));
    results.forEach((result) => {
      if (result.status === "fulfilled" && result.value) ok++;
      else fail++;
    });
  }
  await sendMessage(token, chatId, LANG[lang].broadcastDone(ok, fail));
}
async function showStats(env, ctx, chatId, lang) {
  const token = env.BOT_TOKEN;
  const owner = env.OWNER_ID;
  if (!owner) {
    await sendMessage(token, chatId, LANG[lang].notConfigured);
    return;
  }
  if (String(chatId) !== String(owner)) {
    await sendMessage(token, chatId, LANG[lang].notOwner);
    return;
  }
  const db = env.BOT_DB;
  if (!db) {
    await sendMessage(token, chatId, LANG[lang].databaseUnavailable);
    return;
  }
  const totals = await db.prepare(
    "SELECT COUNT(DISTINCT user_id) users, SUM(kind = 'msg') msgs, SUM(kind = 'cmd') cmds, SUM(kind = 'open') opens, SUM(kind = 'inline') inline_picks, SUM(kind = 'feedback') feedback, SUM(kind IN ('msg','cmd') AND ts >= date('now','start of day')) today FROM events WHERE user_id IS NOT NULL"
  ).first() || {};
  const grouped = async (kind, limit) => {
    const statement = limit ? db.prepare("SELECT value, COUNT(*) c FROM events WHERE kind = ? GROUP BY value ORDER BY c DESC LIMIT ?").bind(kind, limit) : db.prepare("SELECT value, COUNT(*) c FROM events WHERE kind = ? GROUP BY value ORDER BY c DESC").bind(kind);
    const rows = await statement.all();
    return rows.results || [];
  };
  const cmdRows = await grouped("cmd");
  const navRows = await grouped("nav");
  const openRows = await grouped("open", 5);
  const searchRows = await grouped("search", 5);
  const refRows = await grouped("ref", 5);
  const userRows = (await db.prepare(
    "SELECT user_id, COUNT(*) c FROM events WHERE user_id IS NOT NULL GROUP BY user_id ORDER BY c DESC LIMIT 5"
  ).all()).results || [];
  const weekRows = (await db.prepare(
    "SELECT date(ts) d, COUNT(*) c FROM events WHERE kind IN ('msg','cmd') AND ts >= date('now','-6 days') GROUP BY d ORDER BY d"
  ).all()).results || [];
  const list = (rows, format) => rows.length ? rows.map(format).join("\n") : LANG[lang].statsEmpty;
  await sendMessage(
    token,
    chatId,
    LANG[lang].stats({
      users: totals.users || 0,
      msgs: totals.msgs || 0,
      today: totals.today || 0,
      cmds: totals.cmds || 0,
      opens: totals.opens || 0,
      inlinePicks: totals.inline_picks || 0,
      feedback: totals.feedback || 0,
      week: weekBars(weekRows),
      cmdList: list(cmdRows, (row) => `  /${esc(row.value)} — ${row.c}`),
      navList: list(navRows, (row) => `  ${esc(row.value)} — ${row.c}`),
      topProjects: list(openRows, (row) => `  ${esc(titleOf(row.value))} — ${row.c}`),
      searchList: list(searchRows, (row) => `  ${esc(row.value)} — ${row.c}`),
      topUsers: list(userRows, (row) => `  <code>${esc(row.user_id)}</code> — ${row.c}`),
      refList: list(refRows, (row) => `  <code>${esc(row.value)}</code> → ${row.c}`)
    })
  );
}
async function handleCallback(env, ctx, callback) {
  const token = env.BOT_TOKEN;
  const chatId = callback.message.chat.id;
  const messageId = callback.message.message_id;
  const userId = callback.from ? callback.from.id : null;
  const payload = callback.data || "";
  const lang = await getLang(env, chatId);
  if (payload === "noop") {
    await callApi(token, "answerCallbackQuery", { callback_query_id: callback.id });
    return;
  }
  if (payload.startsWith("stack:")) {
    const body = payload.slice(6);
    const cut = body.lastIndexOf(":");
    const stack = body.slice(0, cut);
    track(env, ctx, userId, "nav", `stack:${stack}`);
    const { text, keyboard } = await projectsList(
      env,
      ctx,
      lang,
      parseInt(body.slice(cut + 1), 10) || 0,
      stack
    );
    await editMessage(token, chatId, messageId, text, keyboard);
    await callApi(token, "answerCallbackQuery", { callback_query_id: callback.id });
    return;
  }
  if (payload.startsWith("page:")) {
    const { text, keyboard } = await projectsList(
      env,
      ctx,
      lang,
      parseInt(payload.split(":")[1], 10)
    );
    await editMessage(token, chatId, messageId, text, keyboard);
    await callApi(token, "answerCallbackQuery", { callback_query_id: callback.id });
    return;
  }
  if (payload.startsWith("p:") || payload.startsWith("shot:")) {
    const name = payload.slice(payload.indexOf(":") + 1);
    track(env, ctx, userId, "open", name);
    await sendProjectDetail(env, ctx, chatId, name, lang, userId);
    await callApi(token, "answerCallbackQuery", { callback_query_id: callback.id });
    return;
  }
  if (payload.startsWith("ref:")) {
    const link = `${BOT_URL}?start=ref_${userId}`;
    const share = `https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(
      LANG[lang].shareText(titleOf(payload.slice(4)))
    )}`;
    await sendMessage(
      token,
      chatId,
      LANG[lang].inviteLink(link),
      [[{ text: LANG[lang].share, url: share }], [{ text: LANG[lang].toMenu, callback_data: "show:menu" }]]
    );
    await callApi(token, "answerCallbackQuery", { callback_query_id: callback.id });
    return;
  }
  if (payload.startsWith("show:")) {
    const what = payload.split(":")[1];
    track(env, ctx, userId, "nav", what);
    let text;
    let keyboard;
    if (what === "menu") {
      text = LANG[lang].menu;
      keyboard = mainMenu(lang);
    } else if (what === "top") {
      text = await topText(env, ctx, lang);
      keyboard = [[{ text: LANG[lang].back, callback_data: "show:menu" }]];
    } else if (what === "news") {
      const content = await newsContent(env, ctx, lang);
      text = content.text;
      keyboard = content.rows;
    } else if (what === "links") {
      text = LANG[lang].linksTitle;
      keyboard = urlKeyboard(lang, LINKS);
    } else if (what === "channels") {
      text = LANG[lang].channelsTitle;
      keyboard = urlKeyboard(lang, CHANNELS);
    } else if (what === "sites") {
      text = LANG[lang].sitesTitle;
      keyboard = urlKeyboard(
        lang,
        PROJECTS.filter((project) => project.site).map((project) => ({
          name: `${displayName(project)} — ${new URL(project.site).host}`,
          url: project.site
        }))
      );
    } else if (what === "bots") {
      text = LANG[lang].botsTitle;
      keyboard = urlKeyboard(
        lang,
        PROJECTS.filter((project) => project.bot).map((project) => ({
          name: `${displayName(project)} — @${new URL(project.bot).pathname.slice(1)}`,
          url: project.bot
        }))
      );
    } else if (what === "about") {
      text = LANG[lang].about(PROJECTS.length);
      keyboard = urlKeyboard(lang, LINKS);
    } else if (what === "help") {
      text = LANG[lang].help;
      keyboard = [[{ text: LANG[lang].back, callback_data: "show:menu" }]];
    } else if (what === "lang") {
      text = LANG[lang].langMenu;
      keyboard = langKeyboard(lang);
    } else {
      text = LANG[lang].menu;
      keyboard = mainMenu(lang);
    }
    await editMessage(token, chatId, messageId, text, keyboard);
    await callApi(token, "answerCallbackQuery", { callback_query_id: callback.id });
    return;
  }
  if (payload.startsWith("lang:")) {
    const next = payload.split(":")[1] === "en" ? "en" : "ru";
    track(env, ctx, userId, "lang", next);
    langCacheSet(chatId, next);
    if (env.BOT_KV && ctx && typeof ctx.waitUntil === "function") {
      ctx.waitUntil(
        env.BOT_KV.put(`lang:${chatId}`, next).catch((error) => console.error("lang put:", error))
      );
    }
    await editMessage(token, chatId, messageId, LANG[next].langSet, langKeyboard(next));
    await callApi(token, "answerCallbackQuery", { callback_query_id: callback.id });
  }
}
async function handleInline(env, query) {
  const token = env.BOT_TOKEN;
  const needle = (query.query || "").toLowerCase().trim();
  const lang = query.from && query.from.language_code === "en" ? "en" : "ru";
  const stars = await getStars(env, null);
  const results = PROJECTS.filter(
    (project) => !needle || project.name.toLowerCase().includes(needle) || (project.title || "").toLowerCase().includes(needle) || (project.lang || "").toLowerCase().includes(needle) || (project.desc || "").toLowerCase().includes(needle) || (project.desc_en || "").toLowerCase().includes(needle)
  ).slice(0, 30).map((project) => {
    const buttons = [];
    if (project.site) buttons.push({ text: `${LANG[lang].siteLabel} ↗`, url: project.site });
    if (project.repo && !project.private) buttons.push({ text: "GitHub", url: project.repo });
    if (project.bot) buttons.push({ text: `${LANG[lang].botLabel} ↗`, url: project.bot });
    const rows = [];
    if (buttons.length) rows.push(buttons);
    if (project.links?.length) rows.push(docLinks(project).map((link) => ({ text: link.name, url: link.url })));
    const markup = rows.length ? { inline_keyboard: rows } : void 0;
    const card = projectCard(project, stars, lang);
    if (project.shot) {
      return {
        type: "photo",
        id: project.name,
        photo_url: project.shot,
        thumbnail_url: project.shot,
        title: displayName(project),
        description: desc(project, lang).slice(0, 100),
        caption: card,
        parse_mode: "HTML",
        ...markup ? { reply_markup: markup } : {}
      };
    }
    return {
      type: "article",
      id: project.name,
      title: displayName(project),
      description: desc(project, lang).slice(0, 100),
      ...markup ? { reply_markup: markup } : {},
      input_message_content: {
        message_text: card,
        parse_mode: "HTML",
        link_preview_options: { is_disabled: true }
      }
    };
  });
  await callApi(token, "answerInlineQuery", {
    inline_query_id: query.id,
    results,
    cache_time: 60,
    is_personal: true
  });
}
async function setupWebhook(env, origin) {
  const webhook = await callApi(env.BOT_TOKEN, "setWebhook", {
    url: `${origin}/webhook`,
    drop_pending_updates: false,
    allowed_updates: ["message", "callback_query", "inline_query", "chosen_inline_result"],
    secret_token: env.WEBHOOK_SECRET
  });
  const commands = {};
  for (const language of Object.keys(COMMANDS)) {
    commands[language] = await callApi(env.BOT_TOKEN, "setMyCommands", {
      commands: COMMANDS[language],
      language_code: language
    });
  }
  commands.default = await callApi(env.BOT_TOKEN, "setMyCommands", {
    commands: COMMANDS.ru
  });
  return { webhook, commands };
}
var worker_default = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/health") {
      return new Response("OK", { status: 200 });
    }
    if (url.pathname === "/") {
      return new Response(
        JSON.stringify({
          name: "ssrjkk-bot",
          bot: BOT_URL,
          github: `https://github.com/${GITHUB_USERNAME}`,
          hub: projects_default.hub,
          projects: PROJECTS.length,
          sites: PROJECTS.filter((project) => project.site).length,
          bots: PROJECTS.filter((project) => project.bot).length
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }
    if (url.pathname === "/setup") {
      if (!env.SETUP_KEY || url.searchParams.get("key") !== env.SETUP_KEY) {
        return new Response("Forbidden", { status: 403 });
      }
      if (!env.BOT_TOKEN) {
        return new Response("BOT_TOKEN not set", { status: 500 });
      }
      if (!env.WEBHOOK_SECRET) {
        return new Response("WEBHOOK_SECRET not set", { status: 500 });
      }
      const result = await setupWebhook(env, url.origin);
      return new Response(JSON.stringify(result, null, 2), {
        status: 200,
        headers: { "Content-Type": "application/json" }
      });
    }
    if (url.pathname !== "/webhook" || request.method !== "POST") {
      return new Response("Not found", { status: 404 });
    }
    if (!env.BOT_TOKEN) {
      return new Response("BOT_TOKEN not set", { status: 500 });
    }
    if (!env.WEBHOOK_SECRET) {
      return new Response("WEBHOOK_SECRET not set", { status: 500 });
    }
    if (request.headers.get("X-Telegram-Bot-Api-Secret-Token") !== env.WEBHOOK_SECRET) {
      return new Response("Forbidden", { status: 403 });
    }
    try {
      const update = await request.json();
      if (update.message && update.message.text) {
        await handleMessage(env, ctx, update.message);
      } else if (update.callback_query) {
        await handleCallback(env, ctx, update.callback_query);
      } else if (update.inline_query) {
        await handleInline(env, update.inline_query);
      } else if (update.chosen_inline_result) {
        const chosen = update.chosen_inline_result;
        track(env, ctx, chosen.from ? chosen.from.id : null, "inline", chosen.result_id);
      }
    } catch {
      console.error("Telegram webhook: update processing failed");
      return new Response("Error", { status: 500 });
    }
    return new Response("OK", { status: 200 });
  }
};
export {
  COMMANDS,
  LANG,
  LANG_CACHE_LIMIT,
  worker_default as default,
  displayName,
  docLinks,
  projectCard,
  projectDetailKeyboard,
  resetCaches,
  shareProjectUrl
};
