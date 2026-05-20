/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 *
 * Catalog of entries for SEO meta injection. Used by both the client (React Router)
 * and the server (server.js) to keep titles/descriptions in sync.
 */

const SITE_URL = 'https://paski.dev'
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`

const SUPPORTED_LANGS = ['en', 'es', 'ca', 'ja', 'zh', 'ar', 'uk']
const DEFAULT_LANG = 'en'

// Per-language site copy
const SITE_BY_LANG = {
  en: {
    name: 'PaskiDev',
    defaultTitle: 'PaskiDev — Lead Full Stack Developer',
    defaultDescription:
      'Personal site of Pasqual Peñalver Collado (PaskiDev): Lead Full Stack Developer in Barcelona. Procedurally generated 3D solar system, in-page console, projects, devlog. Rust, Go, React, Three.js.',
    aboutTitleSuffix: 'About — PaskiDev',
    devlogTitleSuffix: 'Devlog — PaskiDev',
    devlogDescription: 'Notes on the systems and tools I build: paskidev.com, Gitorii, Gate, CV Generator.',
    projectsTitleSuffix: 'Projects — PaskiDev',
    projectsDescription: 'Open-source and personal projects: Gitorii, Gate, CV Generator, paskidev.com.',
    devlogPostSuffix: 'PaskiDev Devlog',
    projectPostSuffix: 'PaskiDev Projects'
  },
  es: {
    name: 'PaskiDev',
    defaultTitle: 'PaskiDev — Lead Full Stack Developer',
    defaultDescription:
      'Web personal de Pasqual Peñalver Collado (PaskiDev): Lead Full Stack Developer en Barcelona. Sistema solar 3D procedural, consola in-page, proyectos, devlog. Rust, Go, React, Three.js.',
    aboutTitleSuffix: 'Sobre mí — PaskiDev',
    devlogTitleSuffix: 'Devlog — PaskiDev',
    devlogDescription: 'Notas sobre los sistemas y herramientas que construyo: paskidev.com, Gitorii, Gate, CV Generator.',
    projectsTitleSuffix: 'Proyectos — PaskiDev',
    projectsDescription: 'Proyectos open source y personales: Gitorii, Gate, CV Generator, paskidev.com.',
    devlogPostSuffix: 'Devlog PaskiDev',
    projectPostSuffix: 'Proyectos PaskiDev'
  },
  ca: {
    name: 'PaskiDev',
    defaultTitle: 'PaskiDev — Lead Full Stack Developer',
    defaultDescription:
      'Web personal de Pasqual Peñalver Collado (PaskiDev): Lead Full Stack Developer a Barcelona. Sistema solar 3D procedural, consola in-page, projectes, devlog. Rust, Go, React, Three.js.',
    aboutTitleSuffix: 'Sobre mi — PaskiDev',
    devlogTitleSuffix: 'Devlog — PaskiDev',
    devlogDescription: 'Notes sobre els sistemes i eines que construeixo: paskidev.com, Gitorii, Gate, CV Generator.',
    projectsTitleSuffix: 'Projectes — PaskiDev',
    projectsDescription: 'Projectes open source i personals: Gitorii, Gate, CV Generator, paskidev.com.',
    devlogPostSuffix: 'Devlog PaskiDev',
    projectPostSuffix: 'Projectes PaskiDev'
  },
  ja: {
    name: 'PaskiDev',
    defaultTitle: 'PaskiDev — リード・フルスタック・デベロッパー',
    defaultDescription:
      'Pasqual Peñalver Collado (PaskiDev) の個人サイト: バルセロナ拠点のリード・フルスタック・デベロッパー。手続き的に生成される3D太陽系、ページ内コンソール、プロジェクト、開発ログ。Rust、Go、React、Three.js。',
    aboutTitleSuffix: '私について — PaskiDev',
    devlogTitleSuffix: '開発ログ — PaskiDev',
    devlogDescription: '私が作るシステムとツールに関するメモ: paskidev.com、Gitorii、Gate、CV Generator。',
    projectsTitleSuffix: 'プロジェクト — PaskiDev',
    projectsDescription: 'オープンソースおよび個人プロジェクト: Gitorii、Gate、CV Generator、paskidev.com。',
    devlogPostSuffix: 'PaskiDev 開発ログ',
    projectPostSuffix: 'PaskiDev プロジェクト'
  },
  zh: {
    name: 'PaskiDev',
    defaultTitle: 'PaskiDev — 全栈技术主管',
    defaultDescription:
      'Pasqual Peñalver Collado (PaskiDev) 的个人网站: 常驻巴塞罗那的全栈技术主管。程序化生成的 3D 太阳系、页内控制台、项目、开发日志。Rust、Go、React、Three.js。',
    aboutTitleSuffix: '关于我 — PaskiDev',
    devlogTitleSuffix: '开发日志 — PaskiDev',
    devlogDescription: '关于我构建的系统和工具的笔记: paskidev.com、Gitorii、Gate、CV Generator。',
    projectsTitleSuffix: '项目 — PaskiDev',
    projectsDescription: '开源和个人项目: Gitorii、Gate、CV Generator、paskidev.com。',
    devlogPostSuffix: 'PaskiDev 开发日志',
    projectPostSuffix: 'PaskiDev 项目'
  },
  ar: {
    name: 'PaskiDev',
    defaultTitle: 'PaskiDev — مطوّر فول-ستاك قائد',
    defaultDescription:
      'الموقع الشخصي لـ Pasqual Peñalver Collado (PaskiDev): مطوّر فول-ستاك قائد في برشلونة. منظومة شمسية ثلاثية الأبعاد مولّدة إجرائياً، وحدة تحكم داخل الصفحة، مشاريع، سجل تطوير. Rust، Go، React، Three.js.',
    aboutTitleSuffix: 'عنّي — PaskiDev',
    devlogTitleSuffix: 'سجل التطوير — PaskiDev',
    devlogDescription: 'ملاحظات حول الأنظمة والأدوات التي أبنيها: paskidev.com وGitorii وGate وCV Generator.',
    projectsTitleSuffix: 'المشاريع — PaskiDev',
    projectsDescription: 'مشاريع مفتوحة المصدر وشخصية: Gitorii وGate وCV Generator وpaskidev.com.',
    devlogPostSuffix: 'سجل تطوير PaskiDev',
    projectPostSuffix: 'مشاريع PaskiDev'
  },
  uk: {
    name: 'PaskiDev',
    defaultTitle: 'PaskiDev — Lead Full Stack Developer',
    defaultDescription:
      'Особистий сайт Pasqual Peñalver Collado (PaskiDev): Lead Full Stack Developer у Барселоні. Процедурно згенерована 3D-сонячна система, консоль на сторінці, проєкти, девлог. Rust, Go, React, Three.js.',
    aboutTitleSuffix: 'Про мене — PaskiDev',
    devlogTitleSuffix: 'Девлог — PaskiDev',
    devlogDescription: 'Нотатки про системи та інструменти, які я будую: paskidev.com, Gitorii, Gate, CV Generator.',
    projectsTitleSuffix: 'Проєкти — PaskiDev',
    projectsDescription: 'Open-source та особисті проєкти: Gitorii, Gate, CV Generator, paskidev.com.',
    devlogPostSuffix: 'Девлог PaskiDev',
    projectPostSuffix: 'Проєкти PaskiDev'
  }
}

// Localized devlog entries (id, title, description per lang)
const DEVLOG_BY_LANG = {
  en: {
    'cv-generator': { title: 'CV Generator — live-preview, neumorphic, multi-CV', description: 'A React + FastAPI CV editor with drag-and-drop, neumorphic palettes, dynamic narrow/wide/full layout, multi-CV templates and Chromium-headless PDF export.' },
    'building-paskidev': { title: 'Building paskidev.com', description: 'A landing page that pretends to be a universe. No routing, no scroll, no pages — just a single canvas you can talk to.' },
    'gitorii': { title: 'Gitorii — a human-first Git client', description: 'A Git client written in Rust with simplified verbs, a built-in secret scanner, snapshots, and multi-platform mirroring.' },
    'gitorii-0-5': { title: 'Gitorii 0.5 — private ignore overlay, declarative gates, tighter CLI', description: 'The biggest release since 0.1: a machine-private .toriignore.local overlay, declarative [secrets]/[size]/[hooks] gates, an update notifier, and a tightened command surface.' },
    'gitorii-pipelines': { title: 'Gitorii 0.7 — pipelines, jobs, packages and releases from the CLI', description: 'The 0.7 line closes the CI gap: torii pipeline / job / package / release, all multi-platform via --remote. Yesterday\'s release pipeline ran end-to-end without any human touching it.' },
    'svitrio': { title: 'Svitrio — the operator console', description: 'First note on Svitrio: a self-hostable admin you point at every SaaS you ship — content, members, billing, plugins. Built at Syrakon. Schema-as-code via Gate. This week the operator scope landed.' },
    'gate': { title: 'Gate — a DSL for VCS workflow automation', description: 'Replacing Makefiles and CI/CD YAML with a small, readable language built around tasks, dependencies, and parallel execution.' }
  },
  es: {
    'cv-generator': { title: 'CV Generator — preview en vivo, neumórfico, multi-CV', description: 'Un editor de CVs en React + FastAPI con drag-and-drop, paletas neumórficas, layout dinámico narrow/wide/full, plantillas multi-CV y exportación PDF con Chromium headless.' },
    'building-paskidev': { title: 'Construyendo paskidev.com', description: 'Una landing que finge ser un universo. Sin routing, sin scroll, sin páginas — solo un canvas con el que puedes hablar.' },
    'gitorii': { title: 'Gitorii — un cliente Git centrado en el humano', description: 'Un cliente Git escrito en Rust con verbos simplificados, escáner de secretos integrado, snapshots y mirroring multi-plataforma.' },
    'gitorii-0-5': { title: 'Gitorii 0.5 — overlay de ignore privado, gates declarativos, CLI más limpia', description: 'La release más grande desde la 0.1: un overlay .toriignore.local privado por máquina, gates declarativos [secrets]/[size]/[hooks], notificador de updates y una superficie de comandos más afilada.' },
    'gitorii-pipelines': { title: 'Gitorii 0.7 — pipelines, jobs, packages y releases desde la CLI', description: 'La línea 0.7 cierra la brecha de CI: torii pipeline / job / package / release, todo multi-plataforma vía --remote. Ayer la pipeline de release corrió end-to-end sin que nadie la tocase.' },
    'svitrio': { title: 'Svitrio — la consola de operador', description: 'Primera nota sobre Svitrio: un admin self-hostable que apuntas a cada SaaS que envías — contenido, miembros, billing, plugins. Construido en Syrakon. Schema-as-code vía Gate. Esta semana ha aterrizado el operator scope.' },
    'gate': { title: 'Gate — un DSL para automatizar workflows de VCS', description: 'Reemplazando Makefiles y YAML de CI/CD por un lenguaje pequeño y legible construido alrededor de tareas, dependencias y ejecución paralela.' }
  },
  ca: {
    'cv-generator': { title: 'CV Generator — preview en viu, neumòrfic, multi-CV', description: 'Un editor de CVs en React + FastAPI amb drag-and-drop, paletes neumòrfiques, layout dinàmic narrow/wide/full, plantilles multi-CV i exportació PDF amb Chromium headless.' },
    'building-paskidev': { title: 'Construint paskidev.com', description: 'Una landing que fingeix ser un univers. Sense routing, sense scroll, sense pàgines — només un canvas amb el qual pots parlar.' },
    'gitorii': { title: 'Gitorii — un client Git centrat en l\'humà', description: 'Un client Git escrit en Rust amb verbs simplificats, escàner de secrets integrat, snapshots i mirroring multi-plataforma.' },
    'gitorii-0-5': { title: 'Gitorii 0.5 — overlay d\'ignore privat, gates declaratius, CLI més neta', description: 'La release més gran des de la 0.1: un overlay .toriignore.local privat per màquina, gates declaratius [secrets]/[size]/[hooks], notificador d\'updates i una superfície de comandes més afilada.' },
    'gitorii-pipelines': { title: 'Gitorii 0.7 — pipelines, jobs, packages i releases des de la CLI', description: 'La línia 0.7 tanca el forat de CI: torii pipeline / job / package / release, tot multi-plataforma via --remote. Ahir el pipeline de release va córrer end-to-end sense que ningú el toqués.' },
    'svitrio': { title: 'Svitrio — la consola d\'operador', description: 'Primera nota sobre Svitrio: un admin self-hostable que apuntes a cada SaaS que envies — contingut, membres, billing, plugins. Construït a Syrakon. Schema-as-code via Gate. Aquesta setmana ha aterrat l\'operator scope.' },
    'gate': { title: 'Gate — un DSL per automatitzar fluxos de VCS', description: 'Reemplaçant Makefiles i YAML de CI/CD per un llenguatge petit i llegible construït al voltant de tasques, dependències i execució paral·lela.' }
  },
  ja: {
    'cv-generator': { title: 'CV Generator — ライブプレビュー、ニューモーフィック、マルチCV', description: 'React + FastAPI で書いた CV エディタ。ドラッグ&ドロップ、ニューモーフィックパレット、動的な narrow/wide/full レイアウト、マルチCVテンプレート、Chromium ヘッドレス PDF 出力。' },
    'building-paskidev': { title: 'paskidev.com を作る', description: '宇宙のふりをするランディングページ。ルーティングなし、スクロールなし、ページなし — ただ話しかけられる一枚のキャンバス。' },
    'gitorii': { title: 'Gitorii — 人間中心の Git クライアント', description: '簡素化された動詞、組み込みのシークレットスキャナ、スナップショット、マルチプラットフォームミラーリングを備えた Rust 製 Git クライアント。' },
    'gitorii-0-5': { title: 'Gitorii 0.5 — プライベート無視オーバーレイ、宣言的ゲート、引き締まった CLI', description: '0.1 以来最大のリリース: マシン専用の .toriignore.local オーバーレイ、宣言的な [secrets]/[size]/[hooks] ゲート、アップデート通知、そして整理されたコマンド表面。' },
    'gitorii-pipelines': { title: 'Gitorii 0.7 — CLI からの pipeline、job、package、release', description: '0.7 ラインは CI のギャップを閉じます: torii pipeline / job / package / release、すべて --remote によるマルチプラットフォーム対応。昨日のリリースパイプラインは誰も触らずに end-to-end で走り切りました。' },
    'svitrio': { title: 'Svitrio — オペレータコンソール', description: 'Svitrio についての最初の記事: あなたが出荷するすべての SaaS に向けるセルフホスト可能な管理画面 — コンテンツ、メンバー、課金、プラグイン。Syrakon で開発。Gate によるスキーマ・アズ・コード。今週はオペレータスコープが着地。' },
    'gate': { title: 'Gate — VCS ワークフロー自動化のための DSL', description: 'タスク、依存関係、並列実行を中心に組まれた小さく読みやすい言語で Makefile と CI/CD YAML を置き換える。' }
  },
  zh: {
    'cv-generator': { title: 'CV Generator — 实时预览、新拟物、多份 CV', description: '一个用 React + FastAPI 写的 CV 编辑器,支持拖拽、新拟物调色板、动态 narrow/wide/full 布局、多份 CV 模板和 Chromium 无头 PDF 导出。' },
    'building-paskidev': { title: '构建 paskidev.com', description: '一个伪装成宇宙的着陆页。无路由、无滚动、无页面 — 只有一个可以与之对话的画布。' },
    'gitorii': { title: 'Gitorii — 以人为本的 Git 客户端', description: '一款用 Rust 编写的 Git 客户端,具有简化的动词、内置密钥扫描器、快照和多平台镜像。' },
    'gitorii-0-5': { title: 'Gitorii 0.5 — 私有忽略叠层、声明式门控、更紧凑的 CLI', description: '自 0.1 以来最大的版本: 机器私有的 .toriignore.local 叠层、声明式的 [secrets]/[size]/[hooks] 门控、更新提示器,以及收紧的命令面。' },
    'gitorii-pipelines': { title: 'Gitorii 0.7 — 在 CLI 里完成 pipeline、job、package 和 release', description: '0.7 系列补齐了 CI 的缺口: torii pipeline / job / package / release,全部通过 --remote 支持多平台。昨天的发布流水线在没人触碰的情况下端到端跑完。' },
    'svitrio': { title: 'Svitrio — 运维控制台', description: '关于 Svitrio 的第一篇笔记: 一个可自部署的管理后台,指向你发布的每一个 SaaS — 内容、成员、计费、插件。在 Syrakon 工作室打造。基于 Gate 的 schema-as-code。本周运维 scope 落地。' },
    'gate': { title: 'Gate — 用于 VCS 工作流自动化的 DSL', description: '用一种围绕任务、依赖和并行执行构建的小型可读语言替代 Makefile 和 CI/CD YAML。' }
  },
  ar: {
    'cv-generator': { title: 'CV Generator — معاينة فورية، نيومورفي، متعدد السير الذاتية', description: 'محرّر سير ذاتية بـ React + FastAPI مع سحب وإفلات، لوحات ألوان نيومورفية، تخطيط ديناميكي narrow/wide/full، قوالب لعدة سير ذاتية، وتصدير PDF عبر Chromium بلا واجهة.' },
    'building-paskidev': { title: 'بناء paskidev.com', description: 'صفحة هبوط تتظاهر بأنها كون. لا توجيه، لا تمرير، لا صفحات — فقط لوحة واحدة يمكنك التحدث إليها.' },
    'gitorii': { title: 'Gitorii — عميل Git يُولي الإنسان الأولوية', description: 'عميل Git مكتوب بـ Rust بأفعال مبسّطة، فاحص أسرار مدمج، لقطات، ونسخ متعدد المنصات.' },
    'gitorii-0-5': { title: 'Gitorii 0.5 — طبقة تجاهل خاصة، بوابات تصريحية، وواجهة CLI أنحف', description: 'أكبر إصدار منذ 0.1: طبقة .toriignore.local خاصة بكل جهاز، بوابات تصريحية [secrets]/[size]/[hooks]، تنبيه تحديثات، وسطح أوامر مُحكَم.' },
    'gitorii-pipelines': { title: 'Gitorii 0.7 — pipelines وjobs وpackages وreleases من سطر الأوامر', description: 'خط 0.7 يُغلق الفجوة الخاصة بـ CI: torii pipeline / job / package / release، الكل متعدد المنصات عبر --remote. خط الإصدار البارحة جرى من البداية إلى النهاية دون أن يلمسه أحد.' },
    'svitrio': { title: 'Svitrio — وحدة تحكم التشغيل', description: 'أول تدوينة عن Svitrio: لوحة إدارة قابلة للاستضافة الذاتية تُوجّهها إلى كل SaaS تُطلقه — محتوى، أعضاء، فوترة، إضافات. صُنعت في Syrakon. سكيمة-ككود عبر Gate. هذا الأسبوع وصل نطاق المُشغّل.' },
    'gate': { title: 'Gate — لغة DSL لأتمتة سير عمل أنظمة التحكم بالإصدارات', description: 'استبدال ملفات Makefile وYAML الخاصة بـ CI/CD بلغة صغيرة قابلة للقراءة مبنية حول المهام والتبعيات والتنفيذ المتوازي.' }
  },
  uk: {
    'cv-generator': { title: 'CV Generator — живе прев\'ю, неоморфізм, кілька резюме', description: 'Редактор резюме на React + FastAPI з drag-and-drop, неоморфними палітрами, динамічним layout narrow/wide/full, шаблонами для кількох резюме та експортом у PDF через headless Chromium.' },
    'building-paskidev': { title: 'Будуємо paskidev.com', description: 'Лендінг, який вдає, що він всесвіт. Без роутингу, без скролу, без сторінок — лише одне полотно, з яким можна розмовляти.' },
    'gitorii': { title: 'Gitorii — Git-клієнт, орієнтований на людину', description: 'Git-клієнт, написаний на Rust, зі спрощеними дієсловами, вбудованим сканером секретів, снепшотами та мульти-платформним дзеркаленням.' },
    'gitorii-0-5': { title: 'Gitorii 0.5 — приватний overlay ігнору, декларативні гейти, чистіша CLI', description: 'Найбільший реліз з 0.1: приватний для машини overlay .toriignore.local, декларативні гейти [secrets]/[size]/[hooks], нотифікатор оновлень та підтягнута поверхня команд.' },
    'gitorii-pipelines': { title: 'Gitorii 0.7 — pipelines, jobs, packages та releases з CLI', description: 'Лінія 0.7 закриває прогалину CI: torii pipeline / job / package / release, усе мультиплатформне через --remote. Учорашній release-pipeline пройшов end-to-end, і його ніхто не торкався.' },
    'svitrio': { title: 'Svitrio — operator-консоль', description: 'Перша нотатка про Svitrio: self-hostable адмінка, яку ти наводиш на кожен SaaS, що випускаєш — контент, учасники, біллінг, плагіни. Створено у Syrakon. Schema-as-code через Gate. Цього тижня приземлився operator scope.' },
    'gate': { title: 'Gate — DSL для автоматизації робочих процесів VCS', description: 'Заміна Makefile і CI/CD YAML маленькою читабельною мовою, побудованою навколо задач, залежностей і паралельного виконання.' }
  }
}

const PROJECTS_BY_LANG = {
  en: {
    'gitorii': { title: 'Gitorii', description: 'A human-first Git client written in Rust. Simplified commands, pre-commit secret scanner, local snapshots, multi-platform mirroring, a full TUI and first-class CI surface.' },
    'gate': { title: 'Gate', description: 'A DSL for version-control workflow automation. Replaces Makefiles and CI/CD YAML with readable syntax. Supports parallel execution and multi-channel notifications.' },
    'paskidev': { title: 'paskidev.com', description: 'A 3D solar system you can talk to. Procedural systems, a glass console, and frosted side drawers — all in one page that never reloads.' },
    'cv-generator': { title: 'CV Generator', description: 'Live-preview CV editor with multi-CV management, neumorphic palettes, dynamic layout, drag-and-drop and Chromium-headless PDF export.' },
    'svitrio': { title: 'Svitrio', description: 'A self-hostable operator console for multi-tenant SaaS, built at Syrakon. Schema-as-code via Gate. Content, members, billing and plugins for every product you operate, in one admin.' }
  },
  es: {
    'gitorii': { title: 'Gitorii', description: 'Un cliente Git centrado en el humano escrito en Rust. Comandos simplificados, escáner de secretos pre-commit, snapshots locales, mirroring multi-plataforma, TUI completo y superficie CI de primera clase.' },
    'gate': { title: 'Gate', description: 'Un DSL para automatizar workflows de control de versiones. Reemplaza Makefiles y YAML de CI/CD con sintaxis legible. Soporta ejecución paralela y notificaciones multi-canal.' },
    'paskidev': { title: 'paskidev.com', description: 'Un sistema solar 3D con el que puedes hablar. Sistemas procedurales, una consola de cristal y drawers laterales esmerilados — todo en una página que nunca recarga.' },
    'cv-generator': { title: 'CV Generator', description: 'Editor de CVs con preview en vivo, gestión multi-CV, paletas neumórficas, layout dinámico, drag-and-drop y exportación PDF con Chromium headless.' },
    'svitrio': { title: 'Svitrio', description: 'Una consola de operador self-hostable para SaaS multi-tenant, construida en Syrakon. Schema-as-code vía Gate. Contenido, miembros, billing y plugins de cada producto que operas, en un único admin.' }
  },
  ca: {
    'gitorii': { title: 'Gitorii', description: 'Un client Git centrat en l\'humà escrit en Rust. Comandes simplificades, escàner de secrets pre-commit, snapshots locals, mirroring multi-plataforma, TUI complet i superfície CI de primera classe.' },
    'gate': { title: 'Gate', description: 'Un DSL per automatitzar fluxos de control de versions. Reemplaça Makefiles i YAML de CI/CD amb sintaxi llegible. Suporta execució paral·lela i notificacions multi-canal.' },
    'paskidev': { title: 'paskidev.com', description: 'Un sistema solar 3D amb el qual pots parlar. Sistemes procedurals, una consola de vidre i drawers laterals esmerilats — tot en una pàgina que mai recarrega.' },
    'cv-generator': { title: 'CV Generator', description: 'Editor de CVs amb preview en viu, gestió multi-CV, paletes neumòrfiques, layout dinàmic, drag-and-drop i exportació PDF amb Chromium headless.' },
    'svitrio': { title: 'Svitrio', description: 'Una consola d\'operador self-hostable per a SaaS multi-tenant, construïda a Syrakon. Schema-as-code via Gate. Contingut, membres, billing i plugins de cada producte que operes, en un únic admin.' }
  },
  ja: {
    'gitorii': { title: 'Gitorii', description: 'Rust で書かれた人間中心の Git クライアント。簡素化されたコマンド、コミット前のシークレットスキャナ、ローカルスナップショット、マルチプラットフォームミラーリング、フル TUI、そしてファーストクラスの CI 表面。' },
    'gate': { title: 'Gate', description: 'バージョン管理ワークフロー自動化のための DSL。Makefile や CI/CD YAML を読みやすい構文で置き換え。並列実行とマルチチャネル通知に対応。' },
    'paskidev': { title: 'paskidev.com', description: '話しかけられる3D太陽系。手続き的に生成されるシステム、ガラスのコンソール、すりガラスのサイドドロワー — 一度もリロードしない単一ページに。' },
    'cv-generator': { title: 'CV Generator', description: 'ライブプレビュー、マルチCV管理、ニューモーフィックパレット、動的レイアウト、ドラッグ&ドロップ、Chromium ヘッドレス PDF 出力を備えた CV エディタ。' },
    'svitrio': { title: 'Svitrio', description: 'マルチテナント SaaS のためのセルフホスト可能なオペレータコンソール。Syrakon で開発。Gate によるスキーマ・アズ・コード。運用するすべてのプロダクトのコンテンツ、メンバー、課金、プラグインを一つの管理画面で。' }
  },
  zh: {
    'gitorii': { title: 'Gitorii', description: 'Rust 编写的以人为本的 Git 客户端。简化命令、预提交密钥扫描器、本地快照、多平台镜像、完整 TUI 和一流的 CI 命令面。' },
    'gate': { title: 'Gate', description: '版本控制工作流自动化的 DSL。以可读语法替代 Makefile 和 CI/CD YAML。支持并行执行和多渠道通知。' },
    'paskidev': { title: 'paskidev.com', description: '可与之对话的 3D 太阳系。程序化生成的星系、玻璃质感控制台、磨砂侧边抽屉 — 全部集中在一个永不重新加载的页面里。' },
    'cv-generator': { title: 'CV Generator', description: '具有实时预览、多份 CV 管理、新拟物调色板、动态布局、拖拽和 Chromium 无头 PDF 导出的 CV 编辑器。' },
    'svitrio': { title: 'Svitrio', description: '面向多租户 SaaS 的可自部署运维控制台,在 Syrakon 工作室打造。基于 Gate 的 schema-as-code。在一个管理后台搞定你所运营的每个产品的内容、成员、计费和插件。' }
  },
  ar: {
    'gitorii': { title: 'Gitorii', description: 'عميل Git مكتوب بـ Rust ويُولي الإنسان الأولوية. أوامر مبسّطة، فاحص أسرار قبل الـ commit، لقطات محلية، نسخ متعدد المنصات، واجهة TUI كاملة، وسطح CI من الدرجة الأولى.' },
    'gate': { title: 'Gate', description: 'لغة DSL لأتمتة سير عمل التحكم بالإصدارات. تستبدل ملفات Makefile وYAML الخاصة بـ CI/CD بصياغة قابلة للقراءة. تدعم التنفيذ المتوازي والإشعارات متعدّدة القنوات.' },
    'paskidev': { title: 'paskidev.com', description: 'منظومة شمسية ثلاثية الأبعاد يمكنك التحدّث إليها. أنظمة مولّدة إجرائياً، وحدة تحكم زجاجية، وأدراج جانبية مصنفرة — كلّها في صفحة واحدة لا تُعاد تحميلها أبداً.' },
    'cv-generator': { title: 'CV Generator', description: 'محرر سير ذاتية بمعاينة فورية، إدارة لعدة سير ذاتية، لوحات ألوان نيومورفية، تخطيط ديناميكي، سحب وإفلات، وتصدير PDF عبر Chromium بلا واجهة.' },
    'svitrio': { title: 'Svitrio', description: 'وحدة تحكّم تشغيلية قابلة للاستضافة الذاتية موجّهة لـ SaaS متعدد المستأجرين، صُنعت في Syrakon. سكيمة-ككود عبر Gate. محتوى وأعضاء وفوترة وإضافات لكل منتج تُشغّله، في لوحة إدارة واحدة.' }
  },
  uk: {
    'gitorii': { title: 'Gitorii', description: 'Git-клієнт, орієнтований на людину, написаний на Rust. Спрощені команди, pre-commit сканер секретів, локальні снепшоти, мульти-платформне дзеркалення, повний TUI та першокласна CI-поверхня.' },
    'gate': { title: 'Gate', description: 'DSL для автоматизації робочих процесів контролю версій. Замінює Makefile та CI/CD YAML на читабельний синтаксис. Підтримує паралельне виконання та сповіщення в кілька каналів.' },
    'paskidev': { title: 'paskidev.com', description: '3D-сонячна система, з якою можна розмовляти. Процедурні системи, скляна консоль і матові бічні шухляди — усе на одній сторінці, яка ніколи не перезавантажується.' },
    'cv-generator': { title: 'CV Generator', description: 'Редактор резюме з живим прев\'ю, керуванням кількома резюме, неоморфними палітрами, динамічним layout, drag-and-drop та експортом у PDF через headless Chromium.' },
    'svitrio': { title: 'Svitrio', description: 'Self-hostable operator-консоль для мультитенантних SaaS, створена у студії Syrakon. Schema-as-code через Gate. Контент, учасники, біллінг і плагіни кожного продукту, який ти оперуєш, в одній адмінці.' }
  }
}

// Stable per-entry dates
const DEVLOG_DATES = {
  'gitorii-pipelines': '2026-05-20',
  'svitrio': '2026-05-16',
  'gitorii-0-5': '2026-04-28',
  'cv-generator': '2026-04-29',
  'building-paskidev': '2026-04-27',
  'gitorii': '2026-04-23',
  'gate': '2026-04-15'
}

// Parse pathname → { lang, sectionPath }
// "/" → en root, "/about" → en/about, "/es/devlog/gitorii" → es/devlog/gitorii
const parsePath = (pathname) => {
  const parts = (pathname || '/').split('/').filter(Boolean)
  if (parts.length === 0) return { lang: DEFAULT_LANG, section: null, id: null }
  if (SUPPORTED_LANGS.includes(parts[0]) && parts[0] !== DEFAULT_LANG) {
    return { lang: parts[0], section: parts[1] || null, id: parts[2] || null }
  }
  return { lang: DEFAULT_LANG, section: parts[0] || null, id: parts[1] || null }
}

// Build localized URL for a (lang, sectionPath) pair
const buildUrl = (lang, sectionPath) => {
  const seg = sectionPath ? `/${sectionPath}` : ''
  if (lang === DEFAULT_LANG) return `${SITE_URL}${seg || '/'}`
  return `${SITE_URL}/${lang}${seg}`
}

// All language alternates for a given canonical sectionPath
const buildAlternates = (sectionPath) => {
  const list = SUPPORTED_LANGS.map(l => ({ lang: l, href: buildUrl(l, sectionPath) }))
  list.push({ lang: 'x-default', href: buildUrl(DEFAULT_LANG, sectionPath) })
  return list
}

// Resolve route → SEO metadata
export const resolveSeo = (pathname) => {
  const { lang, section, id } = parsePath(pathname)
  const site = SITE_BY_LANG[lang] || SITE_BY_LANG[DEFAULT_LANG]

  // Compute canonical sectionPath (without lang prefix), used to build alternates
  let sectionPath = ''
  if (section) sectionPath = id ? `${section}/${id}` : section

  const url = buildUrl(lang, sectionPath)
  const alternates = buildAlternates(sectionPath)

  const fallback = {
    lang,
    title: site.defaultTitle,
    description: site.defaultDescription,
    url,
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    alternates
  }

  if (!section) return fallback

  if (section === 'about') {
    return { ...fallback, title: site.aboutTitleSuffix, ogType: 'profile' }
  }

  if (section === 'devlog') {
    if (!id) {
      return { ...fallback, title: site.devlogTitleSuffix, description: site.devlogDescription }
    }
    const entry = DEVLOG_BY_LANG[lang]?.[id] || DEVLOG_BY_LANG[DEFAULT_LANG]?.[id]
    if (!entry) return fallback
    return {
      ...fallback,
      title: `${entry.title} — ${site.devlogPostSuffix}`,
      description: entry.description,
      ogType: 'article',
      publishedTime: DEVLOG_DATES[id]
    }
  }

  if (section === 'projects') {
    if (!id) {
      return { ...fallback, title: site.projectsTitleSuffix, description: site.projectsDescription }
    }
    const project = PROJECTS_BY_LANG[lang]?.[id] || PROJECTS_BY_LANG[DEFAULT_LANG]?.[id]
    if (!project) return fallback
    return {
      ...fallback,
      title: `${project.title} — ${site.projectPostSuffix}`,
      description: project.description
    }
  }

  return fallback
}

// All routes for prerender / sitemap generation: 16 sections × 7 langs = 112
const SECTIONS_ALL = [
  '',
  'about',
  'devlog',
  'devlog/gitorii-pipelines',
  'devlog/svitrio',
  'devlog/cv-generator',
  'devlog/gitorii-0-5',
  'devlog/building-paskidev',
  'devlog/gitorii',
  'devlog/gate',
  'projects',
  'projects/gitorii',
  'projects/gate',
  'projects/paskidev',
  'projects/cv-generator',
  'projects/svitrio'
]

export const ALL_ROUTES = (() => {
  const out = []
  for (const lang of SUPPORTED_LANGS) {
    for (const sec of SECTIONS_ALL) {
      const path = lang === DEFAULT_LANG
        ? (sec ? `/${sec}` : '/')
        : (sec ? `/${lang}/${sec}` : `/${lang}`)
      out.push(path)
    }
  }
  return out
})()

export { SITE_URL, SUPPORTED_LANGS, DEFAULT_LANG, parsePath, buildUrl, buildAlternates, DEVLOG_DATES }
