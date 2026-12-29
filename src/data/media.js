// Real product media for the portfolio: screenshots and demo videos re-encoded from
// byahmadammar/{aegisfiles,buildreap,clipaegis}/docs/screenshots, plus the AgentScrub
// terminal transcript copied verbatim from its README.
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

export const CAPTIONS = {
  // ---------------------------------------------------------------- AegisFiles
  "aegisfiles-demo": {
    alt: {
      en: "AegisFiles v1.3.2 demo: dark workspace, dual-pane archive view, Everything search, local fallback search, and Arabic RTL.",
      ar: "عرض مسجّل لبرنامج AegisFiles v1.3.2: الواجهة الداكنة، وفتح الأرشيف في لوحتين، وبحث Everything، والبحث المحلي البديل، والواجهة العربية RTL.",
    },
    caption: {
      en: "Workspace, dual-pane archives, search, and Arabic RTL.",
      ar: "مساحة العمل، والأرشيف بلوحتين، والبحث، والعربية RTL.",
    },
  },
  "aegisfiles-06-live-v132-workspace-dark-en": {
    alt: {
      en: "AegisFiles v1.3.2 dark workspace in English showing three open tabs, breadcrumb path, Details file table with an Arabic filename, and preview pane.",
      ar: "واجهة AegisFiles v1.3.2 الداكنة بالإنجليزية مع ثلاثة تبويبات، ومسار المجلد، وجدول التفاصيل وبداخله ملف باسم عربي، ولوحة المعاينة.",
    },
    caption: {
      en: "v1.3.2 dark workspace in English with mixed Arabic files.",
      ar: "واجهة v1.3.2 الداكنة بالإنجليزية مع أسماء ملفات عربية.",
    },
  },
  "aegisfiles-07-live-v132-arabic-rtl-dark": {
    alt: {
      en: "AegisFiles v1.3.2 dark workspace in Arabic RTL: mirrored sidebar, toolbar, column headers, relative timestamps, and Arabic file names.",
      ar: "واجهة AegisFiles v1.3.2 الداكنة بالعربية RTL: الشريط الجانبي وشريط الأدوات والأعمدة والتوقيت وأسماء الملفات كلها بالعربية.",
    },
    caption: {
      en: "The same dark workspace mirrored in Arabic RTL.",
      ar: "نفس مساحة العمل الداكنة بالواجهة العربية RTL.",
    },
  },
  "aegisfiles-03-live-ui-search-everything": {
    alt: {
      en: "AegisFiles light theme in Arabic searching for 2026 via Everything IPC, returning 6 files with English, Arabic, and Japanese names.",
      ar: "بحث عن 2026 في AegisFiles بالثيم الفاتح عبر Everything، يعرض 6 ملفات بأسماء عربية وإنجليزية ويابانية.",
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
  "aegisfiles-01-arabic-settings-multiline-cards": {
    alt: {
      en: "AegisFiles Arabic RTL settings page in light theme showing Desktop and Dock options with multi-line Arabic descriptions, toggles, and dropdowns.",
      ar: "صفحة الإعدادات بالعربية RTL في الثيم الفاتح لخيارات سطح المكتب و Dock مع شروح متعددة الأسطر ومفاتيح تشغيل.",
    },
    caption: {
      en: "Arabic RTL settings cards with wrapped descriptions.",
      ar: "صفحة الإعدادات بالعربية RTL مع شروح كاملة داخل كل بطاقة.",
    },
  },

  // ----------------------------------------------------------------- BuildReap
  "buildreap-demo": {
    alt: {
      en: "BuildReap v1.1.0 demo: scan table, Biggest Wins and AI Models filters, SHA-256 dry-run dialog, and live switch to Arabic RTL.",
      ar: "عرض مسجّل لبرنامج BuildReap v1.1.0: جدول الفحص، وفلاتر Biggest Wins ونماذج AI، ونافذة خطة Dry-Run ببصمة SHA-256، والتبديل للعربية RTL.",
    },
    caption: {
      en: "Scan results, AI cache filters, SHA-256 dry run, Arabic UI.",
      ar: "نتائج الفحص، وفلاتر AI، وخطة Dry-Run، والواجهة العربية.",
    },
  },
  "buildreap-buildreap-gui-dashboard": {
    alt: {
      en: "BuildReap v1.1.0 desktop dashboard: 2.38 GiB safe reclaimable across Rust, Next.js, Python, Hugging Face, and LM Studio, with NTFS disk accounting in the Row Inspector.",
      ar: "لوحة BuildReap v1.1.0 الرئيسية: 2.38 GiB قابلة للاسترداد عبر مشاريع Rust و Next.js ونماذج Hugging Face و LM Studio، مع تفاصيل حساب مساحة NTFS في لوحة الفحص.",
    },
    caption: {
      en: "Dashboard with safety labels and NTFS disk accounting.",
      ar: "اللوحة الرئيسية مع تصنيف الأمان وحساب مساحة NTFS الفعلية.",
    },
  },
  "buildreap-buildreap-gui-biggest-wins": {
    alt: {
      en: "BuildReap Biggest Wins view ranking top items from #1 down by physical NTFS bytes and share percentage of reclaimable space.",
      ar: "عرض Biggest Wins في BuildReap يرتب أكبر العناصر حسب حجمها الفعلي على NTFS ونسبة كل عنصر من المساحة المستردة.",
    },
    caption: {
      en: "Biggest Wins ranks items by physical NTFS bytes on disk.",
      ar: "ترتيب أكبر العناصر حسب حجمها الفعلي على قرص NTFS.",
    },
  },
  "buildreap-buildreap-gui-ai-models": {
    alt: {
      en: "BuildReap AI Models & Caches filter showing stale Hugging Face and LM Studio model folders with their age and physical size.",
      ar: "فلتر نماذج AI والكاش في BuildReap يعرض مجلدات Hugging Face و LM Studio القديمة مع عمرها وحجمها الفعلي.",
    },
    caption: {
      en: "AI Models filter listing Hugging Face and LM Studio caches.",
      ar: "فلتر نماذج AI يعرض كاش Hugging Face و LM Studio المحلي.",
    },
  },
  "buildreap-buildreap-gui-dryrun-modal": {
    alt: {
      en: "Cryptographic Dry-Run Simulation modal showing the Plan SHA-256 hash, 8 verified targets totaling 2.38 GiB for Safe Recycle Bin, and active NTFS safety checks.",
      ar: "نافذة معاينة Dry-Run تعرض بصمة SHA-256 للخطة، و8 عناصر بحجم 2.38 GiB للنقل إلى سلة المحذوفات، وفحوصات حماية NTFS المفعّلة.",
    },
    caption: {
      en: "SHA-256 dry-run plan before moving 8 items to Recycle Bin.",
      ar: "خطة Dry-Run ببصمة SHA-256 قبل نقل 8 عناصر لسلة المحذوفات.",
    },
  },
  "buildreap-buildreap-gui-arabic": {
    alt: {
      en: "BuildReap v1.1.0 dashboard in Arabic RTL with translated totals, filters, safety tags, and NTFS inspector alongside Latin file paths and model names.",
      ar: "لوحة BuildReap v1.1.0 بالعربية RTL: الإجماليات والفلاتر وتصنيفات الأمان ولوحة الفحص بالعربية مع بقاء المسارات وأسماء النماذج بوضوح.",
    },
    caption: {
      en: "Live Arabic RTL toggle in the BuildReap desktop app.",
      ar: "واجهة سطح المكتب في BuildReap بالوضع العربي RTL الكامل.",
    },
  },
  "buildreap-buildreap-tui": {
    alt: {
      en: "BuildReap v1.1.0 ratatui terminal UI listing SAFE and REVIEW targets on the left and hardlink-deduped NTFS disk accounting with rebuild commands on the right.",
      ar: "واجهة الطرفية TUI في BuildReap v1.1.0 تعرض العناصر المصنفة SAFE و REVIEW وحساب المساحة بعد استبعاد الروابط الصلبة مع أمر إعادة البناء.",
    },
    caption: {
      en: "Terminal UI (buildreap tui) with hardlink-deduped sizes.",
      ar: "واجهة الطرفية (buildreap tui) بحساب دقيق للروابط الصلبة.",
    },
  },

  // ----------------------------------------------------------------- ClipAegis
  "clipaegis-demo": {
    alt: {
      en: "ClipAegis v1.1.0 demo: encrypted vault, live secret block, paste sanitizer, offline WinRT OCR, Arabic RTL search, and incognito pause.",
      ar: "عرض مسجّل لبرنامج ClipAegis v1.1.0: الخزنة المشفرة، وحجب الأسرار، وتنظيف اللصق، و OCR للصور بدون إنترنت، والواجهة العربية RTL.",
    },
    caption: {
      en: "Encrypted vault, secret block, offline OCR, and Arabic UI.",
      ar: "الخزنة المشفرة، وحجب الأسرار، و OCR المحلي، والعربية RTL.",
    },
  },
  "clipaegis-01-vault-overview-en": {
    alt: {
      en: "ClipAegis v1.1.0 vault window: pinned clips, code and OCR items on the left, AES-256-GCM Clip Inspector on the right, and a Secret Blocked banner on top.",
      ar: "نافذة خزنة ClipAegis v1.1.0: العناصر المثبتة والنصوص والصور على اليسار، ومعاينة العنصر المشفّر على اليمين، وشريط حجب مفتاح OpenAI في الأعلى.",
    },
    caption: {
      en: "Vault history, AES-256-GCM inspector, and blocked-key bar.",
      ar: "سجل الخزنة المشفرة ولوحة الفحص مع شريط حجب مفتاح في الأعلى.",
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
      en: "ClipAegis Images / OCR view showing an encrypted screenshot preview alongside English and Arabic text extracted locally via WinRT Offline OCR.",
      ar: "قسم الصور و OCR في ClipAegis يعرض معاينة لقطة شاشة مشفّرة وتحتها النص الإنجليزي والعربي المستخرج محليًا عبر WinRT بدون إنترنت.",
    },
    caption: {
      en: "Offline WinRT OCR extracts English and Arabic from images.",
      ar: "استخراج النص العربي والإنجليزي من الصور محليًا عبر WinRT.",
    },
  },
  "clipaegis-04-arabic-rtl-vault": {
    alt: {
      en: "ClipAegis in Arabic RTL: searching اعدادات الامان without hamzas matches a note containing إعدادات الأمان.",
      ar: "خزنة ClipAegis بالعربية RTL: البحث عن اعدادات الامان بدون همزات يطابق ملاحظة تحتوي على إعدادات الأمان.",
    },
    caption: {
      en: "Arabic RTL vault search matching text typed without hamzas.",
      ar: "البحث العربي في الخزنة يطابق الكلمات حتى بدون كتابة همزات.",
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
            "h": 387,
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
            "h": 387,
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
      "original": "https://raw.githubusercontent.com/byahmadammar/aegisfiles/a13570fa28957679b086c62253dfbaa1b6ed5ba6/docs/screenshots/aegisfiles-demo.gif"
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
            "h": 607,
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
            "h": 607,
            "bytes": 25846
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/aegisfiles/a13570fa28957679b086c62253dfbaa1b6ed5ba6/docs/screenshots/06_live_v132_workspace_dark_en.png"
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
            "h": 607,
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
            "h": 607,
            "bytes": 15962
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/aegisfiles/a13570fa28957679b086c62253dfbaa1b6ed5ba6/docs/screenshots/07_live_v132_arabic_rtl_dark.png"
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
            "h": 347,
            "bytes": 7383
          },
          {
            "src": "assets/screenshots/aegisfiles/03-live-ui-search-everything-1280.avif",
            "w": 1280,
            "h": 693,
            "bytes": 23182
          },
          {
            "src": "assets/screenshots/aegisfiles/03-live-ui-search-everything-1520.avif",
            "w": 1520,
            "h": 823,
            "bytes": 25186
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/aegisfiles/03-live-ui-search-everything-640.webp",
            "w": 640,
            "h": 347,
            "bytes": 10218
          },
          {
            "src": "assets/screenshots/aegisfiles/03-live-ui-search-everything-1280.webp",
            "w": 1280,
            "h": 693,
            "bytes": 33692
          },
          {
            "src": "assets/screenshots/aegisfiles/03-live-ui-search-everything-1520.webp",
            "w": 1520,
            "h": 823,
            "bytes": 43740
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/aegisfiles/a13570fa28957679b086c62253dfbaa1b6ed5ba6/docs/screenshots/03_live_ui_search_everything.png"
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
            "h": 347,
            "bytes": 5380
          },
          {
            "src": "assets/screenshots/aegisfiles/04-live-ui-search-native-fallback-1280.avif",
            "w": 1280,
            "h": 693,
            "bytes": 15019
          },
          {
            "src": "assets/screenshots/aegisfiles/04-live-ui-search-native-fallback-1520.avif",
            "w": 1520,
            "h": 823,
            "bytes": 15922
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/aegisfiles/04-live-ui-search-native-fallback-640.webp",
            "w": 640,
            "h": 347,
            "bytes": 7282
          },
          {
            "src": "assets/screenshots/aegisfiles/04-live-ui-search-native-fallback-1280.webp",
            "w": 1280,
            "h": 693,
            "bytes": 22670
          },
          {
            "src": "assets/screenshots/aegisfiles/04-live-ui-search-native-fallback-1520.webp",
            "w": 1520,
            "h": 823,
            "bytes": 28850
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/aegisfiles/a13570fa28957679b086c62253dfbaa1b6ed5ba6/docs/screenshots/04_live_ui_search_native_fallback.png"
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
            "h": 347,
            "bytes": 7567
          },
          {
            "src": "assets/screenshots/aegisfiles/05-real-archive-opened-dual-pane-dark-1280.avif",
            "w": 1280,
            "h": 693,
            "bytes": 21538
          },
          {
            "src": "assets/screenshots/aegisfiles/05-real-archive-opened-dual-pane-dark-1520.avif",
            "w": 1520,
            "h": 823,
            "bytes": 26965
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/aegisfiles/05-real-archive-opened-dual-pane-dark-640.webp",
            "w": 640,
            "h": 347,
            "bytes": 10144
          },
          {
            "src": "assets/screenshots/aegisfiles/05-real-archive-opened-dual-pane-dark-1280.webp",
            "w": 1280,
            "h": 693,
            "bytes": 33032
          },
          {
            "src": "assets/screenshots/aegisfiles/05-real-archive-opened-dual-pane-dark-1520.webp",
            "w": 1520,
            "h": 823,
            "bytes": 42246
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/aegisfiles/a13570fa28957679b086c62253dfbaa1b6ed5ba6/docs/screenshots/05_real_archive_opened_dual_pane_dark.png"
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
            "h": 347,
            "bytes": 12672
          },
          {
            "src": "assets/screenshots/aegisfiles/01-arabic-settings-multiline-cards-1280.avif",
            "w": 1280,
            "h": 693,
            "bytes": 36036
          },
          {
            "src": "assets/screenshots/aegisfiles/01-arabic-settings-multiline-cards-1520.avif",
            "w": 1520,
            "h": 823,
            "bytes": 46925
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/aegisfiles/01-arabic-settings-multiline-cards-640.webp",
            "w": 640,
            "h": 347,
            "bytes": 15742
          },
          {
            "src": "assets/screenshots/aegisfiles/01-arabic-settings-multiline-cards-1280.webp",
            "w": 1280,
            "h": 693,
            "bytes": 50898
          },
          {
            "src": "assets/screenshots/aegisfiles/01-arabic-settings-multiline-cards-1520.webp",
            "w": 1520,
            "h": 823,
            "bytes": 67124
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/aegisfiles/a13570fa28957679b086c62253dfbaa1b6ed5ba6/docs/screenshots/01_arabic_settings_multiline_cards.png"
      }
    ]
  },
  "buildreap": {
    "demo": {
      "id": "buildreap-demo",
      "kind": "video",
      "width": 960,
      "height": 620,
      "duration": 13.7,
      "bg": "#111828",
      "mp4": {
        "src": "assets/screenshots/buildreap/buildreap-demo.mp4",
        "bytes": 140330
      },
      "webm": {
        "src": "assets/screenshots/buildreap/buildreap-demo.webm",
        "bytes": 233113
      },
      "poster": {
        "avif": [
          {
            "src": "assets/screenshots/buildreap/buildreap-demo-poster-640.avif",
            "w": 640,
            "h": 413,
            "bytes": 15556
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-demo-poster-960.avif",
            "w": 960,
            "h": 620,
            "bytes": 30049
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/buildreap/buildreap-demo-poster-640.webp",
            "w": 640,
            "h": 413,
            "bytes": 21224
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-demo-poster-960.webp",
            "w": 960,
            "h": 620,
            "bytes": 39418
          }
        ]
      },
      "original": "https://raw.githubusercontent.com/byahmadammar/buildreap/72e7190d3b97f57b8b5ae808027057f82ae631be/docs/screenshots/buildreap-demo.gif"
    },
    "shots": [
      {
        "id": "buildreap-buildreap-gui-dashboard",
        "kind": "image",
        "width": 1440,
        "height": 900,
        "bg": "#121928",
        "avif": [
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-dashboard-640.avif",
            "w": 640,
            "h": 400,
            "bytes": 14675
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-dashboard-1280.avif",
            "w": 1280,
            "h": 800,
            "bytes": 44727
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-dashboard-1440.avif",
            "w": 1440,
            "h": 900,
            "bytes": 34131
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-dashboard-640.webp",
            "w": 640,
            "h": 400,
            "bytes": 20954
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-dashboard-1280.webp",
            "w": 1280,
            "h": 800,
            "bytes": 63886
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-dashboard-1440.webp",
            "w": 1440,
            "h": 900,
            "bytes": 74728
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/buildreap/72e7190d3b97f57b8b5ae808027057f82ae631be/docs/screenshots/buildreap-gui-dashboard.png"
      },
      {
        "id": "buildreap-buildreap-gui-biggest-wins",
        "kind": "image",
        "width": 1023,
        "height": 661,
        "bg": "#121928",
        "avif": [
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-biggest-wins-640.avif",
            "w": 640,
            "h": 414,
            "bytes": 15847
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-biggest-wins-1023.avif",
            "w": 1023,
            "h": 661,
            "bytes": 34508
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-biggest-wins-640.webp",
            "w": 640,
            "h": 414,
            "bytes": 21710
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-biggest-wins-1023.webp",
            "w": 1023,
            "h": 661,
            "bytes": 47190
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/buildreap/72e7190d3b97f57b8b5ae808027057f82ae631be/docs/screenshots/buildreap-gui-biggest-wins.png"
      },
      {
        "id": "buildreap-buildreap-gui-ai-models",
        "kind": "image",
        "width": 1440,
        "height": 900,
        "bg": "#111827",
        "avif": [
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-ai-models-640.avif",
            "w": 640,
            "h": 400,
            "bytes": 12595
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-ai-models-1280.avif",
            "w": 1280,
            "h": 800,
            "bytes": 37305
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-ai-models-1440.avif",
            "w": 1440,
            "h": 900,
            "bytes": 29865
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-ai-models-640.webp",
            "w": 640,
            "h": 400,
            "bytes": 17740
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-ai-models-1280.webp",
            "w": 1280,
            "h": 800,
            "bytes": 53998
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-ai-models-1440.webp",
            "w": 1440,
            "h": 900,
            "bytes": 63144
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/buildreap/72e7190d3b97f57b8b5ae808027057f82ae631be/docs/screenshots/buildreap-gui-ai-models.png"
      },
      {
        "id": "buildreap-buildreap-gui-dryrun-modal",
        "kind": "image",
        "width": 1440,
        "height": 900,
        "bg": "#070a13",
        "avif": [
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-dryrun-modal-640.avif",
            "w": 640,
            "h": 400,
            "bytes": 10253
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-dryrun-modal-1280.avif",
            "w": 1280,
            "h": 800,
            "bytes": 34551
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-dryrun-modal-1440.avif",
            "w": 1440,
            "h": 900,
            "bytes": 30488
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-dryrun-modal-640.webp",
            "w": 640,
            "h": 400,
            "bytes": 14816
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-dryrun-modal-1280.webp",
            "w": 1280,
            "h": 800,
            "bytes": 48830
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-dryrun-modal-1440.webp",
            "w": 1440,
            "h": 900,
            "bytes": 58462
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/buildreap/72e7190d3b97f57b8b5ae808027057f82ae631be/docs/screenshots/buildreap-gui-dryrun-modal.png"
      },
      {
        "id": "buildreap-buildreap-gui-arabic",
        "kind": "image",
        "width": 1440,
        "height": 900,
        "bg": "#121928",
        "avif": [
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-arabic-640.avif",
            "w": 640,
            "h": 400,
            "bytes": 14476
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-arabic-1280.avif",
            "w": 1280,
            "h": 800,
            "bytes": 41765
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-arabic-1440.avif",
            "w": 1440,
            "h": 900,
            "bytes": 31894
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-arabic-640.webp",
            "w": 640,
            "h": 400,
            "bytes": 20470
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-arabic-1280.webp",
            "w": 1280,
            "h": 800,
            "bytes": 61584
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-gui-arabic-1440.webp",
            "w": 1440,
            "h": 900,
            "bytes": 71260
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/buildreap/72e7190d3b97f57b8b5ae808027057f82ae631be/docs/screenshots/buildreap-gui-arabic.png"
      },
      {
        "id": "buildreap-buildreap-tui",
        "kind": "image",
        "width": 992,
        "height": 574,
        "bg": "#111928",
        "avif": [
          {
            "src": "assets/screenshots/buildreap/buildreap-tui-640.avif",
            "w": 640,
            "h": 370,
            "bytes": 20400
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-tui-992.avif",
            "w": 992,
            "h": 574,
            "bytes": 16119
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/buildreap/buildreap-tui-640.webp",
            "w": 640,
            "h": 370,
            "bytes": 29526
          },
          {
            "src": "assets/screenshots/buildreap/buildreap-tui-992.webp",
            "w": 992,
            "h": 574,
            "bytes": 58056
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/buildreap/72e7190d3b97f57b8b5ae808027057f82ae631be/docs/screenshots/buildreap-tui.png"
      }
    ]
  },
  "clipaegis": {
    "demo": {
      "id": "clipaegis-demo",
      "kind": "video",
      "width": 960,
      "height": 580,
      "duration": 13.5,
      "bg": "#111928",
      "mp4": {
        "src": "assets/screenshots/clipaegis/clipaegis-demo.mp4",
        "bytes": 206867
      },
      "webm": {
        "src": "assets/screenshots/clipaegis/clipaegis-demo.webm",
        "bytes": 474372
      },
      "poster": {
        "avif": [
          {
            "src": "assets/screenshots/clipaegis/clipaegis-demo-poster-640.avif",
            "w": 640,
            "h": 387,
            "bytes": 21783
          },
          {
            "src": "assets/screenshots/clipaegis/clipaegis-demo-poster-960.avif",
            "w": 960,
            "h": 580,
            "bytes": 41152
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/clipaegis/clipaegis-demo-poster-640.webp",
            "w": 640,
            "h": 387,
            "bytes": 28816
          },
          {
            "src": "assets/screenshots/clipaegis/clipaegis-demo-poster-960.webp",
            "w": 960,
            "h": 580,
            "bytes": 56284
          }
        ]
      },
      "original": "https://raw.githubusercontent.com/byahmadammar/clipaegis/ac16994ae180ed04d20e855972c163ed1a719406/docs/screenshots/clipaegis-demo.gif"
    },
    "shots": [
      {
        "id": "clipaegis-01-vault-overview-en",
        "kind": "image",
        "width": 1360,
        "height": 840,
        "bg": "#121a28",
        "avif": [
          {
            "src": "assets/screenshots/clipaegis/01-vault-overview-en-640.avif",
            "w": 640,
            "h": 395,
            "bytes": 23342
          },
          {
            "src": "assets/screenshots/clipaegis/01-vault-overview-en-1280.avif",
            "w": 1280,
            "h": 791,
            "bytes": 66866
          },
          {
            "src": "assets/screenshots/clipaegis/01-vault-overview-en-1360.avif",
            "w": 1360,
            "h": 840,
            "bytes": 39452
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/clipaegis/01-vault-overview-en-640.webp",
            "w": 640,
            "h": 395,
            "bytes": 31198
          },
          {
            "src": "assets/screenshots/clipaegis/01-vault-overview-en-1280.webp",
            "w": 1280,
            "h": 791,
            "bytes": 92084
          },
          {
            "src": "assets/screenshots/clipaegis/01-vault-overview-en-1360.webp",
            "w": 1360,
            "h": 840,
            "bytes": 99024
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/clipaegis/ac16994ae180ed04d20e855972c163ed1a719406/docs/screenshots/01-vault-overview-en.png"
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
            "h": 409,
            "bytes": 13340
          },
          {
            "src": "assets/screenshots/clipaegis/06-live-secret-blocked-1024.avif",
            "w": 1024,
            "h": 655,
            "bytes": 28095
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/clipaegis/06-live-secret-blocked-640.webp",
            "w": 640,
            "h": 409,
            "bytes": 19148
          },
          {
            "src": "assets/screenshots/clipaegis/06-live-secret-blocked-1024.webp",
            "w": 1024,
            "h": 655,
            "bytes": 40106
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/clipaegis/ac16994ae180ed04d20e855972c163ed1a719406/docs/screenshots/06-live-secret-blocked.png"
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
            "h": 395,
            "bytes": 21117
          },
          {
            "src": "assets/screenshots/clipaegis/02-secret-firewall-redactor-1280.avif",
            "w": 1280,
            "h": 791,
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
            "h": 395,
            "bytes": 30820
          },
          {
            "src": "assets/screenshots/clipaegis/02-secret-firewall-redactor-1280.webp",
            "w": 1280,
            "h": 791,
            "bytes": 93960
          },
          {
            "src": "assets/screenshots/clipaegis/02-secret-firewall-redactor-1360.webp",
            "w": 1360,
            "h": 840,
            "bytes": 98228
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/clipaegis/ac16994ae180ed04d20e855972c163ed1a719406/docs/screenshots/02-secret-firewall-redactor.png"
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
            "h": 395,
            "bytes": 14687
          },
          {
            "src": "assets/screenshots/clipaegis/03-offline-ocr-vault-1280.avif",
            "w": 1280,
            "h": 791,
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
            "h": 395,
            "bytes": 21172
          },
          {
            "src": "assets/screenshots/clipaegis/03-offline-ocr-vault-1280.webp",
            "w": 1280,
            "h": 791,
            "bytes": 62248
          },
          {
            "src": "assets/screenshots/clipaegis/03-offline-ocr-vault-1360.webp",
            "w": 1360,
            "h": 840,
            "bytes": 65878
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/clipaegis/ac16994ae180ed04d20e855972c163ed1a719406/docs/screenshots/03-offline-ocr-vault.png"
      },
      {
        "id": "clipaegis-04-arabic-rtl-vault",
        "kind": "image",
        "width": 1360,
        "height": 840,
        "bg": "#121a28",
        "avif": [
          {
            "src": "assets/screenshots/clipaegis/04-arabic-rtl-vault-640.avif",
            "w": 640,
            "h": 395,
            "bytes": 12402
          },
          {
            "src": "assets/screenshots/clipaegis/04-arabic-rtl-vault-1280.avif",
            "w": 1280,
            "h": 791,
            "bytes": 37503
          },
          {
            "src": "assets/screenshots/clipaegis/04-arabic-rtl-vault-1360.avif",
            "w": 1360,
            "h": 840,
            "bytes": 25085
          }
        ],
        "webp": [
          {
            "src": "assets/screenshots/clipaegis/04-arabic-rtl-vault-640.webp",
            "w": 640,
            "h": 395,
            "bytes": 19528
          },
          {
            "src": "assets/screenshots/clipaegis/04-arabic-rtl-vault-1280.webp",
            "w": 1280,
            "h": 791,
            "bytes": 54416
          },
          {
            "src": "assets/screenshots/clipaegis/04-arabic-rtl-vault-1360.webp",
            "w": 1360,
            "h": 840,
            "bytes": 59394
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/clipaegis/ac16994ae180ed04d20e855972c163ed1a719406/docs/screenshots/04-arabic-rtl-vault.png"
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
            "h": 395,
            "bytes": 13150
          },
          {
            "src": "assets/screenshots/clipaegis/05-quick-popup-incognito-1280.avif",
            "w": 1280,
            "h": 791,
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
            "h": 395,
            "bytes": 18876
          },
          {
            "src": "assets/screenshots/clipaegis/05-quick-popup-incognito-1280.webp",
            "w": 1280,
            "h": 791,
            "bytes": 55760
          },
          {
            "src": "assets/screenshots/clipaegis/05-quick-popup-incognito-1360.webp",
            "w": 1360,
            "h": 840,
            "bytes": 59770
          }
        ],
        "original": "https://raw.githubusercontent.com/byahmadammar/clipaegis/ac16994ae180ed04d20e855972c163ed1a719406/docs/screenshots/05-quick-popup-incognito.png"
      }
    ]
  }
};

export const AGENTSCRUB_TRANSCRIPT = {
  "id": "agentscrub-transcript",
  "kind": "transcript",
  "source": {
    "repo": "byahmadammar/agentscrub",
    "commit": "b3962289e9a2e74db41f9f7860e8ac721d19e7b1",
    "url": "https://github.com/byahmadammar/agentscrub/blob/b3962289e9a2e74db41f9f7860e8ac721d19e7b1/README.md#real-world-example"
  },
  "command": "agentscrub --stats --summary-footer",
  "context": {
    "en": "Piping a noisy 248-line build log (containing 100 `\\r` progress frames, 40 Braille spinner lines, 200 timestamped worker logs, 604 ANSI escape codes, an OpenAI key, a PostgreSQL URL password, and a Rust compiler error) through `agentscrub --stats --summary-footer`:",
    "ar": "عند تمرير سجل بناء صاخب مكوّن من **248 سطراً** (يحتوي على 100 تحديث شريط تقدم عبر `\\r`، و40 سطراً لدوار Braille، و200 سطر متكرر بتوقيتات مختلفة، و604 رموز ANSI، ومفتاح OpenAI، وكلمة مرور داخل رابط PostgreSQL، وخطأ مترجم Rust) عبر الأمر `agentscrub --stats --summary-footer`:"
  },
  "stdoutLabel": "Scrubbed stdout (sent to your coding agent)",
  "stdout": "Downloading registry index [==========] 100%\n⠏ Building workspace (7.8s)\n2026-12-25T10:00:01Z INFO worker=1 compiled crate unit in 11ms\n  ... [195 similar lines collapsed]\n2026-12-25T10:03:17Z INFO worker=197 compiled crate unit in 57ms\n2026-12-25T10:03:18Z INFO worker=198 compiled crate unit in 58ms\n2026-12-25T10:03:19Z INFO worker=199 compiled crate unit in 59ms\n2026-12-25T10:03:20Z INFO worker=200 compiled crate unit in 10ms\nOPENAI_API_KEY=[REDACTED:OPENAI_KEY]\nDATABASE_URL=postgres://admin:[REDACTED:URL_CREDENTIALS]@db.internal:5432/prod\nerror[E0382]: borrow of moved value: `payload`\n  --> src/worker.rs:42:18\n   |\n42 |     send(payload);\n   |          ^^^^^^^ value used here after move\n[AgentScrub: 248 -> 15 lines | ~9,908 -> ~290 tokens (-97.1%) | 2 secret(s) redacted]",
  "stderrLabel": "Report printed to stderr (never pollutes piped stdout)",
  "stderr": "AgentScrub Report\n  ──────────────────────────────────────────────────────\n  Metric       Input        Output       Saved   Savings\n  Lines:         248  ->        15        -233     94.0%\n  Bytes:      21,524  ->       701     -20,823     96.7%\n  Tokens~:     9,908  ->       290      -9,618     97.1%\n  ──────────────────────────────────────────────────────\n  Stages:   ANSI 604  ·  Progress 139  ·  Dedup 194  ·  ErrorCtx 10\n  Secrets:  2 redacted  (OPENAI_KEY=1, URL_CREDENTIALS=1)\n  Elapsed:  0.84 ms  ·  estimator: bpe-approx",
  "examples": [
    {
      "title": "Pipe any noisy command directly",
      "commands": "cargo test --color=always 2>&1 | agentscrub --stats\nnpm run build 2>&1 | agentscrub --preset aggressive --summary-footer\npytest -vv 2>&1 | agentscrub --max-lines 120 --stats"
    },
    {
      "title": "Wrap a command cross-platform (`exec`) — preserves exit code!",
      "commands": "agentscrub exec --stats -- cargo test --color=always\nagentscrub exec --preset aggressive --max-lines 150 -- npm test"
    },
    {
      "title": "Audit logs for leaked secrets in CI (`audit`)",
      "commands": "agentscrub audit --fail-on-secrets build.log\ncat transcript.log | agentscrub audit --json"
    }
  ]
};
// @generated:end

/** Per-project media with captions merged in: { aegisfiles: { demo, shots[] }, ... } */
export const MEDIA = Object.fromEntries(
  Object.entries(MEDIA_FILES).map(([slug, { demo, shots }]) => [
    slug,
    {
      demo: { ...demo, ...CAPTIONS[demo.id] },
      shots: shots.map((s) => ({ ...s, ...CAPTIONS[s.id] })),
    },
  ])
);

/**
 * Lookup media item by full id ("buildreap-buildreap-gui-dashboard") or short
 * repo/slug alias ("buildreap/gui-dashboard", "buildreap-gui-dashboard",
 * "aegisfiles/workspace-dark-en", "clipaegis/06-live-secret-blocked", "buildreap/demo").
 */
export function getMedia(rawId) {
  if (!rawId) return null;
  const key = String(rawId).trim().toLowerCase().replace(/_/g, "-");
  for (const p of Object.values(MEDIA)) {
    if (p.demo.id === key) return p.demo;
    const hit = p.shots.find((s) => s.id === key);
    if (hit) return hit;
  }
  for (const [repo, p] of Object.entries(MEDIA)) {
    let rest = null;
    if (key.startsWith(`${repo}/`)) rest = key.slice(repo.length + 1);
    else if (key.startsWith(`${repo}-`)) rest = key.slice(repo.length + 1);
    if (!rest) continue;
    if (rest === "demo" || p.demo.id === `${repo}-${rest}`) return p.demo;
    const exact =
      p.shots.find((s) => s.id === `${repo}-${rest}` || s.id === `${repo}-${repo}-${rest}`) ||
      p.shots.find((s) => s.id.endsWith(`-${rest}`));
    if (exact) return exact;
  }
  return null;
}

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
 * <figure> wrapper with optional figcaption. Videos get a positioned parent for story.js' button.
 * opts: renderPicture/renderVideo opts + { fold = false, reveal = false, shotLang = "", figureClass = "media-figure", caption = true }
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
    caption = true,
  } = opts;
  const innerOpts = { ...opts, shotLang: "" };
  const body = resolved.kind === "video" ? renderVideo(resolved, innerOpts) : renderPicture(resolved, innerOpts);
  const capText = typeof caption === "string" ? caption : caption && resolved.caption ? pick(resolved.caption, lang) : "";
  const cap = capText ? `<figcaption>${esc(capText)}</figcaption>` : "";
  return (
    `<figure class="${esc(figureClass)}" data-media="${esc(resolved.id)}" data-kind="${resolved.kind}"` +
    `${shotLang ? ` data-shot-lang="${esc(shotLang)}"` : ""}` +
    `${fold ? " data-fold" : ""}${reveal ? " data-reveal" : ""}>${body}${cap}</figure>`
  );
}

const MEDIA_PLACEHOLDER_RE = /<!--\s*media:([A-Za-z0-9/_-]+)(?:\s+(\{[\s\S]*?\}))?\s*-->/g;

/**
 * Expand build-time HTML comments like:
 *   <!--media:buildreap/gui-dashboard {"fold":true,"eager":true,"caption":false}-->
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
