/**
 * Portfolio Data: Ahmed Ammar (@byahmadammar)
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
    version: "v1.3.3",
    ogImage: "assets/og-aegisfiles.png",
    category: "systems",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/aegisfiles",
    repoUrl: "https://github.com/byahmadammar/aegisfiles",
    releasesUrl: "https://github.com/byahmadammar/aegisfiles/releases/latest",
    releaseUrl: "https://github.com/byahmadammar/aegisfiles/releases/latest",
    license: "MIT",
    primaryLanguage: "Rust",
    stackLine: "Rust · GPUI / D3D11 · MIT · v1.3.3",
    installSnippet:
      "scoop bucket add byahmadammar https://github.com/byahmadammar/scoop-bucket; scoop install byahmadammar/aegisfiles",
    runSnippet: "aegisfiles --ce-doctor",
    status: {
      en: "v1.3.3",
      ar: "v1.3.3",
      tone: "signal",
    },
    shortDesc: {
      en: "Portable Win11 file manager with Aegis Native themes, Arabic RTL, and recovery",
      ar: "مدير ملفات محمول لنظام Windows 11 بسمات Aegis Native والعربية RTL",
    },
    tagline: {
      en: "Browse Windows 11 drives and archives in a portable file manager with Everything search and Arabic RTL.",
      ar: "تصفّح الأقراص والأرشيفات على Windows 11 بمدير ملفات محمول بسمات Aegis Native وبحث Everything والعربية RTL.",
    },
    problemSolved: {
      en: "A portable GPUI + Direct3D 11 file manager for Windows 11 built on gelenmedya/rustyfiles. Adds Aegis Native 9-surface WCAG AA+/AAA themes, Everything search, Arabic RTL, URI and BiDi guards, crash-recovery journals, SHA-256 checks, and a read-only MCP server.",
      ar: "مدير ملفات محمول لنظام Windows 11 بواجهة GPUI و Direct3D 11 مبني على gelenmedya/rustyfiles. يضيف سمات Aegis Native المفحوصة على 9 أسطح بتباين WCAG AA+/AAA، وبحث Everything، والعربية RTL، وحماية الروابط وعلامات BiDi، وسجلات استرداد، وفحص SHA-256، وخادم MCP للقراءة فقط.",
    },
    caseStudy: {
      evidence: {
        en: "v1.3.3 · 9-surface WCAG AA+/AAA · 0 Registry writes · URI & BiDi guards",
        ar: "v1.3.3 · تباين WCAG AA+/AAA على 9 أسطح · بدون كتابة في Registry · حماية URI و BiDi",
      },
      problem: {
        en: "File Explorer is slow at whole-drive search, spreads its settings across the Registry and %APPDATA%, and can leave a batch rename half done if a run gets interrupted.",
        ar: "مستكشف Windows بطيء في البحث على القرص كله، ويوزّع إعداداته بين Registry و %APPDATA%، ولو انقطعت إعادة تسمية مجموعة ملفات يتركها ناقصة.",
      },
      contribution: {
        en: "I started from Özer Güzel's MIT-licensed gelenmedya/rustyfiles and ported 11 upstream fixes. On top of that I added portable isolation, built-in Aegis Native Light and Graphite Dark themes audited across 9 WCAG AA+/AAA surfaces, a Canvas2D splash screen, URI and ShellExecuteExW guards, Everything search over WM_COPYDATA, Arabic search normalization, recovery journals, SHA-256 checks, --ce-doctor, and a read-only MCP server.",
        ar: "بدأت من كود Özer Güzel في gelenmedya/rustyfiles (رخصة MIT) ونقلت منه 11 إصلاحًا. بعدها أضفت العزل المحمول، وسمات Aegis Native الفاتحة والداكنة المفحوصة على 9 أسطح وفق WCAG AA+/AAA، وشاشة بداية Canvas2D، وحماية الروابط واستدعاءات ShellExecuteExW، وبحث Everything عبر WM_COPYDATA، وبحث عربي يتجاهل اختلاف الهمزات، وسجلات الاسترداد، وفحص SHA-256، وأمر --ce-doctor، وخادم MCP للقراءة فقط.",
      },
      decision: {
        en: "Compiled with a static CRT (+crt-static), so portable mode keeps config and .rnj v2 / .jrn journals inside data\\ with zero Registry writes. Theme loading blocks percent-encoded %2e%2e traversal, Ctrl+Z undo checks the open file handle before moving a copy to the Recycle Bin, and dialogs strip stray BiDi controls.",
        ar: "مبني بخيار Static-CRT، فالنسخة المحمولة تحفظ الإعدادات وسجلات .rnj v2 و .jrn داخل مجلد data بدون أي كتابة في Registry. كما يمنع تحميل السمات تجاوز المسارات المرمّزة (%2e%2e)، ويتأكد تراجع Ctrl+Z من هوية الملف المفتوح قبل النقل لسلة المحذوفات، وتزيل النوافذ علامات BiDi الخفية.",
      },
      upstreamCredit: {
        repo: "gelenmedya/rustyfiles",
        url: "https://github.com/gelenmedya/rustyfiles",
        en: "Built on Özer Güzel's MIT-licensed codebase (11 ported fixes; 3 of my fixes merged upstream):",
        ar: "مبني على كود Özer Güzel برخصة MIT (نقلت 11 إصلاحًا منه ودُمجت 3 من إصلاحاتي فيه) في المستودع:",
      },
    },
    summary: {
      en: "Built on gelenmedya/rustyfiles. One portable Windows 11 distribution with Aegis Native themes, 9-surface contrast checks, and recovery journals kept inside data\\ with zero Registry or %APPDATA% writes.",
      ar: "مبني على gelenmedya/rustyfiles. نسخة محمولة لنظام Windows 11 بسمات Aegis Native مفحوصة على 9 أسطح، تحفظ إعداداتها وسجلاتها داخل مجلد data بدون أي كتابة في Registry أو %APPDATA%.",
    },
    highlights: {
      en: [
        "Built-in Windows 11 Light and Aegis Graphite Dark themes backed by a 9-surface WCAG AA+/AAA audit across 16 themes and a Canvas2D splash screen",
        "Blocks %2e%2e theme URI traversal, dangerous ShellExecuteExW schemes, and dialog BiDi overrides while normalizing Arabic search (أ/إ/آ -> ا, ة -> ه, ى -> ي)",
        "Everything search over WM_COPYDATA IPC with built-in fallback, .rnj v2 and .jrn recovery journals, and handle-bound Ctrl+Z undo",
        "Streaming SHA-256 sidecar checks, zero-write --ce-doctor health reports, and a read-only stdio MCP server with 3 tools",
      ],
      ar: [
        "سمتان مدمجتان للوضع الفاتح والداكن مع تدقيق تباين WCAG AA+/AAA على 9 أسطح عبر 16 سمة وشاشة بداية بتقنية Canvas2D",
        "منع تجاوز المسارات المرمّزة في روابط السمات ومخططات الروابط الخطرة وعلامات BiDi الخفية، مع بحث عربي مرن يوحّد أ/إ/آ مع ا وة مع ه وى مع ي",
        "بحث فوري عبر Everything باستخدام WM_COPYDATA IPC مع بحث داخلي بديل، وسجلات استرداد .rnj v2 و .jrn، وتراجع Ctrl+Z مرتبط بهوية الملف المفتوح",
        "فحص ملفات SHA-256 أثناء القراءة، وتقرير --ce-doctor بدون أي كتابة على القرص، وخادم MCP للقراءة فقط فيه 3 أدوات",
      ],
    },
    architectureNote: {
      en: "v1.3.3 adds built-in Aegis Native themes, a 9-surface WCAG AA+/AAA contrast audit, Canvas2D splash assets (-78% size), and URI, ShellExecuteExW, and BiDi guards on top of 11 ported fixes from rustyfiles.",
      ar: "يضيف الإصدار v1.3.3 سمات Aegis Native المدمجة وتدقيق التباين على 9 أسطح وشاشة بداية Canvas2D أخف بنسبة 78% وحماية الروابط وعلامات BiDi فوق 11 إصلاحًا منقولًا من rustyfiles.",
    },
    tags: [
      { en: "Rust", ar: "Rust", isTech: true },
      { en: "GPUI / D3D11", ar: "GPUI / D3D11", isTech: true },
      { en: "WCAG AA+/AAA", ar: "WCAG AA+/AAA", isTech: true },
      { en: "Arabic RTL", ar: "دعم العربية RTL", isTech: false },
    ],
    mcpTools: ["search_everything", "ce_doctor", "verify_sha256"],
    facts: {
      platform: { en: "Windows 10/11 (x64)", ar: "نظام Windows 10/11 (x64)" },
      interface: { en: "GPUI Desktop, CLI, MCP", ar: "واجهة GPUI · سطر أوامر · MCP" },
      distribution: { en: "Portable ZIP, Scoop", ar: "ملف ZIP محمول · Scoop" },
      safety: { en: "9-Surface WCAG, URI/BiDi Guards", ar: "تباين WCAG على 9 أسطح · فحص URI/BiDi" },
    },
  },
  {
    id: "buildreap",
    index: "02",
    name: "BuildReap",
    featured: true,
    hasPage: true,
    version: "v1.2.0",
    ogImage: "assets/og-buildreap.png",
    category: "devtools",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/buildreap",
    repoUrl: "https://github.com/byahmadammar/buildreap",
    releasesUrl: "https://github.com/byahmadammar/buildreap/releases/latest",
    releaseUrl: "https://github.com/byahmadammar/buildreap/releases/latest",
    license: "MIT",
    primaryLanguage: "Rust",
    stackLine: "Rust · egui + ratatui · MIT · v1.2.0",
    installSnippet:
      "scoop bucket add byahmadammar https://github.com/byahmadammar/scoop-bucket; scoop install byahmadammar/buildreap",
    runSnippet: "buildreap scan --html report.html",
    status: {
      en: "v1.2.0",
      ar: "v1.2.0",
      tone: "signal",
    },
    shortDesc: {
      en: "NTFS build and local AI cache cleaner with Aegis Native UI (77 rules)",
      ar: "تنظيف مجلدات البناء وكاش نماذج AI على Windows عبر 77 قاعدة",
    },
    tagline: {
      en: "Reclaim disk space from stale build folders and local AI caches without touching active Git work.",
      ar: "استعد مساحة القرص من مجلدات البناء القديمة وكاش نماذج AI عبر 77 قاعدة بدون لمس مشاريع Git النشطة.",
    },
    problemSolved: {
      en: "One static-CRT Windows binary with an Aegis Native Light/Dark EN/AR egui GUI, Graphite ratatui TUI, zero-JS strict-CSP HTML reports, CLI, and stdio MCP server across 77 rules, Ollama manifest validation, and BiDi/ANSI sanitization.",
      ar: "ملف محمول واحد لنظام Windows يجمع واجهة Aegis Native الفاتحة والداكنة بالعربية والإنجليزية، وواجهة ratatui الطرفية، وتقارير HTML بدون JavaScript، و CLI، وخادم MCP عبر 77 قاعدة مع التحقق من أسماء نماذج Ollama وتنظيف علامات BiDi و ANSI.",
    },
    caseStudy: {
      evidence: {
        en: "v1.2.0 · 77 rules · Zero-JS CSP HTML · Ollama & BiDi guards",
        ar: "v1.2.0 · 77 قاعدة · تقارير HTML بدون JS · حماية Ollama و BiDi",
      },
      problem: {
        en: "Old target/, node_modules, .venv, and model caches fill an SSD fast. Simple cleaners can delete uncommitted Git work, count pnpm hardlinks twice, or trust malicious model names.",
        ar: "مجلدات target/ و node_modules و .venv وكاش النماذج تملأ قرص SSD بسرعة، وأدوات التنظيف البسيطة قد تحذف تعديلات Git غير المحفوظة أو تحسب روابط pnpm الصلبة مرتين.",
      },
      contribution: {
        en: "I wrote one static-CRT Rust binary combining an Aegis Native Light/Dark EN/AR egui desktop app, a Graphite ratatui TUI, zero-JS strict-CSP HTML audit reports, a CLI, and a stdio MCP server, with Ollama manifest validation and BiDi/ANSI/C1 sanitization.",
        ar: "كتبت ملفًا واحدًا بلغة Rust (Static-CRT) يجمع واجهة egui الفاتحة والداكنة بالعربية والإنجليزية، وواجهة ratatui الطرفية، وتقارير HTML بدون JavaScript، و CLI، وخادم MCP عبر stdio، مع فحص أسماء نماذج Ollama وتنظيف علامات BiDi و ANSI.",
      },
      decision: {
        en: "Sizes come from GetCompressedFileSizeW and file IDs, so a hardlinked file counts once. Dirty Git repos and files held open (Restart Manager) are skipped. Deleting requires a SHA-256 dry-run plan tied to canonical paths and file IDs, rechecked right before each delete.",
        ar: "يحسب الأحجام عبر GetCompressedFileSizeW وهوية الملف، فالملف المربوط برابط Hardlink يُحسب مرة واحدة. يتخطى مستودعات Git النشطة والملفات المفتوحة عبر Restart Manager، ويشترط قبل الحذف خطة معاينة موقّعة عبر SHA-256 مع إعادة فحص هوية الملفات لحظة التنفيذ.",
      },
    },
    summary: {
      en: "Measures physical NTFS bytes across 77 build and local AI cache rules, skips projects with uncommitted Git work or open handles, and deletes only from a SHA-256 signed dry-run plan.",
      ar: "يقيس المساحة الفعلية على NTFS عبر 77 قاعدة لمجلدات البناء وكاش نماذج AI، ويتخطى المشاريع النشطة، ولا يحذف أي ملف إلا من خطة معاينة موقّعة ببصمة SHA-256.",
    },
    highlights: {
      en: [
        "Aegis Native Light and Graphite Dark egui GUI (EN/AR RTL), Graphite ratatui TUI, and zero-JS strict-CSP HTML reports (buildreap scan --html)",
        "77 manifest-anchored rules for build outputs and local AI caches (Hugging Face, Ollama, LM Studio, PyTorch) with Ollama model-ref validation and BiDi/ANSI sanitization",
        "Physical on-disk byte math via GetCompressedFileSizeW and GetFileInformationByHandle so pnpm hardlinks are never double-counted",
        "Skips dirty Git repos, Restart Manager handles, and keep_list.json pins, with SHA-256 dry-run plans, TOCTOU file-ID checks, and NTFS junction guards",
      ],
      ar: [
        "واجهة egui بتصميم Aegis Native الفاتح والداكن بالعربية RTL والإنجليزية، وواجهة ratatui الطرفية، وتقارير HTML بدون JavaScript بالأمر buildreap scan --html",
        "77 قاعدة مرتبطة بملفات المشاريع لمخرجات البناء وكاش AI (Hugging Face و Ollama و LM Studio و PyTorch) مع التحقق من أسماء نماذج Ollama وتنظيف رموز BiDi و ANSI",
        "حساب المساحة الفعلية على القرص عبر GetCompressedFileSizeW و GetFileInformationByHandle حتى لا تُحسب روابط pnpm الصلبة مرتين",
        "يتخطى مستودعات Git غير المحفوظة والملفات المفتوحة وقائمة keep_list.json، مع خطط معاينة موقّعة عبر SHA-256 وفحص TOCTOU وحماية وصلات NTFS Junction",
      ],
    },
    architectureNote: {
      en: "v1.2.0 unifies the GUI, TUI, and redacted zero-JS HTML reports under Aegis Native, hardens Ollama rebuild hints and BiDi display text, and ships via GitHub Releases and Scoop.",
      ar: "يوحّد الإصدار v1.2.0 الواجهة الرسومية والطرفية وتقارير HTML بدون JavaScript تحت تصميم Aegis Native، ويحصّن أوامر Ollama ونصوص العرض، ويُنشر عبر GitHub Releases و Scoop.",
    },
    tags: [
      { en: "Rust", ar: "Rust", isTech: true },
      { en: "Win32 / NTFS", ar: "Win32 / NTFS", isTech: true },
      { en: "Aegis Native", ar: "Aegis Native", isTech: true },
      { en: "Zero-JS HTML", ar: "تقارير HTML بدون JS", isTech: false },
    ],
    mcpTools: ["scan_developer_bloat", "preview_cleanup_plan", "reclaim_approved_plan"],
    facts: {
      platform: { en: "Windows (x64)", ar: "نظام Windows (x64)" },
      interface: { en: "egui GUI, TUI, HTML, CLI, MCP", ar: "واجهة egui · TUI · HTML · CLI · MCP" },
      distribution: { en: "Portable .exe, Scoop", ar: "ملف محمول .exe · Scoop" },
      safety: { en: "SHA-256 Plans, TOCTOU, Ollama Fix", ar: "خطط SHA-256 · فحص TOCTOU · Ollama" },
    },
  },
  {
    id: "clipaegis",
    index: "03",
    name: "ClipAegis",
    featured: true,
    hasPage: true,
    version: "v1.2.0",
    ogImage: "assets/og-clipaegis.png",
    category: "security",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/clipaegis",
    repoUrl: "https://github.com/byahmadammar/clipaegis",
    releasesUrl: "https://github.com/byahmadammar/clipaegis/releases/latest",
    releaseUrl: "https://github.com/byahmadammar/clipaegis/releases/latest",
    license: "MIT",
    primaryLanguage: "Rust",
    stackLine: "Rust · DPAPI + AES-256-GCM · MIT · v1.2.0",
    installSnippet:
      "scoop bucket add byahmadammar https://github.com/byahmadammar/scoop-bucket; scoop install byahmadammar/clipaegis",
    runSnippet: "clipaegis mcp",
    status: { en: "v1.2.0", ar: "v1.2.0", tone: "signal" },
    shortDesc: {
      en: "DPAPI + AES-256-GCM Windows clipboard vault and 65-rule secret filter",
      ar: "خزنة حافظة مشفرة لنظام Windows بتشفير DPAPI و AES-256-GCM",
    },
    tagline: {
      en: "Keep copied API keys off disk while encrypting your Windows clipboard history in an Aegis Native vault.",
      ar: "امنع حفظ مفاتيح API المنسوخة على القرص وشفّر سجل الحافظة محليًا على Windows بواجهة Aegis Native.",
    },
    problemSolved: {
      en: "Encrypted Windows 11 clipboard vault in an Aegis Native Light, Dark, and Arabic RTL UI. 65 secret rules run in memory so copied keys never reach disk, paired with BiDi/C1 sanitization, offline WinRT OCR, a sub-10 ms panic wipe, and a redacting MCP server.",
      ar: "خزنة حافظة مشفّرة لنظام Windows 11 بواجهة Aegis Native الفاتحة والداكنة والعربية RTL. تعمل 65 قاعدة للأسرار في الذاكرة فلا يصل أي مفتاح منسوخ إلى القرص، مع تنظيف رموز BiDi و C1 و OCR محلي بدون إنترنت ومسح طارئ وخادم MCP يحجب الأسرار.",
    },
    caseStudy: {
      evidence: {
        en: "v1.2.0 · Aegis Native Light/Dark/RTL · 65 DFA rules · BiDi & Zeroize",
        ar: "v1.2.0 · واجهة Aegis Native وعربي RTL · 65 قاعدة DFA · تصفير الذاكرة",
      },
      problem: {
        en: "Most clipboard managers store copied API keys, tokens, and passwords in plaintext SQLite files or sync them to the cloud, and expose raw clipboard text to paste tools and coding agents.",
        ar: "أغلب برامج الحافظة تحفظ مفاتيح API والتوكنات وكلمات المرور كنص عادي في SQLite أو ترفعها للسحابة، وتمرّر النصوص الخام لبرامج اللصق ووكلاء البرمجة.",
      },
      contribution: {
        en: "I wrote one portable Rust binary combining an Aegis Native Light/Dark EN/AR egui vault, an Alt+V quick-paste HUD, a password-manager Exclusion UI, BiDi/C1 sanitization, offline WinRT OCR, and a 5-tool stdio MCP server routed through a mandatory redaction gate.",
        ar: "كتبت ملفًا محمولًا واحدًا بلغة Rust يضم خزنة egui بتصميم Aegis Native الفاتح والداكن والعربي RTL، وقائمة لصق سريع عبر Alt+V، وإدارة استثناءات برامج كلمات المرور، وتنظيف رموز BiDi و C1، و WinRT OCR بدون إنترنت، وخادم MCP من 5 أدوات يحجب الأسرار إلزاميًا.",
      },
      decision: {
        en: "Each clip is checked in RAM against 65 DFA rules plus Luhn and BIP-39 before anything touches disk. The vault uses DPAPI and AES-256-GCM with header AAD, atomic MoveFileExW writes, and full UI buffer zeroization on panic wipe and Drop.",
        ar: "كل عنصر تنسخه يُفحص في الذاكرة على 65 قاعدة DFA مع Luhn و BIP-39 قبل لمس القرص. تستخدم الخزنة تشفير DPAPI و AES-256-GCM مع حفظ ذري عبر MoveFileExW وتصفير كامل لذاكرة الواجهة عند المسح الطارئ والإغلاق.",
      },
    },
    summary: {
      en: "Checks every copy in memory so secrets never touch disk. Normal text and screenshots go into a local DPAPI + AES-256-GCM vault you can search in English or normalized Arabic and share safely with coding agents over redacted MCP.",
      ar: "يفحص كل ما تنسخه في الذاكرة أولًا فلا يصل أي سر للقرص، وتُشفَّر باقي النصوص والصور داخل خزنة محلية بتشفير DPAPI و AES-256-GCM تبحث فيها بالعربية والإنجليزية ويقرؤها وكيل البرمجة عبر MCP بعد حجب الأسرار.",
    },
    highlights: {
      en: [
        "Aegis Native Fluent Light, Graphite Dark, and Arabic RTL egui vault and Alt+V HUD stored in portable data\\config.json with zero %APPDATA% writes",
        "65 DFA rules plus Luhn, BIP-39, and URL-auth checks run in RAM; blocked secrets never hit disk and auto-clear from the OS clipboard after 30s",
        "DPAPI (CryptProtectData) + AES-256-GCM vault, offline Windows.Media.Ocr (EN/AR), Ctrl+Shift+R Smart Paste sanitizer, and a sub-10 ms panic wipe",
        "Fail-closed 5-tool stdio MCP server, BiDi/C1 and pre-truncation redaction guards, and Windows 11 password-manager exclusion rules",
      ],
      ar: [
        "واجهة egui بتصميم Aegis Native الفاتح والداكن والعربي RTL مع قائمة Alt+V وحفظ الإعدادات محليًا داخل data\\config.json بدون لمس %APPDATA%",
        "65 قاعدة DFA مع فحص Luhn و BIP-39 وروابط الدخول تعمل في الذاكرة، فلا يصل السر المحجوب للقرص ويُمسح من الحافظة بعد 30 ثانية",
        "خزنة بتشفير DPAPI و AES-256-GCM، و OCR محلي للعربية والإنجليزية عبر Windows.Media.Ocr، ومنظّف لصق عبر Ctrl+Shift+R، ومسح طارئ في أقل من 10 ms",
        "خادم MCP عبر stdio من 5 أدوات ببوابة حجب إلزامية، مع تنظيف رموز BiDi و C1 واحترام استثناءات برامج كلمات المرور في Windows 11",
      ],
    },
    architectureNote: {
      en: "v1.2.0 ships Aegis Native Light/Dark/RTL themes, an Exclusion Manager UI, BiDi/C1 and pre-truncation redaction guards, and full UI buffer zeroization inside one static-CRT .exe.",
      ar: "يقدم الإصدار v1.2.0 واجهة Aegis Native الفاتحة والداكنة والعربية RTL، وإدارة الاستثناءات، وتحصين BiDi و C1، وتصفير ذاكرة الواجهة في ملف .exe محمول واحد.",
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
      platform: { en: "Windows 11 (x64)", ar: "نظام Windows 11 (x64)" },
      interface: { en: "egui GUI/HUD, CLI, MCP", ar: "واجهة egui · قائمة Alt+V · CLI · MCP" },
      distribution: { en: "Portable .exe, Scoop", ar: "ملف محمول .exe · Scoop" },
      safety: { en: "DPAPI + AES-256-GCM, 65 Rules", ar: "تشفير DPAPI + AES-256-GCM · 65 قاعدة" },
    },
  },
  {
    id: "agentscrub",
    index: "04",
    name: "AgentScrub",
    featured: true,
    hasPage: true,
    version: "v0.2.0",
    ogImage: "assets/og-agentscrub.png",
    category: "devtools",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/agentscrub",
    repoUrl: "https://github.com/byahmadammar/agentscrub",
    releasesUrl: "https://github.com/byahmadammar/agentscrub/releases/latest",
    releaseUrl: "https://github.com/byahmadammar/agentscrub/releases/latest",
    license: "MIT",
    primaryLanguage: "Rust",
    stackLine: "Rust · CLI + MCP stdio · MIT · v0.2.0",
    installSnippet:
      "scoop bucket add byahmadammar https://github.com/byahmadammar/scoop-bucket; scoop install byahmadammar/agentscrub",
    runSnippet: "cargo test 2>&1 | agentscrub --stats --summary-footer",
    status: {
      en: "v0.2.0",
      ar: "v0.2.0",
      tone: "signal",
    },
    shortDesc: {
      en: "Terminal log compressor and secret redactor for coding agents",
      ar: "ضغط سجلات الطرفية وإخفاء الأسرار لوكلاء البرمجة مع تحصين BiDi",
    },
    tagline: {
      en: "Strip ANSI and BiDi noise and redact leaked secrets from build logs before a coding agent reads them.",
      ar: "احذف ضوضاء ANSI و BiDi وأخفِ الأسرار المتسربة من سجلات البناء قبل أن يقرأها وكيل البرمجة.",
    },
    problemSolved: {
      en: "Cross-platform Rust CLI and optional stdio MCP server that cleans terminal output before a coding agent reads it. Drops ANSI, 8-bit C1, OSC 52, and BiDi noise, pins compiler errors, and redacts secrets including PEM/PGP blocks. The README example goes from 248 lines to 15.",
      ar: "أداة CLI متعددة الأنظمة بلغة Rust مع خادم MCP اختياري عبر stdio، تنظّف مخرجات الطرفية قبل أن يقرأها وكيل البرمجة. تحذف رموز ANSI و C1 و OSC 52 وعلامات BiDi، وتثبّت أخطاء البناء، وتخفي الأسرار ومفاتيح PEM و PGP. في مثال README ينزل السجل من 248 سطرًا إلى 15.",
    },
    caseStudy: {
      evidence: {
        en: "v0.2.0 · 248 -> 15 lines (-97.1% tokens) · C1/OSC52/BiDi guards",
        ar: "v0.2.0 · 248 ← 15 سطرًا (-97.1% توكنات) · حماية C1 و OSC52 و BiDi",
      },
      problem: {
        en: "Coding agents run cargo, npm, pytest, and docker constantly. Raw output burns context on progress bars and can leak API keys, database URLs, JSON-escaped PEM keys, or hidden OSC 52 and BiDi payloads.",
        ar: "وكيل البرمجة يشغّل cargo و npm و pytest و docker طوال الوقت. شرائط التقدم تستهلك نافذة السياق، وقد تتسرّب مفاتيح API أو روابط قواعد البيانات أو مفاتيح PEM أو تسلسلات OSC 52 و BiDi المخفية.",
      },
      contribution: {
        en: "I wrote a cross-platform Rust CLI with zero runtime dependencies, aligned Aegis Native --stats and audit tables, UTF-8-safe 8-bit C1, OSC 52, and BiDi stripping, multi-line and JSON-escaped PEM/PGP redaction, and a sandboxed stdio MCP server.",
        ar: "كتبت أداة CLI بلغة Rust تعمل على كل الأنظمة بدون اعتماديات وقت التشغيل، مع جداول --stats و audit مرتبة، وإزالة تسلسلات C1 و OSC 52 وعلامات BiDi، وإخفاء مفاتيح PEM و PGP المقطوعة والمرمّزة في JSON، وخادم MCP محصّن عبر stdio.",
      },
      decision: {
        en: "The crate uses #![forbid(unsafe_code)]. Compiler errors and stack traces are pinned before dedup, stats print to stderr only, and the MCP server blocks symlink and Windows device-path escapes while keeping command execution off unless you pass --allow-exec.",
        ar: "الكود كله تحت #![forbid(unsafe_code)]. أخطاء البناء و Stack Trace تُثبَّت قبل حذف التكرار، والإحصاءات تُطبع على stderr فقط، وخادم MCP يمنع تجاوزات الروابط الرمزية ومسارات أجهزة Windows ولا ينفّذ أوامر إلا مع --allow-exec.",
      },
    },
    summary: {
      en: "Sits in a shell pipe or local MCP loop between your build tools and a coding agent, stripping ANSI, C1, OSC 52, and BiDi clutter and redacting secrets down to the lines that explain what failed.",
      ar: "يعمل داخل أنبوب الأوامر (pipe) أو عبر MCP المحلي بين أدوات البناء ووكيل البرمجة، فيحذف ضوضاء ANSI و C1 و OSC 52 و BiDi ويخفي الأسرار ليبقي الأسطر التي تشرح سبب الفشل.",
    },
    highlights: {
      en: [
        "Aligned Aegis Native --stats report on stderr and agentscrub audit table, auto-disabling ANSI color when piped or under NO_COLOR",
        "Strips ANSI CSI/OSC, 8-bit C1 controls, OSC 52 clipboard payloads, colored \\r redraws, spinners, and BiDi overrides while pinning compiler errors",
        "Redacts 25+ secret rules plus Shannon entropy, zero-width smuggled tokens, and complete, truncated, or JSON-escaped PEM and PGP private keys",
        "#![forbid(unsafe_code)], zero runtime dependencies, Scoop and GitHub Release binaries, and a sandboxed stdio MCP server with opt-in --allow-exec",
      ],
      ar: [
        "جدول إحصاءات --stats مرتب على stderr وجدول تدقيق agentscrub audit بتصميم Aegis Native مع تعطيل تلقائي للألوان عند التمرير عبر pipe أو مع NO_COLOR",
        "يزيل رموز ANSI وتسلسلات C1 وحمولات OSC 52 وتحديثات \\r الملوّنة ومؤشرات التحميل وعلامات BiDi مع تثبيت أخطاء البناء و Stack Trace",
        "يخفي الأسرار عبر أكثر من 25 قاعدة وفحص Shannon Entropy، بما فيها المفاتيح المموهة بمحارف خفية ومفاتيح PEM و PGP الكاملة أو المقطوعة أو المرمّزة في JSON",
        "الكود تحت #![forbid(unsafe_code)] بدون اعتماديات وقت التشغيل، مع إصدارات جاهزة على GitHub و Scoop وخادم MCP محصّن مع خيار --allow-exec",
      ],
    },
    architectureNote: {
      en: "v0.2.0 ships prebuilt Windows, Linux, and macOS releases plus a Windows Scoop package, working locally with Claude Code, Codex, Cursor, Aider, Antigravity, and Copilot CLI.",
      ar: "يوفر الإصدار v0.2.0 نسخًا جاهزة لأنظمة Windows و Linux و macOS وحزمة Scoop، ويعمل محليًا مع Claude Code و Codex و Cursor و Aider و Antigravity و Copilot CLI.",
    },
    tags: [
      { en: "Rust", ar: "Rust", isTech: true },
      { en: "forbid(unsafe_code)", ar: "forbid(unsafe_code)", isTech: true },
      { en: "C1 / OSC52 / BiDi", ar: "C1 / OSC52 / BiDi", isTech: true },
      { en: "MCP stdio", ar: "MCP stdio", isTech: true },
    ],
    mcpTools: ["scrub_log", "scrub_file", "analyze_secrets", "run_and_scrub"],
    facts: {
      platform: { en: "Windows, macOS, Linux", ar: "أنظمة Windows و macOS و Linux" },
      interface: { en: "Cross-Platform CLI, MCP stdio", ar: "سطر أوامر متعدد المنصات · MCP stdio" },
      distribution: { en: "GitHub Releases, Scoop, Cargo", ar: "إصدارات GitHub · Scoop · Cargo" },
      safety: { en: "forbid(unsafe_code), C1/BiDi", ar: "منع unsafe_code · تحصين C1/BiDi" },
    },
  },
  {
    id: "projmedic",
    index: "05",
    name: "ProjMedic",
    featured: false,
    hasPage: true,
    version: "v1.1.0",
    ogImage: "assets/og-projmedic.png",
    category: "devtools",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/projmedic",
    repoUrl: "https://github.com/byahmadammar/projmedic",
    releasesUrl: "https://github.com/byahmadammar/projmedic/releases/latest",
    releaseUrl: "https://github.com/byahmadammar/projmedic/releases/latest",
    license: "MIT OR Apache-2.0",
    primaryLanguage: "Rust",
    stackLine: "Rust 2024 · egui RTL · MIT / Apache-2.0 · v1.1.0",
    installSnippet:
      "scoop bucket add byahmadammar https://github.com/byahmadammar/scoop-bucket; scoop install byahmadammar/projmedic",
    runSnippet: "projmedic inspect MyEdit.prproj --search-dir /media/raid --lang ar",
    status: { en: "v1.1.0", ar: "v1.1.0", tone: "signal" },
    shortDesc: {
      en: "Offline Premiere Pro (.prproj) inspector, BLAKE3 relinker, and EN/AR GUI",
      ar: "فحص وإعادة ربط ملفات Premiere Pro محليًا بواجهة عربية وإنجليزية",
    },
    tagline: {
      en: "Inspect Premiere Pro .prproj files offline, relink moved footage by BLAKE3 hash, and patch XML safely.",
      ar: "افحص ملفات Premiere Pro (.prproj) بدون فتح البرنامج، وأعد ربط اللقطات ببصمة BLAKE3 مع نسخة احتياطية.",
    },
    problemSolved: {
      en: "Inspects Adobe Premiere Pro .prproj XML offline with #![forbid(unsafe_code)], relinks moved or renamed footage via partial BLAKE3 hashes, analyzes Adobe media caches, and writes non-destructive byte-span XML repairs with an Aegis Native EN/AR egui GUI and zero-JS HTML reports.",
      ar: "يفحص ملفات Adobe Premiere Pro (.prproj) محليًا تحت #![forbid(unsafe_code)]، ويعيد ربط اللقطات المنقولة ببصمات BLAKE3 الجزئية، ويحلل حجم Media Cache، ويكتب نسخة مصلحة بتعديل نطاقات XML بالبايت مع واجهة egui بالعربية والإنجليزية وتقارير HTML بدون JavaScript.",
    },
    caseStudy: {
      evidence: {
        en: "v1.1.0 · Aegis Native EN/AR GUI · forbid(unsafe_code) · BLAKE3 backups",
        ar: "v1.1.0 · واجهة Aegis Native وعربي RTL · بدون unsafe_code · نسخ BLAKE3",
      },
      problem: {
        en: "Moving footage across drives breaks Premiere Pro timelines, bloated media caches eat disk space, and opening heavy .prproj files inside Premiere just to audit missing or duplicate clips is slow.",
        ar: "نقل ملفات الفيديو بين الأقراص يكسر روابط مشاريع Premiere Pro، ومجلدات الكاش تستهلك مساحة كبيرة، وفتح مشروع ضخم داخل البرنامج لمجرد حصر الملفات المفقودة أو المكررة يأخذ وقتًا طويلًا.",
      },
      contribution: {
        en: "I built a Rust 2024 CLI and Aegis Native Light/Dark/Arabic RTL egui desktop app (projmedic-gui) with parallel partial-BLAKE3 media indexing, media cache discovery, surgical byte-span XML repair, BiDi/ANSI sanitization, and zero-JS strict-CSP HTML5 reports.",
        ar: "بنيت أداة CLI بلغة Rust 2024 وتطبيق سطح مكتب بواجهة egui بتصميم Aegis Native الفاتح والداكن والعربي RTL، مع فهرسة متوازية ببصمات BLAKE3 الجزئية، وتحليل مجلدات الكاش، وتعديل مسارات XML بالبايت، وتقارير HTML5 بدون JavaScript.",
      },
      decision: {
        en: "Uses #![forbid(unsafe_code)] and refuses in-place overwrites. Every repair verifies a full-BLAKE3 timestamped backup first, patches only targeted path byte spans so untouched Adobe XML stays verbatim, enforces 512 MiB and depth-2048 XML limits, and re-parses the output.",
        ar: "الكود مبني تحت #![forbid(unsafe_code)] ويرفض الكتابة فوق الملف الأصلي. ينشئ الإصلاح أولًا نسخة احتياطية مفحوصة ببصمة BLAKE3 كاملة، ثم يعدّل نطاقات المسارات فقط بالبايت لتبقى بقية بيانات Adobe كما هي حرفيًا، ويعيد قراءة الملف للتحقق.",
      },
    },
    summary: {
      en: "Opens gzipped and plain Premiere Pro .prproj timelines without Premiere, matches moved or renamed footage by partial BLAKE3 hash, audits media cache sizes, and writes verified byte-span XML repairs from an EN/AR RTL desktop GUI or CLI.",
      ar: "يفتح مشاريع Premiere Pro (.prproj) بدون تشغيل البرنامج، ويطابق اللقطات المنقولة أو المعاد تسميتها ببصمة BLAKE3 جزئية، ويقيس حجم ذاكرة الكاش، وينشئ نسخة مصلحة مفحوصة من واجهة سطح مكتب بالعربية والإنجليزية أو من سطر الأوامر.",
    },
    highlights: {
      en: [
        "Aegis Native Fluent Light, Graphite Dark, and Arabic RTL egui desktop GUI (projmedic-gui) plus zero-JS strict-CSP HTML5, Markdown, and JSON reports",
        "Parses gzip and plain .prproj XML offline with #![forbid(unsafe_code)], 512 MiB and depth-2048 guards, duplicate/unused media graphs, and cache breakdowns",
        "Parallel relinker (walkdir + rayon) scoring partial BLAKE3 hashes, file sizes, camera-card parent folders, and .projmedic.json fingerprints",
        "Non-destructive byte-span XML patching with BLAKE3-verified backups, post-write re-parse verification, and BiDi/ANSI/C1 sanitization",
      ],
      ar: [
        "واجهة egui لسطح المكتب بتصميم Aegis Native الفاتح والداكن والعربي RTL الكامل مع تقارير HTML5 بدون JavaScript و Markdown و JSON",
        "يقرأ ملفات .prproj المضغوطة والنصية محليًا تحت #![forbid(unsafe_code)] مع سقف لفك الضغط وكشف الوسائط المكررة وغير المستخدمة وحجم الكاش",
        "إعادة ربط متوازية (walkdir + rayon) تطابق اللقطات ببصمة BLAKE3 الجزئية وحجم الملف ومجلد الكاميرا الأب وملفات البصمة .projmedic.json",
        "تعديل غير متلف لنطاقات XML بالبايت مع نسخ احتياطية مفحوصة ببصمة BLAKE3 وإعادة قراءة تلقائية وتنظيف رموز BiDi و ANSI",
      ],
    },
    architectureNote: {
      en: "v1.1.0 ships Windows (projmedic.exe + projmedic-gui.exe) and Linux CLI releases plus a Windows Scoop package, dual-licensed under MIT or Apache-2.0.",
      ar: "يوفر الإصدار v1.1.0 نسخًا جاهزة لنظامي Windows و Linux وحزمة Scoop، بترخيص مزدوج MIT أو Apache-2.0.",
    },
    tags: [
      { en: "Rust 2024", ar: "Rust 2024", isTech: true },
      { en: "BLAKE3", ar: "BLAKE3", isTech: true },
      { en: "Aegis Native RTL", ar: "Aegis Native RTL", isTech: true },
      { en: "Zero-JS HTML", ar: "HTML بدون JS", isTech: false },
    ],
    mcpTools: [],
    facts: {
      platform: { en: "Windows & Linux (x64), macOS", ar: "أنظمة Windows و Linux و macOS" },
      interface: { en: "egui GUI (EN/AR), CLI, HTML", ar: "واجهة egui ثنائية اللغة · CLI · HTML" },
      distribution: { en: "Portable ZIP, Scoop, Cargo", ar: "ملف ZIP محمول · Scoop · Cargo" },
      safety: { en: "forbid(unsafe_code), BLAKE3", ar: "منع unsafe_code · نسخ BLAKE3" },
    },
  },
  {
    id: "persistwatch",
    index: "06",
    name: "PersistWatch",
    featured: false,
    hasPage: true,
    version: "v1.1.0",
    ogImage: "assets/og-persistwatch.png",
    category: "security",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/persistwatch",
    repoUrl: "https://github.com/byahmadammar/persistwatch",
    releasesUrl: "https://github.com/byahmadammar/persistwatch/releases/latest",
    releaseUrl: "https://github.com/byahmadammar/persistwatch/releases/latest",
    license: "MIT",
    primaryLanguage: "Rust",
    stackLine: "Rust · ratatui TUI + HTML · MIT · v1.1.0",
    installSnippet:
      "scoop bucket add byahmadammar https://github.com/byahmadammar/scoop-bucket; scoop install byahmadammar/persistwatch",
    runSnippet: "persistwatch tui --demo --baseline-demo",
    status: { en: "v1.1.0", ar: "v1.1.0", tone: "signal" },
    shortDesc: {
      en: "Read-only Windows startup auditor with ratatui TUI and zero-JS HTML reports",
      ar: "فاحص للقراءة فقط للتشغيل التلقائي في Windows بواجهة TUI وتقارير HTML",
    },
    tagline: {
      en: "Audit seven Windows autostart locations read-only with Authenticode checks, baseline diffs, and a TUI.",
      ar: "افحص 7 أماكن للتشغيل التلقائي في Windows بوضع القراءة فقط مع فحص التوقيعات الرقمية ومقارنة التغييرات.",
    },
    problemSolved: {
      en: "Audits 7 Windows persistence surfaces strictly read-only (KEY_READ and GENERIC_READ) with offline-cache WinVerifyTrust Authenticode checks, MITRE ATT&CK risk hints, baseline drift diffs, an Aegis Native ratatui TUI, and zero-JS strict-CSP HTML reports.",
      ar: "يفحص 7 مسارات للتشغيل التلقائي في Windows بوضع القراءة فقط الصارم (KEY_READ و GENERIC_READ) مع التحقق المحلي من التوقيعات عبر WinVerifyTrust ومؤشرات MITRE ATT&CK ومقارنة التغييرات، بواجهة ratatui وتقارير HTML بدون JavaScript.",
    },
    caseStudy: {
      evidence: {
        en: "v1.1.0 · 7 read-only collectors · Zero-JS CSP HTML · BiDi/ANSI sanitized",
        ar: "v1.1.0 · 7 وحدات قراءة فقط · تقارير HTML بدون JS · تنظيف BiDi و ANSI",
      },
      problem: {
        en: "Unwanted or suspicious startup hooks hide across Run keys, Startup .lnk shortcuts, Scheduled Tasks XML, Services, Winlogon, IFEO, and browser extensions, while untrusted registry strings can smuggle BiDi or ANSI escape codes.",
        ar: "تتوزع نقاط التشغيل التلقائي بين مفاتيح Run واختصارات Startup والمهام المجدولة والخدمات و Winlogon و IFEO وإضافات المتصفحات، وقد تحمل نصوص Registry علامات BiDi أو رموز ANSI خفية.",
      },
      contribution: {
        en: "I built a read-only Rust auditor with 7 collectors, embedded and Catalog WinVerifyTrust verification, baseline diffing, an Aegis Native ratatui TUI with a Forensic Inspector modal, BiDi/ANSI/C1 sanitization, and zero-JS HTML reports with pure-CSS filters.",
        ar: "بنيت فاحصًا للقراءة فقط بلغة Rust يضم 7 وحدات جمع، وفحص التوقيعات المدمجة وتوقيعات الكتالوج عبر WinVerifyTrust، ومقارنة لقطات الأساس، وواجهة ratatui مع نافذة الفحص التفصيلي، وتقارير HTML بدون JavaScript بفلاتر CSS.",
      },
      decision: {
        en: "RegistryReader exposes zero write methods (KEY_READ only), .lnk/.url and Task XML files are parsed in pure Rust without COM or schtasks execution, WinVerifyTrust uses WTD_CACHE_ONLY_URL_RETRIEVAL for zero network traffic, and display strings are sanitized without altering raw JSON records.",
        ar: "لا تحتوي طبقة قراءة Registry على أي دالة كتابة (KEY_READ فقط)، وتُقرأ ملفات .lnk و .url ومهام XML بلغة Rust بدون تشغيل COM أو schtasks، ويعمل WinVerifyTrust من الكاش المحلي بدون أي اتصال شبكي.",
      },
    },
    summary: {
      en: "Read-only CLI, Aegis Native ratatui TUI, and zero-JS HTML reporter that inspects what starts with Windows across 7 persistence vectors, checks Authenticode signatures offline, scores risk with MITRE ATT&CK hints, and diffs against saved baselines.",
      ar: "أداة CLI وواجهة ratatui وتقارير HTML بدون JavaScript تعمل بوضع القراءة فقط لعرض ما يشتغل مع Windows عبر 7 مسارات، مع فحص التوقيعات محليًا وتقييم المخاطر وفق MITRE ATT&CK ومقارنة التغييرات عن لقطة الأساس.",
    },
    highlights: {
      en: [
        "Aegis Native ratatui TUI with Forensic Inspector modal, compact 60x18 layout, NO_COLOR support, and zero-JS strict-CSP HTML reports with pure-CSS theme and risk filters",
        "7 read-only collectors (KEY_READ / GENERIC_READ): Run/RunOnce, pure-Rust .lnk/.url parser, Tasks XML, Services, Winlogon, IFEO, and Chromium/Firefox extensions",
        "Offline-cache WinVerifyTrust (embedded + Catalog) checks, streaming SHA-256 hashing, MITRE ATT&CK risk scoring, and field-level baseline diffs",
        "Centralized BiDi, ANSI/OSC 52, and C0/C1 display sanitizer, non-ASCII path redaction (--redact), and --offline-root disk-image auditing",
      ],
      ar: [
        "واجهة ratatui بتصميم Aegis Native مع نافذة الفحص التفصيلي وتخطيط متكيف ودعم NO_COLOR، وتقارير HTML بدون JavaScript بفلاتر CSS للوضع الفاتح والداكن والخطورة",
        "7 وحدات فحص للقراءة فقط (KEY_READ و GENERIC_READ) تشمل Run/RunOnce ومحلل .lnk/.url بلغة Rust والمهام XML والخدمات و Winlogon و IFEO وإضافات المتصفحات",
        "فحص التوقيعات المدمجة وتوقيعات الكتالوج عبر WinVerifyTrust من الكاش المحلي مع بصمة SHA-256 وتقييم MITRE ATT&CK ومقارنة لقطات الأساس",
        "تنظيف مركزي لرموز BiDi و ANSI و OSC 52 مع خيار --redact لإخفاء أسماء المستخدمين وفحص صور الأقراص عبر --offline-root بدون تشغيل أي ملف",
      ],
    },
    architectureNote: {
      en: "v1.1.0 ships on Scoop and GitHub Releases (Windows and Linux) with --offline-root image auditing and --demo / --baseline-demo modes.",
      ar: "يتوفر الإصدار v1.1.0 عبر Scoop و GitHub Releases لنظامي Windows و Linux مع دعم فحص صور الأقراص عبر --offline-root ووضع التجربة --demo.",
    },
    tags: [
      { en: "Rust", ar: "Rust", isTech: true },
      { en: "WinVerifyTrust", ar: "WinVerifyTrust", isTech: true },
      { en: "MITRE ATT&CK", ar: "MITRE ATT&CK", isTech: true },
      { en: "Zero-JS HTML", ar: "HTML بدون JS", isTech: false },
    ],
    mcpTools: [],
    facts: {
      platform: { en: "Windows 10/11 (Offline Any OS)", ar: "نظام Windows 10/11 (وفحص صور الأقراص)" },
      interface: { en: "ratatui TUI, CLI, HTML/JSON", ar: "واجهة ratatui TUI · CLI · HTML/JSON" },
      distribution: { en: "Portable ZIP, Scoop, Cargo", ar: "ملف ZIP محمول · Scoop · Cargo" },
      safety: { en: "KEY_READ Only, Zero-JS CSP", ar: "قراءة KEY_READ فقط · CSP بدون JS" },
    },
  },
  {
    id: "netledger",
    index: "07",
    name: "NetLedger",
    featured: false,
    hasPage: true,
    version: "v0.2.0",
    ogImage: "assets/og-netledger.png",
    category: "security",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/netledger",
    repoUrl: "https://github.com/byahmadammar/netledger",
    releasesUrl: "https://github.com/byahmadammar/netledger/releases/latest",
    releaseUrl: "https://github.com/byahmadammar/netledger/releases/latest",
    license: "MIT",
    primaryLanguage: "Rust",
    stackLine: "Rust · IP Helper + SQLite · MIT · v0.2.0",
    installSnippet:
      "scoop bucket add byahmadammar https://github.com/byahmadammar/scoop-bucket; scoop install byahmadammar/netledger",
    runSnippet: "netledger --no-dns watch --json",
    status: { en: "v0.2.0", ar: "v0.2.0", tone: "signal" },
    shortDesc: {
      en: "Driverless, read-only Windows outbound connection logger with SQLite and TUI",
      ar: "مسجّل للقراءة فقط للاتصالات الصادرة في Windows بدون Kernel Driver",
    },
    tagline: {
      en: "Log outbound Windows TCP connections per process without kernel drivers, backed by SQLite baselines.",
      ar: "سجّل اتصالات TCP الصادرة لكل برنامج على Windows للقراءة فقط بدون Kernel Driver مع سجل أساس في SQLite.",
    },
    problemSolved: {
      en: "Logs outbound Windows TCPv4/TCPv6 sockets via read-only IP Helper APIs without kernel drivers or firewall edits, hashing owning binaries, checking Authenticode signatures offline, learning per-process SQLite WAL baselines, and rendering an Aegis Native Graphite ratatui TUI.",
      ar: "يسجّل اتصالات TCPv4 و TCPv6 الصادرة على Windows عبر واجهات IP Helper للقراءة فقط بدون Kernel Driver ولا تعديل للجدار الناري، ويحسب بصمة كل برنامج ويتحقق من توقيعه محليًا ويتعلم سلوكه في SQLite WAL مع واجهة ratatui تفاعلية.",
    },
    caseStudy: {
      evidence: {
        en: "v0.2.0 · Zero Kernel Driver · Graphite TUI + Inspector · BiDi & CSV guards",
        ar: "v0.2.0 · بدون Kernel Driver · واجهة Graphite TUI · حماية BiDi و CSV",
      },
      problem: {
        en: "Checking which Windows executables open unfamiliar outbound connections often means installing packet-capture kernel drivers or firewall callouts that require admin rights and expand system risk.",
        ar: "معرفة أي برنامج على Windows يفتح اتصالات صادرة غير مألوفة تتطلب غالبًا تثبيت Kernel Driver أو فلاتر شبكة بصلاحيات مسؤول تزيد تعقيد النظام.",
      },
      contribution: {
        en: "I built a driverless read-only outbound logger using GetExtendedTcpTable, offline-cache WinVerifyTrust, FCrDNS verification, a bundled SQLite WAL baseline engine, hardened CSV/JSON/NDJSON exporters, and a 4-tab Aegis Native Graphite ratatui TUI.",
        ar: "بنيت مسجّل اتصالات صادرة للقراءة فقط بدون تعريفات نواة باستخدام GetExtendedTcpTable وفحص WinVerifyTrust المحلي والتحقق عبر FCrDNS وسجل أساس في SQLite WAL ومصدّر CSV و JSON محصّن وواجهة ratatui من 4 تبويبات.",
      },
      decision: {
        en: "Never imports SetTcpEntry or mutating socket APIs, opens processes with PROCESS_QUERY_LIMITED_INFORMATION plus a ToolHelp fallback for PPL processes, offers --no-dns for zero outbound packets, and neutralizes BiDi/ANSI escapes and CSV formula prefixes.",
        ar: "لا يستورد دالة SetTcpEntry أصلًا، ويفتح العمليات بصلاحية القراءة المحدودة مع بديل ToolHelp للعمليات المحمية، ويوفر وضع --no-dns بدون أي حزم DNS صادرة، ويزيل رموز BiDi و ANSI ويمنع حقن معادلات CSV.",
      },
    },
    summary: {
      en: "Read-only logger for outbound TCPv4/TCPv6 connections on Windows. Maps each socket to its executable, SHA-256 hash, and cached Authenticode status, learns per-process baselines in SQLite WAL, and surfaces unfamiliar hosts in a Graphite ratatui TUI.",
      ar: "مسجّل للقراءة فقط لاتصالات TCPv4 و TCPv6 الصادرة على Windows، يربط كل اتصال بالملف التنفيذي وبصمته وحالة توقيعه، ويبني سجل أساس لكل برنامج في SQLite WAL مع عرض التنبيهات في واجهة ratatui بدون أي Kernel Driver.",
    },
    highlights: {
      en: [
        "Aegis Native Graphite ratatui TUI across Live, Alerts, Processes, and Baseline tabs with a side-by-side Live Inspector pane and 60x18..136x36+ layouts",
        "Zero kernel drivers, zero packet capture engines, zero elevation required, and zero firewall or socket edits (never imports SetTcpEntry)",
        "Maps outbound TCPv4/TCPv6 sockets to executables, SHA-256 hashes, FCrDNS hostnames, and offline-cache WinVerifyTrust checks, plus air-gapped --no-dns mode",
        "Bundled SQLite WAL baseline learning and deduplicated alerts with BiDi/ANSI-sanitized and formula-hardened CSV, JSON, and NDJSON exports",
      ],
      ar: [
        "واجهة ratatui بتصميم Aegis Native Graphite بأربعة تبويبات ولوحة فحص حي جانبية وتخطيط متجاوب من 60×18 حتى الشاشات العريضة",
        "بدون أي Kernel Driver أو محرك التقاط حزم أو صلاحيات مسؤول أو تعديل في الجدار الناري (لا يستورد SetTcpEntry أصلًا)",
        "يربط اتصالات TCPv4 و TCPv6 بالملف التنفيذي وبصمة SHA-256 والتحقق عبر FCrDNS وفحص WinVerifyTrust المحلي، مع وضع --no-dns المعزول",
        "قاعدة SQLite WAL مدمجة لتعلّم الوجهات المعتادة وإطلاق تنبيهات مجمّعة مع تصدير CSV و JSON و NDJSON محصّن ضد رموز BiDi وحقن المعادلات",
      ],
    },
    architectureNote: {
      en: "v0.2.0 ships on Scoop and GitHub Releases with statically bundled SQLite, Protected DACL database permissions, and a cross-platform --demo mode.",
      ar: "يتوفر الإصدار v0.2.0 عبر Scoop و GitHub Releases مع قاعدة SQLite مدمجة بصلاحيات محصورة بالمستخدم ووضع محاكاة --demo.",
    },
    tags: [
      { en: "Rust", ar: "Rust", isTech: true },
      { en: "IP Helper API", ar: "IP Helper API", isTech: true },
      { en: "SQLite WAL", ar: "SQLite WAL", isTech: true },
      { en: "Graphite TUI", ar: "Graphite TUI", isTech: true },
    ],
    mcpTools: [],
    facts: {
      platform: { en: "Windows 10/11 (x64)", ar: "نظام Windows 10/11 (x64)" },
      interface: { en: "ratatui TUI, CLI, CSV/JSON", ar: "واجهة ratatui TUI · CLI · CSV/JSON" },
      distribution: { en: "Portable ZIP, Scoop, Cargo", ar: "ملف ZIP محمول · Scoop · Cargo" },
      safety: { en: "No Driver, Read-Only, CSV Guard", ar: "بدون Driver · قراءة فقط · حماية CSV" },
    },
  },
  {
    id: "installdiff",
    index: "08",
    name: "InstallDiff",
    featured: false,
    hasPage: true,
    version: "v1.1.0",
    ogImage: "assets/og-installdiff.png",
    category: "systems",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/installdiff",
    repoUrl: "https://github.com/byahmadammar/installdiff",
    releasesUrl: "https://github.com/byahmadammar/installdiff/releases/latest",
    releaseUrl: "https://github.com/byahmadammar/installdiff/releases/latest",
    license: "MIT",
    primaryLanguage: "Rust",
    stackLine: "Rust 2024 · Win32 + HTML · MIT · v1.1.0",
    installSnippet:
      "scoop bucket add byahmadammar https://github.com/byahmadammar/scoop-bucket; scoop install byahmadammar/installdiff",
    runSnippet: "installdiff watch -- .\\MyAppSetup.exe /S",
    status: { en: "v1.1.0", ar: "v1.1.0", tone: "signal" },
    shortDesc: {
      en: "Before/after Windows installer differ with zero-JS HTML reports and undo .reg",
      ar: "مقارنة Windows قبل التثبيت وبعده مع تقارير HTML وملفات تراجع .reg",
    },
    tagline: {
      en: "Snapshot Windows before and after an installer, view zero-JS HTML diffs, and export undo .reg files.",
      ar: "صوّر حالة Windows قبل التثبيت وبعده، واعرض الفروق في تقارير HTML بدون JavaScript مع ملف .reg للتراجع.",
    },
    problemSolved: {
      en: "Snapshots 8 Windows scopes before and after an installer runs, filters noisy OS caches, exports Aegis Native terminal, hardened GFM Markdown, JSON, and zero-JS strict-CSP HTML diff reports, scrubs CLI secrets, and writes lossless rollback .reg files.",
      ar: "يلتقط حالة 8 نطاقات في Windows قبل التثبيت وبعده، ويستبعد ضوضاء كاش النظام، ويصدّر تقارير فروق للطرفية و Markdown المحصّنة و JSON و HTML بدون JavaScript، ويخفي أسرار الأوامر ويكتب ملفات تراجع .reg قابلة للمراجعة.",
    },
    caseStudy: {
      evidence: {
        en: "v1.1.0 · 8 Windows scopes · Zero-JS CSP HTML · Protected undo .reg",
        ar: "v1.1.0 · 8 نطاقات في Windows · تقارير HTML بدون JS · ملف تراجع .reg محمي",
      },
      problem: {
        en: "Windows installers scatter changes across Uninstall keys, services, scheduled tasks, startup hooks, Registry hives, PATH, hosts, and AppData, while OS cache churn hides the real diff.",
        ar: "تنشر برامج التثبيت على Windows تعديلاتها بين قائمة البرامج والخدمات والمهام المجدولة والتشغيل التلقائي و Registry و PATH و hosts و AppData وسط ضوضاء كاش النظام.",
      },
      contribution: {
        en: "I built a Rust 2024 CLI with watch and two-step snapshot workflows, zero-JS strict-CSP Light/Dark HTML diff reports (--format html), backslash-safe GFM Markdown tables, BiDi/ANSI sanitization, quoted-secret redaction, and a system-key-guarded undo .reg generator.",
        ar: "بنيت أداة CLI بلغة Rust 2024 تدعم المراقبة المباشرة واللقطات المنفصلة، مع تقارير HTML بدون JavaScript عبر --format html، وجداول Markdown محصّنة، وتنظيف رموز BiDi و ANSI، وإخفاء أسرار الأوامر، وتوليد ملفات تراجع .reg محمية.",
      },
      decision: {
        en: "Snapshots stay read-only, GFM tables enforce 2k+1 backslash pipe parity so Windows paths never split columns, and undo .reg generation refuses recursive [-key] deletion on hive roots, built-in HKCR classes, or core Windows system keys while using lossless hex(1) fallbacks.",
        ar: "تعمل اللقطات بوضع القراءة فقط، وتضبط جداول Markdown الشرطات المائلة حتى لا تكسر مسارات Windows الأعمدة، ويرفض مولّد ملفات .reg حذف جذور Registry أو مفاتيح النظام الأساسية مع استخدام بديل hex(1) غير الفاقد للبيانات.",
      },
    },
    summary: {
      en: "Run an installer through it (or diff two snapshots across a reboot) to see what changed across 8 parts of Windows without OS cache noise, export a zero-JS HTML or Markdown audit report, and generate a reviewable undo .reg script.",
      ar: "شغّل أي برنامج تثبيت من خلاله أو قارن لقطتين بعد إعادة التشغيل لمعرفة ما تغيّر في 8 نطاقات من Windows بدون ضوضاء النظام، مع تصدير تقرير HTML بدون JavaScript وملف تراجع .reg تقرؤه قبل تطبيقه.",
    },
    highlights: {
      en: [
        "Aegis Native terminal reports, backslash-hardened GFM Markdown tables, JSON, and offline zero-JS strict-CSP HTML reports (--format html) with pure-CSS filters",
        "Snapshots 8 scopes: 64/32-bit Uninstall keys, Services, locale-independent Tasks XML, Startup hooks, Registry, semantic PATH/env, hosts, and folders while skipping MuiCache/BagMRU/UserAssist",
        "Exports Windows Registry Editor v5.00 undo .reg files (UTF-16LE or UTF-8) with lossless hex(1) fallbacks and guards blocking recursive system-key deletion",
        "Strips BiDi/ANSI/C1 escapes before truncation and scrubs hostnames, user paths, Bearer tokens, and quoted multi-word CLI secrets under --redact",
      ],
      ar: [
        "تقارير طرفية بتصميم Aegis Native، وجداول GFM Markdown محصّنة، وملفات JSON، وتقارير HTML بدون JavaScript عبر --format html بفلاتر CSS خالصة",
        "يفحص 8 نطاقات تشمل قائمة البرامج (64/32-bit) والخدمات والمهام XML والتشغيل التلقائي و Registry و PATH و hosts والمجلدات مع استبعاد ضوضاء MuiCache و BagMRU و UserAssist",
        "يصدّر ملفات تراجع .reg قياسية بترميز UTF-16LE أو UTF-8 مع بديل hex(1) وحماية تمنع الحذف العودي لمفاتيح النظام الأساسية",
        "يزيل رموز BiDi و ANSI قبل اقتطاع النصوص، ويخفي اسم الجهاز ومسارات المستخدم وتوكنات Bearer وأسرار الأوامر المقتبسة عند تمرير --redact",
      ],
    },
    architectureNote: {
      en: "v1.1.0 ships on Scoop and GitHub Releases; live snapshotting runs on Windows while offline diff, inspect, and export-undo commands also run on Linux and macOS.",
      ar: "يتوفر الإصدار v1.1.0 عبر Scoop و GitHub Releases؛ ويعمل الالتقاط المباشر على Windows بينما تعمل أوامر المقارنة وتصدير .reg على Windows و Linux و macOS.",
    },
    tags: [
      { en: "Rust 2024", ar: "Rust 2024", isTech: true },
      { en: "Win32 Registry", ar: "Win32 Registry", isTech: true },
      { en: "Zero-JS HTML", ar: "HTML بدون JS", isTech: false },
      { en: "Undo .reg", ar: "Undo .reg", isTech: true },
    ],
    mcpTools: [],
    facts: {
      platform: { en: "Windows (x64)", ar: "نظام Windows (x64)" },
      interface: { en: "CLI, Zero-JS HTML, GFM, .reg", ar: "سطر أوامر · تقارير HTML و GFM · .reg" },
      distribution: { en: "Portable ZIP, Scoop, Cargo", ar: "ملف ZIP محمول · Scoop · Cargo" },
      safety: { en: "Read-Only, System-Key Guard", ar: "قراءة فقط · حماية مفاتيح النظام" },
    },
  },
  {
    id: "scoop-bucket",
    index: "09",
    name: "Scoop Bucket",
    featured: false,
    hasPage: false,
    version: null,
    category: "devtools",
    publiclyIndexed: true,
    repoSlug: "byahmadammar/scoop-bucket",
    repoUrl: "https://github.com/byahmadammar/scoop-bucket",
    releasesUrl: null,
    releaseUrl: null,
    license: "MIT",
    primaryLanguage: "JSON",
    stackLine: "JSON · Scoop · 8 Tools · MIT",
    installSnippet: "scoop bucket add byahmadammar https://github.com/byahmadammar/scoop-bucket",
    runSnippet:
      "scoop install aegisfiles clipaegis buildreap projmedic persistwatch netledger installdiff agentscrub",
    status: { en: "8 Packages", ar: "8 حزم", tone: "signal" },
    shortDesc: {
      en: "Windows Scoop bucket for all 8 portable Rust tools with pinned SHA-256 hashes",
      ar: "مستودع Scoop لتثبيت أدواتي الثماني على Windows ببصمة SHA-256 ثابتة",
    },
    tagline: {
      en: "Windows Scoop bucket packaging all 8 portable Rust tools with pinned SHA-256 hashes and isolated data folders.",
      ar: "مستودع Scoop لتثبيت أدواتي الثماني المحمولة على Windows ببصمات SHA-256 ثابتة ومجلدات بيانات منفصلة.",
    },
    problemSolved: {
      en: "Distributes all 8 tools on Windows (AegisFiles v1.3.3, BuildReap v1.2.0, ClipAegis v1.2.0, AgentScrub v0.2.0, ProjMedic v1.1.0, PersistWatch v1.1.0, NetLedger v0.2.0, and InstallDiff v1.1.0) with pinned SHA-256 digests and persistent data\\ folders.",
      ar: "يوزّع أدواتي الثماني على Windows (AegisFiles v1.3.3 و BuildReap v1.2.0 و ClipAegis v1.2.0 و AgentScrub v0.2.0 و ProjMedic v1.1.0 و PersistWatch v1.1.0 و NetLedger v0.2.0 و InstallDiff v1.1.0) ببصمات SHA-256 ثابتة ومجلدات data محمولة منفصلة.",
    },
    summary: {
      en: "Official Scoop bucket for all 8 of my portable Rust tools. Every manifest verifies its pinned 64-character SHA-256 hash against GitHub Releases and preserves isolated data\\ folders across upgrades.",
      ar: "مستودع Scoop الرسمي لتثبيت أدواتي الثماني المكتوبة بلغة Rust. يتحقق كل ملف حزمة من بصمة SHA-256 المثبتة قبل فك الضغط، ويحافظ على مجلد data الخاص بكل أداة عند التحديث.",
    },
    highlights: {
      en: [
        "Packages all 8 tools: AegisFiles v1.3.3, BuildReap v1.2.0, ClipAegis v1.2.0, AgentScrub v0.2.0, ProjMedic v1.1.0, PersistWatch v1.1.0, NetLedger v0.2.0, and InstallDiff v1.1.0",
        "Verifies pinned 64-character SHA-256 digests and ZIP path safety in CI before extraction",
        "Keeps portable data\\ folders intact across scoop update runs without writing to the Registry",
      ],
      ar: [
        "يوفّر الأدوات الثماني للتثبيت بأمر واحد: AegisFiles v1.3.3 و BuildReap v1.2.0 و ClipAegis v1.2.0 و AgentScrub v0.2.0 و ProjMedic v1.1.0 و PersistWatch v1.1.0 و NetLedger v0.2.0 و InstallDiff v1.1.0",
        "يتحقق آليًا من بصمة SHA-256 وسلامة مسارات ملفات ZIP لكل إصدار على GitHub",
        "يحافظ على مجلدات data المحمولة عند التحديث عبر scoop update بدون أي كتابة في Registry",
      ],
    },
    architectureNote: {
      en: "Validated in CI with read-only permissions, upstream drift checks, Zip-Slip/ADS/device-name guards, and Scoop persist mappings.",
      ar: "تُفحص الحزم آليًا في CI للتحقق من توافق الإصدارات وسلامة الأرشيفات وإعدادات persist في Scoop.",
    },
    tags: [
      { en: "Scoop", ar: "Scoop", isTech: true },
      { en: "8 Tools", ar: "8 أدوات", isTech: false },
      { en: "SHA-256", ar: "SHA-256", isTech: true },
    ],
    mcpTools: [],
    facts: {
      platform: { en: "Windows (Scoop)", ar: "نظام Windows (Scoop)" },
      interface: { en: "Scoop CLI Manifests", ar: "ملفات حزم Scoop CLI" },
      distribution: { en: "GitHub Scoop Bucket, MIT", ar: "مستودع Scoop · MIT" },
      safety: { en: "Pinned SHA-256, Isolated Persist", ar: "بصمة SHA-256 ثابتة · بيانات منفصلة" },
    },
  },
  {
    id: "xps-command-center",
    index: "10",
    name: "XPS Command Center",
    featured: false,
    hasPage: false,
    version: null,
    category: "systems",
    publiclyIndexed: false,
    repoSlug: null,
    repoUrl: null,
    releasesUrl: null,
    releaseUrl: null,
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
      en: "Lightweight Windows thermal and power utility for Dell XPS laptops.",
      ar: "أداة خفيفة للتحكم في التبريد والطاقة لأجهزة Dell XPS على Windows.",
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
    label: "AegisFiles v1.3.3",
    labelAr: "أداة AegisFiles v1.3.3",
    command: "scoop install byahmadammar/aegisfiles",
  },
  {
    id: "buildreap",
    label: "BuildReap v1.2.0",
    labelAr: "أداة BuildReap v1.2.0",
    command: "scoop install byahmadammar/buildreap",
  },
  {
    id: "clipaegis",
    label: "ClipAegis v1.2.0",
    labelAr: "أداة ClipAegis v1.2.0",
    command: "scoop install byahmadammar/clipaegis",
  },
  {
    id: "agentscrub",
    label: "AgentScrub v0.2.0",
    labelAr: "أداة AgentScrub v0.2.0",
    command: "scoop install byahmadammar/agentscrub",
  },
  {
    id: "projmedic",
    label: "ProjMedic v1.1.0",
    labelAr: "أداة ProjMedic v1.1.0",
    command: "scoop install byahmadammar/projmedic",
  },
  {
    id: "persistwatch",
    label: "PersistWatch v1.1.0",
    labelAr: "أداة PersistWatch v1.1.0",
    command: "scoop install byahmadammar/persistwatch",
  },
  {
    id: "netledger",
    label: "NetLedger v0.2.0",
    labelAr: "أداة NetLedger v0.2.0",
    command: "scoop install byahmadammar/netledger",
  },
  {
    id: "installdiff",
    label: "InstallDiff v1.1.0",
    labelAr: "أداة InstallDiff v1.1.0",
    command: "scoop install byahmadammar/installdiff",
  },
];
