# Re-audit gap report: Cosmic Horizons Experiment 7 (Do we need dark matter, or does gravity change? Wide binary stars)
Date: 2026-12-09 | Specification: `docs/experiments/cosmic-horizons/07-wide-binary-stars.md` | Components: `src/components/WideBinariesExperiment.tsx` (1872 lines), `WideBinariesTutor.tsx` (260 lines) | Physics module: `src/physics/wideBinaries.ts` (+ `.test.ts`) | Status: read-only, nothing changed, no tests run

## Why a second audit
Experiment 7 was audited on 2026-11-03 (first report `07-gap-report.md`, record `07-draft-wording.md`) and met Rules A to E as they stood. The owner set further rules after that date: Start over always visible and the lock note (2026-11-07), links and words (2026-11-07), Gravity 7 as the standard (2026-11-28) and exciting introductions (2026-12-06). This report checks the page against those. It follows the re-audits of Experiments 1 to 6.

## Gaps
| # | Rule (date set) | Result | Evidence |
|---|---|---|---|
| 1 | Start over always visible, greyed out until there is something to clear (a chosen guess or a run) and while a run plays (2026-11-07) | **Not met.** The button renders only after the first Run (`hasRun`), and is never greyed. | `WideBinariesExperiment.tsx:1281` |
| 2 | Locked-prediction note (2026-11-07) | **Not met.** The page says "Your predictions are recorded and not marked here" but not that they are locked until Start over. Whether the choice buttons are actually disabled after Run is not checked. | `:1298` |
| 3 | Introduction hooks and excites the learner (2026-12-06) | **Not met.** It opens with the status line ("Where this stands... Contested"), then "The question. Galaxies spin faster than...", then "Where we left off" and a dark matter versus dark energy explainer. A hook that fits: two stars so far apart that light takes weeks to cross between them, and Gaia watching them crawl. It must not give the 1.4, the square-root speed ratio or the 18 to 20 percent (Prediction 1), or the hidden-companion effect (Prediction 2) (§12). | `:1038`-`:1070` |
| 4 | Gravity 7 standard: credited public images, per-picture captions, a generous link list, a field guide after the tutor (2026-11-28) | **Not met.** No images and no field guide. Links: three plain pages before the run (NASA multiple star systems, ESA Gaia, CERN dark matter) and nine arXiv papers after the results. Per-picture captions exist from the first audit and are not re-read here. | `:1195`-`:1210`, `:699`-`:710`, `:1835`-`:1848` |
| 5 | Parts 2 to 4 appear after the first Run (2026-11-07) | **Met.** All three are gated on `done` (run complete), with no extra step. | `:1575`, `:1635`, `:1853` |
| 6 | Links and Words above Part 1 (2026-11-07) | **Met, by earlier design.** The words box and plain-page links sit above Part 1; the papers wait until after the results because their summaries state what the predictions ask (§12). | `:1193`, `:1215` |
| 7 | "As of" dates | **Stale.** "As of October 2026" appears in the status line, the links line and Picture 3's text. | `:1042`, `:1195`, `:1499` |

## Other findings
- **This is a live dispute, so the facts may have moved.** The page rests on nine papers up to March 2026 (Saad and Ting) and a September 2026 revision of Chae et al. (2601.21728). I have not searched for anything after those: new analyses from Banik, Chae, Pittordis or others, replies to Saad and Ting, or Gaia's next data release. Gaia Data Release 4 was planned for December 2026 (from my memory of ESA's schedule, not checked); if it is out, or has a firm date, the "what would settle it" part of the page needs the owner's decision. Needs the source re-check below before any wording is drafted.
- **The status label is "Contested".** If one side has since conceded or a decisive result is out, the label and the tutor need the owner's decision.
- **Links not re-fetched.** None of the twelve links was fetched this time; the specification's source table has the October and November fetch dates.
- **No plain official page** is recorded in the specification for some ideas the introduction explains (MOND, wide binaries themselves, sigma). Check the specification's source table for the exact rows; to be re-searched (§29 rule 3(c)).
- **Image candidates (none fetched, so no licence known):** ESA Gaia's sky map and spacecraft images (ESA usually uses CC BY-SA 3.0 IGO, to be confirmed on the page), and a Hubble or Webb image of a binary or multiple star for the hook. No existing image in `public/images/` fits; the one in `cosmology-darkmatter/` is a galaxy picture.
- **Possible overlap with later experiments.** Experiment 6 (dark-matter particles) is the previous chapter and Experiment 8 (antimatter) is unrelated; no duplication risk found. A field guide should point forward only where a later chapter really covers the idea.
- **§12 check on the title and recap.** The title ("Do We Need Dark Matter, or Does Gravity Change?") and Experiment 6's "What's next" line do not state the answers. I did not find a spoiler.

## Smaller points, not re-verified
- The worked numbers in the three picture captions and Drawing A (Part 2), the six-row check-up, and the tutor: not re-read this time.
- The 36-binaries γ = 1.60 versus 1.00 figures and the sigma values (19 sigma for Banik, 5 and 10 for Chae): checked in October and not re-read since.

## Decisions for the owner
1. **Scope.** Items 1 and 2 first as one small step; items 3 and 4 later as separate steps, each with wording drafted and approved first. (Recommended, as for Experiments 1 to 6.)
2. **Source re-check** (read-only) before any wording: anything newer on wide binaries (papers, rebuttals), Gaia DR4's status, the twelve links, plain pages for MOND and wide binaries, and image candidates with licences for the hook. (Recommended.)
3. **Save this report:** done (this file). Nothing is committed.

## Not checked
The page in a browser, the tutor in full, the picture captions, narrow widths, other browsers, keyboard use, the test suite.
