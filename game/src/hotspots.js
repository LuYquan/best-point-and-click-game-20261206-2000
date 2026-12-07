// Marnie's Lantern — four hotspots: hover outline + label, click walks Marnie there, then acts.
import { S, addItem, removeItem } from './state.js';
import { say, barnabyLine, LINES } from './dialogue.js';
import { blip, pickup, unlock, chord } from './audio.js';
export const HOTSPOTS = [
  { id: 'drawer', x: 118, y: 490, w: 178, h: 130, walkX: 205 },
  { id: 'lamp', x: 540, y: 400, w: 160, h: 120, walkX: 620 },
  { id: 'cabinet', x: 850, y: 325, w: 185, h: 295, walkX: 940 },
  { id: 'barnaby', x: 1062, y: 500, w: 96, h: 120, walkX: 1078 },
  { id: 'window', x: 884, y: 76, w: 212, h: 212, walkX: 990 },
  { id: 'picture', x: 380, y: 96, w: 140, h: 92, walkX: 450 },
  { id: 'bookshelf', x: 40, y: 240, w: 300, h: 240, walkX: 205 },
  { id: 'clock', x: 560, y: 120, w: 90, h: 90, walkX: 605 },
  { id: 'firewood', x: 720, y: 540, w: 110, h: 72, walkX: 775 },
  { id: 'cat', x: 730, y: 614, w: 70, h: 36, walkX: 765 },
];
export function hit(px, py) {
  return HOTSPOTS.find((h) => px >= h.x && px <= h.x + h.w && py >= h.y && py <= h.y + h.h) ?? null;
}
export function labelFor(id) {
  if (id === 'drawer') return S.drawerOpen ? 'Desk drawer — empty' : 'Desk drawer — stiff, but it opens';
  if (id === 'lamp') return S.lampLit ? 'Brass lamp — burning bright' : (S.lampFilled ? 'Brass lamp — full of oil' : 'Brass lamp — the dark one');
  if (id === 'cabinet') return S.cabinetOpen ? 'Oil cabinet — open' : 'Oil cabinet — padlocked';
  if (id === 'barnaby') return 'Barnaby — the old sailor';
  if (id === 'window') return 'Look — the ship in the storm';
  if (id === 'picture') return 'Look — the old lighthouse';
  if (id === 'bookshelf') return 'Look — the keeper’s books';
  if (id === 'clock') return 'Look — the tide clock';
  if (id === 'firewood') return 'Look — the firewood';
  if (id === 'cat') return 'Look — the sleeping cat';
  return '';
}
export function clickHotspot(id) {
  const h = HOTSPOTS.find((x) => x.id === id);
  if (!h) return;
  S.marnieTarget = h.walkX; S.pending = id;
  if (Math.abs(S.marnieX - h.walkX) < 4) { S.pending = null; act(id); }
}
export function updateWalk(dt) {
  if (S.marnieTarget === null) { S.walking = false; return; }
  const dx = S.marnieTarget - S.marnieX;
  if (Math.abs(dx) < 3) {
    S.marnieX = S.marnieTarget; S.marnieTarget = null; S.walking = false;
    if (S.pending) { const id = S.pending; S.pending = null; act(id); }
    return;
  }
  S.walking = true;
  const step = 260 * dt * Math.sign(dx);
  S.marnieX += Math.abs(step) >= Math.abs(dx) ? dx : step;
}
function act(id) {
  if (id === 'drawer') actDrawer();
  else if (id === 'cabinet') actCabinet();
  else if (id === 'lamp') actLamp();
  else if (id === 'barnaby') { say(barnabyLine()); blip(); }
  else if (id === 'window') { say(LINES.windowLook); blip(); }
  else if (id === 'picture') { say(LINES.pictureLook); blip(); }
  else if (id === 'bookshelf') { say(LINES.booksLook); blip(); }
  else if (id === 'clock') { say(LINES.clockLook); blip(); }
  else if (id === 'firewood') { say(LINES.woodLook); blip(); }
  else if (id === 'cat') { say(LINES.catLook); blip(); }
}
function actDrawer() {
  if (!S.drawerOpen) {
    S.drawerOpen = true; S.hasKey = true; addItem('key'); say(LINES.afterKey); pickup();
  } else { say(LINES.drawerEmpty); blip(); }
}
function actCabinet() {
  if (!S.cabinetOpen) {
    if (!S.hasKey) { say(LINES.cabinetLocked); blip(); return; }
    if (S.selected !== 'key') { say(LINES.cabinetNeedKey); blip(); return; }
    S.cabinetOpen = true; S.hasOil = true; addItem('oil');
    S.selected = null; say(LINES.afterOil); unlock(); return;
  }
  say(LINES.cabinetEmpty); blip();
}
function actLamp() {
  if (S.lampLit) { say(LINES.lampLitAgain); blip(); return; }
  if (!S.lampFilled) {
    if (S.selected === 'oil') { S.lampFilled = true; say(LINES.lampNeedMatch); pickup(); return; }
    say(LINES.lampDry); blip(); return;
  }
  if (S.selected === 'matches') { S.lampLit = true; removeItem('oil'); say(LINES.lit); chord(); return; }
  say(LINES.lampNeedMatch); blip();
}
