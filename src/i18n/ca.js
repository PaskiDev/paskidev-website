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
      '  regenerate | new   nou sistema aleatori',
      '  system <type>      single | binary | tertiary | random',
      '  comet              llança un cometa ara',
      '  lang <code>        en | es | ja | ca | zh | ar | uk',
      '  status             informació del sistema actual'
    ],
    apiUnavailable: 'api no disponible',
    regenerated: 'sistema regenerat',
    systemSet: 'tipus de sistema → {{type}}',
    systemUnknown: 'tipus desconegut: {{type}} (utilitza single|binary|tertiary|random)',
    cometIncoming: 'cometa entrant',
    statusSystem: 'sistema: {{type}}',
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
        description: 'Un client Git centrat en l\'humà escrit en Rust. Comandes simplificades, escàner de secrets pre-commit, snapshots locals, mirroring multi-plataforma, un TUI complet i superfície CI de primera classe (pipeline / job / package / release). Actualment v0.9.1, MIT OR Apache-2.0.',
        tags: ['rust', 'cli', 'tui', 'git', 'ci']
      },
      {
        id: 'gate',
        title: 'Gate',
        description: 'Un DSL per automatitzar fluxos de control de versions. Reemplaça Makefiles i YAML de CI/CD amb sintaxi llegible. Suporta execució paral·lela i notificacions multi-canal. v0.1.0.',
        tags: ['rust', 'dsl', 'ci/cd']
      },
      {
        id: 'svitrio',
        title: 'Svitrio',
        description: 'Una consola d\'operador self-hostable per a SaaS multi-tenant, construïda a Syrakon. Un únic admin per gestionar el contingut, membres, billing i plugins de cada producte que operes. Schema-as-code via Gate. BSL 1.1 avui, Apache 2.0 d\'aquí a vuit anys. Pre-release, v1 prevista per al juliol de 2026.',
        tags: ['go', 'sveltekit', 'multi-tenant', 'schema-as-code']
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
      },
      {
        id: 'gate-go',
        title: 'gate-go',
        description: 'Toolkit Go del dialecte schema de Gate. Parseja fitxers .gate i emet structs Go + helpers de scan + CRUD scoped guiats per anotacions (@go_name, @scoped, @go_type, @only). En producció a svitrio/billing des de maig de 2026 (−62% LOC mantingudes a mà sobre cinc taules). v0.8.0.',
        tags: ['go', 'dsl', 'codegen', 'schema']
      },
      {
        id: 'tributo',
        title: 'Tributo',
        description: 'Calculadora TUI fiscal per a Espanya: ingressos nets, IRPF, Seguretat Social (assalariat i autònom), Impost de Societats i esdeveniments puntuals. Construïda amb ratatui + Gruvbox, navegació per teclat i ratolí. No és assessorament fiscal. v0.1.0 a crates.io.',
        tags: ['rust', 'tui', 'taxes', 'spain', 'fiscal']
      },
      {
        id: 'trazo',
        title: 'Trazo',
        description: 'Widgets de charts millorats per a ratatui: barres apilades i agrupades, candlesticks, heatmaps, àrees i eixos amb auto-tick + format de dates. Drop-in per a qualsevol app ratatui. v0.0.x publicada a crates.io per reservar el nom; encara sense widgets utilitzables.',
        tags: ['rust', 'ratatui', 'tui', 'charts', 'visualization']
      }
    ]
  },
  devlog: {
    empty: 'encara no hi ha entrades.',
    entries: [
      {
        id: 'gitorii-mit-apache',
        title: 'Gitorii ara és MIT OR Apache-2.0',
        excerpt: 'El binari torii i tot el core CLI/TUI passen a la llicència dual MIT/Apache estàndard de l\'ecosistema Rust. Les funcionalitats comercials (CI/CD unificat via transpilador, snapshots hosted) viuen a gitorii-cloud i es mantenen propietàries. Open core, sense gimnàstica.',
        body: [
          { kind: 'p', text: 'Avui he rellicenciat gitorii. El binari torii i tot el core CLI/TUI deixen d\'estar sota TSAL-1.0 i passen a MIT OR Apache-2.0, el dual estàndard de l\'ecosistema Rust. Les peces comercials — CI/CD unificat via transpilador per a empreses, snapshots hosted, altres verticals enterprise — viuen a gitorii-cloud i continuen propietàries. És open core, sense les clàusules d\'"ús personal només" o "avaluació 90 dies" que tenia la llicència anterior.' },
          { kind: 'h', text: 'per què ara' },
          { kind: 'p', text: 'La TSAL em protegia la palanca comercial del binari, però el cost d\'aquesta protecció era yellow flag a crates.io, exclusió de llistats com awesome-rust o awesome-tui, i bloqueig automàtic de qualsevol contribució de devs els CLAs corporatius dels quals rebutgen llicències non-OSS. Amb 817 descàrregues a crates.io durant l\'últim mes i mig, aquest cost començava a doldre. El binari és el funnel, no el xec.' },
          { kind: 'h', text: 'què canvia per als usuaris' },
          { kind: 'p', text: 'Probablement res visible. Si ja estaves fent servir torii sota TSAL, vivies en "Personal Use", que era el que la llicència sempre permetia. La diferència ara és que pots ficar-lo en producció dins de la teva organització sense negociar res, contribuir des del teu compte corporatiu, i aparèixer en llistats que filtraven per OSS.' },
          { kind: 'h', text: 'què NO canvia' },
          { kind: 'p', text: 'Gitorii-cloud segueix sent el model monetitzable de la línia. CI/CD unificat, snapshots centralitzats, fleet management de runners, integracions enterprise — tot això viu en una capa propietària que orquestra sobre Svitrio. El binari és deliberadament obert perquè adoptar-lo no tingui friccions; quan una organització passa de "el faig servir jo" a "el fem servir com a infra centralitzada", cloud apareix com el següent pas natural.' },
          { kind: 'h', text: 'trademarks' },
          { kind: 'p', text: 'Els noms Torii i Gitorii continuen sent meus com a marques. Hi ha nota explícita al README: el codi es redistribueix, els forks poden viure, però no es diuen Torii. Per evitar el clàssic "fork rebranded comercial" que canibalitza nom abans que la marca tingui pes.' },
          { kind: 'h', text: 'com es contribueix' },
          { kind: 'p', text: 'Pull requests sota Developer Certificate of Origin 1.1. Firmar amb git commit -s o sign-off manual al final del missatge del commit. Sense CLA, sense fricció extra. Això preserva la garantia legal sense convertir cada PR en una negociació.' },
          { kind: 'h', text: 'nota tècnica del dia (v0.9.1)' },
          { kind: 'p', text: 'El mateix dia he pogut treure el rust-toolchain.toml que pinava la build a rustc 1.94.0. Hi era des de març per evitar l\'ICE de rustc 1.95 a la cadena crypto que tirava russh. L\'upstream s\'ha calmat: russh 0.61.1 + ed25519 / signature / pkcs8 / spki / password-hash / ml-kem fora de RC + ssh-key fora del fork intern. La build passa neta amb stable rustc, sense nasm extra ni toolchain antiga. Qui vingui nou ara fa cargo install gitorii --locked i prou.' },
          { kind: 'h', text: 'cap on va' },
          { kind: 'p', text: 'Pròxims mesos: docs estructurades (les del README són bones però el deute de docs/ està acumulat), més tests, decidir el contracte d\'estabilitat de la CLI. v1.0 està en horitzó realista entre setembre i octubre de 2026 — el codebase ja és més madur del que la versió 0.x suggereix; el que queda són peces de hardening i documentació, no features grans.' }
        ]
      },
      {
        id: 'svitrio-gate-go-billing',
        title: 'Svitrio + gate-go — el primer schema en producció',
        excerpt: 'L\'emitter Go de gate-go va a producció a svitrio/billing. Cinc tipus core (customer, plan, subscription, invoice, event) generen struct + scan + CRUD des de billing.gate. LOC mantingudes a mà: 1248 → 469, −62%. Primera validació creuada del bet schema-as-source-of-truth.',
        body: [
          { kind: 'p', text: 'Ahir vaig tancar un milestone que portava mesos gestant-se: el mòdul de billing de Svitrio va deixar de mantenir a mà els structs i el store core de les cinc taules centrals. Tot això ara es genera des de billing.gate fent go generate, via l\'emitter Go de gate-go.' },
          { kind: 'h', text: 'què es genera' },
          { kind: 'p', text: 'Els cinc tipus centrals — customer, plan, subscription, invoice, event — tenen ara els seus structs, helpers de scan i CRUD scoped (tot el que filtra per project_id automàticament) emesos a billing_generated.go. Les definicions reals viuen a pkg/module/billing/billing.gate, amb @go_name per als noms del struct, @scoped(project_id) per a l\'aïllament per tenant i @go_type per als enums tipats (SubscriptionStatus, InvoiceStatus, etc.).' },
          { kind: 'h', text: 'l\'efecte en línies' },
          { kind: 'p', text: 'LOC mantingudes a mà en aquelles cinc taules: 1248 → 469, un −62%. Les 947 línies generades passen a ser propietat del schema, regenerades a cada canvi. No és "menys codi" sense més — és codi que canvia amb un edit a un fitxer declaratiu en comptes de amb un round-trip a cinc fitxers Go acoblats.' },
          { kind: 'h', text: 'per què importa' },
          { kind: 'p', text: 'Portava mesos defensant el bet schema-as-source-of-truth sense proves dures de producció. Aquest commit és la primera. Creua dos repos: gate-go (l\'emitter) i svitrio (el consumidor real). Qualsevol divergència entre el schema declarat i els handlers que escriuen rows queda cremada en go build; qualsevol camp que afegeixis al .gate apareix al struct sense tocar res més.' },
          { kind: 'h', text: 'els releases de gate-go que això va forçar' },
          { kind: 'p', text: 'L\'emitter no estava llest per a això al maig. Van sortir cinc versions en resposta directa al que billing necessitava: v0.3 amb @go_name, StoreType, NotFoundError idiomàtic; v0.4 amb JSONType i els flags --only / --output (la barreja generated + hand-written en el mateix paquet); v0.5 amb @go_type per a enums + slices tipats; v0.6 amb CreateValidation i CreateDefaults (required fields i defaults com EUR / month / active); v0.6.2 amb un fix puntual al codegen d\'UpdateX per a datetimes. El bug de l\'UpdateEvent datetime (corregit a v0.7) el vaig regenerar després.' },
          { kind: 'h', text: 'la cara dura: ai_provider' },
          { kind: 'p', text: 'Avui he provat el mateix patró sobre la taula ai_provider del mòdul AI. Aquesta té una invariant que el generador no pot expressar: "un sol provider per defecte per projecte". Crear o actualitzar requereix COUNT + clearDefault cross-row abans d\'escriure. L\'emitter v0.8 amb --store-ops va permetre generar només read i delete (--store-ops=get,list,delete), deixant Create / Update a mà contra l\'struct generat. LOC: 308 → 245, −21%. Aquest gradient menys espectacular és l\'esperat: la lògica d\'invariants pesa, i es veu en l\'estalvi.' },
          { kind: 'h', text: 'cap on va' },
          { kind: 'p', text: 'Queden quatre mòduls per migrar: system_auth, opsettings, usage i webhooks. Content té la lògica més complexa per la migració de JSONMap entre versions del schema. Translations és trivial. L\'estratègia és anar menjant mòdul a mòdul i deixar que la pressió d\'ús real informi la següent release de gate-go. L\'emitter existeix avui perquè billing el necessitava, no perquè algú dibuixés un roadmap.' }
        ]
      },
      {
        id: 'gitorii-pipelines',
        title: 'Gitorii 0.7 — pipelines, jobs, packages i releases des de la CLI',
        excerpt: 'La línia 0.7 tanca el forat de CI: torii pipeline / job / package / release, tot multi-plataforma via --remote. Ahir el pipeline de release va córrer end-to-end sense que ningú el toqués.',
        body: [
          { kind: 'p', text: 'La línia 0.7 ha tingut un únic objectiu: que Gitorii es basti a si mateix per a tot el que fas amb un remote, no només per al plumbing de git. Fins a la 0.6 encara havies d\'obrir una pestanya del navegador per reintentar un pipeline fallat, mirar logs d\'un job o netejar el package registry després d\'una release torta. 0.7.11 tanca aquest forat.' },
          { kind: 'h', text: 'torii pipeline' },
          { kind: 'p', text: 'La 0.7.7 va introduir torii pipeline — list, cancel, retry, delete — sobre les APIs de GitLab i GitHub. És el verb que faig servir cada dia: un tag de release dispara el pipeline, el pipeline apareix a torii pipeline list amb el seu estat i si alguna cosa necessita una empenta puc reintentar o cancel·lar sense sortir del terminal.' },
          { kind: 'h', text: 'torii job' },
          { kind: 'p', text: 'La 0.7.10 va baixar un nivell amb torii job — list, log, retry, cancel, artifacts, erase. log envia l\'output d\'un job directament al terminal, artifacts descarrega el que el job ha produït, retry rearrenca un job individual (no el pipeline sencer). El patró "anar més a fons" és el mateix arreu: pipeline et dona la vista general, job et dona la cel·la.' },
          { kind: 'h', text: 'torii package i torii release' },
          { kind: 'p', text: 'La mateixa release va afegir torii package (list, files, delete — només GitLab de moment) i torii release (list, show, edit, delete) en tots dos backends. Editar les release notes des de la CLI és una cosa petita que acaba importat: talles una release, t\'adones que el body necessita un retoc, i ho arregles amb una comanda en lloc de fer clic per una web.' },
          { kind: 'h', text: '--remote NAME' },
          { kind: 'p', text: 'La 0.7.11 va afegir el flag --remote NAME a cada comanda de CI, de manera que els repos que empenten tant a GitLab com a GitHub tenen un destí determinista. Sense ell, la CLI fa servir el teu remote de push per defecte; amb ell, pots dir "llista els pipelines del mirror de github i després cancel·la aquell de gitlab". El hub TUI per a la mateixa idea és el que ve a la 0.7.12.' },
          { kind: 'h', text: 'ahir' },
          { kind: 'p', text: 'Ahir va ser un dia llarg. El pipeline de release de 0.7.10 portava hores fallant al runner self-hosted — combinació Arch + rustc 1.94 + glibc que es comportava diferent del runner de gitlab.com, i em vaig passar gairebé tretze hores al darrere abans d\'adonar-me que la solució era deixar d\'auto-hostejar aquella peça i deixar que la corregués gitlab.com. Un cop arreglat, els pipelines de 0.7.10, 0.7.11 i la 0.7.12 en vol van córrer nets durant la nit — release, tag, publicació a crates.io, mirror de github, pujada de package, tot sense que jo toqués res. Primera vegada end-to-end.' },
          { kind: 'h', text: 'avís d\'instal·lació' },
          { kind: 'p', text: 'Una nota per a qui instal·li: el transport SSH encara arrossega unes quantes crates de cripto -rc (la cadena russh + rsa/sec1/elliptic-curve), així que cargo install --locked gitorii és la forma recomanada. Sense --locked, una resolució nova pot agafar parches rc més recents que encara no han estat validats. La línia 0.8.0 reescriurà el transport SSH precisament per desfer-se de tot aquest arbre.' },
          { kind: 'h', text: 'cap on va' },
          { kind: 'p', text: '0.7.12 està tancant la part TUI de la superfície de CI: un Platform hub amb una pestanya per remote, més --remote all a la CLI per a comandes fan-out. 0.7.13 afegirà el mecanisme genèric de plugin discovery (binaris torii-<verb> en PATH, el mateix patró que git-lfs) perquè la superfície pugui créixer sense engreixar el binari core. 0.8.0 és la fita estratègica: plataformes com a ciutadanes de primera classe i la reescriptura del transport SSH.' }
        ]
      },
      {
        id: 'svitrio',
        title: 'Svitrio — la consola d\'operador',
        excerpt: 'Primera nota sobre Svitrio: un admin self-hostable que apuntes a cada SaaS que envies — contingut, membres, billing, plugins. Construït a Syrakon. Schema-as-code via Gate. Aquesta setmana ha aterrat l\'operator scope: usuaris cross-tenant, sessions, log de magic-links, branding per tenant.',
        body: [
          { kind: 'p', text: 'Aquesta és la primera vegada que escric públicament sobre Svitrio, així que primer un esbós d\'un paràgraf, i després el que realment ha sortit aquesta setmana.' },
          { kind: 'h', text: 'què és svitrio' },
          { kind: 'p', text: 'Svitrio és una consola d\'operador self-hostable per a SaaS multi-tenant. La forma més curta de dir-ho: cada producte petit que envio acaba fent créixer el mateix conjunt d\'eines laterals — una superfície de contingut, una manera de convidar gent, una manera de cobrar-los, una manera d\'activar i desactivar mòduls opcionals per tenant. Svitrio és aquest kit lateral, escrit una sola vegada. És el que construeixo a Syrakon (l\'estudi); paskidev és on n\'escric.' },
          { kind: 'p', text: 'Per sota, dues coses el fan específic en lloc d\'un-CMS-més. Primer, l\'esquema viu com a codi: els content types es declaren en un fitxer .gate dins del teu repo, parsejat per gate-go a l\'arrencada. Diffs i migracions són artefactes git normals, no un schema-builder UI que es descoordina entre entorns. Segon, els mòduls són paquets Go reals — Content i Auth són core, Billing és el primer opt-in, Analytics és el següent. Un mòdul deshabilitat retorna 404; és indistingible d\'un que no existeix.' },
          { kind: 'p', text: 'Llicència BSL 1.1 avui, Apache 2.0 automàticament d\'aquí a vuit anys. v1 prevista per al juliol de 2026.' },
          { kind: 'h', text: 'l\'operator scope' },
          { kind: 'p', text: 'Aquesta setmana ha aterrat el segon scope de l\'admin. Fins ara Svitrio tenia un scope per projecte (la feina editorial d\'un tenant) i una secció d\'operator embrionària. A partir d\'aquesta setmana, /operator/ és una superfície real: un dashboard cross-tenant per a la persona que opera la plataforma, no la que edita.' },
          { kind: 'h', text: 'què ha sortit' },
          { kind: 'p', text: 'Usuaris i sessions: cada compte que ha entrat alguna vegada a qualsevol tenant, amb un detall per usuari, user-agents parsejats, indicador de presència i acció per revocar altres sessions. Filtres KPI i cerca per email per sobre. Log de magic-links amb el mateix tractament KPI. Settings globals editables en un layout dens per files, perquè no té sentit apilar targetes per al que en realitat són parells clau-valor. Feed d\'activitat cross-tenant, catàleg de mòduls (quins tenants tenen quins plugins encesos), system health i log de lliuraments de webhook.' },
          { kind: 'p', text: 'El branding també s\'ha mogut a l\'operator scope, al costat del Plugin Manager: logo, nom, color d\'accent i favicon per tenant, una pàgina de login tematitzada i un badge petit "Powered by Svitrio" que el tenant pot desactivar al pla de pagament. La raó de posar el branding al costat del Plugin Manager és que totes dues són decisions d\'operador, no d\'editor — la persona que opera la plataforma decideix com es veu cada tenant i quins mòduls pot encendre.' },
          { kind: 'h', text: 'fixes que importen' },
          { kind: 'p', text: 'Dues coses petites dignes d\'esment: SQLITE_BUSY sota escriptors concurrents va quedar domat (la DB per defecte és SQLite; amb càrrega d\'operator scope comences a notar-lo), i el layout del sidebar finalment va deixar de barallar-se amb el selector de projecte (ara viu com a flex sibling, no com a sticky dins d\'un contenidor scroll).' },
          { kind: 'h', text: 'cap on va' },
          { kind: 'p', text: 'El següent: el mòdul Insights ha sortit com a segon plugin first-party al costat de Billing — analítica per tenant que apareix al mateix flux del Plugin Manager. Després, el tracking d\'API requests que ha començat aquesta setmana es converteix en la seva pròpia mètrica de chart, i les stats de l\'operator guanyen una taula amb desglossament per plataforma. La v1 de juliol segueix sent tancar la superfície d\'operator, no afegir més mòduls — els mòduls poden aterrar en qualsevol moment un cop la columna sigui sòlida.' }
        ]
      },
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
