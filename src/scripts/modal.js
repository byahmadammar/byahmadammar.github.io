/**
 * Accessible Project Architecture Specification Modal (<dialog class="project-dialog">)
 * - Dynamically attaches aria-labelledby only while open (zero dangling IDREF on initial load).
 * - Includes copy-to-clipboard install & quick-run commands right inside the architecture modal.
 * - Uses <bdi dir="ltr"> for Latin titles inside RTL headings so alignment stays right-aligned.
 * - Enforces safeHttpUrl() allowlist on all outbound links.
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
}) {
  if (!dialog) {
    return { open: () => {}, close: () => {}, refresh: () => {}, isOpen: () => false };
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
    const badgeClass =
      project.status.tone === "signal" ? "badge badge--signal" : "badge badge--neutral";

    const highlightsMarkup = project.highlights[lang]
      .map((item) => `<li>${renderBidiHtml(item, lang)}</li>`)
      .join("");

    const stackMarkup = project.tags
      .map((tag) => {
        const label = typeof tag === "string" ? tag : tag[lang];
        const isTech = typeof tag === "string" ? true : Boolean(tag.isTech);
        const dirAttr = isTech ? ' dir="ltr"' : "";
        return `<li class="tag"${dirAttr}>${renderBidiHtml(label, isTech ? "en" : lang)}</li>`;
      })
      .join("");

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
            <ul class="dialog-tags">
              ${project.mcpTools
                .map((tool) => `<li class="tag" dir="ltr"><code>${escapeHtml(tool)}</code></li>`)
                .join("")}
            </ul>
          </section>
        `
        : "";

    const safeRepoUrl = safeHttpUrl(project.repoUrl);
    const safeReleasesUrl = safeHttpUrl(project.releasesUrl);
    const footerActions = [];

    if (safeRepoUrl) {
      footerActions.push(`
        <a class="btn btn--primary" href="${escapeHtml(safeRepoUrl)}" target="_blank" rel="noopener noreferrer">
          ${uiIcons.github}
          <span>${escapeHtml(t.repoBtn)}<span class="sr-only"> — ${escapeHtml(project.name)}</span></span>
          ${uiIcons.arrowUpRight}
        </a>
      `);
    }
    if (safeReleasesUrl) {
      footerActions.push(`
        <a class="btn btn--secondary" href="${escapeHtml(safeReleasesUrl)}" target="_blank" rel="noopener noreferrer">
          <span>${escapeHtml(t.releaseBtn)}<span class="sr-only"> — ${escapeHtml(project.name)}</span></span>
          ${uiIcons.external}
        </a>
      `);
    }
    if (!safeRepoUrl) {
      footerActions.push(`
        <span class="badge badge--neutral">${escapeHtml(t.privateBadgeNote)}</span>
      `);
    }

    const metaSecondary = project.repoSlug
      ? `<span class="repo-slug">${escapeHtml(project.repoSlug)}</span>`
      : `<span class="project-meta-note">${escapeHtml(t.privateBadgeNote)}</span>`;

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
          <div class="project-meta">
            <span class="${badgeClass}">${renderBidiHtml(statusText, lang)}</span>
            ${metaSecondary}
          </div>

          <p class="project-summary">${renderBidiHtml(project.summary[lang], lang)}</p>

          <dl class="dialog-facts">
            <div class="dialog-fact">
              <dt class="dialog-fact-label">${escapeHtml(t.dialogFactLicense)}</dt>
              <dd class="dialog-fact-value"${hasLicense ? ' dir="ltr"' : ""}>${renderBidiHtml(licenseValue, hasLicense ? "en" : lang)}</dd>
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
            <ul class="dialog-tags">${stackMarkup}</ul>
          </section>
        </div>

        <footer class="dialog-footer">
          ${footerActions.join("")}
        </footer>
      </div>
    `;

    const closeBtn = dialog.querySelector("#project-dialog-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => close());
    }

    dialog.querySelectorAll("[data-modal-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const text = btn.getAttribute("data-modal-copy");
        if (text && onCopyText) onCopyText(text, btn);
      });
    });
  };

  const open = (projectId, triggerElement = null) => {
    const project = projects.find((item) => item.id === projectId);
    if (!project) return;

    activeProjectId = project.id;
    lastTrigger = triggerElement || document.activeElement;
    renderContent(project);
    dialog.setAttribute("aria-labelledby", "project-dialog-title");
    dialog.removeAttribute("aria-label");

    if (typeof dialog.showModal === "function") {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else {
      dialog.setAttribute("open", "");
    }

    const closeBtn = dialog.querySelector("#project-dialog-close");
    if (closeBtn) {
      closeBtn.focus();
    }
  };

  const close = () => {
    if (typeof dialog.close === "function" && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
  };

  dialog.addEventListener("close", () => {
    activeProjectId = null;
    dialog.removeAttribute("aria-labelledby");
    dialog.setAttribute("aria-label", getStrings().projects.dialogLabel);
    if (lastTrigger && typeof lastTrigger.focus === "function" && document.contains(lastTrigger)) {
      lastTrigger.focus();
    }
    lastTrigger = null;
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      close();
    }
  });

  const refresh = () => {
    if (!activeProjectId || !dialog.open) {
      dialog.setAttribute("aria-label", getStrings().projects.dialogLabel);
      return;
    }
    const project = projects.find((item) => item.id === activeProjectId);
    if (project) {
      renderContent(project);
    }
  };

  return {
    open,
    close,
    refresh,
    isOpen: () => Boolean(dialog.open),
  };
}
