# Builder brief — Neon Tide Surfer (make.fun best-arcade-game-20261201-2000)

You are the builder. Work in /home/hatch/workspace/make-fun/best-arcade-game-20261201-2000
(the repo root; GitHub repo https://github.com/claracare101-prog/neon-tide-surfer already
exists, public, empty on the server).

## HARD RULES
- Write ORIGINAL code in this session. NEVER copy the kit starter's game code
  (kit at best-arcade-game-20261201-2000-kit/starter/ — you may READ its main.ts,
  serve.ts and shots.json as layout reference only, and you may read its game/ to
  know what NOT to imitate, but write every game line yourself).
- Do NOT reuse code from the survival build
  (~/workspace/make-fun/best-survival-game-20261130-2200/) — different game, must be original.
- Do NOT run any git/gh command and do NOT run the kit CLI (node .../cli/makefun.mjs).
  Do not touch .git. (Repo push/bundle/submit are blocked pending approval; build only.)
- No network requests from the game, no external assets, no CDN. All art drawn in code,
  all sounds synthesized via WebAudio. No secrets in any file.
- vendor/makefun-game.ts is already copied from the kit — verify its sha256 equals
  dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129 and NEVER modify it.

## THE GAME — Neon Tide Surfer (concept C, PREP.md section 6)
One-screen endless runner on Canvas 2D. A surfer rides a glowing cyan wave across a
deep-indigo night sea. Controls: Space / ArrowUp = jump, ArrowDown = dive, P = pause,
R = instant restart, click/tap also jumps. ONE control scheme, shown on screen.

- Surfer jumps/dives through neon gates (rings) for points, dodges spiked mines,
  collects glowing pearls. A pearl collected within a small distance of a mine scores
  DOUBLE (near-miss bonus, show "+2x NEAR MISS" floating text).
- 3 lives (shown as hearts/surfboards in a corner). Mine hit = lose 1 life + brief
  invulnerability flash + clear reason shown ("MINE HIT!").
- Waves: wave number rises every 30 seconds OR every 10 gates. Each wave: speed and
  obstacle density rise, new hazard patterns appear. Show "WAVE n" big on wave change.
- Score at the TOP centre, lives in a corner, wave number visible, best score
  (localStorage) shown. Game over screen shows FINAL SCORE + BEST + "press R to retry".
- Deterministic seeded RNG for obstacle layout (seeded, not clock-based), so a given
  seed replays identically. Expose window.__neontide = { state, score, lives, wave,
  start(), jump(), dive(), setShot(name) } for smoke tests and screenshots.
- Title/attract screen: game name, controls, "press SPACE to ride". Pause overlay.
- Juice: wave surface animated (sine layers + foam particles), speed lines, particle
  bursts on pearl/gate, screen shake on mine hit, combo counter for consecutive
  gates/pearls without a miss. WebAudio synth: jump blip, pearl chime, gate chime,
  mine thud, wave-change arpeggio, game-over sting. Mute toggle (M).
- Visual identity: ONE strong style — cyan (#22d3ee-ish) wave + glow on deep indigo
  (#0b1030-ish) sea/sky, magenta/gold accents for pearls/gates, red-orange mines.
  Everything readable at a glance when the frame is shrunk to ~768px wide.
- Canvas 1280x800 logical, scales to window. 60fps target, requestAnimationFrame.

## FILES (one clear job each, named for what they do)
- game/index.html — loads style.css + src/*.js as classic scripts in load order
  (NOT modules — classic scripts, so the gate's js_parses row is safe), <canvas id="game">
- game/style.css — full-screen dark page, canvas centred, no external fonts
- game/src/config.js — constants: canvas size, speeds, wave timing, scoring, colours
- game/src/rng.js — seeded RNG (mulberry32) + helpers
- game/src/wave.js — wave surface rendering + speed + wave-number progression
- game/src/surfer.js — surfer physics (jump/dive/gravity), drawing, invulnerability
- game/src/obstacles.js — gates, mines, pearls: spawn patterns, movement, collision
- game/src/score.js — score, combo, near-miss bonus, best (localStorage), lives
- game/src/hud.js — top score bar, lives corner, wave badge, banners, game-over panel
- game/src/audio.js — WebAudio synth SFX + mute, no audio files
- game/src/input.js — keyboard + mouse/touch, pause/restart
- game/src/main.js — game loop, state machine (title/playing/paused/gameover), shot hooks
- game/src/shots.js — deterministic screenshot states (?shot=cover|nearmiss|latewave|gameover&seed=1)
- main.ts — at repo root: copies game/ + screenshots/ to /output (or $MAKEFUN_OUTPUT_DIR)
  and writes /output/dossier.json with buildDossier from vendor/makefun-game.ts.
  Model on the kit starter's main.ts but WRITE IT YOURSELF. Node 22 stdlib only.
- serve.ts — static server for game/ on localhost:8080 (model on starter's serve.ts,
  write it yourself). Node 22 stdlib only.
- shots.json — [{name, query}] for the 4 shots below.
- package.json — {"private": true, ...} minimal.
- README.md — game description + how to play + the 3 live make.fun badges, exact URLs:
  https://make.fun/badge/best-arcade-game-20261201-2000.svg
  https://make.fun/badge/best-arcade-game-20261201-2000/claracare101-prog/neon-tide-surfer/rank.svg
  https://make.fun/badge/best-arcade-game-20261201-2000/claracare101-prog/neon-tide-surfer/reward.svg
- LICENSE — MIT, SPDX-License-Identifier: MIT at the top, copyright holder claracare101-prog.
- .makefun/owner.json — {"wallet": "BcKihsgftoSgPyNg1jYhUtg7egRR5tUETJkB4EDVHXQ2"}
- scripts/capture.py — Playwright screenshot script. Reference (read, adapt, do not
  copy game code from it — it is a harness): the survival build's capture at
  ~/workspace/make-fun/best-survival-game-20261130-2200/scripts/capture.py uses the
  venv at ~/workspace/browser-test/venv and the cached chromium headless shell at
  ~/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell
  with fallback to firefox-1572. Serve game/ locally (or route-intercept like that
  script). Screenshot the CANVAS element via toDataURL('image/jpeg', 0.88) so the
  file is a real render of the game's own code.
- tests/smoke.mjs — headless smoke asserts (node, no browser needed where possible;
  use a tiny DOM/canvas shim OR drive the logic modules directly): boot, jump/dive
  changes vertical velocity, gate pass adds score, mine hit costs exactly 1 life,
  wave advances after 10 gates, game over reachable at 0 lives, restart resets,
  deterministic replay (same seed → same obstacle sequence). Print PASS/FAIL per check.
  ALSO verify no file under game/ references http:/https: URLs.

## SCREENSHOTS (4, real renders, each ≤256 KiB, long side ≤1280, short side ≥480)
1-cover.jpg — mid-wave action, FULL game in one frame: surfer on the wave, gate
  ahead, a mine + a pearl visible, SCORE top centre, 3 lives corner, WAVE 3.
2-nearmiss.jpg — pearl grabbed inches from a mine, "+2x NEAR MISS" combo text visible.
3-latewave.jpg — dense wave 6: faster feel, several mines + gates.
4-gameover.jpg — game-over panel with FINAL SCORE + BEST clearly readable.
Implement the shot states in game/src/shots.js so each URL query deterministically
sets up that exact scene (fixed seed, fixed positions), then run scripts/capture.py.
VISUALLY verify each screenshot yourself: open the JPEG and read it (use your image
reading capability). A blank/white frame is a failure — fix and re-shoot.

## VERIFICATION (all must pass before you report done)
1. node --check on every game/src/*.js, main.ts, serve.ts, tests/smoke.mjs.
2. tests/smoke.mjs: all checks PASS.
3. Run scripts/capture.py; all 4 screenshots exist, sizes ≤256 KiB, dimensions
   1280x800 (or within limits), and you have visually read each one.
4. Determinism: mkdir -p out out2 && MAKEFUN_OUTPUT_DIR=out node main.ts &&
   MAKEFUN_OUTPUT_DIR=out2 node main.ts && diff -r out out2 → clean. Report the
   dossier sha256 + byte size (must be ≤1.5 MiB).
5. Revise at least one game file twice (write, then edit) — the transcript gate
   needs ≥2 revisions of a file and ≥5 assistant turns with text.

## REPORT
Write BUILD-REPORT.md in the repo root: files + line counts, screenshot names/sizes,
smoke results, determinism result, dossier sha256, anything unverified (e.g. audio
playback if the VM audio backend hangs — say so plainly). Do NOT commit, push, bundle
or submit anything. Finish within ~75 minutes. Now build it.
