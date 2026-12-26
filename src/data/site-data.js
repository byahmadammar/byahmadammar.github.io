/**
 * Grounded Portfolio Data — Ahmed Hassn (@byahmadammar)
 * Every public repository URL, release version, license, test count, CLI/GUI interface,
 * and upstream PR citation is verified directly against live GitHub repositories (2026-12-26).
 * Private / unindexed projects (XPS Command Center) carry zero fabricated URLs,
 * release numbers, or unverified language claims.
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
  domains: [
    { id: "rust", en: "Rust", ar: "Rust", isTech: true },
    { id: "windows", en: "Windows Systems", ar: "أنظمة Windows", isTech: false },
    { id: "cybersecurity", en: "Cybersecurity", ar: "الأمن السيبراني", isTech: false },
    { id: "creator-tools", en: "Creator Tools", ar: "أدوات المبدعين", isTech: false },
  ],
  ledger: [
    {
      label: { en: "Base", ar: "المقر" },
      value: { en: "Egypt · Africa/Cairo", ar: "مصر · Africa/Cairo" },
      isCode: false,
    },
    {
      label: { en: "Primary Stack", ar: "البيئة الأساسية" },
      value: { en: "Rust · Win32 / NTFS · C/C++", ar: "Rust · Win32 / NTFS · C/C++" },
      isCode: true,
    },
    {
      label: { en: "Posture", ar: "منهجية البناء" },
      value: { en: "Local-First · Zero Telemetry", ar: "محلي أولًا · بلا تتبع" },
      isCode: false,
    },
    {
      label: { en: "Distribution", ar: "التوزيع" },
      value: { en: "Static-CRT Portable · Scoop", ar: "حزم محمولة Static-CRT · Scoop" },
      isCode: false,
    },
    {
      label: { en: "Open Source", ar: "المصدر المفتوح" },
      value: { en: "Public Rust Repos · Upstream PRs", ar: "مستودعات Rust عامة · طلبات دمج أصلية" },
      isCode: false,
    },
  ],
};

export const PROJECT_CATEGORIES = [
  { id: "all", en: "All Projects", ar: "كل المشاريع" },
  { id: "systems", en: "Windows Systems", ar: "أنظمة Windows" },
  { id: "security", en: "Cybersecurity", ar: "الأمن السيبراني" },
  { id: "devtools", en: "Developer Tools", ar: "أدوات المطورين" },
  { id: "creator-tools", en: "Creator Tools", ar: "أدوات المبدعين" },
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
    status: {
      en: "Release v1.3.2",
      ar: "إصدار v1.3.2",
      tone: "signal",
    },
    tagline: {
      en: "Crash-hardened, zero-footprint portable Windows 11 file manager",
      ar: "مدير ملفات محمول لنظام Windows 11 مقاوم للأعطال وبلا أي أثر على النظام",
    },
    summary: {
      en: "Built in Rust with GPUI and Direct3D 11 for zero Registry and zero %APPDATA% writes in portable mode. Combines ~1 ms Everything IPC search, smart Arabic/RTL normalization, transactional recovery journals, streaming SHA-256 verification, and a strictly read-only MCP server.",
      ar: "مبني بلغة Rust مع GPUI و Direct3D 11 ليعمل في الوضع المحمول دون أي كتابة في سجل النظام أو %APPDATA%. يجمع بين بحث Everything IPC بزمن ~1 ms، وتطبيع ذكي للنص العربي واتجاه RTL، وسجلات استرداد معاملاتية، وتحقق SHA-256 متدفق، وخادم MCP للقراءة فقط.",
    },
    highlights: {
      en: [
        "Static-CRT (+crt-static) GPUI + Direct3D 11 portable workspace with zero Registry or %APPDATA% footprint",
        "~1 ms Everything WM_COPYDATA IPC search with Smart Arabic normalization and F2 BiDi isolate-mark stripping",
        "Transactional .rnj v2 batch-rename and .jrn copy/move recovery journals plus handle-bound Recycle-Bin Copy Undo",
        "Streaming O(1) RAM SHA-256/CRC32 verifier and strictly read-only stdio JSON-RPC 2.0 MCP server (3 tools)",
      ],
      ar: [
        "مساحة عمل محمولة بـ GPUI و Direct3D 11 مترجمة بـ Static-CRT دون أي تعديل في سجل النظام أو %APPDATA%",
        "بحث فوري عبر Everything WM_COPYDATA IPC بزمن ~1 ms مع تطبيع عربي ذكي وتنظيف علامات BiDi عند إعادة التسمية (F2)",
        "استرداد معاملاتي ضد الأعطال عبر سجلات .rnj v2 و .jrn وتراجع نسخ مرتبط بمقبض الملف إلى سلة المحذوفات فقط",
        "مدقق SHA-256/CRC32 بذاكرة ثابتة O(1) وخادم MCP عبر stdio JSON-RPC 2.0 للقراءة فقط (3 أدوات)",
      ],
    },
    architectureNote: {
      en: "Built transparently on MIT-licensed gelenmedya/rustyfiles and hardened with 11 ported upstream security, crash, and RTL fixes plus zero-write Portable Health Doctor (--ce-doctor) and Scoop distribution.",
      ar: "مبني بشفافية فوق مشروع gelenmedya/rustyfiles المرخّص بـ MIT ومحصّن بـ 11 إصلاحًا منقولًا للأمان واستقرار الأعطال و RTL، مع أداة فحص المحمولية (--ce-doctor) وحزمة Scoop رسمية.",
    },
    tags: [
      { en: "Rust 2024", ar: "Rust 2024", isTech: true },
      { en: "GPUI", ar: "GPUI", isTech: true },
      { en: "Direct3D 11", ar: "Direct3D 11", isTech: true },
      { en: "Everything IPC", ar: "Everything IPC", isTech: true },
      { en: "Arabic RTL", ar: "دعم العربية RTL", isTech: false },
      { en: "MCP", ar: "MCP", isTech: true },
    ],
    mcpTools: ["search_everything", "ce_doctor", "verify_sha256"],
    facts: {
      interface: { en: "GPUI Desktop · CLI · MCP", ar: "واجهة GPUI · سطر أوامر · MCP" },
      distribution: { en: "Portable ZIP · Scoop", ar: "حزمة محمولة ZIP · Scoop" },
      safety: { en: "0 Registry Writes · Read-Only MCP", ar: "صفر كتابة بالـ Registry · MCP للقراءة فقط" },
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
    status: {
      en: "Release v1.1.0",
      ar: "إصدار v1.1.0",
      tone: "signal",
    },
    tagline: {
      en: "Mathematically safe Windows developer & local AI cache reclaimer",
      ar: "أداة آمنة رياضيًا لاستعادة المساحة من مخلفات البناء ونماذج الذكاء الاصطناعي المحلية",
    },
    summary: {
      en: "Single portable static-CRT binary in Rust reclaiming gigabytes across 74+ verified rules (Rust, Node, Python, .NET, JVM, C++, and local AI model caches) with NTFS hardlink deduplication, cryptographic SHA-256 dry-run plans, TOCTOU file-ID locks, and four interfaces: GPU GUI, TUI, CLI, and MCP.",
      ar: "ملف تنفيذي محمول واحد بلغة Rust يستعيد جيجابايتات عبر أكثر من 74 قاعدة موثقة لمشاريع البرمجة وذاكرات نماذج الذكاء الاصطناعي المحلية، بحساب دقيق للروابط الصلبة NTFS وخطط SHA-256 مسبقة وأقفال TOCTOU وأربع واجهات: رسومية و TUI و CLI و MCP.",
    },
    highlights: {
      en: [
        "74+ verified rules covering manifest-anchored project artifacts, global package caches, and local AI caches (HuggingFace, Ollama, LM Studio, PyTorch)",
        "NTFS hardlink & pnpm deduplicated reclaim math via GetCompressedFileSizeW and GetFileInformationByHandle",
        "Active-project shield (dirty Git, open Win32 handles via Restart Manager, keep_list.json) plus SHA-256 plans & TOCTOU file-ID locks",
        "NTFS junction escape immunity across Fast Purge & Recycle Bin via FILE_FLAG_OPEN_REPARSE_POINT, verified by 56 automated & adversarial tests",
      ],
      ar: [
        "أكثر من 74 قاعدة موثقة تغطي مخلفات المشاريع المربوطة بملفات التوصيف والذاكرات العامة وذاكرات الذكاء الاصطناعي المحلية (HuggingFace و Ollama و LM Studio و PyTorch)",
        "حساب دقيق للمساحة المستعادة مع إزالة تكرار الروابط الصلبة NTFS و pnpm عبر GetCompressedFileSizeW و GetFileInformationByHandle",
        "درع حماية للمشاريع النشطة (تعديلات Git والملفات المفتوحة عبر Restart Manager و keep_list.json) مع خطط SHA-256 وأقفال TOCTOU",
        "مناعة كاملة ضد هروب وصلات NTFS Junction في الحذف السريع وسلة المحذوفات عبر FILE_FLAG_OPEN_REPARSE_POINT، مختبرة بـ 56 اختبارًا آليًا وعدائيًا",
      ],
    },
    architectureNote: {
      en: "Unifies an egui GPU desktop workspace (with live English/Arabic RTL toggle), a ratatui TUI, a clap CLI with redacted shareable HTML reports, and a guarded stdio JSON-RPC 2.0 MCP server in one zero-telemetry static-CRT executable.",
      ar: "تجمع في ملف تنفيذي محمول واحد بلا تتبع بين واجهة egui الرسومية ثنائية اللغة (عربي/إنجليزي RTL)، وواجهة ratatui الطرفية، وأداة CLI بتقارير HTML منقحة، وخادم MCP عبر stdio JSON-RPC 2.0.",
    },
    tags: [
      { en: "Rust", ar: "Rust", isTech: true },
      { en: "Win32 / NTFS", ar: "Win32 / NTFS", isTech: true },
      { en: "egui", ar: "egui", isTech: true },
      { en: "ratatui", ar: "ratatui", isTech: true },
      { en: "SHA-256 Plans", ar: "خطط SHA-256", isTech: false },
      { en: "MCP", ar: "MCP", isTech: true },
    ],
    mcpTools: ["scan_developer_bloat", "preview_cleanup_plan", "reclaim_approved_plan"],
    facts: {
      interface: { en: "egui GUI · TUI · CLI · MCP", ar: "واجهة egui · TUI · CLI · MCP" },
      distribution: { en: "Portable .exe · Scoop", ar: "ملف محمول .exe · Scoop" },
      safety: { en: "56 Tests · TOCTOU & Junction Guard", ar: "56 اختبارًا · حماية TOCTOU والوصلات" },
    },
  },
  {
    id: "clipaegis",
    index: "03",
    name: "ClipAegis",
    featured: false,
    category: "security",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/clipaegis",
    repoUrl: "https://github.com/byahmadammar/clipaegis",
    releasesUrl: "https://github.com/byahmadammar/clipaegis/releases/latest",
    license: "MIT",
    primaryLanguage: "Rust",
    status: {
      en: "Release v1.1.0",
      ar: "إصدار v1.1.0",
      tone: "signal",
    },
    tagline: {
      en: "Zero-cloud DPAPI + AES-256-GCM Windows clipboard vault & Secret Firewall",
      ar: "خزنة حافظة محمولة لـ Windows بتشفير DPAPI + AES-256-GCM وجدار ناري للأسرار",
    },
    summary: {
      en: "Local-first Windows clipboard security vault in Rust with a 65-rule DFA Secret Firewall (zero disk writes + 30s auto-clear), offline WinRT EN/AR screenshot OCR, <10 ms cryptographic Panic Wipe, and a fail-closed 0-leak MCP server.",
      ar: "خزنة أمنية محلية للحافظة في Windows بلغة Rust تضم جدارًا ناريًا للأسرار بـ 65 قاعدة DFA (دون كتابة على القرص ومسح تلقائي خلال 30 ثانية)، وتعرفًا ضوئيًا محليًا للقطات الشاشة بالعربية والإنجليزية، ومسحًا طارئًا خلال أقل من 10 ms، وخادم MCP بلا أي تسريب.",
    },
    highlights: {
      en: [
        "65-rule linear-time Rust DFA Secret Firewall + Luhn, BIP-39 & URL-auth validators with 0 disk writes and 30s clipboard auto-clear",
        "Authenticated DPAPI (CryptProtectData) + AES-256-GCM vault with Zeroizing key schedules and atomic MoveFileExW commits",
        "Armed <10 ms cryptographic Panic Wipe (9.52 ms measured on v1.1.0) plus offline Windows.Media.Ocr for EN & AR",
        "Fail-closed 0-leak stdio MCP server (5 tools) + Smart Paste Sanitizer (Ctrl+Shift+R) verified by 78/78 tests",
      ],
      ar: [
        "جدار ناري للأسرار بـ 65 قاعدة DFA خطية الزمن مع فاحصات Luhn و BIP-39 و URL-auth يمنع كتابة الأسرار على القرص ويمسح الحافظة تلقائيًا خلال 30 ثانية",
        "تشفير مصادق DPAPI (CryptProtectData) + AES-256-GCM مع تصفير فوري للمفاتيح في الذاكرة وحفظ ذري عبر MoveFileExW",
        "مسح طارئ تشفيري خلال أقل من 10 ms (قيس 9.52 ms في v1.1.0) مع OCR محلي عبر Windows.Media.Ocr للعربية والإنجليزية",
        "خادم MCP مغلق الفشل دون تسريب (5 أدوات) ومنظف لصق ذكي (Ctrl+Shift+R)، مدعوم بـ 78 اختبارًا ناجحًا من أصل 78",
      ],
    },
    architectureNote: {
      en: "Honors Windows 11 clipboard exclusion flags and ignores major password managers (Bitwarden, 1Password, KeePassXC, ProtonPass, Dashlane, LastPass). Ships a single portable binary combining an Alt+V Quick-Paste HUD, EN/AR RTL egui interface, clap CLI, and MCP server.",
      ar: "يحترم أعلام استبعاد الحافظة في Windows 11 ويتجاهل مديري كلمات المرور الكبار تلقائيًا. يأتي في ملف محمول واحد يجمع نافذة اللصق السريع (Alt+V) وواجهة egui ثنائية اللغة وأداة CLI وخادم MCP.",
    },
    tags: [
      { en: "Rust", ar: "Rust", isTech: true },
      { en: "DPAPI", ar: "DPAPI", isTech: true },
      { en: "AES-256-GCM", ar: "AES-256-GCM", isTech: true },
      { en: "WinRT OCR", ar: "WinRT OCR", isTech: true },
      { en: "Arabic RTL", ar: "دعم العربية RTL", isTech: false },
      { en: "MCP", ar: "MCP", isTech: true },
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
      safety: { en: "78/78 Tests · 9.52 ms Panic Wipe", ar: "78/78 اختبارًا · مسح طارئ 9.52 ms" },
    },
  },
  {
    id: "persistwatch",
    index: "04",
    name: "PersistWatch",
    featured: false,
    category: "security",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/persistwatch",
    repoUrl: "https://github.com/byahmadammar/persistwatch",
    releasesUrl: null,
    license: "MIT",
    primaryLanguage: "Rust",
    status: {
      en: "Public Source",
      ar: "مصدر مفتوح عام",
      tone: "signal",
    },
    tagline: {
      en: "Strictly read-only Windows persistence & autostart security auditor",
      ar: "مدقق أمني للقراءة فقط لآليات الثبات والتشغيل التلقائي في Windows",
    },
    summary: {
      en: "Blue-team and DFIR persistence auditor in Rust (CLI + interactive ratatui TUI) covering 7 Windows autostart vectors with native WinVerifyTrust/CryptCATAdmin Authenticode verification, explainable MITRE ATT&CK risk scoring, and baseline drift diffing.",
      ar: "أداة تدقيق أمني وتحقيق جنائي رقمي بلغة Rust (سطر أوامر وواجهة ratatui تفاعلية) تفحص 7 مسارات ثبات في Windows مع تحقق Authenticode أصيل عبر WinVerifyTrust وتقييم مخاطر مفسّر بـ MITRE ATT&CK ومقارنة انحراف الخط الأساسي.",
    },
    highlights: {
      en: [
        "7 read-only collectors: Run/RunOnce, pure-Rust MS-SHLLINK .lnk/.url parser (zero COM execution), Tasks XML, Services/svchost, Winlogon, IFEO, and browser extensions",
        "Native Win32 WinVerifyTrust + CryptCATAdmin Authenticode & catalog verification with 64 KiB streaming SHA-256",
        "Explainable 0–100 MITRE ATT&CK risk scoring (CLEAN to CRITICAL) plus schema-versioned baseline drift diffs",
        "Strict non-mutating posture: KEY_READ-only RegistryReader trait and GENERIC_READ file handles with offline HTML/JSON exports",
      ],
      ar: [
        "7 مجمّعات للقراءة فقط: مفاتيح Run/RunOnce، ومحلل .lnk/.url خالص بـ Rust دون تنفيذ COM، والمهام المجدولة والخدمات و Winlogon و IFEO وإضافات المتصفح",
        "تحقق أصيل للتوقيعات الرقمية والفهارس عبر WinVerifyTrust و CryptCATAdmin مع حساب SHA-256 المتدفق بـ 64 KiB",
        "تصنيف مخاطر مفسّر من 0 إلى 100 مرتبط بـ MITRE ATT&CK مع لقطات خط أساس ورصد التغييرات وتدهور التوقيعات",
        "سياسة عدم تعديل صارمة (KEY_READ و GENERIC_READ فقط) مع تقارير HTML و JSON محلية محمية ضد XSS",
      ],
    },
    architectureNote: {
      en: "Supports cross-platform --offline-root disk image auditing and an offline --demo mode alongside live Windows host auditing, without ever executing audited binaries or invoking mutating SCM/schtasks APIs.",
      ar: "يدعم تدقيق صور الأقراص غير المتصلة عبر --offline-root ووضع --demo التجريبي إلى جانب الفحص المباشر، دون تشغيل أي ملف ثنائي مفحوص أو إجراء أي تعديل على النظام.",
    },
    tags: [
      { en: "Rust", ar: "Rust", isTech: true },
      { en: "WinVerifyTrust", ar: "WinVerifyTrust", isTech: true },
      { en: "MITRE ATT&CK", ar: "MITRE ATT&CK", isTech: true },
      { en: "DFIR", ar: "DFIR", isTech: true },
      { en: "ratatui", ar: "ratatui", isTech: true },
      { en: "KEY_READ", ar: "KEY_READ", isTech: true },
    ],
    mcpTools: [],
    facts: {
      interface: { en: "CLI · ratatui TUI · HTML/JSON", ar: "سطر أوامر · ratatui TUI · تقارير" },
      distribution: { en: "Open Source · MIT", ar: "مفتوح المصدر · MIT" },
      safety: { en: "KEY_READ Only · Zero Execution", ar: "KEY_READ فقط · دون تنفيذ ملفات" },
    },
  },
  {
    id: "projmedic",
    index: "05",
    name: "ProjMedic",
    featured: false,
    category: "creator-tools",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/projmedic",
    repoUrl: "https://github.com/byahmadammar/projmedic",
    releasesUrl: null,
    license: "MIT OR Apache-2.0",
    primaryLanguage: "Rust",
    status: {
      en: "Public Source",
      ar: "مصدر مفتوح عام",
      tone: "signal",
    },
    tagline: {
      en: "Zero-unsafe offline Adobe Premiere Pro (.prproj) inspector, relinker & repair toolkit",
      ar: "أداة فحص وإعادة ربط وإصلاح آمن لمشاريع Adobe Premiere Pro دون أي شيفرة غير آمنة",
    },
    summary: {
      en: 'Enforces unsafe_code = "forbid" in Rust 2024 to inspect gzip/XML .prproj timelines completely offline, smart-relink moved or renamed footage using partial BLAKE3 fingerprints, audit unused media & caches, and perform byte-span XML repairs with verified backups.',
      ar: 'مبنية بلغة Rust 2024 مع فرض منع الشيفرة غير الآمنة (forbid unsafe_code) لتحليل ملفات .prproj محليًا دون فتح Premiere، وإعادة ربط اللقطات المنقولة أو المعاد تسميتها ببصمات BLAKE3 الجزئية، وتدقيق الوسائط غير المستخدمة، وإجراء إصلاحات XML جراحية غير إتلافية.',
    },
    highlights: {
      en: [
        "Offline .prproj gzip/XML parser normalizing Windows, macOS, Linux & relative paths while excluding synthetic assets",
        "Parallel Smart Relinker (rayon + walkdir) using partial BLAKE3 hashes and .projmedic.json sidecar fingerprints",
        "Full Sequence → TrackItem → Clip → Media reference-graph audit detecting duplicates, unused clips & Adobe cache bloat",
        "Non-destructive byte-span XML patching rejecting in-place overwrites with BLAKE3-verified backups plus EN/AR RTL egui GUI",
      ],
      ar: [
        "محلل محلي لملفات .prproj المضغوطة والنصية يوحّد مسارات Windows و macOS و Linux ويستثني الأصول التخليقية",
        "معيد ربط ذكي متوازٍ (rayon + walkdir) يعتمد على بصمات BLAKE3 الجزئية وملفات .projmedic.json الجانبية",
        "تتبع كامل لشجرة مراجع المونتاج لكشف الوسائط المكررة وغير المستخدمة وتضخم ذاكرة التخزين المؤقت",
        "ترقيع جراحي محدد بالبايت يرفض الكتابة فوق الأصل مع نسخ احتياطية موثقة بـ BLAKE3 وواجهة egui عربية/إنجليزية RTL",
      ],
    },
    architectureNote: {
      en: "Preserves untouched Adobe XML verbatim during repair, writes atomically, re-parses to validate integrity, and generates self-contained offline HTML5, Markdown, and JSON diagnostics.",
      ar: "يحافظ على أجزاء XML غير المعدّلة حرفيًا أثناء الإصلاح، ويكتب ذريًا ويعيد التحليل للتحقق من السلامة، مع تصدير تقارير HTML5 و Markdown و JSON مستقلة بالكامل.",
    },
    tags: [
      { en: "Rust 2024", ar: "Rust 2024", isTech: true },
      { en: "forbid(unsafe_code)", ar: "forbid(unsafe_code)", isTech: true },
      { en: "BLAKE3", ar: "BLAKE3", isTech: true },
      { en: "Premiere Pro", ar: "Premiere Pro", isTech: true },
      { en: "egui", ar: "egui", isTech: true },
      { en: "Arabic RTL", ar: "دعم العربية RTL", isTech: false },
    ],
    mcpTools: [],
    facts: {
      interface: { en: "egui GUI (EN/AR) · CLI", ar: "واجهة egui ثنائية اللغة · CLI" },
      distribution: { en: "Open Source · MIT / Apache-2.0", ar: "مفتوح المصدر · MIT / Apache-2.0" },
      safety: { en: 'unsafe_code = "forbid" · BLAKE3 Backups', ar: "منع unsafe_code · نسخ احتياطية BLAKE3" },
    },
  },
  {
    id: "xps-command-center",
    index: "06",
    name: "XPS Command Center",
    featured: false,
    category: "systems",
    publiclyIndexed: false,
    repoSlug: null,
    repoUrl: null,
    releasesUrl: null,
    license: null,
    primaryLanguage: "Windows",
    status: {
      en: "Private · In Development",
      ar: "خاص · قيد التطوير",
      tone: "neutral",
    },
    tagline: {
      en: "Lean native Windows workstation control utility for Dell XPS laptops",
      ar: "أداة تحكم خفيفة وأصيلة لأنظمة Windows لحواسيب Dell XPS المحمولة",
    },
    summary: {
      en: "Private Windows systems project designed to replace heavy OEM background suites with a fast, local-first control surface for thermal-profile switching, battery charge policies, and low-overhead hardware telemetry.",
      ar: "مشروع أنظمة Windows خاص يهدف لاستبدال حزم الشركات الثقيلة بواجهة تحكم محلية خفيفة وسريعة لتبديل أنماط التبريد والطاقة وسياسات شحن البطارية ومراقبة العتاد دون أي تتبع.",
    },
    highlights: {
      en: [
        "Focused on direct thermal-profile switching, power plan control, and battery health limits on Dell XPS hardware",
        "Zero OEM background telemetry bloat — engineered for minimal memory footprint and immediate startup",
        "Currently developed in a private repository (not yet published on GitHub)",
      ],
      ar: [
        "يركّز على التبديل السريع لأنماط الحرارة والطاقة وحدود الحفاظ على عمر البطارية في أجهزة Dell XPS",
        "خالٍ تمامًا من خدمات التتبع والخلفيات الثقيلة، ومصمم لأقل استهلاك للذاكرة وإقلاع فوري",
        "قيد التطوير حاليًا في مستودع خاص ولم يُنشر للعامة بعد على GitHub",
      ],
    },
    architectureNote: {
      en: "Not yet publicly indexed on github.com/byahmadammar. Listed here transparently as an active private systems project without fabricated release numbers, public repository links, or unverified specs.",
      ar: "غير منشور علنًا بعد على github.com/byahmadammar؛ معروض هنا بشفافية كمشروع أنظمة خاص قيد التطوير دون روابط مكسورة أو أرقام إصدارات غير منشورة.",
    },
    tags: [
      { en: "Windows Systems", ar: "أنظمة Windows", isTech: false },
      { en: "Dell XPS", ar: "Dell XPS", isTech: true },
      { en: "Thermal Profiles", ar: "أنماط الحرارة", isTech: false },
      { en: "Hardware Telemetry", ar: "مراقبة العتاد", isTech: false },
      { en: "Local-First", ar: "محلي أولًا", isTech: false },
    ],
    mcpTools: [],
    facts: {
      interface: { en: "Native Windows Utility", ar: "أداة Windows أصيلة" },
      distribution: { en: "Private Repository", ar: "مستودع خاص" },
      safety: { en: "Telemetry-Free Design", ar: "تصميم خالٍ من التتبع" },
    },
  },
];

export const OSS_GROUPS = [
  {
    id: "rustyfiles",
    repository: "gelenmedya/rustyfiles",
    repositoryUrl: "https://github.com/gelenmedya/rustyfiles",
    badge: { en: "3 Merged PRs · Shipped", ar: "3 طلبات دمج مقبولة · منشورة", tone: "signal" },
    summary: {
      en: "Upstream reliability and codec bugfixes merged into RustyFiles — the open-source Rust/GPUI File Explorer alternative — and shipped across three consecutive public releases.",
      ar: "إصلاحات موثوقية وترميز مقبولة في المشروع الأصلي RustyFiles (بديل مستكشف الملفات بلغة Rust و GPUI) ومُصدرة ضمن ثلاث نسخ عامة متتالية.",
    },
    entries: [
      {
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
      en: "Upstream Systems & Security PRs",
      ar: "مساهمات في أنظمة ومشاريع أمنية كبرى",
    },
    repositoryUrl: "https://github.com/byahmadammar",
    badge: { en: "Ecosystem & Active PRs", ar: "مساهمات نشطة بالمنظومة", tone: "neutral" },
    summary: {
      en: "Targeted security, VCS, and software composition analysis fixes contributed upstream, plus accepted listings in community Rust directories.",
      ar: "مساهمات هندسية مستهدفة في أنظمة التحكم بالإصدار والأمن السيبراني وتحليل الحزم، إلى جانب إدراج الأدوات في أدلة مجتمع Rust.",
    },
    entries: [
      {
        version: { en: "Merged", ar: "مدمج", isStatus: true },
        prLabel: "awesome-rust-apps #100",
        prUrl: "https://github.com/jaywcjlove/awesome-rust-apps/pull/100",
        releaseUrl: null,
        desc: {
          en: "Accepted AegisFiles, BuildReap, and ClipAegis into jaywcjlove/awesome-rust-apps.",
          ar: "قبول وإدراج AegisFiles و BuildReap و ClipAegis في دليل jaywcjlove/awesome-rust-apps.",
        },
      },
      {
        version: { en: "Open", ar: "مفتوح", isStatus: true },
        prLabel: "jj-vcs/jj #11020",
        prUrl: "https://github.com/jj-vcs/jj/pull/11020",
        releaseUrl: null,
        desc: {
          en: "Jujutsu VCS (Rust): pass git fetch refspecs via --stdin to avoid OS command-line length limits.",
          ar: "نظام Jujutsu VCS (بلغة Rust): تمرير معاملات git fetch refspecs عبر --stdin لتفادي حدود طول سطر الأوامر في النظام.",
        },
      },
      {
        version: { en: "Open", ar: "مفتوح", isStatus: true },
        prLabel: "osquery #9473",
        prUrl: "https://github.com/osquery/osquery/pull/9473",
        releaseUrl: null,
        desc: {
          en: "osquery: escape apt_sources list filenames consistently with URItoFileName and strip embedded URI credentials.",
          ar: "مشروع osquery: معالجة أسماء ملفات apt_sources بدقة وتجريد بيانات الاعتماد المضمنة في الروابط لمنع تسربها.",
        },
      },
      {
        version: { en: "Open", ar: "مفتوح", isStatus: true },
        prLabel: "osv-scalibr #2818",
        prUrl: "https://github.com/google/osv-scalibr/pull/2818",
        releaseUrl: null,
        desc: {
          en: "Google OSV-SCALIBR: fix TOML header trailing-comment parsing in Python lockfile extractors.",
          ar: "مكتبة Google OSV-SCALIBR: إصلاح تحليل التعليقات اللاحقة في ترويسات TOML ضمن مستخرجات ملفات قفل Python.",
        },
      },
    ],
  },
];

export const ENGINEERING_PILLARS = [
  {
    index: "01",
    title: {
      en: "Fail-Closed Systems Safety",
      ar: "أمان الأنظمة بمبدأ الفشل المغلق",
    },
    desc: {
      en: "Destructive tools earn trust through cryptography and OS invariants — SHA-256 dry-run plans, TOCTOU file-ID checks, junction-escape immunity, and atomic write-through commits instead of blind deletes.",
      ar: "الأدوات الحساسة تكسب الثقة عبر الرياضيات وضمانات نظام التشغيل: خطط مسبقة موثقة بـ SHA-256، وفحوصات TOCTOU، ومناعة ضد وصلات NTFS، وحفظ ذري يمنع تلف البيانات.",
    },
  },
  {
    index: "02",
    title: {
      en: "Native Windows & NTFS Craft",
      ar: "إتقان بنية أنظمة Windows و NTFS",
    },
    desc: {
      en: "Portable static-CRT Rust binaries speaking directly to Win32, DPAPI, WinVerifyTrust, Restart Manager, and Everything IPC — zero hidden runtimes, zero registry litter, and portable Scoop packaging.",
      ar: "ملفات Rust تنفيذية محمولة بـ Static-CRT تتخاطب مباشرة مع Win32 و DPAPI و WinVerifyTrust و Restart Manager دون بيئات تشغيل مخفية أو مخلفات في سجل النظام.",
    },
  },
  {
    index: "03",
    title: {
      en: "Local-First Privacy & Guarded AI",
      ar: "الخصوصية المحلية وتكامل الذكاء الآمن",
    },
    desc: {
      en: "Zero cloud dependencies and zero telemetry by default. When tools expose MCP servers to coding agents, every boundary is strictly read-only, hash-approved, or scrubbed of secrets before crossing stdio.",
      ar: "بلا سحابة وبلا تتبع افتراضيًا. وعند إتاحة خوادم MCP لوكلاء البرمجة، تخضع كل واجهة لقواعد قراءة فقط أو موافقة تشفيرية أو تنقيح إلزامي للأسرار قبل عبور stdio.",
    },
  },
  {
    index: "04",
    title: {
      en: "First-Class Arabic RTL & Accessibility",
      ar: "دعم أصيل للعربية RTL وإمكانية الوصول",
    },
    desc: {
      en: "Arabic is engineered from day one, never bolted on — normalized Arabic search, BiDi isolation for paths and symbols, logical layout geometry, keyboard-complete interfaces, and verified contrast.",
      ar: "اللغة العربية جزء أصيل من الهندسة منذ اليوم الأول: تطبيع ذكي للبحث العربي، وعزل BiDi للمسارات والرموز، وتخطيط منطقي كامل، وتنقل شامل بلوحة المفاتيح وتباين بصري محقق.",
    },
  },
];
