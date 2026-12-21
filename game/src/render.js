// render.js — draws state into the page: tracker, timer, rooms, hotspots, panels, overlays.
import { formatTime, gradeFor, objective, sealsLit, STAMP_ORDER } from './state.js';
import { ROOM_ART, ROOM_NAMES } from './rooms.js';
import { inventoryBar } from './inventory.js';
import { isMuted } from './audio.js';

const SHAPES = { sun: ['☀', 'sun'], wave: ['≋', 'wave'], leaf: ['❧', 'leaf'], star: ['★', 'star'] };

// Hotspot rectangles in % of the 1280x560 stage; every one is a real <button>.
const HOTSPOTS = {
  sorting: [
    ['clock', 'Wall clock', 7.8, 12, 10.6, 26],
    ['timetable', 'Ferry timetable', 3.6, 44, 21, 22],
    ['drawer', 'Desk drawer', 7, 75, 18, 14],
    ['rug', 'Rug', 11, 86, 30, 13],
    ['door', 'Great brass door', 36.5, 14, 17, 78],
    ['doorDial', 'Door code dial', 54.4, 50, 9.2, 30],
    ['stampPress', 'Stamp press', 73, 45, 15.8, 30],
    ['ferryWindow', 'Round window — dawn ferry', 80.5, 11, 15.5, 37],
  ],
  greenhouse: [
    ['seedCabinet', 'Seed cabinet', 4, 29, 21.5, 62],
    ['shutter', 'Shutter + crank socket', 29, 5, 36, 30],
    ['shutter', 'Crank socket', 59.5, 46, 8, 16],
    ['plant', 'Dawn Bloom plant', 33, 52, 23, 44],
    ['oilShelf', 'Archive shelf — lamp oil', 69.5, 6, 27, 24],
  ],
  nook: [
    ['painting', 'Ferry route map', 5.5, 12, 26, 45],
    ['archiveBox', 'Archive box', 11.5, 56, 17.5, 19],
    ['lanternStand', 'Torn lantern', 42.5, 28, 12, 47],
    ['ferryWindow', 'Dock window — ferry waiting', 77.5, 11, 17.5, 41],
  ],
};

// Mini drawn glyphs matching the door medallions (key / keypad / paper lantern).
const CHIP_ICONS = {
  key: '<svg class="chip-icon" viewBox="-34 -34 68 68" aria-hidden="true"><g transform="rotate(-32)" fill="none" stroke="#173f3a" stroke-width="8" stroke-linecap="round"><circle cx="-14" cy="0" r="13"/><path d="M-2 0 L28 0 M17 0 L17 14 M28 0 L28 18"/></g></svg>',
  code: '<svg class="chip-icon" viewBox="-34 -34 68 68" aria-hidden="true"><rect x="-20" y="-27" width="40" height="54" rx="8" fill="none" stroke="#173f3a" stroke-width="7"/><rect x="-12" y="-19" width="24" height="9" rx="3" fill="#173f3a"/><circle cx="-11" cy="0" r="4" fill="#173f3a"/><circle cx="0" cy="0" r="4" fill="#173f3a"/><circle cx="11" cy="0" r="4" fill="#173f3a"/><circle cx="-11" cy="13" r="4" fill="#173f3a"/><circle cx="0" cy="13" r="4" fill="#173f3a"/><circle cx="11" cy="13" r="4" fill="#173f3a"/></svg>',
  lantern: '<svg class="chip-icon" viewBox="-34 -38 68 76" aria-hidden="true"><ellipse cx="0" cy="2" rx="22" ry="26" fill="#ffb84d" stroke="#f26d4f" stroke-width="6"/><path d="M-22 -6 Q0 4 22 -6 M-22 10 Q0 20 22 10" fill="none" stroke="#f26d4f" stroke-width="5"/><rect x="-10" y="-32" width="20" height="8" rx="3" fill="#173f3a"/><rect x="-10" y="26" width="20" height="8" rx="3" fill="#173f3a"/></svg>',
};

function sealChip(label, lit, kind) {
  return `<span class="seal-chip${lit ? ' lit' : ''}">${CHIP_ICONS[kind]} ${label} ${lit ? '●' : '○'}</span>`;
}

function muteIcon(muted) {
  const waves = muted
    ? '<path d="M34 20 L48 34 M48 20 L34 34" stroke="#d64f2e" stroke-width="6" stroke-linecap="round"/>'
    : '<path d="M34 18 Q42 27 34 36 M40 12 Q52 27 40 42" fill="none" stroke="#173f3a" stroke-width="5" stroke-linecap="round"/>';
  return `<svg class="mute-icon" viewBox="0 0 56 54" aria-hidden="true"><path d="M6 20 L18 20 L30 8 L30 46 L18 34 L6 34 Z" fill="#173f3a"/>${waves}</svg>`;
}

function topBar(s) {
  const tabs = Object.keys(ROOM_NAMES).map((room, i) =>
    `<button type="button" class="room-tab${s.room === room ? ' active' : ''}" data-room="${room}">${i + 1} · ${['Sorting', 'Greenhouse', 'Lantern Nook'][i]}</button>`).join('');
  const urgent = s.timeLeft <= 120 && s.screen === 'play';
  return `<header id="topbar">
    <nav aria-label="Rooms">${tabs}</nav>
    <div id="tracker" aria-label="Seals">${sealChip('KEY', s.seals.key, 'key')}${sealChip('CODE', s.seals.code, 'code')}${sealChip('LANTERN', s.seals.lantern, 'lantern')}</div>
    <div id="timerbox"><span class="timer-label">ferry in</span><span id="timer" class="${urgent ? 'urgent' : ''}">${formatTime(s.timeLeft)}</span></div>
    <div class="top-actions">
      <button type="button" data-action="notebook">Notebook (N)</button>
      <button type="button" data-action="hint">Hint · ${s.hintsUsed}</button>
      <button type="button" data-action="mute" aria-label="${isMuted() ? 'Unmute sound' : 'Mute sound'}" title="${isMuted() ? 'Sound off — click to unmute' : 'Sound on — click to mute'}">${muteIcon(isMuted())}</button>
      <button type="button" data-action="pause" aria-label="Pause">❚❚</button>
    </div>
  </header>
  <div id="objective"><b>${ROOM_NAMES[s.room]}</b> — ${objective(s)}</div>`;
}

function hotspots(s) {
  if (s.screen !== 'play') return '';
  return HOTSPOTS[s.room].map(([id, label, x, y, w, h]) => {
    const fresh = !s.touched[id];
    return `<button type="button" class="hotspot${fresh ? ' fresh' : ''}" data-hotspot="${id}"
      style="left:${x}%;top:${y}%;width:${w}%;height:${h}%" aria-label="${label}" data-label="${label}">${fresh ? '<span class="sparkle">✦</span>' : ''}</button>`;
  }).join('');
}

function panelShell(title, body, extra = '') {
  return `<div class="panel-backdrop"><section class="panel" role="dialog" aria-label="${title}">
    <h2>${title}</h2>${body}${extra}
    <button type="button" class="panel-close" data-action="close-panel">Close ✕</button></section></div>`;
}

function stampPanel(s) {
  const buttons = STAMP_ORDER.map((shape) => {
    const [glyph, name] = SHAPES[shape];
    const lit = s.stampSeq.includes(shape);
    return `<button type="button" class="shape-btn${lit ? ' lit' : ''}" data-stamp="${shape}" aria-label="Stamp ${name}">${glyph}<span>${name}</span></button>`;
  }).join('');
  const dots = STAMP_ORDER.map((_, i) => `<span class="seq-dot${i < s.stampSeq.length ? ' on' : ''}"></span>`).join('');
  return panelShell('Stamp Press', `
    <p class="clue-strip">The album clue is in your <b>notebook (N)</b>.</p>
    <div class="shape-row">${buttons}</div>
    <div class="seq-row">${dots}<span>${s.stampSeq.length} of 4 stamps</span></div>
    <p>Press the four shapes in album order. A wrong shape resets the press.</p>`);
}

function clockPanel(s) {
  const hh = s.clock.hour, mm = String(s.clock.minute).padStart(2, '0');
  return panelShell('Wall Clock', `
    <p class="clue-strip">Note on the clock: <b>“Set me to sailing time.”</b></p>
    <div class="clock-face">${hh}:${mm}</div>
    <div class="clock-controls">
      <span>Hour <button type="button" data-clock="hour:-1" aria-label="Hour down">−</button>
      <button type="button" data-clock="hour:1" aria-label="Hour up">+</button></span>
      <span>Minutes <button type="button" data-clock="minute:-5" aria-label="Minutes down">−5</button>
      <button type="button" data-clock="minute:5" aria-label="Minutes up">+5</button>
      <button type="button" data-clock="minute:1" aria-label="Minute up">+1</button></span>
    </div>
    <button type="button" class="big-btn" data-action="set-clock">Set the clock</button>`);
}

function dialPanel(s) {
  const entry = (s.dialEntry + '····').slice(0, 4).split('').join(' ');
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'clear', '0', 'enter']
    .map((k) => `<button type="button" class="dial-key${k.length > 1 ? ' wide' : ''}" data-dial="${k}">${k === 'clear' ? 'Clear' : k === 'enter' ? 'Enter ✓' : k}</button>`).join('');
  const clue = s.flags.bloomed
    ? 'Four digits, in album order. Your <b>notebook (N)</b> remembers the petals.'
    : 'The dial wants four digits. A bloomed plant may know them.';
  return panelShell('Door Code Dial', `
    <p class="clue-strip">${clue}</p>
    <div class="dial-display" aria-label="Entered digits">${entry}</div>
    <div class="dial-grid">${keys}</div>`);
}

function notebookPanel(s) {
  const rows = s.notebook.length
    ? s.notebook.map((n) => `<li>${n}</li>`).join('')
    : '<li>No clues yet — examine the timetable, drawer and plant.</li>';
  return panelShell('Notebook — clues found', `<ul class="notebook">${rows}</ul>`);
}

function hintPanel(s, hint) {
  return panelShell('Hint', `
    <p class="hint-tier">Tier ${hint.tier} of 3 · hints used: ${s.hintsUsed} (hints lower your grade, never block you)</p>
    <p class="hint-text">${hint.text}</p>
    ${hint.tier < 3 ? '<button type="button" class="big-btn" data-action="hint">Show a stronger hint</button>' : ''}`);
}

function howtoPanel() {
  return panelShell('How to play', `<ul class="notebook">
    <li>🎯 Open the <b>KEY</b>, <b>CODE</b> and <b>LANTERN</b> seals, then open the great brass door before the ferry leaves (12:00).</li>
    <li>🖱 Click places to examine them. Sparkles mark untouched spots; hold <b>Space</b> to reveal every hotspot.</li>
    <li>🎒 Click an inventory item, then click a place — or another item to combine them.</li>
    <li>⌨ Keys: <b>1/2/3</b> rooms · <b>N</b> notebook · <b>H</b> hint · <b>Esc</b> pause · <b>Tab + Enter</b> works everywhere.</li>
    <li>📓 Every clue is written in your notebook. No guessing, no pixel-hunting.</li></ul>`);
}

function overlays(s, hint) {
  if (s.screen === 'title') return `<div class="overlay title-overlay"><section class="card title-card">
    <h1>PAPER LANTERN<br>POST OFFICE</h1>
    <p class="goal-line">Open the 3 seals. Catch the dawn ferry.</p>
    <p>${CHIP_ICONS.key} KEY &nbsp;·&nbsp; ${CHIP_ICONS.code} CODE &nbsp;·&nbsp; ${CHIP_ICONS.lantern} LANTERN &nbsp;—&nbsp; 12 minutes, 3 rooms, 8 locks.</p>
    <button type="button" class="big-btn play" data-action="play">▶ Play</button>
    <button type="button" class="big-btn ghost" data-action="howto">How to play</button>
    ${s.best ? `<p class="best">Best escape: ${formatTime(s.best.timeLeft)} left · Grade ${s.best.grade}</p>` : ''}
  </section></div>`;
  if (s.screen === 'pause') return `<div class="overlay"><section class="card">
    <h2>⏸ Paused</h2><p>The ferry waits. Timer held at ${formatTime(s.timeLeft)}.</p>
    <button type="button" class="big-btn play" data-action="resume">Resume</button>
    <button type="button" class="big-btn ghost" data-action="restart">Restart run</button>
    <button type="button" class="big-btn ghost" data-action="quit-title">Quit to title</button>
  </section></div>`;
  if (s.screen === 'timeout') return `<div class="overlay"><section class="card">
    <h2>⛴ The ferry left…</h2><p>The golden letter missed the dawn ferry — this time.
    You had lit ${sealsLit(s)} of 3 seals.</p>
    <button type="button" class="big-btn play" data-action="restart">Try again</button>
    <button type="button" class="big-btn ghost" data-action="quit-title">Title</button>
  </section></div>`;
  if (s.screen === 'escaped') {
    const grade = gradeFor(s.timeLeft, s.hintsUsed);
    return `<div class="overlay escape-overlay"><section class="card results-card">
    <h2>🎉 ESCAPED!</h2>
    <p class="goal-line">The golden letter caught the dawn ferry.</p>
    <div class="results-grid">
      <span>Time left<b>${formatTime(s.timeLeft)}</b></span>
      <span>Hints<b>${s.hintsUsed}</b></span>
      <span>Seals<b>3 / 3 ●●●</b></span>
      <span>Grade<b class="grade">${grade}</b></span>
    </div>
    ${s.best && (s.best.timeLeft !== s.timeLeft || s.best.grade !== grade) ? `<p class="best">Best: ${formatTime(s.best.timeLeft)} left · Grade ${s.best.grade}</p>` : ''}
    <button type="button" class="big-btn play" data-action="restart">↻ Play again</button>
  </section></div>`;
  }
  if (s.panel === 'stamp') return stampPanel(s);
  if (s.panel === 'clock') return clockPanel(s);
  if (s.panel === 'dial') return dialPanel(s);
  if (s.panel === 'notebook') return notebookPanel(s);
  if (s.panel === 'hint' && hint) return hintPanel(s, hint);
  if (s.panel === 'howto') return howtoPanel();
  return '';
}

// Full page render; main.js re-renders after every action (state is small).
export function renderApp(root, s, hint = null) {
  root.innerHTML = `
    ${topBar(s)}
    <main id="stage">
      <div id="room-art">${ROOM_ART[s.room](s)}</div>
      ${hotspots(s)}
      ${overlays(s, hint)}
    </main>
    <div id="message" role="status" aria-live="polite">${s.message}</div>
    <footer id="inventory">${inventoryBar(s)}</footer>`;
}
