// shots.js — screenshot states, each built by really playing the puzzle chain.
// Timer is paused in shot mode so the four frames reconcile as one honest run:
// 11:24 cover → 08:47 greenhouse → 07:05 dial → 03:18 escaped, hints 1 throughout.
import { clickHotspot, clickItem, createState, pressDial, pressStamp, setClock, useHint } from './state.js';

function play(s, steps) {
  for (const step of steps) {
    const [kind, arg] = step;
    if (kind === 'hotspot') clickHotspot(s, arg);
    else if (kind === 'item') clickItem(s, arg);
    else if (kind === 'stamp') pressStamp(s, arg);
    else if (kind === 'dial') pressDial(s, arg);
    else if (kind === 'room') s.room = arg;
    else if (kind === 'clock645') { s.clock = { hour: 6, minute: 45 }; setClock(s); }
  }
  return s;
}

const OPENER = [
  ['hotspot', 'rug'], ['item', 'ironKey'], ['hotspot', 'drawer'],
];
const KEY_SEAL = [
  ['hotspot', 'stampPress'], ['stamp', 'sun'], ['stamp', 'wave'], ['stamp', 'leaf'], ['stamp', 'star'],
  ['hotspot', 'clock'], ['clock645'],
  ['item', 'halfA'], ['item', 'halfB'], ['item', 'greatKey'], ['hotspot', 'door'],
];
const CODE_CLUE = [
  ['room', 'greenhouse'], ['item', 'magnifier'], ['hotspot', 'seedCabinet'],
  ['item', 'crank'], ['hotspot', 'shutter'],
];
const FINISH = [
  ['room', 'sorting'], ['hotspot', 'doorDial'],
  ['dial', '7'], ['dial', '2'], ['dial', '9'], ['dial', '4'], ['dial', 'enter'],
  ['room', 'nook'], ['hotspot', 'painting'], ['hotspot', 'archiveBox'], ['hotspot', 'lanternStand'],
  ['room', 'greenhouse'], ['hotspot', 'oilShelf'],
  ['item', 'patch'], ['item', 'tornLantern'],
  ['item', 'oil'], ['item', 'mendedLantern'],
  ['item', 'matches'], ['item', 'oiledLantern'],
  ['room', 'sorting'], ['hotspot', 'door'],
];

export function shotState(name) {
  const s = createState();
  s.screen = 'play';
  useHint(s); // one honest hint early; every later frame keeps hints = 1
  play(s, OPENER);
  if (name === 'cover') {
    s.timeLeft = 684; // 11:24
    s.message = 'Magnifier and stamp album found: sun → wave → leaf → star.';
    return s;
  }
  play(s, KEY_SEAL);
  play(s, CODE_CLUE);
  if (name === 'greenhouse') {
    s.timeLeft = 527; // 08:47
    s.message = 'Sunlight floods in — the plant blooms: sun 7, wave 2, leaf 9, star 4!';
    return s;
  }
  if (name === 'dial') {
    play(s, [['room', 'sorting'], ['hotspot', 'doorDial'], ['dial', '7'], ['dial', '2']]);
    s.timeLeft = 425; // 07:05
    s.message = 'Dial: 7-2 … petal digits from the notebook, in album order.';
    return s;
  }
  if (name === 'escape') {
    play(s, FINISH);
    s.timeLeft = 198; // 03:18 left, 1 hint → Grade A
    s.message = 'The great brass door swings open onto the sunrise dock!';
    return s;
  }
  return null;
}
