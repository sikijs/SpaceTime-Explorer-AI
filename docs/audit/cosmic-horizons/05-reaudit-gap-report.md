# Re-audit gap report: Cosmic Horizons Experiment 5 (How early can galaxies form?)
Date: 2026-12-09 | Specification: `docs/experiments/cosmic-horizons/05-how-early-can-galaxies-form.md` | Components: `src/components/EarliestGalaxiesExperiment.tsx` (1853 lines), `EarliestGalaxiesTutor.tsx` (229 lines) | Physics module: `src/physics/earliestGalaxies.ts` | Status: read-only, nothing changed, no tests run

## Why a second audit
Experiment 5 was audited on 2026-11-03 (`7e631c2`, `144710c`; first report `05-gap-report.md`) and met Rules A to E as they stood, including the white YOUR GUESS marks, the check-up and the four Parts. The owner set further rules after that date: Start over always visible and the lock note (2026-11-07), links and words (2026-11-07), Gravity 7 as the standard (2026-11-28) and exciting introductions (2026-12-06). This report checks the page against those. It follows the re-audits of Experiments 1 to 4.

## Gaps
| # | Rule (date set) | Result | Evidence |
|---|---|---|---|
| 1 | Start over always visible, greyed out until there is something to clear and while a run plays (2026-11-07) | **Not met.** The button renders only when `status === 'complete'`. | `EarliestGalaxiesExperiment.tsx:830` |
| 2 | Locked-prediction note (2026-11-07) | **Not met.** The page says "Your predictions are recorded and not marked here" but not that they are locked until Start over. | `:846` |
| 3 | Introduction hooks and excites the learner (2026-12-06) | **Not met.** Opens with the status line, then "The question. How soon after the Big Bang could galaxies already exist, and how can we know?", then "Where we left off" (a recap of Experiments 1 to 4), then definitions. The hook that fits is the record itself: light that left a galaxy when the universe was a small fraction of its present age, caught by a telescope. It must not give the age, share or count (§12; those are the predictions). | `:540`-`:560` |
| 4 | Gravity 7 standard: credited public images, a field guide after the tutor, a generous link list (2026-11-28) | **Not met.** No images and no field guide. Links: 6 plain pages before the run and 10 papers and releases after it (16 in all). The introduction's own drawing (a stretched wave) is an illustration; no real JWST image of MoM-z14 or a deep field is shown. | `:725`-`:760`, `:1786`-`:1825` |
| 5 | Parts 2 to 4 appear after the first Run (2026-11-07) | **Met.** | `:1483`, `:1550`, `:1835` |
| 6 | Links and Words above Part 1 (2026-11-07) | **Met, by earlier design.** The words box and plain-page links sit above Part 1; the papers are kept until after the results because their summaries state what the predictions ask (§12). | `:725`, `:760` |
| 7 | "As of" dates | **Stale.** The status line, the record paragraph and the links line say "as of October 2026". | `:534`, `:625`-`:628`, `:727` |

## Other findings
- **Source gaps from the specification still stand.** "Not checked at a source": Lyman-alpha's rest wavelength and the break's explanation, `λ_observed = λ_emitted × (1 + z)`, GN-z11's and JADES-GS-z13-0's redshifts (search summaries; spec lines 301-302 and the Step 1 note), and the Naidu paper's HTML page was read only in its first 100,000 of 405,917 characters.
- **The model's 1.4 percent excess over the paper's 280 million years** (284 against 280) is shown on the page; its cause is not worked out, and the page says so.
- **Possible newer results.** The record is dated "as of October 2026". I have not searched for anything newer than MoM-z14 (z = 14.44), for a farther confirmed galaxy, or for newer counts of bright galaxies since the October 2026 review. This needs the source re-check below before any wording is drafted.
- **Link status unknown.** None of the 16 links was re-fetched this time; the specification's table has the October and November fetch dates. A page may have moved, as with the ESA science pages in Experiments 3 and 4.
- **No plain official page** for the Lyman-alpha break and for photometric against spectroscopic redshift (recorded in the specification, searched 2026-10-20). Worth one more search now; if still none, §29 rule 3(c) applies and the gap stays recorded.
- **A title and recap check (§12).** The title ("How Early Can Galaxies Form?") and the Experiment 4 "What's next" line do not state the age, the share or the count. I did not find a spoiler.

## Smaller points, not re-verified
- The four record holders' numbers (14.44, 14.32 and the others), the 182 count with range 77 to 511 and the "100 times" in ESA's announcement were checked in October and November and not re-read since.
- Worked moments in the three picture captions and the Part 2 drawing's caption: not re-read this time.
- Tutor not read in full.

## Decisions for the owner
1. **Scope.** Items 1 and 2 first as one small step; items 3 and 4 later as separate steps, each with wording drafted and approved first. (Recommended, as for Experiments 1 to 4.)
2. **Source re-check** (read-only) before any wording: whether a farther galaxy has been confirmed or the MoM-z14 numbers changed since October 2026, the 16 links, the 182 count and the October 2026 review, and another search for a plain Lyman-alpha-break page. (Recommended.)
3. **Images.** Candidates for the hook and introduction: ESA/Webb and NASA pictures of MoM-z14 or the JADES deep field. Only images whose licence and credit page I have fetched would be embedded; none is chosen yet.
4. **Save this report:** done.

## Not checked
The page in a browser, the tutor in full, the picture captions, narrow widths, other browsers, keyboard use, the test suite.
