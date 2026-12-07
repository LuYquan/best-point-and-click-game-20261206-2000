// Marnie's Lantern — Barnaby's lines: one per story step, plus refusals that never dead-end.
import { S, step } from './state.js';
export const LINES = {
  open: "Barnaby: The lamp's gone dark, Marnie — and there's a ship out there.",
  afterKey: "Barnaby: A brass key! That'll fit the oil cabinet's padlock, I reckon.",
  afterOil: "Barnaby: Oil! Now fill the lamp before the ship rounds the rocks.",
  lit: "Marnie: She burns! Look at her go, Barnaby — the ship will see us!",
  cabinetLocked: "Barnaby: Locked tight. The brass key must be somewhere in this room.",
  cabinetNeedKey: "Marnie: The padlock wants the brass key — select it in my pocket first.",
  lampDry: "Marnie: The lamp's dry as a bone. It needs oil before any match.",
  lampNeedOil: "Marnie: I need the oil can selected to fill her.",
  lampNeedMatch: "Marnie: She's full of oil now — strike a match to light her.",
  drawerEmpty: "Marnie: Empty now, save for dust and one bent nail.",
  cabinetEmpty: "Marnie: Nothing left in here but cobwebs and an old wick.",
  lampLitAgain: "Marnie: She burns bright. The ship will see us now.",
  logbook: "Marnie: The logbook says the last keeper lit the lamp every night, storm or no storm.",
  windowLook: "Marnie: The ship's still out there, fighting the storm — we have to light the lamp.",
  pictureLook: "Marnie: The old lighthouse, before the cottage was built. Barnaby painted it himself.",
  booksLook: "Barnaby: Every keeper's log since 1892. The sea writes its own history here.",
  clockLook: "Marnie: Ten minutes to midnight. The tide turns soon — and so must the lamp.",
  woodLook: "Marnie: Firewood for the stove. The lamp needs oil, not wood — pity.",
  catLook: "Marnie: That's Salty, the cottage cat. She sleeps through every storm.",
};
export function barnabyLine() {
  const n = step();
  if (n === 3) return LINES.lit;
  if (n === 2) return LINES.afterOil;
  if (n === 1) return LINES.afterKey;
  return LINES.open;
}
export function say(text) {
  S.line = text;
}
