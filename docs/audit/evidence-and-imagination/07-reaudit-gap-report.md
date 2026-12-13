# Re-audit gap report: Evidence and Imagination Experiment 7 (Is the Microwave Sky Equally Warm in Every Direction?)
Date: 2026-12-13 | Specification: `docs/experiments/evidence-and-imagination/07-the-microwave-dipole.md` | Components: `src/components/MicrowaveDipoleExperiment.tsx` (421 lines), `MicrowaveDipolePictures.tsx` (801), `MicrowaveDipoleResults.tsx` (398), `MicrowaveDipoleTutor.tsx` (204), `MicrowaveDipoleFieldGuide.tsx` (304), `MicrowaveDipoleWordsBox.tsx` (138), `MicrowaveDipoleIntroPictures.tsx` (237), `MicrowaveDipoleImages.tsx` (87) | Physics module: `src/physics/microwaveDipole.ts` (583 lines, `.test.ts` 93 tests) | Render tests: `MicrowaveDipoleExperiment.test.tsx` (32 tests) | Status: read-only. Nothing was changed. No source was re-fetched yet (that is the next step) and the page was not viewed in a browser.

Step 7g of the clean-up plan, the last experiment of the group, run end to end at the owner's "yes, run 7g the same way" on 2026-12-13: gap report, source re-check, draft wording and build in one run, with the owner's review before any commit. The decisions below are applied on their defaults, as in 7a to 7f, and are listed again in the final report so the owner can override any of them.

## What is already in place (so it is not redone)
- **The original build** (2026-11-02): the microwave dipole as a Doppler effect (T(θ) = T₀ √(1 − β²) ÷ (1 − β cos θ)); Planck's amplitude 3362.08 µK toward Galactic l = 264.02°, b = 48.253° giving 369.8 km/s; the quasar dipole as a second, contested test; two predictions; a five-stage run with pictures; results tables with notes; Drawing A with two controls; the tutor; the chapter summary.
- **The Gravity 7 pass** (2026-12-06, owner-approved): the Planck 2018 overview read as full text and the 2025 Colloquium's text; Start over from the first screen; **an opening hook, "Can you feel how fast you are moving?"**, two drawings of the page's own (a ladder of speeds and a ladder of temperatures), "A light with a birth certificate", NASA's artist's picture of COBE and NASA's three-panel COBE picture; a collapsed "Words and formulas" box; plain links before the run and a longer list after it; tutor points 8 to 10; a seven-section field guide with two "Try it" sliders; 30 new physics tests (93 in the file) and 32 render tests.

## Gaps against the rules in force
| # | Rule (date set) | Result | Evidence |
|---|---|---|---|
| 1 | Start over always visible, greyed out until there is something to clear and while a run plays (2026-11-07) | **Met as built.** To be confirmed in a browser. | `MicrowaveDipoleExperiment.tsx` |
| 2 | Locked-prediction note; Parts 2 to 4 after the first Run (2026-11-07) | **Met as built.** | `done &&` blocks |
| 3 | Links and Words above Part 1, no Part heading (2026-11-07) | **Met.** Plain pages before the run, the papers and the pages that give answers after it, a collapsed Words box. | Experiment `:256`-`:270` |
| 4 | **Introduction hooks and excites the learner (2026-12-06)** | **Met.** The 12-06 pass, made at the owner's request to make the introduction more gripping, opens with "Can you feel how fast you are moving? Sit still in your chair. You are not moving, are you? But the Earth is turning under you…". It gives neither prediction's answer. No new hook is proposed. | `MicrowaveDipoleExperiment.tsx:138` |
| 5 | "As of" dates | **Stale in two places and one blurb:** "Status as of November 2026" (status line, also the specification's decision) and "Where this stands (as of November 2026)" (Part 3), plus "This page was written as of November 2026" (the links paragraph). The group blurb in `App.tsx` says October 2026 and waits for the end of Step 7, which this step finishes. | Experiment `:131`, `:256`; Results `:101` |
| 6 | The page does not say more than its sources say; what is the page's own is flagged | **Partly met; this page has the most contested content in the group, so the source gaps matter most here.** (a) **The quasar papers were "not read in full"**: the 2021 paper's numbers came "through a converted web copy" and its text gave nothing to the script; the 2026 reanalysis, the radio-galaxy papers and Ellis and Baldwin 1984 were abstracts or unread. (b) **The Colloquium's figures were not read** (text only, from PDF streams). (c) **The Planck tables came from arXiv's HTML copy**, "not against the PDF". (d) **Why NASA's table gives ± 0.64 where the Planck overview gives ± 0.99 is "not confirmed".** (e) **No single x and α for CatWISE was found**, so the quasar "expected 0.007" is the paper's rounded figure. (f) The FIRAS colour values are the Colloquium's quotation of a 1994 paper that was not read. (g) **NASA's own reuse terms for the COBE pictures were not read.** (h) **Four unsourced touches** in the introduction ("a sugar cube", "lit by it right now", "roughly like a bulb", "you can decide for yourself") and the Earth's two speeds come from another chapter's module. (i) **"Any newer result beyond one limited search"** is named as not checked. | Results `:115`-`:119`; `microwaveDipole.ts`; spec "Open (Gravity 7 pass)" |
| 7 | The tutor's statements of what was read match the page | **Met** (one tutor sentence was corrected on 12-06). To be re-read after the source re-check. | `MicrowaveDipoleTutor.tsx` |
| 8 | Gravity 7 standard: credited pictures with captions, a generous link list, a field guide after the tutor (2026-11-28) | **Met as built.** Two credited NASA pictures (public domain as Commons records them), two drawings of the page's own, links before and after the run, a seven-section guide with a source note. | `MicrowaveDipoleImages.tsx`; `…FieldGuide.tsx` |
| 9 | Predictions (Rule A) and reading the results (Rule B) | **Met as built.** Not re-read line by line. | spec; tutor |
| 10 | Render tests | **Present** (32 render, 93 physics). No click-testing. | test files |

## Source gaps carried from the specification and the 12-06 pass (what the re-check should try to close)
1. **The Colloquium (arXiv:2505.23526):** render and read its figures, re-verify 369.82 ± 0.11 km/s, Eq. 21's range, "over twice as large", "now exceeds 5σ", the radio-galaxy sigmas and caution, the FIRAS colour figures and the 565 and 620 km/s speeds; check for a journal reference and newer versions.
2. **The 2021 quasar paper (arXiv:2009.14826):** get its actual text and verify 1,355,352 quasars, 0.01554, the direction, 27.8°, 4.9σ and the one-sided p-value.
3. **The 2026 reanalysis** (3.27 to 3.63σ): read it and say what it concludes; check its journal status.
4. **The Planck overview's Tables 2 and 3** against the PDF; the ± 0.99 against NASA's ± 0.64.
5. **Ellis and Baldwin 1984** and **Fixsen 1994's FIRAS values**: a readable copy, if any.
6. **NASA's pages, the two pictures' credits and licences, and NASA's own COBE reuse terms; the Earth's speeds** (NASA's Earth fact sheet).
7. **New work since 6 December 2026 and in 2025 to 2026** on the quasar and radio-source dipole (and any response or rebuttal), any new CMB dipole value, and whether "Contested" still stands.
8. **Plain official pages** on the dipole, our motion relative to the microwave background and the quasar dispute; search once more.

## Other findings (not rule failures)
- **Chapter summary and "What's next"** (`microwaveDipoleSummary()` in `App.tsx`; this is the last experiment of the group): not yet re-read. The group blurb and the group recap are updated in the plan's closing step.
- **Not viewed in a browser:** the field guide's sections and sliders, the two introduction ladders and the COBE pictures at any width since 12-06; narrow widths, other browsers, keyboard use, a real learner.

## What a re-audit pass could add (proposals, none drafted)
1. **No new hook** (Gap 4).
2. **Dates and numbers refreshed** from the source re-check, "as of December 2026" only where the check was made.
3. **Source updates** (Gaps 1 to 8), each stated on the page with how it was read; and a statement of new work on the contested quasar result, at the level the sources support.
4. **A browser check** of the whole page.

## Decisions for the owner (the defaults applied, as the owner said "run 7g the same way")
1. **Scope.** Default: the full cycle (source re-check, draft wording, build), changing only what is stale or what the new rules require, and keeping the approved physics, predictions, pictures' numbers, three tables and tutor points unchanged except where the re-check corrects them.
2. **Sources.** Default: read the papers and pages in Gaps 1 to 8 directly through research agents, say on the page how each was read, mark summary-read items as such. **If a source shows the page's formula or a figure is wrong, I stop and report rather than apply a default.**
3. **The status "Contested".** Default: keep it unless the new-work search finds a source that settles the quasar question; the page shows the analyses and does not choose between them.
4. **Pictures.** Default: no new picture.
5. **The page's own material** (the four unsourced touches and the Earth's two speeds). Default: keep, flagged as the page's own, unless the re-check finds a quick official source for one.
6. **Records.** Default: after the owner's review, update the specification, `DEVELOPMENT-STATE.md` and the tracker; **no commit until the owner asks** (CLAUDE.md §28.5). This is the last experiment of Step 7, so the group blurb and recap follow as the plan's closing step.

## What was and was not checked in this report
- **Read:** `MicrowaveDipoleExperiment.tsx` around the status line, the hook and the links paragraph (grep); `MicrowaveDipoleResults.tsx` lines 101 to 118; grep matches for dates and "not read" statements across the components and module; the list of external links; the specification's Overview and the 2026-12-06 Audit Update.
- **Not read:** the physics module beyond its header comments and a few constants; `MicrowaveDipolePictures.tsx`; Tables 1 to 3 and their notes; the Words box text; the tutor's points; the field guide's section text; the render tests.
- **Not done:** any browser view; any source fetch; any change to code or documents; the tests were not run.
