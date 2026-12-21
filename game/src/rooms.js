// rooms.js — procedural SVG art for the three rooms and the hero brass door.
// Bright cream / teal / coral / gold on purpose: the anti-dark-dungeon cover.

const INK = '#173f3a';
const CREAM = '#fff3d6';
const TEAL = '#0f766e';
const CORAL = '#f26d4f';
const GOLD = '#f5b921';
const BRASS = '#c98a2d';

function lantern(x, y, s = 1, lit = true) {
  const glow = lit ? `<circle cx="${x}" cy="${y}" r="${46 * s}" fill="#ffd76a" opacity="0.35"/>` : '';
  return `${glow}<line x1="${x}" y1="0" x2="${x}" y2="${y - 34 * s}" stroke="${INK}" stroke-width="3"/>
  <ellipse cx="${x}" cy="${y}" rx="${30 * s}" ry="${36 * s}" fill="${lit ? '#ffb84d' : '#e8dcc0'}" stroke="${CORAL}" stroke-width="4"/>
  <path d="M ${x - 30 * s} ${y} Q ${x} ${y + 14 * s} ${x + 30 * s} ${y}" fill="none" stroke="${CORAL}" stroke-width="3"/>
  <rect x="${x - 12 * s}" y="${y - 42 * s}" width="${24 * s}" height="9" rx="3" fill="${INK}"/>
  <rect x="${x - 12 * s}" y="${y + 34 * s}" width="${24 * s}" height="9" rx="3" fill="${INK}"/>`;
}

function ferry(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-90 30 L90 30 L64 58 L-64 58 Z" fill="${TEAL}" stroke="${INK}" stroke-width="4"/>
    <rect x="-58" y="-16" width="116" height="46" rx="8" fill="${CREAM}" stroke="${INK}" stroke-width="4"/>
    <rect x="-58" y="-34" width="116" height="20" rx="9" fill="${CORAL}" stroke="${INK}" stroke-width="4"/>
    ${[-38, -13, 13, 38].map((dx) => `<rect x="${dx - 8}" y="-4" width="16" height="20" rx="3" fill="${GOLD}" stroke="${INK}" stroke-width="2.5"/>`).join('')}
    <line x1="0" y1="-34" x2="0" y2="-66" stroke="${INK}" stroke-width="4"/>
    <circle cx="0" cy="-72" r="9" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>
    <path d="M-110 70 Q-70 56 -30 70 T50 70 T120 70" fill="none" stroke="#2a9d8f" stroke-width="6" stroke-linecap="round"/>
  </g>`;
}

function sunriseWindow(cx, cy, r) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffe3a3" stroke="${INK}" stroke-width="7"/>
  <clipPath id="win${cx}"><circle cx="${cx}" cy="${cy}" r="${r - 5}"/></clipPath>
  <g clip-path="url(#win${cx})">
    <rect x="${cx - r}" y="${cy - r}" width="${2 * r}" height="${2 * r}" fill="#ffd9a0"/>
    <circle cx="${cx - r * 0.35}" cy="${cy + r * 0.25}" r="${r * 0.42}" fill="#ffb84d"/>
    <rect x="${cx - r}" y="${cy + r * 0.42}" width="${2 * r}" height="${r}" fill="#57b8a6"/>
    ${ferry(cx + r * 0.12, cy + r * 0.28, r / 150)}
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
    ${lit ? `<circle cx="${x}" cy="${y}" r="${52 * s}" fill="#ffd76a" opacity="0.45"/>` : ''}
    <circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${ring}" stroke-width="${6 * s}"/>
    ${sealGlyph(kind, x, y, s)}
    <rect x="${x - pillW / 2}" y="${y + r + 4 * s}" width="${pillW}" height="${26 * s}" rx="${13 * s}" fill="${lit ? GOLD : '#f3ead2'}" stroke="${ring}" stroke-width="${3 * s}"/>
    <text x="${x}" y="${y + r + 23 * s}" text-anchor="middle" font-size="${17 * s}" font-weight="bold" letter-spacing="1" fill="${INK}">${label}</text>
  </g>`;
}

// The hero: great brass door, 3 seal medallions, readable code dial, keyhole.
function brassDoor(s) {
  const open = s.screen === 'escaped';
  const dialButtons = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n, i) => {
    const bx = 716 + (i % 3) * 30, by = 348 + Math.floor(i / 3) * 28;
    return `<rect x="${bx}" y="${by}" width="24" height="24" rx="6" fill="${CREAM}" stroke="${INK}" stroke-width="2.5"/>
      <text x="${bx + 12}" y="${by + 18}" text-anchor="middle" font-size="15" font-weight="bold" fill="${INK}">${n}</text>`;
  }).join('');
  const doorway = open ? `
    <rect x="500" y="86" width="280" height="424" fill="#ffe9b0"/>
    <rect x="500" y="86" width="280" height="120" fill="#fff3d6"/>
    <circle cx="548" cy="262" r="44" fill="#ffb84d"/>
    <rect x="500" y="330" width="280" height="122" fill="#57b8a6"/>
    <path d="M500 356 Q545 344 590 356 T680 356 T780 356" fill="none" stroke="#2a9d8f" stroke-width="5"/>
    ${ferry(642, 368, 0.95)}
    <rect x="500" y="452" width="280" height="58" fill="#8a5a33"/>
    ${[470, 492].map((y) => `<line x1="500" y1="${y}" x2="780" y2="${y}" stroke="#6e4525" stroke-width="5"/>`).join('')}
    <g transform="rotate(-7 566 478)">
      <rect x="530" y="456" width="74" height="46" rx="6" fill="${GOLD}" stroke="${INK}" stroke-width="4"/>
      <path d="M530 460 L567 486 L604 460" fill="none" stroke="${INK}" stroke-width="4"/>
      <circle cx="567" cy="488" r="8" fill="${CORAL}" stroke="${INK}" stroke-width="3"/>
    </g>
    <path d="M500 86 L428 130 L428 510 L500 510 Z" fill="${BRASS}" stroke="${INK}" stroke-width="6"/>
    <path d="M780 86 L852 130 L852 510 L780 510 Z" fill="${BRASS}" stroke="${INK}" stroke-width="6"/>`
    : `<rect x="500" y="86" width="280" height="424" rx="14" fill="${BRASS}" stroke="${INK}" stroke-width="7"/>
    <rect x="522" y="108" width="236" height="380" rx="10" fill="#d99a35" stroke="#8a5a14" stroke-width="4"/>
    <line x1="640" y1="108" x2="640" y2="488" stroke="#8a5a14" stroke-width="5"/>
    ${[150, 240, 420].map((y) => `<circle cx="640" cy="${y}" r="7" fill="#8a5a14"/>`).join('')}
    <circle cx="640" cy="428" r="21" fill="${CREAM}" stroke="${INK}" stroke-width="5"/>
    <circle cx="640" cy="422" r="7" fill="${INK}"/><rect x="636" y="426" width="8" height="16" fill="${INK}"/>
    <rect x="706" y="292" width="108" height="152" rx="12" fill="${TEAL}" stroke="${INK}" stroke-width="5"/>
    <text x="760" y="316" text-anchor="middle" font-size="16" font-weight="bold" fill="${CREAM}">CODE DIAL</text>
    <rect x="716" y="322" width="88" height="18" rx="5" fill="#173f3a"/>
    ${dialButtons}`;
  const seals = open
    ? sealMedallion(556, 148, 'KEY', 'key', s.seals.key, 0.72)
      + sealMedallion(640, 148, 'CODE', 'code', s.seals.code, 0.72)
      + sealMedallion(724, 148, 'LANTERN', 'lantern', s.seals.lantern, 0.72)
    : sealMedallion(556, 200, 'KEY', 'key', s.seals.key)
      + sealMedallion(640, 176, 'CODE', 'code', s.seals.code)
      + sealMedallion(724, 200, 'LANTERN', 'lantern', s.seals.lantern);
  return `<rect x="478" y="64" width="324" height="446" rx="20" fill="${TEAL}" stroke="${INK}" stroke-width="7"/>
    ${doorway}
    ${seals}`;
}

function wallBase(top = '#ffeecb') {
  return `<rect width="1280" height="560" fill="${top}"/>
  <rect y="430" width="1280" height="130" fill="#c98a5a"/>
  ${[455, 490, 525].map((y) => `<line x1="0" y1="${y}" x2="1280" y2="${y}" stroke="#a96f42" stroke-width="4"/>`).join('')}
  <rect y="414" width="1280" height="18" fill="${TEAL}"/>`;
}

export function sortingRoom(s) {
  const clock = s.flags.halfB ? { hour: 6, minute: 45 } : s.clock;
  const hourAngle = ((clock.hour % 12) + clock.minute / 60) * 30;
  const minAngle = clock.minute * 6;
  return `<svg viewBox="0 0 1280 560" role="img" aria-label="Sorting Room with the great brass door">
  ${wallBase()}
  <rect x="330" y="6" width="620" height="52" rx="14" fill="${TEAL}" stroke="${INK}" stroke-width="5"/>
  <text x="640" y="42" text-anchor="middle" font-size="31" font-weight="bold" letter-spacing="2" fill="${CREAM}">PAPER LANTERN POST OFFICE</text>
  ${lantern(300, 96, 0.9)}${lantern(980, 96, 0.9)}
  ${brassDoor(s)}
  ${s.screen === 'escaped' ? '' : `<line x1="452" y1="58" x2="452" y2="64" stroke="${INK}" stroke-width="4"/>
  <line x1="828" y1="58" x2="828" y2="64" stroke="${INK}" stroke-width="4"/>
  <rect x="388" y="62" width="504" height="36" rx="18" fill="#0b5a53" stroke="${INK}" stroke-width="4"/>
  <text x="640" y="87" text-anchor="middle" font-size="21" font-weight="bold" fill="#ffd76a">Open the 3 seals. Catch the dawn ferry.</text>`}
  <circle cx="168" cy="140" r="64" fill="${CREAM}" stroke="${INK}" stroke-width="7"/>
  ${[0, 90, 180, 270].map((a) => `<circle cx="${168 + 50 * Math.sin(a * Math.PI / 180)}" cy="${140 - 50 * Math.cos(a * Math.PI / 180)}" r="5" fill="${INK}"/>`).join('')}
  <line x1="168" y1="140" x2="${168 + 34 * Math.sin(hourAngle * Math.PI / 180)}" y2="${140 - 34 * Math.cos(hourAngle * Math.PI / 180)}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
  <line x1="168" y1="140" x2="${168 + 48 * Math.sin(minAngle * Math.PI / 180)}" y2="${140 - 48 * Math.cos(minAngle * Math.PI / 180)}" stroke="${CORAL}" stroke-width="6" stroke-linecap="round"/>
  <text x="168" y="228" text-anchor="middle" font-size="19" font-weight="bold" fill="${INK}">WALL CLOCK</text>
  <rect x="46" y="248" width="268" height="122" rx="12" fill="${CREAM}" stroke="${INK}" stroke-width="5"/>
  <text x="180" y="282" text-anchor="middle" font-size="21" font-weight="bold" fill="${TEAL}">⛴ DAWN FERRY</text>
  <text x="180" y="330" text-anchor="middle" font-size="46" font-weight="bold" fill="${CORAL}">06:45</text>
  <text x="180" y="358" text-anchor="middle" font-size="16" fill="${INK}">set the clock to sailing time</text>
  <rect x="40" y="392" width="330" height="118" rx="10" fill="#8a5a33" stroke="${INK}" stroke-width="6"/>
  <rect x="40" y="392" width="330" height="24" fill="#a96f42"/>
  <rect x="96" y="430" width="218" height="58" rx="8" fill="${s.flags.drawerOpen ? '#6e4525' : '#a96f42'}" stroke="${INK}" stroke-width="5"/>
  <circle cx="205" cy="459" r="10" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>
  <text x="205" y="412" text-anchor="middle" font-size="18" font-weight="bold" fill="${CREAM}">SORTING DESK</text>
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
  <ellipse cx="330" cy="528" rx="190" ry="30" fill="${CORAL}" stroke="${INK}" stroke-width="5"/>
  <ellipse cx="330" cy="528" rx="140" ry="20" fill="#ffb84d"/>
  <text x="330" y="535" text-anchor="middle" font-size="17" font-weight="bold" fill="${INK}">${s.flags.rugLifted ? 'RUG (lifted)' : 'RUG'}</text>
  ${sunriseWindow(1136, 168, 92)}
  <rect x="884" y="404" width="300" height="106" rx="10" fill="#8a5a33" stroke="${INK}" stroke-width="6"/>
  <rect x="940" y="292" width="188" height="116" rx="14" fill="${TEAL}" stroke="${INK}" stroke-width="6"/>
  <text x="1034" y="322" text-anchor="middle" font-size="20" font-weight="bold" fill="${CREAM}">STAMP PRESS</text>
  ${['☀', '≋', '❧', '★'].map((g, i) => `<circle cx="${972 + i * 42}" cy="360" r="18" fill="${s.flags.halfA ? GOLD : CREAM}" stroke="${INK}" stroke-width="4"/><text x="${972 + i * 42}" y="368" text-anchor="middle" font-size="20" font-weight="bold" fill="${INK}">${g}</text>`).join('')}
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
  </svg>`;
}

export function greenhouseRoom(s) {
  const bloomed = s.flags.bloomed;
  const petals = [['☀', 'sun', 7, 452, 204], ['≋', 'wave', 2, 570, 142], ['❧', 'leaf', 9, 690, 204], ['★', 'star', 4, 570, 278]]
    .map(([g, name, d, x, y]) => `<g>
      <ellipse cx="${x}" cy="${y}" rx="62" ry="52" fill="${bloomed ? '#ff9d8a' : '#9fc5a8'}" stroke="${INK}" stroke-width="5"/>
      ${bloomed ? `<text x="${x}" y="${y + 30}" text-anchor="middle" font-size="56" font-weight="bold" fill="${INK}">${d}</text>
      <text x="${x}" y="${y - 22}" text-anchor="middle" font-size="22" font-weight="bold" fill="${TEAL}">${g} ${name}</text>`
      : `<text x="${x}" y="${y + 10}" text-anchor="middle" font-size="30" fill="${INK}">?</text>`}
    </g>`).join('');
  return `<svg viewBox="0 0 1280 560" role="img" aria-label="Greenhouse Archive with the blooming plant">
  ${wallBase('#e6f4d8')}
  ${[120, 360, 640, 920, 1160].map((x) => `<path d="M ${x - 200} 430 Q ${x} -60 ${x + 200} 430" fill="none" stroke="${TEAL}" stroke-width="7" opacity="0.55"/>`).join('')}
  <rect x="372" y="36" width="400" height="300" rx="16" fill="${bloomed ? '#ffe9b0' : '#b9d8c9'}" stroke="${INK}" stroke-width="7"/>
  ${bloomed
    ? `<circle cx="470" cy="120" r="46" fill="${GOLD}" stroke="#b97e10" stroke-width="5"/>
       ${[420, 540, 660].map((x) => `<path d="M ${x} 60 L ${x + 90} 336 L ${x + 170} 336 L ${x + 70} 60 Z" fill="#ffd76a" opacity="0.4"/>`).join('')}
       <text x="572" y="66" text-anchor="middle" font-size="22" font-weight="bold" fill="${INK}">☀ SUNLIGHT!</text>`
    : [0, 1, 2, 3, 4, 5].map((i) => `<rect x="384" y="${52 + i * 46}" width="376" height="34" rx="8" fill="${TEAL}" stroke="${INK}" stroke-width="3"/>`).join('')}
  <rect x="772" y="262" width="68" height="76" rx="12" fill="#fff3d6" stroke="${INK}" stroke-width="5"/><circle cx="806" cy="300" r="26" fill="${CREAM}" stroke="${INK}" stroke-width="6"/>
  <rect x="794" y="288" width="24" height="24" fill="${INK}"/>
  ${bloomed ? `<line x1="806" y1="300" x2="840" y2="268" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
  <circle cx="806" cy="300" r="9" fill="${GOLD}" stroke="${INK}" stroke-width="4"/>
  <circle cx="844" cy="264" r="12" fill="${CORAL}" stroke="${INK}" stroke-width="4"/>` : ''}
  ${petals}
  <path d="M570 320 Q560 400 570 452" stroke="#2e7d4f" stroke-width="14" fill="none"/>
  <path d="M570 400 Q480 370 452 300 M570 410 Q660 380 690 306" stroke="#2e7d4f" stroke-width="11" fill="none"/>
  <rect x="386" y="316" width="${bloomed ? 196 : 272}" height="32" rx="16" fill="${CREAM}" stroke="${INK}" stroke-width="4"/>
  <text x="${bloomed ? 484 : 522}" y="339" text-anchor="middle" font-size="19" font-weight="bold" fill="${INK}">SHUTTER ${bloomed ? '(open)' : '+ crank socket'}</text>
  <rect x="738" y="344" width="136" height="44" rx="12" fill="${CREAM}" stroke="${INK}" stroke-width="4"/>
  <text x="806" y="364" text-anchor="middle" font-size="15" font-weight="bold" letter-spacing="1" fill="${INK}">CRANK SOCKET</text>
  <text x="806" y="382" text-anchor="middle" font-size="14" font-weight="bold" fill="${bloomed ? TEAL : CORAL}">${bloomed ? 'crank fitted ✓' : 'needs a crank'}</text>
  <path d="M486 452 L654 452 L628 536 L512 536 Z" fill="${CORAL}" stroke="${INK}" stroke-width="6"/>
  <text x="570" y="502" text-anchor="middle" font-size="19" font-weight="bold" fill="#fff">DAWN BLOOM</text>
  <rect x="52" y="170" width="272" height="340" rx="14" fill="#7a4a26" stroke="${INK}" stroke-width="6"/>
  <text x="188" y="212" text-anchor="middle" font-size="24" font-weight="bold" fill="${CREAM}">SEED CABINET</text>
  ${[0, 1, 2].map((r) => [0, 1].map((c) => `<rect x="${76 + c * 128}" y="${232 + r * 88}" width="112" height="72" rx="8" fill="#a96f42" stroke="${INK}" stroke-width="4"/><text x="${132 + c * 128}" y="${274 + r * 88}" text-anchor="middle" font-size="17" font-weight="bold" fill="${CREAM}">${['RICE', 'TEA', 'MELON', 'HERB', 'BEAN', 'ROSE'][r * 2 + c]}</text>`).join('')).join('')}
  <rect x="900" y="150" width="330" height="18" fill="#8a5a33"/>
  <rect x="900" y="300" width="330" height="18" fill="#8a5a33"/>
  ${s.flags.oilTaken ? '' : `<g><rect x="986" y="66" width="44" height="84" rx="10" fill="${GOLD}" stroke="${INK}" stroke-width="5"/><rect x="998" y="48" width="20" height="22" fill="${CORAL}" stroke="${INK}" stroke-width="4"/><text x="1008" y="118" text-anchor="middle" font-size="17" font-weight="bold" fill="${INK}">OIL</text></g>`}
  ${[920, 1060, 1140].map((x, i) => `<rect x="${x}" y="${84 + (i % 2) * 10}" width="58" height="66" rx="6" fill="${[TEAL, CORAL, '#e9dfc8'][i]}" stroke="${INK}" stroke-width="4"/>`).join('')}
  ${[930, 1030, 1130].map((x) => `<path d="M ${x} 300 L ${x + 16} 238 L ${x + 62} 238 L ${x + 78} 300 Z" fill="#57b8a6" stroke="${INK}" stroke-width="4"/>`).join('')}
  <text x="1065" y="348" text-anchor="middle" font-size="18" font-weight="bold" fill="${INK}">lamp oil · pots · labels</text>
  ${lantern(190, 86, 0.85)}${lantern(1090, 430, 0.95)}
  </svg>`;
}

export function nookRoom(s) {
  const lanternGone = s.flags.lanternTaken;
  return `<svg viewBox="0 0 1280 560" role="img" aria-label="Lantern Nook with painting, archive box and lantern stand">
  ${wallBase('#ffe7cf')}
  ${lantern(470, 92, 0.9)}${lantern(820, 92, 0.9)}
  <rect x="70" y="70" width="330" height="240" rx="10" fill="${BRASS}" stroke="${INK}" stroke-width="7" transform="rotate(${s.flags.matchesTaken ? -3 : 0} 235 190)"/>
  <rect x="92" y="92" width="286" height="196" fill="#ffd9a0"/>
  <circle cx="170" cy="160" r="36" fill="#ffb84d"/>
  <rect x="92" y="212" width="286" height="76" fill="#57b8a6"/>
  ${ferry(255, 196, 0.72)}
  <text x="235" y="342" text-anchor="middle" font-size="20" font-weight="bold" fill="${INK}">PAINTING ${s.flags.matchesTaken ? '(tilted)' : '— something rattles…'}</text>
  ${sunriseWindow(1108, 180, 104)}
  <text x="1108" y="318" text-anchor="middle" font-size="19" font-weight="bold" fill="${INK}">DOCK WINDOW</text>
  <rect x="60" y="420" width="700" height="26" fill="#8a5a33"/>
  <rect x="90" y="446" width="34" height="84" fill="#6e4525"/><rect x="690" y="446" width="34" height="84" fill="#6e4525"/>
  <text x="410" y="406" text-anchor="middle" font-size="20" font-weight="bold" fill="${INK}">WORKBENCH</text>
  <rect x="150" y="322" width="220" height="98" rx="12" fill="${TEAL}" stroke="${INK}" stroke-width="6"/>
  <rect x="150" y="322" width="220" height="30" rx="12" fill="#0b5a53"/>
  <text x="260" y="384" text-anchor="middle" font-size="21" font-weight="bold" fill="${CREAM}">ARCHIVE BOX</text>
  <line x1="620" y1="420" x2="620" y2="300" stroke="${INK}" stroke-width="9"/>
  <path d="M560 420 L680 420" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
  ${lanternGone
    ? `<text x="620" y="282" text-anchor="middle" font-size="19" font-weight="bold" fill="${INK}">LANTERN STAND</text>`
    : `<ellipse cx="620" cy="238" rx="58" ry="66" fill="#f3ead2" stroke="${CORAL}" stroke-width="6"/>
       <path d="M588 196 L640 268 L612 282 L578 222 Z" fill="#fff" stroke="${INK}" stroke-width="3"/>
       <text x="620" y="246" text-anchor="middle" font-size="18" font-weight="bold" fill="${CORAL}">TORN</text>
       <text x="620" y="338" text-anchor="middle" font-size="19" font-weight="bold" fill="${INK}">TORN LANTERN</text>`}
  <rect x="880" y="392" width="330" height="118" rx="12" fill="#8a5a33" stroke="${INK}" stroke-width="6"/>
  ${[0, 1, 2, 3].map((i) => `<rect x="${904 + i * 76}" y="416" width="62" height="70" rx="6" fill="${[CORAL, GOLD, TEAL, CREAM][i]}" stroke="${INK}" stroke-width="4"/>`).join('')}
  <text x="1045" y="382" text-anchor="middle" font-size="19" font-weight="bold" fill="${INK}">PARCEL SHELF</text>
  </svg>`;
}

export const ROOM_ART = { sorting: sortingRoom, greenhouse: greenhouseRoom, nook: nookRoom };
export const ROOM_NAMES = { sorting: 'Sorting Room', greenhouse: 'Greenhouse Archive', nook: 'Lantern Nook' };
