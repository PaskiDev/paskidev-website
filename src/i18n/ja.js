export const ja = {
  console: {
    openButton: 'コンソールを開く (º / `)',
    title: 'コンソール',
    toggleHint: 'º / ` 切替  ·  esc 閉じる',
    placeholder: 'コマンドを入力…',
    welcome: 'paskidev コンソール — "help" でコマンド一覧',
    help: [
      'コマンド:',
      '  help               このリストを表示',
      '  clear              ログをクリア',
      '  regenerate | new   新しいランダムシステム',
      '  system <type>      single | binary | tertiary | random',
      '  comet              彗星をいま召喚',
      '  lang <code>        en | es | ja | ca | zh | ar | uk',
      '  status             現在のシステム情報'
    ],
    apiUnavailable: 'api が利用できません',
    regenerated: 'システムを再生成しました',
    systemSet: 'システム種別 → {{type}}',
    systemUnknown: '不明な種別: {{type}} (single|binary|tertiary|random を使用)',
    cometIncoming: '彗星が接近中',
    statusSystem: 'システム: {{type}}',
    statusPlanets: '惑星: {{count}}',
    unknownCommand: '不明なコマンド: {{name}}。"help" を入力。',
    langSet: '言語 → {{lang}}',
    langUnknown: '不明な言語: {{code}} (en|es|ja|ca|zh|ar|uk を使用)'
  },
  stack: {
    builtWith: '使用技術'
  },
  visitors: {
    label: '訪問者',
    total: '合計',
    today: '本日'
  },
  cookies: {
    message: 'このサイトは言語設定のために必要不可欠なクッキーを使用します。同意いただければ、トラフィック分析のために Google Analytics も読み込みます。',
    accept: '分析を許可',
    reject: '拒否',
    manage: 'クッキーを管理',
    statusAccepted: '分析: 有効',
    statusRejected: '分析: 無効',
    revoke: '同意を取り消す'
  },
  nav: {
    about: '私について',
    devlog: '開発ログ',
    projects: 'プロジェクト',
    backToDevlog: '← 開発ログに戻る',
    backToProjects: '← プロジェクトに戻る',
    viewProject: 'プロジェクトを見る',
    close: '閉じる'
  },
  about: {
    body: [
      { kind: 'h', text: 'Pasqual Peñalver Collado' },
      { kind: 'p', text: 'バルセロナ拠点のリード・フルスタック・デベロッパー。約5年間、高性能ウェブアプリ、分散バックエンド、ブロックチェーンシステム、AI支援の開発フローを構築してきました。' },
      { kind: 'p', text: 'メタルに近いところで作業するのが好きです — Rust、Go、Elixir — そして生きているように感じるインターフェースを届けること。最近はプロダクトエンジニアリングのリードと、自分の働き方を形作る開発者向けツールを書くことに時間を分けています。' },
      { kind: 'h', text: '経歴' },
      { kind: 'list', items: [
        'Toucan.ink — リード・フルスタック・デベロッパー (2022–2026)',
        'Biorem — フルスタック・デベロッパー兼システム管理者 (2024–2025)',
        'Ingelan — IAM エンジニア (2023)',
        'Eurona Istar — フルスタック・デベロッパー (2022)',
        'Pukkas — ウェブ・デベロッパー (2021–2022)'
      ] },
      { kind: 'h', text: 'フロントエンド' },
      { kind: 'list', items: ['React, Next.js, Astro', 'TypeScript / JavaScript', 'TailwindCSS, Three.js, R3F'] },
      { kind: 'h', text: 'バックエンド' },
      { kind: 'list', items: ['Go, Rust, Elixir / Phoenix', 'Python / FastAPI, Node.js', 'C / C++ / C# / .NET'] },
      { kind: 'h', text: 'データ & インフラ' },
      { kind: 'list', items: ['PostgreSQL, MongoDB, SQL/PLSQL', 'Docker, AWS, GCP, CI/CD', 'PayloadCMS, Directus, Figma', 'REST · SOAP · WebSocket'] },
      { kind: 'h', text: 'ai' },
      { kind: 'list', items: ['Claude API, Claude Code, Ollama', 'プロンプトエンジニアリング、エージェントワークフロー'] },
      { kind: 'h', text: '言語' },
      { kind: 'list', items: ['カタルーニャ語 (C2)', 'スペイン語 (C2)', '英語 (B1)'] },
      { kind: 'h', text: 'リンク' },
      { kind: 'list', items: [
        { label: 'github.com/PaskiDev', href: 'https://github.com/PaskiDev' },
        { label: 'gitlab.com/PaskiDev', href: 'https://gitlab.com/PaskiDev' },
        { label: 'linkedin.com/in/pasqual-penalver', href: 'https://www.linkedin.com/in/pasqual-penalver/' },
        { label: 'paski@paski.dev', href: 'mailto:paski@paski.dev' }
      ] }
    ]
  },
  projects: {
    empty: 'まだプロジェクトはありません。',
    items: [
      {
        id: 'gitorii',
        title: 'Gitorii',
        description: 'Rust で書かれた人間中心の Git クライアント。簡素化されたコマンド、コミット前のシークレットスキャナ、ローカルスナップショット、マルチプラットフォームミラーリング、フル TUI、そしてファーストクラスの CI 表面 (pipeline / job / package / release)。現在 v0.9.1、MIT OR Apache-2.0。',
        tags: ['rust', 'cli', 'tui', 'git', 'ci']
      },
      {
        id: 'gate',
        title: 'Gate',
        description: 'バージョン管理ワークフロー自動化のための DSL。Makefile や CI/CD YAML を読みやすい構文で置き換え。並列実行とマルチチャネル通知に対応。v0.1.0。',
        tags: ['rust', 'dsl', 'ci/cd']
      },
      {
        id: 'svitrio',
        title: 'Svitrio',
        description: 'マルチテナント SaaS のためのセルフホスト可能なオペレータコンソール。Syrakon で開発。運用するすべてのプロダクトのコンテンツ、メンバー、課金、プラグインを一つの管理画面で扱えます。Gate によるスキーマ・アズ・コード。現在は BSL 1.1、8 年後に Apache 2.0 へ自動移行。プレリリース、v1 は 2026 年 7 月予定。',
        tags: ['go', 'sveltekit', 'multi-tenant', 'schema-as-code']
      },
      {
        id: 'paskidev',
        title: 'paskidev.com',
        description: 'このサイト。話しかけられる3D太陽系。手続き的に生成されるシステム、ガラスのコンソール、すりガラスのサイドドロワー — 一度もリロードしない単一ページに。',
        tags: ['react', 'three.js', 'r3f', 'vite']
      },
      {
        id: 'cv-generator',
        title: 'CV Generator',
        description: 'ライブプレビュー、マルチCV管理、ニューモーフィックパレット、動的な narrow/wide/full レイアウト、ドラッグ&ドロップ、Chromium ヘッドレス PDF 出力を備えた CV エディタ。フロント React + Vite、バック FastAPI + SQLite。',
        tags: ['react', 'fastapi', 'sqlite', 'pdf']
      },
      {
        id: 'gate-go',
        title: 'gate-go',
        description: 'Gate schema 方言の Go ツールキット。.gate ファイルをパースし、アノテーション (@go_name、@scoped、@go_type、@only) に基づいて Go の structs、scan ヘルパー、スコープ付き CRUD を出力します。2026 年 5 月から svitrio/billing で本番稼働 (5 テーブルにわたり手で保守する LOC が −62%)。v0.8.0。',
        tags: ['go', 'dsl', 'codegen', 'schema']
      },
      {
        id: 'tributo',
        title: 'Tributo',
        description: 'スペインの税金 TUI 計算機: 手取り、IRPF、社会保険 (給与所得者と自営業者)、法人税、一時的なイベント。ratatui + Gruvbox で構築、キーボードとマウスの両ナビゲーション。税務助言ではありません。v0.1.0 が crates.io にあります。',
        tags: ['rust', 'tui', 'taxes', 'spain', 'fiscal']
      },
      {
        id: 'trazo',
        title: 'Trazo',
        description: 'ratatui 向けの拡張チャートウィジェット: スタックバーとグループバー、ローソク足、ヒートマップ、エリアプロット、auto-tick と日付フォーマット付きのリッチな軸。任意の ratatui アプリにドロップインで使えます。v0.0.x を crates.io に公開して名前を確保しましたが、まだ使えるウィジェットはありません。',
        tags: ['rust', 'ratatui', 'tui', 'charts', 'visualization']
      }
    ]
  },
  devlog: {
    empty: 'まだ記録はありません。',
    entries: [
      {
        id: 'gitorii-mit-apache',
        title: 'Gitorii は MIT OR Apache-2.0 になりました',
        excerpt: 'torii バイナリと CLI/TUI コア全体が Rust エコシステム標準のデュアル MIT/Apache ライセンスに移行します。商用機能 (トランスパイラ経由の統一 CI/CD、ホステッドスナップショット) は gitorii-cloud に残り、プロプライエタリのままです。オープンコア、余計な体操なし。',
        body: [
          { kind: 'p', text: '今日 gitorii を再ライセンスしました。torii バイナリと CLI/TUI コア全体が TSAL-1.0 を離れ、Rust エコシステム標準のデュアルライセンス MIT OR Apache-2.0 に移ります。商用ピース — 企業向けトランスパイラ経由の統一 CI/CD、ホステッドスナップショット、その他のエンタープライズ縦軸 — は gitorii-cloud にあり、プロプライエタリのままです。オープンコアであり、以前のライセンスにあった「個人利用のみ」や「90 日間の評価」のような条項はもうありません。' },
          { kind: 'h', text: 'なぜ今' },
          { kind: 'p', text: 'TSAL はバイナリの商用レバーを守ってくれていましたが、その保護のコストは crates.io 上での「カスタムライセンス」表示、awesome-rust や awesome-tui のような一覧からの除外、そして企業 CLA で非 OSS ライセンスを拒否する開発者からの貢献の自動ブロックでした。最近の 6 週間で crates.io に 817 ダウンロードが積み上がるなか、そのコストが効き始めていました。バイナリはファネルであり、小切手ではありません。' },
          { kind: 'h', text: 'ユーザーには何が変わるか' },
          { kind: 'p', text: '見える範囲ではおそらく何も変わりません。TSAL のもとで torii を使っていたなら、それは「Personal Use」で、ライセンスがずっと許してきた範囲です。違いは、いま組織内の本番に交渉なしで入れられること、企業アカウントから貢献できること、OSS でフィルタしていた一覧に出ること。' },
          { kind: 'h', text: '変わらないもの' },
          { kind: 'p', text: 'gitorii-cloud は引き続きこのラインの収益モデルです。統一 CI/CD、集中スナップショット、ランナーフリート管理、エンタープライズ統合 — それらはすべて Svitrio の上にオーケストレートするプロプライエタリ層に住んでいます。バイナリは意図的にオープンにしてあり、採用に摩擦をなくします; 組織が「私が使う」から「集中インフラとして使う」に進んだとき、cloud が自然な次の一歩として現れます。' },
          { kind: 'h', text: '商標' },
          { kind: 'p', text: 'Torii と Gitorii の名前は引き続き私の商標です。README に明示的に書きました: コードは再配布されてよく、フォークも存在してよいが、それを Torii と名乗ってはいけません。ブランドに重みが乗る前に名前を食い荒らす「リブランドされた商用フォーク」を防ぐためです。' },
          { kind: 'h', text: '貢献の仕方' },
          { kind: 'p', text: 'プルリクエストは Developer Certificate of Origin 1.1 のもとで。コミットメッセージの末尾に git commit -s か手動の sign-off で署名するだけ。CLA なし、追加の摩擦なし。法的な姿勢を保ちながら、すべての PR を交渉に変えずに済みます。' },
          { kind: 'h', text: '今日の技術ノート (v0.9.1)' },
          { kind: 'p', text: '同じ日、ビルドを rustc 1.94.0 にピンしていた rust-toolchain.toml を外せました。これは russh が引いていた暗号チェーンでの rustc 1.95 の ICE を避けるため 3 月から置いてあったものです。アップストリームが落ち着きました: russh 0.61.1、ed25519 / signature / pkcs8 / spki / password-hash / ml-kem が RC を抜け、ssh-key が内部フォークを抜けました。安定版 rustc でビルドがクリーンに通り、追加の nasm も古いツールチェーンも不要です。新規ユーザーは cargo install gitorii --locked だけで済みます。' },
          { kind: 'h', text: 'これからの方向' },
          { kind: 'p', text: '今後数ヶ月: 構造化されたドキュメント (README のドキュメントは良いが docs/ の負債が積み上がっています)、テストの増強、CLI の安定性契約の確定。v1.0 は 2026 年 9〜10 月の現実的な地平にあります — コードベースは 0.x という番号が示唆するよりすでに成熟しており、残るのはハードニングとドキュメントの作業であって大きな機能ではありません。' }
        ]
      },
      {
        id: 'svitrio-gate-go-billing',
        title: 'Svitrio + gate-go — 本番で動く最初のスキーマ',
        excerpt: 'gate-go の Go エミッタが svitrio/billing で本番に入りました。コア 5 型 (customer、plan、subscription、invoice、event) の struct + scan + CRUD が billing.gate から生成されます。手で保つ LOC: 1248 → 469、−62%。schema-as-source-of-truth の賭けに対する初のクロスリポ検証。',
        body: [
          { kind: 'p', text: '昨日、何ヶ月もかけて温めてきたマイルストーンが閉じました: Svitrio の billing モジュールが、中央 5 テーブルの struct とコア store を手で保つのをやめました。それらはすべて、gate-go の Go エミッタを介して go generate 時に billing.gate から生成されるようになります。' },
          { kind: 'h', text: '生成されるもの' },
          { kind: 'p', text: '中央 5 型 — customer、plan、subscription、invoice、event — は、その struct、scan ヘルパー、scoped CRUD (project_id で自動フィルタされるもの全部) が billing_generated.go に出力されます。実際の定義は pkg/module/billing/billing.gate に住み、struct 名は @go_name、テナント分離は @scoped(project_id)、型付き enum (SubscriptionStatus、InvoiceStatus など) は @go_type で表現されます。' },
          { kind: 'h', text: '行数への効果' },
          { kind: 'p', text: 'この 5 テーブルで手で保っていた LOC: 1248 → 469、−62%。生成された 947 行はスキーマの所有になり、変更ごとに再生成されます。「単にコードが減った」のではなく、5 つの密結合した Go ファイルを行き来する代わりに、宣言的ファイル一つの編集で変わるコードになったということです。' },
          { kind: 'h', text: 'なぜ重要か' },
          { kind: 'p', text: '何ヶ月も schema-as-source-of-truth の賭けを本番の硬い証拠なしに擁護してきました。このコミットがその最初です。二つのリポをまたぎます: gate-go (エミッタ) と svitrio (実際のコンシューマ)。宣言されたスキーマと行を書くハンドラの間のどんな乖離も go build で焼き切られます; .gate ファイルに加えたフィールドは何も触らずに struct に現れます。' },
          { kind: 'h', text: 'これを強いた gate-go のリリース' },
          { kind: 'p', text: 'エミッタは 5 月にはこれに対応できていませんでした。billing が必要としたものに直接応答して、5 つのバージョンが出ました: v0.3 で @go_name、StoreType、慣用的な NotFoundError; v0.4 で JSONType と --only / --output フラグ (同じパッケージ内で生成と手書きを混在させるため); v0.5 で enum 用の @go_type と型付きスライス; v0.6 で CreateValidation と CreateDefaults (必須フィールドと EUR / month / active のようなデフォルト); v0.6.2 で UpdateX datetime patch コード生成へのピンポイント修正。UpdateEvent datetime のバグ (v0.7 で修正) は後から再生成しました。' },
          { kind: 'h', text: '難しい方: ai_provider' },
          { kind: 'p', text: '今日、AI モジュールの ai_provider テーブルに同じパターンを試しました。これは生成器が表現できない不変条件を持っています: 「プロジェクトごとにデフォルトプロバイダはちょうど一つ」。Create や Update は書き込み前に COUNT + cross-row clearDefault が必要です。v0.8 エミッタの --store-ops で read と delete のみを生成 (--store-ops=get,list,delete) し、Create / Update は生成された struct に対して手書きで残しました。LOC: 308 → 245、−21%。この控えめな勾配が期待値です: 不変条件の多いロジックは重く、節約幅にそれが現れます。' },
          { kind: 'h', text: 'これからの方向' },
          { kind: 'p', text: '移行すべきモジュールが 4 つ残ります: system_auth、opsettings、usage、webhooks。Content はスキーマバージョン間の JSONMap マイグレーションのため最も複雑なロジックを持ちます。Translations は些細です。戦略は一つずつモジュールを噛みこなし、実使用の圧力に次の gate-go リリースを語らせること。エミッタが今日存在するのは billing が必要としたからで、誰かがロードマップを描いたからではありません。' }
        ]
      },
      {
        id: 'gitorii-pipelines',
        title: 'Gitorii 0.7 — CLI からの pipeline、job、package、release',
        excerpt: '0.7 ラインは CI のギャップを閉じます: torii pipeline / job / package / release、すべて --remote によるマルチプラットフォーム対応。昨日のリリースパイプラインは誰も触らずに end-to-end で走り切りました。',
        body: [
          { kind: 'p', text: '0.7 ラインは一つのことに集中しています: Gitorii が remote まわりのすべてを単独でこなせるようにすること。git の plumbing だけではなく。0.6 までは、失敗した pipeline を retry するためにブラウザのタブを開く必要があったし、job ログを見るのも、リリース失敗後の package registry の掃除もそうでした。0.7.11 がそのギャップを埋めます。' },
          { kind: 'h', text: 'torii pipeline' },
          { kind: 'p', text: '0.7.7 で torii pipeline — list, cancel, retry, delete — が GitLab と GitHub の両 API 上に導入されました。私が日常的に使う動詞です: release タグが pipeline を発火し、その pipeline が torii pipeline list にステータス付きで現れ、何かを後押しする必要があれば retry / cancel をターミナルから出ずに実行できます。' },
          { kind: 'h', text: 'torii job' },
          { kind: 'p', text: '0.7.10 はさらに一段深いところへ — torii job — list, log, retry, cancel, artifacts, erase。log は単一 job の出力をそのままターミナルへ流し、artifacts は job が生成したものをダウンロードし、retry は pipeline 全体ではなく個別 job を再起動します。「より深く潜る」というパターンはどこでも同じです: pipeline が全体ビュー、job が個別セル。' },
          { kind: 'h', text: 'torii package と torii release' },
          { kind: 'p', text: '同じリリースで torii package (list, files, delete — 現状は GitLab のみ) と torii release (list, show, edit, delete) が両バックエンドに着地しました。CLI からリリースノートを編集できるという小さな機能は意外と効きます: リリースを切ったあとに body を直したいと気づいたら、Web UI をクリックして回らずに一発のコマンドで直せます。' },
          { kind: 'h', text: '--remote NAME' },
          { kind: 'p', text: '0.7.11 で --remote NAME フラグが各 CI コマンドに追加され、GitLab と GitHub の両方へ push するリポでも決定的なターゲットを指定できるようになりました。指定がなければ CLI はデフォルトの push remote を使い、指定すれば「github ミラーの pipeline をリストして、そのあと gitlab のあの pipeline をキャンセル」のように言えます。同じ発想の TUI ハブが 0.7.12 のテーマです。' },
          { kind: 'h', text: '昨日' },
          { kind: 'p', text: '昨日は長い一日でした。0.7.10 のリリースパイプラインがセルフホストランナー上で何時間も失敗し続けていました — Arch + rustc 1.94 + glibc の組み合わせが gitlab.com のランナーとは違う挙動をして、ほぼ十三時間追い回したあげく、正しい解決策は「そのピースのセルフホストをやめて gitlab.com に走らせる」ことだと気づきました。それが片付くと、0.7.10、0.7.11、進行中の 0.7.12 のパイプラインがすべて夜のあいだクリーンに走り切りました — release、tag、crates.io への公開、github ミラー、package のアップロード、すべて私が何もせずに。end-to-end として初めての経験です。' },
          { kind: 'h', text: 'インストール上の注意' },
          { kind: 'p', text: 'インストールする方への一言: SSH トランスポートはいまだに -rc な暗号系クレートをいくつか引きずります (russh + rsa/sec1/elliptic-curve のチェーン)。なので cargo install --locked gitorii が推奨形式です。--locked なしだと新しい解決で未検証の rc パッチを拾ってしまうことがあります。0.8.0 ラインはこのツリー全体を取り除くために SSH トランスポートを書き直す予定です。' },
          { kind: 'h', text: 'これからの方向' },
          { kind: 'p', text: '0.7.12 は CI 表面の TUI 側を仕上げています: remote ごとのタブを持つ Platform ハブと、CLI 側のファンアウト用 --remote all。0.7.13 では汎用のプラグイン検出メカニズム (PATH 上の torii-<verb> バイナリ、git-lfs と同じパターン) を追加し、コア binary を肥大化させずに表面を伸ばせるようにします。0.8.0 は戦略的マイルストーン: プラットフォームを第一級市民にすることと、SSH トランスポートの書き直しです。' }
        ]
      },
      {
        id: 'svitrio',
        title: 'Svitrio — オペレータコンソール',
        excerpt: 'Svitrio についての最初の記事: あなたが出荷するすべての SaaS に向けるセルフホスト可能な管理画面 — コンテンツ、メンバー、課金、プラグイン。Syrakon で開発。Gate によるスキーマ・アズ・コード。今週はオペレータスコープが着地しました: クロステナントのユーザー、セッション、マジックリンクのログ、テナントごとのブランディング。',
        body: [
          { kind: 'p', text: 'Svitrio について公の場で書くのはこれが初めてなので、まず一段落のスケッチ、そして今週実際に出荷されたものを。' },
          { kind: 'h', text: 'Svitrio とは' },
          { kind: 'p', text: 'Svitrio はマルチテナント SaaS のためのセルフホスト可能なオペレータコンソールです。短く言えば: 私が出荷する小さなプロダクトはどれも、結局同じ脇役ツール一式を育てることになります — コンテンツ表面、人を招き入れる手段、課金する手段、テナントごとに任意モジュールを on/off する手段。Svitrio はその脇役キットを、一度だけ書いたものです。Syrakon (スタジオ) で開発しているもので、paskidev はそれについて書く場所です。' },
          { kind: 'p', text: '内側で、これを「もう一つの CMS」ではなく具体的なものにしているのは二点です。まず、スキーマはコードとして存在します: コンテンツタイプはリポ内の .gate ファイルで宣言され、ブート時に gate-go がパースします。差分とマイグレーションは普通の git アーティファクトで、環境間でドリフトする schema-builder UI ではありません。次に、モジュールは本物の Go パッケージです — Content と Auth がコア、Billing が最初のオプトイン、次に Analytics。無効化されたモジュールは 404 を返し、存在しないモジュールと区別できません。' },
          { kind: 'p', text: 'ライセンスは今日は BSL 1.1、八年後に自動で Apache 2.0。v1 は 2026 年 7 月予定。' },
          { kind: 'h', text: 'オペレータスコープ' },
          { kind: 'p', text: '今週、管理画面の二つ目のスコープが着地しました。これまで Svitrio はプロジェクトスコープ (一テナントの編集作業) と胚芽期のオペレータセクションを持っていました。今週から /operator/ は本物の表面になりました: 編集する人ではなく、プラットフォームを運用する人のためのクロステナントなダッシュボードです。' },
          { kind: 'h', text: '出荷されたもの' },
          { kind: 'p', text: 'ユーザーとセッション: どのテナントにでも一度でもサインインしたすべてのアカウントを、ユーザーごとの詳細カード、パース済み user-agent、プレゼンスドット、他セッションを取り消すアクション付きで表示します。その上に KPI フィルタとメール検索。マジックリンクのログも同じ KPI 処理付き。グローバル設定は密度の高い行レイアウトで編集可能 — 実質キー・バリューのものに対してカードを積み上げるのは無意味だからです。クロステナントのアクティビティフィード、モジュールカタログ (どのテナントがどのプラグインを on にしているか)、システムヘルス、Webhook 配信ログ。' },
          { kind: 'p', text: 'ブランディングもオペレータスコープに移り、Plugin Manager と並びました: テナントごとのロゴ、名前、アクセントカラー、favicon、テーマ化されたログインページ、そしてテナントが有料プランでオフにできる小さな「Powered by Svitrio」バッジ。ブランディングを Plugin Manager の隣に置く理由は、両方ともオペレータの判断であって編集者の判断ではないからです — プラットフォームを運用する人が、各テナントの見た目と、どのモジュールを on にできるかを決めます。' },
          { kind: 'h', text: '効いた修正' },
          { kind: 'p', text: '言及に値する小さな二点: 並行ライター下での SQLITE_BUSY が手なずけられました (デフォルト DB は SQLite で、オペレータスコープの負荷では実際に感じます)。そしてサイドバーのレイアウトがようやくプロジェクトスイッチャーと喧嘩をやめました (いまは flex の兄弟として配置されており、スクロールコンテナの中の sticky ではありません)。' },
          { kind: 'h', text: 'これからの方向' },
          { kind: 'p', text: '次は: Insights モジュールが Billing と並ぶ二つ目のファーストパーティ・プラグインとしてリリースされました — 同じ Plugin Manager のフローに表示されるテナント別の分析。そのあと、今週始まった API リクエストのトラッキングが独立したチャートメトリクスになり、オペレータの統計はプラットフォーム別の内訳テーブルを得ます。七月の v1 は依然としてオペレータ表面を閉じることが目的で、モジュールを増やすことではありません — モジュールは背骨が固まったあとならいつでも着地できます。' }
        ]
      },
      {
        id: 'gitorii-0-5',
        title: 'Gitorii 0.5 — プライベート無視オーバーレイ、宣言的ゲート、引き締まった CLI',
        excerpt: '0.1 以来最大のリリース: マシン専用の .toriignore.local オーバーレイ、宣言的な [secrets]/[size]/[hooks] ゲート、アップデート通知、そして整理されたコマンド表面。',
        body: [
          { kind: 'p', text: '0.5 は最初のリリース以来、最も大きな更新です。中心にあるのは、無視ルールと保存前ゲートを「平坦な glob のリスト」ではなく、形のある設定として扱うこと、そして各開発者にプライベートなオーバーレイを与え、マシン固有のルールを公開リポから外せるようにすることです。' },
          { kind: 'h', text: 'プライベートオーバーレイ: .toriignore.local' },
          { kind: 'p', text: '新しいファイル .toriignore.local は .toriignore の隣に置かれますが、コミットされません。Gitorii が自動で gitignore し、実行時に公開ファイルの上にマージします。ローカルでより厳しいサイズ制限は公開設定を上書きするので、チーム全体に押し付けることなく、個人のより厳格なポリシーを保てます。' },
          { kind: 'p', text: 'ユースケースは具体的です: 自分のマシンには、特定の正規表現に一致するものは保存させない、あるいは特定のフォルダで 100 KB を超えるファイルをブロックさせたい。共有の .toriignore を汚さずに。' },
          { kind: 'h', text: 'torii ignore add | secret | list' },
          { kind: 'p', text: '無視ファイルを手で編集するのは、一日に十回もやるまでは平気です。新しい "torii ignore" コマンド群は CLI からルールを管理します: 通常の glob には add、機密パターンには secret、マージ後のルール一式を表示するには list。secret サブコマンドはデフォルトで .local ファイルに書き込むので、recon の餌になるパターンを公開するには明示的に --public が必要で、書き込み前に警告を出します。' },
          { kind: 'h', text: '宣言的ゲート' },
          { kind: 'p', text: '.toriignore に新しく構造化された 3 つのセクションが入りました: カスタム正規表現の秘密ルール用 [secrets]、パスごとのサイズ制限用 [size]、保存前および同期前のゲートとして実行されるシェルコマンド用 [hooks]。保存前パイプライン全体が宣言的になり、別の設定ファイルや裏の shell hook 配線は不要です。API キーや JWT を捕まえる同じスキャナを、gitorii をフォークせずにリポ単位で拡張できます。' },
          { kind: 'h', text: 'アップデート通知' },
          { kind: 'p', text: 'CLI も TUI も crates.io を確認して新しいバージョンがあればバナーを出します。TUI ではヘッダー、CLI では次回実行時に表示。無視できるくらい控えめで、見逃さない程度に目立つ。' },
          { kind: 'h', text: '引き締まったコマンド表面' },
          { kind: 'p', text: 'blame、scan、cherry-pick はトップレベルに昇格しました — 二階層下にあるには使う頻度が高すぎます。ls、unstage、repo はより一般的なグループのサブコマンドに降格。mirror primary と replica は単一の mirror インターフェースに統合され、どのサブコマンドにどの動詞が住んでいるかを覚える必要がなくなりました。' },
          { kind: 'h', text: '修正' },
          { kind: 'p', text: '長く我慢していたエッジケースが多数着地: pull のブランチ処理、remote link、unstage、rebase --root、history rewrite 後の amend、branch --orphan、save のフラグ組み合わせなど。ほとんどは小さなバグでしたが、0.5 はクリーンアップリリースでもあります。' },
          { kind: 'h', text: '今後' },
          { kind: 'p', text: '0.6 はエディタ側を押し進める予定です: LSP 風の統合で、保存イベントの前にエディタ内に直接、シークレットスキャナとゲートエンジンを表示する。.toriignore の宣言的フォーマットがその基盤です。' }
        ]
      },
      {
        id: 'cv-generator',
        title: 'CV Generator — ライブプレビュー、ニューモーフィック、マルチCV',
        excerpt: 'React + FastAPI で書いた CV エディタ。ドラッグ&ドロップ、ニューモーフィックパレット、動的な narrow/wide/full レイアウト、マルチCVテンプレート、Chromium ヘッドレス PDF 出力。',
        body: [
          { kind: 'p', text: 'コードと同じように反復できる CV が欲しかった: ライブプレビュー、バージョン管理、データとしてのレイアウト。既存のジェネレータはテンプレートに閉じ込めるか、構造をドロップゾーンの裏に隠すか、複数の CV を並行して持たせてくれない。だから自分で書いた。' },
          { kind: 'h', text: 'スタック' },
          { kind: 'p', text: 'エディタは React + Vite (dnd-kit でドラッグ&ドロップ)。バックエンドは FastAPI + SQLAlchemy + SQLite。Pyppeteer がヘッドレス Chromium を駆動して PDF を生成。フロントは vite.config の薄い /api プロキシ経由でバックと話す。' },
          { kind: 'h', text: 'マルチCV' },
          { kind: 'p', text: '各 CV は SQLite の 1 行で、セクション (個人、連絡先、言語、ソフト/テクニカルスキル、経験+ブレット、教育、認定、プロジェクト) は外部キーで結ばれた別テーブル、加えて 3 つの JSON カラム: layout、palette、typography。上部のセレクタで作成・複製・保存・削除ができ、最後の変更から 2 秒で自動保存。' },
          { kind: 'h', text: '動的レイアウト' },
          { kind: 'p', text: '各セクションは幅を宣言する — narrow (230px)、wide (1fr)、full — レンダラーは隣接セクションを自動でペアにする: narrow + wide で 2 カラムグリッド、wide が 2 つなら別々の行、full は全幅。セクション単位のフラグ ("alone"、"align"、"shadow") が自動ペアリングを壊さずにエスケープを与える。' },
          { kind: 'h', text: 'ニューモーフィックパレット' },
          { kind: 'p', text: 'パレットエディタは 6 色 (背景、テキスト 3 段階、アクセント、日付) を露出し、背景の明度から inset/outset シャドウを導出する。結果はやわらかく少し触感のあるルックで、PDF にもきれいに印刷される。' },
          { kind: 'h', text: 'PDF 出力' },
          { kind: 'p', text: 'フロントには /print ルートがあり、現在の CV を window.__CV_PRINT__ から読む。バックがヘッドレス Chromium でそのルートを開き、ペイントを待って A4 PDF をバイナリで返す。ユーザーが見ているのと同じ DOM、別テンプレートエンジンなし。' },
          { kind: 'h', text: 'undo/redo + json io' },
          { kind: 'p', text: 'Ctrl+Z / Ctrl+Shift+Z は CV を切り替えるとリセットされる 50 ステップのインメモリ履歴を辿る。JSON のインポート/エクスポートはクリーンダンプ (DB id なし)、なので任意のテキストエディタで CV を編集して読み戻せる。' },
          { kind: 'h', text: 'これからの方向' },
          { kind: 'p', text: '次: 本格的なテンプレートマーケットプレース、ロケール対応の日付フォーマット、Claude API による AI 補助のブレット、そして LaTeX へのエクスポート。' }
        ]
      },
      {
        id: 'building-paskidev',
        title: 'paskidev.com を作る',
        excerpt: '宇宙のふりをするランディングページ。ルーティングなし、スクロールなし、ページなし — ただ話しかけられる一枚のキャンバス。',
        body: [
          { kind: 'p', text: 'ふつうのポートフォリオは欲しくありませんでした。「ここをクリックしてプロフィール、あそこをクリックしてプロジェクト」という発想は、誰も頼んでいない小さな博物館のように感じます。だから逆をやりました — 一ページ、一つの宇宙、ナビゲーションなし。' },
          { kind: 'p', text: '到着するのは手続き的に生成された太陽系。単独星、連星、三重星 — ときには中性子星が粒子ジェットを噴き、ときには星雲が背景に漂います。リロードのたびに違う空。それがすべての要点です。サイトそのものがプロジェクトです。' },
          { kind: 'h', text: 'コンソール' },
          { kind: 'p', text: '宇宙の下にはガラスブラーのコンソールがあります。キーを押し「system tertiary」「comet」「regenerate」と打てば — 世界が再構成されます。小さな宇宙に話しかけているような感覚。これを作った瞬間、サイトは「ウェブサイト」であることをやめ、自分が本当に使いたい何かになりました。' },
          { kind: 'h', text: 'ドロワー' },
          { kind: 'p', text: '私について、プロジェクト、開発ログ — すりガラスのドロワーとして右からスライドして入ってきます。ページを離れず、ルーターも、ルート遷移も、ローディング状態もありません。読んでいる間も宇宙はずっと回り続けています。' },
          { kind: 'h', text: 'なぜ' },
          { kind: 'p', text: 'ほとんどの個人サイトは名前だけ差し替えたテンプレートだからです。これは場所です。ここに来てくれたなら、覚えていてほしいのは空とコマンドを打つ感覚 — パララックス写真のヒーローセクションではなく。' }
        ]
      },
      {
        id: 'gitorii',
        title: 'Gitorii — 人間中心の Git クライアント',
        excerpt: '簡素化された動詞、組み込みのシークレットスキャナ、スナップショット、マルチプラットフォームミラーリングを備えた Rust 製 Git クライアント。',
        body: [
          { kind: 'p', text: 'Git は素晴らしくて残酷です。データモデルは優雅ですが、ポーセリンは化石博物館です: 30年分の蓄積されたコマンド、その半分はシステムの間違ったレイヤーから命名されています。Gitorii はそのすべての前にまともなフロントエンドを置こうとする試みで、Rust で書かれ、実際に使う動詞に焦点を当てています。' },
          { kind: 'h', text: '簡素化されたコマンド' },
          { kind: 'p', text: 'ほとんどのワークフローは少数の意図に集約されます — save、sync、scan、snapshot。Gitorii はそれらをファーストクラスのコマンド (「torii save -am」「torii sync --push」) として公開し、残りは必要なときだけ見えるサブコマンドに押し込みます。CLI は人がやることを中心に設計されており、内部配管の名前を中心にはしていません。' },
          { kind: 'h', text: 'コミット前シークレットスキャナ' },
          { kind: 'p', text: 'すべての save の前に staged ファイルのスキャナが走ります。明らかなリーク — API キー、JWT、秘密鍵ブロック — を高速なパターンセットで、誤検知をほとんど出さずに捕まえます。「torii scan」で必要に応じて手動実行もでき、CI のスモークテストとして使っています。' },
          { kind: 'h', text: 'スナップショット' },
          { kind: 'p', text: 'ローカルスナップショットはインデックスにもリモートにも触れない作業中の保存です。リベース中の状態をブックマークしたり、破壊的操作の前に印を付けたりするのに便利です。復元は単一コマンドで、コミット履歴を汚しません。' },
          { kind: 'h', text: 'マルチプラットフォームミラーリング' },
          { kind: 'p', text: '単一の「torii mirror」で GitHub、GitLab、Codeberg、任意のプライベートリモートに同時にプッシュできます。私はオープンソースを複数プラットフォームで公開するのがデフォルトで、これですべてのリポジトリで同じシェルスクリプトを書かずに済みました。' },
          { kind: 'h', text: 'tui' },
          { kind: 'p', text: '対話的なトリアージのための ratatui ベースのフル TUI (「torii tui」) もあります — ステージング、ログ走査、diff の検査、ブランチ操作 — すべてのフラグをタイプするのが意味をなさなくなったときに。' },
          { kind: 'h', text: '今後の方向' },
          { kind: 'p', text: '現在 v0.3.1。次のマイルストーンは、より豊かな履歴書き換えツール、エディタ向けの LSP スタイル統合、そしてシークレットスキャナ周りのより良いフックでチームがフォークなしにルールセットを拡張できるようにすることです。' }
        ]
      },
      {
        id: 'gate',
        title: 'Gate — VCS ワークフロー自動化のための DSL',
        excerpt: 'タスク、依存関係、並列実行を中心に組まれた小さく読みやすい言語で Makefile と CI/CD YAML を置き換える。',
        body: [
          { kind: 'p', text: '私が触るプロジェクトはどれも結局、Makefile、justfile、いくつかのシェルスクリプト、CI YAML を生やし、すべてが異なる方言でほぼ同じことをしています。Gate は、これらのワークフローをローカルでも CI でも同じ構文で一度だけ記述することだけを仕事にする小さな DSL です。' },
          { kind: 'h', text: 'スクリプトではなくタスクグラフ' },
          { kind: 'p', text: 'Gate ファイルはタスクを明示的な入力、出力、依存関係とともに宣言します。ランタイムは DAG を構築して実行 — つまり独立したタスクは自動的に並列で走り、ひとつの失敗が成功するはずだった作業を巻き込みません。Make 風の脆いタイムスタンプの魔法はなし。依存グラフはデータです。' },
          { kind: 'h', text: 'デフォルトで並列' },
          { kind: 'p', text: '依存を共有しないタスクは並行に実行されます。スケジューラは設定可能な並列数の上限を尊重し、出力をタスクごとにプレフィックス付き・色付きでストリームするので、並列ビルドでもターミナル上では上から下に読めます。' },
          { kind: 'h', text: 'マルチチャネル通知' },
          { kind: 'p', text: '「on success」と「on failure」のフックが Slack、Discord、メール、カスタム webhook を発火できます。長時間のリリースパイプラインを正しいチャネルに表示し続けるのに使っており、もう一つの notify.sh を書く必要はありません。' },
          { kind: 'h', text: 'なぜ DSL で yaml ではないか' },
          { kind: 'p', text: 'YAML は嘘をつきます — 条件、ループ、式が必要になるまでは構造化されているように見えます。そして文字列の中にテンプレートを書くことになります。本物の式、型、そしてまともなエラーを返すパーサを持つ DSL は、私の経験ではトータルでコードが少なく、デバッグが劇的に楽です。' },
          { kind: 'h', text: 'ステータス' },
          { kind: 'p', text: 'crates.io 上の v0.1.0、名前は「gate-lang」。コアスケジューラは安定。タスクと CI 統合の標準ライブラリはまだ拡大中。Gitorii と自然に組み合わさりますが、どんなリポジトリでも動きます。' }
        ]
      }
    ]
  }
}
