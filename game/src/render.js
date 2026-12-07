// Marnie's Lantern — frame draw order: scene, characters, glow, bars, pocket, hover, banner.
import { S, objective } from './state.js';
import { drawScene } from './scene.js';
import { drawMarnie, drawBarnaby } from './character.js';
import { drawPocket } from './inventory.js';
import { HOTSPOTS, labelFor } from './hotspots.js';
export function draw(ctx) {
  drawScene(ctx);
  drawBarnaby(ctx);
  drawMarnie(ctx, S.marnieX, S.t, S.walking);
  if (S.lampLit) drawGlow(ctx);
  drawTopBar(ctx);
  drawDialogue(ctx);
  drawPocket(ctx);
  if (S.hover) drawHover(ctx, S.hover);
  if (S.lampLit) drawBanner(ctx);
}
function drawTopBar(ctx) {
  ctx.fillStyle = '#1c130c'; ctx.fillRect(0, 0, 1280, 46);
  ctx.fillStyle = '#d8b25c'; ctx.font = 'bold 24px Georgia, serif';
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.fillText("Marnie's Lantern", 22, 32);
  ctx.fillStyle = '#cbb894'; ctx.font = 'italic 16px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(objective(), 640, 30);
}
function drawDialogue(ctx) {
  ctx.fillStyle = '#1c130c'; ctx.fillRect(0, 652, 1280, 48);
  ctx.fillStyle = '#efe3c2'; ctx.font = 'italic 19px Georgia, serif';
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.fillText(S.line, 26, 683);
}
function drawGlow(ctx) {
  const g = ctx.createRadialGradient(612, 450, 20, 612, 450, 430);
  g.addColorStop(0, 'rgba(255,190,90,0.5)'); g.addColorStop(1, 'rgba(255,190,90,0)');
  ctx.fillStyle = g; ctx.fillRect(46, 46, 1234, 606);
}
function drawHover(ctx, id) {
  const h = HOTSPOTS.find((x) => x.id === id);
  if (!h) return;
  ctx.save(); ctx.setLineDash([7, 5]);
  ctx.strokeStyle = '#e8c96a'; ctx.lineWidth = 2;
  ctx.strokeRect(h.x - 3, h.y - 3, h.w + 6, h.h + 6);
  ctx.restore();
  const text = labelFor(id);
  ctx.font = '15px Georgia, serif';
  const w = ctx.measureText(text).width + 20;
  let lx = Math.min(h.x + h.w + 10, 1280 - w - 8);
  const ly = h.y + 24;
  ctx.fillStyle = 'rgba(20,12,6,0.92)'; ctx.fillRect(lx, ly, w, 26);
  ctx.strokeStyle = '#d8b25c'; ctx.lineWidth = 1; ctx.strokeRect(lx, ly, w, 26);
  ctx.fillStyle = '#f5e6b8'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.fillText(text, lx + 10, ly + 18);
}
function drawBanner(ctx) {
  ctx.fillStyle = 'rgba(20,12,6,0.85)'; ctx.fillRect(310, 120, 660, 90);
  ctx.strokeStyle = '#d8b25c'; ctx.lineWidth = 2; ctx.strokeRect(310, 120, 660, 90);
  ctx.fillStyle = '#e8c96a'; ctx.font = 'bold 34px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('THE SHIP IS SAFE', 640, 162);
  ctx.fillStyle = '#e8d9b0'; ctx.font = 'italic 18px Georgia, serif';
  ctx.fillText('The lamp burns again over the storm.', 640, 190);
}
