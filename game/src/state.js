// Marnie's Lantern — game state: story flags, pocket, walker, dialogue line.
export const VIEW = { w: 1280, h: 800, top: 46, floor: 618, sceneBottom: 652 };
export const S = {
  drawerOpen: false,
  hasKey: false,
  cabinetOpen: false,
  hasOil: false,
  lampFilled: false,
  lampLit: false,
  items: ['matches', 'logbook'],
  selected: null,
  hover: null,
  marnieX: 460,
  marnieTarget: null,
  walking: false,
  pending: null,
  line: "Barnaby: The lamp's gone dark, Marnie — and there's a ship out there.",
  t: 0,
};
export function step() {
  if (S.lampLit) return 3;
  if (S.hasOil) return 2;
  if (S.hasKey) return 1;
  return 0;
}
export function objective() {
  return S.lampLit
    ? 'The ship is safe — the lamp burns again.'
    : 'Find a way to light the lamp before the ship reaches the rocks.';
}
export function addItem(id) {
  if (!S.items.includes(id)) S.items.push(id);
}
export function removeItem(id) {
  S.items = S.items.filter((x) => x !== id);
  if (S.selected === id) S.selected = null;
}
