# Re-audit gap report: Cosmic Horizons Experiment 1 (Two measurements of the expansion rate: the Hubble tension)
Date: 2026-12-08 | Specification: `docs/experiments/cosmic-horizons/01-hubble-tension.md` | Components: `src/components/HubbleTensionExperiment.tsx` (1458 lines), `HubbleTensionTutor.tsx` (234 lines) | Physics module: `src/physics/hubbleTension.ts` | Status: read-only, nothing changed, no tests run

## Why a second audit
Experiment 1 was audited on 2026-11-03 (`31a16e7`, `4fb67a5`, `9ae0a20`; first report: `01-gap-report.md`) and met Rules A to E as they stood. The owner set further rules after that date: links and words above Part 1, Start over always visible, Parts 2 to 4 after the first Run (all 2026-11-07), Gravity 7 as the standard (2026-11-28), and exciting introductions (2026-12-06). This report checks the page against those.

## Gaps
| # | Rule (date set) | Result | Evidence |
|---|---|---|---|
| 1 | Start over always visible, greyed out until there is something to clear and while a run plays (2026-11-07) | **Not met.** The button renders only when `status === 'complete'`. | `HubbleTensionExperiment.tsx:628` |
| 2 | Locked-prediction note: "Your prediction is locked while you try other settings. To change it, press Start over." (2026-11-07) | **Not met.** No such text. The guess buttons grey out after Run with no explanation. | `:603` |
| 3 | Introduction hooks and excites the learner (2026-12-06) | **Not met.** Opens with "Where this stands… Contested", then "The question. In Cosmology Experiment 1 we saw…". Clear but flat. | `:274`-`:293` |
| 4 | Gravity 7 standard: credited public images, a field guide after the tutor, a generous link list (2026-11-28) | **Not met.** No images, no field guide, 7 links (5 papers, 2 plain pages). The ESA page is a 2013 release. | `:462`-`:506` |
| 5 | Parts 2 to 4 appear after the first Run (2026-11-07) | **Met.** Shown when the run completes. | `:1127`, `:1436` |
| 6 | Links and Words above Part 1 (2026-11-07) | **Partly met.** Both sit above Part 1. Not confirmed that the words panel starts collapsed. | `:509` |

## Smaller points, not re-verified
- Worked moment with real numbers: Picture 3 uses live numbers (`:1106`). Pictures 1 and 2 were not re-read; the 2026-11-03 report said they used an invented 120.0 / 121.0 example.
- Dates and figures: the intro says numbers were checked on 16 October 2026; the `App.tsx` summary cites 73.50 ± 0.81 (2026). Re-check against sources.
- Tutor not read in full this time.

## Owner's decisions (2026-12-08: "all defaults")
1. Scope: items 1 and 2 first as one small step; items 3 and 4 later as separate steps, each with wording drafted and approved first.
2. Source re-check (read-only) of the 7 links and key numbers before any wording is drafted: yes.
3. Save this report: yes.

## Not checked
The page in a browser, the tutor in full, Pictures 1 and 2 captions, narrow widths, other browsers, keyboard use, whether the words panel starts collapsed.
