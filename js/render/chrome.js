import { esc } from "./escape.js";

export function renderChromeHeader(meta, brand, labels) {
  return `
    <header class="panel-chrome panel-chrome--head">
      <span class="panel-brand">${esc(brand)}</span>
      <a href="#contact" class="panel-link panel-link--center">${esc(labels.contact)}</a>
      <span class="panel-meta">${esc(meta)}</span>
    </header>`;
}

export function renderChromeFooter(footerNext, portfolioUrl, footerCopy, labels) {
  const nextLink = footerNext
    ? `<a href="${esc(footerNext)}" class="panel-link panel-link--end">(${esc(labels.next)})</a>`
    : `<a href="${esc(portfolioUrl)}" class="panel-link panel-link--end" target="_blank" rel="noopener">(${esc(labels.portfolio)})</a>`;
  return `
    <footer class="panel-chrome panel-chrome--foot">
      <span class="panel-foot-copy">${esc(footerCopy)}</span>
      <a href="resume.html" class="panel-link panel-link--center">(${esc(labels.resume)})</a>
      ${nextLink}
    </footer>`;
}

export function renderPanelShell(panel, brand, portfolioUrl, bodyHtml, labels, contactData = null, footerCopy = "") {
  const panelClass = ["panel", panel.className].filter(Boolean).join(" ");
  const cardClass = ["panel-card", panel.cardClass].filter(Boolean).join(" ");
  const bodyClass = ["panel-body", panel.bodyClass].filter(Boolean).join(" ");

  const footer =
    panel.id === "contact" && contactData
      ? `
    <footer class="panel-chrome panel-chrome--foot">
      <span class="panel-foot-copy">${esc(contactData.footer)}</span>
      <a href="resume.html" class="panel-link panel-link--center">(${esc(labels.resume)})</a>
      <a href="${esc(portfolioUrl)}" class="panel-link panel-link--end" target="_blank" rel="noopener">(${esc(labels.portfolio)})</a>
    </footer>`
      : renderChromeFooter(panel.footerNext, portfolioUrl, footerCopy, labels);

  const header =
    panel.id === "contact" && contactData
      ? `
    <header class="panel-chrome panel-chrome--head">
      <span class="panel-brand">${esc(brand)}</span>
      <a href="mailto:${esc(contactData.email)}" class="panel-link panel-link--center">${esc(labels.contact)}</a>
      <span class="panel-meta">${esc(panel.meta)}</span>
    </header>`
      : renderChromeHeader(panel.meta, brand, labels);

  const panelBg = panel.bg
    ? `<div class="panel-bg" style="background-image: url('${esc(panel.bg)}')"></div>`
    : "";

  return `
  <section class="${panelClass}" id="${panel.id}" data-cursor="${panel.cursor}">
    ${panelBg}
    <div class="${cardClass}">
      ${header}
      <div class="${bodyClass}"><div class="panel-content">${bodyHtml}</div></div>
      ${footer}
    </div>
  </section>`;
}
