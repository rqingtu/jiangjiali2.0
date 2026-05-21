/** 动态页面交互初始化（渲染后调用） */
export function initSite() {
  const panels = [...document.querySelectorAll(".panel[id]")];
  const screenDots = [...document.querySelectorAll(".screen-dot")];

  const panelObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.45) return;
        document.body.dataset.panel = entry.target.id;
        screenDots.forEach((dot) => {
          dot.classList.toggle("is-active", dot.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    },
    { threshold: [0.45, 0.55] }
  );

  panels.forEach((p) => panelObserver.observe(p));

  const revealEls = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  document.querySelectorAll(".career-tree__trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const node = trigger.closest(".career-tree__node");
      const willOpen = !node.classList.contains("is-open");

      document.querySelectorAll(".career-tree__node").forEach((el) => {
        el.classList.remove("is-open");
        el.querySelector(".career-tree__trigger")?.setAttribute("aria-expanded", "false");
      });

      if (willOpen) {
        node.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  const wechatToggle = document.getElementById("wechatToggle");
  const wechatPanel = document.getElementById("wechatPanel");

  wechatToggle?.addEventListener("click", () => {
    const willShow = wechatPanel.hidden;
    wechatPanel.hidden = !willShow;
    wechatToggle.setAttribute("aria-expanded", String(willShow));
    wechatToggle.classList.toggle("is-active", willShow);
    wechatToggle.textContent = willShow ? "收起微信号" : "微信号";
  });

  function closeAllModals() {
    document.querySelectorAll(".project-modal").forEach((modal) => {
      modal.hidden = true;
    });
    document.body.classList.remove("modal-open");
  }

  document.querySelectorAll(".project-modal").forEach((modal) => {
    modal.querySelectorAll("[data-close]").forEach((el) => {
      el.addEventListener("click", closeAllModals);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const hasOpenModal = [...document.querySelectorAll(".project-modal")].some((m) => !m.hidden);
    if (hasOpenModal) closeAllModals();
  });

  const lifeTrack = document.getElementById("lifeGalleryTrack");

  if (lifeTrack) {
    const photoItems = [...lifeTrack.querySelectorAll(".life-photo-item")];
    let dragStartX = 0;
    let scrollStart = 0;
    let isDragging = false;

    function setActive(item) {
      photoItems.forEach((el) => el.classList.remove("is-active"));
      item.classList.add("is-active");
      item.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }

    photoItems.forEach((item) => {
      item.addEventListener("click", () => {
        if (isDragging) return;
        setActive(item);
      });
    });

    lifeTrack.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      isDragging = false;
      dragStartX = e.clientX;
      scrollStart = lifeTrack.scrollLeft;
      lifeTrack.classList.add("is-dragging");
      lifeTrack.setPointerCapture(e.pointerId);
    });

    lifeTrack.addEventListener("pointermove", (e) => {
      if (!lifeTrack.classList.contains("is-dragging")) return;
      const dx = e.clientX - dragStartX;
      if (Math.abs(dx) > 4) isDragging = true;
      lifeTrack.scrollLeft = scrollStart - dx;
    });

    function endDrag(e) {
      if (!lifeTrack.classList.contains("is-dragging")) return;
      lifeTrack.classList.remove("is-dragging");
      try {
        lifeTrack.releasePointerCapture(e.pointerId);
      } catch (_) {}

      const center = lifeTrack.scrollLeft + lifeTrack.clientWidth / 2;
      let closest = photoItems[0];
      let minDist = Infinity;
      photoItems.forEach((item) => {
        const itemCenter = item.offsetLeft + item.offsetWidth / 2;
        const dist = Math.abs(itemCenter - center);
        if (dist < minDist) {
          minDist = dist;
          closest = item;
        }
      });
      setActive(closest);
      setTimeout(() => {
        isDragging = false;
      }, 80);
    }

    lifeTrack.addEventListener("pointerup", endDrag);
    lifeTrack.addEventListener("pointercancel", endDrag);

    if (photoItems[0]) setActive(photoItems[0]);
  }
}
