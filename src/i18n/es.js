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
        description: 'Un cliente Git centrado en el humano escrito en Rust. Comandos simplificados, escáner de secretos pre-commit, snapshots locales, mirroring multi-plataforma, un TUI completo y superficie CI de primera clase (pipeline / job / package / release). Actualmente v0.9.1, MIT OR Apache-2.0.',
        tags: ['rust', 'cli', 'tui', 'git', 'ci']
      },
      {
        id: 'gate',
        title: 'Gate',
        description: 'Un DSL para automatizar workflows de control de versiones. Reemplaza Makefiles y YAML de CI/CD con sintaxis legible. Soporta ejecución paralela y notificaciones multi-canal. v0.1.0.',
        tags: ['rust', 'dsl', 'ci/cd']
      },
      {
        id: 'svitrio',
        title: 'Svitrio',
        description: 'Una consola de operador self-hostable para SaaS multi-tenant, construida en Syrakon. Un único admin para gestionar el contenido, miembros, billing y plugins de cada producto que operas. Schema-as-code vía Gate. BSL 1.1 hoy, Apache 2.0 dentro de ocho años. Pre-release, v1 prevista para julio de 2026.',
        tags: ['go', 'sveltekit', 'multi-tenant', 'schema-as-code']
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
      },
      {
        id: 'gate-go',
        title: 'gate-go',
        description: 'Toolkit Go del dialecto schema de Gate. Parsea ficheros .gate y emite structs Go + helpers de scan + CRUD scoped con anotaciones (@go_name, @scoped, @go_type, @only). En producción en svitrio/billing desde mayo de 2026 (−62% LOC mantenidas a mano sobre cinco tablas). v0.8.0.',
        tags: ['go', 'dsl', 'codegen', 'schema']
      },
      {
        id: 'tributo',
        title: 'Tributo',
        description: 'Calculadora TUI fiscal para España: ingresos limpios, IRPF, Seguridad Social (asalariado y autónomo), Impuesto de Sociedades y eventos puntuales. Construida con ratatui + Gruvbox, navegación por teclado y ratón. No es asesoramiento fiscal. v0.1.0 en crates.io.',
        tags: ['rust', 'tui', 'taxes', 'spain', 'fiscal']
      },
      {
        id: 'trazo',
        title: 'Trazo',
        description: 'Widgets de charts mejorados para ratatui: barras apiladas y agrupadas, candlesticks, heatmaps, áreas y ejes con auto-tick + formato de fechas. Drop-in para cualquier app ratatui. v0.0.x publicada en crates.io para reservar el nombre; sin widgets utilizables todavía.',
        tags: ['rust', 'ratatui', 'tui', 'charts', 'visualization']
      }
    ]
  },
  devlog: {
    empty: 'aún no hay entradas.',
    entries: [
      {
        id: 'gitorii-mit-apache',
        title: 'Gitorii ahora es MIT OR Apache-2.0',
        excerpt: 'El binario torii y todo el core CLI/TUI pasan a la licencia dual MIT/Apache estándar del ecosistema Rust. Los features comerciales (CI/CD unificado vía transpilador, snapshots hosted) viven en gitorii-cloud y se mantienen propietarios. Open core, sin gimnasia.',
        body: [
          { kind: 'p', text: 'Hoy he relicenciado gitorii. El binario torii y todo el core CLI/TUI dejan de estar bajo TSAL-1.0 y pasan a MIT OR Apache-2.0, el dual estándar del ecosistema Rust. Los features comerciales — CI/CD unificado vía transpilador para empresas, snapshots hosted, otros verticales enterprise — viven en gitorii-cloud y siguen propietarios. Es open core, sin las cláusulas de "uso personal solamente" o "evaluación 90 días" que tenía la licencia anterior.' },
          { kind: 'h', text: 'por qué ahora' },
          { kind: 'p', text: 'La TSAL me protegía la palanca comercial del binario, pero el coste de esa protección era yellow flag en crates.io, exclusión de listados como awesome-rust o awesome-tui, y bloqueo automático de cualquier contribución de devs cuyos CLAs corporativos rechazan licencias non-OSS. Con 817 descargas en crates.io en el último mes y medio, ese coste empezaba a doler. El binario es el funnel, no el cheque.' },
          { kind: 'h', text: 'qué cambia para los usuarios' },
          { kind: 'p', text: 'Probablemente nada visible. Si ya estabas usando torii bajo TSAL, vivías en "Personal Use", que era lo que la licencia siempre permitía. La diferencia ahora es que puedes meterlo en producción dentro de tu organización sin negociar nada, contribuir desde tu cuenta corporativa, y aparecer en listados que filtraban por OSS.' },
          { kind: 'h', text: 'qué NO cambia' },
          { kind: 'p', text: 'Gitorii-cloud sigue siendo el modelo monetizable de la línea. CI/CD unificado, snapshots centralizados, fleet management de runners, integraciones enterprise — todo eso vive en una capa propietaria que orquesta sobre Svitrio. El binario es deliberadamente open para que adoptarlo no tenga fricciones; cuando una organización pasa de "lo uso yo" a "lo usamos como infra centralizada", cloud aparece como el siguiente paso natural.' },
          { kind: 'h', text: 'trademarks' },
          { kind: 'p', text: 'Los nombres Torii y Gitorii siguen siendo míos como marcas. Hay nota explícita en el README: el código se redistribuye, los forks pueden vivir, pero no se llaman Torii. Para evitar el clásico "fork rebranded comercial" que canibaliza nombre antes de que la marca tenga peso.' },
          { kind: 'h', text: 'cómo se contribuye' },
          { kind: 'p', text: 'Pull requests bajo Developer Certificate of Origin 1.1. Firmar con git commit -s o sign-off manual al final del mensaje del commit. Sin CLA, sin fricción extra. Esto preserva la garantía legal sin convertir cada PR en una negociación.' },
          { kind: 'h', text: 'nota técnica del día (v0.9.1)' },
          { kind: 'p', text: 'El mismo día he podido quitar el rust-toolchain.toml que pinaba el build a rustc 1.94.0. Llevaba allí desde marzo para evitar el ICE de rustc 1.95 en la cadena crypto que tiraba russh. El upstream se ha calmado: russh 0.61.1 + ed25519 / signature / pkcs8 / spki / password-hash / ml-kem fuera de RC + ssh-key fuera del fork interno. El build pasa limpio con stable rustc, sin nasm extra ni toolchain antigua. Quien venga nuevo ahora hace cargo install gitorii --locked y se acabó.' },
          { kind: 'h', text: 'hacia dónde va' },
          { kind: 'p', text: 'Próximos meses: docs estructuradas (las del README son buenas pero la deuda de docs/ está acumulada), más tests, decidir el contrato de estabilidad de la CLI. v1.0 está en horizonte realista entre septiembre y octubre de 2026 — el codebase ya está más maduro de lo que la versión 0.x sugiere; lo que queda son piezas de hardening y documentación, no features grandes.' }
        ]
      },
      {
        id: 'svitrio-gate-go-billing',
        title: 'Svitrio + gate-go — el primer schema en producción',
        excerpt: 'El emitter Go de gate-go va a producción en svitrio/billing. Cinco tipos core (customer, plan, subscription, invoice, event) generan struct + scan + CRUD desde billing.gate. LOC mantenidas a mano: 1248 → 469, −62%. Primera validación cruzada del bet schema-as-source-of-truth.',
        body: [
          { kind: 'p', text: 'Ayer cerré un milestone que llevaba meses gestándose: el módulo de billing de Svitrio dejó de mantener a mano los structs y el store core de las cinco tablas centrales. Todo eso ahora se genera desde billing.gate al hacer go generate, vía el Go emitter de gate-go.' },
          { kind: 'h', text: 'qué se genera' },
          { kind: 'p', text: 'Los cinco tipos centrales — customer, plan, subscription, invoice, event — tienen ahora sus structs, helpers de scan y CRUD scoped (todo lo que filtra por project_id automáticamente) emitidos en billing_generated.go. Las definiciones reales viven en pkg/module/billing/billing.gate, con @go_name para los nombres del struct, @scoped(project_id) para el aislamiento por tenant y @go_type para los enums tipados (SubscriptionStatus, InvoiceStatus, etc.).' },
          { kind: 'h', text: 'el efecto en líneas' },
          { kind: 'p', text: 'LOC mantenidas a mano en esas cinco tablas: 1248 → 469, un −62%. Las 947 líneas generadas pasan a ser propiedad del schema, regeneradas en cada cambio. No es "menos código" sin más — es código que cambia con un edit a un fichero declarativo en vez de con un round-trip a cinco archivos Go acoplados.' },
          { kind: 'h', text: 'por qué importa' },
          { kind: 'p', text: 'Llevaba meses defendiendo el bet schema-as-source-of-truth sin pruebas duras de producción. Este commit es la primera. Cruza dos repos: gate-go (el emitter) y svitrio (el consumidor real). Cualquier divergencia entre el schema declarado y los handlers que escriben rows queda quemada en go build; cualquier campo que añadas al .gate aparece en el struct sin que toque nada más.' },
          { kind: 'h', text: 'los releases de gate-go que esto forzó' },
          { kind: 'p', text: 'El emitter no estaba listo para esto en mayo. Salieron cinco versiones en respuesta directa a lo que billing necesitaba: v0.3 con @go_name, StoreType, NotFoundError idiomático; v0.4 con JSONType y los flags --only / --output (la mezcla generated + hand-written en el mismo paquete); v0.5 con @go_type para enums + slices tipados; v0.6 con CreateValidation y CreateDefaults (required fields y defaults como EUR / month / active); v0.6.2 con un fix puntual al codegen de UpdateX para datetimes. El bug del UpdateEvent datetime (corregido en v0.7) lo regeneré después.' },
          { kind: 'h', text: 'la cara dura: ai_provider' },
          { kind: 'p', text: 'Hoy intenté el mismo patrón sobre la tabla ai_provider del módulo AI. Esta tiene una invariante que el generador no puede expresar: "un solo provider por defecto por proyecto". Crear o actualizar requiere COUNT + clearDefault cross-row antes de escribir. El emitter v0.8 con --store-ops permitió generar solo read y delete (--store-ops=get,list,delete), dejando Create / Update a mano contra el struct generado. LOC: 308 → 245, −21%. Ese gradiente menos espectacular es el esperado: la lógica de invariantes pesa, y se ve en el ahorro.' },
          { kind: 'h', text: 'hacia dónde va' },
          { kind: 'p', text: 'Quedan cuatro módulos por migrar: system_auth, opsettings, usage y webhooks. Content tiene la lógica más compleja por la migración de JSONMap entre versiones del schema. Translations es trivial. La estrategia es ir comiendo módulo a módulo y dejar que la presión de uso real informe la siguiente release de gate-go. El emitter existe hoy porque billing lo necesitaba, no porque alguien dibujó un roadmap.' }
        ]
      },
      {
        id: 'gitorii-pipelines',
        title: 'Gitorii 0.7 — pipelines, jobs, packages y releases desde la CLI',
        excerpt: 'La línea 0.7 cierra la brecha de CI: torii pipeline / job / package / release, todo multi-plataforma vía --remote. Ayer la pipeline de release corrió end-to-end sin que nadie la tocase.',
        body: [
          { kind: 'p', text: 'La línea 0.7 ha tenido un único objetivo: que Gitorii se baste a sí mismo para todo lo que haces con un remote, no solo para el plumbing de git. Hasta la 0.6 aún tenías que abrir una pestaña del navegador para reintentar una pipeline fallida, mirar logs de un job o limpiar el package registry después de una release torcida. 0.7.11 cierra esa brecha.' },
          { kind: 'h', text: 'torii pipeline' },
          { kind: 'p', text: 'La 0.7.7 introdujo torii pipeline — list, cancel, retry, delete — sobre las APIs de GitLab y GitHub. Es el verbo que uso a diario: un tag de release dispara la pipeline, la pipeline aparece en torii pipeline list con su estado y si algo necesita un empujón puedo reintentar o cancelar sin salir del terminal.' },
          { kind: 'h', text: 'torii job' },
          { kind: 'p', text: 'La 0.7.10 bajó un nivel con torii job — list, log, retry, cancel, artifacts, erase. log envía el output de un job directamente al terminal, artifacts descarga lo que el job produjo, retry rearranca un job individual (no la pipeline entera). El patrón "ir más a fondo" es el mismo en todas partes: pipeline te da la vista general, job te da la celda.' },
          { kind: 'h', text: 'torii package y torii release' },
          { kind: 'p', text: 'La misma release añadió torii package (list, files, delete — solo GitLab de momento) y torii release (list, show, edit, delete) en ambos backends. Editar las release notes desde la CLI es una cosa pequeña que termina importando: cortas una release, te das cuenta de que el body necesita un retoque, y lo arreglas con un comando en vez de hacer click por una web.' },
          { kind: 'h', text: '--remote NAME' },
          { kind: 'p', text: 'La 0.7.11 añadió el flag --remote NAME a cada comando de CI, de modo que los repos que pushean tanto a GitLab como a GitHub tienen un destino determinista. Sin él, la CLI usa tu remote de push por defecto; con él, puedes decir "lista las pipelines del mirror de github y luego cancela esa de gitlab". El hub TUI para la misma idea es lo que viene en 0.7.12.' },
          { kind: 'h', text: 'ayer' },
          { kind: 'p', text: 'Ayer fue un día largo. La pipeline de release de 0.7.10 llevaba horas fallando en el runner self-hosted — combinación Arch + rustc 1.94 + glibc que se comportaba distinto al runner de gitlab.com, y me pasé casi trece horas detrás antes de darme cuenta de que la solución era dejar de self-hostear esa pieza y dejar que la corriese gitlab.com. Una vez arreglado, las pipelines de 0.7.10, 0.7.11 y la 0.7.12 en vuelo corrieron limpias durante la noche — release, tag, publicación en crates.io, mirror de github, subida de package, todo sin que yo tocase nada. Primera vez end-to-end.' },
          { kind: 'h', text: 'aviso de instalación' },
          { kind: 'p', text: 'Una nota para quien instale: el transporte SSH aún arrastra unas cuantas crates de cripto -rc (la cadena russh + rsa/sec1/elliptic-curve), así que cargo install --locked gitorii es la forma recomendada. Sin --locked, una resolución nueva puede coger parches rc más recientes que aún no han sido validados. La línea 0.8.0 va a reescribir el transporte SSH precisamente para deshacerse de todo ese árbol.' },
          { kind: 'h', text: 'hacia dónde va' },
          { kind: 'p', text: '0.7.12 está cerrando la parte TUI de la superficie de CI: un Platform hub con una pestaña por remote, más --remote all en la CLI para comandos fan-out. 0.7.13 añadirá el mecanismo genérico de plugin discovery (binarios torii-<verbo> en PATH, el mismo patrón que git-lfs) para que la superficie pueda crecer sin engordar el binario core. 0.8.0 es el hito estratégico: plataformas como ciudadanas de primera clase y la reescritura del transporte SSH.' }
        ]
      },
      {
        id: 'svitrio',
        title: 'Svitrio — la consola de operador',
        excerpt: 'Primera nota sobre Svitrio: un admin self-hostable que apuntas a cada SaaS que envías — contenido, miembros, billing, plugins. Construido en Syrakon. Schema-as-code vía Gate. Esta semana ha aterrizado el operator scope: usuarios cross-tenant, sesiones, log de magic-links, branding por tenant.',
        body: [
          { kind: 'p', text: 'Esta es la primera vez que escribo públicamente sobre Svitrio, así que primero un esbozo de un párrafo, y después lo que realmente ha salido esta semana.' },
          { kind: 'h', text: 'qué es svitrio' },
          { kind: 'p', text: 'Svitrio es una consola de operador self-hostable para SaaS multi-tenant. La forma más corta de decirlo: cada producto pequeño que envío termina haciendo crecer el mismo conjunto de herramientas laterales — una superficie de contenido, una forma de invitar a gente, una forma de cobrarles, una forma de activar y desactivar módulos opcionales por tenant. Svitrio es ese kit lateral, escrito una sola vez. Es lo que construyo en Syrakon (el estudio); paskidev es donde escribo sobre ello.' },
          { kind: 'p', text: 'Por debajo, dos cosas lo hacen específico en lugar de un-CMS-más. Primero, el esquema vive como código: los content types se declaran en un fichero .gate dentro de tu repo, parseado por gate-go al arrancar. Diffs y migraciones son artefactos git normales, no un schema-builder UI que se descoordina entre entornos. Segundo, los módulos son paquetes Go reales — Content y Auth son core, Billing es el primer opt-in, Analytics es el siguiente. Un módulo deshabilitado devuelve 404; es indistinguible de uno que no existe.' },
          { kind: 'p', text: 'Licencia BSL 1.1 hoy, Apache 2.0 automáticamente dentro de ocho años. v1 prevista para julio de 2026.' },
          { kind: 'h', text: 'el operator scope' },
          { kind: 'p', text: 'Esta semana ha aterrizado el segundo scope del admin. Hasta ahora Svitrio tenía un scope por proyecto (el trabajo editorial de un tenant) y una sección de operator embrionaria. A partir de esta semana, /operator/ es una superficie real: un dashboard cross-tenant para la persona que opera la plataforma, no la que edita.' },
          { kind: 'h', text: 'qué ha salido' },
          { kind: 'p', text: 'Usuarios y sesiones: cada cuenta que ha entrado alguna vez en cualquier tenant, con un detalle por usuario, user-agents parseados, indicador de presencia y acción para revocar otras sesiones. Filtros KPI y búsqueda por email por encima. Log de magic-links con el mismo tratamiento KPI. Settings globales editables en un layout denso por filas, porque no tiene sentido apilar tarjetas para lo que en realidad son pares clave-valor. Feed de actividad cross-tenant, catálogo de módulos (qué tenants tienen qué plugins encendidos), system health y log de entregas de webhook.' },
          { kind: 'p', text: 'El branding también se ha movido al operator scope, junto con el Plugin Manager: logo, nombre, color de acento y favicon por tenant, una página de login tematizada y un badge pequeño "Powered by Svitrio" que el tenant puede desactivar en el plan de pago. La razón de poner el branding al lado del Plugin Manager es que ambas son decisiones de operador, no de editor — la persona que opera la plataforma decide cómo se ve cada tenant y qué módulos puede encender.' },
          { kind: 'h', text: 'fixes que importan' },
          { kind: 'p', text: 'Dos cosas pequeñas dignas de mención: SQLITE_BUSY bajo escritores concurrentes quedó domado (la DB por defecto es SQLite; con carga de operator scope empiezas a notarlo), y el layout del sidebar finalmente dejó de pelearse con el selector de proyecto (ahora vive como flex sibling, no como sticky dentro de un contenedor scroll).' },
          { kind: 'h', text: 'hacia dónde va' },
          { kind: 'p', text: 'Lo siguiente: el módulo Insights ha salido como segundo plugin first-party junto a Billing — analítica por tenant que aparece en el mismo flujo del Plugin Manager. Después, el tracking de API requests que ha empezado esta semana se convierte en su propia métrica de chart, y las stats del operator ganan una tabla con desglose por plataforma. La v1 de julio sigue siendo cerrar la superficie de operator, no añadir más módulos — los módulos pueden aterrizar en cualquier momento una vez la columna esté sólida.' }
        ]
      },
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
