# LANTERN TWINS — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/tululo12/lantern-twins-entry/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/tululo12/lantern-twins-entry/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard)

A lantern festival at golden dusk, painted twice — with seven giant
differences hiding between the twin panels. A red lantern turns blue, the
crescent moon fills out, a koi vanishes from the lake. Spot them all before
the clock runs out.

![LANTERN TWINS cover](screenshots/01-cover.jpg)

## How to play

- Click or tap a difference on **either** panel — a green ring marks it on both.
- 7 differences per level, 3 levels (Golden Dusk, Magenta Night, Teal Dawn),
  drawn from a pool of 18 giant difference types.
- 90 seconds and 3 hearts per level. A wrong click costs a heart.
- `H` = hint (−60 points, pulsing ring), `R` = restart, `Enter` = start / next.
- +100 per find, +2 per second left when a level clears. Score carries over.

## The scene

Layered sunset sky with early stars and fireworks, three mountain ridges, a
lit pagoda, five detailed market stalls, blossom trees, sagging lantern
strings, a crowd on the shore path, an arched bridge, a lantern boat and a
giant koi — all drawn in code on a 1024×640 canvas. No external assets, no
network calls.

## Run it

Open `game/index.html` in any browser (or serve the folder statically).
Screenshot presets: `game/index.html?shot=cover|play|victory|defeat` — each is
reached through real clicks and timer ticks in `game/src/shots.js`.

## Layout

- `game/src/data.js` — palettes, 18-type difference pool, 3 levels
- `game/src/logic.js` — pure game state (clicks, hearts, timer, hint, score)
- `game/src/render.js` — the layered festival scene
- `game/src/hud.js` — HUD, rings, cover/victory/defeat screens
- `game/src/input.js`, `shots.js`, `main.js` — input, presets, bootstrap
- `main.ts` — deterministic packaging into the output directory
- `shots.json` + `screenshots/` — 1024×640 preset captures

MIT licensed. Built for the make.fun spot-the-difference bounty.
