// audio.js — procedural WebAudio sounds only; no audio files, no network.
let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function tone(freq, start, dur, type = 'sine', gain = 0.12, slideTo = null) {
  const t = ctx.currentTime + start;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  amp.gain.setValueAtTime(gain, t);
  amp.gain.exponentialRampToValueAtTime(0.001, t + dur);
  osc.connect(amp).connect(ctx.destination);
  osc.start(t); osc.stop(t + dur + 0.02);
}

function noise(start, dur, gain = 0.08, freq = 900) {
  const t = ctx.currentTime + start;
  const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource(); src.buffer = buffer;
  const filter = ctx.createBiquadFilter(); filter.type = 'bandpass'; filter.frequency.value = freq;
  const amp = ctx.createGain(); amp.gain.value = gain;
  src.connect(filter).connect(amp).connect(ctx.destination);
  src.start(t);
}

export function playSound(name) {
  if (muted || typeof window === 'undefined') return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
  } catch { return; }
  if (name === 'click') tone(660, 0, 0.07, 'triangle', 0.07);
  else if (name === 'thud') tone(120, 0, 0.18, 'sine', 0.16, 70);
  else if (name === 'thump') { noise(0, 0.14, 0.16, 320); tone(150, 0, 0.14, 'sine', 0.14, 80); }
  else if (name === 'clunk') { tone(220, 0, 0.2, 'square', 0.06, 110); noise(0, 0.1, 0.1, 700); tone(880, 0.09, 0.16, 'triangle', 0.08); }
  else if (name === 'rustle') noise(0, 0.25, 0.07, 2400);
  else if (name === 'whoosh') { noise(0, 0.5, 0.12, 600); tone(392, 0.1, 0.4, 'sine', 0.08, 784); }
  else if (name === 'chime') [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.32, 'triangle', 0.1));
}
