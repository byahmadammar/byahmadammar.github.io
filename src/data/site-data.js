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
      en: "Portable Windows 11 file manager with Arabic RTL and crash-recovery journals",
      ar: "مدير ملفات محمول لنظام Windows 11 بدعم العربية RTL وسجلات استرداد عند الأعطال",
    },
    problemSolved: {
      en: "Portable GPUI + D3D11 file manager for Windows 11 built on MIT-licensed gelenmedya/rustyfiles. Adds Everything IPC search, Arabic RTL, .rnj v2 recovery journals, SHA-256 checks, and a read-only MCP server.",
      ar: "مدير ملفات محمول لنظام Windows 11 بواجهة GPUI و Direct3D 11، مبني على gelenmedya/rustyfiles (رخصة MIT). يضيف بحث Everything IPC، ودعم العربية RTL، وسجلات استرداد .rnj v2، وفحص SHA-256، وخادم MCP للقراءة فقط.",
    },
    caseStudy: {
      evidence: {
        en: "v1.3.2 · Static CRT · 0 Registry writes · .rnj v2 recovery",
        ar: "v1.3.2 · Static CRT · بدون كتابة في Registry · استرداد .rnj v2",
      },
      problem: {
        en: "Windows File Explorer is slow at full-drive search, scatters settings across the Registry and %APPDATA%, and can leave interrupted batch renames half-finished.",
        ar: "مستكشف Windows بطيء في البحث الشامل، ويوزّع إعداداته بين Registry و %APPDATA%، ولو انقطعت إعادة تسمية عدة ملفات يتركها ناقصة.",
      },
      contribution: {
        en: "Built on MIT-licensed gelenmedya/rustyfiles (with 11 ported upstream security, crash, and RTL fixes). Added portable Windows 11 mode, Everything WM_COPYDATA search, Arabic normalization, recovery journals, SHA-256 sidecar checks, --ce-doctor, and a read-only MCP server.",
        ar: "بنيته فوق مشروع gelenmedya/rustyfiles (رخصة MIT) مع نقل 11 إصلاحًا من المشروع الأصلي للأمان والاستقرار و RTL. أضفت وضع التشغيل المحمول لنظام Windows 11، وبحث Everything IPC، والبحث العربي المرن، وسجلات الاسترداد، وفحص SHA-256، وأمر --ce-doctor، وخادم MCP للقراءة فقط.",
      },
      decision: {
        en: "Compiled with static CRT (+crt-static) so portable mode keeps config and .rnj v2 / .jrn journals next to the executable with zero Registry writes. Ctrl+Z copy undo checks the open file handle identity, and F2 rename strips stray BiDi marks in Arabic.",
        ar: "بنيته بخيار Static-CRT (+crt-static) حتى يحفظ الإعدادات وسجلات .rnj v2 و .jrn بجانب الملف التنفيذي بدون أي كتابة في Registry. كما يربط التراجع عبر Ctrl+Z بهوية الملف المفتوح، وينظّف علامات BiDi الزائدة عند إعادة التسمية عبر F2.",
      },
      upstreamCredit: {
        repo: "gelenmedya/rustyfiles",
        url: "https://github.com/gelenmedya/rustyfiles",
        en: "Built on Özer Güzel's MIT-licensed codebase (11 ported fixes; 3 of my fixes merged upstream):",
        ar: "مبني على كود Özer Güzel برخصة MIT (نقلت 11 إصلاحًا منه ودُمجت 3 من إصلاحاتي فيه):",
      },
    },
    summary: {
      en: "Extends MIT-licensed gelenmedya/rustyfiles into a self-contained Windows 11 binary that keeps every setting and journal beside the .exe instead of touching the Registry or %APPDATA%.",
      ar: "يبني فوق مشروع gelenmedya/rustyfiles (رخصة MIT) ملفًا محمولًا مستقلًا لنظام Windows 11 يحفظ كل الإعدادات والسجلات بجانب البرنامج بدون تعديل Registry أو %APPDATA%.",
    },
    highlights: {
      en: [
        "Instant Everything search via WM_COPYDATA IPC, with a built-in native fallback when Everything is not running",
        "Arabic RTL layout with hamza and ta-marbuta search normalization (أ/إ/آ -> ا, ة -> ه, ى -> ي) and F2 BiDi mark cleanup",
        "Crash-safe .rnj v2 batch-rename and .jrn copy/move journals, plus handle-bound Recycle-Bin Copy Undo (Ctrl+Z)",
        "Streaming SHA-256 sidecar verification, zero-write --ce-doctor diagnostics, and a read-only MCP server (3 tools)",
      ],
      ar: [
        "بحث فوري عبر Everything WM_COPYDATA IPC مع بديل مدمج يعمل تلقائيًا عند إيقاف Everything",
        "واجهة عربية RTL كاملة مع بحث مرن يوحّد الهمزات والتاء المربوطة، وتنظيف علامات BiDi الزائدة عند إعادة التسمية عبر F2",
        "سجلات استرداد .rnj v2 لإعادة التسمية الجماعية و .jrn للنسخ والنقل، مع تراجع Ctrl+Z مرتبط بهوية الملف المفتوح",
        "فحص مباشر لبصمات SHA-256، وأمر --ce-doctor لفحص الوضع المحمول بدون كتابة، وخادم MCP للقراءة فقط (3 أدوات)",
      ],
    },
    architectureNote: {
      en: "Ported 11 upstream security, crash, and RTL fixes from gelenmedya/rustyfiles v1.3.2 to v1.3.4, added --ce-doctor for read-only portable health checks, and packaged releases via Scoop.",
      ar: "نقلت 11 إصلاحًا للأمان والاستقرار و RTL من إصدارات gelenmedya/rustyfiles من v1.3.2 إلى v1.3.4، وأضفت أمر --ce-doctor لفحص الوضع المحمول بدون تعديل القرص، مع حزمة تثبيت عبر Scoop.",
    },
    tags: [
      { en: "Rust", ar: "Rust", isTech: true },
      { en: "GPUI / D3D11", ar: "GPUI / D3D11", isTech: true },
      { en: "Win32 IPC", ar: "Win32 IPC", isTech: true },
      { en: "Arabic RTL", ar: "دعم العربية RTL", isTech: false },
    ],
    mcpTools: ["search_everything", "ce_doctor", "verify_sha256"],
    facts: {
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
      en: "NTFS build and local AI cache cleaner across 74 rules",
      ar: "تنظيف مخلفات البناء وكاش نماذج AI على NTFS عبر 74 قاعدة",
    },
    tagline: {
      en: "Windows build-artifact and local AI cache cleaner with NTFS safeguards",
      ar: "تنظيف آمن لمخلفات البناء وكاش نماذج AI المحلية على Windows",
    },
    problemSolved: {
      en: "One static-CRT Windows binary with an EN/AR egui GUI, ratatui TUI, clap CLI, and stdio MCP server across 74 build-artifact and local AI cache rules (56 tests).",
      ar: "ملف محمول واحد لنظام Windows يجمع واجهة egui بالعربية والإنجليزية، وواجهة ratatui، و CLI، وخادم MCP عبر 74 قاعدة لمخلفات البناء وكاش AI (56 اختبارًا).",
    },
    caseStudy: {
      evidence: {
        en: "v1.1.0 · 74 rules · 56 tests · NTFS hardlink dedup",
        ar: "v1.1.0 · 74 قاعدة · 56 اختبارًا · حساب دقيق لروابط NTFS",
      },
      problem: {
        en: "Old target/, node_modules, .venv, and local LLM caches fill up SSDs fast, while simple cleaners can wipe active Git work or miscount NTFS hardlinked stores like pnpm.",
        ar: "مجلدات target/ و node_modules و .venv وكاش النماذج المحلية تملأ القرص بسرعة، وأدوات التنظيف العادية قد تحذف تعديلات Git غير المحفوظة أو تخطئ في حساب روابط NTFS الصلبة مثل pnpm.",
      },
      contribution: {
        en: "Built a single static-CRT Rust binary for Windows with an EN/AR egui desktop UI, ratatui TUI, clap CLI, and stdio MCP server covering 74 artifact and AI cache rules with 56 tests.",
        ar: "بنيت ملفًا محمولًا واحدًا بلغة Rust لنظام Windows يضم واجهة egui ثنائية اللغة، وواجهة ratatui، و CLI، وخادم MCP مع 74 قاعدة لمخلفات البناء وكاش AI و56 اختبارًا آليًا.",
      },
      decision: {
        en: "Uses Win32 GetCompressedFileSizeW and GetFileInformationByHandle (vol_serial, file_index, nNumberOfLinks) to calculate real reclaimed bytes across hardlinks, blocks dirty Git repos and open Restart Manager handles, and signs dry-run plans with SHA-256 and TOCTOU file-ID locks.",
        ar: "يستدعي Win32 GetCompressedFileSizeW و GetFileInformationByHandle لحساب المساحة الفعلية بعد استبعاد تكرار الروابط الصلبة (Hardlinks)، ويحمي مستودعات Git ذات التعديلات غير المحفوظة والملفات المفتوحة عبر Restart Manager، ويوقّع خطط Dry-Run عبر SHA-256 وأقفال TOCTOU.",
      },
    },
    summary: {
      en: "Built to reclaim gigabytes of stale developer folders without risking active work: every scan measures physical NTFS disk space first, locks live projects, and requires a signed plan before deleting a single file.",
      ar: "مصمم لاستعادة جيجابايت من مجلدات البناء القديمة بدون مخاطرة بملفاتك النشطة: كل فحص يقيس المساحة الفعلية على NTFS أولًا، ويقفل المشاريع قيد العمل، ويطلب خطة موقّعة قبل حذف أي ملف.",
    },
    highlights: {
      en: [
        "74 manifest-anchored rules covering build outputs (target/, node_modules, .venv), package caches, and local AI caches (HuggingFace, Ollama, LM Studio, PyTorch)",
        "True NTFS physical-byte math via GetCompressedFileSizeW and GetFileInformationByHandle so pnpm hardlinks are never double-counted",
        "Active-project shield locking dirty Git repos, open Win32 handles (Restart Manager), and pinned keep_list.json paths",
        "SHA-256 signed dry-run plans, TOCTOU file-ID re-checks before delete, and NTFS junction guards covered by 56 automated tests",
      ],
      ar: [
        "74 قاعدة مرتبطة بملفات المشاريع تغطي مخلفات البناء (target/ و node_modules و .venv) وكاش الحزم ونماذج AI المحلية (HuggingFace و Ollama و LM Studio و PyTorch)",
        "حساب دقيق للمساحة الفعلية على NTFS عبر GetCompressedFileSizeW و GetFileInformationByHandle حتى لا تُحسب روابط pnpm الصلبة مرتين",
        "حماية للمشاريع النشطة تقفل مستودعات Git ذات التعديلات غير المحفوظة، والملفات المفتوحة عبر Restart Manager، والمسارات المثبتة في keep_list.json",
        "خطط معاينة موقّعة عبر SHA-256، وإعادة فحص TOCTOU لهوية الملف قبل الحذف، وحماية وصلات NTFS Junction عبر 56 اختبارًا آليًا",
      ],
    },
    architectureNote: {
      en: "Ships as a single portable .exe via GitHub Releases and Scoop, including redacted shareable HTML reports (buildreap scan --html) and bilingual EN/AR RTL desktop screens.",
      ar: "يصدر كملف .exe محمول واحد عبر GitHub Releases و Scoop، مع تقارير HTML قابلة للمشاركة بدون مسارات حساسة عبر buildreap scan --html وواجهة سطح مكتب عربية وإنجليزية.",
    },
    tags: [
      { en: "Rust", ar: "Rust", isTech: true },
      { en: "Win32 / NTFS", ar: "Win32 / NTFS", isTech: true },
      { en: "egui + ratatui", ar: "egui + ratatui", isTech: true },
      { en: "SHA-256 Plans", ar: "خطط SHA-256", isTech: false },
    ],
    mcpTools: ["scan_developer_bloat", "preview_cleanup_plan", "reclaim_approved_plan"],
    facts: {
      interface: { en: "egui GUI, TUI, CLI, MCP", ar: "واجهة egui · TUI · CLI · MCP" },
      distribution: { en: "Portable .exe, Scoop", ar: "ملف محمول .exe · Scoop" },
      safety: { en: "56 Tests, SHA-256 & TOCTOU", ar: "56 اختبارًا · SHA-256 و TOCTOU" },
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
    installSnippet: "cargo install --git https://github.com/byahmadammar/agentscrub",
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
      en: "Terminal log compressor and secret redactor for coding agents",
      ar: "أداة لضغط سجلات الطرفية وإخفاء الأسرار قبل إرسالها لوكلاء البرمجة",
    },
    problemSolved: {
      en: "Cross-platform Rust CLI and optional stdio MCP server that strips ANSI spinner floods, keeps compiler errors intact, and redacts credentials across 25+ rules plus Shannon entropy checks (248 down to 15 lines in the README example).",
      ar: "أداة CLI بلغة Rust تعمل على كل الأنظمة مع خادم MCP اختياري عبر stdio. تزيل رموز ANSI وشرائط التقدم وتحتفظ بأخطاء البناء وتخفي الأسرار عبر أكثر من 25 قاعدة مع تحليل Entropy (قلّصت 248 سطرًا إلى 15 في مثال README).",
    },
    caseStudy: {
      evidence: {
        en: "README example · 248 -> 15 lines (-97.1% tokens) · 2 secrets redacted",
        ar: "مثال README · 248 ← 15 سطرًا (-97.1% توكنات) · إخفاء سرّين",
      },
      problem: {
        en: "Coding agents running cargo, npm, pytest, or docker waste context on ANSI progress floods and risk sending API keys or database URLs printed to stdout.",
        ar: "عندما يشغّل وكيل البرمجة cargo أو npm أو pytest أو docker، تستهلك رموز ANSI وشرائط التقدم نافذة السياق وقد تسرّب مفاتيح API أو روابط قواعد البيانات في المخرجات.",
      },
      contribution: {
        en: "Built a cross-platform Rust CLI and optional stdio MCP server (scrub_log, scrub_file, analyze_secrets, opt-in run_and_scrub) with no external runtime dependencies.",
        ar: "بنيت أداة CLI بلغة Rust وخادم MCP اختياريًا عبر stdio (بأدوات scrub_log و scrub_file و analyze_secrets و run_and_scrub الاختيارية) بدون أي مكتبات تشغيل خارجية.",
      },
      decision: {
        en: "Compiled with #![forbid(unsafe_code)]. Compiler errors and stack traces are pinned before deduplication so real diagnostics survive compression. Stats print to stderr only, and MCP command execution stays off unless --allow-exec is passed.",
        ar: "مبني بسياسة #![forbid(unsafe_code)]. يثبّت أخطاء البناء وسجل الخطأ (Stack Trace) قبل ضغط التكرار حتى لا تضيع تفاصيل الخطأ. تطبع الإحصاءات على stderr فقط، وتنفيذ الأوامر في MCP مغلق ما لم يُمرَّر --allow-exec.",
      },
    },
    summary: {
      en: "Sits in a shell pipe or local MCP loop between noisy build tools and coding agents, cutting thousands of redundant tokens down to the lines that actually explain what failed.",
      ar: "يعمل داخل أنبوب الأوامر (pipe) أو خادم MCP المحلي بين أدوات البناء ووكيل البرمجة، فيحذف الضوضاء المتكررة ويبقي الأسطر التي تشرح سبب الخطأ فعلًا.",
    },
    highlights: {
      en: [
        "Strips ANSI CSI/OSC codes, \\r overwrites, Braille spinners, and repeated INFO bursts while pinning compiler errors and stack traces",
        "Redacts API keys, database URL credentials, JWTs, PEM blocks, and emails via 25+ pattern rules plus Shannon entropy checks",
        "README example: trims a 248-line noisy build log to 15 lines (~9,908 down to ~290 tokens, -97.1%) with 2 secrets redacted",
        "Compiled with #![forbid(unsafe_code)] and zero external runtime dependencies, with optional local stdio MCP (agentscrub mcp)",
      ],
      ar: [
        "يزيل رموز ANSI وتكرارات \\r ومؤشرات التحميل ورسائل INFO المتكررة مع تثبيت أخطاء البناء وسجل الخطأ (Stack Trace)",
        "يخفي مفاتيح API وبيانات قواعد البيانات ورموز JWT وملفات PEM وعناوين البريد عبر أكثر من 25 قاعدة مع تحليل Entropy",
        "مثال من README: قلّص سجل بناء من 248 سطرًا إلى 15 سطرًا (~9,908 إلى ~290 توكن، -97.1%) مع إخفاء سرّين",
        "مبني بسياسة #![forbid(unsafe_code)] بدون مكتبات تشغيل خارجية، مع خادم MCP اختياري عبر stdio عبر الأمر agentscrub mcp",
      ],
    },
    architectureNote: {
      en: "Works across Windows, macOS, and Linux with Claude Code, Codex, Cursor, Aider, Antigravity, and Copilot CLI pipelines without needing a daemon or background service.",
      ar: "يعمل على Windows و macOS و Linux مع Claude Code و Codex و Cursor و Aider و Antigravity و Copilot CLI بدون أي خدمة خلفية أو إعدادات معقدة.",
    },
    tags: [
      { en: "Rust", ar: "Rust", isTech: true },
      { en: "forbid(unsafe_code)", ar: "forbid(unsafe_code)", isTech: true },
      { en: "MCP stdio", ar: "MCP stdio", isTech: true },
      { en: "Secret Redaction", ar: "إخفاء الأسرار", isTech: false },
    ],
    mcpTools: ["scrub_log", "scrub_file", "analyze_secrets", "run_and_scrub"],
    facts: {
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
      en: "Encrypted Windows clipboard vault with an in-memory secret filter",
      ar: "خزنة حافظة مشفرة لنظام Windows مع فلتر أسرار في الذاكرة و OCR محلي",
    },
    problemSolved: {
      en: "Encrypts Windows clipboard history with DPAPI + AES-256-GCM while keeping 65 secret patterns off disk, with 30s auto-clear, offline WinRT OCR, 9.52 ms Panic Wipe, and a redacting MCP server (78 tests).",
      ar: "يشفّر سجل الحافظة في Windows بتشفير DPAPI و AES-256-GCM ويمنع حفظ 65 نمطًا من الأسرار على القرص، مع مسح تلقائي بعد 30 ثانية و OCR محلي ومسح طارئ في 9.52 ms وخادم MCP بفلترة الأسرار (78 اختبارًا).",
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
        en: "Built a single portable Rust binary for Windows with an Alt+V HUD, EN/AR egui UI, CLI, offline WinRT OCR, and a redacting stdio MCP server covered by 78 automated tests.",
        ar: "بنيت ملفًا محمولًا واحدًا بلغة Rust لنظام Windows يضم قائمة Alt+V وواجهة egui ثنائية اللغة و CLI و OCR محلي وخادم MCP بفلترة الأسرار، مع 78 اختبارًا آليًا.",
      },
      decision: {
        en: "Checks 65 DFA secret patterns plus Luhn and BIP-39 in RAM before writing anything to disk, encrypts vault keys with Windows DPAPI + AES-256-GCM (Zeroizing key buffers and atomic MoveFileExW writes), and respects Windows 11 clipboard exclusion flags.",
        ar: "يفحص 65 نمطًا من الأسرار عبر DFA مع Luhn و BIP-39 في الذاكرة قبل حفظ أي شيء على القرص، ويشفّر المفاتيح بتشفير DPAPI و AES-256-GCM مع تصفير المفاتيح من الذاكرة وحفظ آمن عبر MoveFileExW واحترام استثناءات حافظة Windows 11.",
      },
    },
    summary: {
      en: "Watches the Windows clipboard in memory first so secrets never touch disk, while normal text and images are encrypted into a portable local vault you can search offline or share safely with coding agents.",
      ar: "يفحص ما تنسخه في الذاكرة أولًا حتى لا يصل أي سر إلى القرص، بينما تُشفَّر النصوص والصور العادية داخل خزنة محلية محمولة يمكنك البحث فيها بدون إنترنت أو مشاركتها بأمان مع وكلاء البرمجة.",
    },
    highlights: {
      en: [
        "65-rule DFA secret filter plus Luhn, BIP-39, and URL-auth checks run in RAM so matched credentials never hit disk and auto-clear after 30s",
        "Portable DPAPI (CryptProtectData) + AES-256-GCM vault with Zeroizing key schedules and atomic MoveFileExW writes",
        "Offline Windows.Media.Ocr for English and Arabic, Ctrl+Shift+R paste sanitizer, and 9.52 ms Panic Wipe (measured in v1.1.0)",
        "Redacting stdio MCP server (5 tools) with Windows 11 clipboard exclusions and password-manager ignore rules, verified by 78 tests",
      ],
      ar: [
        "فلتر أسرار في الذاكرة عبر 65 قاعدة DFA مع فحوصات Luhn و BIP-39 وروابط الدخول يمنع حفظ الأسرار على القرص ويمسحها بعد 30 ثانية",
        "خزنة محمولة بتشفير DPAPI (CryptProtectData) و AES-256-GCM مع تصفير المفاتيح من الذاكرة وحفظ آمن عبر MoveFileExW",
        "استخراج النص من الصور محليًا (OCR) عبر Windows.Media.Ocr للعربية والإنجليزية، ومنظّف لصق عبر Ctrl+Shift+R، ومسح طارئ في 9.52 ms",
        "خادم MCP عبر stdio بفلترة الأسرار (5 أدوات) مع احترام استثناءات Windows 11 وتجاهل برامج كلمات المرور، عبر 78 اختبارًا",
      ],
    },
    architectureNote: {
      en: "Ignores major password managers automatically and bundles the Alt+V quick HUD, EN/AR egui desktop window, CLI, offline WinRT OCR, and stdio MCP server into one portable .exe.",
      ar: "يتجاهل برامج كلمات المرور الشائعة تلقائيًا، ويجمع قائمة Alt+V السريعة وواجهة egui ثنائية اللغة و CLI و WinRT OCR وخادم stdio MCP في ملف .exe محمول واحد.",
    },
    tags: [
      { en: "Rust", ar: "Rust", isTech: true },
      { en: "DPAPI / AES-GCM", ar: "DPAPI / AES-GCM", isTech: true },
      { en: "WinRT OCR", ar: "WinRT OCR", isTech: true },
    ],
    mcpTools: ["list_recent_clips", "search_clips", "get_clip_redacted", "sanitize_text_for_ai", "vault_security_status"],
    facts: {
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
      en: "Read-only Rust CLI and ratatui TUI inspecting 7 Windows persistence surfaces with WinVerifyTrust Authenticode checks, MITRE ATT&CK scoring, and baseline drift diffing.",
      ar: "أداة CLI وواجهة ratatui للقراءة فقط تفحص 7 مسارات للتشغيل التلقائي في Windows مع فحص WinVerifyTrust وتقييم MITRE ATT&CK.",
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
      en: "Read-only Rust monitor using Windows IP Helper APIs to log outbound TCPv4/TCPv6 sockets, hash owning binaries, check cached Authenticode signatures offline, track SQLite baselines, and export CSV/JSON.",
      ar: "أداة مراقبة للقراءة فقط تستخدم Windows IP Helper لتسجيل اتصالات TCPv4/TCPv6 الصادرة وحساب بصمة الملفات وبناء سجل أساس في SQLite.",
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
      en: "Windows Rust CLI that snapshots 8 system scopes before and after running an installer, filters OS cache noise, diffs PATH and hosts semantically, and exports reviewable rollback .reg files.",
      ar: "أداة CLI بلغة Rust لنظام Windows تقارن 8 أماكن في النظام قبل التثبيت وبعده، وتستبعد ضوضاء النظام، وتصدر ملفات .reg قابلة للمراجعة للتراجع.",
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
      en: "Built in Rust 2024 with forbid(unsafe_code) to inspect gzip/XML .prproj timelines offline, relink moved or renamed footage via partial BLAKE3 hashes, and run byte-span XML repairs with verified backups.",
      ar: "مبني بلغة Rust 2024 بدون unsafe_code لفحص ملفات .prproj محليًا، وإعادة ربط اللقطات المنقولة ببصمات BLAKE3، وإصلاح XML بدقة مع نسخ احتياطية.",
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
      ar: "يوزّع AegisFiles v1.3.2 و BuildReap v1.1.0 و ClipAegis v1.1.0 على Windows ببصمات SHA-256 ثابتة ومجلدات data\\ محمولة منفصلة.",
    },
    summary: {
      en: "Scoop manifest repo distributing AegisFiles (v1.3.2), BuildReap (v1.1.0), and ClipAegis (v1.1.0) with pinned release hashes and persistent isolated data\\ directories.",
      ar: "مستودع حزم Scoop يوزّع AegisFiles و BuildReap و ClipAegis ببصمات SHA-256 ثابتة ومجلدات بيانات محمولة.",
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
        "يحافظ على مجلدات data\\ المحمولة عند التحديث بدون كتابة في Registry",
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
