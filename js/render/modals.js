import { esc } from "./escape.js";

export function renderModals(modals) {
  return modals
    .map((m) => {
      const wide = m.wide ? " project-modal-panel--wide" : "";
      let bodyHtml = "";
      if (m.image) {
        bodyHtml = `<div class="project-modal-body"><img src="${esc(m.image.src)}" alt="${esc(m.image.alt)}" width="${m.image.width || 1200}" /></div>`;
      } else if (m.gallery) {
        const figures = m.gallery
          .map(
            (f) => `
          <figure>
            <figcaption>${esc(f.caption)}</figcaption>
            <img src="${esc(f.src)}" alt="${esc(f.alt)}" loading="lazy" />
          </figure>`
          )
          .join("");
        bodyHtml = `<div class="project-modal-body project-modal-gallery">${figures}</div>`;
      }
      return `
    <div class="project-modal" id="${esc(m.id)}" role="dialog" aria-modal="true" aria-labelledby="${esc(m.id)}Title" hidden>
      <div class="project-modal-backdrop" data-close></div>
      <div class="project-modal-panel${wide}">
        <button type="button" class="project-modal-close" data-close aria-label="关闭">×</button>
        <header class="project-modal-header">
          <p class="project-modal-tag">${esc(m.tag)}</p>
          <h3 id="${esc(m.id)}Title">${esc(m.title)}</h3>
        </header>
        ${bodyHtml}
      </div>
    </div>`;
    })
    .join("");
}
