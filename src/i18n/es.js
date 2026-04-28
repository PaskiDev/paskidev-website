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
      '  regenerate | new   nuevo sistema aleatorio',
      '  system <type>      single | binary | tertiary | random',
      '  comet              lanza un cometa ahora',
      '  lang <code>        en | es | ja | ca | zh | ar | uk',
      '  status             información del sistema actual'
    ],
    apiUnavailable: 'api no disponible',
    regenerated: 'sistema regenerado',
    systemSet: 'tipo de sistema → {{type}}',
    systemUnknown: 'tipo desconocido: {{type}} (usa single|binary|tertiary|random)',
    cometIncoming: 'cometa entrante',
    statusSystem: 'sistema: {{type}}',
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
    message: 'usamos una pequeña cookie para recordar tu idioma. nada más, sin tracking.',
    accept: 'ok'
  },
  nav: {
    about: 'sobre mí',
    devlog: 'devlog',
    projects: 'proyectos',
    backToDevlog: '← volver al devlog',
    backToProjects: '← volver a proyectos',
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
      }
    ]
  },
  devlog: {
    empty: 'aún no hay entradas.',
    entries: [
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
