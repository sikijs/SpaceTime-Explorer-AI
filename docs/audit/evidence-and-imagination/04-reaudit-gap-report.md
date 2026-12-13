# Re-audit gap report: Evidence and Imagination Experiment 4 (How Long Does a Muon Live?)
Date: 2026-12-13 | Specification: `docs/experiments/evidence-and-imagination/04-do-fast-muons-live-longer.md` | Components: `src/components/MuonLifetimeExperiment.tsx` (418 lines), `MuonLifetimePictures.tsx` (598), `MuonLifetimeResults.tsx` (295), `MuonLifetimeTutor.tsx` (198), `MuonLifetimeFieldGuide.tsx` (338), `MuonLifetimeWordsBox.tsx` (138), `MuonLifetimeImages.tsx` (85) | Physics module: `src/physics/muonLifetime.ts` (515 lines, `.test.ts` 65 tests) | Render tests: `MuonLifetimeExperiment.test.tsx` (38) | Status: read-only. Nothing was changed. No source was re-fetched yet (that is the next step) and the page was not viewed in a browser.

Step 7d of the clean-up plan, run end to end at the owner's "yes, run 7d that way without committing" on 2026-12-13: gap report, source re-check, draft wording and build in one run, with the owner's review before any commit. The six decisions below are applied on their defaults, as in 7a to 7c, and are listed again in the final report so the owner can override any of them.

## What is already in place (so it is not redone)
- **The original build** (2026-10-31): the muon's decay as a clock; two predictions (how many of every 100 muons from a mountain top are alive at sea level; how long muons last in the CERN ring); a five-stage run with three pictures; results tables with notes; Drawing A with two controls; the tutor; the chapter summary.
- **The Gravity 7 pass** (2026-12-05, owner-approved, three stages): the mountain paper's own figures in the module (1,907 m, 563 ± 10 and 408 ± 9 an hour, backgrounds 13 and 11, a counted share of 397 ÷ 550 = 72.2 ± 2.1), replacing Wikipedia's account; two credited Wikimedia Commons pictures (the Mount Washington tower, a cloud chamber); a collapsed "Words and formulas" box with run-only content; Start over from the first screen; plain links (Fermilab, Auger, Berkeley Lab) before the run and a group of plain pages after it; tutor points 8 to 11; an eight-section field guide with a speed slider; 20 new physics tests (65 in the file) and 38 render tests.

## Gaps against the rules in force
| # | Rule (date set) | Result | Evidence |
|---|---|---|---|
| 1 | Start over always visible, greyed out until there is something to clear and while a run plays (2026-11-07) | **Met as built.** To be confirmed in a browser. | `MuonLifetimeExperiment.tsx` (`somethingToClear`) |
| 2 | Locked-prediction note; Parts 2 to 4 after the first Run (2026-11-07) | **Met as built.** | `done &&` blocks |
| 3 | Links and Words above Part 1, no Part heading (2026-11-07) | **Met.** Five plain pages and a collapsed Words box above Part 1; the papers and the pages that would give an answer are after the run. | Experiment `:~258`-`:~273`; Results |
| 4 | **Introduction hooks and excites the learner (2026-12-06, the day after this experiment's last pass)** | **Not met.** The page opens with the status line and then "The question. Some particles do not last… The question is how long a muon really lasts when it is moving", which is a clear setup, not a hook. The sharpest part of the story ("A puzzle in the numbers", the candle on a four-hour road, 659 m against 15 km) comes after two pictures and several paragraphs. Experiments 1 to 3 got hooks in their re-audits. | `MuonLifetimeExperiment.tsx` ("The question.") |
| 5 | "As of" dates | **Stale in two places.** "Status as of October 2026" (status line) and "Where this stands (as of October 2026)" (Part 3). The "Want to know more?" paragraph already says December 2026. | Experiment `:136`; Results `:62` |
| 6 | The page does not say more than its sources say; what is the page's own is flagged | **Mostly met; four weak points.** (a) The CERN ring paper (Bailey and others, 1977), Rossi and Hall (1941) and Lobo and others (2025) were read as abstracts only. (b) The Frisch and Smith paper was read from a Wayback copy of an MIT teaching scan, not the printed journal. (c) The 15 km birth height "comes from an educational page, not from a measurement". (d) Several plain pages were read "in a browser" on 5 December and have not been re-opened since. | Results `:68`, `:243`; tutor points 7, 9, 10, 11; module header |
| 7 | Gravity 7 standard: credited pictures with captions, a generous link list, a field guide after the tutor (2026-11-28) | **Met as built.** Two credited pictures, five links before and a longer list after, an eight-section guide with a source note. | `MuonLifetimeImages.tsx`; `MuonLifetimeFieldGuide.tsx` |
| 8 | Predictions (Rule A) and reading the results (Rule B) | **Met as built.** Not re-read line by line. The tutor marks the guess only in its explanation. | spec; `MuonLifetimeTutor.tsx` |
| 9 | Render tests | **Present** (38 render, 65 physics). No click-testing in the suite. | test files |

## Source gaps carried from the specification and the 12-05 pass (what the re-check should try to close)
1. **Frisch and Smith (1963).** Re-verify every constant against the scan (hours, counts, backgrounds, factors 8.8 ± 0.8 and the predicted factor, 1,907 m, the quoted phrases), and check whether a publisher or DOI landing page is now reachable.
2. **Bailey and others (Nature 268, 301, 1977).** Only the abstract was read. See whether more is reachable (CERN Document Server, a repository, a course copy) and re-verify τ⁺ = 64.419 ± 0.058 µs, τ⁻ = 64.368 ± 0.029 µs, γ = 29.33 and the "2 × 10⁻³ at 95 percent" statement.
3. **Rossi and Hall (1941).** Only the abstract (a Wayback copy of the APS page) was read. See whether more is reachable and re-verify (2.4 ± 0.3) µs and the "about three times faster" in tutor point 9.
4. **Lobo, Pfeifer and Morais (arXiv:2406.05150, *Phys. Lett. B* 866, 2025)** and **MuLan (arXiv:2108.09182)** and the **Particle Data Group's muon lifetime** (2.1969811 µs): confirm references, versions and the current value and edition year.
5. **The 15 km birth height** and the sea-level muon flux (about one per square centimetre per minute for a horizontal detector). The re-check should look in an official source (Particle Data Group cosmic-ray review, CERN, DOE, Fermilab) and report what it says. This also matters for the hook (below).
6. **Plain pages read "in a browser" on 5 December:** Fermilab "Muons", Pierre Auger, Berkeley Lab "Radioactivity" (dated 2000), DOE "Explains…Muons", CERN "Cosmic rays", the CERN Courier articles (15 April 2021, 24 April 2023, "Muon g-2: the promise of a generation"), the Fermilab Muon g-2 final-result release (3 June 2025), HyperPhysics "Atmospheric Muons". Re-open each; check the quoted words, dates and what each page says about time dilation. In particular, tutor point 10 says Fermilab's page "does not mention time dilation".
7. **The two Commons pictures:** confirm each file's author, date and licence (CC BY-SA 4.0 for the tower, CC BY-SA 3.0 for the cloud chamber) are as the page states.
8. **No plain official page** for a decaying particle used as a clock, a storage ring or the ring's 64 µs lifetime (§29 rule 3(c), searched 5 December). Search once more.
9. **New work since 5 December 2026** (muon time dilation, cosmic-ray muon counts, the Muon g-2 final result, Lobo and others' journal status).

## Other findings (not rule failures)
- **The 1,907 m figure** (the paper's) is already used; Wikipedia's 1,917 m is mentioned only as an earlier source. The specification's Overview still says 1,917 m and 412 muons an hour; the 12-05 Audit Update records the correction, and the re-audit section will say so again briefly. No change to the page.
- **Chapter summary and "What's next"** (`muonSummary()` in `App.tsx`; the next experiment is the Sun and radio signals): not yet re-read. The group blurb says "as of October 2026" and waits for the end of Step 7, as planned.
- **Not viewed in a browser:** the eight field-guide sections, the speed slider, both pictures and the drawings at any width since 12-05; narrow widths, other browsers, keyboard use, a real learner.

## What a re-audit pass could add (proposals, none drafted)
1. **An opening hook** (Gap 4): a short, gripping lead-in to the decay clock and the puzzle of 659 m against 15 km, giving neither prediction's answer.
2. **Dates and numbers refreshed** from the source re-check, "as of December 2026" only where the check was made.
3. **Source updates** (Gaps 1 to 9), each stated on the page with how it was read.
4. **A browser check** of the whole page.

## Decisions for the owner (the defaults applied, as the owner said "all defaults")
1. **Scope.** Default: the full cycle (source re-check, draft wording, build), changing only what is stale or what the new rules require, and keeping the approved physics, predictions, pictures' numbers, three tables and tutor points unchanged except where the re-check corrects them.
2. **Sources.** Default: read the papers and pages in Gaps 1 to 8 directly through research agents, say on the page how each was read, and mark helper-read pages as read as summaries.
3. **The opening hook.** Default: add a hook above "The question", gripping and sourced, that gives neither prediction's answer. Draft in the wording step.
4. **Pictures.** Default: no new picture. The two Commons pictures stay.
5. **The page's own material** (the candle comparison, the coin-flip crowd, the "7 football pitches" figure, "our own summary"). Default: keep, flagged as the page's own.
6. **Records.** Default: after the owner's review, update the specification, `DEVELOPMENT-STATE.md` and the tracker, as for Experiments 1 to 3. **No commit until the owner asks** (CLAUDE.md §28.5).

## What was and was not checked in this report
- **Read:** the whole of `MuonLifetimeExperiment.tsx` lines 1 to 300; `MuonLifetimeResults.tsx` lines 60 to 76 and 240 to 295 (the status box, the papers list); `MuonLifetimeTutor.tsx` lines 172 to 198 (points 6 to 11); the field guide's section titles and source notes; the picture credits in `MuonLifetimeImages.tsx`; the specification's overview and the 2026-12-05 Audit Update; key constants in the module.
- **Not read:** the physics module beyond its header and constants; `MuonLifetimePictures.tsx` (captions, worked moments); Tables 1 to 3 and the notes under them; the Words box text; tutor points 1 to 5; the field guide's section text; the render tests.
- **Not done:** any browser view; any source fetch; any change to code or documents; the tests were not run.
