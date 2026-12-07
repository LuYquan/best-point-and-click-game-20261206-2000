// Marnie's Lantern — synthesised WebAudio blips and a warm chord. No files, no network.
let ac = null;
function audioCtx() {
  try {
    if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === 'suspended') void ac.resume();
    return ac;
  } catch { return null; }
}
function tone(c, freq, delay, dur, type, vol) {
  try {
    const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(vol, c.currentTime + delay);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + delay + dur);
    o.connect(g); g.connect(c.destination);
    o.start(c.currentTime + delay); o.stop(c.currentTime + delay + dur);
  } catch { /* sound is decoration; never break the game */ }
}
export function blip() {
  const c = audioCtx(); if (!c) return;
  tone(c, 660, 0, 0.07, 'sine', 0.08);
}
export function pickup() {
  const c = audioCtx(); if (!c) return;
  tone(c, 520, 0, 0.08, 'sine', 0.09); tone(c, 780, 0.08, 0.1, 'sine', 0.09);
}
export function unlock() {
  const c = audioCtx(); if (!c) return;
  tone(c, 330, 0, 0.09, 'triangle', 0.1); tone(c, 520, 0.09, 0.12, 'triangle', 0.1);
}
export function chord() {
  const c = audioCtx(); if (!c) return;
  [523, 659, 784].forEach((f, i) => tone(c, f, i * 0.05, 0.9, 'sine', 0.07));
  tone(c, 1046, 0.15, 1.1, 'sine', 0.05);
}
