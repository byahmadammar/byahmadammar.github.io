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

export const PROJECT_PAGE_SLUGS = [
  "aegisfiles",
  "buildreap",
  "clipaegis",
  "agentscrub",
  "projmedic",
  "persistwatch",
  "netledger",
  "installdiff",
];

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
    hasPage: true,
    ogImage: "assets/og-aegisfiles.png",
    category: "systems",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/aegisfiles",
    repoUrl: "https://github.com/byahmadammar/aegisfiles",
    releasesUrl: "https://github.com/byahmadammar/aegisfiles/releases/latest",
    license: "MIT",
    primaryLanguage: "Rust",
    stackLine: "Rust · GPUI / D3D11 · MIT · v1.3.3",
    installSnippet:
      "scoop bucket add byahmadammar https://github.com/byahmadammar/scoop-bucket && scoop install byahmadammar/aegisfiles",
    runSnippet: "aegisfiles --ce-doctor",
    status: {
      en: "v1.3.3",
      ar: "v1.3.3",
      tone: "signal",
    },
    shortDesc: {
      en: "Portable Win11 file manager with Aegis Native themes, Arabic RTL, and recovery",
      ar: "مدير ملفات محمول لنظام Windows 11 بسمات Aegis Native والعربية RTL وسجلات استرداد",
    },
    tagline: {
      en: "Portable Windows 11 file manager with Aegis Native themes, Arabic RTL, and crash recovery",
      ar: "مدير ملفات محمول لنظام Windows 11 بسمات Aegis Native ودعم العربية RTL وسجلات استرداد",
    },
    problemSolved: {
      en: "Portable GPUI + D3D11 file manager for Windows 11 built on MIT-licensed gelenmedya/rustyfiles. Adds Aegis Native 9-surface WCAG AA+/AAA themes, Everything IPC search, Arabic RTL, URI/BiDi hardening, .rnj v2 recovery journals, SHA-256 checks, and read-only MCP.",
      ar: "مدير ملفات محمول لنظام Windows 11 بواجهة GPUI و Direct3D 11، مبني على gelenmedya/rustyfiles (رخصة MIT). يضيف سمات Aegis Native المفحوصة على 9 أسطح بتباين WCAG AA+/AAA، وبحث Everything IPC، والعربية RTL، وتحصين الروابط و BiDi، وسجلات .rnj v2، وفحص SHA-256، وخادم MCP للقراءة فقط.",
    },
    caseStudy: {
      evidence: {
        en: "v1.3.3 · 9-surface WCAG AA+/AAA · 0 Registry writes · URI/BiDi hardened",
        ar: "v1.3.3 · تباين WCAG AA+/AAA على 9 أسطح · بدون Registry · تحصين URI و BiDi",
      },
      problem: {
        en: "Windows File Explorer is slow at full-drive search, scatters settings across the Registry and %APPDATA%, and can leave interrupted batch renames half-finished.",
        ar: "مستكشف Windows بطيء في البحث الشامل، ويوزّع إعداداته بين Registry و %APPDATA%، ولو انقطعت إعادة تسمية عدة ملفات يتركها ناقصة.",
      },
      contribution: {
        en: "Built on MIT-licensed gelenmedya/rustyfiles (with 11 ported upstream fixes). Added portable Windows 11 mode, Aegis Native themes audited across 9 WCAG AA+/AAA surfaces, a clean native splash screen, URI traversal and BiDi hardening, Everything WM_COPYDATA search, Arabic normalization, .rnj v2 recovery journals, SHA-256 verification, --ce-doctor, and read-only MCP.",
        ar: "بنيته فوق gelenmedya/rustyfiles (رخصة MIT) مع نقل 11 إصلاحًا من المشروع الأصلي. أضفت الوضع المحمول لنظام Windows 11، وسمات Aegis Native بتباين WCAG AA+/AAA على 9 أسطح، وشاشة بداية نظيفة، وتحصين مسارات URI و BiDi، وبحث Everything IPC، والبحث العربي المرن، وسجلات .rnj v2، وفحص SHA-256، وأمر --ce-doctor، وخادم MCP للقراءة فقط.",
      },
      decision: {
        en: "Compiled with static CRT (+crt-static) so portable mode keeps config and .rnj v2 / .jrn journals beside the executable with zero Registry writes. Theme loading blocks percent-encoded URL traversal, Ctrl+Z undo checks open file handle identity, and F2 rename strips stray BiDi marks in Arabic.",
        ar: "مبني بخيار Static-CRT (+crt-static) ليحفظ الإعدادات وسجلات .rnj v2 و .jrn بجانب البرنامج بدون أي كتابة في Registry. كما يمنع تحميل السمات أي تجاوز مسار مرمّز في الروابط (URI traversal)، ويربط تراجع Ctrl+Z بهوية الملف المفتوح، وينظّف علامات BiDi عند F2.",
      },
      upstreamCredit: {
        repo: "gelenmedya/rustyfiles",
        url: "https://github.com/gelenmedya/rustyfiles",
        en: "Built on Özer Güzel's MIT-licensed codebase (11 ported fixes; 3 of my fixes merged upstream):",
        ar: "مبني على كود Özer Güzel برخصة MIT (نقلت 11 إصلاحًا منه ودُمجت 3 من إصلاحاتي فيه):",
      },
    },
    summary: {
      en: "Extends MIT-licensed gelenmedya/rustyfiles into a self-contained Windows 11 binary with Aegis Native themes, 9-surface contrast checks, and portable journals kept beside the .exe instead of touching the Registry or %APPDATA%.",
      ar: "يبني فوق gelenmedya/rustyfiles (رخصة MIT) ملفًا محمولًا مستقلًا لنظام Windows 11 بسمات Aegis Native المفحوصة على 9 أسطح، ويحفظ كل الإعدادات والسجلات بجانب البرنامج بدون تعديل Registry أو %APPDATA%.",
    },
    highlights: {
      en: [
        "Aegis Native themes verified across a 9-surface WCAG AA+/AAA contrast audit, paired with a crisp native splash screen",
        "Hardened theme URI parsing blocking percent-encoded URL traversal, plus F2 BiDi mark cleanup and Arabic search normalization (أ/إ/آ -> ا, ة -> ه, ى -> ي)",
        "Instant Everything search via WM_COPYDATA IPC with built-in fallback, plus crash-safe .rnj v2 / .jrn journals and handle-bound Ctrl+Z Copy Undo",
        "Streaming SHA-256 sidecar verification, zero-write --ce-doctor diagnostics, and a read-only stdio MCP server (3 tools)",
      ],
      ar: [
        "سمات Aegis Native مفحوصة بتدقيق تباين WCAG AA+/AAA على 9 أسطح واجهة مع شاشة بداية نظيفة ومصممة للنظام",
        "تحصين قراءة روابط السمات لمنع تجاوز المسارات المرمّزة (percent-encoded URI traversal)، مع تنظيف علامات BiDi عند F2 وبحث عربي مرن يوحّد الهمزات والتاء المربوطة",
        "بحث فوري عبر Everything WM_COPYDATA IPC مع بديل مدمج، وسجلات استرداد .rnj v2 و .jrn، وتراجع Ctrl+Z مرتبط بهوية الملف المفتوح",
        "فحص مباشر لبصمات SHA-256، وأمر --ce-doctor لفحص الوضع المحمول بدون كتابة، وخادم MCP للقراءة فقط (3 أدوات)",
      ],
    },
    architectureNote: {
      en: "v1.3.3 adds Aegis Native themes audited across 9 WCAG AA+/AAA surfaces, native splash polish, and percent-encoded URI traversal + BiDi hardening on top of 11 ported upstream fixes from gelenmedya/rustyfiles.",
      ar: "يضيف الإصدار v1.3.3 سمات Aegis Native المفحوصة على 9 أسطح بتباين WCAG AA+/AAA، وشاشة بداية محدثة، وتحصينًا ضد تجاوز مسارات URI وعلامات BiDi، فوق 11 إصلاحًا منقولًا من gelenmedya/rustyfiles.",
    },
    tags: [
      { en: "Rust", ar: "Rust", isTech: true },
      { en: "GPUI / D3D11", ar: "GPUI / D3D11", isTech: true },
      { en: "WCAG AA+/AAA", ar: "WCAG AA+/AAA", isTech: true },
      { en: "Arabic RTL", ar: "دعم العربية RTL", isTech: false },
    ],
    mcpTools: ["search_everything", "ce_doctor", "verify_sha256"],
    facts: {
      interface: { en: "GPUI Desktop, CLI, MCP", ar: "واجهة GPUI · سطر أوامر · MCP" },
      distribution: { en: "Portable ZIP, Scoop", ar: "ملف ZIP محمول · Scoop" },
      safety: { en: "9-Surface WCAG, URI/BiDi", ar: "WCAG على 9 أسطح · URI/BiDi" },
    },
  },
  {
    id: "buildreap",
    index: "02",
    name: "BuildReap",
    featured: true,
    hasPage: true,
    ogImage: "assets/og-buildreap.png",
    category: "devtools",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/buildreap",
    repoUrl: "https://github.com/byahmadammar/buildreap",
    releasesUrl: "https://github.com/byahmadammar/buildreap/releases/latest",
    license: "MIT",
    primaryLanguage: "Rust",
    stackLine: "Rust · egui + ratatui · MIT · v1.2.0",
    installSnippet:
      "scoop bucket add byahmadammar https://github.com/byahmadammar/scoop-bucket && scoop install byahmadammar/buildreap",
    runSnippet: "buildreap scan --html report.html",
    status: {
      en: "v1.2.0",
      ar: "v1.2.0",
      tone: "signal",
    },
    shortDesc: {
      en: "NTFS build and local AI cache cleaner with Aegis Native UI and 74 rules",
      ar: "تنظيف مخلفات البناء وكاش نماذج AI على NTFS بواجهة Aegis Native و74 قاعدة",
    },
    tagline: {
      en: "Windows build-artifact and local AI cache cleaner with Aegis Native GUI/TUI/HTML and NTFS safeguards",
      ar: "تنظيف آمن لمخلفات البناء وكاش نماذج AI المحلية على Windows بواجهة Aegis Native وحماية NTFS",
    },
    problemSolved: {
      en: "One static-CRT Windows binary with an Aegis Native Light/Dark EN/AR egui GUI, Graphite ratatui TUI, zero-JS CSP HTML reports, CLI, and stdio MCP server across 74 rules, Ollama injection hardening, and BiDi/ANSI sanitization.",
      ar: "ملف محمول واحد لنظام Windows يجمع واجهة Aegis Native (فاتح وداكن بالعربية والإنجليزية)، وواجهة ratatui الطرفية، وتقارير HTML بدون JavaScript، و CLI، وخادم MCP عبر 74 قاعدة مع تحصين ضد حقن Ollama وتنظيف BiDi و ANSI.",
    },
    caseStudy: {
      evidence: {
        en: "v1.2.0 · 74 rules · Zero-JS CSP HTML · Ollama & BiDi hardened",
        ar: "v1.2.0 · 74 قاعدة · تقارير HTML بدون JS · تحصين Ollama و BiDi",
      },
      problem: {
        en: "Old target/, node_modules, .venv, and local LLM caches fill up SSDs fast, while simple cleaners can wipe active Git work, miscount NTFS hardlinked stores like pnpm, or mishandle crafted model names.",
        ar: "مجلدات target/ و node_modules و .venv وكاش النماذج المحلية تملأ القرص بسرعة، وأدوات التنظيف العادية قد تحذف تعديلات Git غير المحفوظة أو تخطئ في حساب روابط NTFS الصلبة مثل pnpm أو تتأثر بأسماء نماذج خبيثة.",
      },
      contribution: {
        en: "Redesigned the EN/AR egui GUI, ratatui TUI, and zero-JS CSP HTML reports in Aegis Native, patched Ollama command/argument injection, and added centralized BiDi/ANSI/C1 display sanitization alongside 74 artifact and AI cache rules.",
        ar: "أعدت تصميم واجهة egui ثنائية اللغة وواجهة ratatui وتقارير HTML بدون JavaScript بلغة Aegis Native، وأصلحت ثغرة حقن في Ollama، وأضفت منقّيًا مركزيًا لعلامات BiDi و ANSI و C1 مع 74 قاعدة لمخلفات البناء وكاش AI.",
      },
      decision: {
        en: "Uses Win32 GetCompressedFileSizeW and GetFileInformationByHandle to compute true reclaimed bytes across hardlinks, blocks dirty Git repos and open Restart Manager handles, sanitizes all untrusted paths/model labels before rendering, and signs dry-run plans with SHA-256 and TOCTOU file-ID locks.",
        ar: "يستدعي Win32 GetCompressedFileSizeW و GetFileInformationByHandle لحساب المساحة الفعلية بعد استبعاد تكرار الروابط الصلبة، ويقفل مستودعات Git النشطة والملفات المفتوحة عبر Restart Manager، وينقّي كل المسارات وأسماء النماذج قبل العرض، ويوقّع خطط Dry-Run عبر SHA-256 وأقفال TOCTOU.",
      },
    },
    summary: {
      en: "Reclaims gigabytes of stale developer folders and local LLM caches without risking active work: every scan measures physical NTFS bytes first, locks live projects, and requires a signed SHA-256 plan before deleting a single file.",
      ar: "يستعيد جيجابايت من مجلدات البناء وكاش النماذج المحلية بدون مخاطرة بعملك النشط: كل فحص يقيس المساحة الفعلية على NTFS أولًا، ويقفل المشاريع النشطة، ويطلب خطة SHA-256 موقّعة قبل حذف أي ملف.",
    },
    highlights: {
      en: [
        "Aegis Native Light & Dark egui GUI (EN/AR RTL), Graphite ratatui TUI, and zero-JS CSP HTML reports (buildreap scan --html)",
        "74 manifest-anchored rules for build outputs and local AI caches (HuggingFace, Ollama, LM Studio, PyTorch) with Ollama injection hardening and BiDi/ANSI/C1 display sanitization",
        "True NTFS physical-byte math via GetCompressedFileSizeW and GetFileInformationByHandle so pnpm hardlinks are never double-counted",
        "Active-project shield (dirty Git repos, Restart Manager handles, keep_list.json), SHA-256 signed dry-run plans, TOCTOU file-ID re-checks, and NTFS junction guards",
      ],
      ar: [
        "واجهة egui بتصميم Aegis Native (فاتح وداكن بالعربية RTL والإنجليزية)، وواجهة ratatui الطرفية، وتقارير HTML بدون JavaScript عبر buildreap scan --html",
        "74 قاعدة مرتبطة بملفات المشاريع لمخلفات البناء وكاش AI (HuggingFace و Ollama و LM Studio و PyTorch) مع إصلاح حقن Ollama وتنظيف عرض BiDi و ANSI و C1",
        "حساب دقيق للمساحة الفعلية على NTFS عبر GetCompressedFileSizeW و GetFileInformationByHandle حتى لا تُحسب روابط pnpm الصلبة مرتين",
        "حماية للمشاريع النشطة (Git غير المحفوظ وملفات Restart Manager وقائمة keep_list.json)، وخطط Dry-Run موقّعة عبر SHA-256، وإعادة فحص TOCTOU وحماية وصلات NTFS Junction",
      ],
    },
    architectureNote: {
      en: "v1.2.0 unifies the GUI, TUI, and redacted zero-JS CSP HTML reports under Aegis Native, fixes Ollama handling, and ships via GitHub Releases and Scoop with long-path (\\\\?\\) Windows test coverage.",
      ar: "يوحّد الإصدار v1.2.0 الواجهة الرسومية والطرفية وتقارير HTML بدون JavaScript تحت تصميم Aegis Native، ويعالج تحصين Ollama، ويصدر عبر GitHub Releases و Scoop مع اختبارات لمسارات Windows الطويلة.",
    },
    tags: [
      { en: "Rust", ar: "Rust", isTech: true },
      { en: "Win32 / NTFS", ar: "Win32 / NTFS", isTech: true },
      { en: "Aegis Native", ar: "Aegis Native", isTech: true },
      { en: "Zero-JS HTML", ar: "تقارير HTML بدون JS", isTech: false },
    ],
    mcpTools: ["scan_developer_bloat", "preview_cleanup_plan", "reclaim_approved_plan"],
    facts: {
      interface: { en: "egui GUI, TUI, HTML, MCP", ar: "واجهة egui · TUI · HTML · MCP" },
      distribution: { en: "Portable .exe, Scoop", ar: "ملف محمول .exe · Scoop" },
      safety: { en: "SHA-256, TOCTOU, Ollama Fix", ar: "SHA-256 و TOCTOU وتحصين Ollama" },
    },
  },
  {
    id: "agentscrub",
    index: "03",
    name: "AgentScrub",
    featured: true,
    hasPage: true,
    ogImage: "assets/og-agentscrub.png",
    category: "devtools",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/agentscrub",
    repoUrl: "https://github.com/byahmadammar/agentscrub",
    releasesUrl: "https://github.com/byahmadammar/agentscrub/releases/latest",
    license: "MIT",
    primaryLanguage: "Rust",
    stackLine: "Rust · CLI + MCP stdio · MIT · v0.2.0",
    installSnippet:
      "scoop bucket add byahmadammar https://github.com/byahmadammar/scoop-bucket && scoop install byahmadammar/agentscrub",
    runSnippet: "cargo test 2>&1 | agentscrub --stats --summary-footer",
    status: {
      en: "v0.2.0",
      ar: "v0.2.0",
      tone: "signal",
    },
    shortDesc: {
      en: "Terminal log compressor and secret redactor with C1/OSC52/BiDi & MCP hardening",
      ar: "ضغط سجلات الطرفية وإخفاء الأسرار مع تحصين C1 و OSC52 و BiDi و MCP",
    },
    tagline: {
      en: "Terminal log compressor and secret redactor for coding agents with Aegis Native audit reports",
      ar: "ضغط سجلات الطرفية وإخفاء الأسرار لوكلاء البرمجة مع تقارير تدقيق Aegis Native",
    },
    problemSolved: {
      en: "Cross-platform Rust CLI and stdio MCP server with Aegis Native tabular --stats reports, C1/OSC52/BiDi stripping, truncated & JSON-escaped PEM/PGP redaction across 25+ rules + entropy, Windows device-path blocks, and #![forbid(unsafe_code)].",
      ar: "أداة CLI متعددة الأنظمة وخادم MCP عبر stdio بلغة Rust، مع تقارير --stats جدولية بتصميم Aegis Native، وإزالة رموز C1 و OSC52 و BiDi، وإخفاء مفاتيح PEM و PGP المقطوعة والمرمّزة في JSON عبر أكثر من 25 قاعدة، وسياسة #![forbid(unsafe_code)].",
    },
    caseStudy: {
      evidence: {
        en: "v0.2.0 · -97.1% tokens · C1/OSC52/BiDi & MCP hardened · forbid(unsafe_code)",
        ar: "v0.2.0 · تقليص 97.1% من التوكنات · تحصين C1 و OSC52 و BiDi و MCP",
      },
      problem: {
        en: "Coding agents running cargo, npm, pytest, or docker waste context on ANSI progress floods, risk sending leaked keys or JSON-escaped PEM blocks to stdout, and can be tricked by hidden OSC 52 or BiDi escape sequences.",
        ar: "عندما يشغّل وكيل البرمجة cargo أو npm أو pytest أو docker، تستهلك رموز ANSI نافذة السياق، وقد تتسرب مفاتيح API أو كتل PEM في المخرجات أو تُستغل تسلسلات OSC 52 و BiDi المخفية.",
      },
      contribution: {
        en: "Upgraded CLI audit reporting to crisp Aegis Native tabular stats on stderr, hardened 8-bit C1 (UTF-8 boundary safe), OSC 52, colored \\r, and BiDi Trojan-Source stripping, extended PEM/PGP redaction to truncated and JSON-escaped keys, and blocked Windows device-path bypasses in MCP.",
        ar: "طوّرت تقارير --stats على stderr لتظهر كجدول تدقيق نظيف بتصميم Aegis Native، وحصّنت إزالة تسلسلات C1 و OSC 52 و \\r الملوّنة وعلامات BiDi، ووسّعت إخفاء مفاتيح PEM و PGP لتشمل المفاتيح المقطوعة والمرمّزة داخل JSON مع منع تجاوزات مسارات Windows في MCP.",
      },
      decision: {
        en: "Compiled with #![forbid(unsafe_code)] and zero external runtime dependencies. Compiler errors and stack traces are pinned before deduplication so diagnostics survive compression, stats write strictly to stderr, and MCP execution stays off unless --allow-exec is passed.",
        ar: "مبني بسياسة #![forbid(unsafe_code)] بدون أي مكتبات تشغيل خارجية. يثبّت أخطاء البناء وسجل الخطأ قبل ضغط التكرار، وتُطبع الإحصاءات على stderr فقط، وتنفيذ الأوامر في MCP مغلق ما لم يُمرَّر --allow-exec.",
      },
    },
    summary: {
      en: "Sits in a shell pipe or local MCP loop between noisy build tools and coding agents, stripping ANSI/C1/OSC52/BiDi clutter and redacting secrets down to the exact lines that explain what failed.",
      ar: "يعمل داخل أنبوب الأوامر أو خادم MCP المحلي بين أدوات البناء ووكيل البرمجة، فيزيل ضوضاء ANSI و C1 و OSC52 و BiDi ويخفي الأسرار ليبقي الأسطر التي تشرح الخطأ فعلًا.",
    },
    highlights: {
      en: [
        "Aegis Native aligned tabular --stats audit report on stderr showing exact line, byte, token, stage, and redaction breakdowns while keeping stdout clean",
        "Hardened stripping of ANSI CSI/OSC (including OSC 52), UTF-8-safe 8-bit C1 controls, colored \\r overwrites, and BiDi Trojan-Source overrides while pinning compiler errors",
        "Redacts 25+ secret rules plus Shannon entropy, including truncated and JSON-escaped (\\n / \\r\\n) PEM and PGP private keys",
        "Compiled with #![forbid(unsafe_code)], zero runtime dependencies, Windows device-path bypass protection, and opt-in --allow-exec stdio MCP server",
      ],
      ar: [
        "تقرير تدقيق جدولي نظيف بتصميم Aegis Native عبر --stats على stderr يعرض تقليص الأسطر والبايتات والتوكنات والأسرار مع بقاء stdout نظيفًا",
        "إزالة محصّنة لرموز ANSI و OSC 52، وتسلسلات C1 الآمنة على حدود UTF-8، وتكرارات \\r الملوّنة، وعلامات BiDi مع تثبيت أخطاء البناء",
        "إخفاء أكثر من 25 نمطًا للأسرار مع تحليل Entropy، بما في ذلك مفاتيح PEM و PGP المقطوعة أو المرمّزة داخل JSON",
        "مبني بسياسة #![forbid(unsafe_code)] بدون مكتبات تشغيل خارجية، مع حماية ضد مسارات أجهزة Windows وخادم MCP عبر stdio مع --allow-exec الاختياري",
      ],
    },
    architectureNote: {
      en: "Works across Windows, macOS, and Linux via Scoop or Cargo with Claude Code, Codex, Cursor, Aider, Antigravity, and Copilot CLI without needing a background daemon.",
      ar: "يعمل على Windows و macOS و Linux عبر Scoop أو Cargo مع Claude Code و Codex و Cursor و Aider و Antigravity و Copilot CLI بدون أي خدمة خلفية.",
    },
    tags: [
      { en: "Rust", ar: "Rust", isTech: true },
      { en: "forbid(unsafe_code)", ar: "forbid(unsafe_code)", isTech: true },
      { en: "C1 / OSC52 / BiDi", ar: "C1 / OSC52 / BiDi", isTech: true },
      { en: "MCP stdio", ar: "MCP stdio", isTech: true },
    ],
    mcpTools: ["scrub_log", "scrub_file", "analyze_secrets", "run_and_scrub"],
    facts: {
      interface: { en: "Cross-Platform CLI, MCP stdio", ar: "سطر أوامر متعدد المنصات · MCP stdio" },
      distribution: { en: "Portable .exe, Scoop, Cargo", ar: "ملف محمول · Scoop · Cargo" },
      safety: { en: "forbid(unsafe), C1/BiDi/MCP", ar: "منع unsafe · تحصين C1/BiDi/MCP" },
    },
  },
  {
    id: "clipaegis",
    index: "04",
    name: "ClipAegis",
    featured: true,
    hasPage: true,
    ogImage: "assets/og-clipaegis.png",
    category: "security",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/clipaegis",
    repoUrl: "https://github.com/byahmadammar/clipaegis",
    releasesUrl: "https://github.com/byahmadammar/clipaegis/releases/latest",
    license: "MIT",
    primaryLanguage: "Rust",
    stackLine: "Rust · DPAPI + AES-256-GCM · MIT · v1.2.0",
    installSnippet:
      "scoop bucket add byahmadammar https://github.com/byahmadammar/scoop-bucket && scoop install byahmadammar/clipaegis",
    runSnippet: "clipaegis mcp",
    status: { en: "v1.2.0", ar: "v1.2.0", tone: "signal" },
    shortDesc: {
      en: "DPAPI + AES-256-GCM Windows clipboard vault with Aegis Native UI and secret filter",
      ar: "خزنة حافظة مشفرة لنظام Windows بواجهة Aegis Native وتشفير DPAPI و AES-256-GCM",
    },
    tagline: {
      en: "Encrypted Windows clipboard vault with Aegis Native Light/Dark/RTL UI and in-memory secret filter",
      ar: "خزنة حافظة مشفرة لنظام Windows بواجهة Aegis Native بالعربية والإنجليزية وفلتر أسرار بالذاكرة",
    },
    problemSolved: {
      en: "Encrypts Windows clipboard history with DPAPI + AES-256-GCM inside an Aegis Native Light/Dark/RTL egui UI, keeps 65 secret patterns off disk with 30s auto-clear, adds BiDi/C1 hardening, offline WinRT OCR, 9.52 ms Panic Wipe, and redacting MCP.",
      ar: "يشفّر سجل الحافظة في Windows بتشفير DPAPI و AES-256-GCM داخل واجهة Aegis Native (فاتح وداكن وعربي RTL)، ويمنع حفظ 65 نمطًا من الأسرار على القرص مع مسح تلقائي بعد 30 ثانية وتحصين BiDi و C1 و OCR محلي ومسح طارئ في 9.52 ms وخادم MCP بفلترة الأسرار.",
    },
    caseStudy: {
      evidence: {
        en: "v1.2.0 · Aegis Native Light/Dark/RTL · 65 DFA rules · BiDi/C1 hardened",
        ar: "v1.2.0 · واجهة Aegis Native وعربي RTL · 65 قاعدة DFA · تحصين BiDi و C1",
      },
      problem: {
        en: "Most clipboard managers store copied API keys, tokens, and passwords in plaintext SQLite files or sync them to the cloud, and render untrusted copied snippets without BiDi or control-character protection.",
        ar: "أغلب برامج الحافظة تحفظ مفاتيح API والتوكنات وكلمات المرور كنص عادي في SQLite أو ترفعها للسحابة، وتعرض النصوص المنسوخة بدون حماية من علامات BiDi أو رموز التحكم.",
      },
      contribution: {
        en: "Redesigned the Alt+V HUD and EN/AR egui desktop vault in Aegis Native Light and Dark themes, audited every keyboard and paste control, and added BiDi/C1 sanitization on top of the 65-rule DFA secret filter, offline WinRT OCR, and 5-tool redacting MCP server.",
        ar: "أعدت تصميم قائمة Alt+V وواجهة egui ثنائية اللغة بلغة Aegis Native (فاتح وداكن وعربي RTL)، وراجعت جميع أزرار التحكم واللصق، وأضفت تنظيفًا لعلامات BiDi و C1 فوق فلتر الأسرار ذي 65 قاعدة و WinRT OCR وخادم MCP.",
      },
      decision: {
        en: "Checks 65 DFA secret patterns plus Luhn and BIP-39 in RAM before writing anything to disk, encrypts vault keys with Windows DPAPI + AES-256-GCM (Zeroizing key buffers and atomic MoveFileExW writes), strips BiDi/C1 sequences from previews, and honors Windows 11 clipboard exclusion flags.",
        ar: "يفحص 65 نمطًا من الأسرار عبر DFA مع Luhn و BIP-39 في الذاكرة قبل الحفظ على القرص، ويشفّر المفاتيح عبر DPAPI و AES-256-GCM مع تصفير الذاكرة وحفظ MoveFileExW الآمن، ويزيل علامات BiDi و C1 من المعاينة ويحترم استثناءات حافظة Windows 11.",
      },
    },
    summary: {
      en: "Watches the Windows clipboard in memory first so secrets never touch disk, while normal text and images are encrypted into an Aegis Native local vault you can search in English or Arabic and share safely with coding agents.",
      ar: "يفحص ما تنسخه في الذاكرة أولًا حتى لا يصل أي سر إلى القرص، بينما تُشفَّر النصوص والصور العادية داخل خزنة محلية بواجهة Aegis Native يمكنك البحث فيها بالعربية والإنجليزية ومشاركتها بأمان مع وكلاء البرمجة.",
    },
    highlights: {
      en: [
        "Aegis Native Light, Dark, and Arabic RTL egui desktop vault & Alt+V HUD with audited keyboard controls and BiDi/C1 preview hardening",
        "65-rule DFA secret filter plus Luhn, BIP-39, and URL-auth checks run in RAM so matched credentials never hit disk and auto-clear after 30s",
        "Portable DPAPI (CryptProtectData) + AES-256-GCM vault with Zeroizing key schedules, atomic MoveFileExW writes, offline WinRT OCR (EN/AR), and 9.52 ms Panic Wipe",
        "Redacting stdio MCP server (5 tools) with Ctrl+Shift+R Smart Paste sanitizer, Windows 11 exclusion flags, and password-manager ignore rules",
      ],
      ar: [
        "واجهة egui بتصميم Aegis Native (فاتح وداكن وعربي RTL) مع قائمة Alt+V سريعة ومراجعة كاملة لأزرار التحكم وتحصين عرض BiDi و C1",
        "فلتر أسرار في الذاكرة عبر 65 قاعدة DFA مع فحوصات Luhn و BIP-39 وروابط الدخول يمنع حفظ الأسرار على القرص ويمسحها بعد 30 ثانية",
        "خزنة محمولة بتشفير DPAPI و AES-256-GCM مع تصفير المفاتيح وحفظ MoveFileExW الآمن و WinRT OCR محلي للعربية والإنجليزية ومسح طارئ في 9.52 ms",
        "خادم MCP عبر stdio بفلترة الأسرار (5 أدوات) مع منظّف اللصق Ctrl+Shift+R واحترام استثناءات Windows 11 وتجاهل برامج كلمات المرور",
      ],
    },
    architectureNote: {
      en: "v1.2.0 brings Aegis Native Light/Dark/RTL surfaces, polished controls, and BiDi/C1 hardening while bundling the Alt+V HUD, desktop vault, CLI, offline WinRT OCR, and stdio MCP server into one portable .exe.",
      ar: "يجلب الإصدار v1.2.0 تصميم Aegis Native بالوضع الفاتح والداكن والعربي RTL مع تحصين BiDi و C1، ويجمع قائمة Alt+V والخزنة و CLI و WinRT OCR وخادم stdio MCP في ملف .exe محمول واحد.",
    },
    tags: [
      { en: "Rust", ar: "Rust", isTech: true },
      { en: "DPAPI / AES-GCM", ar: "DPAPI / AES-GCM", isTech: true },
      { en: "Aegis Native RTL", ar: "Aegis Native RTL", isTech: true },
      { en: "WinRT OCR", ar: "WinRT OCR", isTech: true },
    ],
    mcpTools: [
      "list_recent_clips",
      "search_clips",
      "get_clip_redacted",
      "sanitize_text_for_ai",
      "vault_security_status",
    ],
    facts: {
      interface: { en: "egui GUI/HUD, CLI, MCP", ar: "واجهة egui · CLI · MCP" },
      distribution: { en: "Portable .exe, Scoop", ar: "ملف محمول .exe · Scoop" },
      safety: { en: "DPAPI + AES-GCM, BiDi/C1", ar: "DPAPI + AES-GCM · تحصين BiDi/C1" },
    },
  },
  {
    id: "persistwatch",
    index: "05",
    name: "PersistWatch",
    featured: false,
    hasPage: true,
    ogImage: "assets/og-persistwatch.png",
    previewShot: {
      src: "assets/screenshots/persistwatch-tui.webp",
      w: 1120,
      h: 710,
      altEn: "PersistWatch v1.1.0 Aegis Native Graphite TUI with Forensic Inspector",
      altAr: "لقطة من واجهة PersistWatch v1.1.0 الطرفية مع فاحص الأدلة",
    },
    category: "security",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/persistwatch",
    repoUrl: "https://github.com/byahmadammar/persistwatch",
    releasesUrl: "https://github.com/byahmadammar/persistwatch/releases/latest",
    license: "MIT",
    primaryLanguage: "Rust",
    stackLine: "Rust · ratatui TUI + HTML · MIT · v1.1.0",
    installSnippet:
      "scoop bucket add byahmadammar https://github.com/byahmadammar/scoop-bucket && scoop install byahmadammar/persistwatch",
    runSnippet: "persistwatch tui --demo --baseline-demo",
    status: { en: "v1.1.0", ar: "v1.1.0", tone: "signal" },
    shortDesc: {
      en: "Read-only Windows persistence auditor with Graphite TUI and zero-JS HTML reports",
      ar: "فاحص للقراءة فقط للتشغيل التلقائي في Windows بواجهة TUI وتقارير HTML بدون JS",
    },
    tagline: {
      en: "Read-only Windows startup and persistence auditor with Aegis Native TUI and zero-JS CSP HTML reports",
      ar: "فاحص للقراءة فقط لنقاط التشغيل التلقائي في Windows بواجهة Aegis Native وتقارير HTML بدون JavaScript",
    },
    problemSolved: {
      en: "Audits 7 Windows autostart vectors read-only (KEY_READ) with WinVerifyTrust Authenticode checks, MITRE ATT&CK risk scoring, baseline drift diffs, an Aegis Native Graphite TUI, zero-JS CSP HTML reports, and BiDi/ANSI/C1 sanitization.",
      ar: "يفحص 7 مسارات للتشغيل التلقائي في Windows بوضع القراءة فقط (KEY_READ) مع فحص WinVerifyTrust وتقييم MITRE ATT&CK ورصد التغييرات، بواجهة ratatui وتقارير HTML بدون JavaScript ومنقّي BiDi و ANSI و C1.",
    },
    caseStudy: {
      evidence: {
        en: "v1.1.0 · 7 read-only collectors · Zero-JS CSP HTML · BiDi/ANSI/C1 sanitized",
        ar: "v1.1.0 · 7 وحدات قراءة فقط · تقارير HTML بدون JS · تنظيف BiDi و ANSI و C1",
      },
      problem: {
        en: "Malicious or forgotten startup hooks hide across Run keys, .lnk files, Scheduled Tasks XML, Services, Winlogon, IFEO, and browser extensions, and untrusted registry values can carry Trojan-Source BiDi or ANSI escape payloads.",
        ar: "تختبئ نقاط التشغيل التلقائي بين مفاتيح Run وملفات .lnk والمهام المجدولة والخدمات و Winlogon و IFEO وإضافات المتصفح، وقد تحمل قيم Registry نصوصًا خبيثة تحتوي علامات BiDi أو رموز ANSI.",
      },
      contribution: {
        en: "Redesigned the ratatui TUI with an adaptive 60x18 Forensic Inspector modal and built a zero-JS CSP Light/Dark HTML report with pure-CSS severity/diff filters, centralized BiDi/ANSI/OSC/C1 sanitization, and a path-redaction DoS fix for non-ASCII usernames.",
        ar: "أعدت تصميم واجهة ratatui مع نافذة Forensic Inspector مرنة، وبنيت تقرير HTML مستقل بدون JavaScript بسمة فاتحة وداكنة وفلاتر CSS خالصة، مع منقّي مركزي لعلامات BiDi و ANSI و OSC و C1 وإصلاح حلقة لانهائية في إخفاء مسارات المستخدمين غير اللاتينيين.",
      },
      decision: {
        en: "Opens registry hives and disk paths strictly with KEY_READ / GENERIC_READ, parses .lnk/.url and Tasks XML in pure Rust without COM execution, enforces strict zero-JS CSP (default-src 'none') on HTML reports, and sanitizes display strings without mutating raw JSON forensics.",
        ar: "يفتح مفاتيح Registry والملفات بوضع القراءة فقط (KEY_READ و GENERIC_READ)، ويحلل .lnk و .url و XML بلغة Rust بدون تشغيل COM، ويفرض سياسة CSP صارمة بدون JavaScript على تقارير HTML، وينقّي العرض بدون تغيير بيانات JSON الجنائية الأصلية.",
      },
    },
    summary: {
      en: "Read-only Rust CLI, Aegis Native Graphite TUI, and zero-JS HTML reporter inspecting 7 Windows persistence surfaces with WinVerifyTrust Authenticode verification, MITRE ATT&CK scoring, and baseline drift diffing.",
      ar: "أداة CLI وواجهة ratatui وتقارير HTML بدون JavaScript للقراءة فقط، تفحص 7 مسارات للتشغيل التلقائي في Windows مع التحقق عبر WinVerifyTrust وتقييم MITRE ATT&CK ورصد التغييرات.",
    },
    highlights: {
      en: [
        "Aegis Native Graphite ratatui TUI with Forensic Inspector modal, 60x18 compact layout, NO_COLOR support, and zero-JS CSP HTML reports with pure-CSS Auto/Light/Dark & severity filters",
        "7 read-only collectors (KEY_READ / GENERIC_READ): Run/RunOnce, pure-Rust .lnk/.url parser, Tasks XML, Services, Winlogon, IFEO, and browser extensions",
        "Win32 WinVerifyTrust and CryptCATAdmin Authenticode checks, streaming SHA-256 hashing, MITRE ATT&CK scoring, and baseline drift diffs",
        "Centralized BiDi Trojan-Source, ANSI/OSC 52, and C0/C1 display sanitizer plus --offline-root disk-image auditing with zero binary execution",
      ],
      ar: [
        "واجهة ratatui بتصميم Aegis Native مع نافذة Forensic Inspector وتخطيط مرن و NO_COLOR، مع تقارير HTML بدون JavaScript بسياسة CSP وفلاتر CSS خالصة للوضع الفاتح والداكن والخطورة",
        "7 وحدات فحص للقراءة فقط (KEY_READ و GENERIC_READ): Run/RunOnce ومحلل .lnk/.url بلغة Rust وملفات المهام XML والخدمات و Winlogon و IFEO وإضافات المتصفح",
        "فحص التوقيعات الرقمية عبر WinVerifyTrust و CryptCATAdmin مع بصمة SHA-256 وتقييم MITRE ATT&CK ورصد التغييرات عن الحالة الأساسية",
        "منقّي عرض مركزي يزيل علامات BiDi ورموز ANSI و OSC 52 و C0/C1، مع دعم فحص صور الأقراص عبر --offline-root بدون تشغيل أي ملف مفحوص",
      ],
    },
    architectureNote: {
      en: "v1.1.0 ships an Aegis Native TUI, strict zero-JS CSP HTML reports, centralized BiDi/ANSI/C1 sanitization, and a non-ASCII username redaction DoS fix while supporting --offline-root and --demo modes.",
      ar: "يقدم الإصدار v1.1.0 واجهة TUI بتصميم Aegis Native وتقارير HTML بدون JavaScript ومنقّي BiDi و ANSI و C1 وإصلاح تعليق إخفاء المسارات، مع دعم وضع --offline-root و --demo.",
    },
    tags: [
      { en: "Rust", ar: "Rust", isTech: true },
      { en: "WinVerifyTrust", ar: "WinVerifyTrust", isTech: true },
      { en: "MITRE ATT&CK", ar: "MITRE ATT&CK", isTech: true },
      { en: "Zero-JS HTML", ar: "HTML بدون JS", isTech: false },
    ],
    mcpTools: [],
    facts: {
      interface: { en: "ratatui TUI, CLI, HTML/JSON", ar: "ratatui TUI · CLI · HTML/JSON" },
      distribution: { en: "Portable .exe, Scoop", ar: "ملف محمول .exe · Scoop" },
      safety: { en: "KEY_READ Only, Zero-JS CSP", ar: "KEY_READ فقط · CSP بدون JS" },
    },
  },
  {
    id: "netledger",
    index: "06",
    name: "NetLedger",
    featured: false,
    hasPage: true,
    ogImage: "assets/og-netledger.png",
    previewShot: {
      src: "assets/screenshots/netledger-tui.webp",
      w: 1200,
      h: 760,
      altEn: "NetLedger v0.2.0 Aegis Native Graphite TUI with live outbound Inspector",
      altAr: "لقطة من واجهة NetLedger v0.2.0 الطرفية لمراقبة الاتصالات الصادرة",
    },
    category: "security",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/netledger",
    repoUrl: "https://github.com/byahmadammar/netledger",
    releasesUrl: "https://github.com/byahmadammar/netledger/releases/latest",
    license: "MIT",
    primaryLanguage: "Rust",
    stackLine: "Rust · IP Helper + SQLite · MIT · v0.2.0",
    installSnippet:
      "scoop bucket add byahmadammar https://github.com/byahmadammar/scoop-bucket && scoop install byahmadammar/netledger",
    runSnippet: "netledger --no-dns watch --json",
    status: { en: "v0.2.0", ar: "v0.2.0", tone: "signal" },
    shortDesc: {
      en: "Driverless, read-only Windows outbound connection logger with Graphite TUI",
      ar: "مسجّل للقراءة فقط للاتصالات الصادرة في Windows بدون Kernel Driver وواجهة TUI",
    },
    tagline: {
      en: "Driverless, read-only Windows outbound connection logger with Aegis Native Graphite TUI and SQLite baselines",
      ar: "مسجّل للقراءة فقط للاتصالات الصادرة في Windows بدون Kernel Driver مع واجهة Graphite TUI وسجل SQLite",
    },
    problemSolved: {
      en: "Logs outbound Windows TCPv4/TCPv6 sockets via IP Helper APIs without kernel drivers or firewall edits, hashing owning binaries, tracking per-process SQLite WAL baselines, and rendering an Aegis Native Graphite TUI with BiDi/ANSI/CSV hardening.",
      ar: "يسجّل اتصالات TCPv4/TCPv6 الصادرة عبر Windows IP Helper بدون Kernel Driver ولا تعديل للجدار الناري، ويحسب بصمة كل برنامج ويتابع تغييراته في SQLite WAL، مع واجهة Graphite TUI وتحصين BiDi و ANSI و CSV.",
    },
    caseStudy: {
      evidence: {
        en: "v0.2.0 · Zero Kernel Driver · Graphite TUI + Inspector · BiDi/ANSI/CSV hardened",
        ar: "v0.2.0 · بدون Kernel Driver · واجهة Graphite TUI · تحصين BiDi و ANSI و CSV",
      },
      problem: {
        en: "Seeing which local executables open unfamiliar outbound TCP connections on Windows usually requires installing invasive kernel drivers or packet-capture filters that break updates or expand attack surface.",
        ar: "معرفة أي برنامج على جهازك يفتح اتصالات TCP صادرة غريبة عادةً تتطلب تثبيت Kernel Driver أو فلاتر شبكة ثقيلة تزيد سطح الهجوم أو تعطل تحديثات النظام.",
      },
      contribution: {
        en: "Built a strictly read-only Windows outbound logger using standard IP Helper APIs, SQLite WAL baselines, offline Authenticode checks, and an Aegis Native Graphite ratatui TUI with live Inspector pane, responsive column budgets, and BiDi/ANSI/C1/CSV injection hardening.",
        ar: "بنيت مسجّل اتصالات صادرة للقراءة فقط باستخدام Windows IP Helper وسجل أساس في SQLite WAL وفحص Authenticode محليًا، مع واجهة ratatui بتصميم Aegis Native ولوحة Inspector حية وتحصين ضد BiDi و ANSI و C1 وحقن CSV.",
      },
      decision: {
        en: "Never imports SetTcpEntry or mutating firewall APIs, runs WinVerifyTrust with WTD_CACHE_ONLY_URL_RETRIEVAL plus --no-dns air-gap mode, falls back safely via CreateToolhelp32Snapshot for protected PPL processes, and neutralizes formula/BiDi/ANSI payloads in TUI and CSV exports.",
        ar: "لا يستورد SetTcpEntry ولا يلمس الجدار الناري أصلًا، ويشغّل WinVerifyTrust محليًا بخيار WTD_CACHE_ONLY_URL_RETRIEVAL مع وضع --no-dns المعزول، ويستخدم بديل CreateToolhelp32Snapshot للعمليات المحمية (PPL) مع تنظيف BiDi و ANSI وحماية تصدير CSV.",
      },
    },
    summary: {
      en: "Read-only Rust monitor using Windows IP Helper APIs to log outbound TCPv4/TCPv6 sockets, hash owning binaries, verify cached Authenticode signatures offline, track SQLite baselines, and inspect live flows in an Aegis Native Graphite TUI.",
      ar: "أداة مراقبة للقراءة فقط تستخدم Windows IP Helper لتسجيل اتصالات TCPv4/TCPv6 الصادرة وحساب بصمة الملفات والتحقق من التوقيع محليًا وبناء سجل أساس في SQLite مع واجهة Graphite TUI.",
    },
    highlights: {
      en: [
        "Aegis Native Graphite ratatui TUI with live Inspector pane, responsive column budgets, pinned footer controls, and BiDi/ANSI/C1/CSV export hardening",
        "Zero kernel drivers, zero packet capture engine, and zero firewall or socket edits (never imports SetTcpEntry)",
        "Maps active outbound TCPv4/TCPv6 sockets to owning executables, SHA-256 hashes, FCrDNS metadata, and offline WinVerifyTrust checks (WTD_CACHE_ONLY_URL_RETRIEVAL) plus --no-dns mode",
        "SQLite WAL per-process baseline learning and deduplicated anomaly alerts with filtered CSV, JSON, and NDJSON exports",
      ],
      ar: [
        "واجهة ratatui بتصميم Aegis Native مع لوحة Inspector حية وتوزيع أعمدة مرن وتحكم مثبت بالأسفل، مع تحصين العرض وتصدير CSV ضد BiDi و ANSI و C1",
        "بدون Kernel Driver أو محرك التقاط حزم أو أي تعديل في الجدار الناري (لا يستورد SetTcpEntry أصلًا)",
        "يربط اتصالات TCPv4/TCPv6 الصادرة بالملف التنفيذي وبصمة SHA-256 وفحص WinVerifyTrust المحلي بدون شبكة إضافية مع وضع --no-dns المعزول",
        "سجل أساس لكل عملية في SQLite WAL مع تنبيهات للاختلافات وتصدير مفلتر بصيغ CSV و JSON و NDJSON",
      ],
    },
    architectureNote: {
      en: "v0.2.0 upgrades the TUI to Aegis Native Graphite with responsive budgets, wrapped scroll clamping, and centralized BiDi/ANSI/CSV sanitization while using PROCESS_QUERY_LIMITED_INFORMATION and CreateToolhelp32Snapshot for PPL safety.",
      ar: "يرقّي الإصدار v0.2.0 الواجهة الطرفية إلى تصميم Aegis Native Graphite مع ضبط تمرير النصوص الطويلة وتحصين BiDi و ANSI و CSV، مع استخدام PROCESS_QUERY_LIMITED_INFORMATION و CreateToolhelp32Snapshot للتعامل الآمن مع عمليات PPL.",
    },
    tags: [
      { en: "Rust", ar: "Rust", isTech: true },
      { en: "IP Helper API", ar: "IP Helper API", isTech: true },
      { en: "SQLite WAL", ar: "SQLite WAL", isTech: true },
      { en: "Graphite TUI", ar: "Graphite TUI", isTech: true },
    ],
    mcpTools: [],
    facts: {
      interface: { en: "ratatui TUI, CLI, CSV/JSON", ar: "ratatui TUI · CLI · CSV/JSON" },
      distribution: { en: "Portable .exe, Scoop", ar: "ملف محمول .exe · Scoop" },
      safety: { en: "No Driver, Read-Only, BiDi/CSV", ar: "بدون Driver · قراءة فقط · BiDi/CSV" },
    },
  },
  {
    id: "installdiff",
    index: "07",
    name: "InstallDiff",
    featured: false,
    hasPage: true,
    ogImage: "assets/og-installdiff.png",
    previewShot: {
      src: "assets/screenshots/installdiff-cli.webp",
      w: 1180,
      h: 2282,
      altEn: "InstallDiff v1.1.0 Aegis Native aligned before/after Windows installer diff report",
      altAr: "لقطة من تقرير InstallDiff v1.1.0 لفروق التثبيت قبل وبعد على Windows",
    },
    category: "systems",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/installdiff",
    repoUrl: "https://github.com/byahmadammar/installdiff",
    releasesUrl: "https://github.com/byahmadammar/installdiff/releases/latest",
    license: "MIT",
    primaryLanguage: "Rust",
    stackLine: "Rust 2024 · Win32 + HTML · MIT · v1.1.0",
    installSnippet:
      "scoop bucket add byahmadammar https://github.com/byahmadammar/scoop-bucket && scoop install byahmadammar/installdiff",
    runSnippet: "installdiff watch -- .\\MyAppSetup.exe /S",
    status: { en: "v1.1.0", ar: "v1.1.0", tone: "signal" },
    shortDesc: {
      en: "Before/after Windows installer differ with zero-JS HTML reports and undo .reg",
      ar: "مقارنة Windows قبل التثبيت وبعده مع تقارير HTML بدون JS وملفات تراجع .reg",
    },
    tagline: {
      en: "Before/after Windows installer differ with Aegis Native CLI/HTML/GFM reports and rollback .reg scripts",
      ar: "مقارنة Windows قبل التثبيت وبعده بتقارير Aegis Native و HTML بدون JavaScript وملفات تراجع .reg",
    },
    problemSolved: {
      en: "Snapshots 8 Windows scopes before and after an installer runs, filters OS noise, exports Aegis Native CLI, hardened GFM Markdown, and zero-JS CSP HTML reports (--format html), redacts CLI secrets, and generates lossless rollback .reg files.",
      ar: "يقارن 8 أماكن في Windows قبل التثبيت وبعده، ويستبعد ضوضاء النظام، ويصدّر تقارير Aegis Native الطرفية و Markdown المحصّنة وتقارير HTML بدون JavaScript عبر --format html، ويخفي أسرار سطر الأوامر ويولّد ملفات .reg للتراجع.",
    },
    caseStudy: {
      evidence: {
        en: "v1.1.0 · 8 Windows scopes · Zero-JS CSP HTML · GFM & BiDi/ANSI hardened",
        ar: "v1.1.0 · 8 نطاقات في Windows · تقارير HTML بدون JS · تحصين GFM و BiDi",
      },
      problem: {
        en: "Windows installers scatter silent changes across Registry keys, Services, Scheduled Tasks, PATH, and hosts while noisy OS caches bury the real delta and malicious values can break Markdown tables or .reg exports.",
        ar: "ملفات التثبيت في Windows تنشر تغييرات خفية في Registry والخدمات والمهام و PATH و hosts وسط ضوضاء النظام، كما قد تفسد القيم الخبيثة جداول Markdown أو ملفات .reg.",
      },
      contribution: {
        en: "Upgraded terminal and Markdown outputs to Aegis Native, added offline zero-JS CSP Light/Dark HTML diff reports (--format html), hardened GFM pipe and code-span escaping, strengthened --redact for quoted CLI secrets and Bearer tokens, and centralized BiDi/ANSI/C1 sanitization.",
        ar: "طوّرت تقارير الطرفية و Markdown لتصميم Aegis Native، وأضفت تقارير HTML محلية بدون JavaScript عبر --format html، وحصّنت تهريب جداول GFM ونطاقات الكود، وقوّيت --redact لإخفاء أسرار الأوامر وتوكنات Bearer مع منقّي BiDi و ANSI و C1.",
      },
      decision: {
        en: "Sanitizes untrusted registry/env strings before 140-char preview truncation, enforces 2k+1 backslash pipe parity in GFM tables, validates brackets/BiDi/controls with lossless hex(1) fallback in .reg exports, and keeps snapshots strictly read-only.",
        ar: "ينقّي نصوص Registry والبيئة قبل اقتطاع المعاينة، ويضبط تهريب الأعمدة والشرطات المائلة في جداول GFM، ويتحقق من الأقواس و BiDi ورموز التحكم مع بديل hex(1) غير فاقد للبيانات في ملفات .reg، وتبقى اللقطات للقراءة فقط.",
      },
    },
    summary: {
      en: "Windows Rust CLI that snapshots 8 system scopes before and after running an installer, filters OS cache noise, renders Aegis Native terminal, hardened GFM, and zero-JS HTML reports, and writes reviewable rollback .reg scripts.",
      ar: "أداة CLI بلغة Rust لنظام Windows تلتقط حالة 8 نطاقات قبل وبعد أي تثبيت، وتستبعد ضوضاء النظام، وتصدّر تقارير Aegis Native و GFM و HTML بدون JavaScript مع ملفات .reg قابلة للمراجعة.",
    },
    highlights: {
      en: [
        "Aegis Native terminal diffs, hardened GFM Markdown tables (odd-backslash pipe & empty code-span escaping), and zero-JS CSP Light/Dark HTML reports (--format html) with pure-CSS filters",
        "Snapshots 8 scopes: Uninstall keys (64/32-bit), services, locale-independent Tasks XML, startup hooks, registry, PATH/env, hosts, and folders while filtering MuiCache/BagMRU/UserAssist noise",
        "Centralized BiDi/ANSI/C1 display sanitizer plus hardened --redact masking outer-quoted multi-word CLI secrets, Bearer/Basic auth, and BiDi-obfuscated env names",
        "Generates reviewable lossless rollback .reg scripts with system-key normalization, bracket/BiDi/control rejection, and hex(1) fallback",
      ],
      ar: [
        "تقارير طرفية بتصميم Aegis Native، وجداول GFM Markdown محصّنة (تهريب الأعمدة والشرطات المائلة)، وتقارير HTML بدون JavaScript عبر --format html بفلاتر CSS خالصة",
        "يفحص 8 نطاقات: قائمة البرامج (64/32-bit) والخدمات والمهام XML والتشغيل التلقائي و Registry و PATH و hosts والمجلدات مع استبعاد ضوضاء MuiCache و BagMRU و UserAssist",
        "منقّي عرض مركزي لعلامات BiDi و ANSI و C1 مع تحصين --redact لإخفاء أسرار سطر الأوامر داخل علامات التنصيص وتوكنات Bearer و Basic",
        "توليد ملفات تراجع .reg قابلة للمراجعة مع تطبيع مفاتيح النظام ورفض رموز التحكم و BiDi وبديل hex(1) لحفظ القيم بدقة",
      ],
    },
    architectureNote: {
      en: "v1.1.0 adds zero-JS CSP HTML reports (--format html), GFM table/code-span hardening, outer-quoted secret redaction, and --only/--skip scope filters with zero Clippy warnings.",
      ar: "يضيف الإصدار v1.1.0 تقارير HTML بدون JavaScript عبر --format html وتحصين جداول GFM وإخفاء أسرار الأوامر المقتبسة، مع فلاتر --only و --skip بدون أي تحذيرات Clippy.",
    },
    tags: [
      { en: "Rust 2024", ar: "Rust 2024", isTech: true },
      { en: "Win32 Registry", ar: "Win32 Registry", isTech: true },
      { en: "Zero-JS HTML", ar: "HTML بدون JS", isTech: false },
      { en: "GFM / Undo .reg", ar: "GFM / Undo .reg", isTech: true },
    ],
    mcpTools: [],
    facts: {
      interface: { en: "CLI, HTML/GFM, Undo .reg", ar: "سطر أوامر · HTML/GFM · .reg" },
      distribution: { en: "Portable .exe, Scoop", ar: "ملف محمول .exe · Scoop" },
      safety: { en: "Read-Only, GFM/BiDi Hardened", ar: "قراءة فقط · تحصين GFM و BiDi" },
    },
  },
  {
    id: "projmedic",
    index: "08",
    name: "ProjMedic",
    featured: false,
    hasPage: true,
    ogImage: "assets/og-projmedic.png",
    previewShot: {
      src: "assets/screenshots/projmedic-light.webp",
      w: 1280,
      h: 820,
      altEn: "ProjMedic v1.1.0 Aegis Native Light egui desktop dashboard",
      altAr: "لقطة من واجهة ProjMedic v1.1.0 بتصميم Aegis Native",
    },
    category: "devtools",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/projmedic",
    repoUrl: "https://github.com/byahmadammar/projmedic",
    releasesUrl: "https://github.com/byahmadammar/projmedic/releases/latest",
    license: "MIT OR Apache-2.0",
    primaryLanguage: "Rust",
    stackLine: "Rust 2024 · egui RTL · MIT / Apache-2.0 · v1.1.0",
    installSnippet:
      "scoop bucket add byahmadammar https://github.com/byahmadammar/scoop-bucket && scoop install byahmadammar/projmedic",
    runSnippet: "projmedic inspect MyEdit.prproj --search-dir /media/raid --lang ar",
    status: { en: "v1.1.0", ar: "v1.1.0", tone: "signal" },
    shortDesc: {
      en: "Offline Premiere Pro (.prproj) inspector & relinker with Aegis Native EN/AR GUI",
      ar: "فحص وإعادة ربط ملفات Premiere Pro (.prproj) محليًا بواجهة Aegis Native بالعربية والإنجليزية",
    },
    tagline: {
      en: "Offline Adobe Premiere Pro (.prproj) inspector, BLAKE3 relinker, and safe repair tool with Aegis Native EN/AR GUI",
      ar: "فحص وإعادة ربط وإصلاح ملفات Adobe Premiere Pro (.prproj) محليًا بواجهة Aegis Native بالعربية RTL والإنجليزية",
    },
    problemSolved: {
      en: "Inspects .prproj XML offline with #![forbid(unsafe_code)], relinks moved footage via partial BLAKE3 hashes, patches exact XML byte spans with verified backups, and ships an Aegis Native Light/Dark/RTL egui GUI plus zero-JS HTML reports.",
      ar: "يفحص ملفات .prproj محليًا بدون unsafe_code، ويعيد ربط اللقطات المنقولة ببصمات BLAKE3 الجزئية، ويعدّل نطاقات XML بدقة مع نسخ احتياطية، بواجهة Aegis Native (فاتح وداكن وعربي RTL) وتقارير HTML بدون JavaScript.",
    },
    caseStudy: {
      evidence: {
        en: "v1.1.0 · Aegis Native EN/AR GUI · forbid(unsafe_code) · BLAKE3 backups",
        ar: "v1.1.0 · واجهة Aegis Native وعربي RTL · بدون unsafe_code · نسخ BLAKE3",
      },
      problem: {
        en: "Moving footage between drives breaks Premiere Pro timelines, bloated media caches waste gigabytes, and opening broken .prproj files inside Premiere just to inspect or relink media is slow and risky.",
        ar: "نقل ملفات الفيديو بين الأقراص يكسر روابط مشاريع Premiere Pro، وذاكرة الكاش تستهلك جيجابايت، وفتح مشروع معطوب داخل البرنامج لمجرد الفحص أو إعادة الربط بطيء وغير آمن.",
      },
      contribution: {
        en: "Redesigned projmedic-gui in Aegis Native Light, Dark, and full Arabic RTL with an end-to-end controls audit, upgraded standalone HTML5 and Markdown reports with zero-JS CSP, and added centralized BiDi/ANSI/C1 sanitization on top of the Rust 2024 BLAKE3 engine.",
        ar: "أعدت تصميم واجهة projmedic-gui بلغة Aegis Native (فاتح وداكن وعربي RTL كامل) مع تدقيق جميع أزرار التحكم، وطوّرت تقارير HTML5 بدون JavaScript و Markdown، وأضفت منقّيًا مركزيًا لعلامات BiDi و ANSI و C1 فوق محرك Rust 2024 و BLAKE3.",
      },
      decision: {
        en: "Built with #![forbid(unsafe_code)]. Repairs patch only targeted XML byte spans so untouched Adobe XML stays byte-for-byte verbatim, writes happen atomically after BLAKE3-verified backups, and the output is re-parsed before committing.",
        ar: "مبني بسياسة #![forbid(unsafe_code)]. تعدّل الإصلاحات نطاقات XML المحددة بالبايت فقط لتبقى بقية بنية Adobe كما هي حرفيًا، مع نسخ احتياطي مفحوص عبر BLAKE3 وحفظ ذري وإعادة قراءة للتحقق قبل الاعتماد.",
      },
    },
    summary: {
      en: "Built in Rust 2024 with #![forbid(unsafe_code)] to inspect gzip/XML .prproj timelines offline, relink moved footage via partial BLAKE3 hashes, and run byte-span XML repairs inside an Aegis Native Light/Dark/RTL desktop UI.",
      ar: "مبني بلغة Rust 2024 بدون unsafe_code لفحص مشاريع .prproj محليًا، وإعادة ربط اللقطات المنقولة ببصمات BLAKE3، وإجراء إصلاحات XML دقيقة داخل واجهة Aegis Native بالعربية والإنجليزية.",
    },
    highlights: {
      en: [
        "Aegis Native Light, Dark, and Arabic RTL egui desktop GUI (projmedic-gui) with audited controls plus zero-JS CSP HTML5, Markdown, and JSON reports",
        "Parses gzip and plain .prproj XML offline with #![forbid(unsafe_code)], normalizing Windows, macOS, Linux, and relative media paths",
        "Parallel relinker (rayon + walkdir) matching moved or renamed footage with partial BLAKE3 hashes and project health scoring",
        "Byte-span XML patching with BLAKE3-verified atomic backups, re-parse verification, and centralized BiDi/ANSI/C1 sanitization",
      ],
      ar: [
        "واجهة egui بتصميم Aegis Native (فاتح وداكن وعربي RTL كامل) مع تدقيق جميع الأزرار، وتقارير HTML5 بدون JavaScript و Markdown و JSON",
        "يقرأ ملفات .prproj المضغوطة والنصية محليًا بدون unsafe_code، ويوحّد مسارات Windows و macOS و Linux والمسارات النسبية",
        "إعادة ربط سريعة ومتوازية (rayon + walkdir) تطابق اللقطات المنقولة أو المعاد تسميتها ببصمات BLAKE3 الجزئية مع تقييم صحة المشروع",
        "تعديل محدد بالبايت مع نسخ احتياطية مفحوصة عبر BLAKE3 وإعادة قراءة للتحقق ومنقّي عرض مركزي لعلامات BiDi و ANSI و C1",
      ],
    },
    architectureNote: {
      en: "v1.1.0 upgrades the EN/AR egui GUI and zero-JS HTML/Markdown reports to Aegis Native with centralized BiDi/ANSI/C1 display hardening while leaving untouched Adobe XML byte-for-byte verbatim.",
      ar: "يرقّي الإصدار v1.1.0 واجهة egui ثنائية اللغة وتقارير HTML و Markdown بدون JavaScript إلى تصميم Aegis Native مع تحصين عرض BiDi و ANSI و C1، مع ترك بقية ملف Adobe XML كما هو حرفيًا.",
    },
    tags: [
      { en: "Rust 2024", ar: "Rust 2024", isTech: true },
      { en: "BLAKE3", ar: "BLAKE3", isTech: true },
      { en: "Aegis Native RTL", ar: "Aegis Native RTL", isTech: true },
      { en: "Zero-JS HTML", ar: "HTML بدون JS", isTech: false },
    ],
    mcpTools: [],
    facts: {
      interface: { en: "egui GUI (EN/AR), CLI, HTML", ar: "واجهة egui (EN/AR) · CLI · HTML" },
      distribution: { en: "Portable .exe, Scoop", ar: "ملف محمول .exe · Scoop" },
      safety: { en: "forbid(unsafe), BLAKE3, BiDi", ar: "منع unsafe · BLAKE3 · BiDi" },
    },
  },
  {
    id: "scoop-bucket",
    index: "09",
    name: "Scoop Bucket",
    featured: false,
    hasPage: false,
    category: "devtools",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/scoop-bucket",
    repoUrl: "https://github.com/byahmadammar/scoop-bucket",
    releasesUrl: null,
    license: "MIT",
    primaryLanguage: "JSON",
    stackLine: "JSON · Scoop · 8 Tools · MIT",
    installSnippet: "scoop bucket add byahmadammar https://github.com/byahmadammar/scoop-bucket",
    runSnippet:
      "scoop install byahmadammar/aegisfiles byahmadammar/buildreap byahmadammar/clipaegis byahmadammar/agentscrub",
    status: { en: "8 Tools", ar: "8 أدوات", tone: "signal" },
    shortDesc: {
      en: "Windows Scoop bucket packaging all 8 portable Rust tools with pinned SHA-256",
      ar: "مستودع Scoop لتثبيت كل أدواتي الثماني على Windows ببصمة SHA-256 ثابتة",
    },
    tagline: {
      en: "Windows Scoop bucket for all 8 portable Rust tools with pinned SHA-256 hashes and isolated data folders",
      ar: "مستودع Scoop لتثبيت أدواتي الثماني المحمولة على Windows ببصمة SHA-256 ثابتة ومجلدات بيانات منفصلة",
    },
    problemSolved: {
      en: "Distributes all 8 tools on Windows — AegisFiles v1.3.3, BuildReap v1.2.0, ClipAegis v1.2.0, ProjMedic v1.1.0, PersistWatch v1.1.0, InstallDiff v1.1.0, NetLedger v0.2.0, and AgentScrub v0.2.0 — with pinned SHA-256 hashes and isolated persistent data\\ folders.",
      ar: "يوزّع أدواتي الثماني على Windows — AegisFiles v1.3.3 و BuildReap v1.2.0 و ClipAegis v1.2.0 و ProjMedic v1.1.0 و PersistWatch v1.1.0 و InstallDiff v1.1.0 و NetLedger v0.2.0 و AgentScrub v0.2.0 — ببصمات SHA-256 ثابتة ومجلدات data\\ محمولة منفصلة.",
    },
    summary: {
      en: "Scoop manifest repository distributing all 8 Rust tools (AegisFiles, BuildReap, ClipAegis, ProjMedic, PersistWatch, InstallDiff, NetLedger, AgentScrub) with pinned release hashes and persistent isolated data\\ directories.",
      ar: "مستودع حزم Scoop يوزّع أدواتي الثماني بلغة Rust (AegisFiles و BuildReap و ClipAegis و ProjMedic و PersistWatch و InstallDiff و NetLedger و AgentScrub) ببصمات SHA-256 ثابتة ومجلدات بيانات محمولة.",
    },
    highlights: {
      en: [
        "Packages all 8 tools for one-command Windows installs: AegisFiles v1.3.3, BuildReap v1.2.0, ClipAegis v1.2.0, ProjMedic v1.1.0, PersistWatch v1.1.0, InstallDiff v1.1.0, NetLedger v0.2.0, and AgentScrub v0.2.0",
        "Pins SHA-256 hashes against GitHub Release archives before extraction",
        "Keeps portable data\\ folders intact across upgrades without touching the Windows Registry",
      ],
      ar: [
        "يوفّر الأدوات الثماني للتثبيت بأمر واحد على Windows: AegisFiles v1.3.3 و BuildReap v1.2.0 و ClipAegis v1.2.0 و ProjMedic v1.1.0 و PersistWatch v1.1.0 و InstallDiff v1.1.0 و NetLedger v0.2.0 و AgentScrub v0.2.0",
        "يتحقق من بصمة SHA-256 لكل إصدار على GitHub قبل التثبيت",
        "يحافظ على مجلدات data\\ المحمولة عند التحديث بدون أي كتابة في Registry",
      ],
    },
    architectureNote: {
      en: "Pairs autoupdate manifests with pinned SHA-256 checks and Scoop persist mappings so all 8 tools stay cleanly portable.",
      ar: "يربط ملفات التحديث التلقائي بفحص SHA-256 وإعدادات persist في Scoop لتبقى الأدوات الثماني محمولة ونظيفة.",
    },
    tags: [
      { en: "Scoop", ar: "Scoop", isTech: true },
      { en: "8 Tools", ar: "8 أدوات", isTech: false },
      { en: "SHA-256", ar: "SHA-256", isTech: true },
    ],
    mcpTools: [],
    facts: {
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
    hasPage: false,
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
    shortDesc: {
      en: "Private Windows thermal and power utility for Dell XPS laptops",
      ar: "أداة خاصة للتحكم في التبريد والطاقة لأجهزة Dell XPS على Windows",
    },
    tagline: {
      en: "Lightweight Windows thermal and power utility for Dell XPS laptops",
      ar: "أداة خفيفة للتحكم في التبريد والطاقة لأجهزة Dell XPS على Windows",
    },
    problemSolved: {
      en: "Private Windows tool I am building for Dell XPS thermal profiles and battery charge limits without heavy OEM background services.",
      ar: "أداة Windows خاصة أعمل عليها حاليًا لتبديل أنماط التبريد وحدود شحن البطارية على Dell XPS بدون خدمات الشركة الخلفية الثقيلة.",
    },
    summary: {
      en: "Private Windows utility for quick thermal-profile switching, battery charge limits, and local hardware monitoring without OEM background services. The repo is private and not on GitHub yet.",
      ar: "أداة خاصة لنظام Windows لتبديل أنماط التبريد وحدود الشحن ومراقبة الحرارة والطاقة محليًا بدون خدمات خلفية ثقيلة. المستودع خاص ولم أنشره على GitHub بعد.",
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
          en: "Stopped unreadable bookmarks files from being overwritten on the next save, preventing silent data loss on partial reads.",
          ar: "منع الكتابة فوق ملف Bookmarks غير المقروء عند الحفظ التالي حتى لا تضيع بيانات المستخدم بصمت.",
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
          en: "Stopped unreadable tags files from being wiped on later writes when I/O or parse errors happen.",
          ar: "حماية ملفات Tags غير المقروءة من المسح عند الحفظ اللاحق لو حصل خطأ في القراءة أو التحليل.",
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
          en: "Fixed FLAC audio conversion failing when the final audio block had fewer than 16 frames.",
          ar: "إصلاح فشل التحويل لصيغة FLAC عندما تحتوي آخر كتلة صوتية على أقل من 16 إطارًا.",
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
          en: "Added BuildReap, ClipAegis, and AegisFiles MCP servers to TensorBlock/awesome-mcp-servers.",
          ar: "إضافة خوادم MCP لمشاريع BuildReap و ClipAegis و AegisFiles في دليل TensorBlock/awesome-mcp-servers.",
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
          en: "Added AegisFiles, BuildReap, and ClipAegis to jaywcjlove/awesome-rust-apps.",
          ar: "إضافة AegisFiles و BuildReap و ClipAegis في دليل jaywcjlove/awesome-rust-apps.",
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
          en: "Jujutsu VCS (Rust): pass git fetch refspecs over --stdin to avoid OS command-line length limits.",
          ar: "مشروع Jujutsu VCS (بلغة Rust): تمرير معاملات git fetch refspecs عبر --stdin لتجنّب حد طول سطر الأوامر.",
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
          en: "Google OSV-SCALIBR: fix trailing-comment parsing on TOML headers in Python lockfile extractors.",
          ar: "مكتبة Google OSV-SCALIBR: إصلاح قراءة التعليقات في نهاية ترويسات TOML داخل أداة فحص lockfiles لمشاريع Python.",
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
          en: "osquery: escape apt_sources list filenames consistently with URItoFileName and strip embedded URI credentials.",
          ar: "مشروع osquery: ضبط معالجة أسماء ملفات apt_sources مع URItoFileName وإزالة بيانات الدخول من الروابط حتى لا تتسرب.",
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
    label: "AegisFiles v1.3.3",
    command: "scoop install byahmadammar/aegisfiles",
  },
  {
    id: "buildreap",
    label: "BuildReap v1.2.0",
    command: "scoop install byahmadammar/buildreap",
  },
  {
    id: "clipaegis",
    label: "ClipAegis v1.2.0",
    command: "scoop install byahmadammar/clipaegis",
  },
  {
    id: "agentscrub",
    label: "AgentScrub v0.2.0",
    command: "scoop install byahmadammar/agentscrub",
  },
  {
    id: "projmedic",
    label: "ProjMedic v1.1.0",
    command: "scoop install byahmadammar/projmedic",
  },
  {
    id: "persistwatch",
    label: "PersistWatch v1.1.0",
    command: "scoop install byahmadammar/persistwatch",
  },
  {
    id: "netledger",
    label: "NetLedger v0.2.0",
    command: "scoop install byahmadammar/netledger",
  },
  {
    id: "installdiff",
    label: "InstallDiff v1.1.0",
    command: "scoop install byahmadammar/installdiff",
  },
];
