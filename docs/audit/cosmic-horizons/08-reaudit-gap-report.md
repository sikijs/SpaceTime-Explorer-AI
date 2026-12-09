# Re-audit gap report: Cosmic Horizons Experiment 8 (Does antimatter fall down? ALPHA-g)
Date: 2026-12-09 | Specification: `docs/experiments/cosmic-horizons/08-does-antimatter-fall-down.md` | Components: `src/components/AntimatterGravityExperiment.tsx` (1902 lines), `AntimatterGravityTutor.tsx` (254 lines) | Physics module: `src/physics/antimatterGravity.ts` (+ `.test.ts`) | Status: read-only, nothing changed, no tests run

## Why a second audit
Experiment 8 was audited on 2026-11-03 (first report `08-gap-report.md`, record `08-draft-wording.md`) and met Rules A to E as they stood. The owner set further rules after that date: Start over always visible and the lock note (2026-11-07), links and words (2026-11-07), Gravity 7 as the standard (2026-11-28) and exciting introductions (2026-12-06). This report checks the page against those. It follows the re-audits of Experiments 1 to 7.

## Gaps
| # | Rule (date set) | Result | Evidence |
|---|---|---|---|
| 1 | Start over always visible, disabled until there is something to clear (a chosen guess or a run) and while a run plays (2026-11-07) | **Not met.** The button renders only after the first Run (`hasRun`). | `AntimatterGravityExperiment.tsx:1156` |
| 2 | Locked-prediction note (2026-11-07) | **Not met.** The page says "Your predictions are recorded and not marked here" but not that they are locked until Start over. The choice buttons are disabled after Run (`disabled={hasRun}`). | `:1174`, `:1137` |
| 3 | Introduction hooks and excites the learner (2026-12-06) | **Not met.** It opens with the status line, then "The question. Drop a ball and it falls..." (the Apollo 15 drop). That is a fair opening but it is a question, not a scene. A hook that fits: a handful of antihydrogen atoms held in a tube 25 centimetres long, the magnets switched off, and a count of which end they leave from. It must not give the measured ratio (0.75), the "about 20 percent" or the sigma numbers beyond what the approved status line already says before the run (§12). | `:910`-`:935` |
| 4 | Gravity 7 standard: credited public images, per-picture captions, a generous link list, a field guide after the tutor (2026-11-28) | **Not met.** No images and no field guide. Links: three plain pages before the run (CERN antimatter, NASA Apollo 15, CERN accelerator schedule) and three after the results (the Nature paper on PMC, CERN's news item, arXiv:2503.22471). Per-picture captions exist from the first audit and are not re-read here. | `:1076`-`:1090`, `:662`-`:680` |
| 5 | Parts 2 to 4 appear after the first Run (2026-11-07) | **Met.** All are gated on `done`. | `:1464`, `:1585`, `:1887` |
| 6 | Links and Words above Part 1 (2026-11-07) | **Met, by earlier design.** The papers wait until after the results because their summaries state what the predictions ask (§12). | `:1070`, `:1092` |
| 7 | "As of" dates | **Stale.** "As of October 2026" appears in the status line, the links line and the Results status label. The tutor and Table 3's note say the plans are as of March and December 2025 and that no newer result was found, "although the search was limited". | `:914`, `:1072`, `:1596`, `:1816`, tutor `:241` |

## Other findings
- **The most likely facts to have moved:** the page says the repeat in 2024 gave about 20 to 25 percent, that ALPHA plans a much better measurement (and to use the existing machine or wait for CERN's Long Shutdown 3), and that AEgIS and GBAR have no result yet. I have not searched for anything after December 2025: a new ALPHA-g result or paper, AEgIS or GBAR results, or the status of CERN's Antiproton Decelerator during Long Shutdown 3. Needs the source re-check below before any wording is drafted.
- **The CERN accelerator-schedule link is about dates that may have changed.** It is a plain official page and is visible before the run; its line says "when the machines restart", which is a time-sensitive claim.
- **A December 2025 paper that argues the result is "inconclusive"** is recorded in the specification as seen in a search and **not read**. If it is now readable (an arXiv version), it is a candidate for the field guide's "what the teams say" section, with its side stated.
- **The two precisions (about 20 and about 25 percent)** are already explained in Table 3. The field guide could carry a short version, but that overlaps Table 3, so it should point to it and not repeat it.
- **No plain official page** is recorded in the specification for some ideas the introduction explains (check its source table for the exact rows, to be re-searched, §29 rule 3(c)); ALPHA's own site and CERN's news pages are the likely sources.
- **Image candidates (none fetched, so no licence known):** CERN's ALPHA-g photographs and diagrams (CERN's media usually carry a CC BY or CC BY-SA licence, to be confirmed on each page) and the Nature paper's figure (not to be reproduced; Nature's licence for this paper on PMC is to be read). No existing image in `public/images/` fits.
- **Overlap with other experiments.** Experiment 9 (clocks and height) and Experiment 10 (time on the Moon) are the next chapters, and Gravity 1 (the equivalence principle) is earlier; the field guide should point to them and not repeat them.
- **§12 check on the title and recap.** The title ("Does Antimatter Fall Down?") and Experiment 7's "What's next" line do not state the answer. I did not find a spoiler.

## Smaller points, not re-verified
- The worked numbers in the three picture captions, the four tables (including Table 3's two precisions) and the tutor, and the 0.75 ± 0.13 ± 0.16 and 2.9 × 10⁻⁴ figures: checked in October and not re-read since.
- The tutor in full.

## Decisions for the owner
1. **Scope.** Items 1 and 2 first as one small step; items 3 and 4 later as separate steps, each with wording drafted and approved first. (Recommended, as for Experiments 1 to 7.)
2. **Source re-check** (read-only) before any wording: anything newer from ALPHA, AEgIS or GBAR; the status of CERN's schedule; the December 2025 "inconclusive" paper; the six links; plain pages for the ideas the introduction explains; image candidates with licences for the hook. (Recommended.)
3. **Save this report:** done (this file). Nothing is committed.

## Not checked
The page in a browser, the tutor in full, the picture captions, narrow widths, other browsers, keyboard use, the test suite.
