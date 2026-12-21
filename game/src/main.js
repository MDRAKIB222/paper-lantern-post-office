// main.js — wires state + render together: clicks, keyboard, timer, best score.
import {
  adjustClock, clickHotspot, clickItem, createState, gradeFor, pressDial, pressStamp,
  setClock, startRun, tick, useHint,
} from './state.js';
import { renderApp } from './render.js';
import { isMuted, playSound, setMuted } from './audio.js';
import { shotState } from './shots.js';

const root = document.getElementById('app');
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
let state = (shot && shotState(shot)) || createState();
let hint = null;
const shotMode = Boolean(shot && state.screen !== 'title');

try {
  const saved = JSON.parse(localStorage.getItem('paper-lantern-best') || 'null');
  if (saved && typeof saved.timeLeft === 'number') state.best = saved;
} catch { /* private mode: best score simply does not persist */ }
if (state.screen === 'escaped') recordBest();

function recordBest() {
  const grade = gradeFor(state.timeLeft, state.hintsUsed);
  if (!state.best || state.timeLeft > state.best.timeLeft) {
    state.best = { timeLeft: state.timeLeft, grade };
    try { localStorage.setItem('paper-lantern-best', JSON.stringify(state.best)); } catch { /* ignore */ }
  }
}

function draw() { renderApp(root, state, hint); }

function act(result) {
  if (result) {
    state.message = result.message;
    playSound(result.sound || 'click');
  }
  if (state.screen === 'escaped') recordBest();
  draw();
}

root.addEventListener('click', (event) => {
  const el = event.target.closest('button');
  if (!el) return;
  if (el.dataset.hotspot) { hint = null; act(clickHotspot(state, el.dataset.hotspot)); return; }
  if (el.dataset.item) { act(clickItem(state, el.dataset.item)); return; }
  if (el.dataset.room) {
    state.room = el.dataset.room; state.panel = null;
    act({ message: state.message, sound: 'click' }); return;
  }
  if (el.dataset.stamp) { act(pressStamp(state, el.dataset.stamp)); return; }
  if (el.dataset.dial) { act(pressDial(state, el.dataset.dial)); return; }
  if (el.dataset.clock) {
    const [field, delta] = el.dataset.clock.split(':');
    act(adjustClock(state, field, Number(delta))); return;
  }
  const action = el.dataset.action;
  if (action === 'play' || action === 'restart') { startRun(state); hint = null; act({ message: 'Open the 3 seals. Catch the dawn ferry.', sound: 'chime' }); }
  else if (action === 'howto') { state.panel = 'howto'; draw(); }
  else if (action === 'notebook') { state.panel = state.panel === 'notebook' ? null : 'notebook'; draw(); }
  else if (action === 'hint') { hint = useHint(state); state.panel = 'hint'; playSound('click'); draw(); }
  else if (action === 'mute') { setMuted(!isMuted()); draw(); }
  else if (action === 'pause' && state.screen === 'play') { state.screen = 'pause'; draw(); }
  else if (action === 'resume') { state.screen = 'play'; draw(); }
  else if (action === 'quit-title') { const best = state.best; state = createState(); state.best = best; hint = null; draw(); }
  else if (action === 'close-panel') { state.panel = null; if (state.screen === 'title') draw(); else draw(); }
  else if (action === 'set-clock') { act(setClock(state)); }
});

document.addEventListener('keydown', (event) => {
  if (event.key === ' ') {
    document.body.classList.add('reveal');
    if (event.target === document.body) event.preventDefault();
    return;
  }
  if (event.key === 'Escape') {
    if (state.panel) { state.panel = null; draw(); }
    else if (state.screen === 'play') { state.screen = 'pause'; draw(); }
    else if (state.screen === 'pause') { state.screen = 'play'; draw(); }
    return;
  }
  if (state.screen !== 'play') return;
  const rooms = { 1: 'sorting', 2: 'greenhouse', 3: 'nook' };
  if (rooms[event.key]) { state.room = rooms[event.key]; state.panel = null; draw(); }
  else if (event.key === 'h' || event.key === 'H') { hint = useHint(state); state.panel = 'hint'; draw(); }
  else if (event.key === 'n' || event.key === 'N') { state.panel = state.panel === 'notebook' ? null : 'notebook'; draw(); }
});
document.addEventListener('keyup', (event) => {
  if (event.key === ' ') document.body.classList.remove('reveal');
});

// Ferry countdown; paused on title/pause/panels stay live, shot mode is frozen.
setInterval(() => {
  if (shotMode) return;
  if (tick(state, 1)) { playSound('thud'); draw(); return; }
  if (state.screen === 'play') {
    const timer = document.getElementById('timer');
    if (timer) {
      const t = Math.max(0, state.timeLeft);
      timer.textContent = String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0');
      timer.classList.toggle('urgent', t <= 120);
    }
  }
}, 1000);

draw();
