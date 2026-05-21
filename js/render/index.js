import { esc } from "./escape.js";
import { renderLois, renderAbout, renderExperience, renderProjects, renderContact } from "./panels.js";
import { renderModals } from "./modals.js";

function renderNav(nav) {
  return nav
    .map((item, i) => {
      const active = i === 0 ? " is-active" : "";
      return `<a href="#${esc(item.id)}" class="screen-dot${active}" aria-label="${esc(item.label)}"></a>`;
    })
    .join("");
}

function renderMeshBackground() {
  return `
  <div class="site-mesh-bg" aria-hidden="true">
    <div class="site-mesh-bg__gradient">
      <div class="site-mesh-bg__blobs"></div>
    </div>
    <div class="site-mesh-bg__grain"></div>
  </div>`;
}

/** 根据 SITE_DATA 生成整页 HTML */
export function renderSite(data) {
  const { brand, portfolioUrl, footerCopy, labels, nav, panels, modals } = data;

  return `
  ${renderMeshBackground()}
  <nav class="screen-dots" aria-label="页面导航">${renderNav(nav)}</nav>
  <main class="snap-main">
    ${renderLois(panels.lois, brand, portfolioUrl, footerCopy, labels)}
    ${renderAbout(data, brand, portfolioUrl, panels.about, labels, footerCopy)}
    ${renderExperience(data, brand, portfolioUrl, panels.experience, labels, footerCopy)}
    ${renderProjects(data, brand, portfolioUrl, panels.projects, labels, footerCopy)}
    ${renderContact(data, brand, portfolioUrl, panels.contact, labels)}
  </main>
  ${renderModals(modals)}`;
}
