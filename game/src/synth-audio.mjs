// synthAudio: every sound is synthesized — hail tick, brass click,
// steam sigh, the three soft clicks of the vault dial. No audio files.

let ctx = null;
function tone(freq, dur, type = 'sine', gain = 0.08, slide = 0) {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), ctx.currentTime + dur);
    amp.gain.setValueAtTime(gain, ctx.currentTime);
    amp.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    osc.connect(amp).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur);
  } catch { /* audio is a garnish, never a gate */ }
}

export const synthAudio = {
  click: () => tone(660, 0.07, 'triangle', 0.05),
  pickup: () => { tone(880, 0.1, 'triangle', 0.06); setTimeout(() => tone(1320, 0.12, 'triangle', 0.05), 70); },
  unlock: () => { tone(392, 0.12, 'square', 0.04); setTimeout(() => tone(587, 0.16, 'square', 0.04), 110); },
  deny: () => tone(196, 0.22, 'sawtooth', 0.04, -60),
  steam: () => tone(320, 0.5, 'sine', 0.05, 420),
  dialClick: () => tone(1046, 0.05, 'square', 0.035),
  dawn: () => [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.35, 'triangle', 0.06), i * 160)),
};
