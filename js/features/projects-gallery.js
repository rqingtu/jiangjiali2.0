import { CircularGalleryApp } from "../lib/circular-gallery.js";
import { PROJECTS } from "../data/projects-data.js";
import { esc } from "../render/escape.js";

function renderProjectDetail(project, container) {
  const dutiesHtml = project.duties.map((d) => `<li>${esc(d)}</li>`).join("");
  const modalBtn = project.modalId
    ? `<button type="button" class="project-result-banner" data-modal="${project.modalId}">
        <span class="project-result-label">成果展示</span>
        <p>${esc(project.result)}</p>
        <span class="project-result-hint">${esc(project.modalHint)}</span>
      </button>`
    : `<div class="project-result-banner project-result-banner--static">
        <span class="project-result-label">成果</span>
        <p>${esc(project.result)}</p>
      </div>`;

  container.innerHTML = `
    <article class="project-detail-card is-open" data-project-id="${project.id}">
      <button type="button" class="project-detail-close" aria-label="收起详情">×</button>
      <header class="project-detail-head">
        <span class="project-num">PROJECT ${project.num}</span>
        <div class="project-title-row">
          <h3>${esc(project.title)}</h3>
          <span class="project-role">${esc(project.role)}</span>
        </div>
      </header>
      <div class="project-detail-body">
        <div class="project-block">
          <h4 class="project-block-title">项目背景</h4>
          <p>${esc(project.background)}</p>
        </div>
        <div class="project-block">
          <h4 class="project-block-title">核心职责</h4>
          <ul class="project-duties">${dutiesHtml}</ul>
        </div>
        ${modalBtn}
      </div>
    </article>
  `;

  container.hidden = false;

  container.querySelector(".project-detail-close")?.addEventListener("click", () => {
    container.hidden = true;
    container.innerHTML = "";
  });

  container.querySelector("[data-modal]")?.addEventListener("click", (e) => {
    const modalId = e.currentTarget.dataset.modal;
    const modal = document.getElementById(modalId);
    if (!modal) return;
    document.querySelectorAll(".project-modal").forEach((m) => {
      m.hidden = m.id !== modalId;
    });
    modal.hidden = false;
    document.body.classList.add("modal-open");
    modal.querySelector(".project-modal-close")?.focus();
  });
}

export function initProjectsGallery() {
  const galleryEl = document.getElementById("circularGallery");
  const detailEl = document.getElementById("projectDetail");
  if (!galleryEl || !detailEl) return null;

  const items = PROJECTS.map((p) => ({
    image: p.image,
    text: `PROJECT ${p.num}`,
  }));

  let selectedIndex = -1;

  const showProject = (index) => {
    if (index === selectedIndex && !detailEl.hidden) return;
    selectedIndex = index;
    renderProjectDetail(PROJECTS[index], detailEl);
    detailEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const galleryApp = new CircularGalleryApp(galleryEl, {
    items,
    bend: 3,
    textColor: "#2a3230",
    borderRadius: 0.05,
    font: "bold 22px 'Noto Sans SC', sans-serif",
    scrollSpeed: 2,
    scrollEase: 0.02,
    onSelect: showProject,
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) galleryApp.onResize();
      });
    },
    { threshold: 0.2 }
  );
  observer.observe(galleryEl);

  return galleryApp;
}
