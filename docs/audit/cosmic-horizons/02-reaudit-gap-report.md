# Re-audit gap report: Cosmic Horizons Experiment 2 (Does dark energy change?)
Date: 2026-12-08 | Specification: `docs/experiments/cosmic-horizons/02-does-dark-energy-change.md` | Components: `src/components/EvolvingDarkEnergyExperiment.tsx` (1672 lines), `EvolvingDarkEnergyTutor.tsx` (225 lines) | Physics module: `src/physics/evolvingDarkEnergy.ts` | Status: read-only, nothing changed, no tests run

## Why a second audit
Experiment 2 was audited on 2026-11-03 (`965f0db`, `f1cc968`; first report `02-gap-report.md`) and met Rules A to E as they stood. The owner set further rules after that date: Start over always visible and the lock note (2026-11-07), links and words (2026-11-07), Gravity 7 as the standard (2026-11-28) and exciting introductions (2026-12-06). This report checks the page against those. It follows the re-audit of Experiment 1 (commits `bfac89b`, `91cc668`, `c82a867`).

## Gaps
| # | Rule (date set) | Result | Evidence |
|---|---|---|---|
| 1 | Start over always visible, greyed out until there is something to clear and while a run plays (2026-11-07) | **Not met.** The button renders only when `status === 'complete'`. | `EvolvingDarkEnergyExperiment.tsx:591` |
| 2 | Locked-prediction note: "Your prediction is locked while you try other settings. To change it, press Start over." (2026-11-07) | **Not met.** No such text. The guess buttons grey out after Run with no explanation. | `:580` area (`disabled={status !== 'idle'}`) |
| 3 | Introduction hooks and excites the learner (2026-12-06) | **Not met.** Opens with the status line, then "The question. Is dark energy always the same strength, or does it change as the universe grows older?" It is clear, but it is a question and not a story. The thermostat comparison comes only in the second paragraph. | `:275`-`:285` |
| 4 | Gravity 7 standard: credited public images, a field guide after the tutor, a generous link list (2026-11-28) | **Not met.** No images, no field guide, 5 links (one paper, DESI's guide, NASA dark energy, NASA stellar explosions, ESA/Hubble supernova). | `:426`-`:462` |
| 5 | Parts 2 to 4 appear after the first Run (2026-11-07) | **Met.** They show when the run completes. | `:1258`, `:1656` |
| 6 | Links and Words above Part 1 (2026-11-07) | **Met** for placement: both sit above Part 1. The words box (`ReferencePanel`) is the project's collapsed box. | `:467` |
| 7 | "As of" dates | **Stale.** The status line, the links line and the tutor's closing say "as of October 2026". | `:275`, `:431`, `EvolvingDarkEnergyTutor.tsx:212` |

## Smaller points, not re-verified
- The introduction's DESI numbers (14 million galaxies and quasars, the 500 million light-year spacing), the three fits (Pantheon+ 2.8, Union3 3.8, DES Y5 4.2 sigma), the DES recalibration (4.2 to 3.2, arXiv:2511.07517) and the July 2026 DESI Lyman-alpha analysis (2.7 and 3.2 sigma, arXiv:2607.27410) were checked in October and November. They have not been re-read since.
- Worked moments in the three picture captions use the chosen collection's numbers or an invented example: not re-read this time.
- Tutor not read in full. Its sigma and "hint, evidence, discovery" arithmetic (about 1 in 3.5 million for 5 sigma) matches Experiment 1's tutor.

## Decisions for the owner
1. **Scope.** Items 1 and 2 first as one small step; items 3 and 4 later as separate steps, each with wording drafted and approved first. (Recommended, as with Experiment 1.)
2. **Source re-check** (read-only) of the five links and the key numbers before any wording is drafted, including whether anything newer than July 2026 exists for DESI or the Dark Energy Survey. (Recommended.)
3. **Save this report:** done.

## Not checked
The page in a browser, the tutor in full, the picture captions, narrow widths, other browsers, keyboard use.
