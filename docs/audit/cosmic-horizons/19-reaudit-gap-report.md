# Re-audit gap report: Cosmic Horizons Experiment 19 in the specification's numbering, **Experiment 18 as the learner sees it** (Do black holes ring like bells? GW250114's ringdown and the "no-hair" test)
Date: 2026-12-11 | Specification: `docs/experiments/cosmic-horizons/19-do-black-holes-ring-like-bells.md` | Components: `src/components/BlackHoleRingdownExperiment.tsx` (1282 lines), `BlackHoleRingdownTutor.tsx` (206 lines) | Physics module: `src/physics/blackHoleRingdown.ts` (+ `.test.ts`, 504 lines) | Status: read-only, nothing changed, no tests run, no link fetched, page not viewed in a browser.

## Why this audit
Specification 19 was built on 2026-10-26 to the owner's rules of 2026-10-24 (guess marks, the reading guide, the four Parts). It is not in `docs/AUDIT-PLAN.md` §2, so it has had **no audit before this one**, as with Experiments 15, 17 and 18. The owner set further rules after it was built: Parts 2 to 4 timing (2026-11-07), Start over always visible (2026-11-07), links and words (2026-11-07), Gravity 7 as the standard (2026-11-28) and exciting introductions (2026-12-06). The page heading already uses the learner's number (18).

## Gaps
| # | Rule (date set) | Result | Evidence |
|---|---|---|---|
| 1 | Start over always visible, greyed out until there is something to clear (a chosen guess or a run) and while a run plays (2026-11-07) | **Not met.** The button renders only after the first Run (`{recorded && ...}`) and is not disabled while a run plays. | `BlackHoleRingdownExperiment.tsx:918`-`922` |
| 2 | Locked-prediction note (2026-11-07) | **Not met.** The answer buttons are disabled after Run (`disabled={recorded}`), but the page does not say they are locked until Start over. | `:899` |
| 3 | Introduction hooks and excites the learner (2026-12-06) | **Not met.** It opens with a bold status line ("Where this stands (as of October 2026): the clear signal from the merger GW250114 let the LIGO, Virgo and KAGRA teams listen to the ringing..."). Clear, not a hook. Strong hooks exist (a bell struck by a collision of two black holes; the new black hole rings for about one swing). A hook must not give away Prediction 1 (spin up, pitch higher) or Prediction 2 (about 1 swing before fading), §12. | `:685`-`:690` |
| 4 | Gravity 7 standard: credited public images, per-picture captions, a generous link list, a field guide after the tutor (2026-11-28) | **Not met.** No photographs (no `public/images/cosmic-horizons-19` folder; no `<img>`). No field guide. Two links before the run (NASA Black holes; NASA Space Place gravitational waves), three after the results (the LIGO paper arXiv:2509.08099, Berti, Cardoso and Will gr-qc/0512160, the 2026 orthonormal-modes re-analysis arXiv:2605.03576). Per-picture captions were built under the 2026-10-24 rules and are not re-read here. | `:832`-`:850`, `:1236`-`:1249` |
| 5 | **Stale run-complete text** (a plain bug, not a rule) | **Found.** After a run, the status line says "The other pictures are not built yet (a later step)." This is left over from Step 4 and is false now. | `:932` |
| 6 | "As of" dates | **Stale.** "As of October 2026" or "(October 2026)" in the status line, "Where the question stands", the links line and the Results status label. | `:686`, `:787`, `:835`, `:1098` |
| 7 | Parts 2 to 4 appear after the first Run (2026-11-07) | **Met as built** (gated on `done`). | `:1021`, `:1089`, `:1255` |
| 8 | Links and Words above Part 1, no Part heading (2026-11-07) | **Met as built** ("Want to know more?" list and `ReferencePanel`). Not re-read line by line. | `:832`, `:848` |
| 9 | Part leads ("What we are about to do") for all four Parts | **Met as built.** Not re-read for early reveals. | `:856`, `:1025`, `:1093`, `:1259` |
| 10 | Predictions (Rule A), reading the results (Rule B) | **Met as built** per the specification's Implementation Notes (white marker for pitch, white bar on the swings scale, check-up table, notes). Not re-read. | |
| 11 | Open source items | **Two named in the page itself.** The Berti, Cardoso and Will fit's coefficients (especially the quality-factor ones: 0.7000, 1.4187, -0.4990, "from recall", never found in any source) were never read at the paper; the page admits this beside the link. The 2026 re-analysis's overtone figures (82.5 and 99.9 percent) come from its abstract only. The LIGO paper was only partly read (first 100,000 of 153,772 characters, through a summarising fetch). | spec "Sources read", "Open items (a)"; `:1240`-`:1247` |

## Other findings
- **This experiment is time-sensitive.** The status label (*Strong evidence*; the main tone to a few percent, the second tone to tens of percent and weaker) rests on a paper and an analysis from 2025 to 2026. Since 26 October 2026 there may be a refereed version of arXiv:2509.08099, another analysis of the overtone, a new loud event with a measured ringdown, or a comment. Nothing has been re-fetched.
- **The most important source gap is physics-facing:** the page's pitch and fade-time numbers come from a fit whose coefficients were reconstructed partly from a search summary and partly from recall, and an independent check (Leaver's method) failed and was discarded. The fit at spin 0 lands within about 1.4 and 0.9 percent of a literature value that is itself recalled. The numbers on the page (271.4 Hz, 3.76 ms, Q 3.21) agree with the paper's measured values to about 1 percent, which is reassuring but not a verification of the coefficients. **Reading the coefficients at the paper (or a published table, e.g. Berti, Cardoso and Will 2006 Table VIII, or the Leaver-method data of Berti's online ringdown tables) should come before any new wording.**
- **Image candidates (none fetched, so no licence known):** LIGO's GW250114 strain and spectrogram plots (LIGO Caltech / LIGO Lab / the paper), NASA or SXS merger-and-ringdown visualisations (NASA SVS), a photograph of a bell or a struck glass for the daily-life comparison (a public-domain or CC picture). Any picture of the signal carries the answer (the pitch, the fade) and may be used only after the results. A simulation or artist's concept must be labelled imagined or calculated (§14).
- **Overlap with other experiments.** Black Holes 8 (spin), Gravitational Waves 1, 2 and 4 and the learner's 17 (the same event, the masses, spin and redshift) come before; the learner's 19 (the heaviest merger, GW231123) comes after and rings at a lower pitch. A field guide should point to them, not repeat them.
- **No render test** was found for this page (`ls src/components` shows no `BlackHoleRingdown*.test.tsx`); the physics module has a 504-line test file.
- **Chapter summary and "What's next"** (`src/App.tsx:226`, `:1165`) not re-read; any status change from the source re-check must reach them.
- **Not on any plan:** this experiment is not in `docs/audit/PROGRESS.md` or `docs/AUDIT-PLAN.md`; the owner's decision is needed on adding it.

## Smaller points, not re-verified
- The worked numbers in the picture captions, the check-up table, the tables and the "Words and formulas" entries (271.4 Hz, 249 Hz, 1.011, "about one swing").
- The tutor in full, including whether its observe and compare prompts name the white marks.
- The page at narrow widths.

## Decisions for the owner
1. **Scope.** Items 1, 2 and 5 first as one small step (Start over always visible, the lock note, the stale "not built yet" line); items 3, 4 and 6 later as separate steps, each with wording drafted and approved first. (Recommended, as for Experiments 15, 17 and 18.)
2. **Add a row for this experiment to `docs/audit/PROGRESS.md`** and a line to `docs/AUDIT-PLAN.md` §2. (Recommended; I will not edit either without your say-so.)
3. **Source re-check** (read-only) before any wording: the fit's coefficients at the paper or a published table (the key gap above); arXiv:2509.08099 read as far as possible (the 251.7 Hz and 4.09 ms figures, the overtone, the confidence); any refereed or revised version; arXiv:2605.03576 beyond its abstract; anything new on ringdown tests since 26 October 2026; plain official pages (LIGO, Caltech, NASA) for ringdown or quasi-normal modes; image candidates with licences; and an early-reveal check, on raw page text, of the two pre-run links. (Recommended.)
4. **Image candidates:** a real GW250114 signal picture (after the results only), a merger and ringdown visualisation, a bell for the introduction. Or none until a suitable one is found.
5. **Save this report:** done (this file). Nothing is committed.

## Not checked
The page in a browser, the tutor in full, the picture captions, the tables' numbers, narrow widths, other browsers, keyboard use, the test suite, every link, the chapter summary in `src/App.tsx`, and the specification's "Facts that may change" table.
