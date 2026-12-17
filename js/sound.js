let audioCtx = null;

function getCtx() {
  if (!audioCtx && typeof window !== 'undefined') {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  return audioCtx;
}

export function playTone(freq, duration = 0.12, type = 'sine', volume = 0.07) {
  const ctx = getCtx();
  if (!ctx) return;
  if (ctx.state === 'suspended') ctx.resume();

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime);

  gain.gain.setValueAtTime(volume, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + duration);
}

export function playCoilSound() {
  playTone(520, 0.1, 'triangle', 0.08);
  setTimeout(() => playTone(780, 0.14, 'sine', 0.07), 60);
}

export function playSpikeSound() {
  playTone(190, 0.18, 'sawtooth', 0.06);
}
