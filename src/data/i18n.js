/**
 * Bilingual UI Dictionary: Ahmed Ammar (English LTR + Arabic RTL)
 * 100% key parity between `en` and `ar` (verified by automated tests).
 */

export const TRANSLATIONS = {
  en: {
    meta: {
      title: "Ahmed Ammar (@byahmadammar) | Rust & Windows Tools",
      description:
        "Ahmed Ammar (@byahmadammar), high-school student in Egypt building portable Rust tools for Windows, security, coding agents, and Arabic RTL.",
      notFoundTitle: "404 · Page Not Found | Ahmed Ammar",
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
      langAria: "Switch to Arabic · العربية",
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
      bio: "I'm a high-school student in Egypt building portable, offline Rust tools for Windows, security, and coding agents, with full Arabic RTL.",
      githubLink: "GitHub (@byahmadammar)",
      scoopLink: "Scoop bucket",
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
        "Portable Windows 11 file manager with 9-surface WCAG AA+/AAA themes, Everything IPC search, and crash-recovery journals.",
      aegisRtlTitle: "AegisFiles · Arabic RTL",
      aegisRtlDesc:
        "Right-to-left Arabic layout with Arabic search normalization, URI guards, and F2 BiDi cleanup.",
      buildGuiTitle: "BuildReap · Desktop GUI",
      buildGuiDesc:
        "Cleans NTFS build folders and local AI caches across 77 rules without double-counting hardlinks.",
      buildTuiTitle: "BuildReap · Terminal TUI",
      buildTuiDesc:
        "One static-CRT binary with an Aegis Native egui GUI, ratatui TUI, zero-JS HTML reports, CLI, and MCP.",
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
        "Four more open-source Rust tools with dedicated project pages and Scoop installs, plus my Scoop bucket and one private utility.",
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
        dualLicenseNote:
          "Open source under MIT or Apache-2.0. Full source code and releases are on GitHub:",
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
              title: "Keep every file inside one portable folder",
              body: "Built on Özer Güzel's MIT-licensed gelenmedya/rustyfiles with a static CRT (+crt-static) and built-in Aegis Native Light and Graphite Dark themes audited across 9 WCAG AA+/AAA surfaces. Portable mode stores all settings, caches, and logs inside data\\ with zero Registry or %APPDATA% writes.",
            },
            {
              title: "Search in English and normalized Arabic",
              body: "Queries a running Everything instance over local WM_COPYDATA IPC and falls back to built-in search for unindexed folders. Arabic search unifies أ/إ/آ with ا, ة with ه, and ى with ي, while v1.3.3 blocks %2e%2e theme URI traversal, dangerous ShellExecuteExW schemes, and dialog BiDi overrides.",
            },
            {
              title: "Recover interrupted renames and check hashes",
              body: "Batch renames and file moves write .rnj v2 and .jrn recovery journals first, while Ctrl+Z undo checks the open file handle before moving a copy to the Recycle Bin. A read-only MCP server (--ce-mcp) exposes search, health checks, and streaming SHA-256 verification.",
            },
          ],
          buildreap: [
            {
              title: "Match real build folders and AI caches",
              body: "Scans 77 rules: 59 project rules, 12 package caches, and 6 local AI model caches (Hugging Face, Ollama, LM Studio, PyTorch). Project rules require both a sibling manifest like Cargo.toml or package.json and an internal build marker so ordinary folders named target never match.",
            },
            {
              title: "Count physical NTFS bytes and shield live work",
              body: "Reads Win32 GetCompressedFileSizeW and file IDs from GetFileInformationByHandle so hardlinked pnpm store files are never counted twice. Dirty Git worktrees, running compilers, open Win32 locks, and paths in keep_list.json stay protected.",
            },
            {
              title: "Sign dry-run plans and export zero-JS reports",
              body: "Every cleanup requires a SHA-256 dry-run plan tied to canonical paths, Win32 file IDs, and mtimes, and unlinks nested NTFS junctions without recursing. v1.2.0 adds Aegis Native Light/Dark/RTL GUI, zero-JS strict-CSP HTML reports, Ollama manifest validation, and BiDi/C1 display sanitization.",
            },
          ],
          clipaegis: [
            {
              title: "Intercept copied secrets in RAM",
              body: "Runs 65 DFA secret rules plus Luhn, BIP-39, and URL-credential checks in memory before touching disk, and honors Windows 11 clipboard exclusion flags from password managers. Blocked secrets write zero bytes to disk, raise an inline alert in the Aegis Native UI, and clear after 30 seconds.",
            },
            {
              title: "Encrypt history and run OCR offline",
              body: "Normal clips and screenshots are encrypted locally with a DPAPI-wrapped master key and AES-256-GCM using zeroed key buffers and atomic MoveFileExW commits. Copied images run through offline Windows.Media.Ocr for English and Arabic text, then pass through the same 65-rule secret filter.",
            },
            {
              title: "Sanitize pastes, MCP reads, and BiDi previews",
              body: "Press Ctrl+Shift+R to mask secrets, user paths, BiDi/C1 controls, and URL tracking parameters on demand, or press Ctrl+Alt+Backspace twice for a sub-10 ms panic wipe that also zeroes UI buffers. Five stdio MCP tools pass every response through a mandatory redaction gate.",
            },
          ],
          agentscrub: [
            {
              title: "Collapse terminal floods while pinning errors",
              body: "Strips 7-bit ANSI escapes, UTF-8-safe 8-bit C1 controls, OSC 52 clipboard payloads, BiDi Trojan-Source overrides, and \\r progress redraws, then folds spinners and repeated log bursts. Compiler errors and stack traces stay pinned with surrounding context lines.",
            },
            {
              title: "Redact credentials and PEM blocks before stdout",
              body: "Masks API keys, cloud tokens, database URL passwords, JWTs, and complete, truncated, or JSON-escaped PEM and PGP private keys across 25+ rules plus Shannon entropy. Aligned Aegis Native --stats and audit tables print without leaking raw secret values.",
            },
            {
              title: "Run in a pipe or a sandboxed stdio MCP server",
              body: "Compiled with #![forbid(unsafe_code)] and zero runtime dependencies across Windows, macOS, and Linux, available on Scoop and GitHub Releases. Run agentscrub mcp for local JSON-RPC tools with symlink and Windows device-path guards; command execution stays off unless you pass --allow-exec.",
            },
          ],
          projmedic: [
            {
              title: "Parse .prproj timelines and caches offline",
              body: "Reads gzipped and plain Adobe Premiere Pro .prproj XML directly in Rust with #![forbid(unsafe_code)], bounded decompression and XML depth guards, and zero Premiere launch. Finds missing, duplicate, and unused media across nested sequences and breaks down Adobe media cache sizes.",
            },
            {
              title: "Relink moved or renamed footage by partial BLAKE3",
              body: "Indexes search drives in parallel with walkdir and rayon, ranking relink candidates by 64 KiB head/middle/tail BLAKE3 hashes, file size, proxy stem, and parent camera-card folder names. Optional .projmedic.json fingerprints match files at 100% accuracy even after a rename.",
            },
            {
              title: "Patch exact XML byte spans with a verified backup",
              body: "Never overwrites your original project file: repair writes a full-BLAKE3-verified backup first, patches only targeted path tags so untouched Adobe XML stays byte-for-byte intact, and re-parses the saved copy. Ships with an Aegis Native Light/Dark/Arabic RTL egui GUI and zero-JS HTML reports.",
            },
          ],
          persistwatch: [
            {
              title: "Audit seven Windows autostart surfaces read-only",
              body: "Opens Registry keys strictly with KEY_READ and files with GENERIC_READ across Run/RunOnce keys, Startup folders (pure-Rust .lnk/.url parser with zero COM execution), Scheduled Tasks XML, Services, Winlogon, IFEO, and Chromium/Firefox browser extensions.",
            },
            {
              title: "Verify Authenticode signatures and diff baselines",
              body: "Checks embedded and Windows Catalog signatures offline via WinVerifyTrust (WTD_CACHE_ONLY_URL_RETRIEVAL), computes streaming SHA-256 hashes, and scores entries against MITRE ATT&CK rules. Versioned JSON snapshots highlight added, changed, or degraded binaries across scans.",
            },
            {
              title: "Inspect findings in the TUI or zero-JS HTML reports",
              body: "Explore entries in an Aegis Native ratatui TUI with a Forensic Inspector modal, or export standalone offline HTML reports enforcing default-src 'none' CSP with pure-CSS theme and severity filters. Untrusted display strings strip BiDi and ANSI escapes, and --offline-root audits mounted images.",
            },
          ],
          netledger: [
            {
              title: "Track outbound TCP sockets without kernel drivers",
              body: "Polls Windows GetExtendedTcpTable for active outbound TCPv4 and TCPv6 sessions using PROCESS_QUERY_LIMITED_INFORMATION and a read-only ToolHelp fallback for protected processes. Never installs packet drivers, never touches firewall rules, and never imports SetTcpEntry.",
            },
            {
              title: "Learn per-process baselines in a local SQLite ledger",
              body: "Hashes each owning executable with SHA-256, checks local-cache WinVerifyTrust and Catalog signatures, and confirms PTR hostnames with forward DNS (or runs completely silent under --no-dns). SQLite WAL mode learns normal destinations per binary and alerts on unfamiliar hosts or hash drift.",
            },
            {
              title: "Triage live flows and export hardened CSV or JSON",
              body: "Browse Live, Alerts, Processes, and Baseline tabs in the Aegis Native Graphite ratatui TUI with a toggleable Live Inspector pane and panic-safe terminal cleanup. Filtered CSV, JSON, and NDJSON exports strip BiDi/ANSI controls and neutralize spreadsheet formula prefixes.",
            },
          ],
          installdiff: [
            {
              title: "Snapshot eight Windows scopes around an installer",
              body: "Captures before and after state across 64/32-bit Uninstall keys, Services, locale-independent Scheduled Tasks XML, Startup hooks, Registry subtrees, persistent PATH and environment variables, the hosts file, and top-level Program Files and AppData folders.",
            },
            {
              title: "Filter OS cache noise and render zero-JS HTML diffs",
              body: "Skips noisy Windows caches like MuiCache, BagMRU, UserAssist, and RecentDocs and diffs PATH entries semantically. Exports aligned terminal summaries, GFM Markdown tables hardened against backslash-pipe breaks, JSON, and offline zero-JS HTML reports with pure-CSS change filters.",
            },
            {
              title: "Export reviewable rollback .reg scripts safely",
              body: "Generates Windows Registry Editor v5.00 undo files with lossless hex(1) fallbacks while refusing recursive [-key] deletion on hive roots, built-in HKCR classes, or core Windows keys. Passing --redact scrubs hostnames, user paths, and quoted CLI password or token flags.",
            },
          ],
        },
        slides: {
          aegisfiles: {
            slide0Title: "AegisFiles · Windows 11 Workspace",
            slide0Desc:
              "Portable GPUI + Direct3D 11 file manager with Aegis Native themes, Everything WM_COPYDATA search, streaming SHA-256 checks, and zero Registry writes.",
            slide1Title: "AegisFiles · Arabic RTL",
            slide1Desc:
              "Right-to-left Arabic layout with Arabic search normalization, F2 BiDi mark cleanup, and .rnj v2 recovery journals.",
          },
          buildreap: {
            slide0Title: "BuildReap · Aegis Native GUI",
            slide0Desc:
              "Bilingual Light/Dark egui desktop UI reporting physical NTFS bytes across 77 build-folder and local AI cache rules.",
            slide1Title: "BuildReap · Graphite Terminal TUI",
            slide1Desc:
              "One static-CRT binary combining Light/Dark egui GUI, Graphite ratatui TUI, zero-JS HTML reports, CLI, and stdio MCP.",
          },
          clipaegis: {
            slide0Title: "ClipAegis · Aegis Native Vault",
            slide0Desc:
              "Filters 65 secret patterns plus Luhn and BIP-39 in RAM before anything hits disk, encrypting normal clips with DPAPI + AES-256-GCM.",
            slide1Title: "ClipAegis · Redacting MCP Server",
            slide1Desc:
              "Lets coding agents search encrypted clipboard history over local stdio with zero open ports and zero raw secrets returned.",
          },
          agentscrub: {
            slide0Title: "AgentScrub · Tabular Audit Report",
            slide0Desc:
              "Aligned --stats breakdown on stderr showing line, byte, token, stage, and redaction counts while keeping scrubbed stdout clean.",
            slide1Title: "AgentScrub · C1/BiDi & MCP Guards",
            slide1Desc:
              "Strips 8-bit C1, OSC 52, and BiDi overrides, redacts multi-line and JSON-escaped PEM/PGP keys, and exposes 4 stdio MCP tools.",
          },
          projmedic: {
            slide0Title: "ProjMedic · Aegis Native Dashboard",
            slide0Desc:
              "Offline Adobe Premiere Pro (.prproj) inspector showing online, missing, duplicate, and unused media plus cache sizes.",
            slide1Title: "ProjMedic · Arabic RTL & HTML Reports",
            slide1Desc:
              "Right-to-left Arabic interface alongside partial-BLAKE3 media relinking, byte-span XML repair, and zero-JS HTML5 reports.",
          },
          persistwatch: {
            slide0Title: "PersistWatch · Graphite TUI & Inspector",
            slide0Desc:
              "Read-only ratatui TUI auditing 7 Windows persistence surfaces with WinVerifyTrust status, MITRE ATT&CK hints, and baseline diffs.",
            slide1Title: "PersistWatch · Zero-JS HTML Audit Report",
            slide1Desc:
              "Standalone offline HTML report with pure-CSS Auto/Light/Dark switching, pure-CSS risk and diff filters, and strict CSP.",
          },
          netledger: {
            slide0Title: "NetLedger · Graphite Outbound TUI",
            slide0Desc:
              "Driverless read-only ratatui TUI mapping live outbound TCPv4/TCPv6 sockets to owning binaries, SHA-256 hashes, and signatures.",
            slide1Title: "NetLedger · SQLite WAL Baselines",
            slide1Desc:
              "Zero kernel drivers, zero firewall edits, offline Authenticode checks with --no-dns mode, and formula-safe CSV exports.",
          },
          installdiff: {
            slide0Title: "InstallDiff · Aegis Native CLI Diff",
            slide0Desc:
              "Aligned before/after terminal report across 8 Windows scopes with OS cache noise filtered out and BiDi/ANSI sanitization.",
            slide1Title: "InstallDiff · Zero-JS HTML & Undo .reg",
            slide1Desc:
              "Offline Light/Dark HTML report (--format html) with pure-CSS change filters, backslash-safe GFM tables, and rollback .reg files.",
          },
        },
        meta: {
          aegisfiles: {
            title: "AegisFiles v1.3.3 | Portable Windows 11 File Manager · Ahmed Ammar",
            description:
              "AegisFiles v1.3.3 by Ahmed Ammar: portable Windows 11 file manager in Rust with Aegis Native themes, Everything search, Arabic RTL, and MCP.",
            ogAlt:
              "AegisFiles v1.3.3: portable Windows 11 file manager with Aegis Native themes, Arabic RTL, and crash recovery",
          },
          buildreap: {
            title: "BuildReap v1.2.0 | NTFS Build & AI Cache Cleaner · Ahmed Ammar",
            description:
              "BuildReap v1.2.0 by Ahmed Ammar: portable Windows Rust cleaner across 77 build and AI cache rules with Aegis Native GUI, TUI, zero-JS HTML, and MCP.",
            ogAlt: "BuildReap v1.2.0: Windows build-folder and local AI cache cleaner across 77 rules",
          },
          clipaegis: {
            title: "ClipAegis v1.2.0 | Encrypted Windows Clipboard Vault · Ahmed Ammar",
            description:
              "ClipAegis v1.2.0 by Ahmed Ammar: portable Windows clipboard vault in Rust with Aegis Native UI, DPAPI + AES-256-GCM, 65 secret rules, OCR, and MCP.",
            ogAlt:
              "ClipAegis v1.2.0: DPAPI + AES-256-GCM Windows clipboard vault and 65-rule secret filter",
          },
          agentscrub: {
            title: "AgentScrub v0.2.0 | Terminal Log Compressor & Redactor · Ahmed Ammar",
            description:
              "AgentScrub v0.2.0 by Ahmed Ammar: cross-platform Rust CLI and stdio MCP server that trims terminal logs, strips C1/BiDi noise, and redacts secrets.",
            ogAlt:
              "AgentScrub v0.2.0: terminal log compressor and secret redactor for coding agents",
          },
          projmedic: {
            title: "ProjMedic v1.1.0 | Offline Premiere Pro Inspector · Ahmed Ammar",
            description:
              "ProjMedic v1.1.0 by Ahmed Ammar: offline Rust .prproj inspector, partial-BLAKE3 relinker, byte-span XML repair tool, and EN/AR Aegis Native GUI.",
            ogAlt:
              "ProjMedic v1.1.0: offline Premiere Pro (.prproj) inspector, relinker, and EN/AR GUI",
          },
          persistwatch: {
            title: "PersistWatch v1.1.0 | Windows Persistence Auditor · Ahmed Ammar",
            description:
              "PersistWatch v1.1.0 by Ahmed Ammar: read-only Rust Windows startup auditor with Authenticode checks, baseline diffs, ratatui TUI, and zero-JS HTML.",
            ogAlt:
              "PersistWatch v1.1.0: read-only Windows startup auditor with ratatui TUI and zero-JS HTML reports",
          },
          netledger: {
            title: "NetLedger v0.2.0 | Read-Only Windows Outbound Logger · Ahmed Ammar",
            description:
              "NetLedger v0.2.0 by Ahmed Ammar: driverless read-only Windows outbound TCP logger in Rust with IP Helper APIs, Authenticode, SQLite, and ratatui TUI.",
            ogAlt:
              "NetLedger v0.2.0: driverless read-only Windows outbound connection logger with SQLite and TUI",
          },
          installdiff: {
            title: "InstallDiff v1.1.0 | Windows Installer Differ · Ahmed Ammar",
            description:
              "InstallDiff v1.1.0 by Ahmed Ammar: before/after Windows installer snapshot tool in Rust with 8 system scopes, zero-JS HTML diff reports, and undo .reg.",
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
        tabSample: "Search & Journal",
        win11Caption: "AegisFiles v1.3.3 dark workspace on Windows 11.",
        rtlCaption: "AegisFiles v1.3.3 Arabic RTL layout on Windows 11.",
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
          "BuildReap v1.2.0 Aegis Native desktop UI showing NTFS physical, reclaimable, and shared hardlink sizes.",
        tuiCaption: "BuildReap v1.2.0 ratatui terminal UI with hardlink-deduped disk sizes.",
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
          "ClipAegis v1.2.0 security flow: a 65-rule DFA secret filter keeps matched credentials off disk, while DPAPI + AES-256-GCM encrypts normal clips.",
        mcpCaption:
          "ClipAegis v1.2.0 exposes 5 redacting stdio MCP tools so coding agents can read clipboard context without seeing raw secrets.",
        vaultLeftHeading: "In-Memory Secret Filter",
        vaultRightHeading: "Encrypted Local Vault",
        mcpLeftHeading: "stdio MCP Tools",
        mcpRightHeading: "v1.2.0 Safety Checks",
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
      scoopNoteTitle: "Install all 8 tools with Scoop",
      scoopNoteDesc:
        "Install AegisFiles, BuildReap, ClipAegis, AgentScrub, ProjMedic, PersistWatch, NetLedger, and InstallDiff on Windows with pinned SHA-256 hashes.",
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
        "أحمد عمار (@byahmadammar)، طالب ثانوي في مصر يبني أدوات محمولة بلغة Rust لنظام Windows والأمان ووكلاء البرمجة ودعم العربية RTL.",
      notFoundTitle: "خطأ 404 · الصفحة غير موجودة | أحمد عمار",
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
      langAria: "التبديل للإنجليزية · EN",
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
      bio: "طالب ثانوي في مصر، أبني أدوات محمولة بلغة Rust لنظام Windows والأمان ووكلاء البرمجة بدعم كامل للعربية RTL وبدون أي اتصال بالسحابة.",
      githubLink: "حساب GitHub · @byahmadammar",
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
      slideStatus: "لقطة {current} من {total} للمشروع: {name}",
      windowTitle: "لقطات من الإصدارات",
      aegisWinTitle: "AegisFiles · مدير الملفات",
      aegisWinDesc:
        "مدير ملفات محمول لنظام Windows 11 بسمات WCAG AA+/AAA على 9 أسطح وبحث فوري عبر Everything وسجلات استرداد.",
      aegisRtlTitle: "AegisFiles · العربية RTL",
      aegisRtlDesc:
        "واجهة عربية كاملة من اليمين لليسار مع بحث عربي مرن وحماية الروابط وتنظيف علامات BiDi عند F2.",
      buildGuiTitle: "BuildReap · واجهة سطح المكتب",
      buildGuiDesc:
        "ينظّف مجلدات البناء وكاش نماذج AI المحلية عبر 77 قاعدة بحساب دقيق لروابط NTFS الصلبة.",
      buildTuiTitle: "BuildReap · واجهة الطرفية",
      buildTuiDesc:
        "ملف Static-CRT واحد يضم واجهة egui وواجهة ratatui الطرفية وتقارير HTML بدون JS و CLI وخادم MCP.",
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
      railSlideAnnounce: "عرض المشروع {current} من {total} وهو: {name}",
      archiveTitle: "أدوات أخرى",
      archiveSubtitle:
        "أربع أدوات Rust إضافية بصفحات مستقلة وتثبيت عبر Scoop، إلى جانب مستودع Scoop ومشروع خاص.",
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
        dualLicenseNote:
          "مشروع مفتوح المصدر برخصة MIT أو Apache-2.0. الكود الكامل والإصدارات على GitHub في المستودع:",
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
              title: "احفظ كل شيء داخل مجلد محمول واحد",
              body: "مبني على مشروع gelenmedya/rustyfiles برخصة MIT وبخيار Static-CRT، مع دمج سمتي Aegis Native الفاتحة والداكنة بعد تدقيق التباين على 9 أسطح وفق WCAG AA+/AAA. يحفظ الوضع المحمول الإعدادات والكاش والسجلات داخل مجلد data بدون أي كتابة في Registry أو %APPDATA%.",
            },
            {
              title: "ابحث بالإنجليزية وبالعربية بدون همزات",
              body: "يتصل ببرنامج Everything المحلي عبر WM_COPYDATA IPC، وينتقل للبحث الداخلي في المجلدات غير المفهرسة. يوحّد البحث العربي أ/إ/آ مع ا، وة مع ه، وى مع ي، ويمنع الإصدار v1.3.3 تجاوز المسارات في روابط السمات ومخططات الروابط الخطرة وعلامات BiDi الخفية في النوافذ.",
            },
            {
              title: "استرجع العمليات المنقطعة وافحص البصمات",
              body: "تكتب عمليات النقل وإعادة التسمية الجماعية سجلات .rnj v2 و .jrn أولًا، ويتأكد التراجع عبر Ctrl+Z من هوية الملف المفتوح قبل النقل إلى سلة المحذوفات. كما يوفّر خادم MCP للقراءة فقط (--ce-mcp) البحث وفحص الوضع المحمول والتحقق من بصمات SHA-256.",
            },
          ],
          buildreap: [
            {
              title: "طابق مجلدات البناء وكاش AI بدليلين",
              body: "يفحص عبر 77 قاعدة تشمل 59 قاعدة للمشاريع و12 لكاش الحزم و6 لنماذج AI المحلية مثل Hugging Face و Ollama و LM Studio. تشترط قواعد المشاريع وجود ملف المشروع مثل Cargo.toml أو package.json مع علامة بناء داخلية معًا حتى لا يطابق أي مجلد عادي يحمل اسم target.",
            },
            {
              title: "احسب المساحة الفعلية على NTFS واحمِ عملك النشط",
              body: "يقرأ الحجم الفعلي عبر GetCompressedFileSizeW وهوية الملف عبر GetFileInformationByHandle فلا يحسب روابط pnpm الصلبة مرتين. ويحمي تلقائيًا مستودعات Git التي فيها تعديلات غير محفوظة، والملفات المفتوحة، والمسارات المثبّتة في keep_list.json.",
            },
            {
              title: "وقّع خطط المعاينة وصدّر تقارير HTML بدون JavaScript",
              body: "يشترط قبل الحذف خطة معاينة موقّعة عبر SHA-256 مربوطة بهوية الملفات ومساراتها الحقيقية، ويفك وصلات NTFS Junction بدون الدخول إلى المجلدات الأصلية. ويضيف الإصدار v1.2.0 واجهة Aegis Native الفاتحة والداكنة والعربية، وتقارير HTML بدون JavaScript، وتحصين أسماء نماذج Ollama وعلامات BiDi.",
            },
          ],
          clipaegis: [
            {
              title: "اعترض الأسرار المنسوخة في الذاكرة",
              body: "يشغّل 65 قاعدة DFA مع فحوصات Luhn و BIP-39 وروابط الدخول في الذاكرة قبل لمس القرص، ويحترم إشارات استثناء الحافظة لبرامج كلمات المرور في Windows 11. السر المحجوب لا يُكتب على القرص ويظهر له تنبيه فوري في واجهة Aegis Native ثم يُمسح بعد 30 ثانية.",
            },
            {
              title: "شفّر السجل واستخرج نص الصور بدون إنترنت",
              body: "تُشفَّر النصوص والصور العادية محليًا بمفتاح محمي عبر DPAPI وتشفير AES-256-GCM مع تصفير المفاتيح من الذاكرة وحفظ ذري عبر MoveFileExW. وتُقرأ لقطات الشاشة محليًا عبر Windows.Media.Ocr للعربية والإنجليزية ثم تمر على نفس فلتر الأسرار.",
            },
            {
              title: "نظّف اللصق ومخرجات MCP وعلامات BiDi",
              body: "اضغط Ctrl+Shift+R لإخفاء الأسرار ومسارات المستخدم ورموز BiDi ومعاملات التتبع من الروابط، أو اضغط Ctrl+Alt+Backspace مرتين للمسح الطارئ للمفاتيح وتصفير ذاكرة الواجهة في أقل من 10 ms. وتمر مخرجات أدوات MCP الخمس عبر بوابة حجب إلزامية لا تخرج منها أي أسرار خام.",
            },
          ],
          agentscrub: [
            {
              title: "اضغط ضوضاء الطرفية وثبّت رسائل الخطأ",
              body: "يزيل رموز ANSI وتسلسلات C1 الآمنة مع UTF-8 وحمولات OSC 52 وعلامات BiDi وتحديثات \\r، ويدمج مؤشرات التحميل وأسطر السجل المتكررة. وتُثبَّت أخطاء المترجم و Stack Trace مع الأسطر المحيطة بها حتى تبقى تفاصيل العطل كاملة.",
            },
            {
              title: "أخفِ الأسرار ومفاتيح PEM قبل وصولها للوكيل",
              body: "يحجب مفاتيح API والتوكنات وكلمات مرور قواعد البيانات و JWT ومفاتيح PEM و PGP الخاصة الكاملة أو المقطوعة أو المرمّزة داخل JSON عبر أكثر من 25 قاعدة مع فحص Shannon Entropy. وتُطبع جداول --stats و audit المرتبة بدون كشف أي قيمة سرية.",
            },
            {
              title: "شغّله عبر pipe أو خادم MCP محلي محصّن",
              body: "مبني تحت #![forbid(unsafe_code)] بدون اعتماديات وقت التشغيل على Windows و macOS و Linux، ومتاح عبر Scoop و GitHub Releases. يوفّر الأمر agentscrub mcp أدوات محلية مع حماية ضد الروابط الرمزية ومسارات أجهزة Windows، ويبقى تنفيذ الأوامر مغلقًا ما لم تمرّر --allow-exec.",
            },
          ],
          projmedic: [
            {
              title: "اقرأ مشاريع .prproj وذاكرة الكاش بدون فتح Premiere",
              body: "يفحص ملفات Adobe Premiere Pro (.prproj) المضغوطة والنصية مباشرة بلغة Rust تحت #![forbid(unsafe_code)] مع سقف لفك الضغط وعمق XML وبدون تشغيل Premiere. يكتشف اللقطات المفقودة والمكررة وغير المستخدمة داخل التسلسلات المتداخلة، ويحلل أحجام مجلدات Media Cache.",
            },
            {
              title: "أعد ربط اللقطات المنقولة ببصمة BLAKE3 الجزئية",
              body: "يفهرس أقراص التخزين بالتوازي عبر walkdir و rayon، ويرتب مقترحات الربط حسب بصمة BLAKE3 الجزئية لأول ووسط وآخر 64 KiB مع حجم الملف واسم مجلد الكاميرا الأب. وتتيح ملفات البصمة .projmedic.json مطابقة اللقطات بدقة تامة حتى بعد تغيير أسمائها.",
            },
            {
              title: "عدّل مسارات XML بالبايت بعد نسخة احتياطية مفحوصة",
              body: "لا يكتب فوق ملف المشروع الأصلي أبدًا، بل ينشئ أولًا نسخة احتياطية مفحوصة ببصمة BLAKE3 كاملة، ثم يعدّل نطاقات المسارات المطلوبة فقط بالبايت ويعيد قراءة الملف للتحقق من سلامته. ويضم واجهة egui بتصميم Aegis Native الفاتح والداكن والعربي RTL وتقارير HTML بدون JavaScript.",
            },
          ],
          persistwatch: [
            {
              title: "افحص سبعة مسارات للتشغيل التلقائي بوضع القراءة فقط",
              body: "يفتح مفاتيح Registry بصلاحية KEY_READ فقط والملفات بوضع GENERIC_READ عبر مفاتيح Run/RunOnce، ومجلدات بدء التشغيل بمحلل .lnk و .url مكتوب بلغة Rust بدون تشغيل COM، وملفات المهام المجدولة XML، والخدمات، و Winlogon، و IFEO، وإضافات المتصفحات.",
            },
            {
              title: "تحقّق من التوقيعات الرقمية وقارن تغييرات النظام",
              body: "يفحص التوقيعات المدمجة وتوقيعات كتالوج Windows محليًا عبر WinVerifyTrust بدون أي اتصال شبكي، ويحسب بصمة SHA-256، ويقيّم المخاطر مع مراجع MITRE ATT&CK. وتتيح لقطات الأساس بصيغة JSON رصد العناصر المضافة أو المعدّلة أو التي تغيّر توقيعها.",
            },
            {
              title: "راجع النتائج في واجهة TUI أو تقارير HTML بدون JavaScript",
              body: "تصفّح العناصر في واجهة ratatui مع نافذة الفحص التفصيلي، أو صدّر تقارير HTML مستقلة تعمل بدون إنترنت وبصفر JavaScript مع فلاتر CSS للخطورة والفروق. وتُنقّى نصوص العرض من علامات BiDi ورموز ANSI، مع دعم فحص صور الأقراص عبر --offline-root.",
            },
          ],
          netledger: [
            {
              title: "راقب اتصالات TCP الصادرة بدون أي تعريف نواة",
              body: "يقرأ اتصالات TCPv4 و TCPv6 الصادرة عبر واجهة GetExtendedTcpTable في Windows بصلاحية القراءة المحدودة وبديل ToolHelp للعمليات المحمية. لا يثبّت أي Kernel Driver، ولا يعدّل الجدار الناري، ولا يستورد دالة SetTcpEntry أصلًا.",
            },
            {
              title: "ابنِ سجل أساس لكل برنامج في قاعدة SQLite محلية",
              body: "يحسب بصمة SHA-256 لكل ملف تنفيذي، ويفحص توقيعه الرقمي محليًا عبر WinVerifyTrust، ويتحقق من أسماء النطاقات عبر FCrDNS أو يعمل بصمت تام مع --no-dns. تحفظ قاعدة SQLite بنمط WAL الوجهات المعتادة لكل برنامج وتنبّه عند ظهور وجهة جديدة أو تغيّر بصمة الملف.",
            },
            {
              title: "افحص الاتصالات الحية وصدّر تقارير CSV و JSON محصّنة",
              body: "تصفّح تبويبات الاتصالات والتنبيهات والعمليات وسجل الأساس في واجهة ratatui بتصميم Aegis Native مع لوحة الفحص الحي الجانبية. وتزيل ملفات التصدير بصيغ CSV و JSON و NDJSON رموز BiDi و ANSI وتبطل محاولات حقن المعادلات في جداول البيانات.",
            },
          ],
          installdiff: [
            {
              title: "صوّر ثمانية نطاقات في Windows قبل التثبيت وبعده",
              body: "يلتقط حالة النظام قبل تشغيل برنامج التثبيت وبعده عبر مفاتيح Uninstall لنظامي 64-bit و 32-bit، والخدمات، والمهام المجدولة XML المستقلة عن لغة النظام، وبرامج بدء التشغيل، وفروع Registry، ومتغيرات PATH والبيئة، وملف hosts، ومجلدات البرامج و AppData.",
            },
            {
              title: "استبعد ضوضاء النظام واعرض الفروق في تقارير HTML مستقلة",
              body: "يتجاهل مسارات الكاش المؤقتة في Windows مثل MuiCache و BagMRU و UserAssist و RecentDocs، ويعرض المسارات المضافة والمحذوفة في PATH بوضوح. ويصدّر ملخصات طرفية، وجداول Markdown محصّنة، وملفات JSON، وتقارير HTML تعمل بدون إنترنت وبصفر JavaScript.",
            },
            {
              title: "صدّر ملفات تراجع .reg محمية وقابلة للمراجعة",
              body: "يولّد ملفات تراجع قياسية بصيغة .reg مع بديل hex(1) غير الفاقد للبيانات، ويرفض إصدار أوامر حذف عودية لجذور Registry أو مفاتيح النظام الأساسية. ويزيل خيار --redact اسم الجهاز ومسارات المستخدم وأسرار سطر الأوامر حتى لو كانت داخل علامات تنصيص.",
            },
          ],
        },
        slides: {
          aegisfiles: {
            slide0Title: "AegisFiles · واجهة Windows 11",
            slide0Desc:
              "مدير ملفات محمول بواجهة GPUI و Direct3D 11 مع سمات Aegis Native وبحث Everything IPC وفحص SHA-256 بدون كتابة في Registry.",
            slide1Title: "AegisFiles · الواجهة العربية RTL",
            slide1Desc:
              "واجهة عربية كاملة من اليمين لليسار مع بحث عربي مرن وتنظيف علامات BiDi عند F2 وسجلات استرداد .rnj v2.",
          },
          buildreap: {
            slide0Title: "BuildReap · واجهة Aegis Native",
            slide0Desc:
              "واجهة egui بالعربية والإنجليزية بالوضع الفاتح والداكن تحسب المساحة الفعلية على NTFS عبر 77 قاعدة لمجلدات البناء وكاش نماذج AI.",
            slide1Title: "BuildReap · واجهة الطرفية TUI",
            slide1Desc:
              "ملف Static-CRT واحد يضم واجهة egui و ratatui TUI وتقارير HTML بدون JavaScript و CLI وخادم MCP.",
          },
          clipaegis: {
            slide0Title: "ClipAegis · خزنة Aegis Native",
            slide0Desc:
              "يفحص 65 نمطًا من الأسرار مع Luhn و BIP-39 في الذاكرة قبل الحفظ، ويشفّر الخزنة بتشفير DPAPI و AES-256-GCM.",
            slide1Title: "ClipAegis · خادم MCP بفلترة الأسرار",
            slide1Desc:
              "يسمح لوكلاء البرمجة بالبحث في الحافظة المشفرة عبر stdio بدون منافذ مفتوحة وبدون خروج أي سر خام.",
          },
          agentscrub: {
            slide0Title: "AgentScrub · تقرير الإحصاءات الجدولي",
            slide0Desc:
              "جدول --stats مرتب على stderr يعرض تقليص الأسطر والبايتات والتوكنات والأسرار المحجوبة مع بقاء stdout نظيفًا.",
            slide1Title: "AgentScrub · حماية C1 و BiDi وخادم MCP",
            slide1Desc:
              "يزيل تسلسلات C1 و OSC 52 وعلامات BiDi ويخفي مفاتيح PEM و PGP المقطوعة أو المرمّزة في JSON مع 4 أدوات MCP.",
          },
          projmedic: {
            slide0Title: "ProjMedic · لوحة الفحص المحلية",
            slide0Desc:
              "لوحة فحص لمشاريع Adobe Premiere Pro (.prproj) تعرض الوسائط المتصلة والمفقودة والمكررة وحجم الكاش بدون فتح البرنامج.",
            slide1Title: "ProjMedic · العربية RTL وتقارير HTML",
            slide1Desc:
              "واجهة عربية كاملة من اليمين لليسار مع إعادة ربط ببصمة BLAKE3 الجزئية وتعديل XML بالبايت وتقارير HTML5 بدون JavaScript.",
          },
          persistwatch: {
            slide0Title: "PersistWatch · واجهة TUI وفاحص الأدلة",
            slide0Desc:
              "واجهة ratatui للقراءة فقط تفحص 7 مسارات للتشغيل التلقائي في Windows مع حالة WinVerifyTrust وتقييم MITRE ATT&CK.",
            slide1Title: "PersistWatch · تقرير HTML بدون JavaScript",
            slide1Desc:
              "تقرير HTML مستقل يعمل بدون إنترنت مع تبديل فاتح وداكن وفلاتر للخطورة والتغييرات عبر CSS وسياسة CSP صارمة.",
          },
          netledger: {
            slide0Title: "NetLedger · واجهة TUI للاتصالات الصادرة",
            slide0Desc:
              "واجهة ratatui للقراءة فقط بدون Kernel Driver تربط اتصالات TCPv4 و TCPv6 بالبرامج وبصمات SHA-256 وحالة التوقيع.",
            slide1Title: "NetLedger · سجل الأساس في SQLite WAL",
            slide1Desc:
              "بدون تعريفات نواة أو تعديل الجدار الناري، مع فحص Authenticode محليًا ووضع --no-dns وتصدير CSV محمي من المعادلات.",
          },
          installdiff: {
            slide0Title: "InstallDiff · تقرير الفروق الطرفي",
            slide0Desc:
              "تقرير طرفي منظم قبل التثبيت وبعده عبر 8 نطاقات في Windows مع استبعاد ضوضاء النظام وتنظيف رموز BiDi و ANSI.",
            slide1Title: "InstallDiff · تقرير HTML وملف تراجع .reg",
            slide1Desc:
              "تقرير HTML محلي فاتح وداكن عبر --format html بفلاتر CSS خالصة وجداول GFM محصّنة وملفات تراجع .reg قابلة للمراجعة.",
          },
        },
        meta: {
          aegisfiles: {
            title: "AegisFiles v1.3.3 | مدير ملفات محمول لنظام Windows 11 · أحمد عمار",
            description:
              "AegisFiles v1.3.3 من أحمد عمار: مدير ملفات محمول لنظام Windows 11 بلغة Rust مع سمات Aegis Native وبحث Everything والعربية RTL وسجلات استرداد.",
            ogAlt:
              "أداة AegisFiles v1.3.3 من أحمد عمار: مدير ملفات محمول لنظام Windows 11 مع العربية RTL وسجلات الاسترداد",
          },
          buildreap: {
            title: "BuildReap v1.2.0 | تنظيف مجلدات البناء وكاش AI · أحمد عمار",
            description:
              "BuildReap v1.2.0 من أحمد عمار: ملف Rust محمول لتنظيف مجلدات البناء وكاش AI على Windows عبر 77 قاعدة بواجهة Aegis Native و TUI وتقارير HTML و MCP.",
            ogAlt:
              "أداة BuildReap v1.2.0 من أحمد عمار: تنظيف مجلدات البناء وكاش نماذج AI على Windows عبر 77 قاعدة",
          },
          clipaegis: {
            title: "ClipAegis v1.2.0 | خزنة حافظة مشفرة لنظام Windows · أحمد عمار",
            description:
              "ClipAegis v1.2.0 من أحمد عمار: خزنة حافظة محمولة لنظام Windows بواجهة Aegis Native وتشفير DPAPI و AES-256-GCM وفلتر 65 قاعدة و OCR محلي و MCP.",
            ogAlt:
              "أداة ClipAegis v1.2.0 من أحمد عمار: خزنة حافظة مشفرة لنظام Windows بتشفير DPAPI و AES-256-GCM",
          },
          agentscrub: {
            title: "AgentScrub v0.2.0 | ضغط سجلات الطرفية وإخفاء الأسرار · أحمد عمار",
            description:
              "AgentScrub v0.2.0 من أحمد عمار: أداة CLI بلغة Rust وخادم MCP لضغط سجلات الطرفية وتحصين C1 و BiDi وإخفاء الأسرار عبر أكثر من 25 قاعدة.",
            ogAlt:
              "أداة AgentScrub v0.2.0 من أحمد عمار: ضغط سجلات الطرفية وإخفاء الأسرار لوكلاء البرمجة",
          },
          projmedic: {
            title: "ProjMedic v1.1.0 | فحص وإصلاح مشاريع Premiere Pro · أحمد عمار",
            description:
              "ProjMedic v1.1.0 من أحمد عمار: أداة Rust لفحص ملفات Premiere Pro (.prproj) محليًا وإعادة ربط اللقطات ببصمة BLAKE3 بواجهة عربية وإنجليزية.",
            ogAlt:
              "أداة ProjMedic v1.1.0 من أحمد عمار: فحص وإعادة ربط ملفات Premiere Pro محليًا بواجهة عربية وإنجليزية",
          },
          persistwatch: {
            title: "PersistWatch v1.1.0 | فاحص التشغيل التلقائي في Windows · أحمد عمار",
            description:
              "PersistWatch v1.1.0 من أحمد عمار: فاحص للقراءة فقط للتشغيل التلقائي في Windows مع فحص التوقيعات ومقارنة التغييرات وواجهة TUI وتقارير HTML.",
            ogAlt:
              "أداة PersistWatch v1.1.0 من أحمد عمار: فاحص للقراءة فقط للتشغيل التلقائي في Windows بواجهة TUI",
          },
          netledger: {
            title: "NetLedger v0.2.0 | مسجّل الاتصالات الصادرة في Windows · أحمد عمار",
            description:
              "NetLedger v0.2.0 من أحمد عمار: مسجّل للقراءة فقط لاتصالات TCP الصادرة على Windows بدون Kernel Driver مع سجل أساس في SQLite وواجهة TUI.",
            ogAlt:
              "أداة NetLedger v0.2.0 من أحمد عمار: مسجّل للقراءة فقط للاتصالات الصادرة في Windows بدون Kernel Driver",
          },
          installdiff: {
            title: "InstallDiff v1.1.0 | مقارنة Windows قبل التثبيت وبعده · أحمد عمار",
            description:
              "InstallDiff v1.1.0 من أحمد عمار: أداة Rust لمقارنة Windows قبل التثبيت وبعده عبر 8 نطاقات مع تقارير HTML بدون JavaScript وملفات تراجع .reg.",
            ogAlt:
              "أداة InstallDiff v1.1.0 من أحمد عمار: مقارنة Windows قبل التثبيت وبعده مع تقارير HTML وملفات تراجع .reg",
          },
        },
      },
    },
    artifacts: {
      aegisfiles: {
        tabWin11: "واجهة Windows 11",
        tabRtl: "العربية RTL",
        tabSample: "البحث والسجل",
        win11Caption: "لقطة من AegisFiles v1.3.3 بالوضع الداكن على Windows 11.",
        rtlCaption: "لقطة من AegisFiles v1.3.3 بالواجهة العربية RTL على Windows 11.",
        sampleNote:
          "تجربة صغيرة في المتصفح لمرونة البحث العربي (أ/إ/آ ← ا، ة ← ه، ى ← ي) والتراجع بسجل .rnj v2 على 5 ملفات.",
        searchPlaceholder: "جرّب بالعربي أو الإنجليزي: احمد، النهائيه، sha256",
        searchAria: "تصفية الملفات التجريبية",
        renameBtn: "إعادة تسمية (.rnj v2)",
        undoBtn: "تراجع",
        allBtn: "الكل",
        journalIdle: "سجل .rnj v2 جاهز: تم تحميل 5 ملفات للتجربة.",
        journalRenamed:
          "حُفظ سجل .rnj v2 بنجاح: تم تعديل اسم أول ملف وتنظيف علامات BiDi. التراجع جاهز.",
        journalUndone: "تم التراجع ورجع اسم الملف السابق من سجل .rnj v2.",
        noMatches: "لا توجد ملفات تطابق",
      },
      buildreap: {
        tabGui: "واجهة سطح المكتب",
        tabTui: "واجهة الطرفية TUI",
        tabSample: "توقيع الخطة",
        guiCaption:
          "لقطة من واجهة BuildReap v1.2.0 بتصميم Aegis Native تعرض حساب مساحة NTFS والروابط الصلبة.",
        tuiCaption: "لقطة من واجهة الطرفية ratatui في BuildReap v1.2.0.",
        sampleNote:
          "تجربة في المتصفح باستخدام Web Crypto SHA-256 على 6 مجلدات افتراضية. اختر العناصر ووقّع خطة Dry-Run أو جرّب تعديل حرف واحد.",
        selectedLabel: "المحدد للتنظيف",
        targetsUnit: "عناصر",
        shieldedTag: "محمي",
        generateBtn: "توقيع الخطة (SHA-256)",
        tamperBtn: "جرّب تعديل حرف واحد",
        planIdle: "اختر العناصر بالأعلى ثم وقّع الخطة لحساب بصمة SHA-256.",
        planStale: "تغيّر الاختيار بعد التوقيع. وقّع الخطة من جديد لتحديث البصمة.",
        planReadyPrefix: "قيمة plan_sha256 للخطة:",
      },
      agentscrub: {
        tabSourced: "مثال README",
        tabSample: "جرّب الفلتر",
        sourcedCaption:
          "من ملف README لمشروع byahmadammar/agentscrub عند التشغيل: تمرير 248 سطرًا عبر agentscrub --stats --summary-footer.",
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
          "آلية الحماية في ClipAegis v1.2.0 داخل الذاكرة: فلتر عبر 65 قاعدة DFA يمنع حفظ الأسرار على القرص، وتشفير DPAPI + AES-256-GCM يحمي باقي السجل.",
        mcpCaption:
          "يوفّر ClipAegis v1.2.0 خمس أدوات MCP عبر stdio لوكلاء البرمجة بحيث يقرؤون السياق بدون وصول أي سر خام.",
        vaultLeftHeading: "فلتر الأسرار في الذاكرة",
        vaultRightHeading: "التخزين المحلي المشفّر",
        mcpLeftHeading: "أدوات stdio MCP",
        mcpRightHeading: "فحوصات الإصدار v1.2.0",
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
      scoopNoteTitle: "ثبّت الأدوات الثماني عبر Scoop",
      scoopNoteDesc:
        "ثبّت AegisFiles و BuildReap و ClipAegis و AgentScrub و ProjMedic و PersistWatch و NetLedger و InstallDiff على Windows ببصمة SHA-256 ثابتة.",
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
