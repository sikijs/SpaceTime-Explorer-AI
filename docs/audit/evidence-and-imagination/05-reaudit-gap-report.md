# Re-audit gap report: Evidence and Imagination Experiment 5 (Does the Sun Slow Light?)
Date: 2026-12-13 | Specification: `docs/experiments/evidence-and-imagination/05-does-the-sun-slow-light.md` | Components: `src/components/SunDelayExperiment.tsx` (451 lines), `SunDelayPictures.tsx` (677), `SunDelayResults.tsx` (288), `SunDelayTutor.tsx` (168), `SunDelayFieldGuide.tsx` (277), `SunDelayWordsBox.tsx` (140), `SunDelayImages.tsx` (157) | Physics module: `src/physics/sunDelay.ts` (483 lines, `.test.ts` 57 tests) | Render tests: `SunDelayExperiment.test.tsx` (26 tests) | Status: read-only. Nothing was changed. No source was re-fetched yet (that is the next step) and the page was not viewed in a browser.

Step 7e of the clean-up plan, run end to end at the owner's "yes, run 7e the same way" on 2026-12-13: gap report, source re-check, draft wording and build in one run, with the owner's review before any commit. The decisions below are applied on their defaults, as in 7a to 7d, and are listed again in the final report so the owner can override any of them.

## What is already in place (so it is not redone)
- **The original build** (2026-11-01): the Shapiro delay of the Sun in a toy model (a straight path past the Sun at a chosen closest distance, a leading-logarithm formula with GM ÷ c³ = 4.925 µs); two predictions; a five-stage run with three pictures; results tables with notes; Drawing A with two controls; the tutor; the chapter summary.
- **The Gravity 7 pass** (2026-12-05, owner-approved, three stages): Clifford Will's review (*Living Reviews in Relativity* 17 (2014) 4, section 4.1.2) as the formula's source, with his rounded form; Start over from the first screen; five credited NASA pictures (Goldstone's dishes, the Sun, Venus, Cassini, the Viking lander); a collapsed "Words and formulas" box; plain links before the run and a longer list after it; a correction that the real tests do not compare with a time "worked out for no Sun effect"; tutor points 8 to 10; an eight-section field guide with a "Try it" slider; 14 new physics tests (57 in the file) and 26 render tests.

## Gaps against the rules in force
| # | Rule (date set) | Result | Evidence |
|---|---|---|---|
| 1 | Start over always visible, greyed out until there is something to clear and while a run plays (2026-11-07) | **Met as built.** To be confirmed in a browser. | `SunDelayExperiment.tsx` |
| 2 | Locked-prediction note; Parts 2 to 4 after the first Run (2026-11-07) | **Met as built.** | `done &&` blocks |
| 3 | Links and Words above Part 1, no Part heading (2026-11-07) | **Met.** Seven plain pages and a collapsed Words box above Part 1; the papers and the pages that say what the tests found are after the run. | `SunDelayExperiment.tsx:~260`-`:~290` |
| 4 | **Introduction hooks and excites the learner (2026-12-06, the day after this experiment's last pass)** | **Not met.** After the status line the page opens with "The question. A radio signal can be sent from the Earth to a planet or a spacecraft and back… Does that change how long the round trip takes?" and then the canyon-echo comparison. A clear setup, not a hook. Experiments 1 to 4 got hooks in their re-audits. | `SunDelayExperiment.tsx:~160` |
| 5 | "As of" dates | **Stale in four places:** the status line, the "Want to know more?" paragraph ("This page was written as of October 2026"), Part 3's status box, and the field guide's section 6 title ("Today, as of October 2026"). | Experiment `:153`, `:261`; Results `:63`; Guide `:184` |
| 6 | The page does not say more than its sources say; what is the page's own is flagged | **Partly met; this is the experiment with the weakest source base.** (a) **Shapiro's 1964 paper, the 1968 and 1971 radar papers, the Viking report of 1979, the Mariner papers and the Cassini paper beyond its abstract were never read.** The page's 1964 figure ("about 200 µs", "almost 2 × 10⁻⁴ s", "60 km", "5 to 10 percent") is **Wikipedia's quotation**. (b) **The page's Venus figure (232.5 µs) is above Shapiro's "about 200 µs" and this is recorded as an open, unexplained difference.** (c) The "about 20 µs" fuller term is "remembered, not read". (d) The split of the delay into two equal parts "rests on Wikipedia, not on a paper". (e) Several facts were "read only by a helper": the 43-minute Mariner round trip, the 2019 Mars conjunction dates, NASA's Cassini quick facts and the ESA MORE page. | `SunDelayResults.tsx:70`-`:80`; `sunDelay.ts` header; Guide `:269`-`:272` |
| 7 | **The tutor's statements of what was read match the page** | **Not met (already recorded as open on 2026-12-05).** Tutor point 7 still says "The page read NASA's release about the last of them, the abstract of the Cassini paper, and Wikipedia's account of the earlier ones", though Part 3's "What was read" is current and lists Will's review, Einstein-Online, the Viking abstract and the 1970 JPL release. | `SunDelayTutor.tsx:151` |
| 8 | Gravity 7 standard: credited pictures with captions, a generous link list, a field guide after the tutor (2026-11-28) | **Met as built.** Five credited NASA pictures, seven plain links before and a long list after the run, an eight-section guide with a source note. | `SunDelayImages.tsx`; `SunDelayFieldGuide.tsx` |
| 9 | Predictions (Rule A) and reading the results (Rule B) | **Met as built.** Not re-read line by line. The tutor marks the guess only in its explanation. | spec; `SunDelayTutor.tsx` |
| 10 | Render tests | **Present** (26 render, 57 physics). No click-testing in the suite. | test files |

## Source gaps carried from the specification and the 12-05 pass (what the re-check should try to close)
1. **Shapiro 1964** (*Phys. Rev. Lett.* 13, 789) and the 1966 to 1971 radar papers: try to read a copy (NASA ADS scan, MIT DSpace, a course copy) and quote what they say for Venus. This is the key to Gap 6(b): which geometry gives "about 200 µs" and why the page's formula gives 232.5 µs for Venus at one solar radius.
2. **Cassini (Bertotti, Iess and Tortora, *Nature* 425, 374, 2003):** any copy beyond the abstract, for the conjunction geometry (8.43 AU, 1.6 solar radii), the two radio bands, and **how the result is defined** (a frequency shift, not a round-trip time).
3. **Viking (Reasenberg and others, *ApJ* 234, L219, 1979):** a readable copy, to confirm "about 1 part in 1,000" and the "up to approximately 250 µs" for Mars (the page computes 247.2 µs).
4. **The "about 20 µs" fuller term:** find it in a source (Will, Shapiro, a textbook) or keep it marked "remembered, not read".
5. **The equal split of the delay:** check it against a source or keep marking it as Wikipedia's.
6. **Facts read only by a helper:** re-read the Mariner 1970 release (43 minutes), JPL's Mars conjunction page (dates), NASA's Cassini facts, ESA's MORE page and Einstein-Online, as raw page text, and the pictures' credits and licences on Commons.
7. **New work since 5 December** (and 2025 to 2026): any radio-link or pulsar Shapiro-delay test after Cassini, the BepiColombo MORE conjunction campaign and any 2025 to 2026 update on gamma limits.
8. **Plain official pages** for the Viking radio test, solar conjunction and the corona's effect on radio signals; search once more.

## Other findings (not rule failures)
- **Chapter summary and "What's next"** (`sunSummary()` in `App.tsx`; the next experiment is the early universe's recipe): not yet re-read. The group blurb says "as of October 2026" and waits for the end of Step 7, as planned.
- **Not viewed in a browser:** the eight field-guide sections, the "Try it" slider, the five pictures and the drawings at any width since 12-05; narrow widths, other browsers, keyboard use, a real learner.

## What a re-audit pass could add (proposals, none drafted)
1. **An opening hook** (Gap 4): a short lead-in on the strangeness of a signal slowed by gravity, giving neither prediction's answer.
2. **Dates and numbers refreshed** from the source re-check, "as of December 2026" only where the check was made.
3. **Source updates** (Gaps 1 to 8), each stated on the page with how it was read; tutor point 7 corrected.
4. **A browser check** of the whole page.

## Decisions for the owner (the defaults applied, as the owner said "run 7e the same way")
1. **Scope.** Default: the full cycle (source re-check, draft wording, build), changing only what is stale or what the new rules require, and keeping the approved physics, predictions, pictures' numbers, three tables and tutor points unchanged except where the re-check corrects them.
2. **Sources.** Default: read the papers and pages in Gaps 1 to 8 directly through research agents, say on the page how each was read, and mark helper-read pages as read as summaries. **If a source shows the page's formula or a figure is wrong, I stop and report rather than apply a default** (the one case the owner's earlier instruction does not cover).
3. **The opening hook.** Default: add a hook above "The question", gripping and sourced, that gives neither prediction's answer.
4. **Pictures.** Default: no new picture. The five NASA pictures stay.
5. **The page's own material** (the canyon echo, the river comparison, the reading of "dispersive", the plain account of pulsars, "our own summary"). Default: keep, flagged as the page's own.
6. **Records.** Default: after the owner's review, update the specification, `DEVELOPMENT-STATE.md` and the tracker; **no commit until the owner asks** (CLAUDE.md §28.5).

## What was and was not checked in this report
- **Read:** `SunDelayExperiment.tsx` lines 150 to 172 and 259 to 285; `SunDelayResults.tsx` lines 60 to 82; `SunDelayTutor.tsx` point 7; the field guide's section 6 and source note; grep matches for dates and "not read" statements across the components and the module header; the specification's Overview and the 2026-12-05 Audit Update.
- **Not read:** the physics module beyond its header and a few constants; `SunDelayPictures.tsx`; Tables 1 to 3 and the notes under them; the Words box text; tutor points 1 to 6 and 8 to 10; the field guide's section text; the render tests.
- **Not done:** any browser view; any source fetch; any change to code or documents; the tests were not run.
