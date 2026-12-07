// Marnie's Lantern — the POCKET strip: item slots, icons drawn in code, click to select.
import { S } from './state.js';
import { say, LINES } from './dialogue.js';
export const SLOT = { x: 26, y: 720, w: 86, h: 68, gap: 10 };
export const ITEMS = {
  matches: { name: 'Matches', draw: drawMatches },
  logbook: { name: 'Logbook', draw: drawLogbook },
  key: { name: 'Brass key', draw: drawKey },
  oil: { name: 'Oil can', draw: drawOil },
};
export function slotRect(i) {
  return { x: SLOT.x + i * (SLOT.w + SLOT.gap), y: SLOT.y, w: SLOT.w, h: SLOT.h };
}
export function slotAt(px, py) {
  for (let i = 0; i < S.items.length; i++) {
    const r = slotRect(i);
    if (px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h) return S.items[i];
  }
  return null;
}
export function clickItem(id) {
  if (id === 'logbook') { say(LINES.logbook); return; }
  S.selected = S.selected === id ? null : id;
}
export function drawPocket(ctx) {
  ctx.fillStyle = '#241a12'; ctx.fillRect(0, 700, 1280, 100);
  ctx.fillStyle = '#3a2b1d'; ctx.fillRect(0, 700, 1280, 2);
  ctx.fillStyle = '#d8b25c'; ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.fillText('POCKET', SLOT.x, 716);
  S.items.forEach((id, i) => drawSlot(ctx, i, id));
}
function drawSlot(ctx, i, id) {
  const r = slotRect(i);
  ctx.fillStyle = S.selected === id ? '#3d2f1a' : '#2a1f14';
  ctx.fillRect(r.x, r.y, r.w, r.h);
  ctx.strokeStyle = S.selected === id ? '#e8c96a' : '#6b5a44'; ctx.lineWidth = S.selected === id ? 3 : 2;
  ctx.strokeRect(r.x + 1, r.y + 1, r.w - 2, r.h - 2);
  const cx = r.x + r.w / 2;
  ITEMS[id].draw(ctx, cx, r.y + 28);
  ctx.fillStyle = '#e8dcc0'; ctx.font = '11px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(ITEMS[id].name, cx, r.y + 58);
}
function drawMatches(ctx, cx, cy) {
  for (let i = -1; i <= 1; i++) {
    ctx.fillStyle = '#d8b25c'; ctx.fillRect(cx + i * 10 - 2, cy - 8, 4, 18);
    ctx.fillStyle = '#c0392b'; ctx.beginPath(); ctx.arc(cx + i * 10, cy - 10, 4, 0, Math.PI * 2); ctx.fill();
  }
}
function drawLogbook(ctx, cx, cy) {
  ctx.fillStyle = '#3a6ea5'; ctx.fillRect(cx - 13, cy - 14, 26, 28);
  ctx.fillStyle = '#f2f2ee'; ctx.fillRect(cx - 9, cy - 10, 18, 20);
  ctx.fillStyle = '#3a6ea5'; ctx.fillRect(cx - 9, cy - 2, 18, 2); ctx.fillRect(cx - 9, cy + 4, 18, 2);
}
function drawKey(ctx, cx, cy) {
  ctx.strokeStyle = '#d8b25c'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(cx - 8, cy, 7, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx - 1, cy); ctx.lineTo(cx + 14, cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx + 8, cy); ctx.lineTo(cx + 8, cy + 6); ctx.moveTo(cx + 13, cy); ctx.lineTo(cx + 13, cy + 6); ctx.stroke();
}
function drawOil(ctx, cx, cy) {
  ctx.fillStyle = '#c9a227'; ctx.fillRect(cx - 12, cy - 6, 24, 18);
  ctx.fillRect(cx + 12, cy - 12, 8, 8);
  ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(cx + 12, cy - 8); ctx.lineTo(cx + 20, cy - 14); ctx.stroke();
  ctx.beginPath(); ctx.arc(cx - 14, cy + 3, 6, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
}
