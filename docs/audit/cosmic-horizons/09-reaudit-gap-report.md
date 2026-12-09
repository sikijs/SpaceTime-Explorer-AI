# Re-audit gap report: Cosmic Horizons Experiment 9 (Can a clock tell how high it is? Optical lattice clocks)
Date: 2026-12-09 | Specification: `docs/experiments/cosmic-horizons/09-can-a-clock-tell-its-height.md` | Components: `src/components/ClockHeightExperiment.tsx` (1782 lines), `ClockHeightTutor.tsx` (241 lines) | Physics module: `src/physics/clockHeight.ts` (+ `.test.ts`) | Status: read-only, nothing changed, no tests run

## Why a second audit
Experiment 9 was audited on 2026-11-03 (first report `09-gap-report.md`, record `09-draft-wording.md`) and met Rules A to E as they stood. The owner set further rules after that date: Start over always visible and the lock note (2026-11-07), links and words (2026-11-07), Gravity 7 as the standard (2026-11-28) and exciting introductions (2026-12-06). This report checks the page against those. It follows the re-audits of Experiments 1 to 8.

## Gaps
| # | Rule (date set) | Result | Evidence |
|---|---|---|---|
| 1 | Start over always visible, disabled until there is something to clear (a chosen guess or a run) and while a run plays (2026-11-07) | **Not met.** The button renders only after the first Run (`hasRun`). | `ClockHeightExperiment.tsx:1099` |
| 2 | Locked-prediction note (2026-11-07) | **Not met.** The page says "Your predictions are recorded and not marked here" but not that they are locked until Start over. Whether the choice buttons are disabled after Run is not checked. | `:1115` |
| 3 | Introduction hooks and excites the learner (2026-12-06) | **Not met.** It opens with the status line, then "The question. A clock sits on the floor, and an identical clock sits on a shelf a metre above it...". That is a clear question but not a hook. A hook that fits: the best clocks are so steady that they would not gain or lose a second in a time longer than the age of the universe (to be checked against the module's and the sources' figures), and a clock that steady can *feel* the pull of gravity change. It must not give the answer to the predictions (how small a height difference is noticed, and the size of the effect) (§12). | `:872`-`:890` |
| 4 | Gravity 7 standard: credited public images, per-picture captions, a generous link list, a field guide after the tutor (2026-11-28) | **Not met.** No images and no field guide. Links: four plain pages before the run (NIST "Second, the future", NIST "The second", BIPM Q&A, BIPM Resolution 4 of the 28th CGPM) and papers or releases after the results (NIST 2010, Euramet 2018, RIKEN 2020, the JILA paper arXiv:2109.12238, and more). Per-picture captions exist from the first audit and are not re-read here. | `:1012`-`:1028`, `:631`-`:660` |
| 5 | Parts 2 to 4 appear after the first Run (2026-11-07) | **Met.** All are gated on `done`. | `:1403`, `:1495`, `:1767` |
| 6 | Links and Words above Part 1 (2026-11-07) | **Met, by earlier design.** The papers wait until after the results because their summaries state what the predictions ask (§12). | `:1008`, `:1034` |
| 7 | "As of" dates | **Stale.** "As of October 2026" appears in the status line, the links line and the Results status label. | `:876`, `:1010`, `:1508` |

## Other findings
- **This experiment is better placed than the last two against time.** It rests on measurements published from 2010 to 2022 (an effect settled in principle) and already includes the 28th CGPM of 13 to 15 October 2026 and its Resolution 4 (no new definition of the second adopted; a proposal asked for in 2030). So the likely changes are smaller: whether any newer comparison (a clock record, a new field test, a transportable clock) has appeared since the page's sources were read, and whether BIPM has said anything new after October 2026. Needs the source re-check below before any wording.
- **The status label has three parts** ("Settled", "Demonstrated in principle, not yet routine", "Planned"). The "not yet routine" part is a claim about the world that a new field test or geodesy result could change; the owner decides if so.
- **Links not re-fetched.** None of the page's links was fetched this time. Two of the older ones (Euramet 2018, RIKEN 2020) are news pages on third-party sites and could have moved.
- **The NIST 2010 page** ("your head is older than your feet") is the plain account of the first test with a one-foot height difference; the page shows it only after the run.
- **No plain official page** is recorded in the specification for some ideas the introduction explains (check its source table for the exact rows, to be re-searched, §29 rule 3(c)).
- **Image candidates (none fetched, so no licence known):** NIST photographs and graphics of optical lattice clocks (NIST images are often public domain or credited, to be confirmed on each page), JILA/NIST images of the strontium clock, and RIKEN's Tokyo Skytree test photographs (licence unknown). No existing image in `public/images/` fits.
- **Overlap with other experiments.** Gravity 2 and 9 (clocks and gravity, GPS) are earlier, and Experiment 10 (time on the Moon) is the next chapter, so the field guide should point to them, not repeat them.
- **§12 check on the title and recap.** The title ("Can a Clock Tell How High It Is?") and Experiment 8's "What's next" line do not state the answer. I did not find a spoiler.

## Smaller points, not re-verified
- The worked numbers in the three picture captions, the four tables and the tutor: not re-read this time. The page uses g × h ÷ c² and the 7.6 × 10⁻²¹ figure from the JILA paper; checked in October and not re-read since.
- The tutor in full.

## Decisions for the owner
1. **Scope.** Items 1 and 2 first as one small step; items 3 and 4 later as separate steps, each with wording drafted and approved first. (Recommended, as for Experiments 1 to 8.)
2. **Source re-check** (read-only) before any wording: any newer optical-clock record, height or geodesy test (2025 to 2026), any BIPM or CGPM follow-up after October 2026, the links, plain pages for the ideas the introduction explains, and image candidates with licences for the hook. (Recommended.)
3. **Save this report:** done (this file). Nothing is committed.

## Not checked
The page in a browser, the tutor in full, the picture captions, narrow widths, other browsers, keyboard use, the test suite.
