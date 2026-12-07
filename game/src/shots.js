// Marnie's Lantern — screenshot presets: start / mid / end states, chosen by ?shot= in the URL.
import { S } from './state.js';
import { LINES } from './dialogue.js';
export function applyShot(name) {
  if (name === 'mid') {
    S.drawerOpen = true; S.hasKey = true; S.cabinetOpen = true; S.hasOil = true;
    S.items = ['matches', 'logbook', 'key', 'oil'];
    S.marnieX = 720; S.hover = 'cabinet'; S.line = LINES.afterOil;
  } else if (name === 'end') {
    S.drawerOpen = true; S.hasKey = true; S.cabinetOpen = true; S.hasOil = true;
    S.lampFilled = true; S.lampLit = true;
    S.items = ['matches', 'logbook', 'key'];
    S.marnieX = 460; S.hover = 'clock'; S.line = LINES.lit;
  } else {
    S.marnieX = 460; S.hover = 'lamp';
  }
}
