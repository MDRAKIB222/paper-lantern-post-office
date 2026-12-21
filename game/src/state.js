// state.js — pure puzzle logic for Paper Lantern Post Office (no DOM, testable in Node).
// Every lock, item, clue, hint and grade lives here; render.js only draws this state.

export const START_SECONDS = 720; // 12:00 until the dawn ferry leaves
export const STAMP_ORDER = ['sun', 'wave', 'leaf', 'star'];
export const PETAL_DIGITS = { sun: 7, wave: 2, leaf: 9, star: 4 };
export const DOOR_CODE = '7294';
export const FERRY_TIME = { hour: 6, minute: 45 };

export const ITEMS = {
  goldenLetter: { name: 'Golden Letter', blurb: 'Deliver this to the dawn ferry.' },
  ironKey: { name: 'Small Iron Key', blurb: 'It fits a small drawer lock.' },
  magnifier: { name: 'Magnifier', blurb: 'Reads tiny labels and faint print.' },
  halfA: { name: 'Brass Key Half A', blurb: 'The bow of a great key. It needs its other half.' },
  halfB: { name: 'Brass Key Half B', blurb: 'The teeth of a great key. It needs its other half.' },
  greatKey: { name: 'Great Brass Key', blurb: 'It fits the great brass door.' },
  crank: { name: 'Crank Handle', blurb: 'It fits a square shutter socket.' },
  oil: { name: 'Lamp Oil', blurb: 'Clear oil for a paper lantern.' },
  matches: { name: 'Matches', blurb: 'A dry box of matches.' },
  patch: { name: 'Rice-Paper Patch', blurb: 'It can mend torn lantern paper.' },
  tornLantern: { name: 'Torn Lantern', blurb: 'A paper lantern with a torn side.' },
  mendedLantern: { name: 'Mended Lantern', blurb: 'Whole again, but dry and unlit.' },
  oiledLantern: { name: 'Oiled Lantern', blurb: 'Filled with oil. It only needs a flame.' },
  litLantern: { name: 'Lit Lantern', blurb: 'Warm dawn light in your hand.' },
};

export function createState() {
  return {
    screen: 'title', // title | play | pause | escaped | timeout
    room: 'sorting', // sorting | greenhouse | nook
    timeLeft: START_SECONDS,
    hintsUsed: 0,
    hintTier: {}, // lockId -> tiers revealed
    inventory: ['goldenLetter'],
    selected: null,
    seals: { key: false, code: false, lantern: false },
    flags: {},
    notebook: [],
    stampSeq: [],
    dialEntry: '',
    clock: { hour: 5, minute: 10 },
    panel: null, // stamp | clock | dial | notebook | hint | howto
    message: 'Open the 3 seals. Catch the dawn ferry.',
    touched: {},
    best: null,
  };
}

const has = (s, id) => s.inventory.includes(id);
function give(s, id) { if (!has(s, id)) s.inventory.push(id); }
function take(s, id) { s.inventory = s.inventory.filter((x) => x !== id); if (s.selected === id) s.selected = null; }
function note(s, text) { if (!s.notebook.includes(text)) s.notebook.push(text); }
function done(s, message, sound = 'click') { return { ok: true, message, sound }; }
function fail(message, sound = 'thud') { return { ok: false, message, sound }; }

export function sealsLit(s) { return [s.seals.key, s.seals.code, s.seals.lantern].filter(Boolean).length; }

export function gradeFor(timeLeft, hintsUsed) {
  const score = timeLeft - hintsUsed * 30;
  if (score >= 300) return 'S';
  if (score >= 150) return 'A';
  if (score >= 60) return 'B';
  return 'C';
}

export function formatTime(seconds) {
  const t = Math.max(0, Math.ceil(seconds));
  return String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0');
}

// The one-line objective always names the next fair step, never a hidden one.
export function objective(s) {
  const f = s.flags;
  if (s.screen === 'escaped') return 'The golden letter is on its way!';
  if (sealsLit(s) === 3) return 'All 3 seals are gold — open the great brass door!';
  if (!f.rugLifted) return 'Look around the Sorting Room. Something is hidden in plain sight.';
  if (!f.drawerOpen) return 'Use the Small Iron Key on the desk drawer.';
  if (!s.seals.key && !f.halfA) return 'KEY seal: work the stamp press in the album order.';
  if (!s.seals.key && !f.halfB) return 'KEY seal: set the wall clock to sailing time.';
  if (!s.seals.key && !has(s, 'greatKey')) return 'KEY seal: join the two brass key halves.';
  if (!s.seals.key) return 'KEY seal: use the Great Brass Key on the door.';
  if (!s.seals.code && !f.crankTaken) return 'CODE seal: read the seed cabinet label with the Magnifier.';
  if (!s.seals.code && !f.bloomed) return 'CODE seal: crank the greenhouse shutter open to the sun.';
  if (!s.seals.code) return 'CODE seal: enter the petal digits on the door dial.';
  if (!s.seals.lantern && !f.matchesTaken) return 'LANTERN seal: something rattles behind the painting.';
  if (!s.seals.lantern && !has(s, 'patch') && !has(s, 'mendedLantern') && !has(s, 'oiledLantern')) return 'LANTERN seal: find a rice-paper patch in the archive box.';
  if (!s.seals.lantern && !has(s, 'mendedLantern') && !has(s, 'oiledLantern')) return 'LANTERN seal: mend the torn lantern with the patch.';
  if (!s.seals.lantern && !has(s, 'oil') && !has(s, 'oiledLantern')) return 'LANTERN seal: fetch lamp oil from the greenhouse shelf.';
  if (!s.seals.lantern && !has(s, 'oiledLantern')) return 'LANTERN seal: fill the mended lantern with oil.';
  if (!s.seals.lantern) return 'LANTERN seal: light the lantern with a match.';
  return 'Open the 3 seals. Catch the dawn ferry.';
}

// Which lock a hint should talk about right now.
export function currentLock(s) {
  const f = s.flags;
  if (!f.rugLifted) return 'rug';
  if (!f.drawerOpen) return 'drawer';
  if (!f.halfA) return 'stamp';
  if (!f.halfB) return 'clock';
  if (!s.seals.key) return 'greatKey';
  if (!f.crankTaken) return 'cabinet';
  if (!f.bloomed) return 'shutter';
  if (!s.seals.code) return 'dial';
  if (!f.matchesTaken) return 'painting';
  if (!has(s, 'mendedLantern') && !has(s, 'oiledLantern') && !s.seals.lantern) return 'mend';
  if (!s.seals.lantern) return 'light';
  return 'door';
}

export const HINTS = {
  rug: ['A corner of the rug is curled up.', 'Postmasters hide spare keys under rugs.', 'Click the rug to lift it and take the Small Iron Key.'],
  drawer: ['The desk drawer has a small iron lock.', 'Your Small Iron Key matches it.', 'Select the Small Iron Key, then click the desk drawer.'],
  stamp: ['The stamp album shows four shapes in a row.', 'Sun, wave, leaf, star — the press wants that order.', 'On the stamp press press: sun, then wave, then leaf, then star.'],
  clock: ['The timetable board names the sailing time.', 'The clock note says: set me to sailing time.', 'Set the wall clock to 6:45, then press Set the clock.'],
  greatKey: ['Two halves make one great key.', 'Click one half in your inventory, then the other.', 'Join Half A and Half B, then use the Great Brass Key on the door.'],
  cabinet: ['The seed cabinet label is printed very small.', 'Your Magnifier can read tiny print.', 'Select the Magnifier, then click the seed cabinet in the Greenhouse.'],
  shutter: ['The big plant is waiting for sunlight.', 'The crank fits the shutter socket beside it.', 'Select the Crank Handle, then click the shutter socket.'],
  dial: ['Each bloomed petal shows a shape and a digit.', 'Read them in album order: sun, wave, leaf, star.', 'Enter 7-2-9-4 on the door dial.'],
  painting: ['Something rattles behind the painting.', 'Tilt it and look behind the frame.', 'Click the painting in the Lantern Nook to take the Matches.'],
  mend: ['The torn lantern needs new paper.', 'The archive box holds a rice-paper patch.', 'Take the patch and the torn lantern, then click one, then the other.'],
  light: ['A lantern needs oil before flame.', 'Oil sits on the greenhouse shelf; matches light it.', 'Use Lamp Oil on the mended lantern, then use Matches on it.'],
  door: ['All three seals are gold.', 'The Great Brass Key turns now.', 'Click the great brass door to escape.'],
};

export function useHint(s) {
  const lock = currentLock(s);
  const tier = Math.min(3, (s.hintTier[lock] || 0) + 1);
  if (tier > (s.hintTier[lock] || 0)) { s.hintTier[lock] = tier; s.hintsUsed += 1; }
  return { lock, tier, text: HINTS[lock][tier - 1] };
}

// Combine two inventory items; returns a result or null when they do not join.
export function combineItems(s, a, b) {
  const pair = [a, b].sort().join('+');
  if (pair === 'halfA+halfB') {
    take(s, 'halfA'); take(s, 'halfB'); give(s, 'greatKey');
    return done('Click! The halves join into the Great Brass Key.', 'clunk');
  }
  if (pair === 'patch+tornLantern') {
    take(s, 'patch'); take(s, 'tornLantern'); give(s, 'mendedLantern');
    return done('The rice-paper patch mends the lantern, neat as new.', 'rustle');
  }
  if (pair === 'mendedLantern+oil') {
    take(s, 'oil'); take(s, 'mendedLantern'); give(s, 'oiledLantern');
    return done('You fill the lantern with clear oil.', 'rustle');
  }
  if (pair === 'matches+oiledLantern') {
    take(s, 'oiledLantern'); give(s, 'litLantern'); s.seals.lantern = true;
    return done('Whoosh — the lantern blooms with light. LANTERN seal is gold!', 'whoosh');
  }
  if (pair === 'matches+mendedLantern') return fail('The lantern is dry. It needs oil before a flame.');
  if (pair === 'oil+tornLantern') return fail('Oil would leak through the torn paper. Mend it first.');
  return null;
}

// Clicking an inventory item: select it, or combine with the selected one.
export function clickItem(s, id) {
  if (!has(s, id)) return fail('You do not have that.');
  if (s.selected && s.selected !== id) {
    const joined = combineItems(s, s.selected, id);
    if (joined) { if (joined.ok) s.selected = null; return joined; }
    s.selected = id;
    return done('Use ' + ITEMS[id].name + ' on…', 'click');
  }
  s.selected = s.selected === id ? null : id;
  return done(s.selected ? 'Use ' + ITEMS[id].name + ' on…' : ITEMS[id].blurb, 'click');
}

const WRONG = {
  drawer: 'That does not fit the drawer lock. It wants a small iron key.',
  door: 'The door does not move. Its seals are still dark.',
  cabinet: 'The tiny label is unreadable with bare eyes.',
  shutter: 'The shutter socket is square. It wants a crank handle.',
  lanternStand: 'That will not light the lantern.',
};

// One entry point for every hotspot click in the three rooms.
export function clickHotspot(s, id) {
  const f = s.flags;
  s.touched[id] = true;
  const sel = s.selected;
  switch (id) {
    case 'rug':
      if (f.rugLifted) return done('The rug is lifted. Nothing else hides here.');
      f.rugLifted = true; give(s, 'ironKey');
      return done('Under the rug: a Small Iron Key!', 'chime');
    case 'drawer':
      if (f.drawerOpen) return done('The drawer holds stamp albums and string.');
      if (sel !== 'ironKey') return fail(f.rugLifted ? WRONG.drawer : 'The desk drawer is locked with a small iron lock.');
      f.drawerOpen = true; give(s, 'magnifier');
      note(s, 'Stamp album order: sun → wave → leaf → star');
      s.selected = null;
      return done('Inside: a Magnifier and a stamp album — sun → wave → leaf → star.', 'clunk');
    case 'timetable':
      note(s, 'Dawn ferry sails at 06:45');
      return done('Timetable: “Dawn ferry sails 06:45. Set the clock to sailing time.”');
    case 'stampPress':
      if (!f.drawerOpen) return fail('Four shape buttons, but in what order? A clue must say.');
      if (f.halfA) return done('The stamp press drawer is empty now.');
      s.panel = 'stamp'; s.stampSeq = [];
      return done('Stamp press: press the four shapes in album order.');
    case 'clock':
      if (f.halfB) return done('The clock keeps 6:45, sailing time.');
      s.panel = 'clock';
      return done('Wall clock. A note: “Set me to sailing time.”');
    case 'doorDial':
      if (s.seals.code) return done('The CODE seal already glows gold.');
      s.panel = 'dial'; s.dialEntry = '';
      return done('Door dial: enter the four petal digits.');
    case 'door': {
      if (sealsLit(s) === 3) {
        s.screen = 'escaped'; s.panel = null;
        return done('The great brass door swings open onto the sunrise dock!', 'chime');
      }
      if (sel === 'greatKey' && !s.seals.key) {
        s.seals.key = true; s.selected = null;
        return done('The Great Brass Key turns. KEY seal is gold!', 'clunk');
      }
      if (s.seals.key) return fail('KEY is gold. The door still needs ' + (s.seals.code ? 'the LANTERN seal.' : 'the CODE seal.'));
      return fail(WRONG.door);
    }
    case 'seedCabinet':
      if (f.crankTaken) return done('Seed packets, sorted by season.');
      if (sel !== 'magnifier') return fail(WRONG.cabinet);
      f.crankTaken = true; give(s, 'crank'); s.selected = null;
      return done('The label reads “crank inside”. You take the Crank Handle.', 'chime');
    case 'shutter':
      if (f.bloomed) return done('Sunlight pours over the bloomed plant.');
      if (sel !== 'crank') return fail(WRONG.shutter);
      f.bloomed = true; s.selected = null;
      note(s, 'Petal digits: sun 7 · wave 2 · leaf 9 · star 4');
      return done('Sunlight floods in — the plant blooms: sun 7, wave 2, leaf 9, star 4!', 'chime');
    case 'plant':
      if (!f.bloomed) return done('A big bud, still closed. It is waiting for sunlight.');
      return done('Four petals: sun 7 · wave 2 · leaf 9 · star 4.');
    case 'oilShelf':
      if (f.oilTaken) return done('The shelf holds twine and labels.');
      f.oilTaken = true; give(s, 'oil');
      return done('You take the bottle of Lamp Oil.', 'chime');
    case 'painting':
      if (f.matchesTaken) return done('Behind the painting: dust, and a ferry sketch.');
      f.matchesTaken = true; give(s, 'matches');
      return done('The painting tilts — a box of Matches was hidden behind it!', 'chime');
    case 'archiveBox':
      if (f.patchTaken) return done('The archive box holds old ferry tickets.');
      f.patchTaken = true; give(s, 'patch');
      return done('Inside the archive box: a Rice-Paper Patch.', 'chime');
    case 'lanternStand':
      if (f.lanternTaken) return done('The stand waits for a lit lantern.');
      f.lanternTaken = true; give(s, 'tornLantern');
      return done('You take the Torn Lantern. One side is ripped.', 'rustle');
    case 'ferryWindow':
      return done('Through the glass: the dawn ferry, lanterns lit, waiting.');
    default:
      return fail('Nothing happens.');
  }
}

export function pressStamp(s, shape) {
  if (s.flags.halfA) return done('The press drawer is already open.');
  const want = STAMP_ORDER[s.stampSeq.length];
  if (shape !== want) {
    s.stampSeq = [];
    return fail('Thump — wrong shape. The press resets. Album order: sun → wave → leaf → star.', 'thump');
  }
  s.stampSeq.push(shape);
  if (s.stampSeq.length < 4) return done('Stamp ' + s.stampSeq.length + ' of 4 lands clean.', 'thump');
  s.flags.halfA = true; give(s, 'halfA'); s.panel = null;
  note(s, 'Press note: “the clock keeps the other half”');
  return done('The press drawer pops open: Brass Key Half A! A note: “the clock keeps the other half.”', 'clunk');
}

export function adjustClock(s, field, delta) {
  if (field === 'hour') s.clock.hour = ((s.clock.hour - 1 + delta + 12) % 12) + 1;
  else s.clock.minute = (s.clock.minute + delta + 60) % 60;
  return done('Clock hands: ' + s.clock.hour + ':' + String(s.clock.minute).padStart(2, '0') + '.', 'click');
}

export function setClock(s) {
  if (s.clock.hour === FERRY_TIME.hour && s.clock.minute === FERRY_TIME.minute) {
    s.flags.halfB = true; give(s, 'halfB'); s.panel = null;
    return done('Honk! A tiny ferry horn — a compartment opens: Brass Key Half B!', 'chime');
  }
  return fail('Tick… nothing opens. The timetable names the sailing time.', 'thud');
}

export function pressDial(s, digit) {
  if (s.seals.code) return done('The CODE seal already glows gold.');
  if (digit === 'clear') { s.dialEntry = ''; return done('Dial cleared.'); }
  if (digit === 'enter') {
    if (s.dialEntry === DOOR_CODE) {
      s.seals.code = true; s.panel = null; s.dialEntry = '';
      return done('Clunk-chime! The CODE seal lights gold.', 'chime');
    }
    s.dialEntry = '';
    return fail('Buzz — wrong code. The dial clears. Petals: sun 7 · wave 2 · leaf 9 · star 4.', 'thud');
  }
  if (s.dialEntry.length < 4) s.dialEntry += digit;
  return done('Dial: ' + s.dialEntry.split('').join('-') + (s.dialEntry.length < 4 ? ' …' : ' — press Enter.'), 'click');
}

// Advance the ferry countdown; returns true on the tick the ferry leaves.
export function tick(s, seconds = 1) {
  if (s.screen !== 'play') return false;
  s.timeLeft -= seconds;
  if (s.timeLeft <= 0) { s.timeLeft = 0; s.screen = 'timeout'; s.panel = null; return true; }
  return false;
}

export function startRun(s) {
  const best = s.best;
  Object.assign(s, createState());
  s.best = best;
  s.screen = 'play';
  return s;
}
