# Gap report: Relativity of Time and Motion Experiment 1 (What Does a Clock Measure?), added detail (Gravity 7 standard)
Date: 2026-12-06 | Status: **Done: answered 2026-12-06 ("all defaults"), drafted, approved, built and committed the same day (physics `cb26383`, interface `da571f7`; see `01-enrichment-draft-wording.md` and the specification's §21). Was: Step 1 only (read-only), nothing changed, no source fetched, no test run.** Earlier audit: the four-Parts audit of 2026-11-08 (`01-gap-report.md`, `01-draft-wording.md`, specification §20). Pattern: the added-detail passes on Gravity 1 to 9, Gravitational Waves 1 to 7, Cosmology 1 to 10 and Black Holes 1 to 11 (`docs/audit/black-holes-and-strong-gravity/01-enrichment-gap-report.md` is the model). New from the owner on 2026-12-06: **the introduction must hook the learner and make them curious and excited**, not only inform them.

## What is already met (read from `Experiment1.tsx`, `ExperimentTutor.tsx` and specification §20; the page was not viewed)
Four Parts; a labelled Event Interval strip with the white YOUR GUESS mark and captions; Start over; a words box (eight terms, formula after the run); three NIST links; a five-point tutor explanation; 17 tests. The introduction is accurate and plain: the question, what a clock does, a stopwatch, how real clocks count (32,768 vibrations; 9,192,631,770 cesium vibrations), what happens, your job, your guess, new words, assumptions.

## Gaps against the Gravity 7 standard
| # | Gap | Now | Standard |
|---|---|---|---|
| G1 | **No hook** (owner's new rule) | The page opens with "**The question.** What does a clock actually measure?" and then a definition. It is the first page of the whole project, and it reads like a textbook | Open with a vivid, true moment before any definition. Candidates (**none checked against a source yet**): the second is 9,192,631,770 vibrations of one kind of atom, counted by machines; the watch on the learner's wrist is counting a crystal's 32,768 shakes every second; a clock that disagrees with another "by a hair" is still a clock. Must not give away the guess (§12) |
| G2 | **No images** | Two drawings only (strip, Drawing A). No photograph anywhere | One to three credited public images in the introduction (for example a quartz crystal watch movement, an atomic clock). **None found or fetched.** Each needs its licence read; NIST pages carry their own reuse terms, so they must be checked, not assumed |
| G3 | **No introduction figure of our own** | The "how real clocks count" paragraph is text and arithmetic only | A small labelled drawing: crystal shakes → counter → one tick (32,768 → 1). Built from the physics module's numbers. Needs its own caption (Look at / What it means / Why it matters) and a "Where the real picture comes from" line |
| G4 | **Links are thin** | Three NIST pages. Gravity 7 has about 24; the Black Holes pages about 14 | Add plain official pages on: how atomic clocks work, how the second was redefined, time standards and UTC, a space-agency page on clocks in space. Candidates (**none read**): NIST, BIPM, NPL, NASA. Each fetched and read first; §29 rule 3(c) if none is found |
| G5 | **Tutor stops at five points** | Points 1 to 5 teach the idea well but contain nothing about real clocks | New sourced points after the guess is marked, for example how steady real clocks are, and who keeps the world's time. **Must stay inside this experiment's scope** (spec §17: one clock, no relativity, no proper time) and must not teach Experiment 2 or later |
| G6 | **No field guide** | None | After the tutor: a short guide in sections, each with links, with **one interactive element from the physics module**. Candidate: a "tick counter" with a slider for the crystal's frequency, showing the vibrations per tick. Same rule as Cosmology 1 to 9: the owner may say "none" |
| G7 | **Unsourced statements in the introduction** | "A heart beating" and "a stopwatch at a race" are our own comparisons; the 32,768 figure rests on the NIST FAQ read on 2026-11-08 | Keep the comparisons, mark them as ours. Re-check 32,768 and 9,192,631,770 against the pages when links are re-read |
| G8 | **"As of" date** | Links "Checked on 8 November 2026" | Re-read and re-date (today is 2026-12-06). Any figure that may change goes in the specification's "facts that may change" table |

## Findings for the owner (observations only; nothing changed)
1. **§12 trap.** The introduction already says "00:00:07 means exactly seven ticks", so a learner can work out the guess. The owner kept this on 2026-11-08. A new hook must not add to it: no sentence saying the clock "will show the same as the length".
2. **Scope trap.** An exciting hook about clocks is tempting to point at time dilation or GPS. The spec excludes both (§17), and Relativity 2 onward own them. The hook should stay with what a clock is and how clever real ones are. It may point forward in one line, as "Two clocks at rest" does, and not teach.
3. **Page order.** Gravity 7 pages put the words box above the links. Relativity 1 already does.
4. **Dark mode.** The tutor box keeps fixed light colours (noted in 2026-11-08, still unchecked). Not in scope.
5. **Sign-off.** The 2026-11-08 audit records no owner review of the finished page. I will not treat it as given.

## Boundaries
- No physics changes. `runClockExperiment` and its 7 tests stay. A new tested function only where a new drawn number needs one.
- Spec §17 stays: no motion, two clocks, relativity, proper time.
- Nothing is revealed that the learner is asked to guess (§12).
- Wording is the owner's to approve line by line (§28.1). Every figure and image comes from a page fetched and read first.

## Proposed content for Step 2 (drafted only after your answers)
1. **A new hook** at the top of the introduction, 2 or 3 short paragraphs, then the existing text kept in its order.
2. **One to three images** with credit and licence, plus a drawing of the counter (G2, G3), each with a caption.
3. **More links** (G4), grouped, each with a plain one-line description.
4. **Tutor points 6 to 8** (G5), sourced.
5. **A short field guide** with one slider (G6), if you want it.
6. **Source work** for G7 and G8, recorded in the specification after your approval.

## Decisions needed from the owner ("all defaults" is a valid answer)
1. **Hook (G1).** Draft two or three hook options for you to pick from (*recommended*), or one only.
2. **Images (G2).** Look for one to three credited public images (*recommended*), or none.
3. **Our own drawing (G3).** Add the crystal-to-tick drawing (*recommended*), or leave it as text.
4. **Links (G4).** Search and add up to about ten read official pages (*recommended*).
5. **Tutor points (G5).** Add two or three sourced points on real clocks (*recommended*), or none.
6. **Field guide (G6).** Add the short guide with the slider, or "none" (*recommended: add, since this page has no interactive element after the tutor*).
7. **Deliberate-break checks.** Run them on new physics and render tests (*recommended*).
8. **Pace.** Read and fetch sources, then draft, your approval, physics (if any), interface, your review in a browser; specification, status and commits only after your review (*recommended*).

## Not checked in this step
No browser view; no source fetched; no search run; no tests run. Every hook, image, link and point above is an unverified idea, not a found page or a verified fact. I read `Experiment1.tsx` lines 1 to 140 and 425 to 560 (the introduction and Part 1 up to Start over), the specification in full, and the earlier gap report in full. I did **not** read the rest of `Experiment1.tsx` (the strip, Part 2 and the results), `ExperimentTutor.tsx`, the physics module or the tests; the tutor's point list is taken from specification §20.
