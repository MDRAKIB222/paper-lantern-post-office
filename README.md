# Paper Lantern Post Office

[![make.fun competition](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/c/best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/MDRAKIB222/paper-lantern-post-office/rank.svg)](https://make.fun/c/best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/MDRAKIB222/paper-lantern-post-office/reward.svg)](https://make.fun/c/best-escape-room-game-20261221-1600)

A bright dawn escape room for [make.fun](https://make.fun). You are locked in a
sunlit riverside post office. The ferry leaves in 12 minutes — open the great
brass door's three seals (**KEY · CODE · LANTERN**) and deliver the golden letter.

## Play

Open `game/index.html` in a desktop browser, or run `node serve.ts` and visit
the local address it prints. No network, no build step, no external assets:
all art is procedural SVG, all sound is procedural WebAudio.

- 3 rooms (Sorting Room, Greenhouse Archive, Lantern Nook), 8 locks, one door.
- Mouse + keyboard: 1/2/3 rooms, N notebook, H hint, Esc pause, hold Space to
  reveal hotspots, Tab + Enter everywhere.
- Every clue is written into the notebook; hints come in three tiers.

## Layout

- `game/src/state.js` — pure puzzle logic (testable in Node)
- `game/src/rooms.js` — procedural SVG room art and the hero brass door
- `game/src/render.js` — tracker, timer, hotspots, panels, overlays
- `game/src/inventory.js` — labelled inventory bar and item icons
- `game/src/audio.js` — procedural WebAudio sounds
- `game/src/shots.js` — screenshot states, each reached by really playing
- `game/src/main.js` — input, keyboard, ferry countdown, best score

MIT licensed; see `LICENSE`.
