# Re-audit gap report: Cosmic Horizons Experiment 3 (How lumpy is the universe?)
Date: 2026-12-08 | Specification: `docs/experiments/cosmic-horizons/03-how-lumpy-is-the-universe.md` | Components: `src/components/LumpinessExperiment.tsx` (1766 lines), `LumpinessTutor.tsx` (211 lines) | Physics module: `src/physics/lumpiness.ts` | Status: read-only, nothing changed, no tests run

## Why a second audit
Experiment 3 was audited on 2026-11-03 (`2b3952e`, `4f1c9b7`; first report `03-gap-report.md`) and met Rules A to E as they stood. The owner set further rules after that date: Start over always visible and the lock note (2026-11-07), links and words (2026-11-07), Gravity 7 as the standard (2026-11-28) and exciting introductions (2026-12-06). This report checks the page against those. It follows the re-audits of Experiments 1 and 2.

## Gaps
| # | Rule (date set) | Result | Evidence |
|---|---|---|---|
| 1 | Start over always visible, greyed out until there is something to clear and while a run plays (2026-11-07) | **Not met.** The button renders only when `status === 'complete'`. | `LumpinessExperiment.tsx:1121` |
| 2 | Locked-prediction note (2026-11-07) | **Not met.** No such text. | `:1118` area |
| 3 | Introduction hooks and excites the learner (2026-12-06) | **Not met.** Opens with the status line and "The question. How lumpy is the universe today, and do the different ways of measuring that lumpiness agree?" then "Where we left off". The snowdrift comparison is good, but it comes second. | `:831`-`:845` |
| 4 | Gravity 7 standard: credited public images, a field guide after the tutor, a generous link list (2026-11-28) | **Not met.** No images, no field guide. One plain page before the run (ESA weak lensing); six papers and survey pages after the results. | `:1025`, `:1715`-`:1740` |
| 5 | Parts 2 to 4 appear after the first Run (2026-11-07) | **Met.** | `:1355`, `:1750` |
| 6 | Links and Words above Part 1 (2026-11-07) | **Met, by the owner's earlier design.** The words box is above Part 1. The papers and survey pages are deliberately kept until after the results, because their summaries state what the predictions ask (§12); the introduction says so. One plain page (ESA) is above Part 1. This matches the pattern recorded for Gravitational Waves. | `:1016`-`:1018`, `:1032` |
| 7 | "As of" dates | **Stale.** The status line, the links line and the tutor's closing say "as of October 2026". | `:831`, `:1018`, `LumpinessTutor.tsx:196` |

## A point for the owner (not a rule gap)
The chapter's title, "How Lumpy Is the Universe? A Tension That Went Away, in One Survey" (`:829`), and the sidebar summary of Experiment 2's "What's next" ("a tension that went away… a disagreement between surveys shrank", `App.tsx:1011`) say before the run that a tension went away. Prediction 1 asks whether KiDS's S₈ came out lower, the same or higher when its data were re-analysed. The owner approved this title on 2026-10-19 (Decision 2), so I have not treated it as a defect. It is recorded here in case the owner wants to revisit it under §12. Default: leave it as approved.

## Smaller points, not re-verified
- The introduction's numbers (Planck's S₈ of 0.834 ± 0.016; KiDS-1000 about 3 sigma below; the KiDS-Legacy and DES Year 6 values; the 2026 review arXiv:2602.12238) were checked in October and November and not re-read since.
- Worked moments in the three picture captions: not re-read this time.
- Tutor not read in full.

## Decisions for the owner
1. **Scope.** Items 1 and 2 first as one small step; items 3 and 4 later as separate steps, each with wording drafted and approved first. (Recommended.)
2. **Source re-check** (read-only) of the links and key numbers before any wording is drafted, including whether anything newer than the DES Year 6 results (February 2026) exists. (Recommended.)
3. **The title:** leave as approved (default), or revisit.
4. **Save this report:** done.

## Not checked
The page in a browser, the tutor in full, the picture captions, narrow widths, other browsers, keyboard use.
