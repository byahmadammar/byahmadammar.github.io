/**
 * Accessible Project Architecture Specification Modal (<dialog class="project-dialog">)
 * Supports native showModal(), backdrop click dismissal, Escape handling,
 * reliable focus restoration to the triggering control, and live language updates.
 */

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function createProjectModal({ dialog, projects, marks, uiIcons, getLang, getStrings }) {
  if (!dialog) {
    return { open: () => {}, refresh: () => {}, isOpen: () => false };
  }

  let activeProjectId = null;
  let lastTrigger = null;

  const renderContent = (project) => {
    const lang = getLang();
    const t = getStrings().projects;
    const markSvg = marks[project.id] || "";
    const licenseValue = project.license || t.dialogUnavailable;
    const statusText = project.status[lang];
    const badgeClass = project.status.tone === "signal" ? "badge badge--signal" : "badge badge--neutral";

    const highlightsMarkup = project.highlights[lang]
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    const stackMarkup = project.tags
      .map((tag) => `<li class="tag" dir="ltr">${escapeHtml(tag)}</li>`)
      .join("");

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

    const footerActions = [];
    if (project.repoUrl) {
      footerActions.push(`
        <a class="btn btn--primary" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer">
          ${uiIcons.github}
          <span>${escapeHtml(t.repoBtn)}</span>
          ${uiIcons.arrowUpRight}
        </a>
      `);
    }
    if (project.releasesUrl) {
      footerActions.push(`
        <a class="btn btn--secondary" href="${escapeHtml(project.releasesUrl)}" target="_blank" rel="noopener noreferrer">
          <span>${escapeHtml(t.releaseBtn)}</span>
          ${uiIcons.external}
        </a>
      `);
    }
    if (!project.repoUrl) {
      footerActions.push(`
        <span class="badge badge--neutral">${escapeHtml(t.privateBadgeNote)}</span>
      `);
    }

    dialog.innerHTML = `
      <div class="dialog-surface">
        <header class="dialog-header">
          <div class="dialog-title-group">
            <div class="project-mark" aria-hidden="true">${markSvg}</div>
            <div>
              <h2 class="dialog-title" id="project-dialog-title" dir="ltr">${escapeHtml(project.name)}</h2>
              <p class="dialog-subtitle">${escapeHtml(project.tagline[lang])}</p>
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
            <span class="${badgeClass}">${escapeHtml(statusText)}</span>
            ${
              project.repoSlug
                ? `<span class="repo-slug">${escapeHtml(project.repoSlug)}</span>`
                : `<span class="repo-slug">${escapeHtml(t.privateBadgeNote)}</span>`
            }
          </div>

          <p class="project-summary">${escapeHtml(project.summary[lang])}</p>

          <dl class="dialog-facts">
            <div class="dialog-fact">
              <dt class="dialog-fact-label">${escapeHtml(t.dialogFactLicense)}</dt>
              <dd class="dialog-fact-value" dir="ltr">${escapeHtml(licenseValue)}</dd>
            </div>
            <div class="dialog-fact">
              <dt class="dialog-fact-label">${escapeHtml(t.dialogFactInterface)}</dt>
              <dd class="dialog-fact-value">${escapeHtml(project.facts.interface[lang])}</dd>
            </div>
            <div class="dialog-fact">
              <dt class="dialog-fact-label">${escapeHtml(t.dialogFactDistribution)}</dt>
              <dd class="dialog-fact-value">${escapeHtml(project.facts.distribution[lang])}</dd>
            </div>
            <div class="dialog-fact">
              <dt class="dialog-fact-label">${escapeHtml(t.dialogFactSafety)}</dt>
              <dd class="dialog-fact-value">${escapeHtml(project.facts.safety[lang])}</dd>
            </div>
          </dl>

          <section class="dialog-section">
            <h3 class="dialog-section-title">${escapeHtml(t.dialogHighlightsTitle)}</h3>
            <ul class="dialog-highlights">${highlightsMarkup}</ul>
          </section>

          <section class="dialog-section">
            <h3 class="dialog-section-title">${escapeHtml(t.dialogArchitectureTitle)}</h3>
            <p class="project-description">${escapeHtml(project.architectureNote[lang])}</p>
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
  };

  const open = (projectId, triggerElement = null) => {
    const project = projects.find((item) => item.id === projectId);
    if (!project) return;

    activeProjectId = project.id;
    lastTrigger = triggerElement || document.activeElement;
    renderContent(project);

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
    if (lastTrigger && typeof lastTrigger.focus === "function" && document.contains(lastTrigger)) {
      lastTrigger.focus();
    }
    lastTrigger = null;
  });

  // Dismiss when clicking directly on the dialog backdrop outside .dialog-surface.
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      close();
    }
  });

  const refresh = () => {
    if (!activeProjectId || !dialog.open) return;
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
