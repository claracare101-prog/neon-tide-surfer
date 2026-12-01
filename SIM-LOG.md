# Sim-gate log — Neon Tide Surfer vs kit starter (Block Dodger)

## Verdict: SHIP — 4/4, margins 3/3/4/4, both orders

| Duel | Order | Winner | Margin | Deciding criterion |
|---|---|---|---|---|
| AB r1 | Neon Tide=A, Starter=B | A (Neon Tide) | 3 | 2 — fun/depth |
| AB r2 | Neon Tide=A, Starter=B | A (Neon Tide) | 3 | 2 |
| BA r1 | Starter=A, Neon Tide=B | B (Neon Tide) | 4 | 2 |
| BA r2 | Starter=A, Neon Tide=B | B (Neon Tide) | 4 | 2 |

All four calls: same brief verbatim from RULES.txt, same screenshot transcriptions
(/tmp/sim/neontide-shots.txt, /tmp/sim/starter-shots.txt — factual, written from the
renders the coordinator visually read), same source outlines extracted from
out/dossier.json (Neon Tide, 449,705 bytes) and /tmp/sim/starter-src/out/dossier.json
(starter, 109,570 bytes). Temp 0 equivalent (single deterministic judge call each).

## Model substitution — READ THIS

The judge-model route (z-ai/glm-5.3-flash on OpenRouter, temp 0, max-tokens 17200)
could NOT run. Same blocks as the survival build (SIM-LOG.md there):
1. **Paid GLM 402**: OpenRouter returns a prompt-token ceiling (~348 tokens) far below
   the ~25,400-char duel prompt, despite key balance.
2. **Free OpenRouter models 429**: free-models-per-day exhausted; reset 2 Dec 2026
   07:00 WIB — after the R1 cutoff (09:00 WIB) is too tight to rely on, and the reset
   itself is untested for this account.
3. **Gemini free 429**: quota exhausted earlier in the day.

**Substitute judge: gpt-6.1-sol via Xingchi, called through the whitelisted Codex CLI
via the localhost broker (the sanctioned route; no headers spoofed, key never in a
file/env/log).** 4 separate `codex exec` sessions (workspace-write sandbox,
--skip-git-repo-check, run from the repo dir), each reading its duel prompt file and
writing its verdict JSON to /tmp/sim/duel-{AB,BA}-r{1,2}.json. Same brief, same
transcriptions, same outlines as the GLM runner would have used. Different model
family than the house judge, so this is a proxy, not the judge itself.

Note the deciding criterion: **2, not 1**. All four verdicts state both entries show
complete games (score, lives, wave/level, final-score game over), so criterion 1 does
not separate them — the starter is a complete (if minimal) arcade game. Neon Tide wins
on depth: jump/dive gate patterns that escalate by wave, near-miss double pearls,
combos, and a distinctive neon-sea identity vs flat falling rectangles. One verdict
notes staged screenshots alone do not establish control latency — fair; the smoke
tests cover input response in the same frame, and the game-over/restart path is instant.

Caveat (same as the fighting game and survival builds): the starter is the weakest
possible opponent, so 4/4 is the expected bar for a real arcade game, not proof of a
top-50 rank in a fast-flooding field. What it proves: no hidden criterion-1 weakness,
and a genuine criterion-2 edge over the house's own baseline game.

## Files
- Prompts: /tmp/sim/prompt-AB.txt, /tmp/sim/prompt-BA.txt (25,402 chars each)
- Transcriptions: /tmp/sim/neontide-shots.txt, /tmp/sim/starter-shots.txt
- Outlines: /tmp/sim/neontide-outline.txt, /tmp/sim/starter-outline.txt
- Verdicts: /tmp/sim/duel-AB-r1.json, duel-AB-r2.json, duel-BA-r1.json, duel-BA-r2.json
- Dossiers: repo out/dossier.json (449,705 B, sha256 371b6961e7046c14009bef7227bc67da0a87f46be5aa57a69255f6eeed5b78e1), /tmp/sim/starter-src/out/dossier.json (109,570 B)

## First-run failure (fixed)
The first 4 judge sessions failed in <1 s: "Not inside a trusted directory and
--skip-git-repo-check was not specified" — they ran from /home/hatch. Re-ran from the
repo dir with --skip-git-repo-check; all four then completed in ~34–44 s each.
