# Re-audit gap report: Cosmic Horizons Experiment 6 (Where is the dark matter?)
Date: 2026-12-09 | Specification: `docs/experiments/cosmic-horizons/06-where-is-the-dark-matter.md` | Components: `src/components/DarkMatterSearchesExperiment.tsx` (1614 lines), `DarkMatterSearchesTutor.tsx` (240 lines) | Physics module: `src/physics/darkMatterSearches.ts` | Status: read-only, nothing changed, no tests run

## Why a second audit
Experiment 6 was audited on 2026-11-03 (`17d78eb`, `4072afc`, `afb43a3`, `f592ba6`; first report `06-gap-report.md`) and met Rules A to E as they stood. The owner set further rules after that date: Start over always visible and the lock note (2026-11-07), links and words (2026-11-07), Gravity 7 as the standard (2026-11-28) and exciting introductions (2026-12-06). This report checks the page against those. It follows the re-audits of Experiments 1 to 5.

## Gaps
| # | Rule (date set) | Result | Evidence |
|---|---|---|---|
| 1 | Start over always visible, greyed out until there is something to clear and while a run plays (2026-11-07) | **Not met.** The button renders only when `status === 'complete'`. | `DarkMatterSearchesExperiment.tsx:763` |
| 2 | Locked-prediction note (2026-11-07) | **Not met.** The page says "Your predictions are recorded and not marked here" but not that they are locked until Start over. | `:777` |
| 3 | Introduction hooks and excites the learner (2026-12-06) | **Not met.** Opens with the status line, then "The question. If dark-matter particles are passing through the Earth all the time, why has no one caught one?", then "Where we left off" (a recap of Cosmology 4 and 7 and Experiments 1 to 5). The question is close to a hook but sits after the status line and before any scene; the hook that fits is a detector deep underground waiting for one atom to be bumped. It must not give the counts or the significance that the two predictions ask for (§12). | `:514`-`:535` |
| 4 | Gravity 7 standard: credited public images, a field guide after the tutor, a generous link list (2026-11-28) | **Not met.** No images and no field guide. Links: five plain pages before the run (CERN, NASA, LZ's site, SLAC, Imperial) and five papers after the results (LZ 2026, Yuan, Chattaraj, LZ 2025, XENONnT 2025). | `:662`-`:690`, `:1565`-`:1590` |
| 5 | Parts 2 to 4 appear after the first Run (2026-11-07) | **Met.** | `:1308`, `:1364`, `:1596` |
| 6 | Links and Words above Part 1 (2026-11-07) | **Met, by earlier design.** The words box and plain-page links sit above Part 1; the papers are kept until after the results because their summaries state what the predictions ask (§12). | `:662`, `:694` |
| 7 | "As of" dates | **Stale.** The status line and the links line say "as of October 2026". | `:516`, `:664` |

## Other findings
- **This experiment's facts are the most time-sensitive in the group.** It rests on LZ's December 2025 limits, an unexplained single event reported in September 2026 and two September 2026 papers about it (Yuan, Chattaraj). I have not searched for anything after those (a follow-up from LZ, XENONnT or PandaX; a confirmation or an explanation of the event). Needs the source re-check below before any wording is drafted.
- **The "unexplained event" is the status label's second half** ("Open: what it is, and what one unexplained event means"). If it has since been explained, the status label and the tutor would need the owner's decision.
- **Links not re-fetched.** None of the ten links was fetched this time; the specification's table has the October and November fetch dates. The first report records that the LZ collaboration's December 2025 paper was not found and one news page could not be fetched, so those gaps may now be closable.
- **No plain official page** is recorded for some ideas in the introduction (check the specification's source table for the exact rows, to be re-searched).
- **Existing images that could be reused:** `public/images/cosmology-darkmatter/ngc4414-hubble-potw2444a.jpg` (Cosmology 4). It is a galaxy picture, so it fits the "where we left off" paragraph but not the detector. A picture of the LZ detector (SLAC, SURF or LZ's site) would fit the hook better; none has been fetched, so no licence is known.
- **A title and recap check (§12).** The title ("Where Is the Dark Matter?") and Experiment 5's "What's next" line do not state the counts or the significance. I did not find a spoiler.

## Smaller points, not re-verified
- LZ's 2025 limit and exposure, XENONnT's limit and the September 2026 event's local and global significance (3.4 sigma local, as the page uses it): checked in October and November and not re-read since.
- Worked moments in the three picture captions and Part 2's drawing: not re-read this time.
- Tutor not read in full.

## Decisions for the owner
1. **Scope.** Items 1 and 2 first as one small step; items 3 and 4 later as separate steps, each with wording drafted and approved first. (Recommended, as for Experiments 1 to 5.)
2. **Source re-check** (read-only) before any wording: whether anything newer exists on LZ, XENONnT or PandaX limits and on the September 2026 event; the ten links; the LZ December 2025 paper; image candidates with licences for the hook. (Recommended.)
3. **Save this report:** done.

## Not checked
The page in a browser, the tutor in full, the picture captions, narrow widths, other browsers, keyboard use, the test suite.
