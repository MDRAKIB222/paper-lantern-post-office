// rooms.js — procedural SVG art for the three rooms and the hero brass door.
// Bright cream / teal / coral / gold on purpose: the anti-dark-dungeon cover.
// Round 3 (Rakib free-will): depth over flatness — gradient brass and wood,
// cast shadows, lantern light pooling on the floor, panelled walls, a floor
// that recedes, and the ferry deadline made visible in the room itself: the
// tide gauge beside the door fills, the window waterline rises and the ferry
// pulls away as the timer falls. Tension lives in the scene, not only digits.

const INK = '#173f3a';
const CREAM = '#fff3d6';
const TEAL = '#0f766e';
const CORAL = '#f26d4f';
const GOLD = '#f5b921';
const BRASS = '#c98a2d';

// 0 at 12:00 left, 1 as the ferry leaves. Drives tide, waterline, ferry drift.
function urgency(s) {
  return Math.max(0, Math.min(1, 1 - (s.timeLeft ?? 720) / 720));
}

function shadow(cx, cy, rx, ry = 14, op = 0.28) {
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#5a3a1a" opacity="${op}"/>`;
}

function lightPool(x, y, rx = 120) {
  return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx * 0.22}" fill="#ffd76a" opacity="0.32"/>`;
}

function lantern(x, y, s = 1, lit = true) {
  const glow = lit ? `<circle class="flicker" cx="${x}" cy="${y}" r="${58 * s}" fill="url(#glowGrad)"/>` : '';
  return `${glow}<line x1="${x}" y1="0" x2="${x}" y2="${y - 34 * s}" stroke="${INK}" stroke-width="3"/>
  <ellipse cx="${x}" cy="${y}" rx="${30 * s}" ry="${36 * s}" fill="${lit ? '#ffb84d' : '#e8dcc0'}" stroke="${CORAL}" stroke-width="4"/>
  <path d="M ${x - 30 * s} ${y} Q ${x} ${y + 14 * s} ${x + 30 * s} ${y}" fill="none" stroke="${CORAL}" stroke-width="3"/>
  <path d="M ${x - 16 * s} ${y - 32 * s} Q ${x - 24 * s} ${y} ${x - 16 * s} ${y + 32 * s} M ${x + 16 * s} ${y - 32 * s} Q ${x + 24 * s} ${y} ${x + 16 * s} ${y + 32 * s}" fill="none" stroke="${CORAL}" stroke-width="2.5" opacity="0.65"/>
  <rect x="${x - 12 * s}" y="${y - 42 * s}" width="${24 * s}" height="9" rx="3" fill="${INK}"/>
  <rect x="${x - 12 * s}" y="${y + 34 * s}" width="${24 * s}" height="9" rx="3" fill="${INK}"/>
  <path d="M ${x} ${y + 43 * s} l ${-5 * s} ${16 * s} M ${x} ${y + 43 * s} l ${5 * s} ${16 * s}" stroke="${CORAL}" stroke-width="3" stroke-linecap="round"/>`;
}

function gull(x, y, s = 1) {
  return `<path d="M ${x - 14 * s} ${y} Q ${x - 5 * s} ${y - 8 * s} ${x} ${y} Q ${x + 5 * s} ${y - 8 * s} ${x + 14 * s} ${y}" fill="none" stroke="${INK}" stroke-width="${3 * s}" stroke-linecap="round" opacity="0.75"/>`;
}

function ferry(x, y, s = 1) {
  return `<g class="bob" transform="translate(${x} ${y}) scale(${s})">
    <circle cx="34" cy="-86" r="10" fill="#fff8e6" opacity="0.75"/>
    <circle cx="52" cy="-100" r="13" fill="#fff8e6" opacity="0.55"/>
    <circle cx="74" cy="-112" r="16" fill="#fff8e6" opacity="0.4"/>
    <path d="M-90 30 L90 30 L64 58 L-64 58 Z" fill="${TEAL}" stroke="${INK}" stroke-width="4"/>
    <path d="M-90 30 L90 30 L82 44 L-82 44 Z" fill="#0b5a53"/>
    <rect x="-58" y="-16" width="116" height="46" rx="8" fill="${CREAM}" stroke="${INK}" stroke-width="4"/>
    <rect x="-58" y="-34" width="116" height="20" rx="9" fill="${CORAL}" stroke="${INK}" stroke-width="4"/>
    ${[-38, -13, 13, 38].map((dx) => `<rect x="${dx - 8}" y="-4" width="16" height="20" rx="3" fill="${GOLD}" stroke="${INK}" stroke-width="2.5"/>`).join('')}
    <line x1="0" y1="-34" x2="0" y2="-66" stroke="${INK}" stroke-width="4"/>
    <path d="M0 -66 L26 -58 L0 -50 Z" fill="${CORAL}" stroke="${INK}" stroke-width="2.5"/>
    <circle cx="0" cy="-72" r="9" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>
    <path d="M-118 72 Q-78 58 -38 72 T42 72 T122 72" fill="none" stroke="#2a9d8f" stroke-width="6" stroke-linecap="round"/>
    <path d="M-96 86 Q-60 76 -24 86 T48 86" fill="none" stroke="#ffd76a" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
  </g>`;
}

function sunriseWindow(cx, cy, r, urg = 0) {
  // Pre-dawn sky, and the deadline inside it: as time falls the waterline
  // rises, the ferry pulls away to the right and the gulls scatter upward.
  const waterY = cy + r * (0.44 - 0.2 * urg);
  const ferryX = cx + r * (-0.02 + 0.42 * urg);
  const ferryY = waterY - r * 0.16;
  return `<defs><linearGradient id="sky${cx}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#175e63"/><stop offset="0.45" stop-color="#e07856"/>
    <stop offset="0.72" stop-color="#ffb84d"/><stop offset="1" stop-color="#ffe9b0"/>
  </linearGradient></defs>
  <circle cx="${cx}" cy="${cy}" r="${r + 7}" fill="none" stroke="#8a5a33" stroke-width="6" opacity="0.55"/>
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffe3a3" stroke="${INK}" stroke-width="7"/>
  <clipPath id="win${cx}"><circle cx="${cx}" cy="${cy}" r="${r - 5}"/></clipPath>
  <g clip-path="url(#win${cx})">
    <rect x="${cx - r}" y="${cy - r}" width="${2 * r}" height="${2 * r}" fill="url(#sky${cx})"/>
    <circle cx="${cx - r * 0.38}" cy="${cy + r * 0.34}" r="${r * 0.62}" fill="#ffd76a" opacity="0.35"/>
    <circle cx="${cx - r * 0.38}" cy="${cy + r * 0.34}" r="${r * 0.4}" fill="#ffd76a"/>
    ${gull(cx - r * 0.45, cy - r * (0.42 + 0.18 * urg), r / 95)}
    ${gull(cx + r * 0.05, cy - r * (0.58 + 0.14 * urg), r / 120)}
    ${gull(cx + r * (0.35 + 0.3 * urg), cy - r * (0.3 + 0.3 * urg), r / 105)}
    <rect x="${cx - r}" y="${waterY}" width="${2 * r}" height="${2 * r}" fill="#2e7d74"/>
    <path d="M${cx - r} ${waterY + r * 0.14} Q${cx - r * 0.4} ${waterY + r * 0.06} ${cx} ${waterY + r * 0.14} T${cx + r} ${waterY + r * 0.14}" fill="none" stroke="#ffd76a" stroke-width="4" opacity="0.85"/>
    <path d="M${cx - r} ${waterY + r * 0.34} Q${cx - r * 0.4} ${waterY + r * 0.27} ${cx} ${waterY + r * 0.34} T${cx + r} ${waterY + r * 0.34}" fill="none" stroke="#a8e0d4" stroke-width="3.5" opacity="0.7"/>
    ${ferry(ferryX, ferryY, r / 150)}
  </g>
  <line x1="${cx - r}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="${INK}" stroke-width="5"/>
  <line x1="${cx}" y1="${cy - r}" x2="${cx}" y2="${cy + r}" stroke="${INK}" stroke-width="5"/>`;
}

// Seal glyphs are drawn, not font characters: a real key, a keypad, a paper lantern.
function sealGlyph(kind, x, y, s = 1) {
  if (kind === 'key') return `<g transform="translate(${x} ${y}) scale(${s}) rotate(-32)" fill="none" stroke="${INK}" stroke-width="6.5" stroke-linecap="round">
    <circle cx="-14" cy="0" r="12" fill="none"/>
    <line x1="-3" y1="0" x2="27" y2="0"/>
    <line x1="16" y1="0" x2="16" y2="13"/>
    <line x1="27" y1="0" x2="27" y2="17"/></g>`;
  if (kind === 'code') return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-19" y="-26" width="38" height="52" rx="7" fill="none" stroke="${INK}" stroke-width="5.5"/>
    <rect x="-12" y="-19" width="24" height="9" rx="3" fill="${INK}"/>
    ${[-8, 3, 14].map((dy) => [-11, 0, 11].map((dx) =>
      `<circle cx="${dx}" cy="${dy}" r="3.6" fill="${INK}"/>`).join('')).join('')}</g>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="0" y1="-34" x2="0" y2="-25" stroke="${INK}" stroke-width="4"/>
    <ellipse cx="0" cy="2" rx="21" ry="25" fill="#ffb84d" stroke="${CORAL}" stroke-width="4.5"/>
    <path d="M-21 -6 Q0 4 21 -6 M-21 10 Q0 20 21 10" fill="none" stroke="${CORAL}" stroke-width="3.5"/>
    <rect x="-9" y="-30" width="18" height="7" rx="2.5" fill="${INK}"/>
    <rect x="-9" y="25" width="18" height="7" rx="2.5" fill="${INK}"/></g>`;
}

function sealMedallion(x, y, label, kind, lit, s = 1) {
  const fill = lit ? GOLD : '#e9dfc8';
  const ring = lit ? '#b97e10' : '#8a7a5c';
  const r = 42 * s;
  const pillW = Math.max(88 * s, label.length * 11.5 * s + 18);
  return `<g>
    ${lit ? `<circle class="flicker" cx="${x}" cy="${y}" r="${60 * s}" fill="url(#glowGrad)"/>` : ''}
    <circle cx="${x + 3 * s}" cy="${y + 5 * s}" r="${r}" fill="#5a3a1a" opacity="0.3"/>
    <circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${ring}" stroke-width="${6 * s}"/>
    <circle cx="${x}" cy="${y}" r="${r - 9 * s}" fill="none" stroke="${ring}" stroke-width="${2.5 * s}" opacity="0.65"/>
    ${sealGlyph(kind, x, y, s)}
    <rect x="${x - pillW / 2}" y="${y + r + 4 * s}" width="${pillW}" height="${26 * s}" rx="${13 * s}" fill="${lit ? GOLD : '#f3ead2'}" stroke="${ring}" stroke-width="${3 * s}"/>
    <text x="${x}" y="${y + r + 23 * s}" text-anchor="middle" font-size="${17 * s}" font-weight="bold" letter-spacing="1" fill="${INK}">${label}</text>
  </g>`;
}

// The hero: a bigger great brass door — gradient metal, inset panels, rivets,
// a slit of dawn light under it that brightens with every seal lit.
function brassDoor(s) {
  const open = s.screen === 'escaped';
  const lit = [s.seals.key, s.seals.code, s.seals.lantern].filter(Boolean).length;
  const dialButtons = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n, i) => {
    const bx = 712 + (i % 3) * 28, by = 356 + Math.floor(i / 3) * 27;
    return `<rect x="${bx}" y="${by}" width="23" height="23" rx="6" fill="${CREAM}" stroke="${INK}" stroke-width="2.5"/>
      <text x="${bx + 11.5}" y="${by + 17}" text-anchor="middle" font-size="14" font-weight="bold" fill="${INK}">${n}</text>`;
  }).join('');
  const doorway = open ? `
    <defs><linearGradient id="doorSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#e07856"/><stop offset="0.5" stop-color="#ffb84d"/>
      <stop offset="1" stop-color="#ffe9b0"/></linearGradient></defs>
    <rect x="474" y="82" width="332" height="428" fill="url(#doorSky)"/>
    <circle cx="528" cy="272" r="70" fill="#ffd76a" opacity="0.45"/>
    <circle cx="528" cy="272" r="42" fill="#ffb84d"/>
    ${gull(690, 150, 1.1)}${gull(745, 118, 0.9)}${gull(640, 112, 0.8)}
    <rect x="474" y="330" width="332" height="112" fill="#57b8a6"/>
    <path d="M474 358 Q525 345 576 358 T678 358 T806 358" fill="none" stroke="#2a9d8f" stroke-width="5"/>
    <path d="M474 392 Q525 380 576 392 T678 392 T806 392" fill="none" stroke="#ffd76a" stroke-width="4" opacity="0.8"/>
    ${ferry(648, 366, 1.02)}
    <rect x="474" y="442" width="332" height="68" fill="#8a5a33"/>
    ${[458, 482].map((y) => `<line x1="474" y1="${y}" x2="806" y2="${y}" stroke="#6e4525" stroke-width="5"/>`).join('')}
    ${[540, 640, 740].map((x) => `<line x1="${x}" y1="442" x2="${x - 18}" y2="510" stroke="#6e4525" stroke-width="4" opacity="0.7"/>`).join('')}
    <g transform="rotate(-7 566 478)">
      <rect x="530" y="456" width="74" height="46" rx="6" fill="${GOLD}" stroke="${INK}" stroke-width="4"/>
      <path d="M530 460 L567 486 L604 460" fill="none" stroke="${INK}" stroke-width="4"/>
      <circle cx="567" cy="488" r="8" fill="${CORAL}" stroke="${INK}" stroke-width="3"/>
    </g>
    <polygon points="474,510 806,510 892,560 388,560" fill="#ffd76a" opacity="0.34"/>
    ${[[520, 150], [600, 105], [700, 190], [760, 140], [560, 300], [730, 285]].map(([x, y], i) =>
      `<ellipse class="petal-fall" cx="${x}" cy="${y}" rx="10" ry="6" fill="${i % 2 ? '#ff8f76' : '#ffd76a'}" stroke="${CORAL}" stroke-width="2" transform="rotate(${i * 37} ${x} ${y})"/>`).join('')}
    <path d="M474 82 L396 128 L396 510 L474 510 Z" fill="url(#brassGrad)" stroke="${INK}" stroke-width="6"/>
    <path d="M806 82 L884 128 L884 510 L806 510 Z" fill="url(#brassGrad)" stroke="${INK}" stroke-width="6"/>
    <path d="M474 82 L396 128 L396 510 L474 510 Z" fill="#5a3a1a" opacity="0.18"/>
    <path d="M806 82 L884 128 L884 510 L806 510 Z" fill="#fff3d6" opacity="0.16"/>`
    : `<rect x="474" y="82" width="332" height="428" rx="14" fill="url(#brassGrad)" stroke="${INK}" stroke-width="7"/>
    <rect x="496" y="104" width="128" height="384" rx="10" fill="none" stroke="#8a5a14" stroke-width="4" opacity="0.75"/>
    <rect x="656" y="104" width="128" height="384" rx="10" fill="none" stroke="#8a5a14" stroke-width="4" opacity="0.75"/>
    <rect x="510" y="118" width="100" height="150" rx="8" fill="#e8ac42" opacity="0.5"/>
    <rect x="670" y="118" width="100" height="150" rx="8" fill="#e8ac42" opacity="0.5"/>
    <line x1="640" y1="82" x2="640" y2="510" stroke="#8a5a14" stroke-width="6"/>
    ${[130, 300, 470].map((y) => `<circle cx="640" cy="${y}" r="8" fill="#8a5a14" stroke="#6e4525" stroke-width="2.5"/>`).join('')}
    ${[500, 780].map((x) => [110, 200, 290, 380, 470].map((y) =>
      `<circle cx="${x}" cy="${y}" r="5" fill="#8a5a14" opacity="0.8"/>`).join('')).join('')}
    <circle cx="592" cy="432" r="24" fill="${CREAM}" stroke="${INK}" stroke-width="5"/>
    <circle cx="592" cy="425" r="8" fill="${INK}"/><rect x="588" y="430" width="8" height="18" fill="${INK}"/>
    <rect x="700" y="300" width="104" height="150" rx="12" fill="${TEAL}" stroke="${INK}" stroke-width="5"/>
    <rect x="710" y="316" width="84" height="26" rx="5" fill="#173f3a"/>
    <text x="752" y="335" text-anchor="middle" font-size="15" font-weight="bold" letter-spacing="3" fill="#ffd76a">CODE</text>
    ${dialButtons}
    <rect x="474" y="500" width="332" height="10" fill="#ffd76a" opacity="${0.22 + 0.24 * lit}"/>
    <polygon points="474,510 806,510 852,548 428,548" fill="#ffd76a" opacity="${0.1 + 0.11 * lit}"/>`;
  const seals = open
    ? sealMedallion(556, 148, 'KEY', 'key', s.seals.key, 0.78)
      + sealMedallion(640, 148, 'CODE', 'code', s.seals.code, 0.78)
      + sealMedallion(724, 148, 'LANTERN', 'lantern', s.seals.lantern, 0.78)
    : sealMedallion(548, 198, 'KEY', 'key', s.seals.key, 1.14)
      + sealMedallion(640, 168, 'CODE', 'code', s.seals.code, 1.14)
      + sealMedallion(732, 198, 'LANTERN', 'lantern', s.seals.lantern, 1.14);
  return `${shadow(640, 522, 230, 20, 0.32)}
    <rect x="448" y="58" width="384" height="452" rx="22" fill="${TEAL}" stroke="${INK}" stroke-width="7"/>
    <rect x="448" y="58" width="384" height="452" rx="22" fill="none" stroke="#0b5a53" stroke-width="14" opacity="0.5"/>
    ${doorway}
    ${seals}`;
}

// Dawn tension without going dark: panelled walls, a receding plank floor,
// warm wash from above, deep teal shadows pooling at the frame edges.
function wallBase(top = '#ffeecb') {
  return `<defs>
    <linearGradient id="dawnWall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f2c98a"/><stop offset="0.35" stop-color="${top}"/>
      <stop offset="1" stop-color="${top}"/>
    </linearGradient>
    <radialGradient id="edgeShade" cx="0.5" cy="0.42" r="0.85">
      <stop offset="0.55" stop-color="#0b3b36" stop-opacity="0"/>
      <stop offset="1" stop-color="#0b3b36" stop-opacity="0.34"/>
    </radialGradient>
    <radialGradient id="glowGrad" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#ffd76a" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#ffd76a" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="floorShade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#c98a5a"/><stop offset="1" stop-color="#8a5a33"/>
    </linearGradient>
    <linearGradient id="brassGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#e8ac42"/><stop offset="0.45" stop-color="#d99a35"/>
      <stop offset="0.75" stop-color="#b97e10"/><stop offset="1" stop-color="#d99a35"/>
    </linearGradient>
    <linearGradient id="woodGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#a96f42"/><stop offset="1" stop-color="#7a4a26"/>
    </linearGradient>
  </defs>
  <rect width="1280" height="560" fill="url(#dawnWall)"/>
  ${[80, 240, 400, 880, 1040, 1200].map((x) =>
    `<line x1="${x}" y1="0" x2="${x}" y2="414" stroke="#d9b078" stroke-width="3" opacity="0.45"/>`).join('')}
  <rect y="356" width="1280" height="58" fill="#f7ddae" opacity="0.65"/>
  <rect y="350" width="1280" height="9" fill="#d9b078" opacity="0.8"/>
  <rect y="430" width="1280" height="130" fill="url(#floorShade)"/>
  ${[455, 490, 525].map((y) => `<line x1="0" y1="${y}" x2="1280" y2="${y}" stroke="#8a5a33" stroke-width="4" opacity="0.7"/>`).join('')}
  ${[-420, -210, 0, 210, 420].map((dx) =>
    `<line x1="${640 + dx * 2.1}" y1="560" x2="${640 + dx}" y2="432" stroke="#8a5a33" stroke-width="3.5" opacity="0.5"/>`).join('')}
  <rect y="414" width="1280" height="18" fill="${TEAL}"/>
  <rect y="432" width="1280" height="7" fill="#5a3a1a" opacity="0.35"/>`;
}

// Drawn last in every room so the teal edge shadow falls over furniture too.
function edgeShade() {
  return `<rect width="1280" height="560" fill="url(#edgeShade)" pointer-events="none"/>`;
}

// The tide gauge beside the door: harbour water climbing toward sailing time.
// Empty at 12:00, full as the ferry leaves — the deadline you can see filling.
function tideGauge(urg) {
  const x = 850, top = 150, h = 216;
  const fillH = Math.max(8, h * urg);
  return `<g>
    <rect x="${x - 4}" y="${top - 34}" width="46" height="${h + 62}" rx="12" fill="url(#woodGrad)" stroke="${INK}" stroke-width="4"/>
    <rect x="${x + 6}" y="${top}" width="26" height="${h}" rx="9" fill="#e9dfc8" stroke="${INK}" stroke-width="3.5"/>
    <rect x="${x + 6}" y="${top + h - fillH}" width="26" height="${fillH}" rx="9" fill="#2e7d74"/>
    <path d="M${x + 6} ${top + h - fillH + 4} Q${x + 19} ${top + h - fillH - 4} ${x + 32} ${top + h - fillH + 4}" fill="none" stroke="#a8e0d4" stroke-width="3.5"/>
    ${[0.25, 0.5, 0.75].map((f) => `<line x1="${x + 6}" y1="${top + h * f}" x2="${x + 18}" y2="${top + h * f}" stroke="${INK}" stroke-width="3"/>`).join('')}
    <text x="${x + 19}" y="${top - 12}" text-anchor="middle" font-size="15" font-weight="bold" letter-spacing="1" fill="${CREAM}">TIDE</text>
    <text x="${x + 19}" y="${top + h + 24}" text-anchor="middle" font-size="14" font-weight="bold" fill="${CORAL}">06:45</text>
  </g>`;
}

export function sortingRoom(s) {
  const clock = s.flags.halfB ? { hour: 6, minute: 45 } : s.clock;
  const hourAngle = ((clock.hour % 12) + clock.minute / 60) * 30;
  const minAngle = clock.minute * 6;
  const urg = urgency(s);
  return `<svg viewBox="0 0 1280 560" role="img" aria-label="Sorting Room with the great brass door">
  ${wallBase()}
  ${lightPool(300, 512, 130)}${lightPool(980, 512, 130)}
  <rect x="330" y="6" width="620" height="52" rx="14" fill="${TEAL}" stroke="${INK}" stroke-width="5"/>
  <text x="640" y="42" text-anchor="middle" font-size="31" font-weight="bold" letter-spacing="2" fill="${CREAM}">PAPER LANTERN POST OFFICE</text>
  ${lantern(300, 96, 0.9)}${lantern(980, 96, 0.9)}
  ${brassDoor(s)}
  ${s.screen === 'escaped' ? '' : tideGauge(urg)}
  ${s.screen === 'escaped' ? '' : `<rect x="388" y="62" width="504" height="36" rx="18" fill="#0b5a53" stroke="${INK}" stroke-width="4"/>
  <text x="640" y="87" text-anchor="middle" font-size="21" font-weight="bold" fill="#ffd76a">Open the 3 seals. Catch the dawn ferry.</text>`}
  ${shadow(168, 212, 66, 12, 0.22)}
  <circle cx="168" cy="140" r="64" fill="${CREAM}" stroke="${INK}" stroke-width="7"/>
  <path d="M 196 84 A 64 64 0 0 1 228 122" fill="none" stroke="${CORAL}" stroke-width="9" stroke-linecap="round"/>
  ${[0, 90, 180, 270].map((a) => `<circle cx="${168 + 50 * Math.sin(a * Math.PI / 180)}" cy="${140 - 50 * Math.cos(a * Math.PI / 180)}" r="5" fill="${INK}"/>`).join('')}
  <line x1="168" y1="140" x2="${168 + 34 * Math.sin(hourAngle * Math.PI / 180)}" y2="${140 - 34 * Math.cos(hourAngle * Math.PI / 180)}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
  <line x1="168" y1="140" x2="${168 + 48 * Math.sin(minAngle * Math.PI / 180)}" y2="${140 - 48 * Math.cos(minAngle * Math.PI / 180)}" stroke="${CORAL}" stroke-width="6" stroke-linecap="round"/>
  <circle cx="168" cy="140" r="7" fill="${INK}"/>
  ${shadow(205, 518, 185, 16)}
  <rect x="46" y="248" width="268" height="122" rx="12" fill="${CREAM}" stroke="${INK}" stroke-width="5"/>
  <circle cx="180" cy="248" r="8" fill="${CORAL}" stroke="${INK}" stroke-width="3"/>
  <text x="180" y="282" text-anchor="middle" font-size="21" font-weight="bold" fill="${TEAL}">⛴ DAWN FERRY</text>
  <text x="180" y="330" text-anchor="middle" font-size="46" font-weight="bold" fill="${CORAL}">06:45</text>
  <text x="180" y="358" text-anchor="middle" font-size="16" fill="${INK}">set the clock to sailing time</text>
  <rect x="40" y="392" width="330" height="118" rx="10" fill="url(#woodGrad)" stroke="${INK}" stroke-width="6"/>
  <rect x="40" y="392" width="330" height="24" fill="#a96f42"/>
  ${[404, 440, 476].map((y) => `<path d="M48 ${y} Q 205 ${y + 7} 362 ${y}" fill="none" stroke="#6e4525" stroke-width="2.5" opacity="0.55"/>`).join('')}
  <rect x="96" y="430" width="218" height="58" rx="8" fill="${s.flags.drawerOpen ? '#6e4525' : '#a96f42'}" stroke="${INK}" stroke-width="5"/>
  <circle cx="205" cy="459" r="10" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>
  ${[52, 286].map((x, i) => `<rect x="${x}" y="${368 + (i % 2) * 6}" width="46" height="28" rx="4" fill="${i % 2 ? '#fff' : '#ffe3a3'}" stroke="${INK}" stroke-width="3" transform="rotate(${i % 2 ? 6 : -6} ${x + 26} 373)"/>`).join('')}
  <rect x="322" y="354" width="44" height="38" rx="5" fill="#c98a5a" stroke="${INK}" stroke-width="4"/>
  <path d="M344 354 L344 392 M322 373 L366 373" stroke="#6e4525" stroke-width="4"/>
  <rect x="334" y="362" width="20" height="13" rx="2" fill="${CREAM}" stroke="${INK}" stroke-width="2.5"/>
  <ellipse cx="66" cy="388" rx="17" ry="7" fill="${CORAL}" stroke="${INK}" stroke-width="3"/>
  <rect x="104" y="372" width="16" height="20" rx="4" fill="${INK}"/>
  <rect x="108" y="365" width="8" height="8" fill="${GOLD}" stroke="${INK}" stroke-width="2.5"/>
  ${[0, 1, 2].map((i) => `<rect x="${48 + i * 3}" y="${478 - i * 13}" width="40" height="26" rx="3" fill="${['#fff', '#ffe3a3', '#fff'][i]}" stroke="${INK}" stroke-width="3" transform="rotate(${-4 + i * 4} 68 ${491 - i * 13})"/>`).join('')}
  <path d="M322 428 L362 428 L356 494 L328 494 Z" fill="${TEAL}" stroke="${INK}" stroke-width="4"/>
  <rect x="331" y="444" width="22" height="16" rx="3" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>
  <path d="M331 447 L342 455 L353 447" fill="none" stroke="${INK}" stroke-width="2.5"/>
  ${shadow(330, 540, 195, 18, 0.3)}
  <g transform="${s.flags.rugLifted ? 'translate(-26 -14) rotate(-4 330 528)' : ''}">
  <ellipse cx="330" cy="528" rx="190" ry="30" fill="${CORAL}" stroke="${INK}" stroke-width="5"/>
  <ellipse cx="330" cy="528" rx="140" ry="20" fill="#ffb84d"/>
  <ellipse cx="330" cy="528" rx="88" ry="12" fill="none" stroke="${CORAL}" stroke-width="4"/>
  ${[-150, -100, -50, 0, 50, 100, 150].map((dx) => `<circle cx="${330 + dx}" cy="${528 + (Math.abs(dx) > 120 ? 4 : 10)}" r="4" fill="#d64f2e"/>`).join('')}
  </g>
  ${sunriseWindow(1136, 168, 92, urg)}
  ${shadow(1034, 518, 170, 16)}
  <rect x="884" y="404" width="300" height="106" rx="10" fill="url(#woodGrad)" stroke="${INK}" stroke-width="6"/>
  ${[432, 466].map((y) => `<path d="M892 ${y} Q 1034 ${y + 7} 1176 ${y}" fill="none" stroke="#6e4525" stroke-width="2.5" opacity="0.55"/>`).join('')}
  <polygon points="1128,292 1152,276 1152,392 1128,408" fill="#0b5a53" stroke="${INK}" stroke-width="4"/>
  <rect x="940" y="292" width="188" height="116" rx="14" fill="${TEAL}" stroke="${INK}" stroke-width="6"/>
  <rect x="940" y="292" width="188" height="26" rx="13" fill="#128a7e"/>
  ${['☀', '≋', '❧', '★'].map((g, i) => `<circle cx="${972 + i * 42}" cy="364" r="18" fill="${s.flags.halfA ? GOLD : CREAM}" stroke="${INK}" stroke-width="4"/><text x="${972 + i * 42}" y="372" text-anchor="middle" font-size="20" font-weight="bold" fill="${INK}">${g}</text>`).join('')}
  <rect x="1014" y="258" width="40" height="40" rx="8" fill="${CORAL}" stroke="${INK}" stroke-width="5"/>
  <ellipse cx="912" cy="420" rx="20" ry="9" fill="${CORAL}" stroke="${INK}" stroke-width="3.5"/>
  <ellipse cx="1156" cy="420" rx="20" ry="9" fill="${TEAL}" stroke="${INK}" stroke-width="3.5"/>
  ${[0, 1, 2].map((i) => `<rect x="${894 + i * 3}" y="${478 - i * 14}" width="42" height="27" rx="3" fill="${['#ffe3a3', '#fff', '#ffe3a3'][i]}" stroke="${INK}" stroke-width="3" transform="rotate(${4 - i * 4} 915 ${491 - i * 14})"/><circle cx="${928 + i * 3}" cy="${486 - i * 14}" r="4" fill="${CORAL}"/>`).join('')}
  <rect x="1134" y="440" width="42" height="52" rx="5" fill="#c98a5a" stroke="${INK}" stroke-width="4"/>
  <path d="M1155 440 L1155 492 M1134 466 L1176 466" stroke="#6e4525" stroke-width="4"/>
  <rect x="1145" y="449" width="20" height="13" rx="2" fill="${CREAM}" stroke="${INK}" stroke-width="2.5"/>
  <rect x="952" y="424" width="164" height="74" rx="8" fill="${CREAM}" stroke="${INK}" stroke-width="4"/>
  <rect x="952" y="424" width="14" height="74" rx="7" fill="${CORAL}"/>
  <text x="1041" y="446" text-anchor="middle" font-size="14" font-weight="bold" letter-spacing="2" fill="${TEAL}">STAMP ALBUM</text>
  <text x="1041" y="470" text-anchor="middle" font-size="19" font-weight="bold" fill="${INK}">sun → wave →</text>
  <text x="1041" y="492" text-anchor="middle" font-size="19" font-weight="bold" fill="${INK}">leaf → star</text>
  ${edgeShade()}
  </svg>`;
}

// One teardrop petal pointing up from the flower's heart, rotated into place.
// Inner shading + a centre vein make it read as a petal, not a UI bubble;
// the digit sits on the petal's belly, the name on a cream pill beside the tip.
function petal(cx, cy, angle, glyph, name, digit, bloomed) {
  const fill = bloomed ? '#ff8f76' : '#8fbf9a';
  const inner = bloomed ? '#ffb59f' : '#a9d1b0';
  const rad = (angle - 90) * Math.PI / 180;
  const dx = cx + 58 * Math.cos(rad), dy = cy + 58 * Math.sin(rad);
  const nx = cx + 152 * Math.cos(rad), ny = cy + 152 * Math.sin(rad);
  const pillW = 92;
  const pillX = angle === 90 ? nx - 6 : angle === 270 ? nx - pillW + 6 : nx - pillW / 2;
  return `<g>
    <g transform="translate(${cx} ${cy}) rotate(${angle})">
      <path d="M0 6 C -46 -22 -54 -84 0 -126 C 54 -84 46 -22 0 6 Z" fill="${fill}" stroke="${INK}" stroke-width="5"/>
      <path d="M0 -6 C -28 -28 -32 -74 0 -104 C 32 -74 28 -28 0 -6 Z" fill="${inner}" opacity="0.85"/>
      <path d="M0 -2 L0 -112" stroke="${bloomed ? '#d64f2e' : '#2e7d4f'}" stroke-width="3.5" opacity="0.55"/>
    </g>
    ${bloomed
      ? `<text x="${dx}" y="${dy + 20}" text-anchor="middle" font-size="54" font-weight="bold" fill="${INK}">${digit}</text>
         <rect x="${pillX}" y="${ny - 15}" width="${pillW}" height="30" rx="15" fill="${CREAM}" stroke="${TEAL}" stroke-width="3"/>
         <text x="${pillX + pillW / 2}" y="${ny + 6}" text-anchor="middle" font-size="18" font-weight="bold" fill="${TEAL}">${glyph} ${name}</text>`
      : `<text x="${dx}" y="${dy + 10}" text-anchor="middle" font-size="28" font-weight="bold" fill="${INK}">?</text>`}
  </g>`;
}

export function greenhouseRoom(s) {
  const bloomed = s.flags.bloomed;
  // Album order around the heart: wave top, leaf right, star bottom, sun left.
  const petals = [
    petal(570, 212, 0, '≋', 'wave', 2, bloomed),
    petal(570, 212, 90, '❧', 'leaf', 9, bloomed),
    petal(570, 212, 180, '★', 'star', 4, bloomed),
    petal(570, 212, 270, '☀', 'sun', 7, bloomed),
  ].join('')
    + `<circle cx="570" cy="212" r="30" fill="${GOLD}" stroke="${INK}" stroke-width="5"/>
       ${[0, 60, 120, 180, 240, 300].map((a) => `<circle cx="${570 + 16 * Math.cos(a * Math.PI / 180)}" cy="${212 + 16 * Math.sin(a * Math.PI / 180)}" r="4.5" fill="#b97e10"/>`).join('')}
       <circle cx="570" cy="212" r="6" fill="#b97e10"/>`;
  return `<svg viewBox="0 0 1280 560" role="img" aria-label="Greenhouse Archive with the blooming plant">
  ${wallBase('#e6f4d8')}
  <path d="M330 432 L330 190 Q570 -70 810 190 L810 432 Z" fill="#dff2e2" opacity="0.6" stroke="${TEAL}" stroke-width="6"/>
  ${[420, 570, 720].map((x) => `<path d="M${x} 432 L${x} ${x === 570 ? 8 : 90}" stroke="${TEAL}" stroke-width="4" opacity="0.45"/>`).join('')}
  <path d="M330 250 Q570 160 810 250" fill="none" stroke="${TEAL}" stroke-width="4" opacity="0.45"/>
  ${[120, 360, 640, 920, 1160].map((x) => `<path d="M ${x - 200} 430 Q ${x} -60 ${x + 200} 430" fill="none" stroke="${TEAL}" stroke-width="7" opacity="0.4"/>`).join('')}
  <path d="M60 0 Q90 90 60 170 M1220 0 Q1190 90 1220 170" fill="none" stroke="#2e7d4f" stroke-width="6" opacity="0.7"/>
  ${[[66, 60], [52, 120], [1214, 60], [1228, 120]].map(([x, y]) =>
    `<ellipse cx="${x}" cy="${y}" rx="20" ry="11" fill="#57b877" stroke="#2e7d4f" stroke-width="3.5" transform="rotate(${x < 640 ? 35 : -35} ${x} ${y})"/>`).join('')}
  ${lightPool(570, 528, 170)}
  <rect x="372" y="36" width="400" height="300" rx="16" fill="${bloomed ? '#ffe9b0' : '#b9d8c9'}" stroke="${INK}" stroke-width="7"/>
  ${bloomed
    ? `<circle cx="470" cy="120" r="66" fill="#ffd76a" opacity="0.5"/>
       <circle cx="470" cy="120" r="46" fill="${GOLD}" stroke="#b97e10" stroke-width="5"/>
       ${[420, 540, 660].map((x) => `<path d="M ${x} 60 L ${x + 90} 336 L ${x + 170} 336 L ${x + 70} 60 Z" fill="#ffd76a" opacity="0.4"/>`).join('')}`
    : [0, 1, 2, 3, 4, 5].map((i) => `<rect x="384" y="${52 + i * 46}" width="376" height="34" rx="8" fill="${TEAL}" stroke="${INK}" stroke-width="3"/>`).join('')}
  <rect x="772" y="262" width="68" height="76" rx="12" fill="#fff3d6" stroke="${INK}" stroke-width="5"/><circle cx="806" cy="300" r="26" fill="${CREAM}" stroke="${INK}" stroke-width="6"/>
  <rect x="794" y="288" width="24" height="24" fill="${INK}"/>
  ${bloomed ? `<line x1="806" y1="300" x2="840" y2="268" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
  <circle cx="806" cy="300" r="9" fill="${GOLD}" stroke="${INK}" stroke-width="4"/>
  <circle cx="844" cy="264" r="12" fill="${CORAL}" stroke="${INK}" stroke-width="4"/>` : ''}
  <path d="M570 300 Q560 390 570 452" stroke="#2e7d4f" stroke-width="14" fill="none"/>
  <path d="M566 392 Q470 380 430 316 Q510 306 566 360 Z" fill="#57b877" stroke="#2e7d4f" stroke-width="5"/>
  <path d="M574 404 Q668 392 712 326 Q630 318 574 372 Z" fill="#57b877" stroke="#2e7d4f" stroke-width="5"/>
  <g class="sway">${petals}</g>
  ${shadow(570, 542, 105, 15)}
  <path d="M486 452 L654 452 L628 536 L512 536 Z" fill="${CORAL}" stroke="${INK}" stroke-width="6"/>
  <path d="M486 452 L654 452 L648 478 L492 478 Z" fill="#d64f2e" opacity="0.55"/>
  <path d="M498 496 L642 496" stroke="#d64f2e" stroke-width="6"/>
  ${shadow(188, 518, 150, 15)}
  <rect x="52" y="170" width="272" height="340" rx="14" fill="url(#woodGrad)" stroke="${INK}" stroke-width="6"/>
  ${[196, 300, 404, 486].map((y) => `<path d="M60 ${y} Q 188 ${y + 6} 316 ${y}" fill="none" stroke="#6e4525" stroke-width="2.5" opacity="0.5"/>`).join('')}
  <rect x="128" y="186" width="120" height="34" rx="6" fill="${CREAM}" stroke="${INK}" stroke-width="3.5"/>
  ${[196, 206].map((y) => `<line x1="142" y1="${y}" x2="234" y2="${y}" stroke="#8a7a5c" stroke-width="3.5"/>`).join('')}
  ${[0, 1, 2].map((r) => [0, 1].map((c) => `<rect x="${76 + c * 128}" y="${232 + r * 88}" width="112" height="72" rx="8" fill="#a96f42" stroke="${INK}" stroke-width="4"/><text x="${132 + c * 128}" y="${274 + r * 88}" text-anchor="middle" font-size="17" font-weight="bold" fill="${CREAM}">${['RICE', 'TEA', 'MELON', 'HERB', 'BEAN', 'ROSE'][r * 2 + c]}</text>`).join('')).join('')}
  ${shadow(1065, 176, 175, 11, 0.2)}${shadow(1065, 326, 175, 11, 0.2)}
  <rect x="900" y="150" width="330" height="18" fill="#8a5a33"/>
  <rect x="900" y="300" width="330" height="18" fill="#8a5a33"/>
  ${[920, 1200].map((x) => `<path d="M${x} 168 L${x} 196 L${x + 26} 168 Z M${x} 318 L${x} 346 L${x + 26} 318 Z" fill="#6e4525"/>`).join('')}
  ${s.flags.oilTaken ? '' : `<g><rect x="986" y="66" width="44" height="84" rx="10" fill="${GOLD}" stroke="${INK}" stroke-width="5"/><rect x="998" y="48" width="20" height="22" fill="${CORAL}" stroke="${INK}" stroke-width="4"/><text x="1008" y="118" text-anchor="middle" font-size="17" font-weight="bold" fill="${INK}">OIL</text></g>`}
  ${[920, 1060, 1140].map((x, i) => `<rect x="${x}" y="${84 + (i % 2) * 10}" width="58" height="66" rx="6" fill="${[TEAL, CORAL, '#e9dfc8'][i]}" stroke="${INK}" stroke-width="4"/>`).join('')}
  ${[930, 1030, 1130].map((x) => `<path d="M ${x} 300 L ${x + 16} 238 L ${x + 62} 238 L ${x + 78} 300 Z" fill="#57b8a6" stroke="${INK}" stroke-width="4"/><path d="M ${x + 8} 272 L ${x + 70} 272" stroke="#2e7d74" stroke-width="4"/>`).join('')}
  <g>${shadow(892, 512, 58, 11)}
    <path d="M852 452 L922 452 L912 506 L862 506 Z" fill="${TEAL}" stroke="${INK}" stroke-width="5"/>
    <path d="M852 466 L812 430 L826 418 L858 448 Z" fill="${TEAL}" stroke="${INK}" stroke-width="4"/>
    <path d="M922 458 Q956 452 950 482 Q946 502 916 500" fill="none" stroke="${INK}" stroke-width="6"/>
    <rect x="862" y="440" width="50" height="14" rx="6" fill="#0b5a53" stroke="${INK}" stroke-width="3.5"/></g>
  ${lantern(190, 86, 0.85)}${lantern(1090, 430, 0.95)}
  ${lightPool(1090, 528, 105)}
  ${edgeShade()}
  </svg>`;
}

// The big work lantern, drawn in whatever state the chain has reached:
// torn -> mended (patch) -> oiled (amber pool at the base, still unlit)
// -> lit (flame + glow). Unlit paper stays pale: no glow before the match.
function workLantern(s, cx, cy) {
  const inv = s.inventory;
  const lit = s.seals.lantern || inv.includes('litLantern');
  const oiled = lit || inv.includes('oiledLantern');
  const mended = oiled || inv.includes('mendedLantern');
  const fill = lit ? '#ffb84d' : oiled ? '#f7e3ae' : mended ? '#f7ecd2' : '#f3ead2';
  return `<g>
    ${lit ? `<circle class="flicker" cx="${cx}" cy="${cy}" r="168" fill="url(#glowGrad)"/>
             <circle class="flicker" cx="${cx}" cy="${cy}" r="110" fill="url(#glowGrad)"/>` : ''}
    <line x1="${cx}" y1="${cy - 128}" x2="${cx}" y2="${cy - 96}" stroke="${INK}" stroke-width="6"/>
    <ellipse cx="${cx}" cy="${cy}" rx="86" ry="98" fill="${fill}" stroke="${CORAL}" stroke-width="7"/>
    <path d="M${cx - 86} ${cy - 34} Q${cx} ${cy - 8} ${cx + 86} ${cy - 34}" fill="none" stroke="${CORAL}" stroke-width="5"/>
    <path d="M${cx - 86} ${cy + 34} Q${cx} ${cy + 60} ${cx + 86} ${cy + 34}" fill="none" stroke="${CORAL}" stroke-width="5"/>
    <path d="M${cx - 44} ${cy - 86} Q${cx - 58} ${cy} ${cx - 44} ${cy + 86} M${cx + 44} ${cy - 86} Q${cx + 58} ${cy} ${cx + 44} ${cy + 86}" fill="none" stroke="${CORAL}" stroke-width="4" opacity="0.7"/>
    ${oiled && !lit ? `<path d="M${cx - 74} ${cy + 52} Q${cx} ${cy + 76} ${cx + 74} ${cy + 52} L${cx + 62} ${cy + 84} Q${cx} ${cy + 102} ${cx - 62} ${cy + 84} Z" fill="${GOLD}" opacity="0.85"/>` : ''}
    ${mended && !lit ? `<rect x="${cx + 18}" y="${cy - 44}" width="52" height="64" rx="8" fill="#fff8e6" stroke="${TEAL}" stroke-width="4" stroke-dasharray="8 6" transform="rotate(6 ${cx + 44} ${cy - 12})"/>` : ''}
    ${!mended ? `<path d="M${cx - 40} ${cy - 62} L${cx + 34} ${cy + 44} L${cx - 6} ${cy + 66} L${cx - 58} ${cy - 18} Z" fill="#fff" stroke="${INK}" stroke-width="4"/>` : ''}
    ${lit ? `<path d="M${cx} ${cy - 46} Q${cx + 30} ${cy - 4} ${cx} ${cy + 40} Q${cx - 30} ${cy - 4} ${cx} ${cy - 46} Z" fill="#fff3d6" stroke="#d64f2e" stroke-width="4"/>
             <path d="M${cx} ${cy - 16} Q${cx + 15} ${cy + 8} ${cx} ${cy + 30} Q${cx - 15} ${cy + 8} ${cx} ${cy - 16} Z" fill="${GOLD}"/>`
          : `<line x1="${cx}" y1="${cy + 34}" x2="${cx}" y2="${cy + 6}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`}
    <rect x="${cx - 30}" y="${cy - 112}" width="60" height="18" rx="5" fill="${INK}"/>
    <rect x="${cx - 30}" y="${cy + 94}" width="60" height="18" rx="5" fill="${INK}"/>
  </g>`;
}

export function nookRoom(s) {
  const inv = s.inventory;
  const hasOil = inv.includes('oil');
  const hasMatches = inv.includes('matches');
  const urg = urgency(s);
  return `<svg viewBox="0 0 1280 560" role="img" aria-label="Lantern Nook: route map, archive box and the great paper lantern">
  ${wallBase('#ffe7cf')}
  <path d="M0 26 Q320 74 640 30 Q960 -6 1280 34" fill="none" stroke="${INK}" stroke-width="3" opacity="0.5"/>
  ${[120, 300, 480, 800, 980, 1160].map((x, i) => {
    const y = 44 + Math.sin(i * 1.4) * 12;
    return `<path d="M${x} ${y} l7 14 l15 2 l-11 10 l3 15 l-14 -8 l-14 8 l3 -15 l-11 -10 l15 -2 Z" fill="${i % 2 ? GOLD : CORAL}" stroke="${INK}" stroke-width="2.5"/>`;
  }).join('')}
  ${lantern(452, 84, 0.8)}${lantern(856, 84, 0.8)}
  ${shadow(235, 330, 175, 13, 0.22)}
  <g transform="rotate(${s.flags.matchesTaken ? -4 : 0} 235 190)">
    <rect x="70" y="70" width="330" height="240" rx="10" fill="url(#woodGrad)" stroke="${INK}" stroke-width="7"/>
    <rect x="92" y="92" width="286" height="196" fill="#fff3d6"/>
    <path d="M92 236 Q190 206 378 226 L378 288 L92 288 Z" fill="#a8e0d4"/>
    <path d="M118 252 Q190 150 262 196 Q316 230 356 168" fill="none" stroke="${CORAL}" stroke-width="5" stroke-dasharray="11 9" stroke-linecap="round"/>
    ${[['☀', 118, 240], ['≋', 196, 168], ['❧', 268, 208], ['★', 330, 150]].map(([g, x, y]) =>
      `<circle cx="${x}" cy="${y}" r="21" fill="${CREAM}" stroke="${TEAL}" stroke-width="4"/><text x="${x}" y="${y + 8}" text-anchor="middle" font-size="22" font-weight="bold" fill="${INK}">${g}</text>`).join('')}
    <circle cx="140" cy="132" r="24" fill="#ffb84d" stroke="#b97e10" stroke-width="4"/>
    ${ferry(322, 238, 0.5)}
    <g transform="translate(352 122)"><circle r="17" fill="${CREAM}" stroke="${INK}" stroke-width="3.5"/>
      <path d="M0 -14 L5 0 L0 14 L-5 0 Z" fill="${CORAL}"/><path d="M-14 0 L0 -5 L14 0 L0 5 Z" fill="${TEAL}"/></g>
  </g>
  ${sunriseWindow(1108, 180, 104, urg)}
  ${shadow(440, 538, 400, 17)}
  <rect x="60" y="420" width="760" height="26" fill="url(#woodGrad)"/>
  <rect x="60" y="420" width="760" height="8" fill="#c98a5a"/>
  <rect x="90" y="446" width="34" height="84" fill="#6e4525"/><rect x="750" y="446" width="34" height="84" fill="#6e4525"/>
  ${shadow(245, 428, 125, 11, 0.25)}
  <rect x="130" y="322" width="230" height="98" rx="12" fill="${TEAL}" stroke="${INK}" stroke-width="6"/>
  <rect x="130" y="322" width="230" height="30" rx="12" fill="#0b5a53"/>
  ${[368, 392].map((y) => `<path d="M140 ${y} Q 245 ${y + 5} 350 ${y}" fill="none" stroke="#0b5a53" stroke-width="3" opacity="0.7"/>`).join('')}
  <rect x="222" y="360" width="46" height="26" rx="6" fill="${GOLD}" stroke="${INK}" stroke-width="4"/>
  ${s.flags.patchTaken ? '' : `<rect x="196" y="296" width="92" height="34" rx="7" fill="#fff8e6" stroke="${TEAL}" stroke-width="4" stroke-dasharray="8 6" transform="rotate(-5 242 313)"/>`}
  ${shadow(640, 428, 105, 12, 0.3)}
  <line x1="640" y1="420" x2="640" y2="356" stroke="${INK}" stroke-width="10"/>
  <path d="M566 420 L714 420" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>
  ${workLantern(s, 640, 238)}
  ${hasOil || s.flags.oilTaken ? `<g opacity="${hasOil ? 1 : 0.55}"><rect x="452" y="336" width="46" height="84" rx="10" fill="${hasOil ? GOLD : '#e9dfc8'}" stroke="${INK}" stroke-width="5"/>
    <rect x="464" y="318" width="22" height="22" fill="${CORAL}" stroke="${INK}" stroke-width="4"/>
    <text x="475" y="390" text-anchor="middle" font-size="17" font-weight="bold" fill="${INK}">OIL</text></g>` : ''}
  ${hasMatches ? `<g transform="rotate(-8 540 392)"><rect x="506" y="374" width="68" height="40" rx="7" fill="${CORAL}" stroke="${INK}" stroke-width="4"/>
    <line x1="522" y1="374" x2="530" y2="352" stroke="#8a5a33" stroke-width="5"/>
    <circle cx="531" cy="350" r="7" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>
    <text x="540" y="400" text-anchor="middle" font-size="14" font-weight="bold" fill="#fff">MATCH</text></g>` : ''}
  ${shadow(1045, 518, 180, 15)}
  <rect x="880" y="392" width="330" height="118" rx="12" fill="url(#woodGrad)" stroke="${INK}" stroke-width="6"/>
  ${[0, 1].map((r) => [0, 1, 2, 3].map((c) => {
    const x = 898 + c * 78, y = 406 + r * 52;
    const gold = r === 0 && c === 2;
    return `<rect x="${x}" y="${y}" width="66" height="42" rx="6" fill="#6e4525" stroke="${INK}" stroke-width="3.5"/>
      <rect x="${x + 7}" y="${y + 9}" width="52" height="30" rx="4" fill="${gold ? GOLD : '#fff8e6'}" stroke="${INK}" stroke-width="3"/>
      <path d="M${x + 7} ${y + 12} L${x + 33} ${y + 28} L${x + 59} ${y + 12}" fill="none" stroke="${INK}" stroke-width="2.5"/>
      ${gold ? `<circle cx="${x + 33}" cy="${y + 29}" r="6" fill="${CORAL}" stroke="${INK}" stroke-width="2.5"/>` : ''}`;
  }).join('')).join('')}
  ${edgeShade()}
  </svg>`;
}

export const ROOM_ART = { sorting: sortingRoom, greenhouse: greenhouseRoom, nook: nookRoom };
export const ROOM_NAMES = { sorting: 'Sorting Room', greenhouse: 'Greenhouse Archive', nook: 'Lantern Nook' };
