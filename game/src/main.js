// Marnie's Lantern — wiring: canvas, input, game loop, screenshot presets, test hooks.
import { S, VIEW } from './state.js';
import { draw } from './render.js';
import { HOTSPOTS, hit, clickHotspot, updateWalk } from './hotspots.js';
import { slotAt, clickItem } from './inventory.js';
import { applyShot } from './shots.js';
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = VIEW.w; canvas.height = VIEW.h;
const params = new URLSearchParams(location.search);
applyShot(params.get('shot') || 'start');
function pos(e) {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) * (VIEW.w / r.width), y: (e.clientY - r.top) * (VIEW.h / r.height) };
}
canvas.addEventListener('mousemove', (e) => {
  const p = pos(e);
  S.hover = HOTSPOTS.find((h) => p.x >= h.x && p.x <= h.x + h.w && p.y >= h.y && p.y <= h.y + h.h)?.id ?? null;
  canvas.style.cursor = (S.hover || slotAt(p.x, p.y)) ? 'pointer' : 'default';
});
canvas.addEventListener('click', (e) => {
  const p = pos(e);
  const item = slotAt(p.x, p.y);
  if (item) { clickItem(item); return; }
  const h = hit(p.x, p.y);
  if (h) { clickHotspot(h.id); return; }
  if (p.y > 500) S.marnieTarget = Math.max(60, Math.min(1220, p.x));
});
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now; S.t += dt;
  updateWalk(dt);
  draw(ctx);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
window.__game = { S, HOTSPOTS, slotAt };
window.__shotReady = true;
