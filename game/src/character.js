// Marnie's Lantern — Marnie and Barnaby: drawn in code, Marnie walks to where you click.
import { S } from './state.js';
export function drawMarnie(ctx, x, t, walking) {
  const bob = walking ? Math.abs(Math.sin(t * 9)) * -3 : 0;
  const feet = 618 + bob;
  ctx.fillStyle = '#20242e';
  ctx.fillRect(x - 9, feet - 18, 7, 18);
  ctx.fillRect(x + 2, feet - 18, 7, 18);
  ctx.fillStyle = '#1f2d50';
  ctx.beginPath();
  ctx.moveTo(x - 13, feet - 62);
  ctx.lineTo(x + 13, feet - 62);
  ctx.lineTo(x + 20, feet - 14);
  ctx.lineTo(x - 20, feet - 14);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c8a227';
  ctx.fillRect(x - 14, feet - 40, 28, 4);
  ctx.fillStyle = '#b03030';
  ctx.fillRect(x - 13, feet - 66, 26, 8);
  ctx.fillRect(x + 8, feet - 58, 6, 16);
  ctx.fillStyle = '#e8c39a';
  ctx.beginPath(); ctx.arc(x, feet - 78, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3a2a1a';
  ctx.beginPath(); ctx.arc(x, feet - 80, 13, Math.PI, 0); ctx.fill();
  ctx.fillRect(x - 13, feet - 80, 5, 14);
  ctx.fillRect(x + 8, feet - 80, 5, 12);
}
export function drawBarnaby(ctx) {
  const x = 1095, feet = 618;
  ctx.fillStyle = '#b98a2e';
  ctx.beginPath();
  ctx.moveTo(x - 19, feet - 78);
  ctx.lineTo(x + 19, feet - 78);
  ctx.lineTo(x + 26, feet - 8);
  ctx.lineTo(x - 26, feet - 8);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8c39a';
  ctx.beginPath(); ctx.arc(x, feet - 80, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f2f2ee';
  ctx.beginPath(); ctx.ellipse(x, feet - 70, 12, 13, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#5a4632';
  ctx.beginPath(); ctx.ellipse(x, feet - 89, 14, 5, 0, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#6b4a26'; ctx.fillRect(x + 28, feet - 40, 14, 20);
}
