export const ca = {
  console: {
    openButton: 'obrir consola (º / `)',
    title: 'consola',
    toggleHint: 'º / ` alternar  ·  esc tancar',
    placeholder: 'escriu una comanda…',
    welcome: 'consola paskidev — escriu "help" per veure les comandes',
    help: [
      'comandes:',
      '  help               mostra aquesta llista',
      '  clear              neteja el log',
      '  regenerate | new   nou cosmos aleatori',
      '  cosmos <type>      system | galaxy | random',
      '  system <type>      single | binary | tertiary | random',
      '  galaxy <type>      spiral | barred | elliptical | lenticular | irregular | random',
      '  comet              llança un cometa ara (només a system)',
      '  lang <code>        en | es | ja | ca | zh | ar | uk',
      '  status             informació del cosmos actual'
    ],
    apiUnavailable: 'api no disponible',
    regenerated: 'cosmos regenerat',
    systemSet: 'tipus de sistema → {{type}}',
    systemUnknown: 'tipus desconegut: {{type}} (utilitza single|binary|tertiary|random)',
    cosmosSet: 'cosmos → {{type}}',
    cosmosUnknown: 'cosmos desconegut: {{type}} (utilitza system|galaxy|random)',
    galaxySet: 'tipus de galàxia → {{type}}',
    galaxyUnknown: 'tipus desconegut: {{type}} (utilitza spiral|barred|elliptical|lenticular|irregular|random)',
    cometIncoming: 'cometa entrant',
    statusCosmos: 'cosmos: {{type}}',
    statusSystem: 'sistema: {{type}}',
    statusGalaxy: 'galàxia: {{type}}',
    statusPlanets: 'planetes: {{count}}',
    unknownCommand: 'comanda desconeguda: {{name}}. escriu "help".',
    langSet: 'idioma → {{lang}}',
    langUnknown: 'idioma desconegut: {{code}} (utilitza en|es|ja|ca|zh|ar|uk)'
  },
  stack: {
    builtWith: 'fet amb'
  },
  visitors: {
    label: 'visites',
    total: 'total',
    today: 'avui'
  },
  cookies: {
    message: 'aquesta web fa servir una cookie estrictament necessària per recordar el teu idioma. amb el teu consentiment també carreguem Google Analytics per entendre el trànsit.',
    accept: 'acceptar analítica',
    reject: 'rebutjar',
    manage: 'gestionar cookies',
    statusAccepted: 'analítica activa',
    statusRejected: 'analítica desactivada',
    revoke: 'revocar consentiment'
  },
  nav: {
    about: 'sobre mi',
    devlog: 'devlog',
    projects: 'projectes',
    backToDevlog: '← tornar al devlog',
    backToProjects: '← tornar a projectes',
    viewProject: 'veure projecte',
    close: 'tancar'
  },
  about: {
    body: [
      { kind: 'h', text: 'Pasqual Peñalver Collado' },
      { kind: 'p', text: 'Lead Full Stack Developer a Barcelona. ~5 anys construint aplicacions web d\'alt rendiment, backends distribuïts, sistemes blockchain i fluxos de desenvolupament potenciats amb IA.' },
      { kind: 'p', text: 'M\'agrada treballar prop del metall — Rust, Go, Elixir — i lliurar interfícies que se sentin vives. Últimament reparteixo el meu temps entre liderar enginyeria de producte i escriure eines per a desenvolupadors que donen forma a com treballo.' },
      { kind: 'h', text: 'experiència' },
      { kind: 'list', items: [
        'Toucan.ink — Lead Full Stack Developer (2022–2026)',
        'Biorem — Full Stack Developer i Sysadmin (2024–2025)',
        'Ingelan — IAM Engineer (2023)',
        'Eurona Istar — Full Stack Developer (2022)',
        'Pukkas — Web Developer (2021–2022)'
      ] },
      { kind: 'h', text: 'frontend' },
      { kind: 'list', items: ['React, Next.js, Astro', 'TypeScript / JavaScript', 'TailwindCSS, Three.js, R3F'] },
      { kind: 'h', text: 'backend' },
      { kind: 'list', items: ['Go, Rust, Elixir / Phoenix', 'Python / FastAPI, Node.js', 'C / C++ / C# / .NET'] },
      { kind: 'h', text: 'dades i infra' },
      { kind: 'list', items: ['PostgreSQL, MongoDB, SQL/PLSQL', 'Docker, AWS, GCP, CI/CD', 'PayloadCMS, Directus, Figma', 'REST · SOAP · WebSocket'] },
      { kind: 'h', text: 'ia' },
      { kind: 'list', items: ['Claude API, Claude Code, Ollama', 'Prompt engineering, agent workflows'] },
      { kind: 'h', text: 'idiomes' },
      { kind: 'list', items: ['Català (C2)', 'Castellà (C2)', 'Anglès (B1)'] },
      { kind: 'h', text: 'enllaços' },
      { kind: 'list', items: [
        { label: 'github.com/PaskiDev', href: 'https://github.com/PaskiDev' },
        { label: 'gitlab.com/PaskiDev', href: 'https://gitlab.com/PaskiDev' },
        { label: 'linkedin.com/in/pasqual-penalver', href: 'https://www.linkedin.com/in/pasqual-penalver/' },
        { label: 'paski@paski.dev', href: 'mailto:paski@paski.dev' }
      ] }
    ]
  },
  projects: {
    empty: 'encara no hi ha projectes.',
    items: [
      {
        id: 'gitorii',
        title: 'Gitorii',
        description: 'Un client Git centrat en l\'humà escrit en Rust. Comandes simplificades, escàner de secrets pre-commit, snapshots locals, mirroring multi-plataforma i un TUI complet. Actualment v0.3.1.',
        tags: ['rust', 'cli', 'tui', 'git']
      },
      {
        id: 'gate',
        title: 'Gate',
        description: 'Un DSL per automatitzar fluxos de control de versions. Reemplaça Makefiles i YAML de CI/CD amb sintaxi llegible. Suporta execució paral·lela i notificacions multi-canal. v0.1.0.',
        tags: ['rust', 'dsl', 'ci/cd']
      },
      {
        id: 'paskidev',
        title: 'paskidev.com',
        description: 'Aquesta web. Un sistema solar 3D amb el qual pots parlar. Sistemes procedurals, una consola de vidre i drawers laterals esmerilats — tot en una pàgina que mai recarrega.',
        tags: ['react', 'three.js', 'r3f', 'vite']
      },
      {
        id: 'cv-generator',
        title: 'CV Generator',
        description: 'Editor de CVs amb preview en viu, gestió multi-CV, paletes neumòrfiques, layout dinàmic narrow/wide/full, drag-and-drop i exportació PDF amb Chromium headless. Frontend React + Vite, backend FastAPI + SQLite.',
        tags: ['react', 'fastapi', 'sqlite', 'pdf']
      }
    ]
  },
  devlog: {
    empty: 'encara no hi ha entrades.',
    entries: [
      {
        id: 'gitorii-0-5',
        title: 'Gitorii 0.5 — overlay d\'ignore privat, gates declaratius, CLI més neta',
        excerpt: 'La release més gran des de la 0.1: un overlay .toriignore.local privat per màquina, gates declaratius [secrets]/[size]/[hooks], notificador d\'updates i una superfície de comandes més afilada.',
        body: [
          { kind: 'p', text: '0.5 és la release més gran des de la primera. La major part va de tractar les regles d\'ignore i els gates pre-save com a configuració amb forma real — no una llista plana de globs — i donar a cada developer un overlay privat per mantenir regles locals fora del repo públic.' },
          { kind: 'h', text: 'overlay privat: .toriignore.local' },
          { kind: 'p', text: 'Un fitxer nou, .toriignore.local, viu al costat de .toriignore però mai es commiteja. Gitorii l\'auto-gitignora i el mergeja a sobre del públic en runtime. Els límits de mida locals més estrictes sobreescriuen els públics, així pots mantenir una política personal més dura sense imposar-la a la resta de l\'equip.' },
          { kind: 'p', text: 'El cas d\'ús és concret: vull que la meva màquina rebutgi guardar qualsevol cosa que compleixi un regex propi, o bloquejar fitxers de més de 100 KB en una carpeta concreta, sense contaminar el .toriignore compartit que es tragina tothom.' },
          { kind: 'h', text: 'torii ignore add | secret | list' },
          { kind: 'p', text: 'Editar fitxers d\'ignore a mà està bé fins que ho fas deu vegades al dia. El nou grup de comandes "torii ignore" gestiona regles des de la CLI: add per a globs normals, secret per a patrons sensibles, list per mostrar el conjunt mergeat. El subcomandament secret va per defecte al fitxer .local, així que has de demanar explícitament amb --public per fer pública una pattern que serveix d\'esquer per recon — i llança un warning abans d\'escriure.' },
          { kind: 'h', text: 'gates declaratius' },
          { kind: 'p', text: 'El fitxer .toriignore creix ara amb tres seccions estructurades: [secrets] per a regles de regex de secrets custom, [size] per a límits de mida per path, i [hooks] per a comandes shell que corren com a gates pre-save o pre-sync. Tot el pipeline pre-save és declaratiu ja — sense hooks de shell amagats, sense fitxer de config a part. El mateix escàner que enxampa API keys i JWTs es pot estendre per repo sense forkar gitorii.' },
          { kind: 'h', text: 'notificador d\'updates' },
          { kind: 'p', text: 'Tant la CLI com el TUI consulten crates.io per versions noves i mostren un banner. El TUI el posa a la capçalera, la CLI l\'imprimeix a la següent execució. Prou discret per ignorar-lo, prou visible perquè t\'assabentis de l\'upgrade.' },
          { kind: 'h', text: 'superfície de comandes més afilada' },
          { kind: 'p', text: 'He promocionat blame, scan i cherry-pick a comandes top-level — s\'usen massa sovint per viure dos nivells avall. ls, unstage i repo baixen a subcomandaments de grups més generals. Mirror primary i replica es consoliden sota una única superfície mirror per no haver de recordar en quin subcomandament viu cada verb.' },
          { kind: 'h', text: 'fixes' },
          { kind: 'p', text: 'Un munt de casos límit que portaven temps molestant-me: gestió de branques en pull, remote link, unstage, rebase --root, amend després d\'un history rewrite, branch --orphan, i més combinacions de flags de save. La majoria eren bugs petits que tolerava; 0.5 també és una release de neteja.' },
          { kind: 'h', text: 'cap a on va' },
          { kind: 'p', text: '0.6 anirà a empènyer el costat d\'editor: una integració tipus LSP perquè l\'escàner de secrets i el motor de gates apareguin directament al teu editor, abans del save. El format declaratiu de .toriignore és la base per a això.' }
        ]
      },
      {
        id: 'cv-generator',
        title: 'CV Generator — preview en viu, neumòrfic, multi-CV',
        excerpt: 'Un editor de CVs en React + FastAPI amb drag-and-drop, paletes neumòrfiques, layout dinàmic narrow/wide/full, plantilles multi-CV i exportació PDF amb Chromium headless.',
        body: [
          { kind: 'p', text: 'Necessitava un CV que pogués iterar com itero codi: preview en viu, versionat, layout com a dades. Els generadors existents t\'engabien en una plantilla, amaguen l\'estructura darrere de drop-zones, o no et deixen mantenir diversos CVs en paral·lel. Així que vaig escriure el meu.' },
          { kind: 'h', text: 'stack' },
          { kind: 'p', text: 'React + Vite per a l\'editor (dnd-kit per al drag-and-drop). FastAPI + SQLAlchemy + SQLite al backend. Pyppeteer manejant Chromium headless per al PDF. El frontend parla amb el backend a través d\'un proxy /api a vite.config.' },
          { kind: 'h', text: 'multi-cv' },
          { kind: 'p', text: 'Cada CV és una fila a SQLite amb les seves seccions (personal, contacte, idiomes, aptituds, experiències amb bullets, formació, certificats, projectes) en taules separades amb FK, i tres columnes JSON: layout, palette, typography. El selector dalt permet crear, duplicar, desar i eliminar; l\'auto-save salta dos segons després de l\'últim canvi.' },
          { kind: 'h', text: 'layout dinàmic' },
          { kind: 'p', text: 'Cada secció declara la seva amplada — narrow (230px), wide (1fr) o full — i el renderer aparella seccions adjacents automàticament: narrow + wide forma un grid de 2 columnes; dos wides van en files separades; full ocupa tota l\'amplada. Flags per secció ("alone", "align", "shadow") donen escapes sense trencar l\'auto-pairing.' },
          { kind: 'h', text: 'paleta neumòrfica' },
          { kind: 'p', text: 'L\'editor de paleta exposa sis colors (fons, tres nivells de text, accent, dates) i deriva les ombres inset/outset des de la lluminositat del fons. Resultat: un look suau i lleugerament tàctil que encara imprimeix net en PDF.' },
          { kind: 'h', text: 'export pdf' },
          { kind: 'p', text: 'El frontend té una ruta /print que llegeix el CV actual des de window.__CV_PRINT__. El backend obre aquesta ruta en Chromium headless, espera al paint i retorna un PDF A4 binari. Mateix DOM que veu l\'usuari, sense motor de plantilles a part.' },
          { kind: 'h', text: 'undo/redo + json io' },
          { kind: 'p', text: 'Ctrl+Z / Ctrl+Shift+Z recorren un historial en memòria de 50 passos que es reseteja en canviar de CV. L\'import/export JSON és un dump net (sense ids de DB), així pots editar un CV a qualsevol editor de text i carregar-lo de tornada.' },
          { kind: 'h', text: 'cap on va' },
          { kind: 'p', text: 'Següent: marketplace de plantilles real, format de dates localitzat, bullets assistits per Claude API, i export a LaTeX per als que insisteixen.' }
        ]
      },
      {
        id: 'building-paskidev',
        title: 'Construint paskidev.com',
        excerpt: 'Una landing que fingeix ser un univers. Sense routing, sense scroll, sense pàgines — només un canvas amb el qual pots parlar.',
        body: [
          { kind: 'p', text: 'Mai vaig voler un portfoli normal. La idea de "fes click aquí per llegir sobre mi, click allà per veure els meus projectes" em sembla un museu en miniatura que ningú va demanar. Així que vaig fer el contrari — una pàgina, un univers, sense navegació.' },
          { kind: 'p', text: 'Aterres sobre un sistema solar generat proceduralment. Estrella única, binari, terciari — de vegades una estrella de neutrons llançant jets de partícules, de vegades una nebulosa flotant al fons. Cada recàrrega és un cel diferent. Aquest és exactament el punt. La web és el projecte.' },
          { kind: 'h', text: 'la consola' },
          { kind: 'p', text: 'Sota l\'univers hi ha una consola amb efecte vidre. Premes una tecla, escrius "system tertiary", "comet", "regenerate" — i el món es reconfigura. Es sent com parlar amb un cosmos petit. Construir-la va ser el moment en què la web va deixar de ser "una web" i va passar a ser una cosa que de veritat volia utilitzar.' },
          { kind: 'h', text: 'els drawers' },
          { kind: 'p', text: 'Sobre mi, projectes, devlog — entren lliscant des de la dreta com calaixos de vidre esmerilat, sense abandonar la pàgina. Sense router, sense transicions de rutes, sense estats de càrrega. L\'univers continua girant darrere de tot el que llegeixes.' },
          { kind: 'h', text: 'per què' },
          { kind: 'p', text: 'Perquè la majoria de webs personals són plantilles amb un nom canviat. Aquesta és un lloc. Si has arribat aquí vull que recordis el cel i la cosa d\'escriure comandes — no una hero section amb foto de parallax.' }
        ]
      },
      {
        id: 'gitorii',
        title: 'Gitorii — un client Git centrat en l\'humà',
        excerpt: 'Un client Git escrit en Rust amb verbs simplificats, escàner de secrets integrat, snapshots i mirroring multi-plataforma.',
        body: [
          { kind: 'p', text: 'Git és brillant i brutal. El model de dades és elegant, però la porcellana és un museu de fòssils: trenta anys de comandes acumulades, la meitat anomenades segons la capa equivocada del sistema. Gitorii és el meu intent de posar un front-end sensat davant de tot això, escrit en Rust, centrat en els verbs que de veritat utilitzes.' },
          { kind: 'h', text: 'comandes simplificades' },
          { kind: 'p', text: 'La majoria de fluxos es redueixen a un grapat d\'intencions — save, sync, scan, snapshot. Gitorii les exposa com a comandes de primera classe ("torii save -am", "torii sync --push") i empeny la resta a subcomandes que només apareixen quan les necessites. La CLI gira al voltant del que fa la gent, no de com s\'anomena la fontaneria interna.' },
          { kind: 'h', text: 'escàner de secrets pre-commit' },
          { kind: 'p', text: 'Un escàner d\'arxius staged s\'executa abans de cada save. Caça les fuites òbvies — claus d\'API, JWTs, blocs de claus privades — utilitzant un set de patrons ràpid i amb molt pocs falsos positius. També s\'executa sota demanda amb "torii scan", que utilitzo com a smoke test en CI.' },
          { kind: 'h', text: 'snapshots' },
          { kind: 'p', text: 'Els snapshots locals són desats en progrés que mai toquen l\'índex ni el remot. Útils quan vols marcar un estat enmig d\'un rebase o abans d\'una operació destructiva. Restaurar és una única comanda i no contamina l\'historial de commits.' },
          { kind: 'h', text: 'mirroring multi-plataforma' },
          { kind: 'p', text: 'Un únic "torii mirror" empeny a GitHub, GitLab, Codeberg i qualsevol remot privat alhora. Jo publico open source en diverses plataformes per defecte, i això em va estalviar escriure el mateix script de shell a cada repo.' },
          { kind: 'h', text: 'tui' },
          { kind: 'p', text: 'També hi ha un TUI complet basat en ratatui ("torii tui") per a triage interactiu — staging, recorregut del log, inspecció de diffs, ops de branques — quan teclejar cada flag deixa de tenir sentit.' },
          { kind: 'h', text: 'cap on va' },
          { kind: 'p', text: 'Actualment v0.3.1. Les pròximes fites són eines més riques per reescriure historial, una integració tipus LSP per a editors, i millors hooks al voltant de l\'escàner de secrets perquè els equips puguin estendre el ruleset sense forquejar.' }
        ]
      },
      {
        id: 'gate',
        title: 'Gate — un DSL per automatitzar fluxos de VCS',
        excerpt: 'Reemplaçant Makefiles i YAML de CI/CD per un llenguatge petit i llegible construït al voltant de tasques, dependències i execució paral·lela.',
        body: [
          { kind: 'p', text: 'Cada projecte que toco acaba criant un Makefile, un justfile, un parell d\'scripts de shell i un YAML de CI que tots fan aproximadament el mateix en dialectes diferents. Gate és un DSL petit l\'única missió del qual és descriure aquests fluxos una vegada, en local i en CI, amb la mateixa sintaxi.' },
          { kind: 'h', text: 'graf de tasques, no un script' },
          { kind: 'p', text: 'Un arxiu Gate declara tasques amb inputs, outputs i dependències explícits. El runtime construeix un DAG i l\'executa — així les tasques independents corren en paral·lel automàticament, i una fallada no s\'emporta per davant feina que hauria tingut èxit. Sense la màgia fràgil de timestamps tipus Make; el graf de dependències és data.' },
          { kind: 'h', text: 'paral·lel per defecte' },
          { kind: 'p', text: 'Les tasques sense dependències compartides s\'executen concurrentment. L\'scheduler respecta un cap de concurrència configurable i stream-eja la sortida per tasca, prefixada i acolorida, així una build paral·lela continua llegint-se de dalt a baix al teu terminal.' },
          { kind: 'h', text: 'notificacions multi-canal' },
          { kind: 'p', text: 'Els hooks "on success" i "on failure" poden disparar a Slack, Discord, email o un webhook custom. Ho utilitzo per mantenir pipelines de release llargs visibles al canal correcte sense escriure un altre notify.sh més.' },
          { kind: 'h', text: 'per què un DSL i no yaml' },
          { kind: 'p', text: 'YAML menteix — sembla estructurat fins que necessites condicionals, bucles o expressions. Llavors acabes amb templating dins de strings. Un DSL amb expressions reals, tipus i un parser que dona errors decents és, en la meva experiència, menys codi en total i dramàticament més fàcil de debugar.' },
          { kind: 'h', text: 'estat' },
          { kind: 'p', text: 'v0.1.0 a crates.io com a "gate-lang". L\'scheduler core és estable; la standard library de tasques i integracions de CI continua creixent. Encaixa naturalment amb Gitorii però funciona en qualsevol repo.' }
        ]
      }
    ]
  }
}
