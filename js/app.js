/**
 * 站点入口 — 渲染页面并初始化各功能模块
 */
import { SITE_DATA } from "./data/site-data.js";
import { renderSite } from "./render/index.js";
import { initSite } from "./features/init-site.js";

async function bootstrap() {
  const app = document.getElementById("app");
  if (!app) throw new Error("#app 容器未找到");

  app.innerHTML = renderSite(SITE_DATA);

  document.title = SITE_DATA.meta.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", SITE_DATA.meta.description);

  document.documentElement.classList.add("is-dynamic-ready");
  document.body.dataset.panel = "lois";

  initSite();

  const { initMeshBg } = await import("./features/mesh-bg.js");
  initMeshBg();

  const { initProjectsGallery } = await import("./features/projects-gallery.js");
  initProjectsGallery();
}

bootstrap();
