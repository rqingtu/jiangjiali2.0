import { esc } from "./escape.js";
import { renderChromeHeader, renderChromeFooter, renderPanelShell } from "./chrome.js";

export function renderLois(lois, brand, portfolioUrl, footerCopy, labels) {
  return `
  <section class="panel panel--lois" id="lois" data-cursor="hand">
    <div class="panel-card panel-card--lois">
      ${renderChromeHeader(lois.headerMeta, brand, labels)}
      <div class="panel-lois-center">
        <h1 class="lois-title">${esc(lois.heroTitle)}<span class="lois-tm">™</span></h1>
        ${lois.meshHint ? `<p class="lois-mesh-hint">${esc(lois.meshHint)}</p>` : ""}
        ${lois.scrollHint ? `<p class="lois-scroll-hint">${esc(lois.scrollHint)}</p>` : ""}
      </div>
      ${renderChromeFooter(null, portfolioUrl, footerCopy, labels)}
    </div>
  </section>`;
}

export function renderAbout(data, brand, portfolioUrl, panel, labels, footerCopy) {
  const { about } = data;
  const photos = about.lifePhotos
    .map(
      (p, i) => `
      <button type="button" class="life-photo-item" data-index="${i}">
        <div class="life-photo-frame">
          <img src="${esc(p.src)}" alt="${esc(p.alt)}" width="158" height="210" loading="lazy" draggable="false" />
        </div>
      </button>`
    )
    .join("");
  const skills = about.skills.map((s) => `<span>${esc(s)}</span>`).join("");
  const edu = about.education
    .map((e) => `<p><strong>${esc(e.school)}</strong> · ${esc(e.detail)}</p>`)
    .join("");

  const body = `
    <div class="intro-head reveal">
      <h2 class="panel-heading">${esc(about.heading)}</h2>
      <p class="intro-lead">${esc(about.lead)}</p>
    </div>
    <div class="life-gallery" id="lifeGallery">
      <div class="life-gallery-track" id="lifeGalleryTrack">${photos}</div>
    </div>
    <article class="about-skills reveal" id="aboutSkills">
      <h3 class="skills-title">${esc(about.skillsTitle)}</h3>
      <div class="skill-tags">${skills}</div>
    </article>
    <div class="edu-compact reveal">
      <p class="panel-eyebrow">${esc(about.educationEyebrow || "Education")}</p>
      ${edu}
    </div>`;

  return renderPanelShell(panel, brand, portfolioUrl, body, labels, null, footerCopy);
}

export function renderExperience(data, brand, portfolioUrl, panel, labels, footerCopy) {
  const { experience } = data;
  const nodes = experience.items
    .map((item, i) => {
      const n = i + 1;
      const side = i % 2 === 0 ? "left" : "right";
      const isOpen = item.open || i === 0;
      const openClass = isOpen ? " is-open" : "";
      const expanded = isOpen ? "true" : "false";
      const bullets = item.bullets
        .map((b) => `<li><strong>【${esc(b.tag)}】</strong>${esc(b.text)}</li>`)
        .join("");
      return `
      <article class="career-tree__node career-tree__node--${side} reveal${openClass}">
        <span class="career-tree__dot" aria-hidden="true"></span>
        <div class="career-tree__card">
          <button type="button" class="career-tree__trigger" aria-expanded="${expanded}" aria-controls="career-panel-${n}" id="career-trigger-${n}">
            <span class="career-tree__head">
              <span class="career-tree__company">${esc(item.company)}</span>
              <span class="career-tree__meta">
                <span class="career-tree__role">${esc(item.role)}</span>
                <span class="career-tree__date">${esc(item.date)}</span>
              </span>
            </span>
            <span class="career-tree__chevron" aria-hidden="true"></span>
          </button>
          <div class="career-tree__panel" id="career-panel-${n}" role="region" aria-labelledby="career-trigger-${n}">
            <div class="career-tree__panel-inner">
              <ul class="career-tree__list">${bullets}</ul>
            </div>
          </div>
        </div>
      </article>`;
    })
    .join("");

  const body = `
    <div class="section-intro reveal">
      <p class="panel-eyebrow">${esc(experience.eyebrow)}</p>
      <h2 class="panel-heading">${esc(experience.heading)}</h2>
    </div>
    <div class="career-tree" role="list">${nodes}</div>`;

  return renderPanelShell(panel, brand, portfolioUrl, body, labels, null, footerCopy);
}

export function renderProjects(data, brand, portfolioUrl, panel, labels, footerCopy) {
  const { projects } = data;
  const body = `
    <div class="section-intro reveal">
      <p class="panel-eyebrow">${esc(projects.eyebrow)}</p>
      <h2 class="panel-heading">${esc(projects.heading)}</h2>
      <p class="section-desc">${esc(projects.desc)}</p>
    </div>
    <div class="projects-stage">
      <div id="circularGallery" class="circular-gallery" aria-label="项目环形画廊"></div>
      <p class="projects-hint">${esc(projects.hint)}</p>
      <div id="projectDetail" class="project-detail" hidden></div>
    </div>`;

  return renderPanelShell(panel, brand, portfolioUrl, body, labels, null, footerCopy);
}

export function renderContact(data, brand, portfolioUrl, panel, labels) {
  const { contact } = data;
  const body = `
    <div class="contact-box reveal">
      <h2>${esc(contact.heading)}</h2>
      <p>${esc(contact.lead)}</p>
      <div class="contact-links">
        <a href="mailto:${esc(contact.email)}">${esc(contact.email)}</a>
        <a href="tel:${esc(contact.phone)}">${esc(contact.phoneDisplay)}</a>
        <button type="button" class="wechat-toggle" id="wechatToggle" aria-expanded="false" aria-controls="wechatPanel">微信号</button>
      </div>
      <div class="wechat-panel" id="wechatPanel" hidden>
        <img src="${esc(contact.wechatQr)}" alt="微信二维码" width="280" height="280" />
        <p>${esc(contact.wechatHint)}</p>
      </div>
    </div>`;

  return renderPanelShell(panel, brand, portfolioUrl, body, labels, contact);
}
