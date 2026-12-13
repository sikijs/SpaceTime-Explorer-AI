# Re-audit gap report: Evidence and Imagination Experiment 6 (What Was the Early Universe's Recipe?)
Date: 2026-12-13 | Specification: `docs/experiments/evidence-and-imagination/06-the-early-universes-recipe.md` | Components: `src/components/EarlyUniverseRecipeExperiment.tsx` (438 lines), `EarlyUniverseRecipePictures.tsx` (784), `EarlyUniverseRecipeResults.tsx` (376), `EarlyUniverseRecipeTutor.tsx` (184), `EarlyUniverseRecipeFieldGuide.tsx` (304), `EarlyUniverseRecipeWordsBox.tsx` (139), `EarlyUniverseRecipeImages.tsx` (107), `EarlyUniverseRecipeTimeRuler.tsx` (115) | Physics module: `src/physics/earlyUniverseRecipe.ts` (662 lines, `.test.ts` 93 tests) | Render tests: `EarlyUniverseRecipeExperiment.test.tsx` (28 tests) | Status: read-only. Nothing was changed. No source was re-fetched yet (that is the next step) and the page was not viewed in a browser.

Step 7f of the clean-up plan, run end to end at the owner's "yes, run 7f the same way" on 2026-12-13: gap report, source re-check, draft wording and build in one run, with the owner's review before any commit. The decisions below are applied on their defaults, as in 7a to 7e, and are listed again in the final report so the owner can override any of them.

## What is already in place (so it is not redone)
- **The original build** (2026-11-01, ten steps): the early universe's recipe (the neutron share frozen at a chosen temperature, the neutrons' decay with a lifetime of 878.4 s, the locking into helium, and the helium share 2x ÷ (1 + x)); two predictions; a five-stage run with pictures; results tables with notes; Drawing A with two controls; the tutor; the chapter summary.
- **The Gravity 7 pass** (2026-12-06, owner-approved): the Particle Data Group's 2026 review (text of sections 24.1 to 24.5) as the source for Q, the neutron lifetime, D/H, the measured lithium-7, the helium formula and the standard account of the three-minute wait; Start over from the first screen; **an opening paragraph, "Before anything else: the first cooking in the universe"**; three credited pictures (ESA Planck's map, NASA/WMAP's timeline, ESA/Webb's I Zwicky 18) and a drawing of the page's own ("A ruler for time"); a collapsed "Words and formulas" box; "How could anyone know?"; PDG, CERN and NASA links after the run; tutor points 9 to 11; an eight-section field guide with two "Try it" sliders; 22 new physics tests (93 in the file) and 28 render tests.

## Gaps against the rules in force
| # | Rule (date set) | Result | Evidence |
|---|---|---|---|
| 1 | Start over always visible, greyed out until there is something to clear and while a run plays (2026-11-07) | **Met as built.** To be confirmed in a browser. | `EarlyUniverseRecipeExperiment.tsx` |
| 2 | Locked-prediction note; Parts 2 to 4 after the first Run (2026-11-07) | **Met as built.** | `done &&` blocks |
| 3 | Links and Words above Part 1, no Part heading (2026-11-07) | **Met.** Plain pages before the run, the papers and the pages that give the answers after it, a collapsed Words box. | Experiment `:268`-`:290` |
| 4 | **Introduction hooks and excites the learner (2026-12-06)** | **Probably met.** The Gravity 7 pass of the same day added "Before anything else: the first cooking in the universe. For a few minutes… the whole universe was one enormous kitchen. One second in, it was about 10 billion degrees Celsius… amounts that differ by a factor of about a thousand million." It excites and gives neither prediction's answer. It is the one hook in Step 7 already in place. The owner should say if it is enough (Decision 3). | `EarlyUniverseRecipeExperiment.tsx:~138` |
| 5 | "As of" dates | **Stale in three places:** the status line, the "Want to know more?" paragraph ("written as of October 2026") and Part 3's status box. | Experiment `:130`, `:268`; Results `:94` |
| 6 | The page does not say more than its sources say; what is the page's own is flagged | **Partly met; the weakest points are:** (a) **the PDG review's tables and figures were not read** (only its text, from raw PDF streams); (b) the two 2026 helium papers and the Burns review were read as **abstracts and "parts"**, some "through a summary"; (c) **the papers behind the deuterium and lithium measurements were never read**; (d) **the page's chosen freeze-out temperature, 0.72 MeV, has no source of its own** (the review says "about 1 MeV" and "about 1/6", which the simple rule does not reproduce together); (e) the CERN and NASA pages and ESA/Webb's copyright page were read "through a fetch helper"; (f) the page says "the 2025 and 2026 papers on a possible deuterium–lithium tension were not read and are not discussed"; (g) three sentences are the page's own. | Results `:107`-`:110`; tutor point 8; Guide `:293`-`:296` |
| 7 | The tutor's statements of what was read match the page | **Met** (point 8 was reworded on 12-06). To be re-read after the source re-check. | `EarlyUniverseRecipeTutor.tsx:166` |
| 8 | Gravity 7 standard: credited pictures with captions, a generous link list, a field guide after the tutor (2026-11-28) | **Met as built.** Three credited pictures, a drawing of the page's own, links before and after the run, an eight-section guide with a source note. | `EarlyUniverseRecipeImages.tsx`; `…FieldGuide.tsx` |
| 9 | Predictions (Rule A) and reading the results (Rule B) | **Met as built.** Not re-read line by line. | spec; tutor |
| 10 | Render tests | **Present** (28 render, 93 physics). No click-testing. | test files |

## Source gaps carried from the specification and the 12-06 pass (what the re-check should try to close)
1. **The PDG review's tables and figures.** Render and read them; spot-check every `PDG_*` constant (D/H, lithium, baryon densities, the 4.4 σ, helium 24.5 ± 0.3, the neutron lifetime and Q), and the lithium-6 and Small Magellanic Cloud statements the page takes from the text.
2. **The freeze-out temperature.** Look in open sources (the PDG text and tables, lecture notes, a review) for the standard stated freeze-out temperature (often about 0.7 to 0.8 MeV) and what n/p it gives. This decides whether the page's 0.72 MeV can be sourced or stays "the page's own choice".
3. **The 2026 helium papers and the Burns review:** fetch the full text, re-verify the page's constants and quotes (0.2458 ± 0.0013 from 54 gas clouds; EMPRESS XV's 0.2402 ± 0.0040 and its first-version 0.2387; the published prediction 0.2467 ± 0.0002; D/H 2.508 ± 0.029 against 2.445 ± 0.038; Li-7 1.45 ± 0.25 against 5.52 ± 0.20), and check version histories and journal references.
4. **The deuterium and lithium measurement papers** (Cooke and others 2018 and the PDG's attribution; the lithium plateau papers): at least their abstracts.
5. **The CERN and NASA pages, DOE's isotopes and nuclei pages, Berkeley Lab's pages, NIST's neutron page and ESA/Webb's copyright page:** re-read as raw text, including "about 10 billion degrees Celsius one second in" and "after five minutes, most of today's helium had formed" (NASA) against the review's 180 s.
6. **The three pictures' credits and licences** (ESA Planck, NASA/WMAP, ESA/Webb) as printed on their source pages.
7. **New work since 6 December 2026 and in 2025 to 2026:** helium, deuterium and lithium measurements; the possible deuterium–lithium and baryon-density tensions; the neutron lifetime puzzle; any 2026 release from NASA, ESA or CERN.
8. **Plain official pages** for how the first nuclei formed, how primordial helium is measured, and the lithium problem; search once more.

## Other findings (not rule failures)
- **Chapter summary and "What's next"** (`earlyUniverseRecipeSummary()` in `App.tsx`; the next experiment is the microwave dipole): not yet re-read. The group blurb says "as of October 2026" and waits for the end of Step 7, as planned.
- **Not viewed in a browser:** the field guide's sections and sliders, the three pictures and the time ruler at any width since 12-06; narrow widths, other browsers, keyboard use, a real learner.

## What a re-audit pass could add (proposals, none drafted)
1. **No new hook** unless the owner asks: the 12-06 opening paragraph already hooks (Gap 4).
2. **Dates and numbers refreshed** from the source re-check, "as of December 2026" only where the check was made.
3. **Source updates** (Gaps 1 to 8), each stated on the page with how it was read; the freeze-out temperature's status updated.
4. **A browser check** of the whole page.

## Decisions for the owner (the defaults applied, as the owner said "run 7f the same way")
1. **Scope.** Default: the full cycle (source re-check, draft wording, build), changing only what is stale or what the new rules require, and keeping the approved physics, predictions, pictures' numbers, three tables and tutor points unchanged except where the re-check corrects them.
2. **Sources.** Default: read the papers and pages in Gaps 1 to 8 directly through research agents, say on the page how each was read, mark helper- or summary-read pages as such. **If a source shows the page's formula or a figure is wrong, I stop and report rather than apply a default.**
3. **The opening hook.** Default: keep the 12-06 opening paragraph as the hook; add nothing new. *Alternative:* a sharper new opening.
4. **Pictures.** Default: no new picture.
5. **The page's own material** (the opening's "far hotter than any star" and "air, water, the Sun"; the field guide's gloss; the sliders' readings; the marbles). Default: keep, flagged as the page's own.
6. **Records.** Default: after the owner's review, update the specification, `DEVELOPMENT-STATE.md` and the tracker; **no commit until the owner asks** (CLAUDE.md §28.5).

## What was and was not checked in this report
- **Read:** `EarlyUniverseRecipeExperiment.tsx` lines 126 to 150 and 268 to 290; `EarlyUniverseRecipeResults.tsx` lines 94 to 112; tutor point 8; the field guide's source note; grep matches for dates and "not read" statements across the components and module; the list of external links; the specification's Overview and the 2026-12-06 Audit Update.
- **Not read:** the physics module beyond header comments and a few constants; `EarlyUniverseRecipePictures.tsx`; Tables 1 to 3 and their notes; the Words box text; tutor points 1 to 7 and 9 to 11; the field guide's section text; the render tests.
- **Not done:** any browser view; any source fetch; any change to code or documents; the tests were not run.
