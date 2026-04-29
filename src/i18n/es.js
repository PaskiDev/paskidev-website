export const es = {
  console: {
    openButton: 'abrir consola (º / `)',
    title: 'consola',
    toggleHint: 'º / ` alternar  ·  esc cerrar',
    placeholder: 'escribe un comando…',
    welcome: 'consola paskidev — escribe "help" para ver los comandos',
    help: [
      'comandos:',
      '  help               muestra esta lista',
      '  clear              limpia el log',
      '  regenerate | new   nuevo cosmos aleatorio',
      '  cosmos <type>      system | galaxy | random',
      '  system <type>      single | binary | tertiary | random',
      '  galaxy <type>      spiral | barred | elliptical | lenticular | irregular | random',
      '  comet              lanza un cometa ahora (solo en system)',
      '  lang <code>        en | es | ja | ca | zh | ar | uk',
      '  status             información del cosmos actual'
    ],
    apiUnavailable: 'api no disponible',
    regenerated: 'cosmos regenerado',
    systemSet: 'tipo de sistema → {{type}}',
    systemUnknown: 'tipo desconocido: {{type}} (usa single|binary|tertiary|random)',
    cosmosSet: 'cosmos → {{type}}',
    cosmosUnknown: 'cosmos desconocido: {{type}} (usa system|galaxy|random)',
    galaxySet: 'tipo de galaxia → {{type}}',
    galaxyUnknown: 'tipo desconocido: {{type}} (usa spiral|barred|elliptical|lenticular|irregular|random)',
    cometIncoming: 'cometa entrante',
    statusCosmos: 'cosmos: {{type}}',
    statusSystem: 'sistema: {{type}}',
    statusGalaxy: 'galaxia: {{type}}',
    statusPlanets: 'planetas: {{count}}',
    unknownCommand: 'comando desconocido: {{name}}. escribe "help".',
    langSet: 'idioma → {{lang}}',
    langUnknown: 'idioma desconocido: {{code}} (usa en|es|ja|ca|zh|ar|uk)'
  },
  stack: {
    builtWith: 'hecho con'
  },
  visitors: {
    label: 'visitas',
    total: 'total',
    today: 'hoy'
  },
  cookies: {
    message: 'esta web usa una cookie estrictamente necesaria para recordar tu idioma. con tu consentimiento también cargamos Google Analytics para entender el tráfico.',
    accept: 'aceptar analítica',
    reject: 'rechazar',
    manage: 'gestionar cookies',
    statusAccepted: 'analítica activa',
    statusRejected: 'analítica desactivada',
    revoke: 'revocar consentimiento'
  },
  nav: {
    about: 'sobre mí',
    devlog: 'devlog',
    projects: 'proyectos',
    backToDevlog: '← volver al devlog',
    backToProjects: '← volver a proyectos',
    viewProject: 'ver proyecto',
    close: 'cerrar'
  },
  about: {
    body: [
      { kind: 'h', text: 'Pasqual Peñalver Collado' },
      { kind: 'p', text: 'Lead Full Stack Developer en Barcelona. ~5 años construyendo aplicaciones web de alto rendimiento, backends distribuidos, sistemas blockchain y flujos de desarrollo potenciados con IA.' },
      { kind: 'p', text: 'Me gusta trabajar cerca del metal — Rust, Go, Elixir — y entregar interfaces que se sientan vivas. Últimamente reparto mi tiempo entre liderar ingeniería de producto y escribir herramientas para developers que dan forma a cómo trabajo.' },
      { kind: 'h', text: 'experiencia' },
      { kind: 'list', items: [
        'Toucan.ink — Lead Full Stack Developer (2022–2026)',
        'Biorem — Full Stack Developer y Sysadmin (2024–2025)',
        'Ingelan — IAM Engineer (2023)',
        'Eurona Istar — Full Stack Developer (2022)',
        'Pukkas — Web Developer (2021–2022)'
      ] },
      { kind: 'h', text: 'frontend' },
      { kind: 'list', items: ['React, Next.js, Astro', 'TypeScript / JavaScript', 'TailwindCSS, Three.js, R3F'] },
      { kind: 'h', text: 'backend' },
      { kind: 'list', items: ['Go, Rust, Elixir / Phoenix', 'Python / FastAPI, Node.js', 'C / C++ / C# / .NET'] },
      { kind: 'h', text: 'datos e infra' },
      { kind: 'list', items: ['PostgreSQL, MongoDB, SQL/PLSQL', 'Docker, AWS, GCP, CI/CD', 'PayloadCMS, Directus, Figma', 'REST · SOAP · WebSocket'] },
      { kind: 'h', text: 'ia' },
      { kind: 'list', items: ['Claude API, Claude Code, Ollama', 'Prompt engineering, agent workflows'] },
      { kind: 'h', text: 'idiomas' },
      { kind: 'list', items: ['Catalán (C2)', 'Castellano (C2)', 'Inglés (B1)'] },
      { kind: 'h', text: 'enlaces' },
      { kind: 'list', items: [
        { label: 'github.com/PaskiDev', href: 'https://github.com/PaskiDev' },
        { label: 'gitlab.com/PaskiDev', href: 'https://gitlab.com/PaskiDev' },
        { label: 'linkedin.com/in/pasqual-penalver', href: 'https://www.linkedin.com/in/pasqual-penalver/' },
        { label: 'paski@paski.dev', href: 'mailto:paski@paski.dev' }
      ] }
    ]
  },
  projects: {
    empty: 'aún no hay proyectos.',
    items: [
      {
        id: 'gitorii',
        title: 'Gitorii',
        description: 'Un cliente Git centrado en el humano escrito en Rust. Comandos simplificados, escáner de secretos pre-commit, snapshots locales, mirroring multi-plataforma y un TUI completo. Actualmente v0.3.1.',
        tags: ['rust', 'cli', 'tui', 'git']
      },
      {
        id: 'gate',
        title: 'Gate',
        description: 'Un DSL para automatizar workflows de control de versiones. Reemplaza Makefiles y YAML de CI/CD con sintaxis legible. Soporta ejecución paralela y notificaciones multi-canal. v0.1.0.',
        tags: ['rust', 'dsl', 'ci/cd']
      },
      {
        id: 'paskidev',
        title: 'paskidev.com',
        description: 'Esta web. Un sistema solar 3D con el que puedes hablar. Sistemas procedurales, una consola de cristal y drawers laterales esmerilados — todo en una página que nunca recarga.',
        tags: ['react', 'three.js', 'r3f', 'vite']
      },
      {
        id: 'cv-generator',
        title: 'CV Generator',
        description: 'Editor de CVs con preview en vivo, gestión multi-CV, paletas neumórficas, layout dinámico narrow/wide/full, drag-and-drop y exportación PDF con Chromium headless. Frontend React + Vite, backend FastAPI + SQLite.',
        tags: ['react', 'fastapi', 'sqlite', 'pdf']
      }
    ]
  },
  devlog: {
    empty: 'aún no hay entradas.',
    entries: [
      {
        id: 'gitorii-0-5',
        title: 'Gitorii 0.5 — overlay de ignore privado, gates declarativos, CLI más limpia',
        excerpt: 'La release más grande desde la 0.1: un overlay .toriignore.local privado por máquina, gates declarativos [secrets]/[size]/[hooks], notificador de updates y una superficie de comandos más afilada.',
        body: [
          { kind: 'p', text: '0.5 es la release más grande desde la primera. La mayor parte va de tratar las reglas de ignore y los gates pre-save como configuración con forma real — no una lista plana de globs — y dar a cada developer un overlay privado para mantener reglas locales fuera del repo público.' },
          { kind: 'h', text: 'overlay privado: .toriignore.local' },
          { kind: 'p', text: 'Un archivo nuevo, .toriignore.local, vive junto a .toriignore pero nunca se commitea. Gitorii lo auto-gitignora y lo mergea encima del público en runtime. Los límites de tamaño locales más estrictos sobrescriben a los públicos, así puedes mantener una política personal más dura sin imponérsela al resto del equipo.' },
          { kind: 'p', text: 'El caso de uso es concreto: quiero que mi máquina rechace guardar cualquier cosa que cumpla un regex propio, o bloquear archivos de más de 100 KB en una carpeta concreta, sin contaminar el .toriignore compartido que se traga todo el mundo.' },
          { kind: 'h', text: 'torii ignore add | secret | list' },
          { kind: 'p', text: 'Editar ignore files a mano está bien hasta que lo haces diez veces al día. El nuevo grupo de comandos "torii ignore" gestiona reglas desde la CLI: add para globs normales, secret para patrones sensibles, list para mostrar el conjunto mergeado. El subcomando secret va por defecto al archivo .local, así que tienes que pedir explícitamente con --public para hacer pública una pattern que sirve de cebo a recon — y lanza un warning antes de escribir.' },
          { kind: 'h', text: 'gates declarativos' },
          { kind: 'p', text: 'El archivo .toriignore crece ahora con tres secciones estructuradas: [secrets] para reglas de regex de secretos custom, [size] para límites de tamaño por path, y [hooks] para comandos shell que corren como gates pre-save o pre-sync. Todo el pipeline pre-save es declarativo ya — sin hooks de shell escondidos, sin archivo de config aparte. El mismo scanner que pilla API keys y JWTs se puede extender por repo sin forkear gitorii.' },
          { kind: 'h', text: 'notificador de updates' },
          { kind: 'p', text: 'Tanto la CLI como el TUI consultan crates.io para versiones nuevas y muestran un banner. El TUI lo pone en la cabecera, la CLI lo imprime en la siguiente ejecución. Lo suficientemente discreto para ignorarlo, lo suficientemente visible para que de verdad te enteres del upgrade.' },
          { kind: 'h', text: 'superficie de comandos más afilada' },
          { kind: 'p', text: 'He promocionado blame, scan y cherry-pick a comandos top-level — se usan demasiado a menudo para vivir dos niveles abajo. ls, unstage y repo bajan a subcomandos de grupos más generales. Mirror primary y replica se consolidan bajo una única superficie mirror para no tener que recordar en qué subcomando vive cada verbo.' },
          { kind: 'h', text: 'fixes' },
          { kind: 'p', text: 'Un montón de casos límite que llevaban tiempo molestándome: manejo de ramas en pull, remote link, unstage, rebase --root, amend después de un history rewrite, branch --orphan, y más combinaciones de flags de save. La mayoría eran bugs pequeños que toleraba; 0.5 también es una release de limpieza.' },
          { kind: 'h', text: 'hacia dónde va' },
          { kind: 'p', text: '0.6 va a empujar el lado de editor: una integración tipo LSP para que el escáner de secretos y el motor de gates aparezcan directamente en tu editor, antes del save. El formato declarativo de .toriignore es la base para eso.' }
        ]
      },
      {
        id: 'cv-generator',
        title: 'CV Generator — preview en vivo, neumórfico, multi-CV',
        excerpt: 'Un editor de CVs en React + FastAPI con drag-and-drop, paletas neumórficas, layout dinámico narrow/wide/full, plantillas multi-CV y exportación PDF con Chromium headless.',
        body: [
          { kind: 'p', text: 'Necesitaba un CV que pudiera iterar como itero código: preview en vivo, versionado, layout como datos. Los generadores existentes te encierran en una plantilla, esconden la estructura tras drop-zones, o no te dejan mantener varios CVs en paralelo. Así que escribí el mío.' },
          { kind: 'h', text: 'stack' },
          { kind: 'p', text: 'React + Vite para el editor (dnd-kit para el drag-and-drop). FastAPI + SQLAlchemy + SQLite en el backend. Pyppeteer manejando Chromium headless para el PDF. El frontend habla con el backend a través de un proxy /api en vite.config.' },
          { kind: 'h', text: 'multi-cv' },
          { kind: 'p', text: 'Cada CV es una fila en SQLite con sus secciones (personal, contacto, idiomas, aptitudes, experiencias con bullets, formación, certificados, proyectos) en tablas separadas con FK, y tres columnas JSON: layout, palette, typography. El selector arriba permite crear, duplicar, guardar y eliminar; el auto-save salta dos segundos después del último cambio.' },
          { kind: 'h', text: 'layout dinámico' },
          { kind: 'p', text: 'Cada sección declara su ancho — narrow (230px), wide (1fr) o full — y el renderer empareja secciones adyacentes automáticamente: narrow + wide forma un grid de 2 columnas; dos wides van en filas separadas; full ocupa toda la anchura. Flags por sección ("alone", "align", "shadow") dan escapes sin romper el auto-pairing.' },
          { kind: 'h', text: 'paleta neumórfica' },
          { kind: 'p', text: 'El editor de paleta expone seis colores (fondo, tres niveles de texto, acento, fechas) y deriva las sombras inset/outset desde la luminosidad del fondo. Resultado: un look suave y ligeramente táctil que aún imprime limpio en PDF.' },
          { kind: 'h', text: 'export pdf' },
          { kind: 'p', text: 'El frontend tiene una ruta /print que lee el CV actual desde window.__CV_PRINT__. El backend abre esa ruta en Chromium headless, espera al paint y devuelve un PDF A4 binario. Mismo DOM que ve el usuario, sin motor de plantillas aparte.' },
          { kind: 'h', text: 'undo/redo + json io' },
          { kind: 'p', text: 'Ctrl+Z / Ctrl+Shift+Z recorren un historial en memoria de 50 pasos que se resetea al cambiar de CV. El import/export JSON es un dump limpio (sin ids de DB), así puedes editar un CV en cualquier editor de texto y cargarlo de vuelta.' },
          { kind: 'h', text: 'hacia dónde va' },
          { kind: 'p', text: 'Siguiente: marketplace de plantillas real, formato de fechas localizado, bullets asistidos por Claude API, y export a LaTeX para los que insisten en ello.' }
        ]
      },
      {
        id: 'building-paskidev',
        title: 'Construyendo paskidev.com',
        excerpt: 'Una landing que finge ser un universo. Sin routing, sin scroll, sin páginas — solo un canvas con el que puedes hablar.',
        body: [
          { kind: 'p', text: 'Nunca quise un portfolio normal. La idea de "haz click aquí para leer sobre mí, click allá para ver mis proyectos" me parece un museo en miniatura que nadie pidió. Así que hice lo opuesto — una página, un universo, sin navegación.' },
          { kind: 'p', text: 'Aterrizas sobre un sistema solar generado proceduralmente. Estrella única, binario, terciario — a veces una estrella de neutrones lanzando jets de partículas, a veces una nebulosa flotando al fondo. Cada recarga es un cielo distinto. Ese es justo el punto. La web es el proyecto.' },
          { kind: 'h', text: 'la consola' },
          { kind: 'p', text: 'Bajo el universo hay una consola con efecto cristal. Pulsas una tecla, escribes "system tertiary", "comet", "regenerate" — y el mundo se reconfigura. Se siente como hablarle a un cosmos pequeño. Construirla fue el momento en que la web dejó de ser "una web" y pasó a ser algo que de verdad quería usar.' },
          { kind: 'h', text: 'los drawers' },
          { kind: 'p', text: 'Sobre mí, proyectos, devlog — entran deslizándose desde la derecha como cajones de cristal esmerilado, sin abandonar la página. Sin router, sin transiciones de rutas, sin estados de carga. El universo sigue girando detrás de todo lo que lees.' },
          { kind: 'h', text: 'por qué' },
          { kind: 'p', text: 'Porque la mayoría de las webs personales son plantillas con un nombre cambiado. Esta es un lugar. Si has llegado aquí quiero que recuerdes el cielo y la cosa de escribir comandos — no una hero section con foto de parallax.' }
        ]
      },
      {
        id: 'gitorii',
        title: 'Gitorii — un cliente Git centrado en el humano',
        excerpt: 'Un cliente Git escrito en Rust con verbos simplificados, escáner de secretos integrado, snapshots y mirroring multi-plataforma.',
        body: [
          { kind: 'p', text: 'Git es brillante y brutal. El modelo de datos es elegante, pero la porcelana es un museo de fósiles: treinta años de comandos acumulados, la mitad nombrados según la capa equivocada del sistema. Gitorii es mi intento de poner un front-end sensato delante de todo eso, escrito en Rust, centrado en los verbos que de verdad usas.' },
          { kind: 'h', text: 'comandos simplificados' },
          { kind: 'p', text: 'La mayoría de workflows se reducen a un puñado de intenciones — save, sync, scan, snapshot. Gitorii los expone como comandos de primera clase ("torii save -am", "torii sync --push") y empuja el resto a subcomandos que solo aparecen cuando los necesitas. La CLI gira en torno a lo que hace la gente, no a cómo se llama la fontanería interna.' },
          { kind: 'h', text: 'escáner de secretos pre-commit' },
          { kind: 'p', text: 'Un escáner de archivos staged corre antes de cada save. Pilla las fugas obvias — claves de API, JWTs, bloques de claves privadas — usando un set de patrones rápido y con muy pocos falsos positivos. También se ejecuta a demanda con "torii scan", que uso como smoke test en CI.' },
          { kind: 'h', text: 'snapshots' },
          { kind: 'p', text: 'Los snapshots locales son guardados en progreso que nunca tocan el índice ni el remoto. Útiles cuando quieres marcar un estado a mitad de un rebase o antes de una operación destructiva. Restaurar es un único comando y no contamina el historial de commits.' },
          { kind: 'h', text: 'mirroring multi-plataforma' },
          { kind: 'p', text: 'Un único "torii mirror" empuja a GitHub, GitLab, Codeberg y cualquier remoto privado a la vez. Yo publico open source en varias plataformas por defecto, y esto me ahorró escribir el mismo script de shell en cada repo.' },
          { kind: 'h', text: 'tui' },
          { kind: 'p', text: 'También hay un TUI completo basado en ratatui ("torii tui") para triage interactivo — staging, recorrido del log, inspección de diffs, ops de ramas — cuando teclear cada flag deja de tener sentido.' },
          { kind: 'h', text: 'hacia dónde va' },
          { kind: 'p', text: 'Actualmente v0.3.1. Los próximos hitos son herramientas más ricas para reescribir historia, una integración tipo LSP para editores, y mejores hooks alrededor del escáner de secretos para que los equipos puedan extender el ruleset sin forkear.' }
        ]
      },
      {
        id: 'gate',
        title: 'Gate — un DSL para automatizar workflows de VCS',
        excerpt: 'Reemplazando Makefiles y YAML de CI/CD por un lenguaje pequeño y legible construido alrededor de tareas, dependencias y ejecución paralela.',
        body: [
          { kind: 'p', text: 'Cada proyecto que toco acaba criando un Makefile, un justfile, un par de scripts de shell y un YAML de CI que todos hacen aproximadamente lo mismo en dialectos distintos. Gate es un DSL pequeño cuya única misión es describir esos workflows una vez, en local y en CI, con la misma sintaxis.' },
          { kind: 'h', text: 'grafo de tareas, no un script' },
          { kind: 'p', text: 'Un archivo Gate declara tareas con inputs, outputs y dependencias explícitas. El runtime construye un DAG y lo ejecuta — así las tareas independientes corren en paralelo automáticamente, y un fallo no se lleva por delante trabajo que habría tenido éxito. Sin la magia frágil de timestamps tipo Make; el grafo de dependencias es data.' },
          { kind: 'h', text: 'paralelo por defecto' },
          { kind: 'p', text: 'Las tareas sin dependencias compartidas se ejecutan concurrentemente. El scheduler respeta un cap de concurrencia configurable y stream-ea la salida por tarea, prefijada y coloreada, así una build paralela sigue leyéndose de arriba a abajo en tu terminal.' },
          { kind: 'h', text: 'notificaciones multi-canal' },
          { kind: 'p', text: 'Los hooks "on success" y "on failure" pueden disparar a Slack, Discord, email o un webhook custom. Lo uso para mantener pipelines de release largos visibles en el canal correcto sin escribir otro notify.sh más.' },
          { kind: 'h', text: 'por qué un DSL y no yaml' },
          { kind: 'p', text: 'YAML miente — parece estructurado hasta que necesitas condicionales, bucles o expresiones. Entonces acabas con templating dentro de strings. Un DSL con expresiones reales, tipos y un parser que da errores decentes es, en mi experiencia, menos código en total y dramáticamente más fácil de debuggear.' },
          { kind: 'h', text: 'estado' },
          { kind: 'p', text: 'v0.1.0 en crates.io como "gate-lang". El scheduler core es estable; la standard library de tareas e integraciones de CI sigue creciendo. Encaja naturalmente con Gitorii pero funciona en cualquier repo.' }
        ]
      }
    ]
  }
}
