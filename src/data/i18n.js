/**
 * Bilingual UI Dictionary — Ahmed Ammar (English LTR + Arabic RTL)
 * 100% key parity between `en` and `ar` (verified by automated tests).
 */

export const TRANSLATIONS = {
  en: {
    meta: {
      title: "Ahmed Ammar (@byahmadammar) | Rust & Windows Tools",
      description:
        "Ahmed Ammar (@byahmadammar), high-school student in Egypt building local-first Rust tools for Windows, security, and Arabic RTL.",
      notFoundTitle: "404: Page Not Found | Ahmed Ammar",
      notFoundDescription: "This page does not exist on Ahmed Ammar's site.",
    },
    skipLink: "Skip to main content",
    nav: {
      primaryLabel: "Main navigation",
      mobileLabel: "Mobile menu",
      projects: "Selected Work",
      archive: "Archive",
      oss: "Open Source",
      contact: "Links",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      homeSuffix: " back to top",
      portfolioHomeSuffix: " back to home",
    },
    controls: {
      langLabel: "العربية",
      langAria: "العربية: switch to Arabic",
      langAnnounce: "Switched to English",
      themeLabel: "Dark theme",
      themeAnnounceDark: "Dark theme on",
      themeAnnounceLight: "Light theme on",
      copiedToast: "Copied",
      copyFailedToast: "Copy failed: select the text manually",
    },
    motion: {
      toggle: {
        label: "Motion",
        full: "Full",
        calm: "Calm",
        ariaFull: "Motion: Full (switch to Calm)",
        ariaCalm: "Motion: Calm (switch to Full)",
        announceFull: "Full motion on",
        announceCalm: "Calm motion on",
      },
    },
    masthead: {
      location: "Egypt",
      title: "Ahmed Ammar",
      bio: "High-school student in Egypt. I build local-first Rust tools for Windows, security, dev workflows, and Arabic RTL. Everything ships as a portable static-CRT binary that runs offline with no cloud dependency.",
      githubLink: "GitHub (@byahmadammar)",
      scoopLink: "Scoop Bucket",
      xLink: "X / Twitter",
      selectedLabel: "Selected projects",
      selectedFooter: "8 public Rust tools · 3 merged fixes in RustyFiles",
      scrollCue: "Scroll down",
      playgroundLabel:
        "Interactive project tiles. Click a tile to jump to its details, or drag floating items.",
      playgroundOpenProject: "Open {name} in Selected Work",
      playgroundHint: "Drag or flick",
    },
    kinetic: {
      ribbonA: "Local-first · Rust · Windows · Static-CRT",
      ribbonB: "Offline Checks · No Telemetry · Arabic RTL · Open Source",
      ribbonC: "Scan · Inspect · Reclaim · Protect",
      ribbonD: "8 Rust Tools · 3 Merged Fixes · Egypt",
    },
    showcase: {
      sectionLabel: "Software preview",
      regionLabel: "Featured software screenshots",
      progressLabel: "Screenshot slides",
      dotsLabel: "Switch screenshot",
      openProject: "Jump to details",
      slideStatus: "Screenshot {current} of {total}: {name}",
      windowTitle: "Release screenshots",
      aegisWinTitle: "AegisFiles",
      aegisWinDesc:
        "Portable Windows 11 file manager with 9-surface WCAG AA+/AAA themes, Everything IPC search, and recovery journals.",
      aegisRtlTitle: "AegisFiles · Arabic RTL",
      aegisRtlDesc:
        "Right-to-left Arabic layout with Arabic search normalization, URI hardening, and F2 BiDi cleanup.",
      buildGuiTitle: "BuildReap · Aegis Native GUI",
      buildGuiDesc:
        "Cleans NTFS build artifacts and local AI caches across 74 rules with Ollama hardening and exact hardlink math.",
      buildTuiTitle: "BuildReap · Graphite TUI",
      buildTuiDesc:
        "One static-CRT binary with Light/Dark egui GUI, Graphite ratatui TUI, zero-JS HTML reports, CLI, and MCP.",
      clipVaultTitle: "ClipAegis · Encrypted Vault",
      clipVaultDesc:
        "DPAPI + AES-256-GCM Windows clipboard vault with Aegis Native Light/Dark/RTL UI, 65 secret rules, and WinRT OCR.",
      projMedicTitle: "ProjMedic · Premiere Inspector",
      projMedicDesc:
        "Offline .prproj inspector, BLAKE3 media relinker, and byte-span XML repair tool with an EN/AR Aegis Native GUI.",
    },
    split: {
      sectionLabel: "How I build",
      lightKicker: "Approach",
      lightStatement: "Local-first Rust tools for Windows.",
      lightNote: "Portable binaries, offline checks, and no telemetry.",
      darkKicker: "Releases",
      darkStatement: "Static-CRT binaries, verified offline.",
      darkNote: "Built with +crt-static and tested on real Win32 and NTFS edge cases.",
      stageHint: "Scroll down",
    },
    story: {
      kicker: "How I build",
      introHeading: "Built in Egypt, open to inspect.",
      introLead:
        "Each tool started from a real annoyance on Windows or in daily coding: slow search, huge build caches, noisy agent logs, or broken Arabic RTL. All of them ship with readable Rust code, offline checks, and zero telemetry.",
      continueHint: "Continue to Selected Work",
    },
    projects: {
      title: "Selected Work",
      subtitle:
        "Four flagship Rust tools with Aegis Native screenshots, security notes, and small browser checks. Scroll or swipe across.",
      swipeHint: "Scroll or swipe",
      railTabsLabel: "Selected work tabs",
      railRegionLabel: "Selected projects",
      railPrev: "Previous project",
      railNext: "Next project",
      railSlideAnnounce: "Showing project {current} of {total}: {name}",
      archiveTitle: "Project Archive",
      archiveSubtitle:
        "Four more Rust tools with dedicated project pages and Aegis Native visuals, plus the Scoop bucket and one private app.",
      filterLabel: "Filter archive by category",
      searchPlaceholder: "Search by name, Rust, DPAPI, SQLite, Win32…",
      searchLabel: "Search archive projects",
      clearSearchLabel: "Clear search",
      filterStatus: "Showing {count} of {total} projects",
      emptyMessage: "No projects match that filter or search.",
      resetFilters: "Reset filters",
      expandDetails: "Show details",
      collapseDetails: "Hide details",
      previewOpen: "Preview & notes",
      previewClose: "Hide preview",
      inspectBtn: "Specs",
      notesBtn: "Notes",
      repoBtn: "Source",
      releaseBtn: "Release",
      copyBtn: "Copy",
      copiedBtn: "Copied",
      copyAriaPrefix: "Copy command for",
      privateBadgeNote: "Private repository",
      mcpHeading: "MCP Tools",
      installHeading: "Install & Run",
      dialogLabel: "Project specifications",
      dialogClose: "Close specifications",
      dialogHighlightsTitle: "Highlights",
      dialogArchitectureTitle: "Design & Safety",
      dialogStackTitle: "Stack",
      dialogFactLicense: "License",
      dialogFactInterface: "Interfaces",
      dialogFactDistribution: "Distribution",
      dialogFactSafety: "Safety",
      dialogUnavailable: "Private / TBD",
      lightboxLabel: "Full-size screenshot",
      lightboxClose: "Close screenshot",
      lightboxOpenRaw: "Open image",
      openFullSize: "Full size",
    },
    project: {
      page: {
        backToWork: "All Projects",
        projectPageLink: "Project page",
        sourceBtn: "Source",
        releaseBtn: "Latest release",
        installLabel: "Install",
        runLabel: "Run",
        howItWorksEyebrow: "Under the hood",
        howItWorksTitle: "How it works",
        howItWorksSubtitle: "What the tool does and how it stays safe locally.",
        detailsEyebrow: "Specs & Checks",
        detailsTitle: "Details & Setup",
        detailsSubtitle: "Interfaces, packaging, safety checks, and run commands.",
        architectureHeading: "Notes",
        creditsTitle: "Credit & License",
        mitLicenseNote:
          "Open source under the MIT license. Full source code and releases are on GitHub:",
        dualLicenseNote:
          "Dual-licensed under MIT or Apache-2.0. Full source code and releases are on GitHub:",
        mcpToolsLabel: "MCP Tools",
        nextProjectLabel: "Next",
        viewProjectAria: "Open {name} project page",
        problemLabel: "Problem",
        contributionLabel: "What I built",
        decisionLabel: "Design & safety",
        stepLabel: "Step {num}",
        slides: {
          aegisfiles: {
            slide0Title: "AegisFiles · Windows 11 Workspace",
            slide0Desc:
              "Portable GPUI + Direct3D 11 file manager with Aegis Native themes, Everything WM_COPYDATA search, streaming SHA-256 checks, and zero Registry writes.",
            slide1Title: "AegisFiles · Arabic RTL",
            slide1Desc:
              "Right-to-left Arabic layout with Arabic search normalization, F2 BiDi mark cleanup, and .rnj v2 recovery journals.",
            slide2Title: "AegisFiles · Native Splash & 9-Surface WCAG",
            slide2Desc:
              "Clean Aegis Native splash screen backed by a 9-surface WCAG AA+/AAA contrast audit and percent-encoded theme URI hardening.",
          },
          buildreap: {
            slide0Title: "BuildReap · Aegis Native Light GUI",
            slide0Desc:
              "Bilingual egui desktop UI reporting true physical NTFS bytes across 74 build-artifact and local AI cache rules with row-level verification proofs.",
            slide1Title: "BuildReap · Aegis Native Dark GUI",
            slide1Desc:
              "High-contrast Graphite Dark mode with Ollama injection hardening, BiDi/ANSI sanitization, and SHA-256 dry-run simulation.",
            slide2Title: "BuildReap · Graphite Terminal TUI",
            slide2Desc:
              "One static-CRT binary combining Light/Dark egui GUI, Graphite ratatui TUI, zero-JS CSP HTML reports, CLI, and stdio MCP.",
          },
          clipaegis: {
            slide0Title: "ClipAegis · Aegis Native Light Vault",
            slide0Desc:
              "Encrypted DPAPI + AES-256-GCM clipboard vault with inline secret blocking, 30s auto-clear, offline WinRT OCR, and audited paste controls.",
            slide1Title: "ClipAegis · Aegis Native Dark Vault",
            slide1Desc:
              "Graphite Dark surface with 65-rule in-memory DFA secret filtering, BiDi/C1 display sanitization, and 9.52 ms Panic Wipe.",
            slide2Title: "ClipAegis · Arabic RTL & Smart Paste",
            slide2Desc:
              "Full Arabic RTL layout with Arabic search normalization, live preview inspector, and Ctrl+Shift+R Smart Paste redaction.",
          },
          agentscrub: {
            slide0Title: "Aegis Native Tabular Audit Report",
            slide0Desc:
              "Aligned --stats breakdown on stderr showing exact line, byte, token, stage, and redaction counts while keeping scrubbed stdout clean.",
            slide1Title: "C1 / OSC52 / BiDi & Local MCP Hardening",
            slide1Desc:
              "Strips 8-bit C1, OSC 52, and BiDi overrides, redacts truncated & JSON-escaped PEM/PGP keys, and exposes 4 opt-in stdio MCP tools under #![forbid(unsafe_code)].",
            slide1LeftHead: "MCP stdio tools",
            slide1RightHead: "v0.2.0 safety & build",
          },
          projmedic: {
            slide0Title: "ProjMedic · Aegis Native Light Dashboard",
            slide0Desc:
              "Offline Adobe Premiere Pro (.prproj) health dashboard showing online, missing, duplicate, unused media, and cache sizes with zero Premiere launch.",
            slide1Title: "ProjMedic · Aegis Native Dark Dashboard",
            slide1Desc:
              "Graphite Dark desktop interface with parallel partial-BLAKE3 media relinking, byte-span XML repair, and #![forbid(unsafe_code)].",
            slide2Title: "ProjMedic · Full Arabic RTL Interface",
            slide2Desc:
              "Native right-to-left Arabic interface alongside zero-JS CSP HTML5, hardened Markdown, and JSON reports.",
          },
          persistwatch: {
            slide0Title: "PersistWatch · Graphite TUI & Forensic Inspector",
            slide0Desc:
              "Read-only ratatui TUI auditing 7 Windows persistence surfaces with WinVerifyTrust status, MITRE ATT&CK risk scores, and baseline drift hints.",
            slide1Title: "PersistWatch · Zero-JS CSP HTML Audit Report",
            slide1Desc:
              "Standalone offline HTML report with pure-CSS Auto/Light/Dark switching, pure-CSS risk & diff filters, strict zero-JS CSP, and BiDi/ANSI sanitization.",
          },
          netledger: {
            slide0Title: "NetLedger · Graphite Outbound TUI & Inspector",
            slide0Desc:
              "Driverless read-only ratatui TUI mapping live outbound TCPv4/TCPv6 sockets to owning binaries, SHA-256 hashes, FCrDNS, and WinVerifyTrust status.",
            slide1Title: "Read-Only IP Helper & SQLite WAL Architecture",
            slide1Desc:
              "Zero kernel drivers, zero firewall edits, offline Authenticode checks with --no-dns air-gap mode, and BiDi/ANSI/CSV export hardening.",
            slide1LeftHead: "Read-only guarantees",
            slide1RightHead: "v0.2.0 baselines & exports",
          },
          installdiff: {
            slide0Title: "InstallDiff · Aegis Native CLI Diff Report",
            slide0Desc:
              "Aligned before/after terminal report across 8 Windows scopes with OS cache noise filtered out and centralized BiDi/ANSI/C1 sanitization.",
            slide1Title: "InstallDiff · Zero-JS CSP HTML Audit Report",
            slide1Desc:
              "Offline Light/Dark HTML footprint report (--format html) with pure-CSS op filters, hardened GFM Markdown tables, and reviewable undo .reg exports.",
          },
        },
        meta: {
          aegisfiles: {
            title: "AegisFiles v1.3.3 | Portable Windows 11 File Manager · Ahmed Ammar",
            description:
              "AegisFiles v1.3.3 by Ahmed Ammar: portable Rust + GPUI Windows 11 file manager with 9-surface WCAG AA+/AAA themes, Everything search, Arabic RTL, URI/BiDi hardening, and MCP.",
            ogAlt:
              "AegisFiles v1.3.3: portable Windows 11 file manager with Aegis Native themes, Arabic RTL, and crash recovery",
          },
          buildreap: {
            title: "BuildReap v1.2.0 | NTFS Build & AI Cache Cleaner · Ahmed Ammar",
            description:
              "BuildReap v1.2.0 by Ahmed Ammar: single Rust binary with Aegis Native EN/AR egui GUI, Graphite TUI, zero-JS HTML reports, Ollama hardening, and 74 NTFS-safe rules.",
            ogAlt:
              "BuildReap v1.2.0: NTFS build and local AI cache cleaner with Aegis Native UI across 74 rules",
          },
          agentscrub: {
            title: "AgentScrub v0.2.0 | Terminal Log Compressor & Redactor · Ahmed Ammar",
            description:
              "AgentScrub v0.2.0 by Ahmed Ammar: cross-platform Rust CLI and stdio MCP server with Aegis Native tabular stats, C1/OSC52/BiDi hardening, and forbid(unsafe_code).",
            ogAlt:
              "AgentScrub v0.2.0: terminal log compressor and secret redactor with C1/OSC52/BiDi & MCP hardening",
          },
          clipaegis: {
            title: "ClipAegis v1.2.0 | Encrypted Windows Clipboard Vault · Ahmed Ammar",
            description:
              "ClipAegis v1.2.0 by Ahmed Ammar: portable Rust clipboard vault with Aegis Native Light/Dark/RTL UI, DPAPI + AES-256-GCM, 65-rule secret filter, BiDi/C1 hardening, and MCP.",
            ogAlt:
              "ClipAegis v1.2.0: DPAPI + AES-256-GCM Windows clipboard vault with Aegis Native UI and secret filter",
          },
          projmedic: {
            title: "ProjMedic v1.1.0 | Offline Premiere Pro Inspector & Relinker · Ahmed Ammar",
            description:
              "ProjMedic v1.1.0 by Ahmed Ammar: offline Rust 2024 .prproj inspector, partial-BLAKE3 relinker, byte-span XML repair tool, Aegis Native EN/AR GUI, and zero-JS HTML reports.",
            ogAlt:
              "ProjMedic v1.1.0: offline Premiere Pro (.prproj) inspector and relinker with Aegis Native EN/AR GUI",
          },
          persistwatch: {
            title: "PersistWatch v1.1.0 | Read-Only Windows Persistence Auditor · Ahmed Ammar",
            description:
              "PersistWatch v1.1.0 by Ahmed Ammar: read-only Rust Windows startup & persistence auditor with Graphite TUI, zero-JS CSP HTML reports, WinVerifyTrust, and MITRE ATT&CK scoring.",
            ogAlt:
              "PersistWatch v1.1.0: read-only Windows persistence auditor with Graphite TUI and zero-JS HTML reports",
          },
          netledger: {
            title: "NetLedger v0.2.0 | Read-Only Windows Outbound Logger · Ahmed Ammar",
            description:
              "NetLedger v0.2.0 by Ahmed Ammar: driverless read-only Windows outbound TCPv4/TCPv6 logger with Aegis Native Graphite TUI, SQLite WAL baselines, and BiDi/ANSI/CSV hardening.",
            ogAlt:
              "NetLedger v0.2.0: driverless read-only Windows outbound connection logger with Graphite TUI",
          },
          installdiff: {
            title: "InstallDiff v1.1.0 | Windows Installer Differ & Undo .reg · Ahmed Ammar",
            description:
              "InstallDiff v1.1.0 by Ahmed Ammar: before/after Windows installer auditor across 8 scopes with Aegis Native CLI, zero-JS CSP HTML reports, hardened GFM, and rollback .reg.",
            ogAlt:
              "InstallDiff v1.1.0: before/after Windows installer differ with zero-JS HTML reports and undo .reg",
          },
        },
      },
    },
    artifacts: {
      aegisfiles: {
        tabWin11: "Windows 11",
        tabRtl: "Arabic RTL",
        tabSplash: "Splash",
        tabSample: "Search & Journal",
        win11Caption: "AegisFiles v1.3.3 dark workspace on Windows 11.",
        rtlCaption: "AegisFiles v1.3.3 Arabic RTL layout on Windows 11.",
        splashCaption:
          "AegisFiles v1.3.3 Aegis Native splash screen backed by a 9-surface WCAG AA+/AAA contrast audit.",
        sampleNote:
          "Small browser check of Arabic search normalization (أ/إ/آ -> ا, ة -> ه, ى -> ي) and .rnj v2 rename/undo on 5 sample files.",
        searchPlaceholder: "Try Arabic or English: احمد, النهائيه, sha256",
        searchAria: "Filter sample files",
        renameBtn: "Rename (.rnj v2)",
        undoBtn: "Undo",
        allBtn: "All",
        journalIdle: ".rnj v2 journal ready: 5 sample files loaded.",
        journalRenamed:
          ".rnj v2 entry saved: renamed item #1 and stripped F2 BiDi marks. Undo ready.",
        journalUndone: "Undo applied: previous filename restored from .rnj v2 journal.",
        noMatches: "No files match",
      },
      buildreap: {
        tabGui: "Light GUI",
        tabDark: "Dark GUI",
        tabTui: "Terminal TUI",
        tabSample: "Dry-Run Signer",
        guiCaption:
          "BuildReap v1.2.0 Aegis Native Light egui desktop UI showing NTFS physical sizes, AI caches, and verification proofs.",
        darkCaption:
          "BuildReap v1.2.0 Aegis Native Dark egui desktop UI with Ollama hardening and Row Inspector.",
        tuiCaption:
          "BuildReap v1.2.0 Graphite ratatui terminal UI with hardlink-deduped NTFS disk accounting.",
        sampleNote:
          "Browser check using Web Crypto SHA-256 on 6 mock targets. Toggle items, sign a dry-run plan, or test 1-character hash tampering.",
        selectedLabel: "Selected to reclaim",
        targetsUnit: "targets",
        shieldedTag: "Shielded",
        generateBtn: "Sign Plan (SHA-256)",
        tamperBtn: "Test 1-Char Tamper",
        planIdle: "Toggle targets above and sign to compute a SHA-256 dry-run hash.",
        planStale: "Selection changed after signing. Sign again to update the hash.",
        planReadyPrefix: "plan_sha256:",
      },
      agentscrub: {
        tabStats: "Audit Stats",
        tabSourced: "README Capture",
        tabSample: "Live Scrubber",
        statsCaption:
          "AgentScrub v0.2.0 Aegis Native tabular --stats report on stderr with exact line, byte, token, and secret breakdowns.",
        sourcedCaption:
          "From the byahmadammar/agentscrub README: 248 raw lines piped through agentscrub --stats --summary-footer.",
        beforeHeading: "Raw input excerpt (248 lines)",
        afterHeading: "Scrubbed stdout (15 lines)",
        stderrHeading: "stderr report",
        sampleNote:
          "Browser check: edit the raw log, switch presets, or toggle stages to see line reduction and secret redaction live.",
        copyBtn: "Copy output",
        inputLabel: "Raw terminal log (editable)",
        outputLabel: "Scrubbed output (live)",
        metricLines: "Lines",
        metricTokens: "Est. tokens",
        metricSecrets: "Secrets redacted",
        toggleRedact: "Redact secrets",
        toggleProgress: "Collapse progress",
        toggleDedup: "Deduplicate INFO",
      },
      clipaegis: {
        tabLight: "Light UI",
        tabDark: "Dark UI",
        tabRtl: "Arabic RTL",
        tabVault: "Vault & MCP",
        lightCaption:
          "ClipAegis v1.2.0 Aegis Native Light vault showing inline secret blocking, pinned clips, and offline OCR.",
        darkCaption:
          "ClipAegis v1.2.0 Aegis Native Dark vault with DPAPI + AES-256-GCM encryption and 65 DFA rules.",
        rtlCaption:
          "ClipAegis v1.2.0 Arabic RTL layout with Arabic-normalized search, live preview, and Smart Paste sanitizer.",
        vaultCaption:
          "ClipAegis v1.2.0 security pipeline: 65-rule DFA secret filter + BiDi/C1 hardening in RAM, DPAPI + AES-256-GCM vault, and 5 redacting stdio MCP tools.",
        vaultLeftHeading: "In-Memory Filter & Vault",
        vaultRightHeading: "Redacting stdio MCP (5 Tools)",
      },
    },
    oss: {
      title: "Open Source",
      subtitle:
        "Bug fixes shipped in upstream releases, merged directory listings, and open pull requests on GitHub.",
      filterLabel: "Filter open-source contributions",
      filterStatus: "Showing {count} of {total} contributions",
      releaseNotesPrefix: "Release notes for",
      scoopNoteTitle: "Install all 8 tools with Scoop",
      scoopNoteDesc:
        "Install AegisFiles, BuildReap, ClipAegis, AgentScrub, ProjMedic, PersistWatch, NetLedger, and InstallDiff on Windows with pinned SHA-256 hashes and isolated portable data folders.",
      scoopCta: "View Scoop Bucket",
      scoopTabsLabel: "Choose Scoop command to copy",
    },
    contact: {
      title: "Contact & Code",
      lead: "All my public code, release hashes, and pull requests are on GitHub. Open an issue or message me about Rust, Windows internals, or Arabic RTL.",
      githubLabel: "GitHub",
      scoopLabel: "Scoop Bucket",
      xLabel: "X / Twitter",
      githubBtn: "github.com/byahmadammar",
      scoopBtn: "scoop-bucket",
      xBtn: "x.com/byahmadammar",
    },
    footer: {
      backToTop: "Top",
      rocketAria: "Back to top",
      copyright: "© {year} Ahmed Ammar (@byahmadammar)",
      domainNote: "Static site · EN / العربية",
    },
    error404: {
      code: "404",
      title: "Page not found",
      desc: "Nothing is at this URL. Head back to the home page to see my projects and open-source work.",
      homeBtn: "Back to home",
      githubBtn: "GitHub profile",
    },
  },
  ar: {
    meta: {
      title: "أحمد عمار (@byahmadammar) | أدوات Rust و Windows",
      description:
        "الموقع الشخصي لأحمد عمار (@byahmadammar)، طالب ثانوي في مصر يبني أدوات محلية بلغة Rust لنظام Windows والأمان ودعم العربية RTL.",
      notFoundTitle: "404: الصفحة غير موجودة | أحمد عمار",
      notFoundDescription: "هذه الصفحة غير موجودة على موقع أحمد عمار.",
    },
    skipLink: "الانتقال إلى المحتوى الرئيسي",
    nav: {
      primaryLabel: "القائمة الرئيسية",
      mobileLabel: "قائمة الهاتف",
      projects: "أعمال مختارة",
      archive: "الأرشيف",
      oss: "المصدر المفتوح",
      contact: "روابط",
      openMenu: "فتح القائمة",
      closeMenu: "إغلاق القائمة",
      homeSuffix: " العودة للأعلى",
      portfolioHomeSuffix: " العودة للرئيسية",
    },
    controls: {
      langLabel: "EN",
      langAria: "EN: التبديل للإنجليزية",
      langAnnounce: "تم التبديل للعربية",
      themeLabel: "الوضع الداكن",
      themeAnnounceDark: "تم تفعيل الوضع الداكن",
      themeAnnounceLight: "تم تفعيل الوضع الفاتح",
      copiedToast: "تم النسخ",
      copyFailedToast: "تعذّر النسخ: حدد النص وانسخه يدويًا",
    },
    motion: {
      toggle: {
        label: "الحركة",
        full: "كاملة",
        calm: "هادئة",
        ariaFull: "الحركة: كاملة (التبديل للهادئة)",
        ariaCalm: "الحركة: هادئة (التبديل للكاملة)",
        announceFull: "تم تفعيل الحركة الكاملة",
        announceCalm: "تم تفعيل الحركة الهادئة",
      },
    },
    masthead: {
      location: "مصر",
      title: "أحمد عمار",
      bio: "طالب ثانوي في مصر. أبني أدوات بلغة Rust لنظام Windows والأمان وأدوات البرمجة ودعم العربية RTL. كل أداة تصدر كملف محمول (Static-CRT) بفحص محلي، وتعمل على جهازك بدون سحابة.",
      githubLink: "حساب GitHub (@byahmadammar)",
      scoopLink: "مستودع Scoop",
      xLink: "X / تويتر",
      selectedLabel: "مشاريع مختارة",
      selectedFooter: "8 أدوات Rust مفتوحة · 3 إصلاحات مدمجة في RustyFiles",
      scrollCue: "مرّر للأسفل",
      playgroundLabel:
        "مساحة تفاعلية: اضغط على أي مشروع للانتقال لتفاصيله، أو اسحب العناصر وحرّكها.",
      playgroundOpenProject: "عرض {name} في الأعمال المختارة",
      playgroundHint: "اسحب أو حرّك",
    },
    kinetic: {
      ribbonA: "محلي أولًا · Rust · Windows · Static-CRT",
      ribbonB: "فحص محلي · بدون تتبّع · عربي RTL · مصدر مفتوح",
      ribbonC: "فحص · مراجعة · تنظيف · حماية",
      ribbonD: "8 أدوات Rust · 3 إصلاحات مدمجة · مصر",
    },
    showcase: {
      sectionLabel: "معاينة البرامج",
      regionLabel: "لقطات من البرامج المختارة",
      progressLabel: "شرائح المعاينة",
      dotsLabel: "تبديل اللقطة",
      openProject: "انتقل للتفاصيل",
      slideStatus: "لقطة {current} من {total}: {name}",
      windowTitle: "لقطات من الإصدارات",
      aegisWinTitle: "AegisFiles · مدير الملفات",
      aegisWinDesc:
        "مدير ملفات محمول لنظام Windows 11 بسمات WCAG AA+/AAA على 9 أسطح وبحث Everything وسجلات استرداد.",
      aegisRtlTitle: "AegisFiles · العربية RTL",
      aegisRtlDesc:
        "واجهة عربية كاملة من اليمين لليسار مع بحث عربي مرن وتحصين URI وتنظيف علامات BiDi عند F2.",
      buildGuiTitle: "BuildReap · واجهة Aegis Native",
      buildGuiDesc:
        "ينظّف مخلفات البناء وكاش نماذج AI المحلية عبر 74 قاعدة مع تحصين Ollama وحساب دقيق لروابط NTFS.",
      buildTuiTitle: "BuildReap · واجهة الطرفية",
      buildTuiDesc:
        "ملف Static-CRT واحد يضم واجهة egui فاتحة وداكنة وواجهة ratatui الطرفية وتقارير HTML بدون JS و MCP.",
      clipVaultTitle: "ClipAegis · خزنة الحافظة",
      clipVaultDesc:
        "خزنة حافظة مشفرة بتشفير DPAPI و AES-256-GCM بواجهة Aegis Native وعربي RTL و65 قاعدة أسرار و WinRT OCR.",
      projMedicTitle: "ProjMedic · فاحص Premiere",
      projMedicDesc:
        "فحص مشاريع .prproj محليًا وإعادة ربط اللقطات ببصمات BLAKE3 بواجهة Aegis Native بالعربية والإنجليزية.",
    },
    split: {
      sectionLabel: "كيف أبني أدواتي",
      lightKicker: "الطريقة",
      lightStatement: "أدوات Rust محلية لنظام Windows.",
      lightNote: "ملفات محمولة، وفحص محلي، وبدون تتبّع.",
      darkKicker: "الإصدارات",
      darkStatement: "ملفات Static-CRT محمولة ومفحوصة محليًا.",
      darkNote: "مبنية بخيار +crt-static ومجرّبة على حالات Win32 و NTFS الحقيقية.",
      stageHint: "مرّر للأسفل",
    },
    story: {
      kicker: "كيف أبني أدواتي",
      introHeading: "مبنية في مصر، وكودها مفتوح.",
      introLead:
        "كل أداة هنا بدأت من مشكلة قابلتني فعلًا على Windows أو أثناء البرمجة: بحث بطيء، أو ملفات بناء تأخذ مساحة ضخمة، أو سجلات طرفية مليئة بالضوضاء، أو دعم ضعيف للعربية RTL. كودها مفتوح بلغة Rust وتعمل محليًا بدون تتبّع.",
      continueHint: "أكمل إلى الأعمال المختارة",
    },
    projects: {
      title: "أعمال مختارة",
      subtitle:
        "أربع أدوات رئيسية بلغة Rust مع لقطات Aegis Native وملاحظات أمان وتجارب صغيرة في المتصفح. مرّر أو اسحب أفقيًا.",
      swipeHint: "مرّر أو اسحب",
      railTabsLabel: "شرائح الأعمال المختارة",
      railRegionLabel: "المشاريع المختارة",
      railPrev: "المشروع السابق",
      railNext: "المشروع التالي",
      railSlideAnnounce: "عرض المشروع {current} من {total}: {name}",
      archiveTitle: "أرشيف المشاريع",
      archiveSubtitle:
        "أربع أدوات Rust أخرى لكل منها صفحتها ولقطات Aegis Native الخاصة بها، مع مستودع Scoop ومشروع خاص.",
      filterLabel: "تصفية الأرشيف حسب النوع",
      searchPlaceholder: "ابحث بالاسم أو Rust أو DPAPI أو Win32…",
      searchLabel: "البحث في الأرشيف",
      clearSearchLabel: "مسح البحث",
      filterStatus: "عرض {count} من {total} مشاريع",
      emptyMessage: "لا توجد مشاريع تطابق هذا البحث أو التصفية.",
      resetFilters: "إظهار الكل",
      expandDetails: "عرض التفاصيل",
      collapseDetails: "إخفاء التفاصيل",
      previewOpen: "المعاينة والملاحظات",
      previewClose: "إخفاء المعاينة",
      inspectBtn: "المواصفات",
      notesBtn: "ملاحظات",
      repoBtn: "الكود",
      releaseBtn: "الإصدار",
      copyBtn: "نسخ",
      copiedBtn: "تم النسخ",
      copyAriaPrefix: "نسخ أمر مشروع",
      privateBadgeNote: "مستودع خاص",
      mcpHeading: "أدوات MCP",
      installHeading: "التثبيت والتشغيل",
      dialogLabel: "مواصفات المشروع",
      dialogClose: "إغلاق المواصفات",
      dialogHighlightsTitle: "أبرز المزايا",
      dialogArchitectureTitle: "التصميم والأمان",
      dialogStackTitle: "التقنيات",
      dialogFactLicense: "الترخيص",
      dialogFactInterface: "الواجهات",
      dialogFactDistribution: "التوزيع",
      dialogFactSafety: "الأمان",
      dialogUnavailable: "خاص / لم يُنشر بعد",
      lightboxLabel: "عرض الصورة بالحجم الكامل",
      lightboxClose: "إغلاق الصورة",
      lightboxOpenRaw: "فتح الصورة الأصلية",
      openFullSize: "الحجم الكامل",
    },
    project: {
      page: {
        backToWork: "كل المشاريع",
        projectPageLink: "صفحة المشروع",
        sourceBtn: "الكود",
        releaseBtn: "أحدث إصدار",
        installLabel: "التثبيت",
        runLabel: "التشغيل",
        howItWorksEyebrow: "كيف يعمل من الداخل",
        howItWorksTitle: "كيف يعمل",
        howItWorksSubtitle: "ما يفعله البرنامج وكيف يحافظ على أمان ملفاتك محليًا.",
        detailsEyebrow: "المواصفات والفحوصات",
        detailsTitle: "التفاصيل والمواصفات",
        detailsSubtitle: "الواجهات وطريقة التوزيع وفحوصات الأمان وأوامر التشغيل.",
        architectureHeading: "ملاحظات",
        creditsTitle: "المصدر والترخيص",
        mitLicenseNote:
          "مشروع مفتوح المصدر برخصة MIT. الكود الكامل والإصدارات على GitHub:",
        dualLicenseNote:
          "مرخّص بترخيص مزدوج MIT أو Apache-2.0. الكود الكامل والإصدارات على GitHub:",
        mcpToolsLabel: "أدوات MCP",
        nextProjectLabel: "التالي",
        viewProjectAria: "فتح صفحة مشروع {name}",
        problemLabel: "المشكلة",
        contributionLabel: "ما بنيته",
        decisionLabel: "التصميم والأمان",
        stepLabel: "الخطوة {num}",
        slides: {
          aegisfiles: {
            slide0Title: "AegisFiles · واجهة Windows 11",
            slide0Desc:
              "مدير ملفات محمول بواجهة GPUI و Direct3D 11 مع سمات Aegis Native وبحث Everything IPC وفحص SHA-256 بدون أي كتابة في Registry.",
            slide1Title: "AegisFiles · الواجهة العربية RTL",
            slide1Desc:
              "واجهة عربية كاملة من اليمين لليسار مع بحث عربي مرن وتنظيف علامات BiDi عند F2 وسجلات استرداد .rnj v2.",
            slide2Title: "AegisFiles · شاشة البداية وتدقيق 9 أسطح WCAG",
            slide2Desc:
              "شاشة بداية نظيفة بتصميم Aegis Native مدعومة بتدقيق تباين WCAG AA+/AAA على 9 أسطح وتحصين روابط السمات.",
          },
          buildreap: {
            slide0Title: "BuildReap · واجهة Aegis Native الفاتحة",
            slide0Desc:
              "واجهة egui ثنائية اللغة تحسب المساحة الفعلية على NTFS عبر 74 قاعدة لمخلفات البناء وكاش نماذج AI مع إثباتات الأمان لكل صف.",
            slide1Title: "BuildReap · واجهة Aegis Native الداكنة",
            slide1Desc:
              "وضع داكن عالي التباين مع تحصين Ollama وتنظيف عرض BiDi و ANSI ومحاكاة خطط Dry-Run الموقّعة عبر SHA-256.",
            slide2Title: "BuildReap · واجهة الطرفية TUI",
            slide2Desc:
              "ملف Static-CRT واحد يجمع واجهة egui الفاتحة والداكنة وواجهة ratatui وتقارير HTML بدون JavaScript و CLI وخادم MCP.",
          },
          clipaegis: {
            slide0Title: "ClipAegis · الخزنة بالوضع الفاتح",
            slide0Desc:
              "خزنة حافظة مشفرة بتشفير DPAPI و AES-256-GCM مع حجب فوري للأسرار ومسح تلقائي بعد 30 ثانية و WinRT OCR محلي.",
            slide1Title: "ClipAegis · الخزنة بالوضع الداكن",
            slide1Desc:
              "واجهة Graphite داكنة مع فلتر 65 قاعدة DFA في الذاكرة وتنظيف BiDi و C1 ومسح طارئ في 9.52 ms.",
            slide2Title: "ClipAegis · العربية RTL واللصق المنقّح",
            slide2Desc:
              "واجهة عربية RTL كاملة مع بحث عربي مرن ولوحة معاينة حية ومنظّف اللصق الذكي عبر Ctrl+Shift+R.",
          },
          agentscrub: {
            slide0Title: "تقرير التدقيق الجدولي بتصميم Aegis Native",
            slide0Desc:
              "إحصاءات --stats مرتبة على stderr تعرض تقليص الأسطر والبايتات والتوكنات والأسرار المحجوبة مع بقاء stdout نظيفًا.",
            slide1Title: "تحصين C1 و OSC52 و BiDi وخادم MCP",
            slide1Desc:
              "يزيل تسلسلات C1 و OSC 52 وعلامات BiDi ويخفي مفاتيح PEM و PGP المقطوعة والمرمّزة في JSON مع 4 أدوات MCP بسياسة forbid(unsafe_code).",
            slide1LeftHead: "أدوات MCP عبر stdio",
            slide1RightHead: "أمان وبناء v0.2.0",
          },
          projmedic: {
            slide0Title: "ProjMedic · لوحة الفحص الفاتحة",
            slide0Desc:
              "لوحة فحص محلية لمشاريع Adobe Premiere Pro (.prproj) تعرض الوسائط المتصلة والمفقودة والمكررة وحجم الكاش بدون فتح البرنامج.",
            slide1Title: "ProjMedic · لوحة الفحص الداكنة",
            slide1Desc:
              "واجهة Graphite داكنة مع إعادة ربط متوازية ببصمات BLAKE3 الجزئية وإصلاح XML بالبايت بسياسة forbid(unsafe_code).",
            slide2Title: "ProjMedic · الواجهة العربية RTL الكاملة",
            slide2Desc:
              "واجهة عربية أصلية من اليمين لليسار إلى جانب تقارير HTML5 بدون JavaScript و Markdown المحصّن و JSON.",
          },
          persistwatch: {
            slide0Title: "PersistWatch · واجهة TUI وفاحص الأدلة",
            slide0Desc:
              "واجهة ratatui للقراءة فقط تفحص 7 مسارات للتشغيل التلقائي في Windows مع حالة WinVerifyTrust وتقييم MITRE ATT&CK ورصد التغييرات.",
            slide1Title: "PersistWatch · تقرير HTML بدون JavaScript",
            slide1Desc:
              "تقرير HTML مستقل يعمل محليًا مع تبديل فاتح وداكن وفلاتر خطورة وتغييرات بـ CSS خالص وسياسة CSP صارمة وتنظيف BiDi و ANSI.",
          },
          netledger: {
            slide0Title: "NetLedger · واجهة TUI الحية للاتصالات الصادرة",
            slide0Desc:
              "واجهة ratatui للقراءة فقط بدون Kernel Driver تربط اتصالات TCPv4/TCPv6 بالبرامج وبصمات SHA-256 و FCrDNS وحالة WinVerifyTrust.",
            slide1Title: "معمارية IP Helper للقراءة فقط وسجل SQLite WAL",
            slide1Desc:
              "بدون تعريفات نواة أو تعديل الجدار الناري، مع فحص Authenticode محليًا ووضع --no-dns المعزول وتحصين BiDi و ANSI و CSV.",
            slide1LeftHead: "ضمانات القراءة فقط",
            slide1RightHead: "سجل الأساس والتصدير في v0.2.0",
          },
          installdiff: {
            slide0Title: "InstallDiff · تقرير الفروق الطرفي",
            slide0Desc:
              "تقرير طرفي منظم قبل وبعد التثبيت عبر 8 نطاقات في Windows مع تصفية ضوضاء النظام ومنقّي عرض BiDi و ANSI و C1.",
            slide1Title: "InstallDiff · تقرير HTML بدون JavaScript",
            slide1Desc:
              "تقرير HTML محلي فاتح وداكن عبر --format html بفلاتر CSS خالصة وجداول GFM محصّنة وملفات تراجع .reg قابلة للمراجعة.",
          },
        },
        meta: {
          aegisfiles: {
            title: "AegisFiles v1.3.3 | مدير ملفات محمول لنظام Windows 11 · أحمد عمار",
            description:
              "AegisFiles v1.3.3 من أحمد عمار: مدير ملفات محمول بلغة Rust وواجهة GPUI بسمات WCAG AA+/AAA على 9 أسطح وبحث Everything والعربية RTL وتحصين URI و BiDi.",
            ogAlt:
              "AegisFiles v1.3.3: مدير ملفات محمول لنظام Windows 11 بسمات Aegis Native والعربية RTL وسجلات الاسترداد",
          },
          buildreap: {
            title: "BuildReap v1.2.0 | تنظيف مخلفات البناء وكاش AI · أحمد عمار",
            description:
              "BuildReap v1.2.0 من أحمد عمار: ملف Rust واحد بواجهة Aegis Native و Graphite TUI وتقارير HTML بدون JS وتحصين Ollama عبر 74 قاعدة NTFS.",
            ogAlt:
              "BuildReap v1.2.0: تنظيف مخلفات البناء وكاش نماذج AI على NTFS بواجهة Aegis Native عبر 74 قاعدة",
          },
          agentscrub: {
            title: "AgentScrub v0.2.0 | ضغط سجلات الطرفية وإخفاء الأسرار · أحمد عمار",
            description:
              "AgentScrub v0.2.0 من أحمد عمار: أداة CLI بلغة Rust وخادم MCP عبر stdio بتقارير تدقيق جدولية وتحصين C1 و OSC52 و BiDi بدون unsafe_code.",
            ogAlt:
              "AgentScrub v0.2.0: ضغط سجلات الطرفية وإخفاء الأسرار مع تحصين C1 و OSC52 و BiDi و MCP",
          },
          clipaegis: {
            title: "ClipAegis v1.2.0 | خزنة حافظة مشفرة لنظام Windows · أحمد عمار",
            description:
              "ClipAegis v1.2.0 من أحمد عمار: خزنة حافظة محمولة بواجهة Aegis Native وعربي RTL وتشفير DPAPI و AES-256-GCM وفلتر 65 قاعدة وتحصين BiDi و C1.",
            ogAlt:
              "ClipAegis v1.2.0: خزنة حافظة مشفرة لنظام Windows بواجهة Aegis Native وتشفير DPAPI و AES-256-GCM",
          },
          projmedic: {
            title: "ProjMedic v1.1.0 | فحص وإعادة ربط مشاريع Premiere Pro · أحمد عمار",
            description:
              "ProjMedic v1.1.0 من أحمد عمار: أداة Rust 2024 محلية لفحص ملفات .prproj وإعادة ربط اللقطات ببصمات BLAKE3 بواجهة Aegis Native بالعربية والإنجليزية.",
            ogAlt:
              "ProjMedic v1.1.0: فحص وإعادة ربط ملفات Premiere Pro (.prproj) محليًا بواجهة Aegis Native",
          },
          persistwatch: {
            title: "PersistWatch v1.1.0 | فاحص التشغيل التلقائي في Windows · أحمد عمار",
            description:
              "PersistWatch v1.1.0 من أحمد عمار: فاحص للقراءة فقط لنقاط التشغيل التلقائي في Windows بواجهة Graphite TUI وتقارير HTML بدون JS و WinVerifyTrust و MITRE ATT&CK.",
            ogAlt:
              "PersistWatch v1.1.0: فاحص للقراءة فقط للتشغيل التلقائي في Windows بواجهة TUI وتقارير HTML بدون JS",
          },
          netledger: {
            title: "NetLedger v0.2.0 | مسجّل الاتصالات الصادرة في Windows · أحمد عمار",
            description:
              "NetLedger v0.2.0 من أحمد عمار: مسجّل للقراءة فقط لاتصالات TCPv4/TCPv6 الصادرة بدون Kernel Driver بواجهة Graphite TUI وسجل SQLite WAL وتحصين BiDi و CSV.",
            ogAlt:
              "NetLedger v0.2.0: مسجّل للقراءة فقط للاتصالات الصادرة في Windows بدون Kernel Driver وواجهة TUI",
          },
          installdiff: {
            title: "InstallDiff v1.1.0 | مقارنة Windows قبل وبعد التثبيت · أحمد عمار",
            description:
              "InstallDiff v1.1.0 من أحمد عمار: أداة مقارنة قبل وبعد التثبيت عبر 8 نطاقات في Windows مع تقارير CLI و HTML بدون JS و GFM محصّنة وملفات تراجع .reg.",
            ogAlt:
              "InstallDiff v1.1.0: مقارنة Windows قبل التثبيت وبعده مع تقارير HTML بدون JS وملفات تراجع .reg",
          },
        },
      },
    },
    artifacts: {
      aegisfiles: {
        tabWin11: "واجهة Windows 11",
        tabRtl: "العربية RTL",
        tabSplash: "شاشة البداية",
        tabSample: "البحث والسجل",
        win11Caption: "لقطة من AegisFiles v1.3.3 بالوضع الداكن على Windows 11.",
        rtlCaption: "لقطة من AegisFiles v1.3.3 بالواجهة العربية RTL على Windows 11.",
        splashCaption:
          "شاشة بداية AegisFiles v1.3.3 بتصميم Aegis Native المدعوم بتدقيق تباين WCAG AA+/AAA على 9 أسطح.",
        sampleNote:
          "تجربة صغيرة في المتصفح لمرونة البحث العربي (أ/إ/آ ← ا، ة ← ه، ى ← ي) والتراجع بسجل .rnj v2 على 5 ملفات.",
        searchPlaceholder: "جرّب بالعربي أو الإنجليزي: احمد، النهائيه، sha256",
        searchAria: "تصفية الملفات التجريبية",
        renameBtn: "إعادة تسمية (.rnj v2)",
        undoBtn: "تراجع",
        allBtn: "الكل",
        journalIdle: "سجل .rnj v2 جاهز: تم تحميل 5 ملفات للتجربة.",
        journalRenamed:
          "حُفظ سجل .rnj v2: تم تعديل اسم أول ملف وتنظيف علامات BiDi. التراجع جاهز.",
        journalUndone: "تم التراجع ورجع اسم الملف السابق من سجل .rnj v2.",
        noMatches: "لا توجد ملفات تطابق",
      },
      buildreap: {
        tabGui: "الوضع الفاتح",
        tabDark: "الوضع الداكن",
        tabTui: "الطرفية TUI",
        tabSample: "توقيع الخطة",
        guiCaption:
          "لقطة من واجهة BuildReap v1.2.0 الفاتحة بتصميم Aegis Native تعرض مساحات NTFS وكاش AI وإثباتات الأمان.",
        darkCaption:
          "لقطة من واجهة BuildReap v1.2.0 الداكنة بتصميم Aegis Native مع لوحة Row Inspector وتحصين Ollama.",
        tuiCaption:
          "لقطة من واجهة الطرفية ratatui في BuildReap v1.2.0 مع حساب دقيق لروابط NTFS الصلبة.",
        sampleNote:
          "تجربة في المتصفح باستخدام Web Crypto SHA-256 على 6 مجلدات افتراضية. اختر العناصر ووقّع خطة Dry-Run أو جرّب تعديل حرف واحد.",
        selectedLabel: "المحدد للتنظيف",
        targetsUnit: "عناصر",
        shieldedTag: "محمي",
        generateBtn: "توقيع الخطة (SHA-256)",
        tamperBtn: "جرّب تعديل حرف واحد",
        planIdle: "اختر العناصر بالأعلى ثم وقّع الخطة لحساب بصمة SHA-256.",
        planStale: "تغيّر الاختيار بعد التوقيع. وقّع الخطة من جديد لتحديث البصمة.",
        planReadyPrefix: "بصمة الخطة plan_sha256:",
      },
      agentscrub: {
        tabStats: "تقرير الإحصاءات",
        tabSourced: "مثال README",
        tabSample: "جرّب الفلتر",
        statsCaption:
          "لقطة من تقرير AgentScrub v0.2.0 الجدولي عبر --stats على stderr يعرض التوفير في الأسطر والبايتات والتوكنات.",
        sourcedCaption:
          "من README لمشروع byahmadammar/agentscrub: تمرير 248 سطرًا عبر agentscrub --stats --summary-footer.",
        beforeHeading: "الإدخال الخام (248 سطرًا)",
        afterHeading: "المخرج بعد التنظيف stdout (15 سطرًا)",
        stderrHeading: "تقرير stderr",
        sampleNote:
          "تجربة مباشرة في المتصفح: عدّل السجل أو بدّل الأمثلة وجرّب تشغيل وإيقاف مراحل الفلتر.",
        copyBtn: "نسخ المخرج",
        inputLabel: "سجل الطرفية الخام (قابل للتعديل)",
        outputLabel: "المخرج النظيف (مباشر)",
        metricLines: "الأسطر",
        metricTokens: "التوكنات تقريبًا",
        metricSecrets: "أسرار محجوبة",
        toggleRedact: "إخفاء الأسرار",
        toggleProgress: "ضغط شرائط التقدم",
        toggleDedup: "دمج تكرار INFO",
      },
      clipaegis: {
        tabLight: "الوضع الفاتح",
        tabDark: "الوضع الداكن",
        tabRtl: "العربية RTL",
        tabVault: "الخزنة و MCP",
        lightCaption:
          "لقطة من ClipAegis v1.2.0 بالوضع الفاتح تعرض حجب الأسرار الفوري والعناصر المثبتة و OCR المحلي.",
        darkCaption:
          "لقطة من ClipAegis v1.2.0 بالوضع الداكن مع تشفير DPAPI و AES-256-GCM و65 قاعدة DFA.",
        rtlCaption:
          "لقطة من ClipAegis v1.2.0 بالواجهة العربية RTL مع البحث العربي المرن ومنقّي اللصق الذكي.",
        vaultCaption:
          "آلية الحماية في ClipAegis v1.2.0: فلتر 65 قاعدة DFA وتحصين BiDi و C1 بالذاكرة وخزنة DPAPI + AES-256-GCM و5 أدوات MCP بفلترة الأسرار.",
        vaultLeftHeading: "فلتر الأسرار والخزنة المشفرة",
        vaultRightHeading: "أدوات stdio MCP بفلترة الأسرار",
      },
    },
    oss: {
      title: "المصدر المفتوح",
      subtitle:
        "إصلاحات أخطاء نزلت في إصدارات فعلية، وإدراجات مدمجة في أدلة مفتوحة، وطلبات دمج مفتوحة على GitHub.",
      filterLabel: "تصفية مساهمات المصدر المفتوح",
      filterStatus: "عرض {count} من {total} مساهمات",
      releaseNotesPrefix: "ملاحظات الإصدار",
      scoopNoteTitle: "ثبّت الأدوات الثماني عبر Scoop",
      scoopNoteDesc:
        "ثبّت AegisFiles و BuildReap و ClipAegis و AgentScrub و ProjMedic و PersistWatch و NetLedger و InstallDiff على Windows ببصمة SHA-256 ثابتة ومجلدات بيانات محمولة منفصلة.",
      scoopCta: "عرض مستودع Scoop",
      scoopTabsLabel: "اختر أمر Scoop للنسخ",
    },
    contact: {
      title: "التواصل والكود",
      lead: "كل الكود العام وبصمات الإصدارات وطلبات الدمج موجودة على GitHub. افتح Issue أو تواصل معي حول Rust أو Windows أو دعم العربية RTL.",
      githubLabel: "حساب GitHub",
      scoopLabel: "مستودع Scoop",
      xLabel: "حساب X / تويتر",
      githubBtn: "حساب GitHub (@byahmadammar)",
      scoopBtn: "مستودع scoop-bucket",
      xBtn: "حساب X / تويتر",
    },
    footer: {
      backToTop: "الأعلى",
      rocketAria: "العودة للأعلى",
      copyright: "© {year} أحمد عمار (@byahmadammar)",
      domainNote: "موقع ثابت · EN / العربية",
    },
    error404: {
      code: "404",
      title: "الصفحة غير موجودة",
      desc: "لا يوجد شيء على هذا الرابط. ارجع للصفحة الرئيسية لمشاهدة المشاريع ومساهمات المصدر المفتوح.",
      homeBtn: "العودة للرئيسية",
      githubBtn: "حساب GitHub",
    },
  },
};
