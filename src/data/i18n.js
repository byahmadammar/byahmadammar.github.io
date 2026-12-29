/**
 * Bilingual UI Dictionary — Ahmed Ammar (English LTR + Arabic RTL)
 * 100% key parity between `en` and `ar` (verified by automated tests).
 */

export const TRANSLATIONS = {
  en: {
    meta: {
      title: "Ahmed Ammar (@byahmadammar) | Rust & Windows Tools",
      description:
        "Ahmed Ammar (@byahmadammar): high-school student in Egypt building portable Rust tools for Windows, coding agents, and Arabic RTL.",
      notFoundTitle: "404: Page Not Found | Ahmed Ammar",
      notFoundDescription: "This page does not exist on Ahmed Ammar's site.",
    },
    skipLink: "Skip to main content",
    nav: {
      primaryLabel: "Main navigation",
      mobileLabel: "Mobile menu",
      projects: "Work",
      archive: "Other tools",
      oss: "Open source",
      contact: "Contact",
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
      bio: "I'm a high-school student in Egypt building portable, offline Rust tools for Windows and coding agents, with full Arabic RTL.",
      githubLink: "GitHub (@byahmadammar)",
      scoopLink: "Scoop bucket",
      xLink: "X / Twitter",
      selectedLabel: "Selected projects",
      selectedFooter: "10 projects · 3 merged fixes in RustyFiles",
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
      ribbonD: "10 Tools · 3 Merged Fixes · Egypt",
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
        "Portable Windows 11 file manager with Everything IPC search and crash-recovery journals.",
      aegisRtlTitle: "AegisFiles · Arabic RTL",
      aegisRtlDesc:
        "Right-to-left Arabic layout with Arabic search normalization and F2 BiDi cleanup.",
      buildGuiTitle: "BuildReap · Desktop GUI",
      buildGuiDesc:
        "Cleans NTFS build folders and local AI caches across 77 rules without double-counting hardlinks.",
      buildTuiTitle: "BuildReap · Terminal TUI",
      buildTuiDesc:
        "One static-CRT binary with an egui GUI, ratatui TUI, CLI, and stdio MCP server.",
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
        "Each tool started from an annoyance on my own Windows PC: slow search, bloated build folders, noisy agent logs, or broken Arabic RTL.",
      continueHint: "Continue to Selected Work",
    },
    projects: {
      title: "Work",
      subtitle:
        "Four open-source Rust tools with release binaries, real screenshots, and local MCP servers.",
      swipeHint: "Scroll or swipe",
      railTabsLabel: "Selected work tabs",
      railRegionLabel: "Selected projects",
      railPrev: "Previous project",
      railNext: "Next project",
      railSlideAnnounce: "Showing project {current} of {total}: {name}",
      archiveTitle: "Other tools",
      archiveSubtitle:
        "Read-only Windows security auditors, an installer differ, an offline Premiere Pro tool, my Scoop bucket, and one private utility.",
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
        backToWork: "All work",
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
        mcpToolsLabel: "MCP Tools",
        nextProjectLabel: "Next",
        viewProjectAria: "Open {name} project page",
        problemLabel: "Problem",
        contributionLabel: "What I built",
        decisionLabel: "Design & safety",
        stepLabel: "Step {num}",
        downloadBtn: "Download {version}",
        screensTitle: "Screens",
        transcriptLabel: "Terminal transcript from the README",
        factsTitle: "Specs",
        factVersion: "Version",
        factLicense: "License",
        factPlatform: "Platform",
        factInterfaces: "Interfaces",
        factPackaging: "Packaging",
        factChecks: "Safety checks",
        factMcp: "MCP tools",
        factRun: "Run",
        how: {
          aegisfiles: [
            {
              title: "Stay inside one portable folder",
              body: "Built on Özer Güzel's MIT-licensed gelenmedya/rustyfiles with a static CRT (+crt-static). Portable mode keeps all settings, caches, and logs inside data\\ with zero Registry or %APPDATA% writes.",
            },
            {
              title: "Search in English and normalized Arabic",
              body: "Queries a running Everything instance over local WM_COPYDATA IPC and falls back to built-in search for unindexed folders. Arabic search unifies أ/إ/آ with ا, ة with ه, and ى with ي, and F2 strips stray BiDi marks.",
            },
            {
              title: "Recover interrupted renames and check hashes",
              body: "Batch renames and file moves write .rnj v2 and .jrn recovery journals first, while Ctrl+Z undo verifies the open file handle before moving a copy to the Recycle Bin. A read-only MCP server (--ce-mcp) exposes search, health checks, and streaming SHA-256 verification.",
            },
          ],
          buildreap: [
            {
              title: "Match real build folders and AI caches",
              body: "Scans 77 rules: 59 project rules, 12 package caches, and 6 local AI model caches (Hugging Face, Ollama, LM Studio, PyTorch). Project rules require both a sibling manifest like Cargo.toml or package.json and an internal build marker so ordinary folders named target never match.",
            },
            {
              title: "Count physical NTFS bytes once",
              body: "Reads Win32 GetCompressedFileSizeW and file IDs from GetFileInformationByHandle so hardlinked pnpm store files are never double-counted. Dirty Git worktrees, running compiler processes, open Win32 locks, and paths in keep_list.json stay shielded.",
            },
            {
              title: "Verify a signed dry-run plan before delete",
              body: "Every cleanup generates a SHA-256 plan pinned to Win32 file IDs and modification times, and re-checks them right before deletion to stop TOCTOU swaps. Nested NTFS junctions are unlinked without recursing into their targets.",
            },
          ],
          agentscrub: [
            {
              title: "Collapse terminal floods while pinning errors",
              body: "Strips ANSI escape codes, \\r progress redraws, and Braille spinners, then collapses repeated timestamped log lines. Compiler errors and stack traces are pinned before deduplication so failure diagnostics stay intact.",
            },
            {
              title: "Redact credentials before agents read stdout",
              body: "Masks API keys, cloud tokens, database URL passwords, JWTs, and PEM blocks across 25+ pattern rules plus a Shannon entropy check that skips git SHAs, UUIDs, and file paths. Optional stats print to stderr so piped stdout stays clean.",
            },
            {
              title: "Run in a pipe or over local stdio MCP",
              body: "Compiled with #![forbid(unsafe_code)] and zero external runtime dependencies on Windows, macOS, and Linux. Run agentscrub mcp for local JSON-RPC tools (scrub_log, scrub_file, analyze_secrets); command execution stays off unless you pass --allow-exec.",
            },
          ],
          clipaegis: [
            {
              title: "Intercept copied secrets in RAM",
              body: "Runs 65 DFA secret rules plus Luhn, BIP-39, and URL-credential checks in memory before touching disk, and honors Windows 11 clipboard exclusion flags from password managers. Matched secrets write zero bytes to disk and auto-clear from the OS clipboard after 30 seconds.",
            },
            {
              title: "Encrypt history and run OCR offline",
              body: "Normal clips and screenshots are encrypted locally with a DPAPI-wrapped master key and AES-256-GCM using zeroed key buffers and atomic MoveFileExW saves. Copied images run through offline Windows.Media.Ocr for English and Arabic text, then pass through the same secret filter.",
            },
            {
              title: "Sanitize pastes and MCP reads",
              body: "Press Ctrl+Shift+R to strip URL tracking parameters and mask Windows user paths on demand, or hit Ctrl+Alt+Backspace twice for a sub-10 ms cryptographic panic wipe (9.52 ms on v1.1.0). Five stdio MCP tools serve only redacted clips to coding agents.",
            },
          ],
        },
        slides: {
          aegisfiles: {
            slide0Title: "AegisFiles · Windows 11 Workspace",
            slide0Desc:
              "Portable GPUI + Direct3D 11 file manager with Everything WM_COPYDATA search, streaming SHA-256 checks, and zero Registry writes.",
            slide1Title: "AegisFiles · Arabic RTL",
            slide1Desc:
              "Right-to-left Arabic layout with Arabic search normalization, F2 BiDi mark cleanup, and .rnj v2 recovery journals.",
          },
          buildreap: {
            slide0Title: "BuildReap · Desktop GUI",
            slide0Desc:
              "EN/AR egui desktop UI reporting real physical NTFS bytes across 77 build-folder and local AI cache rules.",
            slide1Title: "BuildReap · Terminal TUI",
            slide1Desc:
              "One static-CRT binary with egui desktop, ratatui TUI, clap CLI, and stdio MCP using SHA-256 signed dry-run plans.",
          },
          agentscrub: {
            slide0Title: "Log Compression & Secret Redaction",
            slide0Desc:
              "Strips ANSI spinner floods and collapses repeated INFO bursts while keeping compiler errors intact and hiding leaked credentials.",
            slide0LeftHead: "Raw terminal input",
            slide0RightHead: "Scrubbed stdout",
            slide1Title: "Local stdio MCP & Safety Rules",
            slide1Desc:
              "Optional local stdio MCP server with 25+ secret rules, Shannon entropy checks, zero runtime dependencies, and opt-in --allow-exec.",
            slide1LeftHead: "MCP stdio tools",
            slide1RightHead: "Safety & build",
          },
          clipaegis: {
            slide0Title: "In-Memory Secret Filter & Vault",
            slide0Desc:
              "Filters 65 secret patterns plus Luhn and BIP-39 in RAM before anything hits disk, encrypting normal clips with DPAPI + AES-256-GCM.",
            slide0LeftHead: "In-memory secret filter",
            slide0RightHead: "Encrypted DPAPI + AES-256-GCM vault",
            slide1Title: "Redacting Local MCP Server",
            slide1Desc:
              "Lets coding agents search encrypted clipboard history over local stdio with zero open ports and no raw secrets ever returned.",
            slide1LeftHead: "Redacting MCP tools",
            slide1RightHead: "Security & install",
          },
        },
        meta: {
          aegisfiles: {
            title: "AegisFiles | Portable Windows 11 File Manager · Ahmed Ammar",
            description:
              "AegisFiles v1.3.2 by Ahmed Ammar: portable Rust + GPUI Windows 11 file manager with Everything search, Arabic RTL, recovery journals, and MCP.",
            ogAlt:
              "AegisFiles: portable Windows 11 file manager with Arabic RTL and crash recovery",
          },
          buildreap: {
            title: "BuildReap | NTFS Build & AI Cache Cleaner · Ahmed Ammar",
            description:
              "BuildReap v1.1.0 by Ahmed Ammar: portable Windows Rust cleaner across 77 build and AI cache rules with egui GUI, TUI, CLI, and MCP.",
            ogAlt: "BuildReap: Windows build-folder and local AI cache cleaner across 77 rules",
          },
          agentscrub: {
            title: "AgentScrub | Terminal Log Compressor & Redactor · Ahmed Ammar",
            description:
              "AgentScrub by Ahmed Ammar: cross-platform Rust CLI and stdio MCP server that trims terminal logs and redacts secrets across 25+ rules.",
            ogAlt:
              "AgentScrub: terminal log compressor and secret redactor for coding agents",
          },
          clipaegis: {
            title: "ClipAegis | Encrypted Windows Clipboard Vault · Ahmed Ammar",
            description:
              "ClipAegis v1.1.0 by Ahmed Ammar: portable Windows clipboard vault in Rust with DPAPI + AES-256-GCM, a 65-rule secret filter, WinRT OCR, and MCP.",
            ogAlt:
              "ClipAegis: DPAPI + AES-256-GCM Windows clipboard vault and secret filter",
          },
        },
      },
    },
    artifacts: {
      aegisfiles: {
        tabWin11: "Windows 11",
        tabRtl: "Arabic RTL",
        tabSample: "Search & Journal",
        win11Caption: "AegisFiles v1.3.2 dark workspace on Windows 11.",
        rtlCaption: "AegisFiles v1.3.2 Arabic RTL layout on Windows 11.",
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
        tabGui: "Desktop GUI",
        tabTui: "Terminal TUI",
        tabSample: "Dry-Run Signer",
        guiCaption:
          "BuildReap v1.1.0 egui desktop UI showing NTFS logical, physical, reclaimable, and shared hardlink sizes.",
        tuiCaption: "BuildReap v1.1.0 ratatui terminal UI with hardlink-deduped disk sizes.",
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
        tabSourced: "README Capture",
        tabSample: "Live Scrubber",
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
        tabVault: "Vault Pipeline",
        tabMcp: "Redacting MCP",
        vaultCaption:
          "ClipAegis v1.1.0 security flow: a 65-rule DFA secret filter keeps matched credentials off disk, while DPAPI + AES-256-GCM encrypts normal clips.",
        mcpCaption:
          "ClipAegis v1.1.0 exposes 5 redacting stdio MCP tools so coding agents can read clipboard context without seeing raw secrets.",
        vaultLeftHeading: "In-Memory Secret Filter",
        vaultRightHeading: "Encrypted Local Vault",
        mcpLeftHeading: "stdio MCP Tools",
        mcpRightHeading: "v1.1.0 Safety Checks",
      },
    },
    oss: {
      title: "Open source",
      subtitle:
        "Merged bug fixes, directory entries, and open pull requests on GitHub.",
      mergedHeading: "Merged",
      openHeading: "Open",
      filterLabel: "Filter open-source contributions",
      filterStatus: "Showing {count} of {total} contributions",
      releaseNotesPrefix: "Release notes for",
      scoopNoteTitle: "Install with Scoop",
      scoopNoteDesc:
        "Install AegisFiles, BuildReap, and ClipAegis on Windows with pinned SHA-256 hashes and isolated portable data folders.",
      scoopCta: "View Scoop Bucket",
      scoopTabsLabel: "Choose Scoop command to copy",
    },
    contact: {
      title: "Contact & code",
      installLabel: "Install on Windows with Scoop",
      lead: "Source code, SHA-256 release files, and pull requests are on GitHub.",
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
      desc: "Nothing is at this URL. Head back to the home page for my tools and open-source PRs.",
      homeBtn: "Back to home",
      githubBtn: "GitHub profile",
    },
  },
  ar: {
    meta: {
      title: "أحمد عمار (@byahmadammar) | أدوات Rust و Windows",
      description:
        "أحمد عمار (@byahmadammar): طالب ثانوي في مصر يبني أدوات محمولة بلغة Rust لنظام Windows ووكلاء البرمجة ودعم العربية RTL.",
      notFoundTitle: "404: الصفحة غير موجودة | أحمد عمار",
      notFoundDescription: "هذه الصفحة غير موجودة على موقع أحمد عمار.",
    },
    skipLink: "الانتقال إلى المحتوى الرئيسي",
    nav: {
      primaryLabel: "القائمة الرئيسية",
      mobileLabel: "قائمة الهاتف",
      projects: "الأعمال",
      archive: "أدوات أخرى",
      oss: "المصدر المفتوح",
      contact: "التواصل",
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
      bio: "طالب ثانوي في مصر، أبني أدوات محمولة بلغة Rust لنظام Windows ووكلاء البرمجة بدعم كامل للعربية RTL وبدون أي اتصال بالسحابة.",
      githubLink: "حساب GitHub · @byahmadammar",
      scoopLink: "مستودع Scoop",
      xLink: "X / تويتر",
      selectedLabel: "مشاريع مختارة",
      selectedFooter: "10 مشاريع · 3 إصلاحات مدمجة في RustyFiles",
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
      ribbonD: "10 أدوات · 3 إصلاحات مدمجة · مصر",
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
        "مدير ملفات محمول لنظام Windows 11 مع بحث فوري عبر Everything وسجلات استرداد عند الأعطال.",
      aegisRtlTitle: "AegisFiles · العربية RTL",
      aegisRtlDesc:
        "واجهة عربية كاملة من اليمين لليسار مع بحث عربي مرن وتنظيف علامات BiDi عند F2.",
      buildGuiTitle: "BuildReap · واجهة سطح المكتب",
      buildGuiDesc:
        "ينظّف مجلدات البناء وكاش نماذج AI المحلية عبر 77 قاعدة بحساب دقيق لروابط NTFS الصلبة.",
      buildTuiTitle: "BuildReap · واجهة الطرفية",
      buildTuiDesc:
        "ملف Static-CRT واحد يضم واجهة egui وواجهة ratatui الطرفية و CLI وخادم MCP عبر stdio.",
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
        "كل أداة هنا بدأت من مشكلة قابلتني على جهازي: بحث بطيء، أو مجلدات بناء تملأ القرص، أو مخرجات طرفية مزدحمة، أو دعم مكسور للعربية RTL.",
      continueHint: "أكمل إلى الأعمال المختارة",
    },
    projects: {
      title: "الأعمال",
      subtitle:
        "أربع أدوات مفتوحة المصدر بلغة Rust مع إصدارات جاهزة ولقطات حقيقية وخوادم MCP محلية.",
      swipeHint: "مرّر أو اسحب",
      railTabsLabel: "شرائح الأعمال المختارة",
      railRegionLabel: "المشاريع المختارة",
      railPrev: "المشروع السابق",
      railNext: "المشروع التالي",
      railSlideAnnounce: "عرض المشروع {current} من {total}: {name}",
      archiveTitle: "أدوات أخرى",
      archiveSubtitle:
        "أدوات فحص أمني للقراءة فقط على Windows، وأداة مقارنة التثبيت، وفاحص مشاريع Premiere Pro، ومستودع Scoop، ومشروع خاص.",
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
        backToWork: "كل الأعمال",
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
          "مشروع مفتوح المصدر برخصة MIT. الكود الكامل والإصدارات على GitHub في المستودع:",
        mcpToolsLabel: "أدوات MCP",
        nextProjectLabel: "التالي",
        viewProjectAria: "فتح صفحة مشروع {name}",
        problemLabel: "المشكلة",
        contributionLabel: "ما بنيته",
        decisionLabel: "التصميم والأمان",
        stepLabel: "الخطوة {num}",
        downloadBtn: "تحميل {version}",
        screensTitle: "لقطات من البرنامج",
        transcriptLabel: "نص من الطرفية من ملف README",
        factsTitle: "المواصفات",
        factVersion: "الإصدار",
        factLicense: "الترخيص",
        factPlatform: "النظام",
        factInterfaces: "الواجهات",
        factPackaging: "التوزيع",
        factChecks: "فحوصات الأمان",
        factMcp: "أدوات MCP",
        factRun: "التشغيل",
        how: {
          aegisfiles: [
            {
              title: "كل شيء داخل مجلد محمول واحد",
              body: "مبني على مشروع gelenmedya/rustyfiles برخصة MIT وبخيار Static-CRT. يحفظ الوضع المحمول كل الإعدادات والكاش والسجلات داخل مجلد data بدون أي كتابة في Registry أو %APPDATA%.",
            },
            {
              title: "ابحث بالإنجليزية وبالعربية بدون همزات",
              body: "يتصل ببرنامج Everything المحلي عبر WM_COPYDATA IPC، وينتقل للبحث الداخلي في المجلدات غير المفهرسة. يوحّد البحث العربي أ/إ/آ مع ا، وة مع ه، وى مع ي، ويحذف علامات BiDi الزائدة عند التسمية بمفتاح F2.",
            },
            {
              title: "استرجع العمليات المنقطعة وافحص البصمات",
              body: "تكتب عمليات النقل وإعادة التسمية الجماعية سجلات .rnj v2 و .jrn أولًا، ويتحقق التراجع عبر Ctrl+Z من هوية الملف المفتوح قبل الحذف لسلة المحذوفات. كما يوفّر خادم MCP للقراءة فقط (--ce-mcp) البحث وفحص الوضع المحمول وبصمات SHA-256.",
            },
          ],
          buildreap: [
            {
              title: "طابق مجلدات البناء وكاش AI بدليلين",
              body: "يفحص عبر 77 قاعدة تشمل 59 قاعدة للمشاريع و12 لكاش الحزم و6 لنماذج AI المحلية مثل Hugging Face و Ollama و LM Studio. تشترط قواعد المشاريع وجود ملف المشروع مثل Cargo.toml أو package.json مع علامة بناء داخلية معًا حتى لا يطابق أي مجلد عادي يحمل اسم target.",
            },
            {
              title: "احسب المساحة الفعلية على NTFS بدون تكرار",
              body: "يقرأ الحجم الفعلي عبر GetCompressedFileSizeW وهوية الملف عبر GetFileInformationByHandle فلا يحسب روابط pnpm الصلبة مرتين. ويحمي تلقائيًا مستودعات Git التي فيها تعديلات غير محفوظة، والملفات المفتوحة، والمسارات المثبّتة في keep_list.json.",
            },
            {
              title: "وقّع خطة Dry-Run قبل حذف أي ملف",
              body: "يولّد قبل الحذف خطة موقّعة ببصمة SHA-256 مربوطة بهوية الملفات وتوقيت تعديلها، ويعيد فحصها لحظة التنفيذ لمنع تبديل المسارات (TOCTOU). كما يفك وصلات NTFS Junction بدون الدخول إلى المجلدات الأصلية.",
            },
          ],
          agentscrub: [
            {
              title: "اضغط ضوضاء الطرفية وثبّت رسائل الخطأ",
              body: "يزيل رموز ANSI وتحديثات شرائط التقدم عبر \\r ومؤشرات التحميل، ويدمج أسطر السجل المتكررة. وتُثبَّت أخطاء المترجم و Stack Trace قبل حذف التكرار حتى تبقى تفاصيل العطل كاملة.",
            },
            {
              title: "أخفِ الأسرار قبل وصول المخرجات للوكيل",
              body: "يحجب مفاتيح API والتوكنات وكلمات مرور قواعد البيانات و JWT وملفات PEM عبر أكثر من 25 قاعدة مع فحص Shannon Entropy يتجنب بصمات Git ومعرّفات UUID والمسارات. وتُطبع الإحصاءات على stderr ليبقى stdout نظيفًا عند تمريره عبر pipe.",
            },
            {
              title: "شغّله عبر pipe أو خادم MCP محلي",
              body: "مبني تحت #![forbid(unsafe_code)] بدون أي اعتماديات وقت التشغيل على Windows و macOS و Linux. يوفّر الأمر agentscrub mcp أدوات محلية عبر stdio، ويبقى تنفيذ الأوامر مغلقًا ما لم تمرّر خيار --allow-exec.",
            },
          ],
          clipaegis: [
            {
              title: "اعترض الأسرار المنسوخة في الذاكرة",
              body: "يشغّل 65 قاعدة DFA مع فحوصات Luhn و BIP-39 وروابط الدخول في الذاكرة قبل لمس القرص، ويحترم علامات استثناء الحافظة لبرامج كلمات المرور في Windows 11. السر المكتشف لا يُكتب على القرص ويُمسح من الحافظة تلقائيًا بعد 30 ثانية.",
            },
            {
              title: "شفّر السجل واستخرج نص الصور بدون إنترنت",
              body: "تُشفَّر النصوص والصور العادية محليًا بمفتاح محمي عبر DPAPI وتشفير AES-256-GCM مع تصفير المفاتيح من الذاكرة وحفظ ذري عبر MoveFileExW. وتُقرأ لقطات الشاشة محليًا عبر Windows.Media.Ocr للعربية والإنجليزية ثم تمر على نفس فلتر الأسرار.",
            },
            {
              title: "نظّف اللصق ومخرجات MCP تلقائيًا",
              body: "اضغط Ctrl+Shift+R لحذف معاملات التتبع من الروابط وإخفاء اسم المستخدم من المسارات، أو اضغط Ctrl+Alt+Backspace مرتين للمسح الطارئ للمفاتيح في 9.52 ms. وتقدّم 5 أدوات MCP عبر stdio السجل لوكلاء البرمجة بعد حجب الأسرار.",
            },
          ],
        },
        slides: {
          aegisfiles: {
            slide0Title: "AegisFiles · واجهة Windows 11",
            slide0Desc:
              "مدير ملفات محمول بواجهة GPUI و Direct3D 11 مع بحث Everything IPC وفحص SHA-256 بدون أي كتابة في Registry.",
            slide1Title: "AegisFiles · الواجهة العربية RTL",
            slide1Desc:
              "واجهة عربية كاملة من اليمين لليسار مع بحث عربي مرن وتنظيف علامات BiDi عند F2 وسجلات استرداد .rnj v2.",
          },
          buildreap: {
            slide0Title: "BuildReap · واجهة سطح المكتب",
            slide0Desc:
              "واجهة egui بالعربية والإنجليزية تحسب المساحة الفعلية على NTFS عبر 77 قاعدة لمجلدات البناء وكاش نماذج AI.",
            slide1Title: "BuildReap · واجهة الطرفية TUI",
            slide1Desc:
              "ملف Static-CRT واحد يضم egui و ratatui TUI و CLI وخادم MCP مع خطط معاينة موقّعة عبر SHA-256.",
          },
          agentscrub: {
            slide0Title: "ضغط السجلات وإخفاء الأسرار",
            slide0Desc:
              "يزيل رموز ANSI وشرائط التحميل ويضغط سطور INFO المتكررة مع بقاء أخطاء البناء كما هي وإخفاء مفاتيح API وبيانات الدخول.",
            slide0LeftHead: "الإدخال الخام من الطرفية",
            slide0RightHead: "المخرج بعد التنظيف",
            slide1Title: "خادم MCP المحلي وقواعد الأمان",
            slide1Desc:
              "خادم MCP اختياري عبر stdio مع أكثر من 25 قاعدة للأسرار وتحليل Entropy وسياسة forbid(unsafe_code) وتنفيذ اختياري عبر --allow-exec.",
            slide1LeftHead: "أدوات MCP عبر stdio",
            slide1RightHead: "الأمان والبناء",
          },
          clipaegis: {
            slide0Title: "فلتر أسرار بالذاكرة وخزنة مشفرة",
            slide0Desc:
              "يفحص 65 نمطًا من الأسرار مع Luhn و BIP-39 في الذاكرة قبل الحفظ، ويشفّر الخزنة بتشفير DPAPI و AES-256-GCM مع مسح طارئ في 9.52 ms.",
            slide0LeftHead: "فلتر الأسرار في الذاكرة",
            slide0RightHead: "خزنة مشفرة عبر DPAPI + AES-256-GCM",
            slide1Title: "خادم MCP محلي بفلترة الأسرار",
            slide1Desc:
              "يسمح لوكلاء البرمجة بالبحث في الحافظة المشفرة عبر stdio بدون منافذ مفتوحة، مع ضمان عدم حفظ أو إرسال أي سر خام.",
            slide1LeftHead: "أدوات MCP بفلترة الأسرار",
            slide1RightHead: "الأمان والتثبيت",
          },
        },
        meta: {
          aegisfiles: {
            title: "AegisFiles | مدير ملفات محمول لنظام Windows 11 · أحمد عمار",
            description:
              "AegisFiles v1.3.2 من أحمد عمار: مدير ملفات محمول بلغة Rust وواجهة GPUI لنظام Windows 11 مع بحث Everything والعربية RTL وسجلات استرداد.",
            ogAlt:
              "AegisFiles: مدير ملفات محمول لنظام Windows 11 مع العربية RTL وسجلات الاسترداد",
          },
          buildreap: {
            title: "BuildReap | تنظيف مخلفات البناء وكاش AI · أحمد عمار",
            description:
              "BuildReap v1.1.0 من أحمد عمار: ملف Rust محمول لنظام Windows لتنظيف مجلدات البناء وكاش AI عبر 77 قاعدة بواجهة egui و TUI و CLI و MCP.",
            ogAlt: "BuildReap: تنظيف مجلدات البناء وكاش نماذج AI على Windows عبر 77 قاعدة",
          },
          agentscrub: {
            title: "AgentScrub | ضغط سجلات الطرفية وإخفاء الأسرار · أحمد عمار",
            description:
              "AgentScrub من أحمد عمار: أداة CLI بلغة Rust وخادم MCP عبر stdio لضغط سجلات الطرفية وإخفاء الأسرار عبر أكثر من 25 قاعدة.",
            ogAlt: "AgentScrub: ضغط سجلات الطرفية وإخفاء الأسرار لوكلاء البرمجة",
          },
          clipaegis: {
            title: "ClipAegis | خزنة حافظة مشفرة لنظام Windows · أحمد عمار",
            description:
              "ClipAegis v1.1.0 من أحمد عمار: خزنة حافظة محمولة بلغة Rust لنظام Windows بتشفير DPAPI و AES-256-GCM وفلتر 65 قاعدة و OCR محلي و MCP.",
            ogAlt: "ClipAegis: خزنة حافظة مشفرة لنظام Windows بتشفير DPAPI و AES-256-GCM",
          },
        },
      },
    },
    artifacts: {
      aegisfiles: {
        tabWin11: "واجهة Windows 11",
        tabRtl: "العربية RTL",
        tabSample: "البحث والسجل",
        win11Caption: "لقطة من AegisFiles v1.3.2 بالوضع الداكن على Windows 11.",
        rtlCaption: "لقطة من AegisFiles v1.3.2 بالواجهة العربية RTL على Windows 11.",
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
        tabGui: "واجهة سطح المكتب",
        tabTui: "واجهة الطرفية TUI",
        tabSample: "توقيع الخطة",
        guiCaption:
          "لقطة من واجهة BuildReap v1.1.0 تعرض حساب مساحة NTFS والروابط الصلبة (Hardlinks).",
        tuiCaption: "لقطة من واجهة الطرفية ratatui في BuildReap v1.1.0.",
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
        tabSourced: "مثال README",
        tabSample: "جرّب الفلتر",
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
        tabVault: "مسار الخزنة",
        tabMcp: "خادم MCP بفلترة الأسرار",
        vaultCaption:
          "آلية الحماية في ClipAegis v1.1.0: فلتر عبر 65 قاعدة DFA يمنع حفظ الأسرار على القرص، وتشفير DPAPI + AES-256-GCM يحمي باقي السجل.",
        mcpCaption:
          "يوفّر ClipAegis v1.1.0 خمس أدوات MCP عبر stdio لوكلاء البرمجة بحيث يقرؤون السياق بدون وصول أي سر خام.",
        vaultLeftHeading: "فلتر الأسرار في الذاكرة",
        vaultRightHeading: "التخزين المحلي المشفّر",
        mcpLeftHeading: "أدوات stdio MCP",
        mcpRightHeading: "فحوصات الإصدار v1.1.0",
      },
    },
    oss: {
      title: "المصدر المفتوح",
      subtitle:
        "إصلاحات أخطاء مدمجة، وإدراجات في أدلة المجتمع، وطلبات دمج مفتوحة على GitHub.",
      mergedHeading: "مدمجة",
      openHeading: "مفتوحة",
      filterLabel: "تصفية مساهمات المصدر المفتوح",
      filterStatus: "عرض {count} من {total} مساهمات",
      releaseNotesPrefix: "ملاحظات الإصدار",
      scoopNoteTitle: "التثبيت عبر Scoop",
      scoopNoteDesc:
        "ثبّت AegisFiles و BuildReap و ClipAegis على Windows ببصمة SHA-256 ثابتة ومجلدات بيانات محمولة منفصلة.",
      scoopCta: "عرض مستودع Scoop",
      scoopTabsLabel: "اختر أمر Scoop للنسخ",
    },
    contact: {
      title: "التواصل والكود",
      installLabel: "التثبيت على Windows عبر Scoop",
      lead: "الكود وبصمات الإصدارات وطلبات الدمج كلها على GitHub.",
      githubLabel: "حساب GitHub",
      scoopLabel: "مستودع Scoop",
      xLabel: "حساب X / تويتر",
      githubBtn: "حساب GitHub · @byahmadammar",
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
      desc: "لا يوجد شيء على هذا الرابط. ارجع للرئيسية لمشاهدة الأدوات وطلبات الدمج.",
      homeBtn: "العودة للرئيسية",
      githubBtn: "حساب GitHub",
    },
  },
};
