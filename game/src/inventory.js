// inventory.js — big labelled inventory bar with drawn SVG item icons.
import { ITEMS } from './state.js';

const ICONS = {
  goldenLetter: '<rect x="8" y="22" width="64" height="42" rx="6" fill="#f5b921" stroke="#173f3a" stroke-width="4"/><path d="M10 26 L40 48 L70 26" fill="none" stroke="#173f3a" stroke-width="4"/><circle cx="40" cy="50" r="8" fill="#f26d4f" stroke="#173f3a" stroke-width="3"/>',
  ironKey: '<circle cx="26" cy="40" r="16" fill="none" stroke="#5b6b73" stroke-width="8"/><line x1="38" y1="40" x2="70" y2="40" stroke="#5b6b73" stroke-width="8"/><line x1="60" y1="40" x2="60" y2="56" stroke="#5b6b73" stroke-width="7"/><line x1="70" y1="40" x2="70" y2="60" stroke="#5b6b73" stroke-width="7"/>',
  magnifier: '<circle cx="34" cy="34" r="22" fill="#bfe8e0" stroke="#173f3a" stroke-width="6"/><line x1="50" y1="50" x2="72" y2="72" stroke="#8a5a33" stroke-width="10" stroke-linecap="round"/><path d="M24 28 Q34 18 44 28" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
  halfA: '<circle cx="28" cy="40" r="17" fill="none" stroke="#c98a2d" stroke-width="9"/><line x1="42" y1="40" x2="64" y2="40" stroke="#c98a2d" stroke-width="9"/><path d="M64 28 L74 40 L64 52" fill="none" stroke="#f26d4f" stroke-width="5"/>',
  halfB: '<line x1="14" y1="40" x2="58" y2="40" stroke="#c98a2d" stroke-width="9"/><line x1="46" y1="40" x2="46" y2="58" stroke="#c98a2d" stroke-width="8"/><line x1="58" y1="40" x2="58" y2="64" stroke="#c98a2d" stroke-width="8"/><path d="M16 28 L6 40 L16 52" fill="none" stroke="#f26d4f" stroke-width="5"/>',
  greatKey: '<circle cx="24" cy="40" r="16" fill="none" stroke="#c98a2d" stroke-width="9"/><line x1="37" y1="40" x2="72" y2="40" stroke="#c98a2d" stroke-width="9"/><line x1="60" y1="40" x2="60" y2="57" stroke="#c98a2d" stroke-width="8"/><line x1="71" y1="40" x2="71" y2="62" stroke="#c98a2d" stroke-width="8"/><circle cx="24" cy="40" r="5" fill="#f5b921"/>',
  crank: '<circle cx="26" cy="54" r="13" fill="#fff3d6" stroke="#173f3a" stroke-width="5"/><path d="M26 54 L26 26 L56 26" fill="none" stroke="#5b6b73" stroke-width="9" stroke-linecap="round"/><rect x="52" y="16" width="20" height="20" rx="5" fill="#f26d4f" stroke="#173f3a" stroke-width="4"/>',
  oil: '<rect x="26" y="24" width="28" height="48" rx="9" fill="#f5b921" stroke="#173f3a" stroke-width="4"/><rect x="33" y="10" width="14" height="16" fill="#f26d4f" stroke="#173f3a" stroke-width="3"/><text x="40" y="56" text-anchor="middle" font-size="15" font-weight="bold" fill="#173f3a">OIL</text>',
  matches: '<rect x="14" y="26" width="52" height="34" rx="6" fill="#f26d4f" stroke="#173f3a" stroke-width="4"/><line x1="24" y1="26" x2="30" y2="10" stroke="#8a5a33" stroke-width="5"/><circle cx="31" cy="9" r="6" fill="#f5b921" stroke="#173f3a" stroke-width="3"/><text x="40" y="50" text-anchor="middle" font-size="13" font-weight="bold" fill="#fff">MATCH</text>',
  patch: '<rect x="16" y="16" width="48" height="48" rx="8" fill="#fff8e6" stroke="#0f766e" stroke-width="4" stroke-dasharray="7 5"/><path d="M28 40 Q40 28 52 40 Q40 52 28 40" fill="none" stroke="#f26d4f" stroke-width="4"/>',
  tornLantern: '<ellipse cx="40" cy="42" rx="24" ry="30" fill="#f3ead2" stroke="#f26d4f" stroke-width="5"/><path d="M30 24 L48 56 L38 62 L26 38 Z" fill="#fff" stroke="#173f3a" stroke-width="3"/><rect x="30" y="8" width="20" height="8" fill="#173f3a"/>',
  mendedLantern: '<ellipse cx="40" cy="42" rx="24" ry="30" fill="#ffe9b0" stroke="#f26d4f" stroke-width="5"/><rect x="28" y="32" width="24" height="20" rx="4" fill="#fff8e6" stroke="#0f766e" stroke-width="3" stroke-dasharray="5 4"/><rect x="30" y="8" width="20" height="8" fill="#173f3a"/>',
  oiledLantern: '<ellipse cx="40" cy="42" rx="24" ry="30" fill="#ffd76a" stroke="#f26d4f" stroke-width="5"/><path d="M18 52 Q40 62 62 52 L62 60 Q40 72 18 60 Z" fill="#f5b921" opacity="0.8"/><rect x="30" y="8" width="20" height="8" fill="#173f3a"/>',
  litLantern: '<circle cx="40" cy="42" r="36" fill="#ffd76a" opacity="0.45"/><ellipse cx="40" cy="42" rx="24" ry="30" fill="#ffb84d" stroke="#f26d4f" stroke-width="5"/><path d="M40 26 Q50 40 40 54 Q30 40 40 26" fill="#fff3d6"/><rect x="30" y="8" width="20" height="8" fill="#173f3a"/>',
};

export function itemIcon(id) {
  return `<svg viewBox="0 0 80 80" aria-hidden="true">${ICONS[id] || ''}</svg>`;
}

// Items whose job is done stay visible as proof, greyed and tagged "used":
// the iron key after the drawer, the crank once fitted, the great key once turned.
function isUsed(s, id) {
  if (id === 'ironKey') return Boolean(s.flags.drawerOpen);
  if (id === 'crank') return Boolean(s.flags.bloomed);
  if (id === 'greatKey') return Boolean(s.seals.key);
  return false;
}

// Bottom bar: every item is a real button with icon + name; selected one is labelled.
export function inventoryBar(s) {
  const slots = s.inventory.map((id) => {
    const used = isUsed(s, id);
    return `
    <button type="button" class="inv-item${s.selected === id ? ' selected' : ''}${used ? ' used' : ''}" data-item="${id}"
      aria-pressed="${s.selected === id}" aria-label="${ITEMS[id].name}${used ? ' (used)' : ''}. ${ITEMS[id].blurb}">
      ${itemIcon(id)}<span>${ITEMS[id].name}${used ? ' ✓ used' : ''}</span>
    </button>`;
  }).join('');
  const prompt = s.selected
    ? `<div class="inv-prompt">Use <b>${ITEMS[s.selected].name}</b> on… <small>(click a place or another item)</small></div>`
    : `<div class="inv-prompt">Inventory — click an item, then click where to use it.</div>`;
  return `${prompt}<div class="inv-row">${slots}</div>`;
}
