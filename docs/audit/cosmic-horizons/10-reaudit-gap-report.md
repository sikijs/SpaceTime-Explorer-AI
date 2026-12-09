# Re-audit gap report: Cosmic Horizons Experiment 10 (Does time tick faster on the Moon?)
Date: 2026-12-09 | Specification: `docs/experiments/cosmic-horizons/10-does-time-tick-faster-on-the-moon.md` | Components: `src/components/LunarClocksExperiment.tsx` (1788 lines), `LunarClocksTutor.tsx` (234 lines) | Physics module: `src/physics/lunarClocks.ts` (+ `.test.ts`) | Status: read-only, nothing changed, no tests run

## Why a second audit
Experiment 10 was audited on 2026-11-02 and 2026-11-03 (`10-gap-report.md`, `10-draft-wording.md`) and met Rules A to E as they stood. The owner set further rules after that: Start over always visible and the lock note (2026-11-07), links and words (2026-11-07), Gravity 7 as the standard (2026-11-28) and exciting introductions (2026-12-06). This report checks the page against those. It follows the re-audits of Experiments 1 to 9.

## Gaps
| # | Rule (date set) | Result | Evidence |
|---|---|---|---|
| 1 | Start over always visible, disabled until there is something to clear (a chosen guess or a run) and while a run plays (2026-11-07) | **Not met.** The button renders only after the first Run (`hasRun`), and is not disabled while the run plays. | `LunarClocksExperiment.tsx:1093` |
| 2 | Locked-prediction note (2026-11-07) | **Partly met.** The answer buttons are disabled after Run (`disabled={hasRun}`, `:1074`), but the page only says "Your predictions are recorded and not marked here" and never that they are locked until Start over. | `:1110`, `:1074` |
| 3 | Introduction hooks and excites the learner (2026-12-06) | **Not met.** It opens with a status line and then "The question. A clock sits on the ground, and an identical clock sits on the Moon...". Clear, not a hook. The topic has a natural one: people have just flown round the Moon (Artemis II, April 2026) and the world's timekeepers have just asked for a clock for the Moon (CGPM, October 2026), so what "a second" means there is an open question. The hook must not give the sign or size of the difference (Predictions 1 and 2, §12). | `:886`-`:900` |
| 4 | Gravity 7 standard: credited public images, per-picture captions, a generous link list, a field guide after the tutor (2026-11-28) | **Not met.** No photographs and no field guide. Links before the run: five (NIST, BIPM CGPM 2026, NASA Artemis II, NASA Moon fact sheet, ESA ACES); after the results: two arXiv papers (2402.11150, 2511.02709). Per-picture captions exist from the first audit and are not re-read here. | `:1003`-`:1024`, `:648`-`:659` |
| 5 | Parts 2 to 4 appear after the first Run (2026-11-07) | **Met.** All are gated on `done`, which is the end of the first run. | `:1393`, `:1490`, `:1777` |
| 6 | Links and Words above Part 1 (2026-11-07) | **Met.** The "Want to know more?" list and the collapsed "Words and formulas" box sit above Part 1. The papers wait until after the results because their summaries state what the predictions ask (§12). | `:998`, `:1027` |
| 7 | "As of" dates | **Stale.** "As of October 2026" appears in the status line, the "Where the question stands" paragraph, the links line and the Results status label. | `:888`, `:962`, `:1000`-`:1001`, `:1503` |
| 8 | Predictions (Rule A, 2026-10-24 and the audit of 2026-11-03) | **Met as built** (white guess marks on Picture 2, "Where the real picture comes from", the tutor marks both guesses). Not re-read this time. | `:988`, `:1268` |
| 9 | Reading the results (Rule B) | **Met as built**: a check-up table, "What this table tells us" notes, Table 4 following the controls, predictions beside the results. Not re-read. | `:1507`-`:1525` |

## Other findings
- **This experiment is time-sensitive.** The page's status rests on claims about the world as of October 2026: no clock on the Moon has been compared with one on the Earth; ACES (installed April 2025) has published no result; Artemis II flew on 1 to 10 April 2026; the 28th CGPM (13 to 15 October 2026) asked for a lunar time scale (Resolution 6); the 2024 White House request for a "Coordinated Lunar Time" plan by the end of 2026. Any of these may have moved by December 2026 (an ACES first result, a lunar-lander clock, a NASA or ESA lunar-time announcement, a BIPM follow-up). These need the source re-check before any wording, as for Experiments 8 and 9. I have not re-fetched them, and the Artemis II dates are after my own knowledge, so I cannot vouch for them beyond what the specification records.
- **The status label** ("Strong evidence" for the calculation; "Open" for no clock having measured it) is the sentence most likely to need a change if a new measurement has appeared. The owner decides the wording.
- **The 56 against 58.7 microseconds question** (a note under Table 3, and listed in the specification as unresolved) is still open; the re-check should say whether the "Lunar Time" paper (arXiv:2511.02709) has since appeared in a journal or been revised.
- **Links not re-fetched.** None of the page's links was fetched this time. The BIPM `cgpm-2026` page and the ESA ACES page are the two most likely to have changed.
- **No §29 rule 3(c) rows** are recorded in the specification for the ideas the introduction explains that have no plain official page (coordinate time, TCL and TT, geostationary orbit). The re-check should search again and record each result as a "found" or "no plain official page found" row.
- **Image candidates (none fetched, so no licence known):** NASA's Artemis II photographs (NASA media is usually not copyrighted, to be confirmed on each page), NASA's Earth-and-Moon "Earthrise"-type images, ESA's ACES on Columbus photographs. No existing image in `public/images/` fits (there is no `cosmic-horizons-10` folder).
- **Overlap with other experiments.** Gravity 2 and 9 and Cosmic Horizons 9 (clocks and height) come before; Cosmic Horizons 11 (the fastest spacecraft) follows. The field guide should point to them, not repeat them.
- **§12 check on the title and recap.** The title ("Does Time Tick Faster on the Moon?") is a question, not a spoiler. Experiment 9's "What's next" line was not re-read.

## Smaller points, not re-verified
- The worked numbers in the three picture captions, the four tables and the "Words and formulas" entries (the 56.02 and 56 microsecond figures, 58.7, the crossover altitude).
- The tutor in full, including whether its observe and compare prompts name the white YOUR GUESS marks.

## Decisions for the owner
1. **Scope.** Items 1 and 2 first as one small step (Start over always visible and the lock note); items 3, 4 and 7 later as separate steps, each with wording drafted and approved first. (Recommended, as for Experiments 1 to 9.)
2. **Source re-check** (read-only) before any wording: any clock on the Moon or a lunar-time announcement since October 2026, ACES results, the BIPM and NASA pages, the 56 and 58.7 question, the two arXiv papers, plain pages for coordinate time and geostationary orbit (§29 rule 3(c)), and image candidates with licences for the hook. (Recommended.)
3. **Save this report:** done (this file). Nothing is committed.

## Not checked
The page in a browser, the tutor in full, the picture captions, the tables' numbers, narrow widths, other browsers, keyboard use, the test suite.
