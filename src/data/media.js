// Real product media for the portfolio: screenshots and demo videos re-encoded from
// byahmadammar/{aegisfiles,buildreap,clipaegis,agentscrub,projmedic,persistwatch,netledger,installdiff}/docs/screenshots,
// plus the AgentScrub terminal transcript copied verbatim from its README.
//
// - CAPTIONS (hand-written, owned by media + copy): what each image actually shows.
//   Describe only what is visible on screen. Never add features that aren't in the shot.
// - The @generated block (paths, intrinsic sizes, byte sizes, dominant colours,
//   transcript) is rewritten by `node scripts/media/manifest.mjs`; encode first with
//   `scripts/media/encode.sh`.
// - renderPicture / renderVideo / renderFigure are pure string helpers used by
//   scripts/build.mjs at build time and safe to import in the browser.

/** Replaced with the build's ?v= hash inside dist/data/media.js by scripts/build.mjs. */
export const ASSET_VERSION = "__ASSET_VERSION__";

const RAW_CAPTIONS = {
  // ---------------------------------------------------------------- AegisFiles (v1.3.3)
  "aegisfiles-demo": {
    alt: {
      en: "AegisFiles v1.3.3 demo showing dark GPUI workspace, dual-pane archive browsing, Everything search, local fallback search, and Arabic RTL.",
      ar: "عرض مسجّل لبرنامج AegisFiles v1.3.3 يعرض الواجهة الداكنة، وتصفّح الأرشيف في لوحتين، وبحث Everything، والبحث المحلي البديل، والواجهة العربية RTL.",
    },
    caption: {
      en: "Workspace, dual-pane archives, search, and Arabic RTL.",
      ar: "مساحة العمل، والأرشيف بلوحتين، والبحث، والعربية RTL.",
    },
  },
  "aegisfiles-06-live-v132-workspace-dark-en": {
    alt: {
      en: "AegisFiles dark workspace in English showing three open tabs, breadcrumb path, Details file table with an Arabic filename, and preview pane.",
      ar: "واجهة AegisFiles الداكنة بالإنجليزية مع ثلاثة تبويبات، ومسار المجلد، وجدول التفاصيل وبداخله ملف باسم عربي، ولوحة المعاينة.",
    },
    caption: {
      en: "Dark workspace in English with mixed Arabic filenames.",
      ar: "مساحة العمل الداكنة بالإنجليزية مع أسماء ملفات عربية.",
    },
  },
  "aegisfiles-07-live-v132-arabic-rtl-dark": {
    alt: {
      en: "AegisFiles dark workspace in Arabic RTL with mirrored sidebar, toolbar, column headers, relative timestamps, and Arabic file names.",
      ar: "واجهة AegisFiles الداكنة بالعربية RTL حيث يظهر الشريط الجانبي وشريط الأدوات والأعمدة والتوقيت وأسماء الملفات بالعربية.",
    },
    caption: {
      en: "The same dark workspace mirrored in Arabic RTL.",
      ar: "نفس مساحة العمل الداكنة بالواجهة العربية RTL.",
    },
  },
  "aegisfiles-08-aegis-native-splash-v133": {
    alt: {
      en: "AegisFiles v1.3.3 native startup splash screen showing the shield logo, Pure Rust, Direct3D 11, Zero Registry, and Portable Isolation labels.",
      ar: "شاشة بدء التشغيل الأصلية في AegisFiles v1.3.3 مع شعار الدرع وعبارات Pure Rust و Direct3D 11 و Zero Registry والعزل المحمول.",
    },
    caption: {
      en: "v1.3.3 native Canvas2D startup splash screen.",
      ar: "شاشة بدء التشغيل الأصلية في الإصدار v1.3.3.",
    },
  },
  "aegisfiles-05-real-archive-opened-dual-pane-dark": {
    alt: {
      en: "Dark dual-pane view in Arabic RTL with a .zip archive open in one pane and a .tar.gz archive open in the other, each with its own path bar.",
      ar: "عرض بلوحتين في الوضع الداكن مع أرشيف .zip مفتوح في لوحة وأرشيف .tar.gz في الأخرى، ولكل لوحة مسارها المستقل.",
    },
    caption: {
      en: "A .zip and a .tar.gz browsed side by side like folders.",
      ar: "تصفّح أرشيف .zip وأرشيف .tar.gz جنبًا إلى جنب كمجلدين.",
    },
  },
  "aegisfiles-03-live-ui-search-everything": {
    alt: {
      en: "AegisFiles light theme in Arabic searching for 2026 via Everything IPC, returning 6 files with English, Arabic, and Japanese names.",
      ar: "بحث عن 2026 في AegisFiles بالوضع الفاتح عبر Everything، يعرض 6 ملفات بأسماء عربية وإنجليزية ويابانية.",
    },
    caption: {
      en: "Everything IPC search matching Arabic and Japanese names.",
      ar: "بحث فوري عبر Everything يطابق أسماء عربية ويابانية.",
    },
  },
  "aegisfiles-04-live-ui-search-native-fallback": {
    alt: {
      en: "AegisFiles searching for 2026 without Everything running, using its built-in local fallback search to find 2 files in an unindexed folder.",
      ar: "نفس البحث عن 2026 بدون تشغيل Everything، حيث ينتقل البرنامج للبحث المحلي ويجد ملفين في مجلد غير مفهرس.",
    },
    caption: {
      en: "Built-in local search fallback on an unindexed folder.",
      ar: "البحث المحلي البديل داخل مجلد غير مفهرس بدون Everything.",
    },
  },
  "aegisfiles-01-arabic-settings-multiline-cards": {
    alt: {
      en: "AegisFiles Arabic RTL settings page in light theme showing Desktop and Dock options with multi-line Arabic descriptions, toggles, and dropdowns.",
      ar: "صفحة الإعدادات بالعربية RTL في الوضع الفاتح لخيارات سطح المكتب و Dock مع شروح متعددة الأسطر ومفاتيح تشغيل.",
    },
    caption: {
      en: "Arabic RTL settings cards with wrapped descriptions.",
      ar: "صفحة الإعدادات بالعربية RTL مع شروح كاملة داخل كل بطاقة.",
    },
  },

  // ----------------------------------------------------------------- BuildReap (v1.2.0)
  "buildreap-gui-dark": {
    alt: {
      en: "BuildReap v1.2.0 dark desktop dashboard showing 1.33 GiB safe reclaimable out of 2.81 GiB across Hugging Face, Rust, LM Studio, Python, Ollama, and Next.js, with NTFS disk accounting in the Row Inspector.",
      ar: "واجهة BuildReap v1.2.0 الداكنة لسطح المكتب تعرض 1.33 GiB قابلة للاسترداد الآمن من أصل 2.81 GiB عبر مشاريع Rust و Python و Next.js ونماذج Hugging Face و LM Studio و Ollama مع حسابات قرص NTFS.",
    },
    caption: {
      en: "v1.2.0 dark dashboard with safety labels and NTFS sizes.",
      ar: "لوحة v1.2.0 الداكنة مع تصنيفات الأمان وحساب مساحة NTFS.",
    },
  },
  "buildreap-gui-dashboard": {
    alt: {
      en: "BuildReap v1.2.0 light desktop dashboard showing 1.33 GiB safe reclaimable, drive free-space projection, ecosystem badges, and Llama-3.3-70B-Instruct in the Row Inspector.",
      ar: "واجهة BuildReap v1.2.0 الفاتحة لسطح المكتب تعرض 1.33 GiB قابلة للاسترداد الآمن، وتوقعات المساحة الحرة على القرص، وفاحص العنصر.",
    },
    caption: {
      en: "Fluent Light dashboard with drive free-space projection.",
      ar: "الواجهة الفاتحة مع توقعات المساحة الحرة بعد التنظيف.",
    },
  },
  "buildreap-gui-arabic": {
    alt: {
      en: "BuildReap v1.2.0 desktop dashboard in Arabic RTL with translated totals, filters, safety tags, and NTFS disk accounting alongside clean LTR paths and model names.",
      ar: "لوحة BuildReap v1.2.0 بالعربية RTL تعرض الإجماليات والفلاتر وتصنيفات الأمان وحسابات قرص NTFS بالعربية مع بقاء المسارات وأسماء النماذج واضحة.",
    },
    caption: {
      en: "Full Arabic RTL desktop view with LTR paths preserved.",
      ar: "واجهة سطح المكتب بالعربية RTL مع عزل نظيف للمسارات.",
    },
  },
  "buildreap-gui-ai-models": {
    alt: {
      en: "BuildReap v1.2.0 AI Models & Caches tab listing Hugging Face, LM Studio, and Ollama model caches plus an orphan Ollama blob marked Safe Stale.",
      ar: "تبويب نماذج الذكاء الاصطناعي والكاش في BuildReap v1.2.0 يعرض مجلدات Hugging Face و LM Studio و Ollama مع ملفات الكاش اليتيمة.",
    },
    caption: {
      en: "AI Models tab for Hugging Face, LM Studio, and Ollama.",
      ar: "فلتر نماذج AI لكاش Hugging Face و LM Studio و Ollama.",
    },
  },
  "buildreap-gui-dryrun-modal": {
    alt: {
      en: "Cryptographic Dry-Run Simulation modal in BuildReap v1.2.0 showing the Plan SHA-256 hash, 8 verified entries totaling 1.33 GiB for Safe Recycle Bin, and NTFS junction and TOCTOU safety checks.",
      ar: "نافذة معاينة خطة Dry-Run في BuildReap v1.2.0 تعرض بصمة SHA-256 للخطة، و8 عناصر بحجم 1.33 GiB للنقل إلى سلة المحذوفات، وضمانات حماية NTFS.",
    },
    caption: {
      en: "SHA-256 dry-run plan before moving 8 items to Recycle Bin.",
      ar: "خطة Dry-Run ببصمة SHA-256 قبل النقل إلى سلة المحذوفات.",
    },
  },
  "buildreap-tui": {
    alt: {
      en: "BuildReap v1.2.0 ratatui terminal UI listing 7 project artifacts with SAFE and REVIEW tags on the left and hardlink-deduped disk accounting with cargo build rebuild hint on the right.",
      ar: "واجهة الطرفية TUI في BuildReap v1.2.0 تعرض مخلفات المشاريع بتصنيفات SAFE و REVIEW على اليسار وحساب المساحة الفعلي وأمر إعادة البناء على اليمين.",
    },
    caption: {
      en: "Terminal UI (buildreap tui) with hardlink-deduped sizes.",
      ar: "واجهة الطرفية (buildreap tui) بحساب دقيق للروابط الصلبة.",
    },
  },
  "buildreap-html-report-dark": {
    alt: {
      en: "BuildReap v1.2.0 dark offline zero-JS HTML audit report showing 1.33 GiB safe reclaimable, 48.00 MiB hardlink-protected space, Biggest Wins bars, and Ecosystem Breakdown table.",
      ar: "تقرير HTML بدون JavaScript بالوضع الداكن في BuildReap v1.2.0 يعرض أكبر المكاسب وتوزيع المساحة حسب البيئة والمساحة المحمية بالروابط الصلبة.",
    },
    caption: {
      en: "Offline zero-JS HTML audit report in dark mode.",
      ar: "تقرير الفحص بصيغة HTML بدون JavaScript في الوضع الداكن.",
    },
  },
  "buildreap-html-report": {
    alt: {
      en: "BuildReap v1.2.0 light offline zero-JS HTML audit report with Biggest Wins ranking, Ecosystem Breakdown across 8 ecosystems, and verification proofs.",
      ar: "تقرير HTML بدون JavaScript بالوضع الفاتح في BuildReap v1.2.0 يعرض ترتيب أكبر العناصر وجدول البيئات وإثبات التحقق لكل عنصر.",
    },
    caption: {
      en: "Offline zero-JS HTML audit report in light mode.",
      ar: "تقرير الفحص بصيغة HTML بدون JavaScript في الوضع الفاتح.",
    },
  },

  // ----------------------------------------------------------------- ClipAegis (v1.2.0)
  "clipaegis-07-vault-dark-mode": {
    alt: {
      en: "ClipAegis v1.2.0 dark encrypted vault showing a Secret Blocked alert for an OpenAI key from WindowsTerminal.exe, pinned clips, code, OCR, and Arabic note items, plus Incognito and Panic Wipe controls.",
      ar: "خزنة ClipAegis v1.2.0 المشفّرة بالوضع الداكن مع شريط حجب مفتاح OpenAI من WindowsTerminal.exe، والعناصر المثبتة والكود ونتائج OCR، وأزرار الوضع الخفي والمسح الطارئ.",
    },
    caption: {
      en: "v1.2.0 dark vault with live OpenAI key block banner.",
      ar: "خزنة v1.2.0 الداكنة مع شريط الحجب المباشر لمفتاح OpenAI.",
    },
  },
  "clipaegis-01-vault-overview-en": {
    alt: {
      en: "ClipAegis v1.2.0 light encrypted vault window showing pinned shortcuts, code, text, WinRT OCR, link, and Arabic items beneath a live Secret Blocked banner.",
      ar: "خزنة ClipAegis v1.2.0 بالوضع الفاتح تعرض الاختصارات المثبتة وعناصر الكود والنصوص والروابط ونتائج OCR تحت شريط حجب الأسرار المباشر.",
    },
    caption: {
      en: "Fluent Light vault history, pinned strip, and secret alert.",
      ar: "سجل الخزنة بالوضع الفاتح مع العناصر المثبتة وتنبيه الحجب.",
    },
  },
  "clipaegis-04-arabic-rtl-vault": {
    alt: {
      en: "ClipAegis v1.2.0 in Arabic RTL where searching اعدادات الامان without hamzas matches a note containing إعدادات الأمان alongside the AES-256-GCM item inspector.",
      ar: "خزنة ClipAegis v1.2.0 بالعربية RTL حيث يطابق البحث عن اعدادات الامان بدون همزات ملاحظة إعدادات الأمان مع معاينة التشفير AES-256-GCM.",
    },
    caption: {
      en: "Arabic RTL vault search matching text typed without hamzas.",
      ar: "البحث العربي في الخزنة يطابق الكلمات حتى بدون همزات.",
    },
  },
  "clipaegis-06-live-secret-blocked": {
    alt: {
      en: "ClipAegis blocking an OpenAI project key copied from powershell.exe with 0 disk writes and an 8s auto-clear countdown, while the inspector scrubs user paths and URL trackers.",
      ar: "حجب مباشر لمفتاح مشروع OpenAI نُسخ من powershell.exe بدون كتابة على القرص ومع عدّاد مسح تلقائي، بينما تنظّف المعاينة مسار المستخدم ومعاملات التتبع.",
    },
    caption: {
      en: "OpenAI key from PowerShell blocked in RAM (0 disk writes).",
      ar: "حجب مفتاح OpenAI من PowerShell في الذاكرة بدون حفظ للقرص.",
    },
  },
  "clipaegis-02-secret-firewall-redactor": {
    alt: {
      en: "ClipAegis Smart Paste Sanitizer comparing a raw clip against Clean URL Preview (utm_source and fbclid stripped) and AI-Safe Redacted Preview (Windows username replaced with [USER]).",
      ar: "منظّف اللصق في ClipAegis يقارن النص الأصلي بمعاينة الرابط النظيف بعد حذف utm_source و fbclid، ومعاينة AI الآمنة بعد استبدال اسم المستخدم بالرمز [USER].",
    },
    caption: {
      en: "Paste Clean strips trackers; Paste Redacted masks [USER].",
      ar: "تنظيف الروابط من التتبع وإخفاء اسم المستخدم قبل اللصق.",
    },
  },
  "clipaegis-03-offline-ocr-vault": {
    alt: {
      en: "ClipAegis Images and OCR view showing an encrypted screenshot preview alongside English and Arabic text extracted locally via WinRT Offline OCR.",
      ar: "قسم الصور و OCR في ClipAegis يعرض معاينة لقطة شاشة مشفّرة وتحتها النص الإنجليزي والعربي المستخرج محليًا عبر WinRT بدون إنترنت.",
    },
    caption: {
      en: "Offline WinRT OCR extracts English and Arabic from images.",
      ar: "استخراج النص العربي والإنجليزي من الصور محليًا عبر WinRT.",
    },
  },
  "clipaegis-05-quick-popup-incognito": {
    alt: {
      en: "ClipAegis Alt+V quick-paste HUD with Incognito Pause active (0 disk writes for new clips) and status cards for DPAPI + AES-256-GCM, 65+ secret rules, and MCP redaction.",
      ar: "نافذة اللصق السريع (Alt+V) في ClipAegis مع تفعيل الإيقاف الخفي Incognito بحيث لا يُحفظ أي نسخ جديد، وصفّ حالة التشفير وتنقية MCP.",
    },
    caption: {
      en: "Alt+V quick-paste HUD with Incognito pause active.",
      ar: "نافذة اللصق السريع Alt+V أثناء تفعيل الوضع الخفي Incognito.",
    },
  },

  // ---------------------------------------------------------------- AgentScrub (v0.2.0)
  "agentscrub-stats": {
    alt: {
      en: "AgentScrub --stats terminal report on stderr showing 234 input lines reduced to 18 lines (96.7% token savings from 9,586 to 318 tokens) and 4 secrets redacted in 26.75 ms.",
      ar: "تقرير AgentScrub عبر الخيار --stats في الطرفية يعرض تقليص 234 سطرًا إلى 18 سطرًا بتوفير 96.7% من التوكنات مع حجب 4 أسرار خلال 26.75 ملي ثانية.",
    },
    caption: {
      en: "Stderr stats report: 96.7% tokens saved, 4 keys redacted.",
      ar: "تقرير الطرفية: توفير 96.7% من التوكنات وحجب 4 مفاتيح.",
    },
  },

  // ----------------------------------------------------------------- ProjMedic (v1.1.0)
  "projmedic-gui-dark": {
    alt: {
      en: "ProjMedic dark desktop GUI inspecting Documentary_Cut_v3.prproj with Project Health 69/100, 12 media assets, 4 missing clips with 3 relink matches, 3 duplicate groups, and 1.13 MB media cache.",
      ar: "واجهة ProjMedic الداكنة تفحص ملف Documentary_Cut_v3.prproj بدرجة صحة 69/100، مع 12 ملف وسائط و4 ملفات مفقودة و3 مجموعات مكررة وذاكرة كاش بحجم 1.13 MB.",
    },
    caption: {
      en: "Dark GUI summary for a Premiere Pro .prproj health check.",
      ar: "الواجهة الداكنة لفحص مشروع Premiere Pro وملفاته.",
    },
  },
  "projmedic-gui-light": {
    alt: {
      en: "ProjMedic Fluent Light desktop GUI showing Executive Summary, Relink Search Folders, Extra Cache Folders, and HTML, Markdown, and JSON export buttons.",
      ar: "واجهة ProjMedic الفاتحة لسطح المكتب تعرض ملخص الفحص ومجلدات البحث لإعادة الربط وخيارات تصدير التقارير بصيغ HTML و Markdown و JSON.",
    },
    caption: {
      en: "Fluent Light GUI with relink folders and export actions.",
      ar: "الواجهة الفاتحة مع مجلدات إعادة الربط وتصدير التقارير.",
    },
  },
  "projmedic-gui-arabic-rtl": {
    alt: {
      en: "ProjMedic desktop GUI in full Arabic RTL layout showing mirrored inspector navigation, health score 69/100, asset counters, and LTR project paths.",
      ar: "واجهة ProjMedic لسطح المكتب بالعربية RTL الكاملة مع القائمة الجانبية المعكوسة ودرجة صحة المشروع 69/100 وعزل مسارات الملفات بوضوح.",
    },
    caption: {
      en: "Mirrored Arabic RTL layout with LTR file paths intact.",
      ar: "واجهة سطح المكتب بالعربية RTL مع عرض المسارات بوضوح.",
    },
  },
  "projmedic-html-report": {
    alt: {
      en: "ProjMedic offline zero-JS HTML5 diagnostics report listing smart relink suggestions with Exact 100% confidence for English and Arabic clips, hash-matched duplicates, unused clips, and media cache breakdown.",
      ar: "تقرير تشخيص HTML5 بدون JavaScript من ProjMedic يعرض اقتراحات إعادة الربط بنسبة ثقة 100% للمقاطع العربية والإنجليزية والملفات المكررة وغير المستخدمة وتفاصيل الكاش.",
    },
    caption: {
      en: "Offline zero-JS HTML diagnostics and smart relink report.",
      ar: "تقرير التشخيص واقتراحات إعادة الربط بصيغة HTML محلية.",
    },
  },

  // -------------------------------------------------------------- PersistWatch (v1.1.0)
  "persistwatch-tui": {
    alt: {
      en: "PersistWatch v1.1.0 read-only ratatui terminal UI auditing 17 Windows autostart entries (8 critical, 5 unsigned) with Authenticode, SHA-256, and baseline drift details for CloudSyncHelper in the Forensic Inspector.",
      ar: "واجهة الطرفية TUI للقراءة فقط في PersistWatch v1.1.0 تدقق 17 عنصر تشغيل تلقائي في Windows مع التحقق من تواقيع Authenticode وبصمة SHA-256 وانحراف خط الأساس.",
    },
    caption: {
      en: "Read-only TUI auditing autostarts and Authenticode trust.",
      ar: "واجهة TUI للقراءة فقط لتدقيق التشغيل التلقائي والتواقيع.",
    },
  },
  "persistwatch-html-dark": {
    alt: {
      en: "PersistWatch v1.1.0 dark zero-JS HTML security audit report showing Baseline Diff Summary (+7 added, 1 changed signature degradation) and MITRE technique risk hints across 7 Windows persistence categories.",
      ar: "تقرير تدقيق أمني بصيغة HTML بدون JavaScript بالوضع الداكن من PersistWatch v1.1.0 يعرض مقارنة لقطة الأساس وتغير التوقيع الرقمي وتصنيف المخاطر عبر 7 فئات.",
    },
    caption: {
      en: "Dark zero-JS HTML persistence audit and baseline diff.",
      ar: "تقرير فحص التشغيل التلقائي ومقارنة التغييرات بالوضع الداكن.",
    },
  },
  "persistwatch-html-light": {
    alt: {
      en: "PersistWatch v1.1.0 light zero-JS HTML security audit report showing strict read-only status, baseline drift summary, category breakdown, and pure-CSS severity filters.",
      ar: "تقرير PersistWatch v1.1.0 بصيغة HTML بدون JavaScript بالوضع الفاتح يعرض حالة القراءة فقط وملخص التغييرات عن لقطة الأساس وفلاتر الخطورة عبر CSS فقط.",
    },
    caption: {
      en: "Light zero-JS HTML persistence audit with CSS filters.",
      ar: "تقرير فحص التشغيل التلقائي بصيغة HTML محلية بالوضع الفاتح.",
    },
  },

  // ----------------------------------------------------------------- NetLedger (v0.2.0)
  "netledger-tui": {
    alt: {
      en: "NetLedger v0.2.0 read-only ratatui terminal UI monitoring 7 active Windows outbound connections, flagging an unsigned updater_tmp.exe connection outside the locked SQLite baseline with WinVerifyTrust and FCrDNS checks.",
      ar: "واجهة الطرفية TUI للقراءة فقط في NetLedger v0.2.0 تراقب 7 اتصالات صادرة في Windows وترصد عملية updater_tmp.exe غير الموقّعة خارج سجل الأساس مع فحص WinVerifyTrust و FCrDNS.",
    },
    caption: {
      en: "Read-only outbound connection TUI with Authenticode checks.",
      ar: "واجهة TUI لمراقبة الاتصالات الصادرة وفحص توقيع العمليات.",
    },
  },

  // --------------------------------------------------------------- InstallDiff (v1.1.0)
  "installdiff-cli": {
    alt: {
      en: "InstallDiff v1.1.0 terminal output for installdiff diff before.json after.json summarizing 22 changes across installed programs, Windows services, scheduled tasks, startup entries, registry keys, PATH, hosts file, and folders.",
      ar: "مخرجات الطرفية لأمر installdiff diff before.json after.json في InstallDiff v1.1.0 تلخّص 22 تغييرًا عبر البرامج والخدمات والمهام المجدولة والتشغيل التلقائي و Registry ومتغير PATH وملف hosts.",
    },
    caption: {
      en: "CLI diff across 8 Windows domains from two JSON snapshots.",
      ar: "مقارنة الطرفية عبر 22 تغييرًا في النظام بين لقطتي JSON.",
    },
  },
  "installdiff-html-dark": {
    alt: {
      en: "InstallDiff v1.1.0 dark offline zero-JS HTML report showing 22 system changes (+9 added, ~9 modified, -4 removed) across programs, services, tasks, startup, registry values, environment variables, and hosts mappings.",
      ar: "تقرير InstallDiff v1.1.0 بصيغة HTML بدون JavaScript بالوضع الداكن يعرض 22 تغييرًا في البرامج والخدمات والمهام المجدولة وقيم Registry ومتغيرات البيئة وملف hosts.",
    },
    caption: {
      en: "Dark zero-JS HTML installer footprint and registry diff.",
      ar: "تقرير HTML بالوضع الداكن لفروق التثبيت وتغييرات Registry.",
    },
  },
  "installdiff-html-light": {
    alt: {
      en: "InstallDiff v1.1.0 light offline zero-JS HTML report detailing added, modified, and removed programs, Windows services, registry keys, PATH entries, and collector warnings.",
      ar: "تقرير InstallDiff v1.1.0 بصيغة HTML بدون JavaScript بالوضع الفاتح يفصّل الإضافات والتعديلات والحذف في البرامج والخدمات و Registry ومتغير PATH.",
    },
    caption: {
      en: "Light zero-JS HTML installer footprint and registry diff.",
      ar: "تقرير HTML بالوضع الفاتح لفروق التثبيت وتغييرات Registry.",
    },
  },
};

export const TRANSCRIPT_LABEL = {
  en: "Terminal transcript from the README",
  ar: "نص من الطرفية منقول حرفيًا من ملف README",
};

// @generated:start (scripts/media/manifest.mjs — do not hand-edit inside this block)
export const MEDIA_FILES = {
  "aegisfiles": {
    "demo": {
      "id": "aegisfiles-demo",
      "kind": "video",
      "width": 960,
      "height": 580,
      "duration": 15,
      "bg": "#1b1b1b",
      "mp4": {
        "src": "assets/screenshots/aegisfiles/aegisfiles-demo.mp4",
        "bytes": 190822
      },
      "webm": {
        "src": "assets/screenshots/aegisfiles/aegisfiles-demo.webm",
        "bytes": 99502
      },
      "poster": {
        "avif": [
          {
            "src": "assets/screenshots/aegisfiles/aegisfiles-demo-poster-640.avif",
            "w": 640,
            "h": 386,
            "bytes": 11661
          },
          {
            "src": "assets/screenshots/aegisfiles/aegisfiles-demo-poster-960.avif",
            "w": 960,
            "h": 580,
            "bytes": 22653
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/aegisfiles/aegisfiles-demo-poster-640.webp",
            "w": 640,
            "h": 386,
            "bytes": 15340
          },
          {
            "src": "assets/screenshots/aegisfiles/aegisfiles-demo-poster-960.webp",
            "w": 960,
            "h": 580,
            "bytes": 26812
          }
        ]
      },
      "original": "https://raw.githubusercontent.com/byahmadammar/aegisfiles/40a28f256d337db1155b20f2ee6644270771b238/docs/screenshots/aegisfiles-demo.gif"
    },
    "shots": [
      {
        "id": "aegisfiles-06-live-v132-workspace-dark-en",
        "kind": "image",
        "width": 1023,
        "height": 607,
        "bg": "#1b1b1b",
        "avif": [
          {
            "src": "assets/screenshots/aegisfiles/06-live-v132-workspace-dark-en-640.avif",
            "w": 640,
            "h": 380,
            "bytes": 10517
          },
          {
            "src": "assets/screenshots/aegisfiles/06-live-v132-workspace-dark-en-1023.avif",
            "w": 1023,
            "h": 608,
            "bytes": 21162
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/aegisfiles/06-live-v132-workspace-dark-en-640.webp",
            "w": 640,
            "h": 380,
            "bytes": 12314
          },
          {
            "src": "assets/screenshots/aegisfiles/06-live-v132-workspace-dark-en-1023.webp",
            "w": 1023,
            "h": 608,
            "bytes": 25846
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/aegisfiles/40a28f256d337db1155b20f2ee6644270771b238/docs/screenshots/06_live_v132_workspace_dark_en.png"
      },
      {
        "id": "aegisfiles-07-live-v132-arabic-rtl-dark",
        "kind": "image",
        "width": 1023,
        "height": 607,
        "bg": "#1b1b1b",
        "avif": [
          {
            "src": "assets/screenshots/aegisfiles/07-live-v132-arabic-rtl-dark-640.avif",
            "w": 640,
            "h": 380,
            "bytes": 6532
          },
          {
            "src": "assets/screenshots/aegisfiles/07-live-v132-arabic-rtl-dark-1023.avif",
            "w": 1023,
            "h": 608,
            "bytes": 12412
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/aegisfiles/07-live-v132-arabic-rtl-dark-640.webp",
            "w": 640,
            "h": 380,
            "bytes": 7868
          },
          {
            "src": "assets/screenshots/aegisfiles/07-live-v132-arabic-rtl-dark-1023.webp",
            "w": 1023,
            "h": 608,
            "bytes": 15962
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/aegisfiles/40a28f256d337db1155b20f2ee6644270771b238/docs/screenshots/07_live_v132_arabic_rtl_dark.png"
      },
      {
        "id": "aegisfiles-08-aegis-native-splash-v133",
        "kind": "image",
        "width": 1040,
        "height": 600,
        "bg": "#111318",
        "avif": [
          {
            "src": "assets/screenshots/aegisfiles/08-aegis-native-splash-v133-640.avif",
            "w": 640,
            "h": 370,
            "bytes": 5537
          },
          {
            "src": "assets/screenshots/aegisfiles/08-aegis-native-splash-v133-1040.avif",
            "w": 1040,
            "h": 600,
            "bytes": 7739
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/aegisfiles/08-aegis-native-splash-v133-640.webp",
            "w": 640,
            "h": 370,
            "bytes": 8570
          },
          {
            "src": "assets/screenshots/aegisfiles/08-aegis-native-splash-v133-1040.webp",
            "w": 1040,
            "h": 600,
            "bytes": 14156
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/aegisfiles/40a28f256d337db1155b20f2ee6644270771b238/docs/screenshots/08_aegis_native_splash_v133.png"
      },
      {
        "id": "aegisfiles-05-real-archive-opened-dual-pane-dark",
        "kind": "image",
        "width": 1520,
        "height": 823,
        "bg": "#1b1b1b",
        "avif": [
          {
            "src": "assets/screenshots/aegisfiles/05-real-archive-opened-dual-pane-dark-640.avif",
            "w": 640,
            "h": 346,
            "bytes": 7567
          },
          {
            "src": "assets/screenshots/aegisfiles/05-real-archive-opened-dual-pane-dark-1280.avif",
            "w": 1280,
            "h": 694,
            "bytes": 21538
          },
          {
            "src": "assets/screenshots/aegisfiles/05-real-archive-opened-dual-pane-dark-1520.avif",
            "w": 1520,
            "h": 824,
            "bytes": 26965
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/aegisfiles/05-real-archive-opened-dual-pane-dark-640.webp",
            "w": 640,
            "h": 346,
            "bytes": 10144
          },
          {
            "src": "assets/screenshots/aegisfiles/05-real-archive-opened-dual-pane-dark-1280.webp",
            "w": 1280,
            "h": 694,
            "bytes": 33032
          },
          {
            "src": "assets/screenshots/aegisfiles/05-real-archive-opened-dual-pane-dark-1520.webp",
            "w": 1520,
            "h": 824,
            "bytes": 42246
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/aegisfiles/40a28f256d337db1155b20f2ee6644270771b238/docs/screenshots/05_real_archive_opened_dual_pane_dark.png"
      },
      {
        "id": "aegisfiles-03-live-ui-search-everything",
        "kind": "image",
        "width": 1520,
        "height": 823,
        "bg": "#f8f8f8",
        "avif": [
          {
            "src": "assets/screenshots/aegisfiles/03-live-ui-search-everything-640.avif",
            "w": 640,
            "h": 346,
            "bytes": 7383
          },
          {
            "src": "assets/screenshots/aegisfiles/03-live-ui-search-everything-1280.avif",
            "w": 1280,
            "h": 694,
            "bytes": 23182
          },
          {
            "src": "assets/screenshots/aegisfiles/03-live-ui-search-everything-1520.avif",
            "w": 1520,
            "h": 824,
            "bytes": 25186
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/aegisfiles/03-live-ui-search-everything-640.webp",
            "w": 640,
            "h": 346,
            "bytes": 10218
          },
          {
            "src": "assets/screenshots/aegisfiles/03-live-ui-search-everything-1280.webp",
            "w": 1280,
            "h": 694,
            "bytes": 33692
          },
          {
            "src": "assets/screenshots/aegisfiles/03-live-ui-search-everything-1520.webp",
            "w": 1520,
            "h": 824,
            "bytes": 43740
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/aegisfiles/40a28f256d337db1155b20f2ee6644270771b238/docs/screenshots/03_live_ui_search_everything.png"
      },
      {
        "id": "aegisfiles-04-live-ui-search-native-fallback",
        "kind": "image",
        "width": 1520,
        "height": 823,
        "bg": "#f8f8f8",
        "avif": [
          {
            "src": "assets/screenshots/aegisfiles/04-live-ui-search-native-fallback-640.avif",
            "w": 640,
            "h": 346,
            "bytes": 5380
          },
          {
            "src": "assets/screenshots/aegisfiles/04-live-ui-search-native-fallback-1280.avif",
            "w": 1280,
            "h": 694,
            "bytes": 15019
          },
          {
            "src": "assets/screenshots/aegisfiles/04-live-ui-search-native-fallback-1520.avif",
            "w": 1520,
            "h": 824,
            "bytes": 15922
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/aegisfiles/04-live-ui-search-native-fallback-640.webp",
            "w": 640,
            "h": 346,
            "bytes": 7282
          },
          {
            "src": "assets/screenshots/aegisfiles/04-live-ui-search-native-fallback-1280.webp",
            "w": 1280,
            "h": 694,
            "bytes": 22670
          },
          {
            "src": "assets/screenshots/aegisfiles/04-live-ui-search-native-fallback-1520.webp",
            "w": 1520,
            "h": 824,
            "bytes": 28850
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/aegisfiles/40a28f256d337db1155b20f2ee6644270771b238/docs/screenshots/04_live_ui_search_native_fallback.png"
      },
      {
        "id": "aegisfiles-01-arabic-settings-multiline-cards",
        "kind": "image",
        "width": 1520,
        "height": 823,
        "bg": "#f6f6f6",
        "avif": [
          {
            "src": "assets/screenshots/aegisfiles/01-arabic-settings-multiline-cards-640.avif",
            "w": 640,
            "h": 346,
            "bytes": 12672
          },
          {
            "src": "assets/screenshots/aegisfiles/01-arabic-settings-multiline-cards-1280.avif",
            "w": 1280,
            "h": 694,
            "bytes": 36036
          },
          {
            "src": "assets/screenshots/aegisfiles/01-arabic-settings-multiline-cards-1520.avif",
            "w": 1520,
            "h": 824,
            "bytes": 46925
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/aegisfiles/01-arabic-settings-multiline-cards-640.webp",
            "w": 640,
            "h": 346,
            "bytes": 15742
          },
          {
            "src": "assets/screenshots/aegisfiles/01-arabic-settings-multiline-cards-1280.webp",
            "w": 1280,
            "h": 694,
            "bytes": 50898
          },
          {
            "src": "assets/screenshots/aegisfiles/01-arabic-settings-multiline-cards-1520.webp",
            "w": 1520,
            "h": 824,
            "bytes": 67124
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/aegisfiles/40a28f256d337db1155b20f2ee6644270771b238/docs/screenshots/01_arabic_settings_multiline_cards.png"
      }
    ]
  },
  "buildreap": {
    "demo": null,
    "shots": [
      {
        "id": "buildreap-gui-dark",
        "kind": "image",
        "width": 1440,
        "height": 900,
        "bg": "#191c24",
        "avif": [
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-dark-640.avif",
            "w": 640,
            "h": 400,
            "bytes": 16789
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-dark-1280.avif",
            "w": 1280,
            "h": 800,
            "bytes": 53337
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-dark-1440.avif",
            "w": 1440,
            "h": 900,
            "bytes": 36969
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-dark-640.webp",
            "w": 640,
            "h": 400,
            "bytes": 23260
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-dark-1280.webp",
            "w": 1280,
            "h": 800,
            "bytes": 69272
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-dark-1440.webp",
            "w": 1440,
            "h": 900,
            "bytes": 81652
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/buildreap/1c6b106c248c23a49a8afe82c8012d1a956d970f/docs/screenshots/buildreap-gui-dark.png"
      },
      {
        "id": "buildreap-gui-dashboard",
        "kind": "image",
        "width": 1440,
        "height": 900,
        "bg": "#fafbfd",
        "avif": [
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-dashboard-640.avif",
            "w": 640,
            "h": 400,
            "bytes": 16161
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-dashboard-1280.avif",
            "w": 1280,
            "h": 800,
            "bytes": 46959
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-dashboard-1440.avif",
            "w": 1440,
            "h": 900,
            "bytes": 39728
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-dashboard-640.webp",
            "w": 640,
            "h": 400,
            "bytes": 22608
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-dashboard-1280.webp",
            "w": 1280,
            "h": 800,
            "bytes": 67144
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-dashboard-1440.webp",
            "w": 1440,
            "h": 900,
            "bytes": 80662
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/buildreap/1c6b106c248c23a49a8afe82c8012d1a956d970f/docs/screenshots/buildreap-gui-dashboard.png"
      },
      {
        "id": "buildreap-gui-arabic",
        "kind": "image",
        "width": 1440,
        "height": 900,
        "bg": "#fafbfd",
        "avif": [
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-arabic-640.avif",
            "w": 640,
            "h": 400,
            "bytes": 15176
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-arabic-1280.avif",
            "w": 1280,
            "h": 800,
            "bytes": 42451
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-arabic-1440.avif",
            "w": 1440,
            "h": 900,
            "bytes": 36931
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-arabic-640.webp",
            "w": 640,
            "h": 400,
            "bytes": 21488
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-arabic-1280.webp",
            "w": 1280,
            "h": 800,
            "bytes": 61324
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-arabic-1440.webp",
            "w": 1440,
            "h": 900,
            "bytes": 71864
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/buildreap/1c6b106c248c23a49a8afe82c8012d1a956d970f/docs/screenshots/buildreap-gui-arabic.png"
      },
      {
        "id": "buildreap-gui-ai-models",
        "kind": "image",
        "width": 1440,
        "height": 900,
        "bg": "#fbfbfd",
        "avif": [
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-ai-models-640.avif",
            "w": 640,
            "h": 400,
            "bytes": 15408
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-ai-models-1280.avif",
            "w": 1280,
            "h": 800,
            "bytes": 44735
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-ai-models-1440.avif",
            "w": 1440,
            "h": 900,
            "bytes": 39020
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-ai-models-640.webp",
            "w": 640,
            "h": 400,
            "bytes": 21536
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-ai-models-1280.webp",
            "w": 1280,
            "h": 800,
            "bytes": 64008
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-ai-models-1440.webp",
            "w": 1440,
            "h": 900,
            "bytes": 76480
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/buildreap/1c6b106c248c23a49a8afe82c8012d1a956d970f/docs/screenshots/buildreap-gui-ai-models.png"
      },
      {
        "id": "buildreap-gui-dryrun-modal",
        "kind": "image",
        "width": 1440,
        "height": 900,
        "bg": "#0c0d12",
        "avif": [
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-dryrun-modal-640.avif",
            "w": 640,
            "h": 400,
            "bytes": 12693
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-dryrun-modal-1280.avif",
            "w": 1280,
            "h": 800,
            "bytes": 40144
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-dryrun-modal-1440.avif",
            "w": 1440,
            "h": 900,
            "bytes": 36481
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-dryrun-modal-640.webp",
            "w": 640,
            "h": 400,
            "bytes": 17196
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-dryrun-modal-1280.webp",
            "w": 1280,
            "h": 800,
            "bytes": 55264
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-dryrun-modal-1440.webp",
            "w": 1440,
            "h": 900,
            "bytes": 67654
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/buildreap/1c6b106c248c23a49a8afe82c8012d1a956d970f/docs/screenshots/buildreap-gui-dryrun-modal.png"
      },
      {
        "id": "buildreap-tui",
        "kind": "image",
        "width": 1220,
        "height": 760,
        "bg": "#181b22",
        "avif": [
          {
            "src": "assets/screenshots/buildreap/buildreap-tui-640.avif",
            "w": 640,
            "h": 398,
            "bytes": 15441
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-tui-1220.avif",
            "w": 1220,
            "h": 760,
            "bytes": 28820
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/buildreap/buildreap-tui-640.webp",
            "w": 640,
            "h": 398,
            "bytes": 23464
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-tui-1220.webp",
            "w": 1220,
            "h": 760,
            "bytes": 63996
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/buildreap/1c6b106c248c23a49a8afe82c8012d1a956d970f/docs/screenshots/buildreap-tui.png"
      },
      {
        "id": "buildreap-html-report-dark",
        "kind": "image",
        "width": 1440,
        "height": 1180,
        "bg": "#181c23",
        "avif": [
          {
            "src": "assets/screenshots/buildreap/buildreap-html-report-dark-640.avif",
            "w": 640,
            "h": 524,
            "bytes": 17145
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-html-report-dark-1280.avif",
            "w": 1280,
            "h": 1048,
            "bytes": 50370
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-html-report-dark-1440.avif",
            "w": 1440,
            "h": 1180,
            "bytes": 44565
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/buildreap/buildreap-html-report-dark-640.webp",
            "w": 640,
            "h": 524,
            "bytes": 26700
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-html-report-dark-1280.webp",
            "w": 1280,
            "h": 1048,
            "bytes": 87582
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-html-report-dark-1440.webp",
            "w": 1440,
            "h": 1180,
            "bytes": 104000
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/buildreap/1c6b106c248c23a49a8afe82c8012d1a956d970f/docs/screenshots/buildreap-html-report-dark.png"
      },
      {
        "id": "buildreap-html-report",
        "kind": "image",
        "width": 1440,
        "height": 1180,
        "bg": "#fbfcfd",
        "avif": [
          {
            "src": "assets/screenshots/buildreap/buildreap-html-report-640.avif",
            "w": 640,
            "h": 524,
            "bytes": 17745
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-html-report-1280.avif",
            "w": 1280,
            "h": 1048,
            "bytes": 52517
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-html-report-1440.avif",
            "w": 1440,
            "h": 1180,
            "bytes": 47709
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/buildreap/buildreap-html-report-640.webp",
            "w": 640,
            "h": 524,
            "bytes": 27836
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-html-report-1280.webp",
            "w": 1280,
            "h": 1048,
            "bytes": 90802
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-html-report-1440.webp",
            "w": 1440,
            "h": 1180,
            "bytes": 108866
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/buildreap/1c6b106c248c23a49a8afe82c8012d1a956d970f/docs/screenshots/buildreap-html-report.png"
      }
    ]
  },
  "clipaegis": {
    "demo": null,
    "shots": [
      {
        "id": "clipaegis-07-vault-dark-mode",
        "kind": "image",
        "width": 1360,
        "height": 840,
        "bg": "#121419",
        "avif": [
          {
            "src": "assets/screenshots/clipaegis/07-vault-dark-mode-640.avif",
            "w": 640,
            "h": 396,
            "bytes": 14806
          },
          {
            "src": "assets/screenshots/clipaegis/07-vault-dark-mode-1280.avif",
            "w": 1280,
            "h": 790,
            "bytes": 42648
          },
          {
            "src": "assets/screenshots/clipaegis/07-vault-dark-mode-1360.avif",
            "w": 1360,
            "h": 840,
            "bytes": 28871
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/clipaegis/07-vault-dark-mode-640.webp",
            "w": 640,
            "h": 396,
            "bytes": 19580
          },
          {
            "src": "assets/screenshots/clipaegis/07-vault-dark-mode-1280.webp",
            "w": 1280,
            "h": 790,
            "bytes": 58666
          },
          {
            "src": "assets/screenshots/clipaegis/07-vault-dark-mode-1360.webp",
            "w": 1360,
            "h": 840,
            "bytes": 63956
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/clipaegis/8cc177ae353bd1808bc5de60f484ef1bda6cdcdd/docs/screenshots/07-vault-dark-mode.png"
      },
      {
        "id": "clipaegis-01-vault-overview-en",
        "kind": "image",
        "width": 1360,
        "height": 840,
        "bg": "#f9fbfc",
        "avif": [
          {
            "src": "assets/screenshots/clipaegis/01-vault-overview-en-640.avif",
            "w": 640,
            "h": 396,
            "bytes": 14572
          },
          {
            "src": "assets/screenshots/clipaegis/01-vault-overview-en-1280.avif",
            "w": 1280,
            "h": 790,
            "bytes": 41805
          },
          {
            "src": "assets/screenshots/clipaegis/01-vault-overview-en-1360.avif",
            "w": 1360,
            "h": 840,
            "bytes": 31367
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/clipaegis/01-vault-overview-en-640.webp",
            "w": 640,
            "h": 396,
            "bytes": 18444
          },
          {
            "src": "assets/screenshots/clipaegis/01-vault-overview-en-1280.webp",
            "w": 1280,
            "h": 790,
            "bytes": 55490
          },
          {
            "src": "assets/screenshots/clipaegis/01-vault-overview-en-1360.webp",
            "w": 1360,
            "h": 840,
            "bytes": 61918
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/clipaegis/8cc177ae353bd1808bc5de60f484ef1bda6cdcdd/docs/screenshots/01-vault-overview-en.png"
      },
      {
        "id": "clipaegis-04-arabic-rtl-vault",
        "kind": "image",
        "width": 1360,
        "height": 840,
        "bg": "#fdfdfe",
        "avif": [
          {
            "src": "assets/screenshots/clipaegis/04-arabic-rtl-vault-640.avif",
            "w": 640,
            "h": 396,
            "bytes": 10190
          },
          {
            "src": "assets/screenshots/clipaegis/04-arabic-rtl-vault-1280.avif",
            "w": 1280,
            "h": 790,
            "bytes": 27745
          },
          {
            "src": "assets/screenshots/clipaegis/04-arabic-rtl-vault-1360.avif",
            "w": 1360,
            "h": 840,
            "bytes": 22363
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/clipaegis/04-arabic-rtl-vault-640.webp",
            "w": 640,
            "h": 396,
            "bytes": 13286
          },
          {
            "src": "assets/screenshots/clipaegis/04-arabic-rtl-vault-1280.webp",
            "w": 1280,
            "h": 790,
            "bytes": 37308
          },
          {
            "src": "assets/screenshots/clipaegis/04-arabic-rtl-vault-1360.webp",
            "w": 1360,
            "h": 840,
            "bytes": 40668
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/clipaegis/8cc177ae353bd1808bc5de60f484ef1bda6cdcdd/docs/screenshots/04-arabic-rtl-vault.png"
      },
      {
        "id": "clipaegis-06-live-secret-blocked",
        "kind": "image",
        "width": 1024,
        "height": 655,
        "bg": "#090e17",
        "avif": [
          {
            "src": "assets/screenshots/clipaegis/06-live-secret-blocked-640.avif",
            "w": 640,
            "h": 410,
            "bytes": 13340
          },
          {
            "src": "assets/screenshots/clipaegis/06-live-secret-blocked-1024.avif",
            "w": 1024,
            "h": 656,
            "bytes": 28095
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/clipaegis/06-live-secret-blocked-640.webp",
            "w": 640,
            "h": 410,
            "bytes": 19148
          },
          {
            "src": "assets/screenshots/clipaegis/06-live-secret-blocked-1024.webp",
            "w": 1024,
            "h": 656,
            "bytes": 40106
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/clipaegis/8cc177ae353bd1808bc5de60f484ef1bda6cdcdd/docs/screenshots/06-live-secret-blocked.png"
      },
      {
        "id": "clipaegis-02-secret-firewall-redactor",
        "kind": "image",
        "width": 1360,
        "height": 840,
        "bg": "#121a28",
        "avif": [
          {
            "src": "assets/screenshots/clipaegis/02-secret-firewall-redactor-640.avif",
            "w": 640,
            "h": 396,
            "bytes": 21117
          },
          {
            "src": "assets/screenshots/clipaegis/02-secret-firewall-redactor-1280.avif",
            "w": 1280,
            "h": 790,
            "bytes": 67441
          },
          {
            "src": "assets/screenshots/clipaegis/02-secret-firewall-redactor-1360.avif",
            "w": 1360,
            "h": 840,
            "bytes": 46254
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/clipaegis/02-secret-firewall-redactor-640.webp",
            "w": 640,
            "h": 396,
            "bytes": 30820
          },
          {
            "src": "assets/screenshots/clipaegis/02-secret-firewall-redactor-1280.webp",
            "w": 1280,
            "h": 790,
            "bytes": 93960
          },
          {
            "src": "assets/screenshots/clipaegis/02-secret-firewall-redactor-1360.webp",
            "w": 1360,
            "h": 840,
            "bytes": 98228
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/clipaegis/8cc177ae353bd1808bc5de60f484ef1bda6cdcdd/docs/screenshots/02-secret-firewall-redactor.png"
      },
      {
        "id": "clipaegis-03-offline-ocr-vault",
        "kind": "image",
        "width": 1360,
        "height": 840,
        "bg": "#090e17",
        "avif": [
          {
            "src": "assets/screenshots/clipaegis/03-offline-ocr-vault-640.avif",
            "w": 640,
            "h": 396,
            "bytes": 14687
          },
          {
            "src": "assets/screenshots/clipaegis/03-offline-ocr-vault-1280.avif",
            "w": 1280,
            "h": 790,
            "bytes": 41751
          },
          {
            "src": "assets/screenshots/clipaegis/03-offline-ocr-vault-1360.avif",
            "w": 1360,
            "h": 840,
            "bytes": 32246
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/clipaegis/03-offline-ocr-vault-640.webp",
            "w": 640,
            "h": 396,
            "bytes": 21172
          },
          {
            "src": "assets/screenshots/clipaegis/03-offline-ocr-vault-1280.webp",
            "w": 1280,
            "h": 790,
            "bytes": 62248
          },
          {
            "src": "assets/screenshots/clipaegis/03-offline-ocr-vault-1360.webp",
            "w": 1360,
            "h": 840,
            "bytes": 65878
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/clipaegis/8cc177ae353bd1808bc5de60f484ef1bda6cdcdd/docs/screenshots/03-offline-ocr-vault.png"
      },
      {
        "id": "clipaegis-05-quick-popup-incognito",
        "kind": "image",
        "width": 1360,
        "height": 840,
        "bg": "#090e17",
        "avif": [
          {
            "src": "assets/screenshots/clipaegis/05-quick-popup-incognito-640.avif",
            "w": 640,
            "h": 396,
            "bytes": 13150
          },
          {
            "src": "assets/screenshots/clipaegis/05-quick-popup-incognito-1280.avif",
            "w": 1280,
            "h": 790,
            "bytes": 36872
          },
          {
            "src": "assets/screenshots/clipaegis/05-quick-popup-incognito-1360.avif",
            "w": 1360,
            "h": 840,
            "bytes": 28030
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/clipaegis/05-quick-popup-incognito-640.webp",
            "w": 640,
            "h": 396,
            "bytes": 18876
          },
          {
            "src": "assets/screenshots/clipaegis/05-quick-popup-incognito-1280.webp",
            "w": 1280,
            "h": 790,
            "bytes": 55760
          },
          {
            "src": "assets/screenshots/clipaegis/05-quick-popup-incognito-1360.webp",
            "w": 1360,
            "h": 840,
            "bytes": 59770
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/clipaegis/8cc177ae353bd1808bc5de60f484ef1bda6cdcdd/docs/screenshots/05-quick-popup-incognito.png"
      }
    ]
  },
  "agentscrub": {
    "demo": null,
    "shots": [
      {
        "id": "agentscrub-stats",
        "kind": "image",
        "width": 1960,
        "height": 823,
        "bg": "#0d1017",
        "avif": [
          {
            "src": "assets/screenshots/agentscrub/agentscrub-stats-640.avif",
            "w": 640,
            "h": 268,
            "bytes": 7839
          },
          {
            "src": "assets/screenshots/agentscrub/agentscrub-stats-1280.avif",
            "w": 1280,
            "h": 538,
            "bytes": 17614
          },
          {
            "src": "assets/screenshots/agentscrub/agentscrub-stats-1920.avif",
            "w": 1920,
            "h": 806,
            "bytes": 29311
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/agentscrub/agentscrub-stats-640.webp",
            "w": 640,
            "h": 268,
            "bytes": 10972
          },
          {
            "src": "assets/screenshots/agentscrub/agentscrub-stats-1280.webp",
            "w": 1280,
            "h": 538,
            "bytes": 29824
          },
          {
            "src": "assets/screenshots/agentscrub/agentscrub-stats-1920.webp",
            "w": 1920,
            "h": 806,
            "bytes": 48612
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/agentscrub/3ae75804e3679d1d6ad17589a4a5b9e631998cf2/docs/screenshots/agentscrub-stats.png"
      }
    ]
  },
  "projmedic": {
    "demo": null,
    "shots": [
      {
        "id": "projmedic-gui-dark",
        "kind": "image",
        "width": 1240,
        "height": 800,
        "bg": "#181b22",
        "avif": [
          {
            "src": "assets/screenshots/projmedic/projmedic-gui-dark-640.avif",
            "w": 640,
            "h": 412,
            "bytes": 11044
          },
          {
            "src": "assets/screenshots/projmedic/projmedic-gui-dark-1240.avif",
            "w": 1240,
            "h": 800,
            "bytes": 17560
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/projmedic/projmedic-gui-dark-640.webp",
            "w": 640,
            "h": 412,
            "bytes": 14384
          },
          {
            "src": "assets/screenshots/projmedic/projmedic-gui-dark-1240.webp",
            "w": 1240,
            "h": 800,
            "bytes": 38600
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/projmedic/ba005a7646da2c8e7bc5086bf59fef2bc483bd60/docs/screenshots/projmedic-gui-dark.png"
      },
      {
        "id": "projmedic-gui-light",
        "kind": "image",
        "width": 1240,
        "height": 800,
        "bg": "#fbfcfd",
        "avif": [
          {
            "src": "assets/screenshots/projmedic/projmedic-gui-light-640.avif",
            "w": 640,
            "h": 412,
            "bytes": 10625
          },
          {
            "src": "assets/screenshots/projmedic/projmedic-gui-light-1240.avif",
            "w": 1240,
            "h": 800,
            "bytes": 19371
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/projmedic/projmedic-gui-light-640.webp",
            "w": 640,
            "h": 412,
            "bytes": 13390
          },
          {
            "src": "assets/screenshots/projmedic/projmedic-gui-light-1240.webp",
            "w": 1240,
            "h": 800,
            "bytes": 37838
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/projmedic/ba005a7646da2c8e7bc5086bf59fef2bc483bd60/docs/screenshots/projmedic-gui-light.png"
      },
      {
        "id": "projmedic-gui-arabic-rtl",
        "kind": "image",
        "width": 1240,
        "height": 800,
        "bg": "#fbfcfd",
        "avif": [
          {
            "src": "assets/screenshots/projmedic/projmedic-gui-arabic-rtl-640.avif",
            "w": 640,
            "h": 412,
            "bytes": 9112
          },
          {
            "src": "assets/screenshots/projmedic/projmedic-gui-arabic-rtl-1240.avif",
            "w": 1240,
            "h": 800,
            "bytes": 18364
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/projmedic/projmedic-gui-arabic-rtl-640.webp",
            "w": 640,
            "h": 412,
            "bytes": 12860
          },
          {
            "src": "assets/screenshots/projmedic/projmedic-gui-arabic-rtl-1240.webp",
            "w": 1240,
            "h": 800,
            "bytes": 34638
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/projmedic/ba005a7646da2c8e7bc5086bf59fef2bc483bd60/docs/screenshots/projmedic-gui-arabic-rtl.png"
      },
      {
        "id": "projmedic-html-report",
        "kind": "image",
        "width": 1280,
        "height": 2087,
        "tall": true,
        "bg": "#fbfcfd",
        "avif": [
          {
            "src": "assets/screenshots/projmedic/projmedic-html-report-640.avif",
            "w": 640,
            "h": 1044,
            "bytes": 33260
          },
          {
            "src": "assets/screenshots/projmedic/projmedic-html-report-1280.avif",
            "w": 1280,
            "h": 2088,
            "bytes": 90750
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/projmedic/projmedic-html-report-640.webp",
            "w": 640,
            "h": 1044,
            "bytes": 53904
          },
          {
            "src": "assets/screenshots/projmedic/projmedic-html-report-1280.webp",
            "w": 1280,
            "h": 2088,
            "bytes": 168336
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/projmedic/ba005a7646da2c8e7bc5086bf59fef2bc483bd60/docs/screenshots/projmedic-html-report.png"
      }
    ]
  },
  "persistwatch": {
    "demo": null,
    "shots": [
      {
        "id": "persistwatch-tui",
        "kind": "image",
        "width": 1120,
        "height": 710,
        "bg": "#12141a",
        "avif": [
          {
            "src": "assets/screenshots/persistwatch/persistwatch-tui-640.avif",
            "w": 640,
            "h": 406,
            "bytes": 27778
          },
          {
            "src": "assets/screenshots/persistwatch/persistwatch-tui-1120.avif",
            "w": 1120,
            "h": 710,
            "bytes": 45609
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/persistwatch/persistwatch-tui-640.webp",
            "w": 640,
            "h": 406,
            "bytes": 39632
          },
          {
            "src": "assets/screenshots/persistwatch/persistwatch-tui-1120.webp",
            "w": 1120,
            "h": 710,
            "bytes": 97158
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/persistwatch/34d44f9a69abf81e3a6efb04a1e890ba500316b3/docs/screenshots/persistwatch-tui.png"
      },
      {
        "id": "persistwatch-html-dark",
        "kind": "image",
        "width": 1440,
        "height": 2350,
        "tall": true,
        "bg": "#181b22",
        "avif": [
          {
            "src": "assets/screenshots/persistwatch/persistwatch-html-dark-640.avif",
            "w": 640,
            "h": 1044,
            "bytes": 34980
          },
          {
            "src": "assets/screenshots/persistwatch/persistwatch-html-dark-1280.avif",
            "w": 1280,
            "h": 2088,
            "bytes": 127011
          },
          {
            "src": "assets/screenshots/persistwatch/persistwatch-html-dark-1440.avif",
            "w": 1440,
            "h": 2350,
            "bytes": 85406
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/persistwatch/persistwatch-html-dark-640.webp",
            "w": 640,
            "h": 1044,
            "bytes": 53956
          },
          {
            "src": "assets/screenshots/persistwatch/persistwatch-html-dark-1280.webp",
            "w": 1280,
            "h": 2088,
            "bytes": 195284
          },
          {
            "src": "assets/screenshots/persistwatch/persistwatch-html-dark-1440.webp",
            "w": 1440,
            "h": 2350,
            "bytes": 233760
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/persistwatch/34d44f9a69abf81e3a6efb04a1e890ba500316b3/docs/screenshots/persistwatch-html-dark.png"
      },
      {
        "id": "persistwatch-html-light",
        "kind": "image",
        "width": 1440,
        "height": 2350,
        "tall": true,
        "bg": "#fcfdfe",
        "avif": [
          {
            "src": "assets/screenshots/persistwatch/persistwatch-html-light-640.avif",
            "w": 640,
            "h": 1044,
            "bytes": 39365
          },
          {
            "src": "assets/screenshots/persistwatch/persistwatch-html-light-1280.avif",
            "w": 1280,
            "h": 2088,
            "bytes": 117475
          },
          {
            "src": "assets/screenshots/persistwatch/persistwatch-html-light-1440.avif",
            "w": 1440,
            "h": 2350,
            "bytes": 102557
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/persistwatch/persistwatch-html-light-640.webp",
            "w": 640,
            "h": 1044,
            "bytes": 58564
          },
          {
            "src": "assets/screenshots/persistwatch/persistwatch-html-light-1280.webp",
            "w": 1280,
            "h": 2088,
            "bytes": 207242
          },
          {
            "src": "assets/screenshots/persistwatch/persistwatch-html-light-1440.webp",
            "w": 1440,
            "h": 2350,
            "bytes": 249188
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/persistwatch/34d44f9a69abf81e3a6efb04a1e890ba500316b3/docs/screenshots/persistwatch-html-light.png"
      }
    ]
  },
  "netledger": {
    "demo": null,
    "shots": [
      {
        "id": "netledger-tui",
        "kind": "image",
        "width": 1200,
        "height": 760,
        "bg": "#121419",
        "avif": [
          {
            "src": "assets/screenshots/netledger/netledger-tui-640.avif",
            "w": 640,
            "h": 406,
            "bytes": 20104
          },
          {
            "src": "assets/screenshots/netledger/netledger-tui-1200.avif",
            "w": 1200,
            "h": 760,
            "bytes": 43547
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/netledger/netledger-tui-640.webp",
            "w": 640,
            "h": 406,
            "bytes": 29022
          },
          {
            "src": "assets/screenshots/netledger/netledger-tui-1200.webp",
            "w": 1200,
            "h": 760,
            "bytes": 78484
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/netledger/6d3572cffcfc45f62ed63365853a9593fe8320d7/docs/screenshots/netledger-tui.png"
      }
    ]
  },
  "installdiff": {
    "demo": null,
    "shots": [
      {
        "id": "installdiff-cli",
        "kind": "image",
        "width": 1180,
        "height": 2129,
        "bg": "#0d1017",
        "avif": [
          {
            "src": "assets/screenshots/installdiff/installdiff-cli-640.avif",
            "w": 640,
            "h": 1154,
            "bytes": 36334
          },
          {
            "src": "assets/screenshots/installdiff/installdiff-cli-1180.avif",
            "w": 1180,
            "h": 2130,
            "bytes": 94108
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/installdiff/installdiff-cli-640.webp",
            "w": 640,
            "h": 1154,
            "bytes": 50852
          },
          {
            "src": "assets/screenshots/installdiff/installdiff-cli-1180.webp",
            "w": 1180,
            "h": 2130,
            "bytes": 142034
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/installdiff/77f54027a445d51a39b4424ec92124044f0de242/docs/screenshots/installdiff-cli.png"
      },
      {
        "id": "installdiff-html-dark",
        "kind": "image",
        "width": 1280,
        "height": 3231,
        "tall": true,
        "bg": "#121925",
        "avif": [
          {
            "src": "assets/screenshots/installdiff/installdiff-html-dark-640.avif",
            "w": 640,
            "h": 1616,
            "bytes": 35070
          },
          {
            "src": "assets/screenshots/installdiff/installdiff-html-dark-1280.avif",
            "w": 1280,
            "h": 3232,
            "bytes": 92163
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/installdiff/installdiff-html-dark-640.webp",
            "w": 640,
            "h": 1616,
            "bytes": 59562
          },
          {
            "src": "assets/screenshots/installdiff/installdiff-html-dark-1280.webp",
            "w": 1280,
            "h": 3232,
            "bytes": 185242
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/installdiff/77f54027a445d51a39b4424ec92124044f0de242/docs/screenshots/installdiff-html-dark.png"
      },
      {
        "id": "installdiff-html-light",
        "kind": "image",
        "width": 1280,
        "height": 3231,
        "tall": true,
        "bg": "#fbfcfd",
        "avif": [
          {
            "src": "assets/screenshots/installdiff/installdiff-html-light-640.avif",
            "w": 640,
            "h": 1616,
            "bytes": 35240
          },
          {
            "src": "assets/screenshots/installdiff/installdiff-html-light-1280.avif",
            "w": 1280,
            "h": 3232,
            "bytes": 93205
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/installdiff/installdiff-html-light-640.webp",
            "w": 640,
            "h": 1616,
            "bytes": 58486
          },
          {
            "src": "assets/screenshots/installdiff/installdiff-html-light-1280.webp",
            "w": 1280,
            "h": 3232,
            "bytes": 183610
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/installdiff/77f54027a445d51a39b4424ec92124044f0de242/docs/screenshots/installdiff-html-light.png"
      }
    ]
  }
};

export const AGENTSCRUB_TRANSCRIPT = {
  "id": "agentscrub-transcript",
  "kind": "transcript",
  "source": {
    "repo": "byahmadammar/agentscrub",
    "commit": "3ae75804e3679d1d6ad17589a4a5b9e631998cf2",
    "url": "https://github.com/byahmadammar/agentscrub/blob/3ae75804e3679d1d6ad17589a4a5b9e631998cf2/README.md#real-world-example--aegis-native-terminal-report"
  },
  "command": "agentscrub --stats --summary-footer",
  "context": {
    "en": "Piping a noisy 248-line build log (containing 100 `\\r` progress frames, 40 Braille spinner lines, 200 timestamped worker logs, 604 ANSI escape codes, an OpenAI key, a PostgreSQL URL password, and a Rust compiler error) through `agentscrub --stats --summary-footer`:",
    "ar": "عند تمرير سجل بناء صاخب مكوّن من **248 سطراً** عبر الأمر `agentscrub --stats --summary-footer`:"
  },
  "stdoutLabel": "Scrubbed stdout (sent to your coding agent)",
  "stdout": "Downloading registry index [==========] 100%\n⠏ Building workspace (7.8s)\n2026-12-25T10:00:01Z INFO worker=1 compiled crate unit in 11ms\n  ... [195 similar lines collapsed]\n2026-12-25T10:03:17Z INFO worker=197 compiled crate unit in 57ms\n2026-12-25T10:03:18Z INFO worker=198 compiled crate unit in 58ms\n2026-12-25T10:03:19Z INFO worker=199 compiled crate unit in 59ms\n2026-12-25T10:03:20Z INFO worker=200 compiled crate unit in 10ms\nOPENAI_API_KEY=[REDACTED:OPENAI_KEY]\nDATABASE_URL=postgres://admin:[REDACTED:URL_CREDENTIALS]@db.internal:5432/prod\nerror[E0382]: borrow of moved value: `payload`\n  --> src/worker.rs:42:18\n   |\n42 |     send(payload);\n   |          ^^^^^^^ value used here after move\n[AgentScrub: 248 -> 15 lines | ~9,908 -> ~290 tokens (-97.1%) | 2 secret(s) redacted]",
  "stderrLabel": "Aegis Native report printed to stderr (never pollutes piped stdout, auto-disables ANSI on non-TTYs or --no-color)",
  "stderr": "AgentScrub Report\n  ──────────────────────────────────────────────────────\n  Metric       Input        Output       Saved   Savings\n  Lines:         248  ->        15        -233     94.0%\n  Bytes:      21,524  ->       701     -20,823     96.7%\n  Tokens~:     9,908  ->       290      -9,618     97.1%\n  ──────────────────────────────────────────────────────\n  Stages:   ANSI 604  ·  Progress 139  ·  Dedup 194  ·  ErrorCtx 10\n  Secrets:  2 redacted  (OPENAI_KEY=1, URL_CREDENTIALS=1)\n  Elapsed:  0.84 ms  ·  estimator: bpe-approx",
  "audit": "AgentScrub Audit  ·  3 secret(s) detected\n  ──────────────────────────────────────────────────────\n    Line  Rule                Placeholder\n      14  OPENAI_KEY          [REDACTED:OPENAI_KEY]\n      29  URL_CREDENTIALS     [REDACTED:URL_CREDENTIALS]\n      87  PEM_PRIVATE_KEY     [REDACTED:PEM_PRIVATE_KEY]",
  "examples": [
    {
      "title": "Pipe any noisy command directly",
      "commands": "cargo test --color=always 2>&1 | agentscrub --stats\nnpm run build 2>&1 | agentscrub --preset aggressive --summary-footer\npytest -vv 2>&1 | agentscrub --max-lines 120 --stats --no-color"
    },
    {
      "title": "Wrap a command cross-platform (`exec`) — preserves exit code!",
      "commands": "agentscrub exec --stats -- cargo test --color=always\nagentscrub exec --preset aggressive --max-lines 150 -- npm test"
    },
    {
      "title": "Audit logs for leaked secrets in CI (`audit`)",
      "commands": "agentscrub audit --fail-on-secrets build.log\nagentscrub audit --no-color -o audit-report.txt build.log\ncat transcript.log | agentscrub audit --json"
    }
  ]
};
// @generated:end

/** Explicit short aliases so templates and scripts can use concise repo/role paths. */
export const MEDIA_ALIASES = {
  // AegisFiles
  "aegisfiles/demo": "aegisfiles-demo",
  "aegisfiles/workspace-dark-en": "aegisfiles-06-live-v132-workspace-dark-en",
  "aegisfiles/workspace-en": "aegisfiles-06-live-v132-workspace-dark-en",
  "aegisfiles/dark-en": "aegisfiles-06-live-v132-workspace-dark-en",
  "aegisfiles/06": "aegisfiles-06-live-v132-workspace-dark-en",
  "aegisfiles/arabic-rtl-dark": "aegisfiles-07-live-v132-arabic-rtl-dark",
  "aegisfiles/arabic-rtl": "aegisfiles-07-live-v132-arabic-rtl-dark",
  "aegisfiles/rtl-dark": "aegisfiles-07-live-v132-arabic-rtl-dark",
  "aegisfiles/07": "aegisfiles-07-live-v132-arabic-rtl-dark",
  "aegisfiles/splash": "aegisfiles-08-aegis-native-splash-v133",
  "aegisfiles/splash-v133": "aegisfiles-08-aegis-native-splash-v133",
  "aegisfiles/08": "aegisfiles-08-aegis-native-splash-v133",
  "aegisfiles/dual-pane-dark": "aegisfiles-05-real-archive-opened-dual-pane-dark",
  "aegisfiles/archive-dual-pane": "aegisfiles-05-real-archive-opened-dual-pane-dark",
  "aegisfiles/05": "aegisfiles-05-real-archive-opened-dual-pane-dark",
  "aegisfiles/search-everything": "aegisfiles-03-live-ui-search-everything",
  "aegisfiles/03": "aegisfiles-03-live-ui-search-everything",
  "aegisfiles/search-fallback": "aegisfiles-04-live-ui-search-native-fallback",
  "aegisfiles/search-native-fallback": "aegisfiles-04-live-ui-search-native-fallback",
  "aegisfiles/04": "aegisfiles-04-live-ui-search-native-fallback",
  "aegisfiles/arabic-settings": "aegisfiles-01-arabic-settings-multiline-cards",
  "aegisfiles/settings-arabic": "aegisfiles-01-arabic-settings-multiline-cards",
  "aegisfiles/01": "aegisfiles-01-arabic-settings-multiline-cards",

  // BuildReap
  "buildreap/gui-dark": "buildreap-gui-dark",
  "buildreap/dark": "buildreap-gui-dark",
  "buildreap/gui-dashboard": "buildreap-gui-dashboard",
  "buildreap/dashboard": "buildreap-gui-dashboard",
  "buildreap/gui-light": "buildreap-gui-dashboard",
  "buildreap/light": "buildreap-gui-dashboard",
  "buildreap/gui-arabic": "buildreap-gui-arabic",
  "buildreap/arabic": "buildreap-gui-arabic",
  "buildreap/arabic-rtl": "buildreap-gui-arabic",
  "buildreap/gui-ai-models": "buildreap-gui-ai-models",
  "buildreap/ai-models": "buildreap-gui-ai-models",
  "buildreap/gui-dryrun-modal": "buildreap-gui-dryrun-modal",
  "buildreap/dryrun-modal": "buildreap-gui-dryrun-modal",
  "buildreap/dryrun": "buildreap-gui-dryrun-modal",
  "buildreap/tui": "buildreap-tui",
  "buildreap/html-report-dark": "buildreap-html-report-dark",
  "buildreap/html-dark": "buildreap-html-report-dark",
  "buildreap/report-dark": "buildreap-html-report-dark",
  "buildreap/html-report": "buildreap-html-report",
  "buildreap/html-report-light": "buildreap-html-report",
  "buildreap/html-light": "buildreap-html-report",
  "buildreap/report-light": "buildreap-html-report",

  // ClipAegis
  "clipaegis/vault-dark": "clipaegis-07-vault-dark-mode",
  "clipaegis/vault-dark-mode": "clipaegis-07-vault-dark-mode",
  "clipaegis/dark": "clipaegis-07-vault-dark-mode",
  "clipaegis/07": "clipaegis-07-vault-dark-mode",
  "clipaegis/vault-en": "clipaegis-01-vault-overview-en",
  "clipaegis/vault-light": "clipaegis-01-vault-overview-en",
  "clipaegis/vault-overview-en": "clipaegis-01-vault-overview-en",
  "clipaegis/light": "clipaegis-01-vault-overview-en",
  "clipaegis/01": "clipaegis-01-vault-overview-en",
  "clipaegis/arabic-rtl": "clipaegis-04-arabic-rtl-vault",
  "clipaegis/arabic-rtl-vault": "clipaegis-04-arabic-rtl-vault",
  "clipaegis/vault-ar": "clipaegis-04-arabic-rtl-vault",
  "clipaegis/04": "clipaegis-04-arabic-rtl-vault",
  "clipaegis/secret-blocked": "clipaegis-06-live-secret-blocked",
  "clipaegis/live-secret-blocked": "clipaegis-06-live-secret-blocked",
  "clipaegis/06": "clipaegis-06-live-secret-blocked",
  "clipaegis/secret-firewall": "clipaegis-02-secret-firewall-redactor",
  "clipaegis/redactor": "clipaegis-02-secret-firewall-redactor",
  "clipaegis/secret-firewall-redactor": "clipaegis-02-secret-firewall-redactor",
  "clipaegis/02": "clipaegis-02-secret-firewall-redactor",
  "clipaegis/offline-ocr": "clipaegis-03-offline-ocr-vault",
  "clipaegis/ocr": "clipaegis-03-offline-ocr-vault",
  "clipaegis/offline-ocr-vault": "clipaegis-03-offline-ocr-vault",
  "clipaegis/03": "clipaegis-03-offline-ocr-vault",
  "clipaegis/quick-popup": "clipaegis-05-quick-popup-incognito",
  "clipaegis/incognito": "clipaegis-05-quick-popup-incognito",
  "clipaegis/quick-popup-incognito": "clipaegis-05-quick-popup-incognito",
  "clipaegis/05": "clipaegis-05-quick-popup-incognito",

  // AgentScrub
  "agentscrub/stats": "agentscrub-stats",

  // ProjMedic
  "projmedic/gui-dark": "projmedic-gui-dark",
  "projmedic/dark": "projmedic-gui-dark",
  "projmedic/gui-light": "projmedic-gui-light",
  "projmedic/light": "projmedic-gui-light",
  "projmedic/gui-arabic": "projmedic-gui-arabic-rtl",
  "projmedic/gui-arabic-rtl": "projmedic-gui-arabic-rtl",
  "projmedic/arabic-rtl": "projmedic-gui-arabic-rtl",
  "projmedic/arabic": "projmedic-gui-arabic-rtl",
  "projmedic/html-report": "projmedic-html-report",
  "projmedic/html": "projmedic-html-report",
  "projmedic/report": "projmedic-html-report",

  // PersistWatch
  "persistwatch/tui": "persistwatch-tui",
  "persistwatch/html-dark": "persistwatch-html-dark",
  "persistwatch/report-dark": "persistwatch-html-dark",
  "persistwatch/html-light": "persistwatch-html-light",
  "persistwatch/report-light": "persistwatch-html-light",

  // NetLedger
  "netledger/tui": "netledger-tui",

  // InstallDiff
  "installdiff/cli": "installdiff-cli",
  "installdiff/html-dark": "installdiff-html-dark",
  "installdiff/report-dark": "installdiff-html-dark",
  "installdiff/html-light": "installdiff-html-light",
  "installdiff/report-light": "installdiff-html-light",
};

/** Per-project media with captions merged in: { aegisfiles: { demo, shots[] }, buildreap: { demo: null, shots[] }, ... } */
export const MEDIA = Object.fromEntries(
  Object.entries(MEDIA_FILES).map(([slug, { demo, shots }]) => [
    slug,
    {
      demo: demo ? { ...demo, ...RAW_CAPTIONS[demo.id] } : null,
      shots: (shots || []).map((s) => ({ ...s, ...RAW_CAPTIONS[s.id] })),
    },
  ])
);

/**
 * Lookup media item by canonical id ("buildreap-gui-dark"), short repo/role alias
 * ("buildreap/gui-dark", "clipaegis/vault-dark", "projmedic/gui-arabic", "persistwatch/tui",
 * "netledger/tui", "installdiff/cli", "agentscrub/stats", "aegisfiles/demo"), or legacy
 * double-prefixed id ("buildreap-buildreap-gui-dashboard").
 */
export function getMedia(rawId) {
  if (!rawId) return null;
  let key = String(rawId).trim().toLowerCase().replace(/_/g, "-");
  if (MEDIA_ALIASES[key]) key = MEDIA_ALIASES[key];

  for (const p of Object.values(MEDIA)) {
    if (p.demo && p.demo.id === key) return p.demo;
    const hit = p.shots.find((s) => s.id === key);
    if (hit) return hit;
  }

  for (const [repo, p] of Object.entries(MEDIA)) {
    let rest = null;
    if (key.startsWith(`${repo}/${repo}-`)) rest = key.slice(repo.length * 2 + 2);
    else if (key.startsWith(`${repo}-${repo}-`)) rest = key.slice(repo.length * 2 + 2);
    else if (key.startsWith(`${repo}/`)) rest = key.slice(repo.length + 1);
    else if (key.startsWith(`${repo}-`)) rest = key.slice(repo.length + 1);
    if (!rest) continue;

    const slashAlias = MEDIA_ALIASES[`${repo}/${rest}`];
    if (slashAlias) {
      const aliased = p.shots.find((s) => s.id === slashAlias) || (p.demo?.id === slashAlias ? p.demo : null);
      if (aliased) return aliased;
    }

    if (p.demo && (rest === "demo" || p.demo.id === `${repo}-${rest}`)) return p.demo;
    const exact =
      p.shots.find((s) => s.id === `${repo}-${rest}` || s.id === rest) ||
      p.shots.find((s) => s.id.endsWith(`-${rest}`));
    if (exact) return exact;
  }
  return null;
}

/**
 * Hand-authored alt + <=60ch captions keyed by canonical media id, with transparent fallback
 * lookup for short aliases ("clipaegis/vault-dark") and legacy double-prefixed ids.
 */
export const CAPTIONS = new Proxy(RAW_CAPTIONS, {
  get(target, prop, receiver) {
    if (typeof prop === "string" && !(prop in target)) {
      const item = getMedia(prop);
      if (item && item.id in target) return target[item.id];
    }
    return Reflect.get(target, prop, receiver);
  },
});

// ------------------------------------------------------------------ markup helpers
const esc = (v) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

/**
 * Build an asset URL. `prefix` is the path to the site root ("." from /, ".." from
 * /slug/ or /ar/, or BASE_PATH). `version` defaults to the build hash in the browser
 * and can be passed as "" at build time when scripts/build.mjs fingerprints HTML after.
 */
export function mediaUrl(rel, { prefix = ".", version = ASSET_VERSION } = {}) {
  const v = version && !version.startsWith("__") ? `?v=${version}` : "";
  return `${prefix.replace(/\/$/, "")}/${rel}${v}`;
}

const defaultSizesFor = (item) => `(min-width: 1248px) ${Math.min(item.width, 1200)}px, 100vw`;
const pick = (o, lang) => (o && typeof o === "object" ? o[lang] ?? o.en : o) || "";

/**
 * <picture> with AVIF + WebP srcsets, intrinsic width/height, lazy + async decoding.
 * opts: { prefix, version, lang, sizes, eager, className, imgClass, shotLang }
 * `eager: true` (hero/LCP only) switches to loading="eager" fetchpriority="high".
 */
export function renderPicture(item, opts = {}) {
  const resolved = typeof item === "string" ? getMedia(item) : item;
  if (!resolved) throw new Error(`Unknown media item: ${item}`);
  const {
    lang = "en",
    sizes = defaultSizesFor(resolved),
    eager = false,
    className = "",
    imgClass = "",
    shotLang = "",
  } = opts;
  const set = resolved.kind === "video" ? resolved.poster : resolved;
  const u = (rel) => mediaUrl(rel, opts);
  const srcset = (list) => list.map((c) => `${u(c.src)} ${c.w}w`).join(", ");
  const fallback = [...set.webp].reverse().find((c) => c.w <= 1280) || set.webp[0];
  const load = eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';
  return (
    `<picture${className ? ` class="${esc(className)}"` : ""}${shotLang ? ` data-shot-lang="${esc(shotLang)}"` : ""}>` +
    `<source type="image/avif" srcset="${srcset(set.avif)}" sizes="${esc(sizes)}">` +
    `<source type="image/webp" srcset="${srcset(set.webp)}" sizes="${esc(sizes)}">` +
    `<img${imgClass ? ` class="${esc(imgClass)}"` : ""} src="${u(fallback.src)}" alt="${esc(pick(resolved.alt, lang))}" width="${resolved.width}" height="${resolved.height}" ${load} decoding="async">` +
    `</picture>`
  );
}

/**
 * Muted looping demo video per the kinetics contract (#182/#186): no autoplay, no
 * controls; src/scripts/story.js plays it in view and pauses it in Calm / reduced motion.
 * The smaller of WebM/MP4 is listed first. Poster = 1280w-or-smaller WebP frame.
 * opts: { prefix, version, lang, className }
 */
export function renderVideo(item, opts = {}) {
  const resolved = typeof item === "string" ? getMedia(item) : item;
  if (!resolved) throw new Error(`Unknown media item: ${item}`);
  const { lang = "en", className = "" } = opts;
  const u = (rel) => mediaUrl(rel, opts);
  const poster = [...resolved.poster.webp].reverse().find((c) => c.w <= 1280) || resolved.poster.webp[0];
  const sources = [
    { type: "video/webm", ...resolved.webm },
    { type: "video/mp4", ...resolved.mp4 },
  ].sort((a, b) => a.bytes - b.bytes);
  return (
    `<video${className ? ` class="${esc(className)}"` : ""} data-inview muted loop playsinline preload="none" ` +
    `poster="${u(poster.src)}" width="${resolved.width}" height="${resolved.height}" aria-label="${esc(pick(resolved.alt, lang))}">` +
    sources.map((s) => `<source src="${u(s.src)}" type="${s.type}">`).join("") +
    `</video>`
  );
}

/**
 * <figure> wrapper with .media-frame (emitting `media-frame--tall` when `item.tall` is true)
 * and optional figcaption.
 * opts: renderPicture/renderVideo opts + { fold = false, reveal = false, shotLang = "", figureClass = "media-figure", frameClass = "", caption = true }
 */
export function renderFigure(item, opts = {}) {
  const resolved = typeof item === "string" ? getMedia(item) : item;
  if (!resolved) throw new Error(`Unknown media item: ${item}`);
  const {
    lang = "en",
    fold = false,
    reveal = false,
    shotLang = "",
    figureClass = "media-figure",
    frameClass = "",
    caption = true,
  } = opts;
  const innerOpts = { ...opts, shotLang: "" };
  const mediaHtml = resolved.kind === "video" ? renderVideo(resolved, innerOpts) : renderPicture(resolved, innerOpts);
  const frameClasses = ["media-frame", frameClass, resolved.tall ? "media-frame--tall" : ""].filter(Boolean).join(" ");
  const body = `<div class="${esc(frameClasses)}">${mediaHtml}</div>`;
  const capText = typeof caption === "string" ? caption : caption && resolved.caption ? pick(resolved.caption, lang) : "";
  const cap = capText ? `<figcaption data-media-caption="${esc(resolved.id)}">${esc(capText)}</figcaption>` : "";
  return (
    `<figure class="${esc(figureClass)}" data-media="${esc(resolved.id)}" data-kind="${resolved.kind}"` +
    `${resolved.tall ? ' data-tall="true"' : ""}` +
    `${shotLang ? ` data-shot-lang="${esc(shotLang)}"` : ""}` +
    `${fold ? " data-fold" : ""}${reveal ? " data-reveal" : ""}>${body}${cap}</figure>`
  );
}

const MEDIA_PLACEHOLDER_RE = /<!--\s*media:([A-Za-z0-9/_-]+)(?:\s+(\{[\s\S]*?\}))?\s*-->/g;

/**
 * Expand build-time HTML comments like:
 *   <!--media:buildreap/gui-dark {"fold":true,"eager":true,"caption":false}-->
 *   <!--media:aegisfiles/demo {"fold":false}-->
 * into renderFigure (default) or bare renderPicture/renderVideo (when {"figure":false}).
 * Supports {"arId":"buildreap/gui-arabic"} to swap item automatically when defaults.lang === "ar".
 */
export function expandMediaPlaceholders(html, defaults = {}) {
  return String(html).replace(MEDIA_PLACEHOLDER_RE, (full, rawId, rawJson) => {
    let parsed = {};
    if (rawJson) {
      try {
        parsed = JSON.parse(rawJson);
      } catch (err) {
        throw new Error(`Invalid JSON in media placeholder ${full}: ${err.message}`);
      }
    }
    const merged = { prefix: ".", version: "", lang: "en", ...defaults, ...parsed };
    const targetId = merged.lang === "ar" && merged.arId ? merged.arId : rawId;
    const item = getMedia(targetId);
    if (!item) {
      throw new Error(`Unknown media id "${targetId}" in placeholder ${full}`);
    }
    if (merged.figure === false) {
      return item.kind === "video" ? renderVideo(item, merged) : renderPicture(item, merged);
    }
    return renderFigure(item, merged);
  });
}
