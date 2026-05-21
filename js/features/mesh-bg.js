/**
 * Mesh 背景 — 点击任意空白处添加色块（参考 Richard Sancho）
 */

const BLOB_COLORS = [
  "rgba(73, 197, 182, 0.82)",
  "rgba(255, 147, 152, 0.78)",
  "rgba(188, 206, 232, 0.85)",
  "rgba(248, 244, 236, 0.92)",
  "rgba(132, 154, 112, 0.72)",
  "rgba(152, 218, 204, 0.8)",
  "rgba(138, 125, 90, 0.68)",
  "rgba(180, 160, 220, 0.75)",
];

const MAX_BLOBS = 18;
const SKIP_SELECTOR =
  "a, button, input, textarea, select, label, .circular-gallery, .project-modal, .screen-dot, .life-gallery-track, .timeline-item summary, .wechat-toggle, .project-detail-close, .modal-close";

const DRAG_THRESHOLD = 10;

let blobsEl = null;
let audioCtx = null;
let soundEnabled = true;
let pointerStart = null;

function pickColor() {
  return BLOB_COLORS[Math.floor(Math.random() * BLOB_COLORS.length)];
}

function isSkippableTarget(target) {
  if (!(target instanceof Element)) return true;
  return Boolean(target.closest(SKIP_SELECTOR));
}

function playTone() {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) audioCtx = new AudioContext();
    if (audioCtx.state === "suspended") audioCtx.resume();

    const t = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    osc.type = "sine";
    osc.frequency.setValueAtTime(280 + Math.random() * 320, t);
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1200, t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.06, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.2);
  } catch {
    soundEnabled = false;
  }
}

function spawnBlob(clientX, clientY) {
  if (!blobsEl) return;

  const blob = document.createElement("div");
  blob.className = "mesh-blob";
  const size = 32 + Math.random() * 28;
  const x = (clientX / window.innerWidth) * 100;
  const y = (clientY / window.innerHeight) * 100;

  blob.style.setProperty("--blob-x", `${x}%`);
  blob.style.setProperty("--blob-y", `${y}%`);
  blob.style.setProperty("--blob-size", `${size}vmin`);
  blob.style.setProperty("--blob-color", pickColor());

  blobsEl.appendChild(blob);

  while (blobsEl.children.length > MAX_BLOBS) {
    blobsEl.firstElementChild?.remove();
  }

  blob.addEventListener("animationend", (e) => {
    if (e.animationName === "mesh-blob-out") blob.remove();
  });
}

function onPointerDown(e) {
  if (e.button !== 0 || isSkippableTarget(e.target)) {
    pointerStart = null;
    return;
  }
  pointerStart = { x: e.clientX, y: e.clientY };
}

function onPointerUp(e) {
  if (e.button !== 0 || !pointerStart) return;
  if (isSkippableTarget(e.target)) {
    pointerStart = null;
    return;
  }

  const moved = Math.hypot(e.clientX - pointerStart.x, e.clientY - pointerStart.y);
  pointerStart = null;
  if (moved > DRAG_THRESHOLD) return;

  spawnBlob(e.clientX, e.clientY);
  playTone();
}

export function initMeshBg() {
  const gradient = document.querySelector(".site-mesh-bg__gradient");
  if (!gradient) return;

  blobsEl = gradient.querySelector(".site-mesh-bg__blobs");
  if (!blobsEl) {
    blobsEl = document.createElement("div");
    blobsEl.className = "site-mesh-bg__blobs";
    gradient.appendChild(blobsEl);
  }

  document.addEventListener("pointerdown", onPointerDown, { passive: true });
  document.addEventListener("pointerup", onPointerUp);
}
