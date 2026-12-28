/**
 * Accessible Project Architecture Specification Modal (<dialog class="project-dialog">)
 * - Dynamically attaches aria-labelledby only while open (zero dangling IDREF on initial load).
 * - Plain typographic metadata and inline stack lists (zero decorative badge boxes).
 * - Includes copy-to-clipboard install & quick-run commands and safeHttpUrl() allowlist.
 */

import { escapeHtml, renderBidiHtml, safeHttpUrl } from "./sanitize.js";

export function createProjectModal({
  dialog,
  projects,
  marks,
  uiIcons,
  getLang,
  getStrings,
  onCopyText,
  onOpen,
  onClose,
}) {
  if (!dialog) {
    return {
      open: () => {},
      close: () => {},
      refresh: () => {},
      isOpen: () => false,
      getActiveProjectId: () => null,
    };
  }

  let activeProjectId = null;
  let lastTrigger = null;

  const renderContent = (project) => {
    const lang = getLang();
    const t = getStrings().projects;
    const markSvg = marks[project.id] || "";
    const hasLicense = Boolean(project.license);
    const licenseValue = project.license || t.dialogUnavailable;
    const statusText = project.status[lang];

    const highlightsMarkup = project.highlights[lang]
      .map((item) => `<li>${renderBidiHtml(item, lang)}</li>`)
      .join("");

    const stackText = project.tags
      .map((tag) => (typeof tag === "string" ? tag : tag[lang]))
      .join(" · ");

    const snippets = [project.installSnippet, project.runSnippet].filter(Boolean);
    const installSectionMarkup =
      snippets.length > 0
        ? `
          <section class="dialog-section">
            <h3 class="dialog-section-title">${escapeHtml(t.installHeading)}</h3>
            ${snippets
              .map(
                (cmd) => `
                  <div class="snippet-bar">
                    <code class="snippet-code">${escapeHtml(cmd)}</code>
                    <button
                      type="button"
                      class="copy-btn"
                      data-modal-copy="${escapeHtml(cmd)}"
                      aria-label="${escapeHtml(t.copyAriaPrefix)} ${escapeHtml(project.name)}"
                    >
                      ${uiIcons.copy}
                      <span>${escapeHtml(t.copyBtn)}</span>
                    </button>
                  </div>
                `
              )
              .join("")}
          </section>
        `
        : "";

    const mcpSectionMarkup =
      Array.isArray(project.mcpTools) && project.mcpTools.length > 0
        ? `
          <section class="dialog-section">
            <h3 class="dialog-section-title">${escapeHtml(t.mcpHeading)}</h3>
            <p class="dialog-inline-list"><bdi dir="ltr">${escapeHtml(project.mcpTools.join(" · "))}</bdi></p>
          </section>
        `
        : "";

    const safeRepoUrl = safeHttpUrl(project.repoUrl);
    const safeReleasesUrl = safeHttpUrl(project.releasesUrl);
    const footerActions = [];
    const pageLabel =
      getStrings().project?.page?.projectPageLink ||
      (lang === "ar" ? "صفحة المشروع" : "Project page");

    if (project.featured) {
      const projectPageHref = new URL(`../${project.id}/`, import.meta.url).pathname;
      footerActions.push(`
        <a class="editorial-link" href="${escapeHtml(projectPageHref)}">
          <span>${escapeHtml(pageLabel)}<span class="sr-only">: ${escapeHtml(project.name)}</span></span>
          ${uiIcons.arrowRight}
        </a>
      `);
    }

    if (safeRepoUrl) {
      footerActions.push(`
        <a class="editorial-link${project.featured ? " editorial-link--muted" : ""}" href="${escapeHtml(safeRepoUrl)}" target="_blank" rel="noopener noreferrer">
          <span>${escapeHtml(t.repoBtn)}<span class="sr-only">: ${escapeHtml(project.name)}</span></span>
          ${uiIcons.arrowUpRight}
        </a>
      `);
    }
    if (safeReleasesUrl) {
      footerActions.push(`
        <a class="editorial-link editorial-link--muted" href="${escapeHtml(safeReleasesUrl)}" target="_blank" rel="noopener noreferrer">
          <span>${escapeHtml(t.releaseBtn)}<span class="sr-only">: ${escapeHtml(project.name)}</span></span>
          ${uiIcons.arrowUpRight}
        </a>
      `);
    }
    if (!safeRepoUrl) {
      footerActions.push(`<span class="dialog-meta-line">${escapeHtml(t.privateBadgeNote)}</span>`);
    }

    const metaParts = [project.repoSlug || t.privateBadgeNote, statusText].filter(Boolean);

    dialog.innerHTML = `
      <div class="dialog-surface">
        <header class="dialog-header">
          <div class="dialog-title-group">
            <div class="project-mark" aria-hidden="true">${markSvg}</div>
            <div>
              <h2 class="dialog-title" id="project-dialog-title"><bdi dir="ltr">${escapeHtml(project.name)}</bdi></h2>
              <p class="dialog-subtitle">${renderBidiHtml(project.tagline[lang], lang)}</p>
            </div>
          </div>
          <button
            type="button"
            class="dialog-close"
            id="project-dialog-close"
            aria-label="${escapeHtml(t.dialogClose)}"
          >
            ${uiIcons.close}
          </button>
        </header>

        <div class="dialog-body">
          <p class="dialog-meta-line">${renderBidiHtml(metaParts.join(" · "), lang)}</p>
          <p class="project-summary">${renderBidiHtml(project.summary[lang], lang)}</p>

          <dl class="dialog-facts">
            <div class="dialog-fact">
              <dt class="dialog-fact-label">${escapeHtml(t.dialogFactLicense)}</dt>
              <dd class="dialog-fact-value">${hasLicense ? `<bdi dir="ltr">${escapeHtml(licenseValue)}</bdi>` : renderBidiHtml(licenseValue, lang)}</dd>
            </div>
            <div class="dialog-fact">
              <dt class="dialog-fact-label">${escapeHtml(t.dialogFactInterface)}</dt>
              <dd class="dialog-fact-value">${renderBidiHtml(project.facts.interface[lang], lang)}</dd>
            </div>
            <div class="dialog-fact">
              <dt class="dialog-fact-label">${escapeHtml(t.dialogFactDistribution)}</dt>
              <dd class="dialog-fact-value">${renderBidiHtml(project.facts.distribution[lang], lang)}</dd>
            </div>
            <div class="dialog-fact">
              <dt class="dialog-fact-label">${escapeHtml(t.dialogFactSafety)}</dt>
              <dd class="dialog-fact-value">${renderBidiHtml(project.facts.safety[lang], lang)}</dd>
            </div>
          </dl>

          ${installSectionMarkup}

          <section class="dialog-section">
            <h3 class="dialog-section-title">${escapeHtml(t.dialogHighlightsTitle)}</h3>
            <ul class="dialog-highlights">${highlightsMarkup}</ul>
          </section>

          <section class="dialog-section">
            <h3 class="dialog-section-title">${escapeHtml(t.dialogArchitectureTitle)}</h3>
            <p class="project-description">${renderBidiHtml(project.architectureNote[lang], lang)}</p>
          </section>

          ${mcpSectionMarkup}

          <section class="dialog-section">
            <h3 class="dialog-section-title">${escapeHtml(t.dialogStackTitle)}</h3>
            <p class="dialog-inline-list">${renderBidiHtml(stackText, lang)}</p>
          </section>
        </div>

        <footer class="dialog-footer">
          ${footerActions.join("")}
        </footer>
      </div>
    `;

    const closeBtn = dialog.querySelector("#project-dialog-close");
    if (closeBtn) closeBtn.addEventListener("click", () => close());

    dialog.querySelectorAll("[data-modal-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const text = btn.getAttribute("data-modal-copy");
        if (text && onCopyText) onCopyText(text, btn);
      });
    });
  };

  const open = (projectId, triggerElement = null, { syncHash = true } = {}) => {
    const project = projects.find((item) => item.id === projectId);
    if (!project) return;

    activeProjectId = project.id;
    lastTrigger = triggerElement || document.activeElement;
    renderContent(project);
    dialog.setAttribute("aria-labelledby", "project-dialog-title");
    dialog.removeAttribute("aria-label");

    if (typeof dialog.showModal === "function") {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }

    if (syncHash && typeof onOpen === "function") {
      onOpen(project.id);
    }

    const closeBtn = dialog.querySelector("#project-dialog-close");
    if (closeBtn) closeBtn.focus();
  };

  const handleCloseCleanup = () => {
    const closedId = activeProjectId;
    activeProjectId = null;
    dialog.removeAttribute("aria-labelledby");
    dialog.setAttribute("aria-label", getStrings().projects.dialogLabel);
    if (closedId && typeof onClose === "function") {
      onClose(closedId);
    }
    if (lastTrigger && typeof lastTrigger.focus === "function" && document.contains(lastTrigger)) {
      lastTrigger.focus();
    }
    lastTrigger = null;
  };

  const close = () => {
    if (typeof dialog.close === "function" && dialog.open) {
      dialog.close();
    } else if (dialog.hasAttribute("open")) {
      dialog.removeAttribute("open");
      handleCloseCleanup();
    }
  };

  dialog.addEventListener("close", handleCloseCleanup);

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) close();
  });

  const refresh = () => {
    if (!activeProjectId || !dialog.open) {
      dialog.setAttribute("aria-label", getStrings().projects.dialogLabel);
      return;
    }
    const project = projects.find((item) => item.id === activeProjectId);
    if (project) renderContent(project);
  };

  return {
    open,
    close,
    refresh,
    isOpen: () => Boolean(dialog.open),
    getActiveProjectId: () => activeProjectId,
  };
}
