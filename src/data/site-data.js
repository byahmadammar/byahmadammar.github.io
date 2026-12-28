/**
 * Grounded Portfolio Data — Ahmed Ammar (@byahmadammar)
 * Every public repository URL, release version, license, screenshot, CLI/GUI interface,
 * and upstream PR citation is verified directly against live GitHub repositories.
 * Private / unindexed projects (XPS Command Center) carry zero fabricated URLs or releases.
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
    en: "High School Student",
    ar: "طالب ثانوي",
  },
  location: {
    en: "Egypt",
    ar: "مصر",
  },
};

export const PROJECT_CATEGORIES = [
  { id: "all", en: "All", ar: "الكل" },
  { id: "security", en: "Security", ar: "الأمن السيبراني" },
  { id: "systems", en: "Systems & Windows", ar: "الأنظمة و Windows" },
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
      en: "Portable Win11 file manager, Arabic RTL & crash-recovery journals",
      ar: "مدير ملفات محمول لنظام Windows 11 بدعم العربية RTL وسجلات استرداد",
    },
    tagline: {
      en: "Portable Windows 11 file manager with crash-recovery journals & Arabic RTL",
      ar: "مدير ملفات محمول لنظام Windows 11 بسجلات استرداد للأعطال ودعم أصيل للعربية RTL",
    },
    problemSolved: {
      en: "Portable GPUI + Direct3D 11 Windows 11 file manager built on MIT-licensed gelenmedya/rustyfiles, adding Everything WM_COPYDATA search, Arabic normalization, .rnj v2 / .jrn crash-recovery journals, streaming SHA-256 verification, and a read-only MCP server.",
      ar: "مدير ملفات محمول بواجهة GPUI و Direct3D 11 لنظام Windows 11 مبني على مشروع gelenmedya/rustyfiles المرخّص بموجب MIT، مع بحث Everything IPC وبحث عربي ذكي وسجلات استرداد .rnj v2 و .jrn وفحص SHA-256 وخادم MCP للقراءة فقط.",
    },
    caseStudy: {
      evidence: {
        en: "v1.3.2 · Static CRT · 0 Registry writes · .rnj v2 recovery",
        ar: "v1.3.2 · Static CRT · بدون كتابة في Registry · استرداد .rnj v2",
      },
      problem: {
        en: "Windows File Explorer struggles with instant drive-wide search, scatters state across the Registry and %APPDATA%, and can leave interrupted batch renames half-applied.",
        ar: "يعاني مستكشف Windows من بطء البحث الشامل وتبعثر الإعدادات في Registry و %APPDATA%، ولا يسترد عمليات إعادة التسمية الجماعية عند انقطاعها.",
      },
      contribution: {
        en: "Built on MIT-licensed gelenmedya/rustyfiles (incorporating 11 ported upstream security, crash, and RTL fixes) and extended for portable Windows 11 use with Everything WM_COPYDATA search, Arabic normalization, crash-recovery journals, SHA-256 sidecar checks, --ce-doctor, and a read-only MCP server.",
        ar: "مبني بشفافية على مشروع gelenmedya/rustyfiles المرخّص بموجب MIT (مع دمج 11 إصلاحًا من المصدر الأصلي للأمان والاستقرار و RTL) ومطوّر للعمل المحمول على Windows 11 مع بحث Everything IPC وتوحيد أحرف البحث العربي وسجلات الاسترداد وفحص SHA-256 وخادم MCP للقراءة فقط.",
      },
      decision: {
        en: "Compiled with static CRT (+crt-static) so portable mode keeps all config and .rnj v2 / .jrn recovery journals beside the binary with zero Registry writes, binds Ctrl+Z copy undo to the open file handle identity, and strips F2 BiDi isolate marks cleanly in Arabic RTL.",
        ar: "مبني بخيار Static-CRT (+crt-static) لحفظ الإعدادات وسجلات الاسترداد .rnj v2 و .jrn بجانب الملف التنفيذي بدون أي كتابة في Registry، مع ربط التراجع عن النسخ بمعرّف الملف المفتوح وتنظيف علامات BiDi عند إعادة التسمية بالعربية.",
      },
      upstreamCredit: {
        repo: "gelenmedya/rustyfiles",
        url: "https://github.com/gelenmedya/rustyfiles",
        en: "Built on Özer Güzel's MIT-licensed codebase (11 ported fixes; 3 of Ahmed's fixes merged upstream):",
        ar: "مبني على المشروع الأصلي المرخّص بموجب MIT، مع دمج 11 إصلاحًا منه و3 إصلاحات من أحمد في مستودع:",
      },
    },
    summary: {
      en: "Built on MIT-licensed gelenmedya/rustyfiles as a single portable Rust + GPUI Windows 11 workspace compiled with static CRT so portable mode writes nothing to the Registry or %APPDATA%. Adds Everything IPC search, smart Arabic normalization, transactional rename/copy recovery journals, streaming SHA-256 verification, and a read-only MCP server.",
      ar: "مبني على مشروع gelenmedya/rustyfiles المرخّص بـ MIT كمساحة عمل محمولة بلغة Rust و GPUI مبنية بـ Static-CRT بدون كتابة في Registry أو %APPDATA%، مع بحث Everything IPC وتوحيد أحرف البحث العربي وسجلات الاسترداد وخادم MCP للقراءة فقط.",
    },
    highlights: {
      en: [
        "Built transparently on MIT-licensed gelenmedya/rustyfiles with 11 ported upstream v1.3.2 to v1.3.4 security, crash, and RTL fixes",
        "Portable static-CRT (+crt-static) GPUI + Direct3D 11 binary keeping config and journals beside the executable",
        "Everything WM_COPYDATA IPC search with native fallback, Smart Arabic normalization, and F2 BiDi isolate-mark cleanup",
        "Transactional .rnj v2 batch-rename and .jrn copy/move recovery journals, handle-bound Recycle-Bin Copy Undo, and strictly read-only MCP server (3 tools)",
      ],
      ar: [
        "مبني بشفافية على مشروع gelenmedya/rustyfiles المرخّص بـ MIT مع دمج 11 إصلاحًا من الإصدارات v1.3.2 إلى v1.3.4 للأمان والاستقرار و RTL",
        "ملف تنفيذي محمول بـ GPUI و Direct3D 11 مبني بـ Static-CRT يحفظ الإعدادات والسجلات بجانب البرنامج",
        "بحث عبر Everything WM_COPYDATA IPC مع مسار بديل وبحث عربي ذكي وتنظيف علامات BiDi عند الضغط على F2",
        "استرداد آمن ضد الأعطال عبر سجلات .rnj v2 و .jrn وتراجع نسخ مرتبط بمعرّف الملف وخادم MCP للقراءة فقط (3 أدوات)",
      ],
    },
    architectureNote: {
      en: "Built transparently on MIT-licensed gelenmedya/rustyfiles by Özer Güzel and updated with 11 ported upstream security, crash, and RTL fixes plus a zero-write Portable Health Doctor (--ce-doctor) and Scoop manifest.",
      ar: "مبني بشفافية فوق مشروع gelenmedya/rustyfiles المرخّص بـ MIT ومحدّث بإصلاحات الأمان والاستقرار و RTL مع أداة فحص الوضع المحمول (--ce-doctor).",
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
      distribution: { en: "Portable ZIP, Scoop", ar: "حزمة محمولة ZIP · Scoop" },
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
      en: "NTFS build-artifact & local AI cache reclaimer across 74 rules",
      ar: "تنظيف مخلفات البناء وكاش النماذج المحلية على NTFS عبر 74 قاعدة",
    },
    tagline: {
      en: "Windows developer build-artifact & local AI cache cleaner with NTFS safeguards",
      ar: "أداة تنظيف آمنة لمخلفات البناء وكاش نماذج الذكاء الاصطناعي المحلية على Windows",
    },
    problemSolved: {
      en: "Single static-CRT Windows binary uniting an EN/AR egui GUI, ratatui TUI, clap CLI, and stdio MCP server across 74 verified artifact and local AI cache rules (56 automated tests).",
      ar: "ملف تنفيذي محمول واحد لـ Windows يجمع واجهة egui ثنائية اللغة، وواجهة ratatui، و CLI، وخادم MCP عبر 74 قاعدة موثقة لمخلفات البناء وكاش النماذج المحلية (56 اختبارًا آليًا).",
    },
    caseStudy: {
      evidence: {
        en: "v1.1.0 · 74 verified rules · 56 tests · NTFS hardlink dedup",
        ar: "v1.1.0 · 74 قاعدة موثقة · 56 اختبارًا · حساب دقيق لروابط NTFS",
      },
      problem: {
        en: "Stale target/, node_modules, .venv, and local LLM caches silently fill developer SSDs, while naive cleaners risk deleting active Git work or misreporting NTFS hardlinked stores like pnpm.",
        ar: "تستهلك مخلفات target/ و node_modules و .venv وكاش النماذج المحلية مساحة القرص، بينما تخاطر أدوات التنظيف العادية بحذف شغل Git النشط أو تُخطئ في حساب الروابط الصلبة (Hardlinks) في NTFS مثل pnpm.",
      },
      contribution: {
        en: "Built a single static-CRT Windows Rust binary uniting an EN/AR egui desktop UI, ratatui TUI, clap CLI, and stdio MCP server with 74 verified artifact/AI cache rules and 56 automated tests.",
        ar: "بنيتُ ملفًا تنفيذيًا محمولًا واحدًا لـ Windows بلغة Rust يجمع واجهة egui ثنائية اللغة، وواجهة ratatui، و CLI، وخادم MCP مع 74 قاعدة موثقة و56 اختبارًا آليًا.",
      },
      decision: {
        en: "Queries Win32 GetCompressedFileSizeW and GetFileInformationByHandle (vol_serial, file_index, nNumberOfLinks) to deduplicate true physical reclaim bytes, shields dirty Git repos and open Restart Manager handles, and signs dry-run plans with SHA-256 + TOCTOU file-ID locks.",
        ar: "يستخدم Win32 GetCompressedFileSizeW و GetFileInformationByHandle لحساب المساحة الفعلية بعد استبعاد تكرار الروابط الصلبة (Hardlinks)، ويحمي مستودعات Git المعدّلة والملفات المفتوحة عبر Restart Manager، ويوقّع خطط المعاينة (Dry-Run) بـ SHA-256 وأقفال TOCTOU.",
      },
    },
    summary: {
      en: "One portable Rust executable bundling an egui desktop UI (EN/AR), ratatui TUI, clap CLI, and MCP server. Scans 74 verified ecosystem & AI cache rules, computes true physical NTFS bytes, shields dirty Git repos and open handles, and signs cleanup plans with SHA-256 + TOCTOU file-ID locks.",
      ar: "ملف تنفيذي محمول بلغة Rust يجمع واجهة egui ثنائية اللغة، وواجهة ratatui، وأداة CLI، وخادم MCP. يفحص 74 قاعدة ويحمي المشاريع النشطة بخطط SHA-256 وأقفال TOCTOU.",
    },
    highlights: {
      en: [
        "74 verified rules covering manifest-anchored project artifacts, package caches, and local AI caches (HuggingFace, Ollama, LM Studio, PyTorch)",
        "NTFS hardlink & pnpm deduplicated reclaim math via GetCompressedFileSizeW and GetFileInformationByHandle",
        "Active-project shield locking dirty Git repositories, open Win32 handles (Restart Manager), and pinned keep_list.json entries",
        "SHA-256 dry-run plans, TOCTOU file-ID checks, and NTFS junction guards verified by 56 automated tests",
      ],
      ar: [
        "74 قاعدة موثقة تغطي مخلفات المشاريع وكاش الحزم والذكاء الاصطناعي المحلية (HuggingFace و Ollama و LM Studio)",
        "حساب دقيق للمساحة الفعلية مع استبعاد تكرار الروابط الصلبة (Hardlinks) في NTFS و pnpm عبر GetCompressedFileSizeW",
        "درع حماية للمشاريع النشطة يقفل مستودعات Git المعدّلة والملفات المفتوحة عبر Restart Manager",
        "خطط معاينة موقّعة بـ SHA-256 وفحوصات TOCTOU وحماية وصلات NTFS Junction مختبرة بـ 56 اختبارًا آليًا",
      ],
    },
    architectureNote: {
      en: "Unifies an egui GPU desktop interface (EN/AR RTL), ratatui TUI, clap CLI with redacted shareable HTML reports, and a guarded stdio MCP server in one static-CRT portable binary.",
      ar: "يجمع في ملف محمول واحد بين واجهة egui ثنائية اللغة، وواجهة ratatui الطرفية، وأداة CLI، وخادم MCP عبر stdio.",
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
      en: "Terminal log compressor & secret redactor for coding agents",
      ar: "ضاغط سجلات الطرفية وإخفاء الأسرار لوكلاء البرمجة",
    },
    tagline: {
      en: "Log compressor & secret redactor for AI coding-agent terminal workflows",
      ar: "ضاغط سجلات الطرفية وإخفاء الأسرار لسير عمل وكلاء البرمجة بالذكاء الاصطناعي",
    },
    problemSolved: {
      en: "Cross-platform Rust CLI and optional stdio MCP server that strips ANSI spinner floods, preserves compiler error context windows, and redacts credentials across 25+ rules plus Shannon entropy checks (248 to 15 lines in the README benchmark).",
      ar: "أداة CLI متعددة المنصات بلغة Rust وخادم MCP اختياري عبر stdio تزيل ضوضاء ANSI وشرائط التقدم وتحافظ على سياق أخطاء البناء وتخفي الأسرار عبر أكثر من 25 قاعدة مع تحليل Entropy (تقليص 248 إلى 15 سطرًا في مثال README).",
    },
    caseStudy: {
      evidence: {
        en: "README capture · 248 -> 15 lines (-97.1% tokens) · 2 secrets redacted",
        ar: "لقطة README · 248 ← 15 سطرًا (-97.1% توكنات) · إخفاء سرّين",
      },
      problem: {
        en: "Coding agents running cargo, npm, pytest, or docker ingest huge ANSI spinner/progress floods and risk leaking API keys or database URLs printed to stdout.",
        ar: "تستهلك مخرجات cargo و npm و docker نافذة سياق وكلاء البرمجة برموز ANSI وشرائط التقدم وتعرّض مفاتيح API وروابط قواعد البيانات للتسرب.",
      },
      contribution: {
        en: "Designed and built a cross-platform Rust CLI and optional stdio MCP server (scrub_log, scrub_file, analyze_secrets, opt-in run_and_scrub) with zero external runtime dependencies.",
        ar: "صممتُ وبنيتُ أداة CLI متعددة المنصات بلغة Rust وخادم MCP اختياريًا عبر stdio بدون تبعيات تشغيل خارجية.",
      },
      decision: {
        en: "Compiled with #![forbid(unsafe_code)]. Compiler errors and stack-trace context windows are marked before deduplication so diagnostics survive aggressive log collapse, stats write strictly to stderr, and MCP execution requires explicit --allow-exec.",
        ar: "مبني بسياسة #![forbid(unsafe_code)]. تُحمى أخطاء البناء وتتبع الأخطاء (Stack Trace) قبل إزالة التكرار حتى لا تضيع التشخيصات، وتُطبع الإحصاءات على stderr فقط مع تعطيل تنفيذ الأوامر في MCP إلا بخيار --allow-exec.",
      },
    },
    summary: {
      en: "Cross-platform Rust CLI and optional MCP stdio server compiled with forbid(unsafe_code). Strips ANSI codes, collapses progress/spinner floods while preserving real compiler errors, and redacts credentials via 25+ regex rules plus Shannon entropy detection.",
      ar: "أداة CLI متعددة المنصات بلغة Rust وخادم MCP عبر stdio بسياسة forbid(unsafe_code). تزيل رموز ANSI وتضغط التكرار مع الحفاظ على أخطاء البناء وإخفاء الأسرار.",
    },
    highlights: {
      en: [
        "Normalizes ANSI CSI/OSC sequences, \\r overwrites, Braille spinners, and repetitive INFO bursts while protecting diagnostics",
        "Redacts API keys, database URL credentials, JWTs, PEM blocks, and emails via 25+ rules + Shannon entropy checks",
        "README benchmark example: trims a 248-line noisy build log to 15 lines (~9,908 to ~290 tokens, -97.1%) with 2 secrets redacted",
        "Compiled with #![forbid(unsafe_code)], optional MCP stdio server (agentscrub mcp), and zero external runtime dependencies",
      ],
      ar: [
        "ينظف تسلسلات ANSI وتكرارات \\r ومؤشرات التقدم ورسائل INFO المتكررة مع الحفاظ على أخطاء البناء",
        "يخفي مفاتيح API وبيانات قواعد البيانات ورموز JWT ومفاتيح السحابة عبر أكثر من 25 قاعدة مع تحليل Entropy",
        "مثال موثق في README: تقليص سجل من 248 سطرًا إلى 15 سطرًا (~9,908 إلى ~290 توكن، -97.1%) مع إخفاء سرّين",
        "مبني بسياسة #![forbid(unsafe_code)] مع خادم MCP اختياري عبر stdio وبدون تبعيات تشغيل خارجية",
      ],
    },
    architectureNote: {
      en: "Built for Claude Code, Codex, Cursor, Aider, Antigravity, and Copilot CLI pipelines; stderr reports never pollute piped stdout, and MCP command execution is strictly opt-in (--allow-exec).",
      ar: "مصمم لبيئات وكلاء البرمجة الحديثة؛ تقارير الإحصاءات تُطبع على stderr دون تلويث stdout، وتنفيذ الأوامر في وضع MCP معطّل افتراضيًا.",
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
      en: "DPAPI + AES-256-GCM Windows clipboard vault & secret filter",
      ar: "خزنة حافظة مشفرة لـ Windows بـ DPAPI و AES-256-GCM",
    },
    tagline: {
      en: "Encrypted Windows clipboard vault with in-memory secret filtering",
      ar: "خزنة حافظة مشفرة لـ Windows بفلتر أسرار في الذاكرة ودعم OCR محلي",
    },
    problemSolved: {
      en: "Encrypts Windows clipboard history with DPAPI + AES-256-GCM while keeping 65 secret patterns off disk, with 30s auto-clear, offline WinRT OCR, 9.52 ms Panic Wipe, and a redacting MCP server (78 tests).",
      ar: "يشفّر سجل حافظة Windows بـ DPAPI و AES-256-GCM ويمنع كتابة 65 نمطًا من الأسرار على القرص، مع مسح تلقائي بعد 30 ثانية و OCR محلي ومسح طارئ وخادم MCP بفلترة الأسرار (78 اختبارًا).",
    },
    caseStudy: {
      evidence: {
        en: "v1.1.0 · 65 DFA rules · 9.52 ms Panic Wipe · 78 tests",
        ar: "v1.1.0 · 65 قاعدة DFA · مسح طارئ 9.52 ms · 78 اختبارًا",
      },
      problem: {
        en: "Clipboard managers routinely persist copied API keys, tokens, and passwords in plaintext SQLite files or sync them to cloud storage.",
        ar: "تحفظ معظم برامج الحافظة مفاتيح API والتوكنات وكلمات المرور كنص عادي على القرص أو ترفعها للسحابة.",
      },
      contribution: {
        en: "Built a single portable Windows Rust binary uniting an Alt+V HUD, EN/AR egui UI, CLI, offline WinRT OCR, and a redacting stdio MCP server verified by 78 automated tests.",
        ar: "بنيتُ ملفًا تنفيذيًا محمولًا واحدًا لـ Windows بلغة Rust يجمع واجهة Alt+V HUD وواجهة egui ثنائية اللغة و CLI و OCR محلي وخادم MCP بفلترة الأسرار مختبر بـ 78 اختبارًا آليًا.",
      },
      decision: {
        en: "Runs a 65-rule DFA Secret Firewall plus Luhn/BIP-39 checks in RAM before disk persistence, wraps vault keys with Windows DPAPI + AES-256-GCM (Zeroizing schedules, atomic MoveFileExW writes), and honors Windows 11 clipboard exclusion flags.",
        ar: "يشغّل فلتر أسرار بـ 65 قاعدة DFA وفحوصات Luhn و BIP-39 في الذاكرة قبل الحفظ، ويحمي المفاتيح بـ DPAPI و AES-256-GCM مع مسح المفاتيح من الذاكرة والحفظ الآمن عبر MoveFileExW واحترام إعدادات استثناء الحافظة في Windows 11.",
      },
    },
    summary: {
      en: "Portable Windows clipboard vault encrypting history with DPAPI + AES-256-GCM while keeping 65 secret patterns out of disk storage with 30s auto-clear, offline WinRT OCR, panic wipe, and a redacting MCP server.",
      ar: "خزنة حافظة محمولة لـ Windows تشفر السجل بـ DPAPI و AES-256-GCM وتمنع كتابة 65 نمطًا من الأسرار على القرص مع مسح تلقائي، و OCR محلي، وخادم MCP بفلترة الأسرار.",
    },
    highlights: {
      en: [
        "65-rule DFA Secret Firewall + Luhn, BIP-39 & URL-auth checks keeping matched secrets off disk with 30s OS auto-clear",
        "DPAPI (CryptProtectData) + AES-256-GCM portable vault with Zeroizing key schedules and atomic MoveFileExW writes",
        "Offline Windows.Media.Ocr (EN & AR), Smart Paste Sanitizer (Ctrl+Shift+R), and Panic Wipe (9.52 ms measured in v1.1.0)",
        "Redacting stdio MCP server (5 tools) and password-manager exclusion rules verified by 78 tests",
      ],
      ar: [
        "فلتر أسرار بـ 65 قاعدة DFA مع فحوصات Luhn و BIP-39 يمنع كتابة الأسرار على القرص ويمسحها بعد 30 ثانية",
        "خزنة محمولة بتشفير DPAPI + AES-256-GCM مع مسح للمفاتيح من الذاكرة وحفظ آمن عبر MoveFileExW",
        "قراءة نصوص محلية (OCR) عبر Windows.Media.Ocr للعربية والإنجليزية ومنظف لصق ذكي ومسح طارئ (9.52 ms)",
        "خادم MCP عبر stdio لإخفاء الأسرار (5 أدوات) وتجاهل تلقائي لمديري كلمات المرور، مختبر بـ 78 اختبارًا",
      ],
    },
    architectureNote: {
      en: "Honors Windows 11 clipboard exclusion flags and ignores major password managers. Ships as a single portable binary combining Alt+V HUD, EN/AR egui UI, CLI, and MCP server.",
      ar: "يحترم إعدادات استثناء الحافظة في Windows 11 ويتجاهل مديري كلمات المرور الشائعين في ملف تنفيذي محمول واحد.",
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
      en: "Read-only Windows persistence & autostart security auditor",
      ar: "أداة فحص أمني للقراءة فقط لنقاط التشغيل التلقائي (Persistence) في Windows",
    },
    problemSolved: {
      en: "Audits 7 Windows autostart vectors read-only (KEY_READ) with native WinVerifyTrust Authenticode checks, MITRE ATT&CK risk scoring, and baseline drift diffing.",
      ar: "يفحص 7 مسارات للتشغيل التلقائي في Windows بوضع القراءة فقط (KEY_READ) مع تحقق WinVerifyTrust وتقييم MITRE ATT&CK ومقارنة التغييرات مع الحالة الأساسية.",
    },
    summary: {
      en: "Read-only Rust CLI and ratatui TUI inspecting 7 Windows persistence surfaces with native WinVerifyTrust Authenticode checks, explainable MITRE ATT&CK scoring, and baseline drift diffing.",
      ar: "أداة CLI وواجهة ratatui للقراءة فقط تفحص 7 مسارات تشغيل تلقائي في Windows مع تحقق WinVerifyTrust وتقييم MITRE ATT&CK.",
    },
    highlights: {
      en: [
        "7 read-only collectors: Run/RunOnce, pure-Rust .lnk/.url parser, Tasks XML, Services, Winlogon, IFEO, and browser extensions",
        "Native Win32 WinVerifyTrust + CryptCATAdmin Authenticode verification with streaming SHA-256 hashing",
        "Explainable MITRE ATT&CK risk scoring and schema-versioned baseline drift diffs",
        "Strict KEY_READ / GENERIC_READ posture with cross-platform --offline-root auditing and HTML/JSON reports",
      ],
      ar: [
        "7 وحدات فحص للقراءة فقط: Run/RunOnce، ومحلل .lnk/.url بـ Rust، والمهام المجدولة والخدمات و Winlogon و IFEO وإضافات المتصفح",
        "تحقق أصيل للتوقيعات الرقمية عبر WinVerifyTrust و CryptCATAdmin مع بصمة SHA-256 مباشرة",
        "تقييم مخاطر واضح مرتبط بـ MITRE ATT&CK ومقارنة التغييرات عن الحالة الأساسية",
        "وضع قراءة فقط صارم (KEY_READ و GENERIC_READ) مع فحص صور الأقراص وتقارير HTML/JSON",
      ],
    },
    architectureNote: {
      en: "Supports --offline-root image auditing and --demo mode without executing audited files or calling mutating SCM/schtasks APIs.",
      ar: "يدعم فحص صور الأقراص عبر --offline-root ووضع --demo بدون تشغيل الملفات المفحوصة.",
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
      en: "Driverless, read-only Windows outbound connection logger & SQLite baseline",
      ar: "مسجل محلي للاتصالات الصادرة في Windows بدون Kernel Driver مع SQLite",
    },
    problemSolved: {
      en: "Logs outbound Windows TCPv4/TCPv6 sockets via IP Helper APIs without kernel drivers or firewall edits, hashing owning binaries and tracking per-process SQLite WAL baselines.",
      ar: "يسجّل اتصالات TCPv4/TCPv6 الصادرة عبر Windows IP Helper بدون تعريفات نواة (Kernel Driver)، ويحسب بصمة الملفات التنفيذية ويبني سجل أساس في SQLite WAL.",
    },
    summary: {
      en: "Read-only Rust monitor using Windows IP Helper APIs to log outbound TCPv4/TCPv6 sockets, hash owning binaries, verify cached Authenticode signatures offline, learn SQLite baselines, and export CSV/JSON.",
      ar: "مراقب للقراءة فقط يستخدم واجهات Windows IP Helper لتسجيل اتصالات TCPv4/TCPv6 الصادرة وحساب بصمة الملفات وبناء سجل أساس في SQLite.",
    },
    highlights: {
      en: [
        "No kernel drivers, no packet capture engine, and no firewall/socket mutation (never imports SetTcpEntry)",
        "Maps active outbound TCPv4/TCPv6 sockets to owning executables and SHA-256 digests",
        "Offline-safe WinVerifyTrust checks (WTD_CACHE_ONLY_URL_RETRIEVAL) plus air-gap --no-dns mode",
        "SQLite WAL per-process baseline alerts with live ratatui TUI and CSV/JSON/NDJSON exports",
      ],
      ar: [
        "بدون Kernel Driver أو تعديل على الاتصالات أو الجدار الناري (لا يستورد SetTcpEntry)",
        "يربط اتصالات TCPv4/TCPv6 الصادرة بالملف التنفيذي المالك وبصمة SHA-256",
        "تحقق محلي آمن من WinVerifyTrust بدون استعلامات شبكة غير متوقعة مع وضع --no-dns",
        "تنبيهات لكل عملية في SQLite WAL مع واجهة ratatui وتصدير CSV/JSON/NDJSON",
      ],
    },
    architectureNote: {
      en: "Uses PROCESS_QUERY_LIMITED_INFORMATION with read-only CreateToolhelp32Snapshot fallback for protected/PPL system processes.",
      ar: "يستخدم PROCESS_QUERY_LIMITED_INFORMATION مع مسار قراءة فقط بديل عبر CreateToolhelp32Snapshot للعمليات المحمية.",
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
      en: "Before/after Windows installer differ & reviewable rollback .reg generator",
      ar: "أداة لمقارنة حالة Windows قبل وبعد تثبيت البرامج وتوليد ملفات تراجع .reg",
    },
    problemSolved: {
      en: "Snapshots 8 Windows scopes before and after running an installer, filters OS cache noise (MuiCache, BagMRU), diffs PATH/hosts semantically, and exports reviewable undo .reg scripts.",
      ar: "يلتقط لقطات لـ 8 نطاقات في Windows قبل وبعد التثبيت، ويستبعد ضوضاء النظام المؤقتة، ويصدّر ملفات .reg قابلة للمراجعة للتراجع.",
    },
    summary: {
      en: "Windows Rust CLI that snapshots 8 system scopes before and after running an installer, filters OS cache noise automatically, diffs semantic PATH/hosts entries, and exports reviewable rollback .reg files.",
      ar: "أداة سطر أوامر لـ Windows بلغة Rust تلتقط لقطات لـ 8 نطاقات قبل وبعد التثبيت، وتستبعد ضوضاء النظام تلقائيًا، وتصدّر ملفات تراجع .reg.",
    },
    highlights: {
      en: [
        "Snapshots 8 scopes: Uninstall keys (64/32-bit), services, locale-independent Tasks XML, startup hooks, registry, PATH/env, hosts, and folders",
        "Automatically filters noisy OS caches (MuiCache, BagMRU, UserAssist, RecentDocs) and transient mtime ticks",
        "Semantic PATH and hosts diffing plus reviewable rollback .reg generation",
      ],
      ar: [
        "يلتقط لقطات لـ 8 نطاقات: البرامج، والخدمات، والمهام المجدولة بـ XML، والتشغيل التلقائي، و Registry، و PATH، و hosts، والمجلدات",
        "يستبعد تلقائيًا ضوضاء النظام المؤقتة (MuiCache و BagMRU و UserAssist و RecentDocs)",
        "مقارنة ذكية لـ PATH و hosts مع توليد ملفات تراجع .reg قابلة للمراجعة",
      ],
    },
    architectureNote: {
      en: "Supports custom --reg-path recursion bounds and --only/--skip scope filters with zero Clippy warnings.",
      ar: "يدعم مسارات Registry مخصصة مع تحديد العمق وتصفية النطاقات بدون أي تحذيرات Clippy.",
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
      en: "Offline Adobe Premiere Pro (.prproj) inspector, smart relinker & safe repair tool",
      ar: "أداة فحص وإعادة ربط وإصلاح آمن لمشاريع Adobe Premiere Pro بدون فتح البرنامج",
    },
    problemSolved: {
      en: "Inspects .prproj XML offline with #![forbid(unsafe_code)], relinks moved footage via partial BLAKE3 hashes, and patches targeted XML byte spans with verified backups and an EN/AR egui GUI.",
      ar: "يفحص ملفات .prproj محليًا بسياسة #![forbid(unsafe_code)]، ويعيد ربط اللقطات المنقولة ببصمات BLAKE3 الجزئية مع تعديل دقيق محدد بالبايت وواجهة egui ثنائية اللغة.",
    },
    summary: {
      en: "Compiled with forbid(unsafe_code) in Rust 2024 to inspect gzip/XML .prproj timelines offline, smart-relink moved or renamed footage via partial BLAKE3 hashes, and perform byte-span XML repairs with verified backups.",
      ar: "مبنية بلغة Rust 2024 مع منع الكود غير الآمن لفحص ملفات .prproj محليًا وإعادة ربط اللقطات ببصمات BLAKE3 الجزئية.",
    },
    highlights: {
      en: [
        "Parses gzip and plain .prproj XML offline, normalizing Windows, macOS, Linux, and relative media paths",
        "Parallel Smart Relinker (rayon + walkdir) matching moved or renamed footage via partial BLAKE3 fingerprints",
        "Non-destructive byte-span XML patching with BLAKE3-verified backups plus EN/AR RTL egui desktop GUI",
      ],
      ar: [
        "يحلل ملفات .prproj المضغوطة والنصية محليًا ويوحّد مسارات Windows و macOS و Linux",
        "إعادة ربط متوازية تطابق اللقطات المنقولة أو المعاد تسميتها ببصمات BLAKE3 الجزئية",
        "تعديل دقيق محدد بالبايت مع نسخ احتياطية موثقة بـ BLAKE3 وواجهة egui عربية/إنجليزية RTL",
      ],
    },
    architectureNote: {
      en: "Preserves untouched Adobe XML verbatim during repair, writes atomically, re-parses to validate, and exports standalone HTML5/Markdown/JSON reports.",
      ar: "يحافظ على أجزاء XML غير المعدّلة حرفيًا أثناء الإصلاح مع حفظ آمن وتصدير تقارير مستقلة.",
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
      en: "Official Windows Scoop bucket with SHA-256 verification & portable data persistence",
      ar: "مستودع Scoop الرسمي لتثبيت أدوات Rust المحمولة بتحقق SHA-256 مثبّت",
    },
    problemSolved: {
      en: "Distributes AegisFiles v1.3.2, BuildReap v1.1.0, and ClipAegis v1.1.0 on Windows with pinned SHA-256 release digests and isolated persistent data\\ directories.",
      ar: "يوزّع AegisFiles v1.3.2 و BuildReap v1.1.0 و ClipAegis v1.1.0 على Windows ببصمات SHA-256 مثبّتة ومجلدات بيانات محمولة معزولة.",
    },
    summary: {
      en: "Scoop manifest repository distributing AegisFiles (v1.3.2), BuildReap (v1.1.0), and ClipAegis (v1.1.0) with pinned release hashes and persistent isolated data\\ directories.",
      ar: "مستودع حزم Scoop يوزع AegisFiles و BuildReap و ClipAegis ببصمات SHA-256 مثبّتة ومجلدات بيانات معزولة.",
    },
    highlights: {
      en: [
        "Packages AegisFiles v1.3.2, BuildReap v1.1.0, and ClipAegis v1.1.0 for single-command Windows installs",
        "Enforces pinned SHA-256 checksums against verified GitHub Release artifacts",
        "Preserves portable data\\ folders cleanly across upgrades without registry clutter",
      ],
      ar: [
        "يحزم AegisFiles v1.3.2 و BuildReap v1.1.0 و ClipAegis v1.1.0 للتثبيت السريع على Windows",
        "يفرض تحقق SHA-256 مثبّتًا مطابقًا لحزم إصدارات GitHub الموثقة",
        "يحافظ على مجلدات data\\ المحمولة بسلاسة أثناء التحديث بدون تعديل Registry",
      ],
    },
    architectureNote: {
      en: "Pairs autoupdate manifests with pinned SHA-256 checks and Scoop persist mappings so tools remain portable.",
      ar: "يربط ملفات الحزم بتحقق SHA-256 وإعدادات persist في Scoop لضمان بقاء الأدوات محمولة.",
    },
    tags: [
      { en: "Scoop", ar: "Scoop", isTech: true },
      { en: "SHA-256", ar: "SHA-256", isTech: true },
    ],
    mcpTools: [],
    facts: {
      interface: { en: "Scoop CLI Manifests", ar: "ملفات حزم Scoop CLI" },
      distribution: { en: "GitHub Scoop Bucket, MIT", ar: "مستودع Scoop · MIT" },
      safety: { en: "Pinned SHA-256, Isolated Persist", ar: "SHA-256 مثبّت · بيانات معزولة" },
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
      en: "Lightweight Windows thermal & power control utility for Dell XPS laptops",
      ar: "أداة تحكم خفيفة لأنماط التبريد والطاقة لأجهزة Dell XPS على Windows",
    },
    problemSolved: {
      en: "Private, not-yet-published Windows utility for Dell XPS thermal-profile switching and battery charge limits without heavy OEM background services.",
      ar: "أداة Windows خاصة غير منشورة بعد لتبديل أنماط التبريد وحدود شحن البطارية لأجهزة Dell XPS بدون خدمات خلفية ثقيلة.",
    },
    summary: {
      en: "Private Windows systems utility focused on fast thermal-profile switching, battery charge policies, and local hardware monitoring without OEM background services. Repository is private and not publicly indexed on GitHub.",
      ar: "مشروع أنظمة Windows خاص يركّز على التبديل السريع لأنماط الحرارة وحدود شحن البطارية ومراقبة حرارة وطاقة الجهاز محليًا. المستودع خاص ولم يُنشر علنًا بعد على GitHub.",
    },
    highlights: {
      en: [
        "Direct thermal-profile switching, power plan control, and battery charge-limit controls for Dell XPS hardware",
        "Designed for minimal memory overhead and zero OEM background telemetry suites",
        "Currently developed in a private repository (not yet published on GitHub)",
      ],
      ar: [
        "تحكم مباشر في أنماط التبريد وخطط الطاقة وحدود شحن البطارية لأجهزة Dell XPS",
        "مصمم لاستهلاك منخفض للذاكرة بدون خدمات خلفية ثقيلة",
        "قيد التطوير حاليًا في مستودع خاص ولم يُنشر بعد على GitHub",
      ],
    },
    architectureNote: {
      en: "Not yet publicly indexed on github.com/byahmadammar. Listed transparently as an active private project without fabricated links or releases.",
      ar: "غير منشور علنًا بعد على github.com/byahmadammar؛ معروض بشفافية كمشروع خاص قيد التطوير.",
    },
    tags: [
      { en: "Windows Systems", ar: "أنظمة Windows", isTech: false },
      { en: "Dell XPS", ar: "Dell XPS", isTech: true },
    ],
    mcpTools: [],
    facts: {
      interface: { en: "Native Windows Utility", ar: "أداة Windows أصيلة" },
      distribution: { en: "Private Repository", ar: "مستودع خاص" },
      safety: { en: "Local-Only Design", ar: "تصميم محلي فقط" },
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
      en: "Upstream reliability and FLAC codec fixes merged into gelenmedya/rustyfiles and shipped in releases v1.3.1 to v1.3.3.",
      ar: "إصلاحات استقرار وترميز FLAC مدمجة في gelenmedya/rustyfiles ومنشورة ضمن الإصدارات v1.3.1 إلى v1.3.3.",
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
          en: "Prevented unreadable bookmarks files from being silently overwritten on the next save, protecting user data against partial-read corruption.",
          ar: "منع الكتابة فوق ملفات الإشارات المرجعية غير القابلة للقراءة عند الحفظ التالي لحماية بيانات المستخدم من التلف الصامت.",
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
          en: "Guarded unreadable tags files from being clobbered on subsequent writes, preserving tag metadata on I/O or parse errors.",
          ar: "حماية ملفات الوسوم (Tags) غير القابلة للقراءة من المسح عند عمليات الحفظ اللاحقة للحفاظ على البيانات الوصفية عند أخطاء القراءة.",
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
          en: "Fixed FLAC audio conversion failing when the final audio block contained fewer than 16 frames.",
          ar: "إصلاح فشل تحويل الصوت إلى صيغة FLAC عندما تحتوي الكتلة الأخيرة على أقل من 16 إطارًا.",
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
      ar: "إدراجات مدمجة في أدلة المجتمع",
    },
    repositoryUrl: "https://github.com/byahmadammar",
    summary: {
      en: "Curated Rust and MCP directory entries adding Ahmed's tools (tracked separately from upstream code fixes).",
      ar: "إدراجات مقبولة لأدوات أحمد في أدلة Rust و MCP (منفصلة عن إصلاحات الكود).",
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
          ar: "إدراج خوادم MCP لمشاريع BuildReap و ClipAegis و AegisFiles في دليل TensorBlock/awesome-mcp-servers.",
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
          ar: "إدراج AegisFiles و BuildReap و ClipAegis في دليل jaywcjlove/awesome-rust-apps.",
        },
      },
    ],
  },
  {
    id: "open-upstream",
    statusType: "open",
    repository: "Open Upstream PRs",
    title: {
      en: "Open Pull Requests (Pending Review)",
      ar: "طلبات دمج مفتوحة (قيد المراجعة)",
    },
    repositoryUrl: "https://github.com/byahmadammar",
    summary: {
      en: "Active upstream pull requests currently open and awaiting maintainer review (not yet merged).",
      ar: "طلبات دمج نشطة مفتوحة حاليًا وبانتظار مراجعة المشرفين (لم تُدمج بعد).",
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
          en: "Jujutsu VCS (Rust): pass git fetch refspecs via --stdin to avoid OS command-line length limits.",
          ar: "نظام Jujutsu VCS (بلغة Rust): تمرير معاملات git fetch refspecs عبر --stdin لتفادي حدود طول سطر الأوامر.",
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
          en: "Google OSV-SCALIBR: fix TOML header trailing-comment parsing in Python lockfile extractors.",
          ar: "مكتبة Google OSV-SCALIBR: إصلاح تحليل التعليقات اللاحقة في ترويسات TOML ضمن مستخرجات ملفات قفل Python.",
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
          ar: "مشروع osquery: معالجة أسماء ملفات apt_sources بدقة وإزالة بيانات الدخول المضمّنة في الروابط لمنع تسربها.",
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
