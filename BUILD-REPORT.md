# Neon Tide Surfer build report

Built the original Canvas 2D arcade game and its Node packaging scripts. The game uses no external runtime assets or network references. The make.fun vendor file was left unchanged; its SHA-256 matches the required value.

## Files and line counts

| File | Lines |
| --- | ---: |
| game/index.html | 27 |
| game/style.css | 7 |
| game/src/audio.js | 18 |
| game/src/config.js | 9 |
| game/src/hud.js | 49 |
| game/src/input.js | 17 |
| game/src/main.js | 56 |
| game/src/obstacles.js | 65 |
| game/src/rng.js | 15 |
| game/src/score.js | 31 |
| game/src/shots.js | 27 |
| game/src/surfer.js | 46 |
| game/src/wave.js | 71 |
| main.ts | 19 |
| serve.ts | 29 |
| shots.json | 6 |
| package.json | 11 |
| README.md | 19 |
| LICENSE | 22 |
| .makefun/owner.json | 1 |
| scripts/capture.py | 65 |
| tests/smoke.mjs | 57 |

## Screenshots

All four are real canvas captures at 1280 × 800, visually inspected after capture, and below the 256 KiB limit.

| Screenshot | Size |
| --- | ---: |
| 1-cover.jpg | 80,941 bytes |
| 2-nearmiss.jpg | 79,536 bytes |
| 3-latewave.jpg | 93,283 bytes |
| 4-gameover.jpg | 62,833 bytes |

The capture harness used the cached Firefox fallback after headless Chromium could not launch. It reported no page or console errors.

## Verification

- Syntax checks passed for every game/src/*.js file, main.ts, serve.ts, and tests/smoke.mjs.
- All 9 smoke checks passed: boot, jump/dive, gate score, mine life loss, ten-gate wave advance, game over, instant restart, seeded replay, and no external game URLs.
- Two independent output builds compared cleanly with diff -r out out2.
- out/dossier.json: 449,705 bytes; SHA-256 371b6961e7046c14009bef7227bc67da0a87f46be5aa57a69255f6eeed5b78e1.
- vendor/makefun-game.ts: SHA-256 dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129 (unchanged).

Web Audio synthesis is implemented, but audible playback was not separately verified in the headless capture environment. The static server was syntax-checked but could not be exercised because this sandbox rejected local socket binding with EPERM.
