# Re-audit gap report: Evidence and Imagination Experiment 2 (Can You Travel Back in Time?)
Date: 2026-12-12 | Specification: `docs/experiments/evidence-and-imagination/02-can-you-travel-back-in-time.md` | Components: `src/components/TimeTravelExperiment.tsx`, `TimeTravelIntroBlocks.tsx`, `TimeTravelPictures.tsx`, `TimeTravelResults.tsx`, `TimeTravelTutor.tsx`, `TimeTravelFieldGuide.tsx`, `TimeTravelWordsBox.tsx`, `TimeTravelImages.tsx` (2,223 lines in all) | Physics module: `src/physics/timeTravel.ts` (+ `.test.ts`, 45 tests) | Render tests: `TimeTravelExperiment.test.tsx` (22 tests) | Status: read-only. Nothing was changed. No source was re-fetched yet (that is the next step, the source re-check) and the page was not viewed in a browser.

Step 7b of the clean-up plan, started at the owner's "commit and go step 7b" on 2026-12-12. It follows the same cycle as Evidence and Imagination 1: this gap report, a source re-check, draft wording, a build, each with the owner's approval.

## What is already in place (so it is not redone)
- **The original build** (2026-10-30): the wormhole time machine in a toy model (a clock offset, a tunnel link, a closed-path test), two predictions (B's clock after the trip; do they get back before they left?), a five-stage run, pictures, results (Table 1 and two more with notes), the tutor, the chapter summary.
- **The Gravity 7 pass** (2026-12-03, owner-approved, commits `70f5e62`, `b27fd7a`, `5dd16b0`): NASA's GPS-orbit picture and ESO's folded-sheet picture (reused from Experiment 1); Start over from the first screen and the locked note; a richer introduction (an opening "strange fact"; Gödel's spinning universe; the *Contact* story, flagged as secondary; the grandfather paradox; a four-row table of real forward-time clock measurements with the 38 microseconds a day and the 11 km worked); thirteen plain links before Part 1 and seven papers and record pages after the run (eight links, plus a note on Hafele and Keating); a collapsed "Words and formulas" box; tutor points 5 and 8 corrected and points 9 and 10 added; a seven-section field guide with a slider; `gpsClockFigures`, `lightDistanceKm` and `buildUpTimeFigures` with 6 new physics tests and 22 render tests. **The 1988 paper was read by character recognition from four scanned pages (its two figures not read).**

## Gaps against the rules in force
| # | Rule (date set) | Result | Evidence |
|---|---|---|---|
| 1 | Start over always visible, greyed out until there is something to clear and while a run plays (2026-11-07) | **Met as built** (12-03 pass). To be confirmed in a browser. | `TimeTravelExperiment.tsx:299` |
| 2 | Locked-prediction note (2026-11-07) | **Met.** | `:301` |
| 3 | Parts 2 to 4 appear after the first Run (2026-11-07) | **Met as built** (`{done && …}`). Part 4 also waits for both guesses. | `:332`, `:396`, `:398` |
| 4 | Links and Words above Part 1, no Part heading (2026-11-07) | **Met, with one question.** Thirteen plain pages and a collapsed Words box are above Part 1; the papers are after the run because they give the answers. **NASA Cosmicopia, before the run, says general relativity allows "some paths… that may point to a possibility of time travel"**, which comes close to Prediction 2 ("do they get back before they left?"). See Decision 2. | `:206`-`:252`; `TimeTravelResults.tsx:222`-`:243` |
| 5 | Introduction hooks and excites the learner (2026-12-06) | **Probably met.** The introduction opens, after the status line, with "Start with a strange fact. You are travelling in time right now… The first half of that has already been answered by experiment… The second half has not." That is a hook and it gives neither prediction away. The 12-03 pass built it before the rule; the owner should say if it is enough (Decision 3). | `TimeTravelIntroBlocks.tsx:27`-`:30`; `TimeTravelExperiment.tsx:123` |
| 6 | Gravity 7 standard: credited pictures with captions, a generous link list, a field guide after the tutor (2026-11-28) | **Met as built.** Two credited pictures, thirteen links before and seven items after, a seven-section field guide with its own links with a source note. | `TimeTravelImages.tsx`; `TimeTravelFieldGuide.tsx:97`-`:197` |
| 7 | "As of" dates | **Stale in four places.** "As of October 2026" is in the status line, the opening block's forward-time sentence (`:35`), the "Want to know more?" paragraph and Part 3's status box. | `TimeTravelExperiment.tsx:35`, `:114`, `:206`; `TimeTravelResults.tsx:59` |
| 8 | The page does not say more than its sources say; what is the page's own is flagged | **Partly met.** The page flags its own working, but the closed-path rule and several comparisons are unsourced (see "Source gaps"). Two pieces of text contradict each other: the Stanford Encyclopedia link says "we read its last section only in summary" while the guide's source note says the entry was "read word for word" (3 December 2026). | `TimeTravelExperiment.tsx:242`; `TimeTravelFieldGuide.tsx:200` |
| 9 | Predictions (Rule A) and reading the results (Rule B) | **Met as built** per the 12-03 pass and the specification. Not re-read line by line. | spec |
| 10 | The tutor marks the guess only in its explanation (§12, §13) and never says time travel to the past is possible or impossible | **Met as built** (points 1 to 10). Not re-read. | `TimeTravelTutor.tsx:124`-`:165` |
| 11 | Render tests | **Present** (22). The slider's behaviour is not click-tested (the suite has no click-testing). | `TimeTravelExperiment.test.tsx` |

## Source gaps carried from the specification and the 12-03 pass (what the re-check should try to close)
1. **The closed-path rule is the page's own working.** The page says a closed path appears only when the clock offset between the mouths is longer than the light-travel time across the outside distance. The 1988 paper (read by character recognition) "gives no formula for how long the trip must be, and it does not give the rule that the gap must beat the light-travel time" (tutor point 9). The rule rests on a search summary. **Open papers that may state it:** Lobo's 2007 review (arXiv:0710.4474, which the Experiment 1 re-check read in full and which has a section on wormhole time machines), Visser's arXiv papers, and Thorne's accounts. The re-check should read those and report what they say.
2. **The turn-around's effect** (the offset ignores acceleration) is stated, not computed (spec Open item c).
3. **The tunnel-link sign bookkeeping** ("entering B exits A earlier") is derived on the page and not sourced (Open item b).
4. **Gödel's paper** was not read; the limits on the universe's rotation are named in search summaries as spanning many orders of magnitude, and no number is given. The re-check should look for a current, citable statement (a recent paper or a survey) or keep saying none was read.
5. **Kim and Thorne's verdict** (whether quantum back-reaction stops a time machine): two sources disagree and neither was read in full.
6. **The time-zone comparison and "the earliest moment is when the machine was made"** (tutor, flagged as this page's own) have no source.
7. **No plain official page** for closed timelike curves, light cones, spacetime diagrams, the twin paradox, or a microsecond or nanosecond (§29 rule 3(c), recorded on the page). The search should be repeated.
8. **Facts that may have moved since 3 December:** the chronology-protection papers (Park and Maeda, arXiv:2509.19744; Bunyaratavej and others, arXiv:2408.06023), the quantum-hardware paper (Morapakula and Ikeda, arXiv:2607.27473, revised August 2026), Hawking's and Gödel's record pages, any new wormhole-time-machine or closed-timelike-curve paper from October to December 2026, and every link (more than thirty, counting the field guide's). **None has been re-fetched since 3 December.**
9. **What Experiment 1's re-audit showed that bears on this page.** The Experiment 1 source re-check found that the Morris–Thorne claims about the tension and the null energy condition hold, that "negative energy" is shorthand for a tension larger than the energy density, and that the Experiment 1 page's "about one Jupiter per metre" is the page's own integral. This page says "a tunnel that stays open would need negative energy" (`TimeTravelExperiment.tsx:154`) and points the reader back to Experiment 1; no change is needed beyond keeping the two consistent. Experiment 1's specification noted that "one Jupiter" is not in the 1988 Morris and Thorne paper; this page's 12-03 pass found the same; both are now recorded.

## Other findings (not rule failures)
- **The chapter summary and "What's next"** (`timeTravelSummary()` in `App.tsx`; the "next" text points to Experiment 3): not re-read. The group blurb at `App.tsx:161` says "as of October 2026" and waits for the end of Step 7, as planned.
- **Not viewed in a browser:** the field guide's sections, the two pictures and the slider at any width since the 12-03 pass; narrow widths, other browsers, keyboard use, a real learner.
- **Overlap.** Experiment 3 (adding speeds) follows; Experiment 1 comes before. The guide's "Where next" already points forward.

## What a re-audit pass could add (proposals, none drafted)
1. **Dates and numbers refreshed** from the source re-check (Gap 7), with "as of December 2026" only where the check was made.
2. **Source updates** (Gaps 1 to 8), each stated on the page with how it was read; the closed-path rule moved from "this page's own working" to a source only if an open source states it.
3. **The Cosmicopia link** held back until after the run if the owner agrees (Decision 2).
4. **The Stanford Encyclopedia description** made consistent with how it was actually read.
5. **A browser check** of the whole page, including all seven guide sections and the slider.

## Decisions for the owner (the defaults used if the owner answers "all defaults")
1. **Scope.** Default: the full cycle for this experiment (source re-check, draft wording, build), changing only what is stale or what the new rules require, and keeping the approved physics, predictions, pictures, tables and tutor points unchanged except where the re-check corrects them.
2. **NASA Cosmicopia before the run.** It says general relativity allows "some paths… that may point to a possibility of time travel", which hints at Prediction 2. Default: move it to after the run, as in Experiment 1 (where the same page and Landis were moved), and say so in the links note. *Alternative:* leave it, accepting a hint without an answer.
3. **The opening hook.** Default: keep "Start with a strange fact" as the hook (it excites and gives nothing away), checked again for §12 in the draft step. *Alternative:* ask for a new hook.
4. **The closed-path rule.** Default: read the open sources named in Gap 1; if one states it, say so on the page and in tutor points 3 and 9; if none does, keep "this page's own working" and keep saying the 1988 paper does not give it.
5. **The page's own comparisons** (time zones, "earliest moment", whirlpool, headline checklist). Default: keep them, flagged as the page's own.
6. **New pictures.** Default: none.
7. **The Stanford Encyclopedia description.** Default: correct whichever of the two statements the re-check finds untrue.
8. **Records.** Default: after the build, update the specification (with the owner's approval), `DEVELOPMENT-STATE.md` and the tracker, as for Experiments 1 and Gravity 1.

## What was and was not checked in this report
- **Read:** the status line, the opening block, "The question" and "An everyday picture", the link list and note (`TimeTravelExperiment.tsx:108`-`:256`), the field guide's titles and source note, tutor point 9, Part 3's status box and the link lists, the specification's sources, facts that may change, open items and decisions, and the 12-03 entry in `DEVELOPMENT-STATE.md`.
- **Not read:** the physics module and its tests; the pictures' captions; the three results tables and notes; the other tutor points in full; the field guide's text; the render tests.
- **Not done:** any browser view; any source fetch; any change to the code or the documents.
