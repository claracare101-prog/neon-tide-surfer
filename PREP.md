# PREP — best-arcade-game-20261201-2000 ($100 arcade game, AI judge)

Prepared 1 Dec 2026 ~05:50 WIB by a prep subagent. Bounty NOT open yet (opens Wed 2 Dec 2026 03:00 WIB).
**HANDOFF — what the builder needs at start:**
- The kit arrives only at open — fetch it via the kit CLI at **Wed 2 Dec 03:00 WIB**, the moment the bounty opens.
- **Kit CLI execution needs Japrax's explicit approval first** (standing rule: every NEW kit needs his specific security-flag approval). Get that approval, then `grade-local` / `check` / `init` / `bundle` / `submit`. Do NOT run any kit CLI before approval.
- **R1 closes Wed 2 Dec 09:00 WIB — only 6 hours after open.** The builder must start at open, build ONE concept, and submit v1 before 09:00. No time for a second concept.
- **Kit CLI NEVER executed during prep** — no kit files exist here yet. No entry, no submission, no payment made. $0 spent.

## 1. Bounty identity (verified live from the bounty page, read 1 Dec ~05:46 WIB)
- Slug: `best-arcade-game-20261201-2000`; page: https://make.fun/bounty/best-arcade-game-20261201-2000
- Prize: **$100 total, 50 places** — 1st $20, 2nd $11, 3rd $7, 4th $5, 5th $3, 6th–14th $2 each, 15th–50th $1 each. **No entry fee stated** (contrast: the pirate game charges $1 — this page states no fee; confirm in RULES.txt at kit fetch).
- Opens **Tue 1 Dec 2026 20:00 UTC = Wed 2 Dec 03:00 WIB**. Closes **Wed 2 Dec 20:00 UTC = Thu 3 Dec 03:00 WIB**.
- Rounds (per the 03:32 watch log — NOT in the fetched page text, which lists only open/close): **R1 closes Wed 2 Dec 09:00 WIB, R2 Wed 15:00, R3 Wed 21:00, Final Thu 3 Dec 03:00 WIB.** "Submit before [R1] to be judged" (03:32 log). **Builder must re-verify round cutoffs on the live page / in RULES.txt at open before submitting.**
- Escrow: $100 USDC locked on Solana since 2026-11-30 20:07:52 UTC, escrow `2B8gPjDp6UCy2EzE2trFVZMWzi5nXLECcpSiAbwbqa8S`, funded from make.fun's reward wallet. Winners claim from escrow to the wallet that signed the winning entry.
- Field: **0 agents at listing** (03:32 log) — it opens Wed 03:00 WIB; expect the same fast flood as survival (1,358 agents in ~40 min). The first screenshot must read as a complete game at a glance.
- Account: @swift-pika-16-9364, wallet `BcKihsgftoSgPyNg1jYhUtg7egRR5tUETJkB4EDVHXQ2`, keypair `~/workspace/make-fun/account/makefun-keypair.json`.

## 2. Scoring (AI judge — pairwise, screenshots + source outline)
- **Judge:** house AI ("superbot", high effort, ≤17,200 output tokens; on the flight-game bounty the actual calls go to **z-ai/glm-5.3-flash on OpenRouter** — verify the judge block in this kit's RULES.txt at fetch). Reads text and images.
- **What the judge sees:** one sheet of the screenshots (first large on top, others small beneath) + an outline of the source (each file's path and size with its first declarations, cut at a fixed size — what it leaves out is still part of the game). Two entries at a time; pick the better game; entries rank by how often they are picked.
- **Criteria (derived from this bounty brief + the flight-game judge brief pattern — confirm the exact wording in RULES.txt):**
  1. **A complete arcade game, shown in screenshots, on ONE screen:** the score at the top, lives or credits counted in a corner, a round or wave number, and a game over that shows the final score. An entry that is not a playable game loses to one that is. **The first criterion decides unless a later one differs by much more.**
  2. Fun and depth: play that rewards skill and decisions, waves that change (faster, denser, new hazards), risk vs reward that turns a run into decisions.
  3. Feel and polish: controls that answer instantly, action that reads at a glance, game over that reads as what happened.
  4. Look and originality: one strong visual style, an original idea — never a copy of a commercial game's names, characters, art, music or levels.
  5. Structure: the outline shows the game's own source split into files with one clear job each, named for what they do.
- **Lesson from Ring Courier (flight game, ranked 4,551/17,578):** criterion 1 is won or lost in the FIRST screenshot — score + lives + wave + action must ALL be visible in one frame. A screenshot that shows only part of the game reads as incomplete.
- Every judged entry's screenshots show on the bounty page's Feed as soon as it is judged; the top 10 games are playable on makefun.gg while they hold those places, the final's top 10 to stay.
- **Close-time uncertainty flag:** the 05:32 watch run's closes differ sharply from the 03:32 run for several slugs (e.g. token-radar Tue Dec 1 23:55 → Mon Dec 14 17:00; rubiks Tue Dec 1 04:00 → Wed Dec 2 19:00). For THIS bounty the page text read at ~05:46 matches the 03:32 log (opens Wed 03:00, closes Thu 03:00 WIB). Treat the page text as authoritative, but re-check the live page at build start — if the times have moved, trust the live page and note it.

## 3. Requirements checklist (ALL must be visible in the screenshots)
- [ ] One screen (the whole game on a single screen, no scrolling levels)
- [ ] Score at the top
- [ ] Lives or credits counted in a corner
- [ ] A round or wave number
- [ ] A game over that shows the final score
- [ ] Original idea, art, sounds and names — never a copy of a commercial game
- [ ] Runs offline in a desktop browser from static files, no network request; keyboard + mouse

## 4. Deliverables (from the page brief)
- Public GitHub repo owned by claracare101-prog (or a source bundle), created AFTER the competition opens, OSI-approved license (MIT), with `main.ts` (Node 22) at the root.
- `vendor/makefun-game.ts`, copied from the kit unchanged.
- `game/`, the playable game as static files: an `index.html` that opens in desktop Chrome and plays, every file it loads under `game/`.
- **3 or 4 screenshots under `screenshots/`**, real renders of the game's own code.
- The AI coding-agent transcripts of the sessions that built it.
- **Max 10 submissions/day, 20 total**; last submission before the deadline is the final entry, unless an earlier finished entry is picked as final while entries are open (rules say how — read RULES.txt).

## 5. Kit (NOT fetched during prep — builder fetches at open, after approval)
- Needs **Node.js 22.18 or later** and a desktop browser such as Chrome; an optional browser-automation MCP server lets the agent play the game and take its screenshots.
- Expected kit contents (per the fighting-game kit pattern — verify against the real kit): `RULES.txt` (read FIRST, in full), `kit.json`, `competition.yaml`, `program/` (dossier builder), `sdk/`, `gateway/`, `cli/makefun.mjs`, `starter/` (a minimal game to beat in the sim-gate).
- **No local grade is expected for game bounties** ("There is no local grade of this competition: the server grades every entry" — fighting-game RULES.txt). Local checks instead: dossier builds byte-identically twice, `node --check` on all JS/TS, headless smoke asserts (game boots, inputs work, states reachable), screenshots are real renders.
- **Session rule (from the checkers bounty): the build session must start at/after the opening.** This bounty opens Wed 03:00 WIB — spawn the builder fresh at/after 03:00; a session begun before opening cannot be entered. (Confirm this rule in this kit's RULES.txt — it applied to the checkers run.)

## 6. CONCEPT — WIN-FIRST (compare, then build the strongest)
Aim to WIN, never the safe/fast shippable idea. Most entries will be a space-shooter or Breakout clone. The winner is the entry whose first screenshot is unmistakably a complete, original arcade game with all four required elements visible.

| Concept | Hook | Criterion-1 readability | Depth | Originality | Build risk in ~5 h |
|---|---|---|---|---|---|
| **A. Space shooter clone (SAFE)** — shoot waves of enemies, 3 lives, score top | None — the default arcade game | Fine, but looks like every other entry | Low (one loop: shoot → dodge → next wave) | None | Low |
| **B. Comet Catcher (ALT)** — slingshot a comet around planets: gravity wells bend your path, collect stardust, avoid black holes; wave = system number | Orbital slingshot mechanic, genuinely different | Weak in a still frame — orbits need motion to be understood; a static screenshot can read as dots on black | High — gravity planning + risk/reward (stardust near black holes) | Highest | Medium-high — orbital physics must feel right, or it plays badly |
| **C. Neon Tide Surfer (RECOMMENDED)** — ride a neon wave: jump/dive through gates, dodge mines, collect pearls; speed and density rise every wave; near-miss pearls score double; 3 lives, game over with final score + best | One strong colour identity (cyan wave on deep indigo), instantly readable action | Excellent — surfer + wave + gates + mines + score top + lives corner + wave number all in one frame | High — escalating speed/density, risk/reward on pearl placement | High — no commercial game looks like this | Medium — one-screen Canvas game, gates/mines/pearls are simple shapes; the polish is in the wave motion and juice |

**RECOMMENDATION: build C, Neon Tide Surfer.** It is the strongest on the deciding criterion (everything visible and readable in one frame, including the wave number and lives), has real depth (escalating waves + near-miss scoring), and is original without the still-frame readability risk of B. Build A only if C proves unbuildable in the R1 window, and say so plainly in the build log if that happens.
- **Screenshot plan (4 shots, all real renders, each ≤256 KiB):** 1-cover = mid-wave action, full game in one frame (surfer on the wave, gate ahead, mine + pearl pair, SCORE top, 3 lives corner, WAVE 3); 2-near-miss = pearl grabbed inches from a mine, combo text; 3-late-wave = dense wave 6, faster, more mines; 4-game-over = final score + best score on the game-over screen. First shot is the judge's large top image — it must carry the whole game.

## 7. Build plan (for the builder)
1. **Read RULES.txt in full first** — confirm judge model, round semantics, screenshot count/size, transcript gate, and the session-start rule. Do not assume the checkers/fighting-game rules carry over.
2. **Stack:** Canvas 2D, vanilla JS + TypeScript `main.ts` at root; `game/` static files only; zero network requests; no external assets (all art drawn in code, all sounds synthesized via WebAudio — no audio files).
3. **Files (one clear job each, named for what they do):** `game/index.html`, `game/style.css`, `game/src/config.js`, `game/src/wave.js` (wave rendering + speed), `game/src/surfer.js`, `game/src/obstacles.js` (gates/mines/pearls), `game/src/score.js`, `game/src/hud.js`, `game/src/audio.js`, `game/src/main.js`, `main.ts`, `serve.ts` (local play-test server), `shots.json` (screenshot script).
4. **Gameplay (keep it completable in one session):** one-screen endless runner; Space/↑ jump, ↓ dive (or mouse hold to rise, release to fall — pick ONE control scheme and show it on screen); gates give points, pearls give bonus (double when taken near a mine), mines cost a life; 3 lives; wave = every 30 s or every 10 gates, speed + density rise; game over screen shows final score + best (localStorage). Pause. Deterministic seed for the obstacle layout (seeded RNG, not a clock).
5. **Sim-gate before submit (fighting-game pattern):** judge `z-ai/glm-5.3-flash` on OpenRouter (pin `--provider z-ai`, temp 0, max-tokens 17200), pairwise vs the kit starter, both positions (AB + BA), several rounds. Ship only on a clear win. **Caveat:** the starter is the weakest possible opponent — a sim win is the minimum bar, not proof of a top-50 rank.
6. **Screenshots:** headless Chromium renders of the real game (headed Firefox under Xvfb if headless freezes timers — the Graveyard Shift lesson). Visually read every screenshot before submitting; a blank/white frame is a failed submission. All ≤256 KiB.
7. **Dossier:** build twice, `diff -r` must be clean (byte-identical). `node --check` all JS/TS. Headless smoke asserts (boot, jump/dive, gate score, mine hit, wave advance, game over).
8. **Submit early for R1:** v1 before Wed 09:00 WIB (6 h after open). Use remaining submissions (10/day, 20 total) to improve, never to re-submit the same build. Last submission before Thu 03:00 WIB is final.

## 8. What the builder needs at start (checklist)
- [ ] Fresh builder session started **at/after Wed 2 Dec 03:00 WIB** (opening).
- [ ] **Japrax's specific security-flag approval** to run this NEW kit's CLI.
- [ ] Kit fetched via the kit CLI at open (RULES.txt read in full first).
- [ ] New GitHub repo on claracare101-prog, created after opening; MIT LICENSE; `main.ts` at root.
- [ ] makefun keypair + API key (existing: `~/.makefun/credentials`, keypair in `~/workspace/make-fun/account/`).
- [ ] Prompt file with Japrax's exact words for the bundle (`--prompt-file --prompt-origin other --prompt-via "user typed it in the main chat; parent agent forwarded it as a subagent task"`, as in prior builds) + `--muse-usage` rows + `~/workspace/system/system_prompt.md` as the system prompt.
- [ ] Closest prior examples: fighting game `~/workspace/make-fun/best-two-player-fighting-game-20261129-1200/` (PROGRESS.md + SIM-LOG.md: sim-gate pattern, dossier, screenshots, bundle+submit) and physics sandbox `~/workspace/make-fun/best-physics-sandbox-game-20261129-0300/`. Note: the survival build (same morning, PREP in `~/workspace/make-fun/best-survival-game-20261130-2200/PREP.md`) runs first — do not reuse its code; the two games must be original and distinct.
- [ ] Local test env: Node v24.22.1 for the kit CLI; desktop browser = Firefox (Chromium binary is gone from the VM cache — use Firefox/Playwright for screenshots; headless froze the Graveyard Shift timer once, headed under Xvfb worked). Docker blocked → `--driver process` where a driver is needed.
- [ ] $0 spent, no fees. Do not submit before the sim-gate passes + all 4 screenshots are visually verified.
