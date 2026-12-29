/**
 * Portfolio Data — Ahmed Ammar (@byahmadammar)
 * Public repo URLs, release versions, licenses, interfaces, and upstream PR links
 * match the live GitHub repositories. XPS Command Center stays private with null URLs.
 */

export const SITE_PROFILE = {
  handle: "byahmadammar",
  githubUrl: "https://github.com/byahmadammar",
  scoopBucketUrl: "https://github.com/byahmadammar/scoop-bucket",
  xUrl: "https://x.com/byahmadammar",
  scoopCommand: "scoop bucket add byahmadammar https://github.com/byahmadammar/scoop-bucket",
  name: {
    en: "Ahmed Ammar",
    ar: "أحمد عمار",
  },
  role: {
    en: "High-School Student",
    ar: "طالب ثانوي",
  },
  location: {
    en: "Egypt",
    ar: "مصر",
  },
};

export const PROJECT_CATEGORIES = [
  { id: "all", en: "All", ar: "الكل" },
  { id: "security", en: "Security", ar: "الأمان" },
  { id: "systems", en: "Systems & Windows", ar: "أنظمة Windows" },
  { id: "devtools", en: "CLI & Packages", ar: "أدوات وحزم" },
];

export const PROJECTS = [
  {
    id: "aegisfiles",
    index: "01",
    name: "AegisFiles",
    featured: true,
    ogImage: "assets/og-aegisfiles.png",
    category: "systems",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/aegisfiles",
    repoUrl: "https://github.com/byahmadammar/aegisfiles",
    releasesUrl: "https://github.com/byahmadammar/aegisfiles/releases/latest",
    license: "MIT",
    primaryLanguage: "Rust",
    stackLine: "Rust · GPUI / D3D11 · MIT · v1.3.2",
    installSnippet: "scoop bucket add byahmadammar https://github.com/byahmadammar/scoop-bucket && scoop install aegisfiles",
    runSnippet: "aegisfiles --ce-doctor",
    status: {
      en: "v1.3.2",
      ar: "v1.3.2",
      tone: "signal",
    },
    shortDesc: {
      en: "Portable Win11 file manager with Arabic RTL and crash recovery",
      ar: "مدير ملفات محمول لنظام Windows 11 مع العربية RTL وسجلات استرداد",
    },
    tagline: {
      en: "Browse Windows 11 drives and archives in a portable file manager with Everything search and Arabic RTL.",
      ar: "تصفّح الأقراص والأرشيفات على Windows 11 بمدير ملفات محمول يدعم بحث Everything والعربية RTL.",
    },
    problemSolved: {
      en: "A portable Windows 11 file manager built on gelenmedya/rustyfiles. I added Everything search, Arabic RTL, crash-recovery journals, SHA-256 checks, and a read-only MCP server.",
      ar: "مدير ملفات محمول لنظام Windows 11 مبني على gelenmedya/rustyfiles. أضفت له بحث Everything، والواجهة العربية RTL، وسجلات استرداد بعد الأعطال، وفحص SHA-256، وخادم MCP للقراءة فقط.",
    },
    caseStudy: {
      evidence: {
        en: "v1.3.2 · Static CRT · 0 Registry writes · .rnj v2 recovery",
        ar: "v1.3.2 · Static CRT · بدون كتابة في Registry · استرداد .rnj v2",
      },
      problem: {
        en: "File Explorer is slow at whole-drive search, spreads its settings across the Registry and %APPDATA%, and can leave a batch rename half done if it gets interrupted.",
        ar: "مستكشف Windows بطيء في البحث على القرص كله، ويفرّق إعداداته بين Registry و %APPDATA%، ولو انقطعت إعادة تسمية مجموعة ملفات قد يتركها ناقصة.",
      },
      contribution: {
        en: "I started from Özer Güzel's MIT-licensed gelenmedya/rustyfiles and ported 11 of its fixes. On top of that I added a portable mode, Everything search over WM_COPYDATA, Arabic search normalization, recovery journals, SHA-256 sidecar checks, --ce-doctor, and a read-only MCP server.",
        ar: "بدأت من كود Özer Güzel في gelenmedya/rustyfiles (رخصة MIT) ونقلت منه 11 إصلاحًا. بعدها أضفت الوضع المحمول، وبحث Everything عبر WM_COPYDATA، وبحث عربي يتجاهل اختلاف الهمزات، وسجلات الاسترداد، وفحص ملفات SHA-256، وأمر --ce-doctor، وخادم MCP للقراءة فقط.",
      },
      decision: {
        en: "Built with a static CRT, so the portable build writes nothing to the Registry: config and journals sit next to the .exe. Ctrl+Z undo checks the open file handle before restoring anything, and F2 rename strips stray BiDi marks from Arabic names.",
        ar: "مبني بخيار Static-CRT، فالنسخة المحمولة لا تكتب أي شيء في Registry، والإعدادات والسجلات تبقى بجانب ملف .exe. التراجع عبر Ctrl+Z يتأكد من هوية الملف المفتوح قبل أي استرجاع، وF2 يحذف علامات BiDi الزائدة من الأسماء العربية.",
      },
      upstreamCredit: {
        repo: "gelenmedya/rustyfiles",
        url: "https://github.com/gelenmedya/rustyfiles",
        en: "Built on Özer Güzel's MIT-licensed codebase (11 ported fixes; 3 of my fixes merged upstream):",
        ar: "مبني على كود Özer Güzel برخصة MIT (نقلت 11 إصلاحًا منه ودُمجت 3 من إصلاحاتي فيه):",
      },
    },
    summary: {
      en: "Built on gelenmedya/rustyfiles. One portable Windows 11 build that keeps its settings and journals next to the .exe and never writes to the Registry or %APPDATA%.",
      ar: "مبني على gelenmedya/rustyfiles. نسخة محمولة لنظام Windows 11 تحفظ إعداداتها وسجلاتها بجانب البرنامج، ولا تكتب أي شيء في Registry أو %APPDATA%.",
    },
    highlights: {
      en: [
        "Everything search over WM_COPYDATA, with a built-in fallback when Everything isn't running",
        "Arabic RTL layout. Search treats أ/إ/آ as ا, ة as ه, and ى as ي, and F2 strips stray BiDi marks",
        "Crash-safe journals for batch rename (.rnj v2) and copy/move (.jrn), plus Ctrl+Z undo that checks the file handle first",
        "Streaming SHA-256 sidecar checks, a read-only --ce-doctor report, and a read-only MCP server with 3 tools",
      ],
      ar: [
        "بحث عبر Everything باستخدام WM_COPYDATA، وبحث داخلي بديل لو Everything لا يعمل",
        "واجهة عربية RTL، والبحث يعامل أ/إ/آ كأنها ا، وة كأنها ه، وى كأنها ي، وF2 يحذف علامات BiDi الزائدة",
        "سجلات تتحمّل الأعطال لإعادة التسمية الجماعية (.rnj v2) وللنسخ والنقل (.jrn)، وتراجع Ctrl+Z يتأكد من الملف المفتوح أولًا",
        "فحص ملفات SHA-256 أثناء القراءة، وتقرير --ce-doctor للقراءة فقط، وخادم MCP للقراءة فقط فيه 3 أدوات",
      ],
    },
    architectureNote: {
      en: "Ported 11 security, crash, and RTL fixes from rustyfiles v1.3.2 to v1.3.4, added --ce-doctor, and ship releases through Scoop.",
      ar: "نقلت 11 إصلاحًا للأمان والأعطال و RTL من إصدارات rustyfiles من v1.3.2 إلى v1.3.4، وأضفت أمر --ce-doctor، وأنشر الإصدارات عبر Scoop.",
    },
    tags: [
      { en: "Rust", ar: "Rust", isTech: true },
      { en: "GPUI / D3D11", ar: "GPUI / D3D11", isTech: true },
      { en: "Win32 IPC", ar: "Win32 IPC", isTech: true },
      { en: "Arabic RTL", ar: "دعم العربية RTL", isTech: false },
    ],
    mcpTools: ["search_everything", "ce_doctor", "verify_sha256"],
    facts: {
      platform: { en: "Windows 10/11 (x64)", ar: "نظام Windows 10/11 (x64)" },
      interface: { en: "GPUI Desktop, CLI, MCP", ar: "واجهة GPUI · سطر أوامر · MCP" },
      distribution: { en: "Portable ZIP, Scoop", ar: "ملف ZIP محمول · Scoop" },
      safety: { en: "Portable Mode, Read-Only MCP", ar: "وضع محمول · MCP للقراءة فقط" },
    },
  },
  {
    id: "buildreap",
    index: "02",
    name: "BuildReap",
    featured: true,
    ogImage: "assets/og-buildreap.png",
    category: "devtools",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/buildreap",
    repoUrl: "https://github.com/byahmadammar/buildreap",
    releasesUrl: "https://github.com/byahmadammar/buildreap/releases/latest",
    license: "MIT",
    primaryLanguage: "Rust",
    stackLine: "Rust · egui + ratatui · MIT · v1.1.0",
    installSnippet: "scoop bucket add byahmadammar https://github.com/byahmadammar/scoop-bucket && scoop install buildreap",
    runSnippet: "buildreap scan --html report.html",
    status: {
      en: "v1.1.0",
      ar: "v1.1.0",
      tone: "signal",
    },
    shortDesc: {
      en: "Build-folder and local AI cache cleaner for Windows (77 rules)",
      ar: "تنظيف مجلدات البناء وكاش نماذج AI على Windows (77 قاعدة)",
    },
    tagline: {
      en: "Reclaim disk space from stale build folders and local AI caches without touching active Git work.",
      ar: "استعد مساحة القرص من مجلدات البناء القديمة وكاش نماذج AI بدون لمس مشاريع Git النشطة.",
    },
    problemSolved: {
      en: "One portable Windows binary with a desktop app in English and Arabic, a TUI, a CLI, and an MCP server. It finds stale build folders and AI caches using 77 rules.",
      ar: "ملف محمول واحد لنظام Windows فيه واجهة سطح مكتب بالعربية والإنجليزية، وواجهة TUI، و CLI، وخادم MCP. يجد مجلدات البناء القديمة وكاش AI عبر 77 قاعدة.",
    },
    caseStudy: {
      evidence: {
        en: "v1.1.0 · 77 rules · hardlink-aware sizes · SHA-256 plans",
        ar: "v1.1.0 · 77 قاعدة · حساب الروابط الصلبة · خطط SHA-256",
      },
      problem: {
        en: "Old target/, node_modules, .venv, and model caches fill an SSD fast. Simple cleaners can delete uncommitted Git work or count pnpm hardlinks twice.",
        ar: "مجلدات target/ و node_modules و .venv وكاش النماذج تملأ قرص SSD بسرعة. وأدوات التنظيف البسيطة قد تحذف تعديلات Git لم تُحفظ بعد، أو تحسب روابط pnpm الصلبة مرتين.",
      },
      contribution: {
        en: "I wrote one static-CRT Rust binary with four front ends: an egui desktop app in English and Arabic, a ratatui TUI, a clap CLI, and a stdio MCP server.",
        ar: "كتبت ملفًا واحدًا بلغة Rust (Static-CRT) له أربع واجهات: تطبيق egui بالعربية والإنجليزية، وواجهة ratatui، و CLI عبر clap، وخادم MCP عبر stdio.",
      },
      decision: {
        en: "Sizes come from GetCompressedFileSizeW and file IDs, so a hardlinked file counts once. Dirty Git repos and files held open (found through Restart Manager) are skipped. Deleting needs a SHA-256 signed dry-run plan, and file IDs are checked again right before each delete.",
        ar: "يحسب الأحجام عبر GetCompressedFileSizeW وهوية الملف، فالملف المربوط برابط Hardlink يُحسب مرة واحدة. يتخطى مستودعات Git التي فيها تعديلات والملفات المفتوحة (عبر Restart Manager). والحذف يحتاج خطة Dry-Run موقّعة عبر SHA-256، مع فحص هوية كل ملف مرة أخرى قبل حذفه مباشرة.",
      },
    },
    summary: {
      en: "Shows what a cleanup would really free on NTFS, skips projects you're still working on, and only deletes from a signed dry-run plan.",
      ar: "يوضّح المساحة التي سيوفّرها التنظيف فعلًا على NTFS، ويتخطى المشاريع التي ما زلت تعمل عليها، ولا يحذف إلا من خطة Dry-Run موقّعة.",
    },
    highlights: {
      en: [
        "77 rules: build outputs (target/, node_modules, .venv), package caches, and local AI caches (Hugging Face, Ollama, LM Studio, PyTorch)",
        "Real on-disk sizes from GetCompressedFileSizeW and file IDs, so pnpm hardlinks aren't counted twice",
        "Skips dirty Git repos, files held open (Restart Manager), and paths pinned in keep_list.json",
        "SHA-256 signed dry-run plans, file-ID rechecks before delete, and guards against following NTFS junctions",
      ],
      ar: [
        "77 قاعدة: مخرجات البناء (target/ و node_modules و .venv)، وكاش الحزم، وكاش نماذج AI المحلية (Hugging Face و Ollama و LM Studio و PyTorch)",
        "الحجم الحقيقي على القرص عبر GetCompressedFileSizeW وهوية الملف، فروابط pnpm الصلبة لا تُحسب مرتين",
        "يتخطى مستودعات Git التي فيها تعديلات، والملفات المفتوحة (Restart Manager)، والمسارات المثبّتة في keep_list.json",
        "خطط Dry-Run موقّعة عبر SHA-256، وفحص هوية الملف مرة أخرى قبل الحذف، وحماية من الدخول في وصلات NTFS Junction",
      ],
    },
    architectureNote: {
      en: "Ships as one portable .exe on GitHub Releases and Scoop. buildreap scan --html writes a report you can share, and --redact-paths hides your paths.",
      ar: "ملف .exe محمول واحد على GitHub Releases و Scoop. الأمر buildreap scan --html يكتب تقريرًا يمكن مشاركته، و --redact-paths يخفي مساراتك.",
    },
    tags: [
      { en: "Rust", ar: "Rust", isTech: true },
      { en: "Win32 / NTFS", ar: "Win32 / NTFS", isTech: true },
      { en: "egui + ratatui", ar: "egui + ratatui", isTech: true },
      { en: "SHA-256 Plans", ar: "خطط SHA-256", isTech: false },
    ],
    mcpTools: ["scan_developer_bloat", "preview_cleanup_plan", "reclaim_approved_plan"],
    facts: {
      platform: { en: "Windows (x64)", ar: "نظام Windows (x64)" },
      interface: { en: "egui GUI, TUI, CLI, MCP", ar: "واجهة egui · TUI · CLI · MCP" },
      distribution: { en: "Portable .exe, Scoop", ar: "ملف محمول .exe · Scoop" },
      safety: { en: "Signed SHA-256 plans, TOCTOU checks", ar: "خطط SHA-256 موقّعة · فحص TOCTOU" },
    },
  },
  {
    id: "agentscrub",
    index: "03",
    name: "AgentScrub",
    featured: true,
    ogImage: "assets/og-agentscrub.png",
    category: "devtools",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/agentscrub",
    repoUrl: "https://github.com/byahmadammar/agentscrub",
    releasesUrl: null,
    license: "MIT",
    primaryLanguage: "Rust",
    stackLine: "Rust · CLI + MCP stdio · MIT",
    installSnippet: "git clone https://github.com/byahmadammar/agentscrub.git && cd agentscrub && cargo install --path .",
    runSnippet: "cargo test 2>&1 | agentscrub --stats --summary-footer",
    status: {
      en: "MIT",
      ar: "MIT",
      tone: "signal",
    },
    shortDesc: {
      en: "Terminal log compressor and secret redactor for coding agents",
      ar: "ضغط سجلات الطرفية وإخفاء الأسرار لوكلاء البرمجة",
    },
    tagline: {
      en: "Strip ANSI noise and redact leaked secrets from build logs before a coding agent reads them.",
      ar: "احذف ضوضاء ANSI وأخفِ الأسرار المتسربة من سجلات البناء قبل إرسالها لوكيل البرمجة.",
    },
    problemSolved: {
      en: "A Rust CLI and optional MCP server that cleans terminal output before a coding agent reads it. It drops ANSI noise and repeats, keeps compiler errors, and redacts secrets. The README example goes from 248 lines to 15.",
      ar: "أداة CLI بلغة Rust مع خادم MCP اختياري، تنظّف مخرجات الطرفية قبل أن يقرأها وكيل البرمجة. تحذف ضوضاء ANSI والتكرار، وتُبقي أخطاء البناء، وتخفي الأسرار. مثال README ينزل من 248 سطرًا إلى 15.",
    },
    caseStudy: {
      evidence: {
        en: "README example · 248 -> 15 lines (-97.1% tokens) · 2 secrets redacted",
        ar: "مثال README · 248 ← 15 سطرًا (-97.1% توكنات) · إخفاء سرّين",
      },
      problem: {
        en: "Coding agents run cargo, npm, pytest, and docker all day. The output burns context on progress bars and can leak API keys or database URLs printed to stdout.",
        ar: "وكيل البرمجة يشغّل cargo و npm و pytest و docker طوال الوقت. شرائط التقدم تملأ نافذة السياق، وأي مفتاح API أو رابط قاعدة بيانات يُطبع في المخرجات قد يتسرّب.",
      },
      contribution: {
        en: "I wrote a cross-platform Rust CLI with no runtime dependencies, plus an optional stdio MCP server (scrub_log, scrub_file, analyze_secrets, and an opt-in run_and_scrub).",
        ar: "كتبت أداة CLI بلغة Rust تعمل على كل الأنظمة بدون أي اعتماديات وقت التشغيل، ومعها خادم MCP اختياري عبر stdio (scrub_log و scrub_file و analyze_secrets، و run_and_scrub لو فعّلته).",
      },
      decision: {
        en: "The crate uses #![forbid(unsafe_code)]. Compiler errors and stack traces are pinned before dedup, so they survive. Stats go to stderr only, and the MCP server can't run commands unless you pass --allow-exec.",
        ar: "الكود كله تحت #![forbid(unsafe_code)]. أخطاء البناء و Stack Trace تُثبَّت قبل حذف التكرار فلا تضيع. الإحصاءات تُطبع على stderr فقط، وخادم MCP لا ينفّذ أوامر إلا لو مرّرت --allow-exec.",
      },
    },
    summary: {
      en: "Sits in a pipe between your build tools and a coding agent and cuts the log down to the lines that explain what failed.",
      ar: "يعمل داخل أنبوب الأوامر (pipe) بين أدوات البناء ووكيل البرمجة، ويختصر السجل إلى الأسطر التي تشرح سبب الفشل.",
    },
    highlights: {
      en: [
        "Strips ANSI codes, \\r redraws, spinners, and repeated INFO lines, and keeps compiler errors and stack traces",
        "Redacts API keys, database URL passwords, JWTs, PEM blocks, and emails with 25+ rules plus an entropy check",
        "README example: 248 lines down to 15, about 9,908 tokens down to 290 (-97.1%), 2 secrets redacted",
        "#![forbid(unsafe_code)], no runtime dependencies, and an optional stdio MCP server (agentscrub mcp)",
      ],
      ar: [
        "يحذف رموز ANSI وإعادة الرسم عبر \\r ومؤشرات التحميل وأسطر INFO المتكررة، ويُبقي أخطاء البناء و Stack Trace",
        "يخفي مفاتيح API وكلمات مرور روابط قواعد البيانات و JWT و PEM والإيميلات عبر أكثر من 25 قاعدة وفحص Entropy",
        "مثال README: من 248 سطرًا إلى 15، ومن حوالي 9,908 توكن إلى 290 (-97.1%)، مع إخفاء سرّين",
        "الكود تحت #![forbid(unsafe_code)] وبدون اعتماديات وقت التشغيل، وخادم MCP اختياري بالأمر agentscrub mcp",
      ],
    },
    architectureNote: {
      en: "Runs on Windows, macOS, and Linux with Claude Code, Codex, Cursor, Aider, Antigravity, and Copilot CLI. No daemon, no background service.",
      ar: "يعمل على Windows و macOS و Linux مع Claude Code و Codex و Cursor و Aider و Antigravity و Copilot CLI، بدون أي خدمة في الخلفية.",
    },
    tags: [
      { en: "Rust", ar: "Rust", isTech: true },
      { en: "forbid(unsafe_code)", ar: "forbid(unsafe_code)", isTech: true },
      { en: "MCP stdio", ar: "MCP stdio", isTech: true },
      { en: "Secret Redaction", ar: "إخفاء الأسرار", isTech: false },
    ],
    mcpTools: ["scrub_log", "scrub_file", "analyze_secrets", "run_and_scrub"],
    facts: {
      platform: { en: "Windows, macOS, Linux", ar: "أنظمة Windows و macOS و Linux" },
      interface: { en: "Cross-Platform CLI, MCP stdio", ar: "سطر أوامر متعدد المنصات · MCP stdio" },
      distribution: { en: "Open Source, MIT", ar: "مفتوح المصدر · MIT" },
      safety: { en: "forbid(unsafe_code), Opt-In Exec", ar: "منع unsafe_code · تنفيذ اختياري" },
    },
  },
  {
    id: "clipaegis",
    index: "04",
    name: "ClipAegis",
    featured: true,
    ogImage: "assets/og-clipaegis.png",
    category: "security",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/clipaegis",
    repoUrl: "https://github.com/byahmadammar/clipaegis",
    releasesUrl: "https://github.com/byahmadammar/clipaegis/releases/latest",
    license: "MIT",
    primaryLanguage: "Rust",
    stackLine: "Rust · DPAPI + AES-256-GCM · MIT · v1.1.0",
    installSnippet: "scoop bucket add byahmadammar https://github.com/byahmadammar/scoop-bucket && scoop install clipaegis",
    runSnippet: "clipaegis mcp",
    status: { en: "v1.1.0", ar: "v1.1.0", tone: "signal" },
    shortDesc: {
      en: "DPAPI + AES-256-GCM Windows clipboard vault and secret filter",
      ar: "خزنة حافظة مشفرة لنظام Windows بتشفير DPAPI و AES-256-GCM",
    },
    tagline: {
      en: "Keep copied API keys off disk while encrypting the rest of your Windows clipboard history locally.",
      ar: "امنع حفظ مفاتيح API المنسوخة على القرص وشفّر باقي سجل الحافظة محليًا على Windows.",
    },
    problemSolved: {
      en: "Encrypted clipboard history for Windows. 65 secret rules run in memory, so a copied key never reaches disk. It also has offline OCR, a panic wipe, and an MCP server that only returns redacted text.",
      ar: "سجل حافظة مشفّر لنظام Windows. 65 قاعدة للأسرار تعمل في الذاكرة، فأي مفتاح تنسخه لا يصل للقرص. وفيه OCR بدون إنترنت، ومسح طارئ، وخادم MCP لا يرجع إلا نصًا محجوب الأسرار.",
    },
    caseStudy: {
      evidence: {
        en: "v1.1.0 · 65 DFA rules · 9.52 ms Panic Wipe · 78 tests",
        ar: "v1.1.0 · 65 قاعدة DFA · مسح طارئ 9.52 ms · 78 اختبارًا",
      },
      problem: {
        en: "Most clipboard managers store copied API keys, tokens, and passwords in plaintext SQLite files or sync them to the cloud.",
        ar: "أغلب برامج الحافظة تحفظ مفاتيح API والتوكنات وكلمات المرور كنص عادي في SQLite أو ترفعها للسحابة.",
      },
      contribution: {
        en: "I wrote one portable Rust binary with an Alt+V quick-paste HUD, an English/Arabic egui window, a CLI, offline WinRT OCR, and a stdio MCP server that redacts before it answers. 78 automated tests cover it.",
        ar: "كتبت ملفًا محمولًا واحدًا بلغة Rust فيه قائمة لصق سريع عبر Alt+V، ونافذة egui بالعربية والإنجليزية، و CLI، و WinRT OCR بدون إنترنت، وخادم MCP يحجب الأسرار قبل الرد. وعليه 78 اختبارًا آليًا.",
      },
      decision: {
        en: "Each clip is checked in RAM against 65 DFA rules plus Luhn and BIP-39 before anything is saved. The vault uses DPAPI and AES-256-GCM, key buffers are zeroed after use, writes go through atomic MoveFileExW, and Windows 11 clipboard exclusion flags are respected.",
        ar: "كل نسخة تُفحص في الذاكرة على 65 قاعدة DFA مع Luhn و BIP-39 قبل حفظ أي شيء. الخزنة تستخدم DPAPI و AES-256-GCM، والمفاتيح تُصفَّر من الذاكرة بعد الاستخدام، والحفظ يتم دفعة واحدة عبر MoveFileExW، مع احترام استثناءات الحافظة في Windows 11.",
      },
    },
    summary: {
      en: "Checks every copy in memory so secrets never touch disk. Everything else goes into an encrypted local vault you can search offline or let a coding agent read through redacted MCP.",
      ar: "يفحص كل ما تنسخه في الذاكرة فلا يصل أي سر للقرص. والباقي يدخل خزنة محلية مشفّرة تبحث فيها بدون إنترنت، أو يقرؤها وكيل البرمجة عبر MCP بعد حجب الأسرار.",
    },
    highlights: {
      en: [
        "65 DFA rules plus Luhn, BIP-39, and URL-auth checks run in RAM. Blocked secrets never hit disk and clear after 30s",
        "Portable vault with DPAPI (CryptProtectData) and AES-256-GCM, zeroed key buffers, and atomic MoveFileExW writes",
        "Offline Windows.Media.Ocr for English and Arabic, a Ctrl+Shift+R paste sanitizer, and a 9.52 ms panic wipe (measured on v1.1.0)",
        "Redacting stdio MCP server with 5 tools. Honors Windows 11 clipboard exclusions and skips password managers",
      ],
      ar: [
        "65 قاعدة DFA مع فحص Luhn و BIP-39 وروابط الدخول تعمل في الذاكرة. السر المحجوب لا يصل للقرص ويُمسح بعد 30 ثانية",
        "خزنة محمولة بتشفير DPAPI (CryptProtectData) و AES-256-GCM، مع تصفير المفاتيح من الذاكرة وحفظ دفعة واحدة عبر MoveFileExW",
        "OCR بدون إنترنت عبر Windows.Media.Ocr للعربية والإنجليزية، ومنظّف لصق عبر Ctrl+Shift+R، ومسح طارئ في 9.52 ms (مقاس على v1.1.0)",
        "خادم MCP عبر stdio يحجب الأسرار وفيه 5 أدوات، ويحترم استثناءات Windows 11 ويتجاهل برامج كلمات المرور",
      ],
    },
    architectureNote: {
      en: "Everything (the Alt+V HUD, the desktop window, the CLI, OCR, and the MCP server) ships in one portable .exe.",
      ar: "كل شيء (قائمة Alt+V، ونافذة سطح المكتب، و CLI، و OCR، وخادم MCP) في ملف .exe محمول واحد.",
    },
    tags: [
      { en: "Rust", ar: "Rust", isTech: true },
      { en: "DPAPI / AES-GCM", ar: "DPAPI / AES-GCM", isTech: true },
      { en: "WinRT OCR", ar: "WinRT OCR", isTech: true },
    ],
    mcpTools: ["list_recent_clips", "search_clips", "get_clip_redacted", "sanitize_text_for_ai", "vault_security_status"],
    facts: {
      platform: { en: "Windows 11 (x64)", ar: "نظام Windows 11 (x64)" },
      interface: { en: "egui GUI/HUD, CLI, MCP", ar: "واجهة egui · CLI · MCP" },
      distribution: { en: "Portable .exe, Scoop", ar: "ملف محمول .exe · Scoop" },
      safety: { en: "78 Tests, DPAPI + AES-256-GCM", ar: "78 اختبارًا · DPAPI + AES-256-GCM" },
    },
  },
  {
    id: "persistwatch",
    index: "05",
    name: "PersistWatch",
    featured: false,
    category: "security",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/persistwatch",
    repoUrl: "https://github.com/byahmadammar/persistwatch",
    releasesUrl: null,
    license: "MIT",
    primaryLanguage: "Rust",
    stackLine: "Rust · MIT",
    installSnippet: "cargo install --git https://github.com/byahmadammar/persistwatch",
    runSnippet: "persistwatch tui --demo --baseline-demo",
    status: { en: "Public Source", ar: "مفتوح المصدر", tone: "signal" },
    tagline: {
      en: "Read-only Windows startup and persistence auditor",
      ar: "فاحص للقراءة فقط لنقاط التشغيل التلقائي (Persistence) في Windows",
    },
    problemSolved: {
      en: "Audits 7 Windows autostart vectors read-only (KEY_READ) with WinVerifyTrust Authenticode checks, MITRE ATT&CK risk scoring, and baseline drift diffs.",
      ar: "يفحص 7 مسارات للتشغيل التلقائي في Windows بوضع القراءة فقط (KEY_READ) مع فحص توقيعات WinVerifyTrust وتقييم MITRE ATT&CK ورصد التغييرات.",
    },
    summary: {
      en: "Read-only CLI and TUI that lists what starts with Windows across 7 places, checks signatures, scores risk with MITRE ATT&CK, and diffs against a baseline.",
      ar: "أداة CLI و TUI للقراءة فقط تعرض كل ما يشتغل مع Windows من 7 أماكن، وتفحص التوقيعات، وتقيّم الخطر حسب MITRE ATT&CK، وتقارن بحالة أساسية.",
    },
    highlights: {
      en: [
        "7 read-only collectors: Run/RunOnce, pure-Rust .lnk/.url parser, Tasks XML, Services, Winlogon, IFEO, and browser extensions",
        "Win32 WinVerifyTrust and CryptCATAdmin Authenticode checks with streaming SHA-256 hashing",
        "Explainable MITRE ATT&CK risk scoring and schema-versioned baseline drift diffs",
        "Read-only KEY_READ / GENERIC_READ access with --offline-root disk-image auditing and HTML/JSON reports",
      ],
      ar: [
        "7 وحدات فحص للقراءة فقط: Run/RunOnce، ومحلل .lnk/.url بلغة Rust، وملفات المهام XML، والخدمات، و Winlogon، و IFEO، وإضافات المتصفح",
        "فحص التوقيعات الرقمية عبر WinVerifyTrust و CryptCATAdmin مع حساب بصمة SHA-256",
        "تقييم واضح للمخاطر وفق MITRE ATT&CK ورصد التغييرات عن الحالة الأساسية",
        "قراءة فقط (KEY_READ و GENERIC_READ) مع فحص صور الأقراص عبر --offline-root وتقارير HTML و JSON",
      ],
    },
    architectureNote: {
      en: "Supports --offline-root image auditing and --demo mode without running audited binaries or calling mutating SCM/schtasks APIs.",
      ar: "يدعم فحص صور الأقراص عبر --offline-root ووضع --demo بدون تشغيل أي ملف مفحوص أو تعديل خدمات النظام.",
    },
    tags: [
      { en: "Rust", ar: "Rust", isTech: true },
      { en: "WinVerifyTrust", ar: "WinVerifyTrust", isTech: true },
      { en: "MITRE ATT&CK", ar: "MITRE ATT&CK", isTech: true },
    ],
    mcpTools: [],
    facts: {
      platform: { en: "Windows 10/11", ar: "نظام Windows 10/11" },
      interface: { en: "CLI, ratatui TUI, HTML/JSON", ar: "سطر أوامر · ratatui TUI · تقارير" },
      distribution: { en: "Open Source, MIT", ar: "مفتوح المصدر · MIT" },
      safety: { en: "KEY_READ Only, Zero Execution", ar: "KEY_READ فقط · بدون تنفيذ ملفات" },
    },
  },
  {
    id: "netledger",
    index: "06",
    name: "NetLedger",
    featured: false,
    category: "security",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/netledger",
    repoUrl: "https://github.com/byahmadammar/netledger",
    releasesUrl: null,
    license: "MIT",
    primaryLanguage: "Rust",
    stackLine: "Rust · MIT",
    installSnippet: "cargo install --git https://github.com/byahmadammar/netledger",
    runSnippet: "netledger --no-dns watch --json",
    status: { en: "Public Source", ar: "مفتوح المصدر", tone: "signal" },
    tagline: {
      en: "Driverless, read-only Windows outbound connection logger with SQLite baselines",
      ar: "مسجّل للقراءة فقط للاتصالات الصادرة في Windows بدون Kernel Driver مع SQLite",
    },
    problemSolved: {
      en: "Logs outbound Windows TCPv4/TCPv6 sockets via IP Helper APIs without kernel drivers or firewall edits, hashing owning binaries and tracking per-process SQLite WAL baselines.",
      ar: "يسجّل اتصالات TCPv4/TCPv6 الصادرة عبر Windows IP Helper بدون Kernel Driver ولا تعديل للجدار الناري، ويحسب بصمة كل برنامج ويتابع تغييراته في SQLite WAL.",
    },
    summary: {
      en: "Read-only logger for outbound TCP connections on Windows. It ties each one to the program that opened it, hashes that program, and keeps a SQLite baseline. No kernel driver.",
      ar: "يسجّل اتصالات TCP الصادرة على Windows بوضع القراءة فقط، ويربط كل اتصال بالبرنامج الذي فتحه ويحسب بصمته، ويحفظ حالة أساسية في SQLite. بدون Kernel Driver.",
    },
    highlights: {
      en: [
        "No kernel drivers, no packet capture engine, and no firewall or socket edits (never imports SetTcpEntry)",
        "Maps active outbound TCPv4/TCPv6 sockets to owning executables and SHA-256 hashes",
        "Offline-safe WinVerifyTrust checks (WTD_CACHE_ONLY_URL_RETRIEVAL) plus air-gap --no-dns mode",
        "SQLite WAL per-process baseline alerts with a live ratatui TUI and CSV/JSON/NDJSON exports",
      ],
      ar: [
        "بدون Kernel Driver أو التقاط حزم أو تعديل في الجدار الناري (لا يستورد SetTcpEntry أصلًا)",
        "يربط اتصالات TCPv4/TCPv6 الصادرة بالملف التنفيذي المسؤول عنها وبصمة SHA-256",
        "فحص WinVerifyTrust محليًا بدون اتصالات شبكة إضافية، مع وضع --no-dns للعمل المعزول",
        "تنبيهات لكل عملية في SQLite WAL مع واجهة ratatui وتصدير CSV و JSON و NDJSON",
      ],
    },
    architectureNote: {
      en: "Uses PROCESS_QUERY_LIMITED_INFORMATION with a read-only CreateToolhelp32Snapshot fallback for protected/PPL system processes.",
      ar: "يستخدم PROCESS_QUERY_LIMITED_INFORMATION مع بديل للقراءة فقط عبر CreateToolhelp32Snapshot للعمليات المحمية (PPL).",
    },
    tags: [
      { en: "Rust", ar: "Rust", isTech: true },
      { en: "IP Helper API", ar: "IP Helper API", isTech: true },
      { en: "SQLite WAL", ar: "SQLite WAL", isTech: true },
    ],
    mcpTools: [],
    facts: {
      platform: { en: "Windows (x64)", ar: "نظام Windows (x64)" },
      interface: { en: "CLI, ratatui TUI, CSV/JSON", ar: "سطر أوامر · ratatui TUI · تقارير" },
      distribution: { en: "Open Source, MIT", ar: "مفتوح المصدر · MIT" },
      safety: { en: "No Kernel Driver, Read-Only", ar: "بدون Kernel Driver · قراءة فقط" },
    },
  },
  {
    id: "installdiff",
    index: "07",
    name: "InstallDiff",
    featured: false,
    category: "systems",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/installdiff",
    repoUrl: "https://github.com/byahmadammar/installdiff",
    releasesUrl: null,
    license: "MIT",
    primaryLanguage: "Rust",
    stackLine: "Rust · MIT",
    installSnippet: "cargo install --git https://github.com/byahmadammar/installdiff",
    runSnippet: "installdiff watch -- .\\MyAppSetup.exe /S",
    status: { en: "Public Source", ar: "مفتوح المصدر", tone: "signal" },
    tagline: {
      en: "Before/after Windows installer differ and reviewable rollback .reg generator",
      ar: "مقارنة Windows قبل التثبيت وبعده وتوليد ملفات تراجع .reg للمراجعة",
    },
    problemSolved: {
      en: "Snapshots 8 Windows scopes before and after an installer runs, filters OS cache noise (MuiCache, BagMRU), diffs PATH and hosts semantically, and writes reviewable undo .reg scripts.",
      ar: "يقارن 8 أماكن في Windows قبل التثبيت وبعده، ويستبعد ضوضاء النظام المؤقتة (MuiCache و BagMRU)، ويعرض فروق PATH و hosts، ويولّد ملفات .reg للتراجع.",
    },
    summary: {
      en: "Run an installer through it and see what changed in 8 parts of Windows, minus OS cache noise. It also writes an undo .reg file you can read before applying.",
      ar: "شغّل أي برنامج تثبيت من خلاله واعرف ما الذي تغيّر في 8 أماكن من Windows بدون ضوضاء كاش النظام. ويكتب لك ملف .reg للتراجع تقرؤه بنفسك قبل تطبيقه.",
    },
    highlights: {
      en: [
        "Snapshots 8 scopes: Uninstall keys (64/32-bit), services, locale-independent Tasks XML, startup hooks, registry, PATH/env, hosts, and folders",
        "Filters noisy OS caches (MuiCache, BagMRU, UserAssist, RecentDocs) and transient mtime ticks",
        "Semantic PATH and hosts diffing plus reviewable rollback .reg generation",
      ],
      ar: [
        "يفحص 8 أماكن: قائمة البرامج (64/32-bit)، والخدمات، والمهام المجدولة XML، والتشغيل التلقائي، و Registry، و PATH، و hosts، والمجلدات",
        "يستبعد ضوضاء النظام المؤقتة (MuiCache و BagMRU و UserAssist و RecentDocs) وتغيرات الوقت العابرة",
        "مقارنة واضحة لتعديلات PATH و hosts مع توليد ملفات .reg قابلة للمراجعة قبل التطبيق",
      ],
    },
    architectureNote: {
      en: "Supports custom --reg-path recursion limits and --only/--skip scope filters with zero Clippy warnings.",
      ar: "يدعم تحديد عمق فحص Registry عبر --reg-path وتصفية النطاقات عبر --only و --skip بدون تحذيرات Clippy.",
    },
    tags: [
      { en: "Rust 2024", ar: "Rust 2024", isTech: true },
      { en: "Win32 Registry", ar: "Win32 Registry", isTech: true },
      { en: "Undo .reg", ar: "Undo .reg", isTech: true },
    ],
    mcpTools: [],
    facts: {
      platform: { en: "Windows (x64)", ar: "نظام Windows (x64)" },
      interface: { en: "Windows x64 CLI, Undo .reg", ar: "سطر أوامر Windows · ملفات .reg" },
      distribution: { en: "Open Source, MIT", ar: "مفتوح المصدر · MIT" },
      safety: { en: "Read-Only Snapshots, Reviewable .reg", ar: "لقطات قراءة فقط · تراجع قابل للمراجعة" },
    },
  },
  {
    id: "projmedic",
    index: "08",
    name: "ProjMedic",
    featured: false,
    category: "devtools",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/projmedic",
    repoUrl: "https://github.com/byahmadammar/projmedic",
    releasesUrl: null,
    license: "MIT OR Apache-2.0",
    primaryLanguage: "Rust",
    stackLine: "Rust · MIT / Apache-2.0",
    installSnippet: "cargo install --git https://github.com/byahmadammar/projmedic",
    runSnippet: "projmedic inspect MyEdit.prproj --search-dir /media/raid --lang ar",
    status: { en: "Public Source", ar: "مفتوح المصدر", tone: "signal" },
    tagline: {
      en: "Offline Adobe Premiere Pro (.prproj) inspector, relinker, and safe repair tool",
      ar: "فحص وإعادة ربط وإصلاح ملفات Adobe Premiere Pro (.prproj) بدون فتح البرنامج",
    },
    problemSolved: {
      en: "Inspects .prproj XML offline with #![forbid(unsafe_code)], relinks moved footage via partial BLAKE3 hashes, and patches targeted XML byte spans with verified backups and an EN/AR egui GUI.",
      ar: "يفحص ملفات .prproj محليًا بدون unsafe_code، ويعيد ربط اللقطات المنقولة ببصمات BLAKE3 الجزئية، ويعدّل نطاقات XML محددة بالبايت مع نسخ احتياطية وواجهة egui ثنائية اللغة.",
    },
    summary: {
      en: "Opens Premiere Pro .prproj files without Premiere, finds moved or renamed footage by partial BLAKE3 hash, and repairs only the XML bytes it needs to, with a verified backup first.",
      ar: "يفتح ملفات Premiere Pro (.prproj) بدون البرنامج، ويجد اللقطات المنقولة أو التي تغيّر اسمها ببصمة BLAKE3 جزئية، ويصلح أجزاء XML المطلوبة فقط بعد نسخة احتياطية مفحوصة.",
    },
    highlights: {
      en: [
        "Parses gzip and plain .prproj XML offline, normalizing Windows, macOS, Linux, and relative media paths",
        "Parallel relinker (rayon + walkdir) matching moved or renamed footage with partial BLAKE3 hashes",
        "Byte-span XML patching with BLAKE3-verified backups plus an EN/AR RTL egui desktop UI",
      ],
      ar: [
        "يقرأ ملفات .prproj المضغوطة والنصية محليًا، ويوحّد مسارات Windows و macOS و Linux والمسارات النسبية",
        "إعادة ربط سريعة ومتوازية (rayon + walkdir) تطابق اللقطات المنقولة أو المعاد تسميتها ببصمات BLAKE3 الجزئية",
        "تعديل محدد بالبايت مع نسخ احتياطية مفحوصة عبر BLAKE3 وواجهة egui بالعربية RTL والإنجليزية",
      ],
    },
    architectureNote: {
      en: "Leaves untouched Adobe XML verbatim during repair, writes atomically, re-parses to verify, and exports standalone HTML5, Markdown, and JSON reports.",
      ar: "يترك باقي ملف XML كما هو حرفيًا أثناء الإصلاح، ويحفظ بأمان ويعيد القراءة للتحقق، ويصدّر تقارير HTML5 و Markdown و JSON.",
    },
    tags: [
      { en: "Rust 2024", ar: "Rust 2024", isTech: true },
      { en: "BLAKE3", ar: "BLAKE3", isTech: true },
      { en: "egui RTL", ar: "egui RTL", isTech: true },
    ],
    mcpTools: [],
    facts: {
      platform: { en: "Windows, macOS, Linux", ar: "أنظمة Windows و macOS و Linux" },
      interface: { en: "egui GUI (EN/AR), CLI", ar: "واجهة egui ثنائية اللغة · CLI" },
      distribution: { en: "Open Source, MIT / Apache-2.0", ar: "مفتوح المصدر · MIT / Apache-2.0" },
      safety: { en: "forbid(unsafe_code), BLAKE3 Backups", ar: "منع unsafe_code · نسخ احتياطية BLAKE3" },
    },
  },
  {
    id: "scoop-bucket",
    index: "09",
    name: "Scoop Bucket",
    featured: false,
    category: "devtools",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/scoop-bucket",
    repoUrl: "https://github.com/byahmadammar/scoop-bucket",
    releasesUrl: null,
    license: "MIT",
    primaryLanguage: "JSON",
    stackLine: "JSON · Scoop · MIT",
    installSnippet: "scoop bucket add byahmadammar https://github.com/byahmadammar/scoop-bucket",
    runSnippet: "scoop install byahmadammar/aegisfiles byahmadammar/buildreap byahmadammar/clipaegis",
    status: { en: "Active Bucket", ar: "مستودع حزم نشط", tone: "signal" },
    tagline: {
      en: "Windows Scoop bucket with pinned SHA-256 hashes and portable data folders",
      ar: "مستودع Scoop لتثبيت أدواتي المحمولة على Windows ببصمة SHA-256 ثابتة",
    },
    problemSolved: {
      en: "Distributes AegisFiles v1.3.2, BuildReap v1.1.0, and ClipAegis v1.1.0 on Windows with pinned SHA-256 hashes and isolated persistent data\\ folders.",
      ar: "يوزّع AegisFiles v1.3.2 و BuildReap v1.1.0 و ClipAegis v1.1.0 على Windows ببصمات SHA-256 ثابتة ومجلدات data محمولة منفصلة.",
    },
    summary: {
      en: "My Scoop bucket for AegisFiles v1.3.2, BuildReap v1.1.0, and ClipAegis v1.1.0. Hashes are pinned and each tool keeps its own data\\ folder across updates.",
      ar: "مستودع Scoop الخاص بي لتثبيت AegisFiles و BuildReap و ClipAegis. البصمات مثبّتة، وكل أداة تحتفظ بمجلد data الخاص بها بعد التحديث.",
    },
    highlights: {
      en: [
        "Packages AegisFiles v1.3.2, BuildReap v1.1.0, and ClipAegis v1.1.0 for one-command Windows installs",
        "Pins SHA-256 hashes against GitHub Release archives",
        "Keeps portable data\\ folders intact across upgrades without touching the Registry",
      ],
      ar: [
        "يوفّر AegisFiles v1.3.2 و BuildReap v1.1.0 و ClipAegis v1.1.0 للتثبيت بأمر واحد على Windows",
        "يتحقق من بصمة SHA-256 لكل إصدار على GitHub قبل التثبيت",
        "يحافظ على مجلدات data المحمولة عند التحديث بدون كتابة في Registry",
      ],
    },
    architectureNote: {
      en: "Pairs autoupdate manifests with pinned SHA-256 checks and Scoop persist mappings so tools stay portable.",
      ar: "يربط ملفات التحديث التلقائي بفحص SHA-256 وإعدادات persist في Scoop لتبقى كل أداة محمولة.",
    },
    tags: [
      { en: "Scoop", ar: "Scoop", isTech: true },
      { en: "SHA-256", ar: "SHA-256", isTech: true },
    ],
    mcpTools: [],
    facts: {
      platform: { en: "Windows (Scoop)", ar: "نظام Windows (Scoop)" },
      interface: { en: "Scoop CLI Manifests", ar: "ملفات حزم Scoop CLI" },
      distribution: { en: "GitHub Scoop Bucket, MIT", ar: "مستودع Scoop · MIT" },
      safety: { en: "Pinned SHA-256, Isolated Persist", ar: "SHA-256 ثابت · بيانات منفصلة" },
    },
  },
  {
    id: "xps-command-center",
    index: "10",
    name: "XPS Command Center",
    featured: false,
    category: "systems",
    publiclyIndexed: false,
    repoSlug: null,
    repoUrl: null,
    releasesUrl: null,
    license: null,
    primaryLanguage: "Windows",
    stackLine: "Windows · Private",
    installSnippet: null,
    runSnippet: null,
    status: { en: "Private (In Development)", ar: "خاص (قيد التطوير)", tone: "neutral" },
    tagline: {
      en: "Lightweight Windows thermal and power utility for Dell XPS laptops",
      ar: "أداة خفيفة للتحكم في التبريد والطاقة لأجهزة Dell XPS على Windows",
    },
    problemSolved: {
      en: "Private Windows tool I am building for Dell XPS thermal profiles and battery charge limits without heavy OEM background services.",
      ar: "أداة Windows خاصة أعمل عليها حاليًا لتبديل أنماط التبريد وحدود شحن البطارية على Dell XPS بدون خدمات الشركة الخلفية الثقيلة.",
    },
    summary: {
      en: "A Windows utility I'm building for Dell XPS thermal profiles and battery charge limits, without Dell's background services. The repo is still private.",
      ar: "أداة Windows أعمل عليها لأنماط التبريد وحدود شحن البطارية في أجهزة Dell XPS، بدون خدمات Dell التي تعمل في الخلفية. المستودع ما زال خاصًا.",
    },
    highlights: {
      en: [
        "Direct thermal-profile switching, power plan control, and battery charge limits for Dell XPS laptops",
        "Low memory use with zero OEM background telemetry services",
        "In development in a private repository (not published on GitHub yet)",
      ],
      ar: [
        "تحكم مباشر في أنماط التبريد وخطط الطاقة وحدود شحن البطارية لأجهزة Dell XPS",
        "استهلاك خفيف للذاكرة بدون خدمات خلفية أو تتبّع من الشركة المصنّعة",
        "قيد التطوير في مستودع خاص ولم أنشره على GitHub بعد",
      ],
    },
    architectureNote: {
      en: "Still in a private repo and not published on github.com/byahmadammar yet.",
      ar: "المشروع ما زال في مستودع خاص ولم يُنشر على github.com/byahmadammar بعد.",
    },
    tags: [
      { en: "Windows Systems", ar: "أنظمة Windows", isTech: false },
      { en: "Dell XPS", ar: "Dell XPS", isTech: true },
    ],
    mcpTools: [],
    facts: {
      platform: { en: "Windows (Dell XPS)", ar: "نظام Windows (Dell XPS)" },
      interface: { en: "Windows Desktop Utility", ar: "أداة سطح مكتب على Windows" },
      distribution: { en: "Private Repository", ar: "مستودع خاص" },
      safety: { en: "Local-Only", ar: "محلي بالكامل" },
    },
  },
];

export const OSS_FILTERS = [
  { id: "all", en: "All", ar: "الكل" },
  { id: "shipped", en: "Shipped Bug Fixes", ar: "إصلاحات منشورة" },
  { id: "listing", en: "Merged Listings", ar: "إدراجات مدمجة" },
  { id: "open", en: "Open PRs", ar: "طلبات مفتوحة" },
];

export const OSS_GROUPS = [
  {
    id: "rustyfiles",
    statusType: "shipped",
    repository: "gelenmedya/rustyfiles",
    title: {
      en: "Shipped Bug Fixes",
      ar: "إصلاحات أخطاء منشورة",
    },
    repositoryUrl: "https://github.com/gelenmedya/rustyfiles",
    summary: {
      en: "Bug fixes merged into gelenmedya/rustyfiles and shipped in v1.3.1 through v1.3.3.",
      ar: "إصلاحات استقرار وصوت FLAC دُمجت في gelenmedya/rustyfiles ونزلت في الإصدارات v1.3.1 إلى v1.3.3.",
    },
    entries: [
      {
        statusType: "shipped",
        date: "2026-12-22",
        repo: "gelenmedya/rustyfiles",
        version: { en: "v1.3.3", ar: "v1.3.3", isStatus: false },
        prLabel: "PR #4546",
        prUrl: "https://github.com/gelenmedya/rustyfiles/pull/4546",
        releaseUrl: "https://github.com/gelenmedya/rustyfiles/releases/tag/v1.3.3",
        desc: {
          en: "Keep an unreadable bookmarks file intact on the next save instead of overwriting it.",
          ar: "منع الكتابة فوق ملف Bookmarks غير المقروء عند الحفظ التالي حتى لا تضيع البيانات.",
        },
      },
      {
        statusType: "shipped",
        date: "2026-12-20",
        repo: "gelenmedya/rustyfiles",
        version: { en: "v1.3.2", ar: "v1.3.2", isStatus: false },
        prLabel: "PR #4236",
        prUrl: "https://github.com/gelenmedya/rustyfiles/pull/4236",
        releaseUrl: "https://github.com/gelenmedya/rustyfiles/releases/tag/v1.3.2",
        desc: {
          en: "Keep an unreadable tags file from being wiped when a read or parse error occurs.",
          ar: "حماية ملف Tags غير المقروء من المسح لو حدث خطأ أثناء القراءة أو التحليل.",
        },
      },
      {
        statusType: "shipped",
        date: "2026-12-19",
        repo: "gelenmedya/rustyfiles",
        version: { en: "v1.3.1", ar: "v1.3.1", isStatus: false },
        prLabel: "PR #3911",
        prUrl: "https://github.com/gelenmedya/rustyfiles/pull/3911",
        releaseUrl: "https://github.com/gelenmedya/rustyfiles/releases/tag/v1.3.1",
        desc: {
          en: "Fix FLAC audio conversion when the final block has fewer than 16 frames.",
          ar: "إصلاح التحويل لصيغة FLAC عندما تقل آخر كتلة صوتية عن 16 إطارًا.",
        },
      },
    ],
  },
  {
    id: "directory-listings",
    statusType: "listing",
    repository: "Community Directories",
    title: {
      en: "Merged Directory Listings",
      ar: "إدراجات في أدلة المجتمع",
    },
    repositoryUrl: "https://github.com/byahmadammar",
    summary: {
      en: "Accepted entries for my tools in Rust and MCP directories (kept separate from code fixes).",
      ar: "إدراجات مقبولة لأدواتي في أدلة Rust و MCP (منفصلة عن إصلاحات الكود).",
    },
    entries: [
      {
        statusType: "listing",
        date: "2026-12-25",
        repo: "TensorBlock/awesome-mcp-servers",
        version: { en: "Listed", ar: "مدرج", isStatus: true },
        prLabel: "PR #12491",
        prUrl: "https://github.com/TensorBlock/awesome-mcp-servers/pull/12491",
        releaseUrl: null,
        desc: {
          en: "Listed BuildReap, ClipAegis, and AegisFiles MCP servers.",
          ar: "إدراج خوادم MCP لأدوات BuildReap و ClipAegis و AegisFiles.",
        },
      },
      {
        statusType: "listing",
        date: "2026-12-25",
        repo: "jaywcjlove/awesome-rust-apps",
        version: { en: "Listed", ar: "مدرج", isStatus: true },
        prLabel: "PR #100",
        prUrl: "https://github.com/jaywcjlove/awesome-rust-apps/pull/100",
        releaseUrl: null,
        desc: {
          en: "Listed AegisFiles, BuildReap, and ClipAegis.",
          ar: "إدراج AegisFiles و BuildReap و ClipAegis في الدليل.",
        },
      },
    ],
  },
  {
    id: "open-upstream",
    statusType: "open",
    repository: "Open Upstream PRs",
    title: {
      en: "Open Pull Requests",
      ar: "طلبات دمج مفتوحة",
    },
    repositoryUrl: "https://github.com/byahmadammar",
    summary: {
      en: "Upstream pull requests currently open and waiting for maintainer review (not merged yet).",
      ar: "طلبات دمج مفتوحة حاليًا وتنتظر مراجعة مطوري المشاريع (لم تُدمج بعد).",
    },
    entries: [
      {
        statusType: "open",
        date: "2026-12-25",
        repo: "jj-vcs/jj",
        version: { en: "Open PR", ar: "طلب مفتوح", isStatus: true },
        prLabel: "PR #11020",
        prUrl: "https://github.com/jj-vcs/jj/pull/11020",
        releaseUrl: null,
        desc: {
          en: "Pass git fetch refspecs over --stdin so large fetches stay under OS command-line limits.",
          ar: "تمرير معاملات git fetch refspecs عبر --stdin لتجنب حد طول سطر الأوامر في النظام.",
        },
      },
      {
        statusType: "open",
        date: "2026-12-25",
        repo: "google/osv-scalibr",
        version: { en: "Open PR", ar: "طلب مفتوح", isStatus: true },
        prLabel: "PR #2818",
        prUrl: "https://github.com/google/osv-scalibr/pull/2818",
        releaseUrl: null,
        desc: {
          en: "Fix trailing-comment parsing on TOML headers in Python lockfile extractors.",
          ar: "إصلاح قراءة التعليقات في نهاية ترويسات TOML داخل فاحص lockfiles لمشاريع Python.",
        },
      },
      {
        statusType: "open",
        date: "2026-12-25",
        repo: "osquery/osquery",
        version: { en: "Open PR", ar: "طلب مفتوح", isStatus: true },
        prLabel: "PR #9473",
        prUrl: "https://github.com/osquery/osquery/pull/9473",
        releaseUrl: null,
        desc: {
          en: "Escape apt_sources filenames via URItoFileName and strip credentials from source URIs.",
          ar: "ضبط أسماء ملفات apt_sources عبر URItoFileName وحذف بيانات الدخول من الروابط.",
        },
      },
    ],
  },
];

export const SCOOP_PACKAGES = [
  {
    id: "bucket",
    label: "Add Bucket",
    labelAr: "إضافة المستودع",
    command: "scoop bucket add byahmadammar https://github.com/byahmadammar/scoop-bucket",
  },
  {
    id: "aegisfiles",
    label: "AegisFiles v1.3.2",
    command: "scoop install byahmadammar/aegisfiles",
  },
  {
    id: "buildreap",
    label: "BuildReap v1.1.0",
    command: "scoop install byahmadammar/buildreap",
  },
  {
    id: "clipaegis",
    label: "ClipAegis v1.1.0",
    command: "scoop install byahmadammar/clipaegis",
  },
];
