export const zh = {
  console: {
    openButton: '打开控制台 (º / `)',
    title: '控制台',
    toggleHint: 'º / ` 切换  ·  esc 关闭',
    placeholder: '输入命令…',
    welcome: 'paskidev 控制台 — 输入 "help" 查看命令',
    help: [
      '命令:',
      '  help               显示此列表',
      '  clear              清空日志',
      '  regenerate | new   生成新随机系统',
      '  system <type>      single | binary | tertiary | random',
      '  comet              立即召唤彗星',
      '  lang <code>        en | es | ja | ca | zh | ar | uk',
      '  status             当前系统信息'
    ],
    apiUnavailable: 'api 不可用',
    regenerated: '系统已重新生成',
    systemSet: '系统类型 → {{type}}',
    systemUnknown: '未知类型: {{type}} (请使用 single|binary|tertiary|random)',
    cometIncoming: '彗星来袭',
    statusSystem: '系统: {{type}}',
    statusPlanets: '行星: {{count}}',
    unknownCommand: '未知命令: {{name}}。输入 "help"。',
    langSet: '语言 → {{lang}}',
    langUnknown: '未知语言: {{code}} (请使用 en|es|ja|ca|zh|ar|uk)'
  },
  stack: {
    builtWith: '技术栈'
  },
  visitors: {
    label: '访客',
    total: '总计',
    today: '今日'
  },
  cookies: {
    message: '本站为记住您的语言偏好使用一个严格必要的 cookie。在您同意的前提下,我们也会加载 Google Analytics 来了解访问情况。',
    accept: '接受分析',
    reject: '拒绝',
    manage: '管理 cookie',
    statusAccepted: '分析已启用',
    statusRejected: '分析已停用',
    revoke: '撤销同意'
  },
  nav: {
    about: '关于我',
    devlog: '开发日志',
    projects: '项目',
    backToDevlog: '← 返回开发日志',
    backToProjects: '← 返回项目',
    viewProject: '查看项目',
    close: '关闭'
  },
  about: {
    body: [
      { kind: 'h', text: 'Pasqual Peñalver Collado' },
      { kind: 'p', text: '常驻巴塞罗那的全栈技术主管。约 5 年经验,专注于高性能 Web 应用、分布式后端、区块链系统以及 AI 驱动的开发流程。' },
      { kind: 'p', text: '我喜欢贴近底层工作 — Rust、Go、Elixir — 并交付有生命力的界面。最近我把时间分给了带领产品工程团队和编写塑造我工作方式的开发者工具。' },
      { kind: 'h', text: '工作经历' },
      { kind: 'list', items: [
        'Toucan.ink — 全栈技术主管 (2022–2026)',
        'Biorem — 全栈开发者 & 系统管理员 (2024–2025)',
        'Ingelan — IAM 工程师 (2023)',
        'Eurona Istar — 全栈开发者 (2022)',
        'Pukkas — Web 开发者 (2021–2022)'
      ] },
      { kind: 'h', text: '前端' },
      { kind: 'list', items: ['React, Next.js, Astro', 'TypeScript / JavaScript', 'TailwindCSS, Three.js, R3F'] },
      { kind: 'h', text: '后端' },
      { kind: 'list', items: ['Go, Rust, Elixir / Phoenix', 'Python / FastAPI, Node.js', 'C / C++ / C# / .NET'] },
      { kind: 'h', text: '数据 & 基础设施' },
      { kind: 'list', items: ['PostgreSQL, MongoDB, SQL/PLSQL', 'Docker, AWS, GCP, CI/CD', 'PayloadCMS, Directus, Figma', 'REST · SOAP · WebSocket'] },
      { kind: 'h', text: 'ai' },
      { kind: 'list', items: ['Claude API, Claude Code, Ollama', 'Prompt 工程,Agent 工作流'] },
      { kind: 'h', text: '语言' },
      { kind: 'list', items: ['加泰罗尼亚语 (C2)', '西班牙语 (C2)', '英语 (B1)'] },
      { kind: 'h', text: '链接' },
      { kind: 'list', items: [
        { label: 'github.com/PaskiDev', href: 'https://github.com/PaskiDev' },
        { label: 'gitlab.com/PaskiDev', href: 'https://gitlab.com/PaskiDev' },
        { label: 'linkedin.com/in/pasqual-penalver', href: 'https://www.linkedin.com/in/pasqual-penalver/' },
        { label: 'paski@paski.dev', href: 'mailto:paski@paski.dev' }
      ] }
    ]
  },
  projects: {
    empty: '暂无项目。',
    items: [
      {
        id: 'gitorii',
        title: 'Gitorii',
        description: '一款用 Rust 编写的以人为本的 Git 客户端。简化命令、预提交密钥扫描、本地快照、多平台镜像、完整 TUI,以及一流的 CI 命令面 (pipeline / job / package / release)。当前 v0.7.11。',
        tags: ['rust', 'cli', 'tui', 'git', 'ci']
      },
      {
        id: 'gate',
        title: 'Gate',
        description: '用于版本控制工作流自动化的 DSL。以可读的语法替代 Makefile 和 CI/CD YAML。支持并行执行和多渠道通知。v0.1.0。',
        tags: ['rust', 'dsl', 'ci/cd']
      },
      {
        id: 'svitrio',
        title: 'Svitrio',
        description: '面向多租户 SaaS 的可自部署运维控制台,在 Syrakon 工作室打造。一个管理后台搞定你所运营的每个产品的内容、成员、计费和插件。基于 Gate 的 schema-as-code。当前 BSL 1.1,八年后自动转为 Apache 2.0。预发布,v1 计划在 2026 年 7 月。',
        tags: ['go', 'sveltekit', 'multi-tenant', 'schema-as-code']
      },
      {
        id: 'paskidev',
        title: 'paskidev.com',
        description: '本站。一个可以与之对话的 3D 太阳系。程序化生成的星系、玻璃质感控制台、磨砂侧边抽屉 — 全部集中在一个永不重新加载的页面里。',
        tags: ['react', 'three.js', 'r3f', 'vite']
      },
      {
        id: 'cv-generator',
        title: 'CV Generator',
        description: '具有实时预览、多份 CV 管理、新拟物化调色板、动态 narrow/wide/full 布局、拖拽排序及 Chromium 无头 PDF 导出的 CV 编辑器。前端 React + Vite,后端 FastAPI + SQLite。',
        tags: ['react', 'fastapi', 'sqlite', 'pdf']
      }
    ]
  },
  devlog: {
    empty: '尚无记录。',
    entries: [
      {
        id: 'gitorii-pipelines',
        title: 'Gitorii 0.7 — 在 CLI 里完成 pipeline、job、package 和 release',
        excerpt: '0.7 系列补齐了 CI 的缺口: torii pipeline / job / package / release,全部通过 --remote 支持多平台。昨天的发布流水线在没人触碰的情况下端到端跑完。',
        body: [
          { kind: 'p', text: '0.7 系列只盯着一件事: 让 Gitorii 在面对 remote 的所有日常操作时都能独立完成,而不只是 git 的底层管道。直到 0.6,你还得打开浏览器标签去 retry 失败的 pipeline、查看 job 日志,或在一次出错的发布之后清理 package registry。0.7.11 把这个缺口补上了。' },
          { kind: 'h', text: 'torii pipeline' },
          { kind: 'p', text: '0.7.7 引入了 torii pipeline — list、cancel、retry、delete — 同时支持 GitLab 和 GitHub 的 API。这是我每天都在用的动词: 一个 release tag 触发 pipeline,pipeline 带着状态出现在 torii pipeline list 里,需要推一把的时候 retry / cancel 都不用离开终端。' },
          { kind: 'h', text: 'torii job' },
          { kind: 'p', text: '0.7.10 又下沉了一层: torii job — list、log、retry、cancel、artifacts、erase。log 把单个 job 的输出直接流到终端,artifacts 下载 job 生成的产物,retry 重启一个单独的 job(不是整条 pipeline)。"再深入一层" 的模式到处都是: pipeline 给你总览,job 给你具体单元。' },
          { kind: 'h', text: 'torii package 和 torii release' },
          { kind: 'p', text: '同一个版本里也落地了 torii package(list、files、delete — 目前仅 GitLab)和 torii release(list、show、edit、delete),两个后端都有。从 CLI 编辑 release notes 这件事看似很小,实际很关键: 切了 release 后发现 body 要改一下,用一条命令就行,不用在网页上点来点去。' },
          { kind: 'h', text: '--remote NAME' },
          { kind: 'p', text: '0.7.11 给每个 CI 命令加了 --remote NAME 标志,这样同时推到 GitLab 和 GitHub 的仓库就能拿到一个确定性的目标。不指定时,CLI 走默认 push remote;指定后你可以说 "列出 github 镜像上的 pipeline,然后取消 gitlab 上那个"。对应的 TUI hub 是 0.7.12 的主题。' },
          { kind: 'h', text: '昨天' },
          { kind: 'p', text: '昨天是漫长的一天。0.7.10 的发布流水线在自托管 runner 上失败了好几个小时 — Arch + rustc 1.94 + glibc 的组合行为和 gitlab.com 的 runner 不同,我追了将近十三小时才意识到正确的解法是放弃自托管那一段,让 gitlab.com 来跑。修好之后,0.7.10、0.7.11 和进行中的 0.7.12 的流水线整晚跑得干干净净 — release、tag、crates.io 发布、github 镜像、package 上传,全程我没碰任何东西。端到端第一次。' },
          { kind: 'h', text: '安装提醒' },
          { kind: 'p', text: '安装时一个提示: SSH 传输仍然拖着几个 -rc 的密码学 crate(russh + rsa/sec1/elliptic-curve 那条链),所以推荐用 cargo install --locked gitorii。不加 --locked,新的解析可能拉到未经验证的 rc patch。0.8.0 系列将重写 SSH 传输,正是为了把这整棵依赖树清掉。' },
          { kind: 'h', text: '走向' },
          { kind: 'p', text: '0.7.12 正在收尾 CI 命令面的 TUI 部分: 一个 Platform hub,每个 remote 一个 tab,以及 CLI 端用于扇出命令的 --remote all。0.7.13 会加入通用的插件发现机制(PATH 上的 torii-<动词> 二进制,和 git-lfs 一样的模式),这样命令面可以增长而不让核心二进制变胖。0.8.0 是战略性的里程碑: 把平台当作一等公民,以及 SSH 传输的重写。' }
        ]
      },
      {
        id: 'svitrio',
        title: 'Svitrio — 运维控制台',
        excerpt: '关于 Svitrio 的第一篇笔记: 一个可自部署的管理后台,指向你发布的每一个 SaaS — 内容、成员、计费、插件。在 Syrakon 工作室打造。基于 Gate 的 schema-as-code。本周运维 scope 落地: 跨租户的用户、会话、magic-link 日志、按租户的品牌定制。',
        body: [
          { kind: 'p', text: '这是我第一次在公开场合写 Svitrio,所以先用一段做个速写,然后讲本周真正发布了什么。' },
          { kind: 'h', text: 'Svitrio 是什么' },
          { kind: 'p', text: 'Svitrio 是一个面向多租户 SaaS 的可自部署运维控制台。更短的说法是: 我发布的每一个小产品最后都会生出同一套配套工具 — 一个内容界面、一种邀请人的方式、一种收费的方式、一种按租户开关可选模块的方式。Svitrio 就是这套配套工具,只写一次。它是我在 Syrakon(工作室)做的东西;paskidev 是我写它的地方。' },
          { kind: 'p', text: '在内部,有两点让它不是 "又一个 CMS"。第一,schema 以代码形式存在: 内容类型在你仓库里的 .gate 文件里声明,由 gate-go 在启动时解析。diff 和迁移都是普通的 git 工件,不是会在不同环境之间漂移的 schema builder UI。第二,模块是真正的 Go 包 — Content 和 Auth 是核心,Billing 是第一个 opt-in,接下来是 Analytics。被禁用的模块返回 404;它和一个不存在的模块毫无区别。' },
          { kind: 'p', text: '许可证今天是 BSL 1.1,八年后自动转为 Apache 2.0。v1 计划在 2026 年 7 月。' },
          { kind: 'h', text: '运维 scope' },
          { kind: 'p', text: '本周管理后台的第二个 scope 落地了。在此之前,Svitrio 有一个按项目的 scope(单个租户的编辑工作)和一个雏形的运维区域。从本周开始,/operator/ 变成了一个真正的命令面: 给运营平台的人而不是编辑内容的人用的跨租户仪表盘。' },
          { kind: 'h', text: '本周发布' },
          { kind: 'p', text: '用户与会话: 任何曾经登录过任意租户的账户都在这里,每个用户都有详情卡片,带解析后的 user-agent、在线状态点、撤销其他会话的操作。上面是 KPI 过滤器和按邮箱搜索。Magic-link 日志享有相同的 KPI 处理。可编辑的全局设置以紧凑的行布局呈现,因为对一些本质上就是 key-value 的东西堆叠卡片没有意义。跨租户的活动流、模块目录(哪个租户开了哪些插件)、系统健康度和 webhook 投递日志。' },
          { kind: 'p', text: '品牌定制也搬到了运维 scope,和插件管理器放在一起: 按租户的 logo、名称、强调色、favicon、带主题的登录页,以及一个小小的 "Powered by Svitrio" 徽章,租户在付费计划下可以关掉。把品牌定制放在插件管理器旁边的原因是: 两者都是运维者的决定,不是编辑者的决定 — 运营平台的人决定每个租户长什么样,以及它可以开哪些模块。' },
          { kind: 'h', text: '关键的修复' },
          { kind: 'p', text: '两件值得一提的小事: 并发写入下的 SQLITE_BUSY 被驯服了(默认 DB 是 SQLite,在运维 scope 的负载下你会真的感到它);侧边栏布局终于不再和项目切换器打架(现在它作为 flex sibling 存在,不是一个塞在滚动容器里的 sticky)。' },
          { kind: 'h', text: '走向' },
          { kind: 'p', text: '接下来: Insights 模块作为 Billing 之后的第二个一方插件发布了 — 按租户的分析,出现在同一个插件管理器流程里。再之后,本周开始的 API 请求追踪会变成它自己的图表指标,运维统计将获得按平台的细分表格。七月的 v1 仍然是关于把运维命令面收尾,而不是增加更多模块 — 只要骨架稳了,模块随时可以落地。' }
        ]
      },
      {
        id: 'gitorii-0-5',
        title: 'Gitorii 0.5 — 私有忽略叠层、声明式门控、更紧凑的 CLI',
        excerpt: '自 0.1 以来最大的版本: 机器私有的 .toriignore.local 叠层、声明式的 [secrets]/[size]/[hooks] 门控、更新提示器,以及收紧的命令面。',
        body: [
          { kind: 'p', text: '0.5 是自第一个版本以来最大的更新。核心是把忽略规则和保存前门控当作有结构的配置 — 不是扁平的 glob 列表 — 并给每个开发者一个私有叠层,把机器本地的规则挡在公共仓库之外。' },
          { kind: 'h', text: '私有叠层: .toriignore.local' },
          { kind: 'p', text: '新文件 .toriignore.local 与 .toriignore 并存,但永远不会被提交。Gitorii 自动 gitignore 它,并在运行时合并到公共文件之上。本地更严格的大小限制覆盖公共设置,所以你可以保留更严格的个人策略而不强加给团队其他人。' },
          { kind: 'p', text: '使用场景很具体: 我希望我的机器拒绝保存匹配自定义正则的任何东西,或在某个文件夹内屏蔽超过 100 KB 的文件,而不污染所有人都拉取的共享 .toriignore。' },
          { kind: 'h', text: 'torii ignore add | secret | list' },
          { kind: 'p', text: '手动编辑忽略文件没问题,直到你一天做十次。新的 "torii ignore" 命令组从 CLI 管理规则: add 用于普通 glob,secret 用于敏感模式,list 显示合并后的规则集。secret 子命令默认写入 .local 文件,所以你必须用 --public 显式选择把会成为侦察诱饵的模式公开 — 写入前会打印警告。' },
          { kind: 'h', text: '声明式门控' },
          { kind: 'p', text: '.toriignore 文件现在多了三个结构化的小节: [secrets] 用于自定义正则秘密规则,[size] 用于按路径的大小限制,[hooks] 用于作为保存前或同步前门控运行的 shell 命令。整个保存前流水线现在都是声明式的 — 没有隐藏的 shell hook 接线,没有独立的配置文件。捕获 API key 和 JWT 的同一扫描器,可以在仓库范围内扩展而无需 fork gitorii。' },
          { kind: 'h', text: '更新提示器' },
          { kind: 'p', text: 'CLI 和 TUI 都会查询 crates.io 检查新版本并显示横幅。TUI 把它放在头部,CLI 在下次运行时打印。安静到可以忽略,显著到能让你真正注意到升级。' },
          { kind: 'h', text: '更紧凑的命令面' },
          { kind: 'p', text: '我把 blame、scan 和 cherry-pick 提升到顶级命令 — 它们使用得太频繁,不该住在两层之下。ls、unstage 和 repo 被降级为更通用组的子命令。mirror primary 和 replica 整合到单一的 mirror 面下,这样我就不必记住哪个动词住在哪个子命令里。' },
          { kind: 'h', text: '修复' },
          { kind: 'p', text: '一堆我容忍已久的边缘情况终于落地: pull 分支处理、remote link、unstage、rebase --root、history rewrite 之后的 amend、branch --orphan,以及更多 save 标志组合。大多数是我一直忍受的小 bug;0.5 也是一次清理版本。' },
          { kind: 'h', text: '走向何方' },
          { kind: 'p', text: '0.6 将向编辑器侧推进: 一个类 LSP 的集成,让秘密扫描器和门控引擎在保存事件之前直接出现在你的编辑器里。.toriignore 的声明式格式就是它的基础。' }
        ]
      },
      {
        id: 'cv-generator',
        title: 'CV Generator — 实时预览、新拟物、多份 CV',
        excerpt: '一个用 React + FastAPI 写的 CV 编辑器,支持拖拽、新拟物调色板、动态 narrow/wide/full 布局、多份 CV 模板和 Chromium 无头 PDF 导出。',
        body: [
          { kind: 'p', text: '我想要一份能像迭代代码一样迭代的 CV: 实时预览、版本控制、把布局当数据。现有的生成器要么把你锁进模板,要么把结构藏在拖放区后面,要么不让你并行维护多份 CV。所以我自己写了一个。' },
          { kind: 'h', text: '技术栈' },
          { kind: 'p', text: '编辑器用 React + Vite (拖拽用 dnd-kit)。后端是 FastAPI + SQLAlchemy + SQLite。Pyppeteer 驱动无头 Chromium 生成 PDF。前端通过 vite.config 里一个轻量的 /api 代理与后端通信。' },
          { kind: 'h', text: '多份 CV' },
          { kind: 'p', text: '每份 CV 是 SQLite 中的一行,各个分块 (个人、联系方式、语言、软/技术技能、经历+要点、教育、证书、项目) 是用外键关联的独立表,再加上三列 JSON: layout、palette、typography。顶部选择器可创建、复制、保存、删除;最后一次改动 2 秒后自动保存。' },
          { kind: 'h', text: '动态布局' },
          { kind: 'p', text: '每个分块声明宽度 — narrow (230px)、wide (1fr) 或 full — 渲染器自动配对相邻分块: narrow + wide 形成两列网格;两个 wide 各占一行;full 占满整宽。逐分块的标志 ("alone"、"align"、"shadow") 在不破坏自动配对的前提下提供逃逸阀。' },
          { kind: 'h', text: '新拟物调色板' },
          { kind: 'p', text: '调色板编辑器暴露六种颜色 (背景、三档文本、强调色、日期),并根据背景亮度推导 inset/outset 阴影。结果是柔和、略带触感的外观,打印成 PDF 也依然干净。' },
          { kind: 'h', text: 'PDF 导出' },
          { kind: 'p', text: '前端有一个 /print 路由,从 window.__CV_PRINT__ 读取当前 CV。后端用无头 Chromium 打开该路由,等待绘制完成,直接把 A4 PDF 作为二进制响应返回。和用户看到的是同一个 DOM,无需另外的模板引擎。' },
          { kind: 'h', text: 'undo/redo + json io' },
          { kind: 'p', text: 'Ctrl+Z / Ctrl+Shift+Z 在切换 CV 时重置的 50 步内存历史中前后移动。JSON 导入/导出是干净的转储 (无数据库 id),所以你可以在任何文本编辑器里手动编辑一份 CV 再加载回来。' },
          { kind: 'h', text: '未来方向' },
          { kind: 'p', text: '下一步: 真正的模板市场、按 locale 的日期格式、由 Claude API 辅助的要点写作,以及为坚持要的人提供 LaTeX 导出路径。' }
        ]
      },
      {
        id: 'building-paskidev',
        title: '构建 paskidev.com',
        excerpt: '一个伪装成宇宙的着陆页。无路由、无滚动、无页面 — 只有一个可以与之对话的画布。',
        body: [
          { kind: 'p', text: '我从来不想要一个普通的作品集。「点这里看简介,点那里看项目」的设计让我感觉像没人要求的小博物馆。所以我做了相反的事 — 一个页面、一个宇宙、没有导航。' },
          { kind: 'p', text: '你降落在一个程序化生成的太阳系。单星、双星、三星 — 有时是一颗喷射粒子流的中性子星,有时是飘在背景中的星云。每次刷新都是不同的天空。这就是全部的意义。网站本身就是这个项目。' },
          { kind: 'h', text: '控制台' },
          { kind: 'p', text: '宇宙下方有一个玻璃模糊的控制台。按一个键,输入 "system tertiary"、"comet"、"regenerate" — 世界就会重组。感觉像在与一个微型宇宙对话。把它做出来的那一刻,这个网站不再是「一个网站」,而成了我真正想用的东西。' },
          { kind: 'h', text: '抽屉' },
          { kind: 'p', text: '关于我、项目、开发日志 — 它们以磨砂玻璃抽屉的形式从右侧滑入,从不离开页面。没有路由,没有路由间过渡,没有加载状态。无论你在读什么,宇宙都在身后继续转动。' },
          { kind: 'h', text: '为什么这么做' },
          { kind: 'p', text: '因为大多数个人网站都是改了名字的模板。这个是一个地方。如果你来到这里,我希望你记住的是天空和打字这件事 — 而不是带视差照片的英雄区。' }
        ]
      },
      {
        id: 'gitorii',
        title: 'Gitorii — 以人为本的 Git 客户端',
        excerpt: '一款用 Rust 编写的 Git 客户端,具有简化的动词、内置密钥扫描器、快照和多平台镜像。',
        body: [
          { kind: 'p', text: 'Git 既出色又残酷。数据模型很优雅,但其上层界面是一座化石博物馆:三十年累积的命令,一半都按错误的系统层命名。Gitorii 是我尝试在所有这一切前面放一个清醒前端的努力,用 Rust 编写,聚焦在你真正会用到的动词上。' },
          { kind: 'h', text: '简化命令' },
          { kind: 'p', text: '大多数工作流可以归结为少数几个意图 — save、sync、scan、snapshot。Gitorii 把它们作为一等公民命令暴露 ("torii save -am"、"torii sync --push"),其余部分则推到只在需要时才会看到的子命令里。CLI 围绕人们的实际行为设计,而不是围绕底层管道恰好怎么命名。' },
          { kind: 'h', text: '预提交密钥扫描' },
          { kind: 'p', text: '每次 save 之前会运行一个 staged 文件扫描器。它使用一组快速、误报极低的模式捕获明显的泄露 — API 密钥、JWT、私钥块。也可以通过 "torii scan" 按需运行,我把它当作 CI 的烟雾测试。' },
          { kind: 'h', text: '快照' },
          { kind: 'p', text: '本地快照是不会触碰索引或远端的进行中保存。在 rebase 中或破坏性操作前想标记一个状态时很有用。恢复只需一条命令,且不会污染提交历史。' },
          { kind: 'h', text: '多平台镜像' },
          { kind: 'p', text: '一条 "torii mirror" 同时推送到 GitHub、GitLab、Codeberg 以及任何私有远端。我默认在多个平台开源,这让我不必在每个仓库里都写同一段 shell 脚本。' },
          { kind: 'h', text: 'tui' },
          { kind: 'p', text: '还有一个完整的基于 ratatui 的 TUI ("torii tui") 用于交互式整理 — 暂存、日志浏览、diff 检查、分支操作 — 当一个一个敲 flag 已经没有意义时。' },
          { kind: 'h', text: '未来方向' },
          { kind: 'p', text: '当前 v0.3.1。下一里程碑是更丰富的历史重写工具、面向编辑器的 LSP 风格集成,以及围绕密钥扫描器的更好钩子,让团队无需 fork 就能扩展规则集。' }
        ]
      },
      {
        id: 'gate',
        title: 'Gate — 用于 VCS 工作流自动化的 DSL',
        excerpt: '用一种围绕任务、依赖和并行执行构建的小型可读语言替代 Makefile 和 CI/CD YAML。',
        body: [
          { kind: 'p', text: '我接触的每个项目最终都会长出一个 Makefile、一个 justfile、几个 shell 脚本和一份 CI YAML,它们都在用不同方言做大致相同的事。Gate 是一个小型 DSL,它的唯一任务就是用同一种语法在本地和 CI 中只描述一次这些工作流。' },
          { kind: 'h', text: '任务图,而非脚本' },
          { kind: 'p', text: '一个 Gate 文件用显式的输入、输出和依赖声明任务。运行时会构建一个 DAG 并执行它 — 因此独立任务自动并行运行,而单个失败不会拖垮本应成功的工作。没有 Make 风格脆弱的时间戳魔法;依赖图就是数据。' },
          { kind: 'h', text: '默认并行' },
          { kind: 'p', text: '没有共享依赖的任务会并发运行。调度器尊重可配置的并发上限,并按任务流式输出,带前缀和颜色,这样并行构建在你的终端里仍然可以从上到下阅读。' },
          { kind: 'h', text: '多渠道通知' },
          { kind: 'p', text: '"on success" 和 "on failure" 钩子可以触发到 Slack、Discord、邮件或自定义 webhook。我用它把长时间运行的发布流水线在正确的频道里持续可见,而不必再写一个 notify.sh。' },
          { kind: 'h', text: '为什么是 DSL 而不是 yaml' },
          { kind: 'p', text: 'YAML 在说谎 — 它看起来是结构化的,直到你需要条件、循环或表达式。然后你就会在字符串里写模板。一个具有真正表达式、类型,并且解析器会给出像样错误的 DSL,以我的经验来说,总体代码更少,调试也明显更轻松。' },
          { kind: 'h', text: '状态' },
          { kind: 'p', text: '在 crates.io 上以 "gate-lang" 名称发布 v0.1.0。核心调度器已经稳定;任务和 CI 集成的标准库还在扩展中。它与 Gitorii 自然契合,但适用于任何仓库。' }
        ]
      }
    ]
  }
}
