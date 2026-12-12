# Re-audit gap report: Evidence and Imagination Experiment 1 (Can a Wormhole Exist? What Would It Take to Hold One Open?)
Date: 2026-12-12 | Specification: `docs/experiments/evidence-and-imagination/01-can-a-wormhole-exist.md` | Components: `src/components/WormholeExperiment.tsx` (386 lines), `WormholePictures.tsx` (598), `WormholeResults.tsx` (270), `WormholeTutor.tsx` (162), `WormholeFieldGuide.tsx` (229), `WormholeWordsBox.tsx` (64), `WormholeImages.tsx` (87) | Physics module: `src/physics/wormholes.ts` (+ `.test.ts`, 45 tests) | Render tests: `WormholeExperiment.test.tsx` (163 lines, 15 tests) | Status: read-only. Nothing was changed. No source was re-fetched yet (that is the next step, the source re-check) and the page was not viewed in a browser.

Step 7a of the clean-up plan, started at the owner's "commit and go to step 7a" on 2026-12-12. It follows the same cycle as the Cosmic Horizons re-audits: this gap report, a source re-check, draft wording, a build, each with the owner's approval.

## What is already in place (so it is not redone)
- **The original build** (2026-10-29): physics model, two predictions, a five-stage run, three pictures, Drawing A, results (check-up and three tables with notes), tutor, chapter summary; Experiment 1 of the group, so it opens the sidebar group.
- **The Gravity 7 pass** (2026-12-03, three stages, `01-draft-wording.md`, commits `81288d5`, `9cf22d9`, `e371042`): Start over from the first screen and the locked-prediction note; a collapsed "Words and formulas" box (16 words; the five formulas only after the run); ESO's artist's picture of a folded sheet in the introduction and the Bossinas NASA art after the tutor; five plain links before Part 1 and the papers after the run; the Fuller–Wheeler and Einstein–Rosen abstract pages; a wormhole field guide with eight sections (a slider from `throatRadiusFraction`, a source note, "Where to next"); tutor point 7's last sentence reworded; 6 new physics tests and 15 render tests.

## Gaps against the rules in force
| # | Rule (date set) | Result | Evidence |
|---|---|---|---|
| 1 | Start over always visible, greyed out until there is something to clear and while a run plays (2026-11-07) | **Met as built** (Stage 1 of the 12-03 pass). To be confirmed in a browser. | `WormholeExperiment.tsx:264` |
| 2 | Locked-prediction note (2026-11-07) | **Met.** "Your prediction is locked while you try other settings…" appears after the run. | `:266` |
| 3 | Parts 2 to 4 appear after the first Run (2026-11-07) | **Met as built** (`{done && …}`). Part 4 also waits for both guesses. | `:297`, `:358`, `:360` |
| 4 | Links and Words above Part 1, no Part heading (2026-11-07) | **Met, with the usual placement.** Five plain pages before the run; the papers are after the run because they give the answers; a collapsed Words box. The owner should say whether "after the run" placement stays (as for Experiments 19 to 23 of Cosmic Horizons). | `:192`-`:216`; `WormholeResults.tsx:237`-`:261` |
| 5 | Introduction hooks and excites the learner (2026-12-06) | **Not met.** The page opens with a bold status line ("Status as of October 2026: Open…") and then "The question. Films often show a wormhole as a tunnel that joins two faraway places…", which is a fair setup and not a hook. This page was built on 2026-12-03, before the rule. The topic has strong, safe hooks (see Decision 2). | `:116`-`:124` |
| 6 | Gravity 7 standard: credited public pictures with captions, a generous link list, a field guide after the tutor (2026-11-28) | **Met as built.** Two credited pictures (ESO artist's picture in the introduction; Bossinas NASA art after the tutor), five links before and eleven papers after the run, a field guide of eight sections with a source note. Whether to add more pictures is the owner's decision (the owner chose no new image on 2026-12-03). | `WormholeImages.tsx`; `WormholeFieldGuide.tsx:112`-`:199` |
| 7 | "As of" dates | **Stale in four places.** "As of October 2026" is in the status line, the "Want to know more?" paragraph, the echo-search sentence and Part 3's status box. | `:117`, `:194`, `:38`; `WormholeResults.tsx:66` |
| 8 | The page does not say more than the sources say; every claim that is not from a source is flagged as the page's own | **Partly met.** The page flags its own comparisons, but six items are still unsourced or read only through summaries (see "Source gaps" below). | spec "Open items" |
| 9 | Predictions (Rule A) and reading the results (Rule B) | **Met as built** per the 12-03 gap report. Not re-read line by line. | `01-gap-report.md` |
| 10 | The tutor marks the guess only in its explanation (§12, §13) | **Met as built** (points 1 to 7). Not re-read. | `WormholeTutor.tsx:130`-`:154` |
| 11 | Render tests for the experiment page | **Present** (15). The field guide has render tests for its text and links, not for the slider's behaviour (the suite has no click-testing). | `WormholeExperiment.test.tsx` |

## Source gaps carried from the specification (what the re-check should try to close)
1. **Morris and Thorne (1988) has never been read in any form.** The page's throat shape, the "about one Jupiter per metre" figure, the 1.57 gap between its two mass formulas (π/2) and the tension formula rest on Lobo's review (abstract only), Kuhfittig's 2022 paper (ar5iv text, which repeats the 1988 figures) and search summaries. A text copy on archive.org was blocked by the permission classifier on 2026-10-29 and was not pursued, as agreed with the owner. **The re-check should use the arXiv copy of Lobo's review (full text) and Visser's and Kuhfittig's, which are open, and say plainly that the 1988 paper itself was not read.**
2. **No full text of any paper was read.** The Nature paper on the quantum-processor "wormhole", Kobrin, Schuster and Yao, Cardoso and Pani, Ford and Roman (quantum inequalities) and Lamoreaux 1997 are known through abstracts and summaries.
3. **No plain official page for exotic matter, negative energy, the Casimir effect or gravitational-wave echoes** (§29 rule 3(c), recorded on the page). The search should be repeated; only pages that are fetched and read may be linked.
4. **Unsourced comparisons in the tutor and the guide** (flagged on the page as its own): the magnifying glass, the collapsing bridge, the trampoline, the torsion pendulum, "Planck length about 10⁻³⁵ metres", "smaller than an atom's nucleus". The owner may keep them as the page's own words or ask for sources.
5. **The Casimir figures:** `E/A = −π²ħc ÷ (720 d³)` (the module, `wormholes.ts:217`) is the standard energy per area for ideal plates; the specification's source table writes d⁴ (the energy per volume). The module is right; the specification line is a typo to fix when the specification is next edited (with the owner's approval).
6. **Several facts may have moved since the 2026-10-29 and 2026-12-03 reads:** the echo searches (Wu and others, December 2025, revised June 2026; Lai and others on GW231123, February 2026, revised October 2026), any new analysis or comment on the quantum-processor "wormhole", new papers on traversable wormholes and quantum inequalities, and NASA's wording or addresses (the Cosmicopia page is a 2005 page kept in NASA's archive). **None has been searched for since 3 December.**

## Other findings (not rule failures)
- **The "Open" status.** The page's one-word status is "Open", with "What the equations say" labelled settled. The status line, the results box, the chapter summary and the Evidence and Imagination blurb in `App.tsx` should be re-read for wording, dates and numbers after any change. The group blurb at `App.tsx:161` says "as of October 2026" and is left until the end of Step 7, as planned.
- **The chapter summary** (`wormholeSummary()` in `App.tsx`) builds its numbers from the physics module, so it cannot drift from the page. Its text has no date and says "Two searches of gravitational-wave data for echoes found nothing significant", which needs re-checking if the re-check finds a third.
- **Overlap.** Evidence and Imagination 2 (time travel) follows; the field guide already points forward rather than repeating it. Black Holes 1 to 11 come earlier in the learner's journey and cover the black-hole side.
- **Not viewed in a browser:** the field guide's sections 3 to 8 have never been viewed on screen (the 12-03 report says so); narrow widths, other browsers, keyboard use of the slider and a real learner were never checked.

## What a re-audit pass could add (proposals, none drafted)
1. **A hook** (Gap 5), written to the 2026-12-06 rule, placed before "The question", giving no answer to either prediction (whether a traveller can cross the simplest wormhole; how much negative mass holding one open takes). Candidates: the 2022 headlines about a "wormhole" made in a quantum computer (the tutor's point 5 explains it after the run, so the hook only names the headline), or the contrast between films and equations.
2. **Dates and numbers refreshed** from the source re-check (Gap 7), with "as of December 2026" only where the check was made.
3. **Source updates** from the re-check (Gaps 1 to 3 and 6), each stated on the page with how it was read.
4. **More links** after the run only where a source is fetched and read.
5. **A browser check** of the whole page, including the field guide's eight sections (Gap 11 and "Not viewed").

## Decisions for the owner (the defaults used if the owner answers "all defaults")
1. **Scope.** Default: the full cycle for this experiment (source re-check, draft wording, build), changing only what the re-check finds stale or what the new rules require, and keeping the approved physics, predictions, pictures, tables and the existing tutor points unchanged.
2. **A hook.** Default: yes, built from the 2022 "wormhole" headlines and the contrast with films, naming no answer, and checked for §12 against both predictions.
3. **Morris and Thorne.** Default: do not pursue the archive.org copy; read Lobo's full text, Visser's and Kuhfittig's open papers instead, and keep saying on the page that the 1988 paper itself was not read.
4. **The page's own comparisons** (magnifying glass, collapsing bridge, trampoline, torsion pendulum, Planck length, nucleus). Default: keep them, flagged as the page's own, as now.
5. **New pictures.** Default: none (the owner chose none on 2026-12-03); a picture is added only if the re-check finds one with a clear free licence and the owner asks.
6. **The placement of papers "after the run".** Default: unchanged.
7. **The specification's Casimir typo** (d⁴ for d³ in the source table). Default: fix it in the same edit as the other records, after the build and the owner's review.
8. **Records.** Default: after the build, update the specification (with the owner's approval), `DEVELOPMENT-STATE.md` and the tracker, as for Gravity 1.

## What was and was not checked in this report
- **Read:** the status line, the whole introduction, the links before Part 1, and the first parts of the page's structure (`WormholeExperiment.tsx:110`-`:215`, the Part gates); the heads of the tutor points and the field guide's section titles; the Results link list; the chapter summary function; the specification's sources, facts that may change and open items; the 12-03 gap report; the module's Casimir lines.
- **Not read:** the physics module in full, the picture captions, Results' notes, the tutor's points in full, the field guide's text, the render tests.
- **Not done:** any browser view; any source fetch; any change to the code or the documents.
