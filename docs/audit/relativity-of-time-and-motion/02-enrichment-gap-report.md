# Gap report: Relativity of Time and Motion Experiment 2 (Two Clocks at Rest), added detail (Gravity 7 standard)
Date: 2026-12-06 | Status: **Done: answered 2026-12-06 ("all defaults"), drafted, approved, built and committed the same day (physics `8616062`, interface `928623b`; see `02-enrichment-draft-wording.md` and the specification's "Added detail" section). Was: Step 1 only (read-only), nothing changed, no source fetched, no search run, no test run.** Earlier audit: the four-Parts audit of 2026-11-08 (`02-gap-report.md`, `02-draft-wording.md`, specification "Audit update"). Model for this pass: Relativity 1's added detail (`01-enrichment-gap-report.md`, `01-enrichment-draft-wording.md`, commits `cb26383`, `da571f7`, `cb3ab13`). Owner's standing rule of 2026-12-06: **the introduction must hook the learner and make them curious and excited.**

## What is already met (read from `Experiment2.tsx` lines 76 to 84 and 465 to 575, `Experiment2Tutor.tsx` lines 95 to 165, and the specification; the page was not viewed)
Four Parts; a two-row Event Interval strip with two white YOUR GUESS marks; Start over; a words box; one NIST link; a blue "reference frame" box; a paragraph "How real clocks in different places are checked" (about 450 clocks in about 90 laboratories, a monthly correction, the page's clocks as an idealized version); an explanation with the guesses marked and four points (kitchen timers, what "agree" means, real clocks kept in agreement, what comes next).

## Gaps against the Gravity 7 standard
| # | Gap | Now | Standard |
|---|---|---|---|
| G1 | **No hook** | The page opens "**The question.** In 'One clock', one clock measured how much time passed. Now we use two clocks in two different places. Will they agree?" then "Why even ask this" | An opening that makes the learner lean in, before any definition. Candidates (**none checked against a source yet**): real clocks in different countries must be steered to agree, all the time; a clock that is off by a few billionths of a second is still "off"; the lab-room picture. **§12 trap below** |
| G2 | **No images** | Two drawings only (strip, Drawing A). No photograph | One to three credited public images (for example the rooms where national time is kept, a clock comparison). **None found or fetched.** Licences to be read, not assumed |
| G3 | **The reference-frame box is all words** | A long blue box defines a frame with the "room" example in text only | An own labelled drawing of a room: clocks fixed at different places, people sitting still, an arrow showing "none of them moves compared with the others". Needs a full caption. Nothing white |
| G4 | **One link only** | NIST "How Do We Know What Time It Is?" | Several more official pages on how clocks in different places are kept in agreement. Candidates, **none read for this page**: BIPM on UTC and on its monthly report; NIST on its time scale; the US Naval Observatory. **Three NIST and BIPM pages were read on 2026-12-06 for Relativity 1 and could be reused after a re-read** |
| G5 | **A source gap still open** | "Reference frame": no plain official page was found on 2026-11-08 (NASA, ESA, Fermilab searched; a NASA Goddard lesson plan read but not linked) | §29 rule 3(c) says to search again. Repeat the search; the lesson plan stays unlinked unless you decide otherwise |
| G6 | **Tutor stops at four points; point 3 overlaps Relativity 1** | Point 3 repeats the "about 450 clocks, about 90 laboratories, monthly" idea that Relativity 1's point 8 and guide stop 4 now teach, with different counts | New sourced points that do not repeat Relativity 1. Candidates: how cheap clocks at rest drift apart (the Relativity 1 quartz example, as an idea of "agreeing" for a day); what "in agreement" means in numbers (NIST and the Naval Observatory within 20 nanoseconds). **Must stay inside the specification's exclusions:** no motion, no simultaneity, no time dilation, no gravity |
| G7 | **No field guide** | None | A short guide after the tutor, with one interactive element from the physics module. Candidate: **"Two watches"**: set each watch's crystal error (0 to 1 Hz) and a number of days, and see how far apart the two watches have drifted. It uses Relativity 1's tested `quartzDailyError`. This shows that clocks at rest can disagree for ordinary reasons, which is **not** the page's claim about ideal clocks. The caption must say so |
| G8 | **Unsourced statements** | The specification's open list: the sentence "This is a basic property of a reference frame: everyone standing still in that frame agrees about time" has no source; the room example and the "kitchen timers" comparison are our own | Keep, flag as ours in a source note. Search for a plain official statement |
| G9 | **"As of" and date** | Link "Checked on 8 November 2026" | Re-read and re-date (today 2026-12-06) |

## Findings for the owner (observations only; nothing changed)
1. **§12 trap.** Prediction 1 asks whether the two clocks will read the same. A hook that says "real clocks drift apart, but these do not" would answer it. A hook that says "real clocks are checked all the time" is already in the introduction and does not. The hook must leave the page's own clocks undecided.
2. **Inconsistent laboratory counts across chapters.** This page and its tutor say "about 450 atomic clocks in about **90** laboratories" (NIST's page, 2026-11-08). Relativity 1's tutor point 8 and guide stop 4 say "about **80**" (BIPM, read 2026-12-06), and that guide says NIST gives "more than 80". My 2026-12-06 research also found NIST's own page saying "some 90 other labs". The sources really do disagree. I would not fix it silently: choose one source's wording for both chapters, or show both. **Needs your decision (question 7).**
3. **Overlap with Relativity 1.** Relativity 1's introduction, point 8 and guide stop 4 already cover UTC and the BIPM. This pass should point back to them in one line ("you met UTC in 'One clock'") and not repeat them.
4. **The strip text is plain.** The dashed-line strip is the page's best picture. New pictures must not compete with it or be placed between the prediction and the run (§12).
5. **Dark mode.** The tutor box keeps fixed light colours (noted on 2026-11-08, still unchecked). Not in scope.
6. **Sign-off.** The 2026-11-08 audit records no owner review of the finished page. I will not treat it as given.

## Boundaries
- No physics changes. `runTwoClockExperiment` and its tests stay. New tested functions only where a new drawn or quoted number needs one (the "Two watches" guide uses Relativity 1's existing `quartzDailyError`).
- The specification's exclusions stay (§ "Clarifications and Exclusions"): no motion, time dilation, simultaneity, acceleration or gravity.
- Nothing is revealed that the learner is asked to guess (§12).
- Wording is the owner's to approve line by line (§28.1). Every figure and image comes from a page fetched and read first.

## Proposed content for Step 2 (drafted only after your answers)
1. **Hook** options (two or three) for you to pick from.
2. **Pictures:** one to three credited public images and our own "a room is a reference frame" drawing, each with a caption.
3. **Links:** about eight to ten read official pages, grouped before Part 1 and after the tutor.
4. **Tutor points 5 to 7**, sourced, inside the exclusions.
5. **A short field guide** (about five stops) with the "Two watches" interactive.
6. **Source work** for G5, G8 and G9, recorded in the specification only after your approval.

## Decisions needed from the owner ("all defaults" is a valid answer)
1. **Hook (G1).** Draft two or three options for you to pick (*recommended*), or one only.
2. **Images (G2).** Look for one to three credited public images (*recommended*), or none.
3. **Our own drawing (G3).** Add the room drawing for the reference-frame box (*recommended*).
4. **Links (G4, G9).** Search and add up to about ten read official pages, re-dating the existing one (*recommended*).
5. **Source gap (G5).** Search again for a plain official "reference frame" page; leave the NASA Goddard lesson plan unlinked unless you say otherwise (*recommended*).
6. **Tutor and guide (G6, G7).** Add two or three sourced points and a short guide with "Two watches" (*recommended*), or fewer.
7. **Laboratory counts (finding 2).** Use one source's wording in both chapters (I would say "about 80 laboratories", BIPM's own count, and change this page's "about 90"), or keep both and say the pages differ (*recommended: the first, if you agree*). Either way I change Relativity 1 or Relativity 2 only with your word.
8. **Deliberate-break checks.** Run them on new physics and render tests (*recommended*).
9. **Pace.** Read and fetch sources, then draft, your approval, physics (if any), interface in two parts, your review in a browser; specification, status file and commits only after your review (*recommended*).

## Not checked in this step
No browser view; no source fetched; no search run; no tests run; nothing changed. Every hook, image, link and point above is an idea, not a found page. I read the specification in the sections shown (overview, situation, controls, prediction, concepts, later experiments, tutor, exclusions and the audit update in full), `Experiment2.tsx` lines 76 to 84 and 465 to 575 (links, the introduction, and Part 1's header), and the tutor's explanation. I did **not** read the strip and Part 2 code, the results code (lines 576 to 846), the tutor's earlier steps, `twoClockExperiment.ts`, or the tests. The specification's counts ("about 90 laboratories") were taken as stated; the 2026-12-06 figure "some 90 other labs" is from a helper's report, not read by me.
