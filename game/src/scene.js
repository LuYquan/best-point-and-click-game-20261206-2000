// Marnie's Lantern — the cottage room, painted in code: wall, floor, window, picture, furniture.
import { S } from './state.js';
export function drawScene(ctx) {
  drawWall(ctx);
  drawFloor(ctx);
  drawRug(ctx);
  drawWindow(ctx);
  drawPicture(ctx);
  drawDesk(ctx);
  drawCabinet(ctx);
  drawLampTable(ctx);
}
function drawWall(ctx) {
  const g = ctx.createLinearGradient(0, 46, 0, 618);
  g.addColorStop(0, '#6b5240'); g.addColorStop(1, '#4f3a2a');
  ctx.fillStyle = g; ctx.fillRect(0, 46, 1280, 572);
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
