// Marnie's Lantern — the cottage room, painted in code: wall, floor, window, picture, furniture.
import { S } from './state.js';
export function drawScene(ctx) {
  drawWall(ctx);
  drawFloor(ctx);
  drawRug(ctx);
  drawWindow(ctx);
  drawPicture(ctx);
  drawBookshelf(ctx);
  drawClock(ctx);
  drawRope(ctx);
  drawDesk(ctx);
  drawStool(ctx);
  drawCabinet(ctx);
  drawLampTable(ctx);
  drawFirewood(ctx);
  drawCat(ctx);
}
function drawWall(ctx) {
  const g = ctx.createLinearGradient(0, 46, 0, 618);
  g.addColorStop(0, '#6b5240'); g.addColorStop(1, '#4f3a2a');
  ctx.fillStyle = g; ctx.fillRect(0, 46, 1280, 572);
  ctx.fillStyle = 'rgba(0,0,0,0.08)';
  for (let x = 80; x < 1280; x += 160) ctx.fillRect(x, 46, 2, 572);
  ctx.fillStyle = '#3a2a1c'; ctx.fillRect(0, 612, 1280, 6);
}
function drawFloor(ctx) {
  ctx.fillStyle = '#7a5c38'; ctx.fillRect(0, 618, 1280, 34);
  ctx.fillStyle = '#6b4e2e'; ctx.fillRect(0, 634, 1280, 2);
  for (let x = 0; x < 1280; x += 90) { ctx.fillStyle = '#6b4e2e'; ctx.fillRect(x, 618, 2, 34); }
}
function drawRug(ctx) {
  ctx.fillStyle = '#8e3b32'; ctx.fillRect(470, 624, 340, 24);
  ctx.fillStyle = '#6e2a24'; ctx.fillRect(470, 624, 340, 3); ctx.fillRect(470, 645, 340, 3);
  ctx.fillStyle = '#a34a3e'; ctx.fillRect(490, 632, 300, 8);
}
function drawWindow(ctx) {
  ctx.save();
  ctx.beginPath(); ctx.arc(990, 182, 106, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = '#16283d'; ctx.fillRect(884, 76, 212, 212);
  ctx.fillStyle = '#dfe9f5';
  [130, 160, 195, 230, 262].forEach((y, k) => ctx.fillRect(905 + (k % 2) * 40, y, 120 - k * 12, 3));
  ctx.fillStyle = '#0e1a28'; ctx.fillRect(928, 206, 48, 10);
  ctx.fillStyle = '#f2f5f8';
  ctx.beginPath(); ctx.moveTo(936, 206); ctx.lineTo(952, 174); ctx.lineTo(968, 206); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(200,220,255,0.5)'; ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < 16; i++) { const x = 900 + (i * 53) % 170, y = 90 + (i * 41) % 160; ctx.moveTo(x, y); ctx.lineTo(x - 6, y + 14); }
  ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = '#a5823f'; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.arc(990, 182, 106, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#a5823f';
  ctx.fillRect(986, 78, 8, 208); ctx.fillRect(886, 178, 208, 8);
}
function drawPicture(ctx) {
  ctx.fillStyle = '#a5823f'; ctx.fillRect(380, 96, 140, 92);
  ctx.fillStyle = '#22384f'; ctx.fillRect(388, 104, 124, 76);
  ctx.fillStyle = '#f2f2ee'; ctx.fillRect(440, 118, 16, 52);
  ctx.fillStyle = '#b03030'; ctx.fillRect(436, 112, 24, 10);
  ctx.fillStyle = '#f5d76e'; ctx.beginPath(); ctx.arc(448, 110, 4, 0, Math.PI * 2); ctx.fill();
}
function drawDesk(ctx) {
  ctx.fillStyle = '#6d4c2f'; ctx.fillRect(120, 498, 170, 12);
  ctx.fillRect(128, 510, 10, 108); ctx.fillRect(272, 510, 10, 108);
  ctx.fillStyle = '#f2ead8'; ctx.fillRect(145, 486, 70, 12); ctx.fillRect(220, 488, 50, 10);
  if (!S.drawerOpen) {
    ctx.fillStyle = '#5d4128'; ctx.fillRect(132, 512, 146, 44);
    ctx.fillStyle = '#d8b25c'; ctx.beginPath(); ctx.arc(205, 534, 5, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = '#1e130a'; ctx.fillRect(132, 512, 146, 44);
    ctx.fillStyle = '#5d4128'; ctx.fillRect(132, 530, 146, 40);
    ctx.fillStyle = '#d8b25c'; ctx.beginPath(); ctx.arc(205, 550, 5, 0, Math.PI * 2); ctx.fill();
  }
}
function drawCabinet(ctx) {
  ctx.fillStyle = '#4a2f1c'; ctx.fillRect(855, 330, 175, 288);
  if (!S.cabinetOpen) {
    ctx.fillStyle = '#5d3d24'; ctx.fillRect(859, 334, 82, 280); ctx.fillRect(943, 334, 82, 280);
    ctx.fillStyle = '#d8b25c';
    ctx.fillRect(927, 452, 28, 26);
    ctx.strokeStyle = '#d8b25c'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(941, 452, 10, Math.PI, 0); ctx.stroke();
  } else {
    ctx.fillStyle = '#1e130a'; ctx.fillRect(861, 336, 164, 276);
    ctx.fillStyle = '#5d3d24'; ctx.fillRect(855, 336, 14, 280); ctx.fillRect(1016, 336, 14, 280);
    ctx.fillStyle = '#6b4e2e'; ctx.fillRect(861, 470, 164, 6);
    ctx.fillStyle = '#d8b25c'; ctx.fillRect(935, 440, 6, 26); ctx.fillRect(949, 440, 6, 26);
  }
}
function drawLampTable(ctx) {
  ctx.fillStyle = '#6d4c2f'; ctx.fillRect(540, 508, 160, 12);
  ctx.fillRect(548, 520, 10, 98); ctx.fillRect(684, 520, 10, 98);
  ctx.fillStyle = '#8a6a3a'; ctx.fillRect(588, 496, 56, 12);
  ctx.fillStyle = '#c9a227'; ctx.fillRect(596, 456, 32, 40);
  ctx.fillStyle = '#8a8a8a';
  ctx.beginPath(); ctx.moveTo(576, 418); ctx.lineTo(648, 418); ctx.lineTo(634, 456); ctx.lineTo(586, 456); ctx.closePath(); ctx.fill();
  if (S.lampLit) {
    ctx.fillStyle = '#ffcf4d';
    ctx.beginPath(); ctx.moveTo(612, 392); ctx.quadraticCurveTo(622, 404, 612, 416); ctx.quadraticCurveTo(602, 404, 612, 392); ctx.fill();
  }
}
function drawBookshelf(ctx) {
  ctx.fillStyle = '#4a2f1c'; ctx.fillRect(40, 240, 300, 240);
  ctx.fillStyle = '#2a1a0e'; ctx.fillRect(48, 248, 284, 180);
  const topBooks = ['#8e3b32', '#3a6ea5', '#6b8e4e', '#c9a227', '#7a4a8e', '#a34a3e', '#4a6b8e', '#8e6b3b'];
  let bx = 54;
  topBooks.forEach((c, i) => {
    const w = 26 + (i % 3) * 4, h = 58 + (i % 2) * 10;
    ctx.fillStyle = c; ctx.fillRect(bx, 330 - h, w, h);
    ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.fillRect(bx, 330 - h, w, 3);
    bx += w + 4;
  });
  ctx.fillStyle = '#4a2f1c'; ctx.fillRect(48, 330, 284, 8);
  const botBooks = ['#5d3d24', '#b03030', '#3a6ea5', '#c9a227', '#6b8e4e', '#8e3b32'];
  bx = 54;
  botBooks.forEach((c, i) => {
    const w = 24 + (i % 2) * 6, h = 52 + (i % 3) * 8;
    ctx.fillStyle = c; ctx.fillRect(bx, 420 - h, w, h);
    bx += w + 5;
  });
  ctx.fillStyle = 'rgba(200,230,255,0.35)'; ctx.fillRect(250, 388, 72, 32);
  ctx.fillStyle = '#f2f2ee'; ctx.fillRect(262, 400, 8, 14);
  ctx.fillStyle = '#5d3d24'; ctx.fillRect(256, 412, 56, 6);
  ctx.fillStyle = '#4a2f1c'; ctx.fillRect(48, 420, 284, 8);
  ctx.fillStyle = '#5d3d24'; ctx.fillRect(48, 428, 284, 44);
  ctx.fillStyle = '#d8b25c'; ctx.beginPath(); ctx.arc(190, 450, 5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c9a227'; ctx.fillRect(120, 226, 90, 10);
  ctx.fillStyle = '#8a6a3a'; ctx.fillRect(196, 224, 16, 14);
}
function drawClock(ctx) {
  const cx = 605, cy = 165, r = 42;
  ctx.fillStyle = '#a5823f'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f2ead8'; ctx.beginPath(); ctx.arc(cx, cy, r - 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#1c130c';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath(); ctx.arc(cx + Math.sin(a) * (r - 12), cy - Math.cos(a) * (r - 12), i % 3 === 0 ? 2.5 : 1.5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = '#1c130c'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 2, cy - 20); ctx.stroke();
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - 26, cy - 14); ctx.stroke();
  ctx.fillStyle = '#b03030'; ctx.beginPath(); ctx.arc(cx, cy, 3, 0, Math.PI * 2); ctx.fill();
}
function drawRope(ctx) {
  ctx.fillStyle = '#8a6a3a'; ctx.fillRect(1082, 336, 6, 14);
  ctx.strokeStyle = '#c9b078'; ctx.lineWidth = 5;
  [46, 36, 26].forEach((r) => { ctx.beginPath(); ctx.arc(1085, 386, r, 0, Math.PI * 2); ctx.stroke(); });
  ctx.strokeStyle = '#a5823f'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(1085, 330); ctx.lineTo(1085, 386); ctx.stroke();
}
function drawStool(ctx) {
  ctx.fillStyle = '#5d4128'; ctx.fillRect(312, 556, 62, 10);
  ctx.fillRect(318, 566, 8, 52); ctx.fillRect(360, 566, 8, 52);
  ctx.fillStyle = '#3a6ea5'; ctx.fillRect(326, 540, 34, 16);
  ctx.fillStyle = '#f2f2ee'; ctx.fillRect(330, 543, 26, 10);
}
function drawFirewood(ctx) {
  ctx.fillStyle = '#8a6a3a';
  ctx.fillRect(736, 540, 78, 12); ctx.fillRect(742, 528, 66, 12);
  ctx.fillStyle = '#d8c49a';
  ctx.beginPath(); ctx.arc(736, 546, 6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(742, 534, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#6d4c2f';
  ctx.beginPath(); ctx.moveTo(722, 560); ctx.lineTo(828, 560); ctx.lineTo(820, 618); ctx.lineTo(730, 618); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#4a2f1c'; ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(724 + i * 2, 572 + i * 12); ctx.lineTo(826 - i * 2, 572 + i * 12); ctx.stroke(); }
}
function drawCat(ctx) {
  ctx.fillStyle = '#c97e2e';
  ctx.beginPath(); ctx.ellipse(772, 636, 26, 10, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(748, 630, 9, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(742, 624); ctx.lineTo(745, 616); ctx.lineTo(749, 623); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(750, 623); ctx.lineTo(754, 615); ctx.lineTo(757, 623); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#c97e2e'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(792, 640, 10, Math.PI * 0.9, Math.PI * 1.9); ctx.stroke();
  ctx.strokeStyle = '#7a4a1a'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(760, 628); ctx.lineTo(768, 628); ctx.moveTo(760, 634); ctx.lineTo(770, 634); ctx.stroke();
}
