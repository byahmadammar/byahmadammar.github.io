/**
 * Grounded Portfolio Data — Ahmed Hassn (@byahmadammar)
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
    en: "Ahmed Hassn",
    ar: "أحمد حسن",
  },
  location: {
    en: "Egypt (Africa/Cairo)",
    ar: "مصر (Africa/Cairo)",
  },
  skills: [
    {
      group: { en: "Core Languages", ar: "اللغات الأساسية" },
      items: ["Rust (2021 / 2024)", "C / C++", "PowerShell", "Go", "JavaScript / HTML / CSS"],
    },
    {
      group: { en: "Systems & Internals", ar: "الأنظمة والبنية الداخلية" },
      items: ["Win32 API", "NTFS & Reparse Points", "IP Helper APIs", "Everything IPC", "Static CRT (+crt-static)"],
    },
    {
      group: { en: "Security & Crypto", ar: "الأمن السيبراني والتشفير" },
      items: ["Windows DPAPI", "AES-256-GCM", "WinVerifyTrust", "SHA-256 / BLAKE3", "MITRE ATT&CK", "MCP Redaction"],
    },
    {
      group: { en: "Interfaces & Tooling", ar: "الواجهات والأدوات" },
      items: ["GPUI (Direct3D 11)", "egui / eframe", "ratatui TUI", "clap CLI", "JSON-RPC 2.0 MCP", "Arabic RTL / BiDi"],
    },
  ],
  proofStrip: [
    {
      value: "4",
      label: { en: "Merged upstream PRs", ar: "طلبات دمج مقبولة" },
      href: "#open-source",
    },
    {
      value: "3",
      label: { en: "Pending upstream PRs", ar: "طلبات قيد المراجعة" },
      href: "#open-source",
    },
    {
      value: "9",
      label: { en: "Public Rust & Scoop repos", ar: "مستودعات عامة" },
      href: "#projects",
    },
  ],
};

export const PROJECT_CATEGORIES = [
  { id: "all", en: "All", ar: "الكل" },
  { id: "systems", en: "Systems & Rust", ar: "الأنظمة و Rust" },
  { id: "security", en: "Security", ar: "الأمن السيبراني" },
  { id: "devtools", en: "CLI & DevTools", ar: "أدوات المطورين" },
];

export const PROJECTS = [
  {
    id: "aegisfiles",
    index: "01",
    name: "AegisFiles",
    featured: true,
    category: "systems",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/aegisfiles",
    repoUrl: "https://github.com/byahmadammar/aegisfiles",
    releasesUrl: "https://github.com/byahmadammar/aegisfiles/releases/latest",
    license: "MIT",
    primaryLanguage: "Rust",
    installSnippet: "scoop bucket add byahmadammar https://github.com/byahmadammar/scoop-bucket && scoop install aegisfiles",
    runSnippet: "aegisfiles --ce-doctor",
    media: {
      type: "screenshots",
      views: [
        {
          id: "en-workspace",
          label: { en: "Desktop Workspace", ar: "واجهة سطح المكتب" },
          src: "./assets/screenshots/aegisfiles-workspace.webp",
          width: 1023,
          height: 607,
          alt: {
            en: "AegisFiles v1.3.2 dark workspace running on Windows 11 with tabs, file list, and preview pane",
            ar: "لقطة شاشة فعلية لبرنامج AegisFiles v1.3.2 على Windows 11 بالتبويبات وقائمة الملفات ولوحة المعاينة",
          },
        },
        {
          id: "ar-rtl",
          label: { en: "Arabic RTL UI", ar: "واجهة العربية RTL" },
          src: "./assets/screenshots/aegisfiles-rtl.webp",
          width: 1023,
          height: 607,
          alt: {
            en: "AegisFiles v1.3.2 running in native Arabic right-to-left layout on Windows 11",
            ar: "لقطة شاشة فعلية لبرنامج AegisFiles v1.3.2 بالواجهة العربية RTL على Windows 11",
          },
        },
      ],
    },
    status: {
      en: "v1.3.2",
      ar: "v1.3.2",
      tone: "signal",
    },
    tagline: {
      en: "Portable Windows 11 file manager with crash-recovery journals & Arabic RTL",
      ar: "مدير ملفات محمول لنظام Windows 11 بسجلات استرداد للأعطال ودعم أصيل للعربية RTL",
    },
    problemSolved: {
      en: "Solves slow drive-wide file search, scattered Registry/AppData state, and partial-rename corruption when a file operation is interrupted.",
      ar: "يحل بطء البحث في الأقراص، وتبعثر الإعدادات في سجل النظام و AppData، وتلف عمليات إعادة التسمية عند انقطاع التشغيل.",
    },
    summary: {
      en: "A single portable Rust + GPUI desktop workspace compiled with static CRT so portable mode writes nothing to the Registry or %APPDATA%. Integrates Everything IPC search, Arabic text normalization, transactional rename/copy recovery journals, streaming SHA-256 verification, and a read-only MCP server.",
      ar: "مساحة عمل محمولة بلغة Rust و GPUI مترجمة بـ Static-CRT دون أي كتابة في سجل النظام أو %APPDATA%. تجمع بين بحث Everything IPC، وتطبيع البحث العربي، وسجلات الاسترداد المعاملاتية، والتحقق المتدفق لـ SHA-256، وخادم MCP للقراءة فقط.",
    },
    highlights: {
      en: [
        "Portable static-CRT (+crt-static) GPUI + Direct3D 11 binary keeping config and journals beside the executable",
        "Everything WM_COPYDATA IPC search with native fallback, Arabic normalization, and F2 BiDi isolate-mark cleanup",
        "Transactional .rnj v2 batch-rename and .jrn copy/move recovery journals plus handle-bound Recycle-Bin Copy Undo",
        "Streaming SHA-256/CRC32 sidecar verifier and strictly read-only stdio JSON-RPC 2.0 MCP server (3 tools)",
      ],
      ar: [
        "ملف تنفيذي محمول بـ GPUI و Direct3D 11 مترجم بـ Static-CRT يحفظ الإعدادات والسجلات بجانب البرنامج فقط",
        "بحث عبر Everything WM_COPYDATA IPC مع مسار بديل أصيل وتطبيع ذكي للعربية وتنظيف علامات BiDi عند F2",
        "استرداد معاملاتي ضد الأعطال عبر سجلات .rnj v2 و .jrn وتراجع نسخ مرتبط بمقبض الملف إلى سلة المحذوفات",
        "مدقق SHA-256/CRC32 متدفق وخادم MCP عبر stdio JSON-RPC 2.0 للقراءة فقط (3 أدوات)",
      ],
    },
    architectureNote: {
      en: "Built transparently on MIT-licensed gelenmedya/rustyfiles and updated with upstream security, crash, and RTL fixes plus a zero-write Portable Health Doctor (--ce-doctor) and Scoop manifest.",
      ar: "مبني بشفافية فوق مشروع gelenmedya/rustyfiles المرخّص بـ MIT ومحدّث بإصلاحات الأمان والاستقرار و RTL مع أداة فحص المحمولية (--ce-doctor) وحزمة Scoop.",
    },
    tags: [
      { en: "Rust", ar: "Rust", isTech: true },
      { en: "GPUI / D3D11", ar: "GPUI / D3D11", isTech: true },
      { en: "Win32 IPC", ar: "Win32 IPC", isTech: true },
      { en: "Arabic RTL", ar: "دعم العربية RTL", isTech: false },
    ],
    mcpTools: ["search_everything", "ce_doctor", "verify_sha256"],
    facts: {
      interface: { en: "GPUI Desktop · CLI · MCP", ar: "واجهة GPUI · سطر أوامر · MCP" },
      distribution: { en: "Portable ZIP · Scoop", ar: "حزمة محمولة ZIP · Scoop" },
      safety: { en: "Portable Mode · Read-Only MCP", ar: "وضع محمول · MCP للقراءة فقط" },
    },
  },
  {
    id: "buildreap",
    index: "02",
    name: "BuildReap",
    featured: true,
    category: "devtools",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/buildreap",
    repoUrl: "https://github.com/byahmadammar/buildreap",
    releasesUrl: "https://github.com/byahmadammar/buildreap/releases/latest",
    license: "MIT",
    primaryLanguage: "Rust",
    installSnippet: "scoop bucket add byahmadammar https://github.com/byahmadammar/scoop-bucket && scoop install buildreap",
    runSnippet: "buildreap scan --html report.html",
    media: {
      type: "screenshots",
      views: [
        {
          id: "gui",
          label: { en: "Desktop GUI", ar: "الواجهة الرسومية" },
          src: "./assets/screenshots/buildreap-dashboard.webp",
          width: 1120,
          height: 700,
          alt: {
            en: "BuildReap v1.1.0 desktop GUI inspecting reclaimable HuggingFace models, Rust target folders, and NTFS physical disk accounting",
            ar: "لقطة شاشة فعلية لواجهة BuildReap v1.1.0 تعرض نماذج الذكاء الاصطناعي ومجلدات Rust القابلة للتنظيف وحساب مساحة NTFS",
          },
        },
        {
          id: "tui",
          label: { en: "Terminal TUI", ar: "الواجهة الطرفية TUI" },
          src: "./assets/screenshots/buildreap-tui.webp",
          width: 992,
          height: 574,
          alt: {
            en: "BuildReap ratatui terminal user interface listing stale build artifacts and safety verification status",
            ar: "لقطة شاشة فعلية لواجهة BuildReap الطرفية ratatui تعرض مخلفات البناء وحالة التحقق الأمني",
          },
        },
      ],
    },
    status: {
      en: "v1.1.0",
      ar: "v1.1.0",
      tone: "signal",
    },
    tagline: {
      en: "Windows developer build-artifact & local AI cache cleaner with NTFS safeguards",
      ar: "أداة تنظيف آمنة لمخلفات البناء وذاكرات نماذج الذكاء الاصطناعي المحلية على Windows",
    },
    problemSolved: {
      en: "Solves silent disk exhaustion from stale target/, node_modules, .venv, and local LLM caches without deleting active Git work or miscounting shared NTFS hardlinks.",
      ar: "يحل امتلاء القرص الصامت بمخلفات target/ و node_modules و .venv ونماذج الذكاء المحلية دون المساس بالمشاريع النشطة أو أخطاء حساب الروابط الصلبة NTFS.",
    },
    summary: {
      en: "One portable Rust executable bundling an egui desktop UI (EN/AR), ratatui TUI, clap CLI, and MCP server. Scans 74 verified ecosystem and local AI cache rules, computes true physical NTFS reclaimable size, shields dirty Git repos and open handles, and locks cleanup plans with SHA-256 + TOCTOU file-ID checks.",
      ar: "ملف تنفيذي محمول واحد بلغة Rust يجمع واجهة egui ثنائية اللغة، وواجهة ratatui الطرفية، وأداة CLI، وخادم MCP. يفحص 74 قاعدة موثقة لمشاريع البرمجة والذكاء الاصطناعي، ويحسب المساحة الفعلية على NTFS، ويحمي المشاريع النشطة والملفات المفتوحة بخطط SHA-256 وأقفال TOCTOU.",
    },
    highlights: {
      en: [
        "74 verified rules covering manifest-anchored project artifacts, package caches, and local AI caches (HuggingFace, Ollama, LM Studio, PyTorch)",
        "NTFS hardlink & pnpm deduplicated reclaim accounting via GetCompressedFileSizeW and GetFileInformationByHandle",
        "Active-project shield locking dirty Git repositories, open Win32 handles (Restart Manager), and pinned keep_list.json entries",
        "SHA-256 dry-run plans, TOCTOU file-ID checks, and NTFS junction guards verified by 56 automated tests",
      ],
      ar: [
        "74 قاعدة موثقة تغطي مخلفات المشاريع المربوطة بملفات التوصيف وذاكرات الحزم والذكاء الاصطناعي المحلية (HuggingFace و Ollama و LM Studio و PyTorch)",
        "حساب دقيق للمساحة الفعلية مع إزالة تكرار الروابط الصلبة NTFS و pnpm عبر GetCompressedFileSizeW و GetFileInformationByHandle",
        "درع حماية للمشاريع النشطة يقفل مستودعات Git المعدّلة والملفات المفتوحة (Restart Manager) والمسارات المثبتة",
        "خطط SHA-256 مسبقة وفحوصات TOCTOU وحماية من وصلات NTFS Junction مختبرة بـ 56 اختبارًا آليًا",
      ],
    },
    architectureNote: {
      en: "Unifies an egui GPU desktop interface (with live English/Arabic RTL toggle), ratatui TUI, clap CLI with redacted shareable HTML reports, and a guarded stdio MCP server in one static-CRT portable executable.",
      ar: "يجمع في ملف محمول واحد بين واجهة egui ثنائية اللغة، وواجهة ratatui الطرفية، وأداة CLI بتقارير HTML منقحة، وخادم MCP محمي عبر stdio.",
    },
    tags: [
      { en: "Rust", ar: "Rust", isTech: true },
      { en: "Win32 / NTFS", ar: "Win32 / NTFS", isTech: true },
      { en: "egui + ratatui", ar: "egui + ratatui", isTech: true },
      { en: "MCP", ar: "MCP", isTech: true },
    ],
    mcpTools: ["scan_developer_bloat", "preview_cleanup_plan", "reclaim_approved_plan"],
    facts: {
      interface: { en: "egui GUI · TUI · CLI · MCP", ar: "واجهة egui · TUI · CLI · MCP" },
      distribution: { en: "Portable .exe · Scoop", ar: "ملف محمول .exe · Scoop" },
      safety: { en: "56 Tests · SHA-256 & TOCTOU", ar: "56 اختبارًا · SHA-256 و TOCTOU" },
    },
  },
  {
    id: "agentscrub",
    index: "03",
    name: "AgentScrub",
    featured: true,
    category: "devtools",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/agentscrub",
    repoUrl: "https://github.com/byahmadammar/agentscrub",
    releasesUrl: null,
    license: "MIT",
    primaryLanguage: "Rust",
    installSnippet: "cargo install --git https://github.com/byahmadammar/agentscrub",
    runSnippet: "cargo test 2>&1 | agentscrub --stats --summary-footer",
    media: {
      type: "log-demo",
      rawTitle: { en: "Raw Log (248 lines · ~9,908 tokens)", ar: "سجل خام (248 سطرًا · ~9,908 توكن)" },
      scrubbedTitle: { en: "Scrubbed (15 lines · ~290 tokens)", ar: "بعد التنقيح (15 سطرًا · ~290 توكن)" },
      rawSample: [
        "\\x1b[32mDownloading\\x1b[0m registry index [=>        ] 12%\\r",
        "\\x1b[32mDownloading\\x1b[0m registry index [=====>    ] 58%\\r",
        "⠋ Building workspace (1.2s)  ... [40 spinner frames]",
        "2026-12-25T10:00:01Z INFO worker=1 compiled crate unit in 11ms",
        "2026-12-25T10:00:02Z INFO worker=2 compiled crate unit in 12ms",
        "... (198 repetitive timestamped INFO lines) ...",
        "OPENAI_API_KEY=sk-proj-EXAMPLE_REDACTED_DEMO_VALUE",
        "DATABASE_URL=postgres://admin:demo_secret_pw@db.internal:5432/prod",
        "error[E0382]: borrow of moved value: `payload`",
        "  --> src/worker.rs:42:18",
      ],
      scrubbedSample: [
        "Downloading registry index [==========] 100%",
        "⠏ Building workspace (7.8s)",
        "2026-12-25T10:00:01Z INFO worker=1 compiled crate unit in 11ms",
        "  ... [195 similar lines collapsed]",
        "OPENAI_API_KEY=[REDACTED:OPENAI_KEY]",
        "DATABASE_URL=postgres://admin:[REDACTED:URL_CREDENTIALS]@db.internal:5432/prod",
        "error[E0382]: borrow of moved value: `payload`",
        "  --> src/worker.rs:42:18",
        "   |     send(payload);  // value used here after move",
        "[AgentScrub: 248 -> 15 lines | ~9,908 -> ~290 tokens (-97.1%) | 2 secret(s) redacted]",
      ],
    },
    status: {
      en: "Public Source",
      ar: "مفتوح المصدر",
      tone: "signal",
    },
    tagline: {
      en: "Log compressor & secret redactor for AI coding-agent terminal workflows",
      ar: "ضاغط ومنقّح أسرار لسجلات الطرفية الموجهة لوكلاء البرمجة بالذكاء الاصطناعي",
    },
    problemSolved: {
      en: "Solves bloated build/test terminal logs that burn LLM context windows and accidentally leak API keys or database URLs into coding-agent transcripts.",
      ar: "يحل تضخم سجلات البناء والاختبار التي تستهلك نافذة السياق في وكلاء البرمجة وتسرّب مفاتيح API وكلمات مرور قواعد البيانات عن طريق الخطأ.",
    },
    summary: {
      en: "Cross-platform Rust CLI and optional JSON-RPC 2.0 MCP stdio server compiled with forbid(unsafe_code). Strips ANSI escape codes, collapses spinner and progress redraws while protecting compiler errors and stack traces, and redacts credentials via 25+ regex rules plus Shannon entropy detection.",
      ar: "أداة CLI عابرة للمنصات بلغة Rust وخادم MCP اختياري عبر stdio مترجم بسياسة forbid(unsafe_code). تزيل رموز ANSI وتضغط شرائط التقدم والرسائل المتكررة مع حماية أخطاء المترجم، وتنقّح الأسرار عبر أكثر من 25 قاعدة وكاشف إنتروبيا.",
    },
    highlights: {
      en: [
        "Normalizes ANSI CSI/OSC sequences, \\r overwrites, Braille spinners, and repetitive INFO bursts while preserving diagnostics",
        "Redacts API keys, database URL credentials, JWTs, PEM blocks, and cloud tokens via 25+ rules + Shannon entropy checks",
        "README benchmark example: reduces a 248-line noisy build log to 15 lines (~9,908 to ~290 tokens) with 2 secrets redacted",
        'Compiled with #![forbid(unsafe_code)], optional MCP stdio feature (agentscrub mcp), and zero external runtime dependencies',
      ],
      ar: [
        "ينظف تسلسلات ANSI وتكرارات \\r ومؤشرات التقدم ورسائل INFO المتكررة مع الإبقاء على أخطاء المترجم وتتبعات المكدس",
        "ينقّح مفاتيح API وبيانات قواعد البيانات ورموز JWT ومفاتيح السحابة عبر أكثر من 25 قاعدة مع تحليل إنتروبيا شانون",
        "مثال موثق في المستودع: تقليص سجل من 248 سطرًا إلى 15 سطرًا مع تنقيح سرّين قبل وصولهما لوكيل البرمجة",
        'مترجم بسياسة #![forbid(unsafe_code)] مع خادم MCP اختياري عبر stdio وبلا تبعيات تشغيل خارجية',
      ],
    },
    architectureNote: {
      en: "Built for Claude Code, Codex, Cursor, Aider, Antigravity, and Copilot CLI pipelines; stderr reports never pollute piped stdout, and command execution in MCP mode is strictly opt-in (--allow-exec).",
      ar: "مصمم لبيئات وكلاء البرمجة الحديثة؛ تقارير الإحصاءات تُطبع على stderr دون تلويث stdout، وتنفيذ الأوامر في وضع MCP معطّل افتراضيًا (--allow-exec).",
    },
    tags: [
      { en: "Rust", ar: "Rust", isTech: true },
      { en: "forbid(unsafe_code)", ar: "forbid(unsafe_code)", isTech: true },
      { en: "MCP stdio", ar: "MCP stdio", isTech: true },
      { en: "Secret Redaction", ar: "تنقيح الأسرار", isTech: false },
    ],
    mcpTools: ["scrub_terminal_output"],
    facts: {
      interface: { en: "Cross-Platform CLI · MCP stdio", ar: "سطر أوامر عابر للمنصات · MCP" },
      distribution: { en: "Open Source · MIT", ar: "مفتوح المصدر · MIT" },
      safety: { en: 'forbid(unsafe_code) · Opt-In Exec', ar: "منع unsafe_code · تنفيذ اختياري" },
    },
  },
  {
    id: "clipaegis",
    index: "04",
    name: "ClipAegis",
    featured: false,
    category: "security",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/clipaegis",
    repoUrl: "https://github.com/byahmadammar/clipaegis",
    releasesUrl: "https://github.com/byahmadammar/clipaegis/releases/latest",
    license: "MIT",
    primaryLanguage: "Rust",
    installSnippet: "scoop bucket add byahmadammar https://github.com/byahmadammar/scoop-bucket && scoop install clipaegis",
    runSnippet: "clipaegis mcp",
    status: {
      en: "v1.1.0",
      ar: "v1.1.0",
      tone: "signal",
    },
    tagline: {
      en: "Encrypted Windows clipboard vault with in-memory secret filtering",
      ar: "خزنة حافظة مشفرة لـ Windows بفلتر أسرار في الذاكرة ودعم OCR محلي",
    },
    problemSolved: {
      en: "Prevents API keys, passwords, and personal paths copied during daily work from being saved to plaintext clipboard history or pasted unredacted.",
      ar: "يمنع حفظ مفاتيح API وكلمات المرور والمسارات الشخصية في سجل حافظة غير مشفر أو لصقها دون تنقيح.",
    },
    summary: {
      en: "Portable Windows clipboard vault encrypting history with DPAPI + AES-256-GCM while keeping 65 secret patterns out of disk storage with 30s auto-clear, offline WinRT OCR, panic wipe, and a redacting MCP server.",
      ar: "خزنة حافظة محمولة لـ Windows تشفر السجل بـ DPAPI و AES-256-GCM وتمنع كتابة 65 نمطًا من الأسرار على القرص مع مسح تلقائي، و OCR محلي، ومسح طارئ، وخادم MCP منقّح.",
    },
    highlights: {
      en: [
        "65-rule DFA Secret Firewall + Luhn, BIP-39 & URL-auth checks keeping matched secrets off disk with 30s OS auto-clear",
        "DPAPI (CryptProtectData) + AES-256-GCM portable vault with Zeroizing key schedules and atomic MoveFileExW writes",
        "Offline Windows.Media.Ocr (EN & AR), Smart Paste Sanitizer (Ctrl+Shift+R), and Panic Wipe (9.52 ms measured in v1.1.0)",
        "Redacting stdio MCP server (5 tools) and password-manager exclusion rules verified by 78 tests",
      ],
      ar: [
        "فلتر أسرار بـ 65 قاعدة DFA مع فاحصات Luhn و BIP-39 يمنع كتابة الأسرار على القرص ويمسحها تلقائيًا بعد 30 ثانية",
        "خزنة محمولة بتشفير DPAPI + AES-256-GCM مع تصفير للمفاتيح في الذاكرة وحفظ ذري عبر MoveFileExW",
        "تعرف ضوئي محلي Windows.Media.Ocr للعربية والإنجليزية ومنظف لصق ذكي ومسح طارئ (9.52 ms في v1.1.0)",
        "خادم MCP منقّح عبر stdio (5 أدوات) وتجاهل تلقائي لمديري كلمات المرور، مختبر بـ 78 اختبارًا",
      ],
    },
    architectureNote: {
      en: "Honors Windows 11 clipboard exclusion flags and ignores major password managers. Ships as a single portable binary combining Alt+V HUD, EN/AR egui UI, CLI, and MCP server.",
      ar: "يحترم أعلام استبعاد الحافظة في Windows 11 ويتجاهل مديري كلمات المرور الكبار في ملف تنفيذي محمول واحد.",
    },
    tags: [
      { en: "Rust", ar: "Rust", isTech: true },
      { en: "DPAPI / AES-GCM", ar: "DPAPI / AES-GCM", isTech: true },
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
      interface: { en: "egui GUI/HUD · CLI · MCP", ar: "واجهة egui · CLI · MCP" },
      distribution: { en: "Portable .exe · Scoop", ar: "ملف محمول .exe · Scoop" },
      safety: { en: "78 Tests · DPAPI + AES-256-GCM", ar: "78 اختبارًا · DPAPI + AES-256-GCM" },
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
    installSnippet: "cargo install --git https://github.com/byahmadammar/persistwatch",
    runSnippet: "persistwatch scan --tui",
    status: {
      en: "Public Source",
      ar: "مفتوح المصدر",
      tone: "signal",
    },
    tagline: {
      en: "Read-only Windows persistence & autostart security auditor",
      ar: "مدقق أمني للقراءة فقط لآليات الثبات والتشغيل التلقائي في Windows",
    },
    problemSolved: {
      en: "Gives defenders and power users a safe, non-destructive audit of what runs automatically on Windows and what changed since the last clean baseline.",
      ar: "يمنح المختصين والمستخدمين تدقيقًا آمنًا غير معدّل لما يعمل تلقائيًا على Windows وما تغيّر منذ آخر خط أساس نظيف.",
    },
    summary: {
      en: "Read-only Rust CLI and ratatui TUI inspecting 7 Windows persistence surfaces with native WinVerifyTrust Authenticode checks, explainable MITRE ATT&CK scoring, and baseline drift diffing.",
      ar: "أداة CLI وواجهة ratatui للقراءة فقط تفحص 7 مسارات ثبات في Windows مع تحقق WinVerifyTrust وتقييم مخاطر MITRE ATT&CK ومقارنة انحراف الخط الأساسي.",
    },
    highlights: {
      en: [
        "7 read-only collectors: Run/RunOnce, pure-Rust .lnk/.url parser (no COM execution), Tasks XML, Services, Winlogon, IFEO, and browser extensions",
        "Native Win32 WinVerifyTrust + CryptCATAdmin Authenticode verification with streaming SHA-256 hashing",
        "Explainable MITRE ATT&CK risk scoring and schema-versioned baseline drift diffs",
        "Strict KEY_READ / GENERIC_READ posture with cross-platform --offline-root auditing and HTML/JSON reports",
      ],
      ar: [
        "7 مجمّعات للقراءة فقط: Run/RunOnce، ومحلل .lnk/.url خالص دون تنفيذ COM، والمهام المجدولة والخدمات و Winlogon و IFEO وإضافات المتصفح",
        "تحقق أصيل للتوقيعات الرقمية عبر WinVerifyTrust و CryptCATAdmin مع بصمة SHA-256 متدفقة",
        "تقييم مخاطر مفسّر مرتبط بـ MITRE ATT&CK ومقارنة انحراف الخط الأساسي",
        "سياسة قراءة فقط (KEY_READ و GENERIC_READ) مع تدقيق صور الأقراص وتقارير HTML/JSON",
      ],
    },
    architectureNote: {
      en: "Supports --offline-root image auditing and --demo mode without executing audited files or calling mutating SCM/schtasks APIs.",
      ar: "يدعم تدقيق صور الأقراص عبر --offline-root ووضع --demo دون تشغيل الملفات المفحوصة أو تعديل النظام.",
    },
    tags: [
      { en: "Rust", ar: "Rust", isTech: true },
      { en: "WinVerifyTrust", ar: "WinVerifyTrust", isTech: true },
      { en: "MITRE ATT&CK", ar: "MITRE ATT&CK", isTech: true },
    ],
    mcpTools: [],
    facts: {
      interface: { en: "CLI · ratatui TUI · HTML/JSON", ar: "سطر أوامر · ratatui TUI · تقارير" },
      distribution: { en: "Open Source · MIT", ar: "مفتوح المصدر · MIT" },
      safety: { en: "KEY_READ Only · Zero Execution", ar: "KEY_READ فقط · دون تنفيذ ملفات" },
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
    installSnippet: "cargo install --git https://github.com/byahmadammar/netledger",
    runSnippet: "netledger watch --tui --no-dns",
    status: {
      en: "Public Source",
      ar: "مفتوح المصدر",
      tone: "signal",
    },
    tagline: {
      en: "Driverless, read-only Windows outbound connection logger & SQLite baseline",
      ar: "مسجل محلي للاتصالات الصادرة في Windows دون تعريف نواة مع قاعدة SQLite",
    },
    problemSolved: {
      en: "Shows which Windows processes open unfamiliar outbound network connections without installing kernel packet drivers or modifying firewall rules.",
      ar: "يكشف العمليات التي تفتح اتصالات صادرة غير مألوفة على Windows دون تثبيت تعريفات نواة أو تعديل الجدار الناري.",
    },
    summary: {
      en: "Read-only Rust monitor using Windows IP Helper APIs to log outbound TCPv4/TCPv6 sockets, hash owning binaries, verify cached Authenticode signatures offline, learn SQLite baselines, and export CSV/JSON.",
      ar: "مراقب للقراءة فقط يستخدم واجهات Windows IP Helper لتسجيل اتصالات TCPv4/TCPv6 الصادرة وحساب بصمة الملفات التنفيذية وبناء خط أساس في SQLite مع تصدير CSV/JSON.",
    },
    highlights: {
      en: [
        "No kernel drivers, no packet capture engine, and no firewall/socket mutation (never imports SetTcpEntry)",
        "Maps active outbound TCPv4/TCPv6 sockets to owning executables and SHA-256 digests",
        "Offline-safe WinVerifyTrust checks (WTD_CACHE_ONLY_URL_RETRIEVAL) plus air-gap --no-dns mode",
        "SQLite WAL per-process baseline alerts with live ratatui TUI and CSV/JSON/NDJSON exports",
      ],
      ar: [
        "دون تعريفات نواة أو تعديل على المقابس أو الجدار الناري (لا يستورد SetTcpEntry)",
        "يربط اتصالات TCPv4/TCPv6 الصادرة بالملف التنفيذي المالك وبصمة SHA-256",
        "تحقق آمن من WinVerifyTrust دون استعلامات شبكية مفاجئة مع وضع --no-dns",
        "تنبيهات خط أساس لكل عملية في SQLite WAL مع واجهة ratatui وتصدير CSV/JSON/NDJSON",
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
      interface: { en: "CLI · ratatui TUI · CSV/JSON", ar: "سطر أوامر · ratatui TUI · تقارير" },
      distribution: { en: "Open Source · MIT", ar: "مفتوح المصدر · MIT" },
      safety: { en: "No Kernel Driver · Read-Only", ar: "دون تعريف نواة · قراءة فقط" },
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
    installSnippet: "cargo install --git https://github.com/byahmadammar/installdiff",
    runSnippet: "installdiff diff before.json after.json --undo-reg rollback.reg",
    status: {
      en: "Public Source",
      ar: "مفتوح المصدر",
      tone: "signal",
    },
    tagline: {
      en: "Before/after Windows installer differ & reviewable rollback .reg generator",
      ar: "أداة لمقارنة حالة Windows قبل وبعد المثبّتات وتوليد ملفات تراجع .reg",
    },
    problemSolved: {
      en: "Reveals every service, scheduled task, startup entry, PATH change, and registry key an installer quietly leaves behind—and generates a reviewable undo .reg script.",
      ar: "يكشف كل خدمة ومهمة مجدولة ومفتاح سجل وتغيير PATH يتركه أي مثبّت، ويولّد ملف .reg قابلًا للمراجعة للتراجع.",
    },
    summary: {
      en: "Windows Rust CLI that snapshots 8 system scopes before and after running an installer, filters OS cache noise automatically, diffs semantic PATH/hosts entries, and exports reviewable rollback .reg files.",
      ar: "أداة سطر أوامر لـ Windows بلغة Rust تلتقط لقطات لـ 8 نطاقات قبل وبعد المثبّت، وتستبعد ضوضاء النظام تلقائيًا، وتصدّر تقارير مقارنة وملفات تراجع .reg.",
    },
    highlights: {
      en: [
        "Snapshots 8 scopes: Uninstall keys (64/32-bit), services, locale-independent Tasks XML, startup hooks, registry, PATH/env, hosts, and folders",
        "Automatically filters noisy OS caches (MuiCache, BagMRU, UserAssist, RecentDocs) and transient mtime ticks",
        "Semantic PATH and hosts diffing plus reviewable rollback .reg generation",
      ],
      ar: [
        "يلتقط لقطات لـ 8 نطاقات: البرامج، والخدمات، والمهام المجدولة بـ XML مستقل عن اللغة، والتشغيل التلقائي، والسجل، و PATH، و hosts، والمجلدات",
        "يستبعد تلقائيًا ضوضاء النظام المؤقتة (MuiCache و BagMRU و UserAssist و RecentDocs)",
        "مقارنة دلالية لـ PATH و hosts مع توليد ملفات تراجع .reg قابلة للمراجعة",
      ],
    },
    architectureNote: {
      en: "Supports custom --reg-path recursion bounds and --only/--skip scope filters with zero Clippy warnings.",
      ar: "يدعم مسارات سجل مخصصة مع تحديد العمق وتصفية النطاقات دون أي تحذيرات Clippy.",
    },
    tags: [
      { en: "Rust 2024", ar: "Rust 2024", isTech: true },
      { en: "Win32 Registry", ar: "سجل Windows", isTech: false },
      { en: "Undo .reg", ar: "Undo .reg", isTech: true },
    ],
    mcpTools: [],
    facts: {
      interface: { en: "Windows x64 CLI · Undo .reg", ar: "سطر أوامر Windows · ملفات .reg" },
      distribution: { en: "Open Source · MIT", ar: "مفتوح المصدر · MIT" },
      safety: { en: "Read-Only Snapshots · Reviewable .reg", ar: "لقطات قراءة فقط · تراجع قابل للمراجعة" },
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
    installSnippet: "cargo install --git https://github.com/byahmadammar/projmedic",
    runSnippet: "projmedic inspect timeline.prproj --html audit.html",
    status: {
      en: "Public Source",
      ar: "مفتوح المصدر",
      tone: "signal",
    },
    tagline: {
      en: "Offline Adobe Premiere Pro (.prproj) inspector, smart relinker & safe repair tool",
      ar: "أداة فحص وإعادة ربط وإصلاح آمن لمشاريع Adobe Premiere Pro دون فتح البرنامج",
    },
    problemSolved: {
      en: "Fixes broken or moved footage links and audits unused media/cache bloat in Premiere Pro timelines completely offline without risking in-place file corruption.",
      ar: "يصلح روابط اللقطات المنقولة أو المعاد تسميتها ويدقّق الوسائط غير المستخدمة في مشاريع Premiere Pro محليًا دون المخاطرة بإتلاف الملف الأصلي.",
    },
    summary: {
      en: 'Compiled with forbid(unsafe_code) in Rust 2024 to inspect gzip/XML .prproj timelines offline, smart-relink moved or renamed footage using partial BLAKE3 hashes, and perform byte-span XML repairs with verified backups.',
      ar: 'مبنية بلغة Rust 2024 مع منع الشيفرة غير الآمنة لفحص ملفات .prproj محليًا، وإعادة ربط اللقطات المنقولة ببصمات BLAKE3 الجزئية، وإجراء إصلاحات XML غير إتلافية.',
    },
    highlights: {
      en: [
        "Parses gzip and plain .prproj XML offline, normalizing Windows, macOS, Linux, and relative media paths",
        "Parallel Smart Relinker (rayon + walkdir) matching moved or renamed footage via partial BLAKE3 fingerprints",
        "Non-destructive byte-span XML patching with BLAKE3-verified backups plus EN/AR RTL egui desktop GUI",
      ],
      ar: [
        "يحلل ملفات .prproj المضغوطة والنصية محليًا ويوحّد مسارات Windows و macOS و Linux",
        "معيد ربط متوازٍ يطابق اللقطات المنقولة أو المعاد تسميتها ببصمات BLAKE3 الجزئية",
        "ترقيع جراحي محدد بالبايت مع نسخ احتياطية موثقة بـ BLAKE3 وواجهة egui عربية/إنجليزية RTL",
      ],
    },
    architectureNote: {
      en: "Preserves untouched Adobe XML verbatim during repair, writes atomically, re-parses to validate, and exports standalone HTML5/Markdown/JSON reports.",
      ar: "يحافظ على أجزاء XML غير المعدّلة حرفيًا أثناء الإصلاح، ويكتب ذريًا ويعيد التحليل مع تصدير تقارير مستقلة.",
    },
    tags: [
      { en: "Rust 2024", ar: "Rust 2024", isTech: true },
      { en: "BLAKE3", ar: "BLAKE3", isTech: true },
      { en: "egui RTL", ar: "egui RTL", isTech: true },
    ],
    mcpTools: [],
    facts: {
      interface: { en: "egui GUI (EN/AR) · CLI", ar: "واجهة egui ثنائية اللغة · CLI" },
      distribution: { en: "Open Source · MIT / Apache-2.0", ar: "مفتوح المصدر · MIT / Apache-2.0" },
      safety: { en: 'forbid(unsafe_code) · BLAKE3 Backups', ar: "منع unsafe_code · نسخ احتياطية BLAKE3" },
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
    installSnippet: "scoop bucket add byahmadammar https://github.com/byahmadammar/scoop-bucket",
    runSnippet: "scoop install byahmadammar/aegisfiles byahmadammar/buildreap byahmadammar/clipaegis",
    status: {
      en: "Active Bucket",
      ar: "مستودع حزم نشط",
      tone: "signal",
    },
    tagline: {
      en: "Official Windows Scoop bucket with SHA-256 verification & portable data persistence",
      ar: "مستودع Scoop الرسمي لتثبيت أدوات Rust المحمولة بتحقق SHA-256 مثبّت",
    },
    problemSolved: {
      en: "Lets Windows developers install and update AegisFiles, BuildReap, and ClipAegis with one reproducible command and pinned SHA-256 digests.",
      ar: "يتيح لمطوري Windows تثبيت وتحديث AegisFiles و BuildReap و ClipAegis بأمر واحد مع تحقق SHA-256 مثبّت.",
    },
    summary: {
      en: "Scoop manifest repository distributing AegisFiles (v1.3.2), BuildReap (v1.1.0), and ClipAegis (v1.1.0) with pinned release hashes and persistent isolated data\\ directories.",
      ar: "مستودع حزم Scoop يوزع AegisFiles (v1.3.2) و BuildReap (v1.1.0) و ClipAegis (v1.1.0) ببصمات SHA-256 مثبّتة ومجلدات بيانات معزولة.",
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
        "يحافظ على مجلدات data\\ المحمولة بسلاسة أثناء التحديث دون تعديل سجل النظام",
      ],
    },
    architectureNote: {
      en: "Pairs autoupdate manifests with pinned SHA-256 checks and Scoop persist mappings so tools remain portable.",
      ar: "يربط ملفات التوصيف بتحقق SHA-256 وإعدادات persist في Scoop لضمان بقاء الأدوات محمولة.",
    },
    tags: [
      { en: "Scoop", ar: "Scoop", isTech: true },
      { en: "Windows", ar: "Windows", isTech: true },
      { en: "SHA-256", ar: "SHA-256", isTech: true },
    ],
    mcpTools: [],
    facts: {
      interface: { en: "Scoop CLI Manifests", ar: "ملفات حزم Scoop CLI" },
      distribution: { en: "GitHub Scoop Bucket · MIT", ar: "مستودع Scoop · MIT" },
      safety: { en: "Pinned SHA-256 · Isolated Persist", ar: "SHA-256 مثبّت · بيانات معزولة" },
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
    installSnippet: null,
    runSnippet: null,
    status: {
      en: "Private · In Development",
      ar: "خاص · قيد التطوير",
      tone: "neutral",
    },
    tagline: {
      en: "Lightweight Windows thermal & power control utility for Dell XPS laptops",
      ar: "أداة تحكم خفيفة لأنماط التبريد والطاقة لحواسيب Dell XPS على Windows",
    },
    problemSolved: {
      en: "Replaces bloated OEM background suites with a direct, low-overhead Windows control surface for Dell XPS thermal profiles and battery charge limits.",
      ar: "يستبدل برامج الشركات الثقيلة بواجهة تحكم محلية خفيفة لتبديل أنماط التبريد وحدود شحن البطارية في أجهزة Dell XPS.",
    },
    summary: {
      en: "Private Windows systems utility focused on fast thermal-profile switching, battery charge policies, and local hardware monitoring without OEM background services.",
      ar: "مشروع أنظمة Windows خاص يركّز على التبديل السريع لأنماط الحرارة وسياسات شحن البطارية ومراقبة العتاد محليًا.",
    },
    highlights: {
      en: [
        "Direct thermal-profile switching, power plan control, and battery charge-limit controls for Dell XPS hardware",
        "Designed to run with minimal memory overhead and no OEM background telemetry suites",
        "Currently developed in a private repository (not yet published on GitHub)",
      ],
      ar: [
        "تحكم مباشر في أنماط التبريد وخطط الطاقة وحدود شحن البطارية لأجهزة Dell XPS",
        "مصمم لاستهلاك منخفض للذاكرة دون خدمات خلفية ثقيلة",
        "قيد التطوير حاليًا في مستودع خاص ولم يُنشر بعد على GitHub",
      ],
    },
    architectureNote: {
      en: "Not yet publicly indexed on github.com/byahmadammar. Listed transparently as an active private systems project without fabricated repository links or release numbers.",
      ar: "غير منشور علنًا بعد على github.com/byahmadammar؛ معروض بشفافية كمشروع خاص قيد التطوير دون روابط أو إصدارات غير منشورة.",
    },
    tags: [
      { en: "Windows Systems", ar: "أنظمة Windows", isTech: false },
      { en: "Dell XPS", ar: "Dell XPS", isTech: true },
      { en: "Power Control", ar: "إدارة الطاقة", isTech: false },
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
  { id: "merged", en: "Merged & Shipped", ar: "مدمج ومنشور" },
  { id: "open", en: "Pending Review", ar: "قيد المراجعة" },
];

export const OSS_GROUPS = [
  {
    id: "rustyfiles",
    repository: "gelenmedya/rustyfiles",
    repositoryUrl: "https://github.com/gelenmedya/rustyfiles",
    badge: { en: "3 Merged PRs · Shipped", ar: "3 طلبات دمج مقبولة · منشورة", tone: "signal" },
    summary: {
      en: "Upstream reliability and codec bugfixes merged into RustyFiles and shipped across three consecutive public releases.",
      ar: "إصلاحات موثوقية وترميز مقبولة في المشروع الأصلي RustyFiles ومُصدرة ضمن ثلاث نسخ عامة متتالية.",
    },
    entries: [
      {
        statusType: "merged",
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
        statusType: "merged",
        date: "2026-12-20",
        repo: "gelenmedya/rustyfiles",
        version: { en: "v1.3.2", ar: "v1.3.2", isStatus: false },
        prLabel: "PR #4236",
        prUrl: "https://github.com/gelenmedya/rustyfiles/pull/4236",
        releaseUrl: "https://github.com/gelenmedya/rustyfiles/releases/tag/v1.3.2",
        desc: {
          en: "Guarded unreadable tags files from being clobbered on subsequent writes, preserving tag metadata on I/O or parse errors.",
          ar: "حماية ملفات الوسوم غير القابلة للقراءة من المسح عند عمليات الحفظ اللاحقة للحفاظ على البيانات الوصفية عند أخطاء القراءة.",
        },
      },
      {
        statusType: "merged",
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
    id: "ecosystem-and-upstream",
    repository: "Upstream Systems & Security PRs",
    title: {
      en: "Upstream Systems, Security & Ecosystem PRs",
      ar: "مساهمات في أنظمة ومشاريع أمنية كبرى",
    },
    repositoryUrl: "https://github.com/byahmadammar",
    badge: { en: "1 Merged · 3 Pending Review", ar: "1 مدمج · 3 قيد المراجعة", tone: "neutral" },
    summary: {
      en: "Accepted Rust ecosystem listing plus active upstream PRs currently under maintainer review.",
      ar: "إدراج مقبول في دليل مجتمع Rust بالإضافة إلى طلبات دمج نشطة قيد مراجعة المشرفين.",
    },
    entries: [
      {
        statusType: "merged",
        date: "2026-12-25",
        repo: "jaywcjlove/awesome-rust-apps",
        version: { en: "Merged", ar: "مدمج", isStatus: true },
        prLabel: "awesome-rust-apps #100",
        prUrl: "https://github.com/jaywcjlove/awesome-rust-apps/pull/100",
        releaseUrl: null,
        desc: {
          en: "Merged listing adding AegisFiles, BuildReap, and ClipAegis to jaywcjlove/awesome-rust-apps.",
          ar: "قبول وإدراج AegisFiles و BuildReap و ClipAegis في دليل jaywcjlove/awesome-rust-apps.",
        },
      },
      {
        statusType: "open",
        date: "2026-12-25",
        repo: "jj-vcs/jj",
        version: { en: "Pending", ar: "قيد المراجعة", isStatus: true },
        prLabel: "jj-vcs/jj #11020",
        prUrl: "https://github.com/jj-vcs/jj/pull/11020",
        releaseUrl: null,
        desc: {
          en: "Jujutsu VCS (Rust): pass git fetch refspecs via --stdin to avoid OS command-line length limits.",
          ar: "نظام Jujutsu VCS (بلغة Rust): تمرير معاملات git fetch refspecs عبر --stdin لتفادي حدود طول سطر الأوامر في النظام.",
        },
      },
      {
        statusType: "open",
        date: "2026-12-25",
        repo: "google/osv-scalibr",
        version: { en: "Pending", ar: "قيد المراجعة", isStatus: true },
        prLabel: "osv-scalibr #2818",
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
        version: { en: "Pending", ar: "قيد المراجعة", isStatus: true },
        prLabel: "osquery #9473",
        prUrl: "https://github.com/osquery/osquery/pull/9473",
        releaseUrl: null,
        desc: {
          en: "osquery: escape apt_sources list filenames consistently with URItoFileName and strip embedded URI credentials.",
          ar: "مشروع osquery: معالجة أسماء ملفات apt_sources بدقة وتجريد بيانات الاعتماد المضمنة في الروابط لمنع تسربها.",
        },
      },
    ],
  },
];

export const SCOOP_PACKAGES = [
  {
    id: "bucket",
    label: "Add Bucket",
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

export const ENGINEERING_PILLARS = [
  {
    index: "01",
    title: {
      en: "Fail-Closed File & System Safety",
      ar: "أمان الملفات والأنظمة بمبدأ الفشل المغلق",
    },
    desc: {
      en: "Tools that touch user files verify preconditions first—dry-run SHA-256 plans, TOCTOU file-ID checks, junction guards, and atomic writes instead of silent destructive defaults.",
      ar: "الأدوات التي تتعامل مع ملفات المستخدم تتحقق من الشروط أولًا: خطط SHA-256 مسبقة، وفحوصات TOCTOU، وحماية من الوصلات، وحفظ ذري بدل الحذف الصامت.",
    },
  },
  {
    index: "02",
    title: {
      en: "Native Windows & NTFS Craft",
      ar: "إتقان بنية Windows و NTFS",
    },
    desc: {
      en: "Portable static-CRT Rust binaries speaking directly to Win32, DPAPI, WinVerifyTrust, IP Helper, and Everything IPC—keeping configuration portable and easy to inspect.",
      ar: "ملفات Rust تنفيذية محمولة بـ Static-CRT تتخاطب مباشرة مع Win32 و DPAPI و WinVerifyTrust و IP Helper مع إبقاء الإعدادات محمولة وواضحة.",
    },
  },
  {
    index: "03",
    title: {
      en: "Local-First Privacy & Guarded MCP",
      ar: "الخصوصية المحلية وتكامل MCP الآمن",
    },
    desc: {
      en: "Software works offline without cloud accounts. When tools expose MCP servers to coding agents, boundaries stay read-only, hash-approved, or secret-redacted over stdio.",
      ar: "تعمل الأدوات محليًا دون حسابات سحابية. وعند توفير خوادم MCP لوكلاء البرمجة، تبقى الواجهات للقراءة فقط أو معتمدة تشفيريًا أو منقحة من الأسرار.",
    },
  },
  {
    index: "04",
    title: {
      en: "First-Class Arabic RTL & Accessibility",
      ar: "دعم أصيل للعربية RTL وإمكانية الوصول",
    },
    desc: {
      en: "Arabic is built in from the start—normalized Arabic search, BiDi isolation for paths and commands, logical layout geometry, keyboard navigation, and verified contrast.",
      ar: "اللغة العربية جزء أصيل منذ البداية: تطبيع ذكي للبحث العربي، وعزل BiDi للمسارات والأوامر، وتخطيط منطقي كامل، وتنقل بلوحة المفاتيح وتباين محقق.",
    },
  },
];
