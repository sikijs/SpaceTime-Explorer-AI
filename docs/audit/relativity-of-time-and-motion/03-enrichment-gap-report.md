# Gap report: Relativity of Time and Motion Experiment 3 (Moving Clock), added detail (Gravity 7 standard)
Date: 2026-12-06 | Status: **Done: answered 2026-12-06 ("all defaults"), drafted, approved, built and committed the same day (physics `58e19fe`, interface `abafa6b`; see `03-enrichment-draft-wording.md` and the specification's "Added detail" section). Was: Step 1 only (read-only), nothing changed, no source fetched, no search run, no test run.** Earlier audit: the four-Parts audit of 2026-11-08 (`03-gap-report.md`, `03-draft-wording.md`, specification "Audit update"). Models for this pass: Relativity 1 (`cb26383`, `da571f7`, `cb3ab13`) and Relativity 2 (`8616062`, `928623b`, `aec69f4`). Owner's standing rule of 2026-12-06: **the introduction must hook the learner and make them curious and excited.**

## What is already met (read from the specification in full and `Experiment3.tsx` lines 95 to 102 and 576 to 700; the page was not viewed)
Four Parts; a labelled track; two time bars with a white YOUR GUESS mark; Start over; a words box; one NASA link; a long, careful introduction (the question, "What's really being tested", a fast-train example, a four-step "What happens", the size of 0.5c, "What is a light clock?", "How this differs from 'The light clock'", new words, assumptions); a tutor explanation with the formula, the shrinking-factor dial, "Your numbers", the guess marked and four points.

## Gaps against the Gravity 7 standard
| # | Gap | Now | Standard |
|---|---|---|---|
| G1 | **No hook** | The page opens "**The question.** In 'Two clocks at rest', two clocks that stood still agreed. What if one of the clocks moves?" | An opening that makes the learner lean in. **This is the hardest §12 case so far**: the prediction asks how much time the moving clock will show, and the answer is the whole discovery |
| G2 | **No images** | Two drawings (track, bars). No photograph | One to three credited public images (for example the fastest spacecraft ever built, to set the scale of speed). **None found or fetched** |
| G3 | **The speed is hard to feel** | "0.5c ... 150,000 km every second ... roughly 600,000 times faster than an airliner" | A drawing of **a ladder of speeds** (walking, an airliner, the space station, the fastest spacecraft, then the 0.5c of Part 1), each from a read source. It also fixes the unsourced airliner arithmetic the 2026-11-08 audit left open |
| G4 | **One link, and the intro cannot link the answer** | One NASA article on the speed of light. The specification says no time-dilation page is linked from the introduction, because it would answer the question | More links, **in two places**: before Part 1 only pages that do not give the answer (the speed of light, the fastest spacecraft, what a light-second is); after the tutor's explanation the pages that do (real clock tests, why it happens) |
| G5 | **The tutor has no "how do we know?"** | The explanation proves the idea by formula only. The specification says real tests "are not used on this page and are not proposed here" (2026-11-08) | **A decision for you (question 3):** one or two sourced points after the explanation on how well this has been tested, pointing forward to "How long does a muon live?" (Evidence and Imagination 4) and "Real clocks in orbit" (Gravity 9) and not repeating them |
| G6 | **No field guide** | None | A short guide after the tutor, with one interactive element from the physics module. Candidate: **"Everyday speeds"**: pick a speed (walking, airliner, space station, Parker Solar Probe) and a time, and see how much a moving clock would lose. For ordinary speeds the answer is far too small to notice, which is why nobody ever saw it. Needs a **numerically careful new function** (1 − √(1 − v²) loses all its digits for tiny v) |
| G7 | **Unsourced and open items** | (a) "roughly 600,000 times faster than an airliner" and "about a quarter of a kilometre every second" are the agent's own arithmetic. (b) No plain official page for "light-second" or "reference frame" (searched 2026-11-08). (c) **The tutor's margin for the "Great!" and "you're not alone" reaction lines (half the size of the effect) has never been confirmed by you** | (a) a read source for the airliner's speed; (b) search again (§29 rule 3(c)); (c) ask you again, because the 2026-11-08 audit asked and the specification still says "awaiting" |
| G8 | **Date** | Link "Checked on 8 November 2026" | Re-read and re-date (today 2026-12-06) |

## Findings for the owner (observations only; nothing changed)
1. **The §12 trap, in detail.** The hook, any picture before the run, and any link before the run must **not** say or show that a moving clock runs slow or that clocks disagree. Safe material: how fast things go, how big the speed of light is, what a clock is. The existing "Neither clock is broken" paragraph and the title "Moving Clock" already hint that something is unusual, and you approved them, so I will not tighten them without your word.
2. **A hook that works without spoiling.** The fastest spacecraft ever built goes at about 192 kilometres per second (NASA's Parker Solar Probe, 430,000 miles an hour), which is about 0.06 percent of the speed of light. Half the speed of light is hundreds of times that. That sets the scale and gives nothing away. **Cosmic Horizons 11 already read NASA's pages for this** (10 September 2026, 430,000 mph; the 192.22 km/s is from a Guinness entry, which is not an official space-agency source). I would re-read NASA's own page and use only what it states.
3. **Overlaps to point to, not repeat.** Muons: Evidence and Imagination 4. Satellites' clocks: Gravity 9. The fastest spacecraft: Cosmic Horizons 11. The reason for the effect: Relativity 4. The twins: Relativity 10. All of these come later or in other chapters, so links to them read "later in the journey".
4. **Sign-off.** The 2026-11-08 audit records no owner review of the finished page. I will not treat it as given.
5. **Dark mode.** The tutor box keeps fixed light colours (noted before, unchecked). Not in scope.

## Boundaries
- No physics changes: `runMovingClockExperiment` and its tests stay. New tested functions only where a new number needs one (the careful small-speed loss, and any sourced speeds).
- The specification's exclusions stay: no acceleration, no simultaneity, no gravity, no twin paradox.
- Nothing is revealed that the learner is asked to guess (§12).
- Wording is the owner's to approve line by line (§28.1). Every figure and image comes from a page fetched and read first.

## Proposed content for Step 2 (drafted only after your answers)
1. **Hook** options (two or three) for you to pick from, none of which says a moving clock runs slow.
2. **Pictures:** one or two credited public images (the fastest spacecraft; perhaps the space station) and our own **ladder of speeds** drawing with a caption.
3. **Links:** before Part 1, pages on speed that give nothing away; "Going further" after the tutor, the pages that do.
4. **Tutor:** one or two sourced "how sure are we?" points after the explanation (if you say yes), pointing forward and not repeating.
5. **A short field guide** (three or four stops) with the "Everyday speeds" interactive.
6. **Source work** for G7 and G8, recorded in the specification only after your approval.

## Decisions needed from the owner ("all defaults" is a valid answer)
1. **Hook (G1).** Draft two or three options for you to pick (*recommended*), none giving the effect away.
2. **Images and the ladder (G2, G3).** Look for one or two credited images and add our own ladder of speeds (*recommended*), replacing the unsourced airliner arithmetic with read figures.
3. **Real tests (G5).** Add one or two sourced points after the explanation on how well it has been tested, pointing to Evidence 4 and Gravity 9 (*recommended*); or keep the 2026-11-08 decision that this page uses no real result.
4. **Links (G4, G8).** Search and add read official pages in the two places above, and re-date (*recommended*).
5. **Field guide (G6).** Add a short guide with "Everyday speeds" (*recommended*), or none.
6. **The tutor's margin (G7c).** Confirm half the size of the effect (*as built; recommended*), or give me another rule.
7. **Source gaps (G7a, G7b).** Search again for a plain official "light-second" and "reference frame" page and for the airliner's speed, recording any gap (*recommended*).
8. **Deliberate-break checks.** Run them on new physics and render tests (*recommended*).
9. **Pace.** Read and fetch sources, then draft, your approval, physics, interface in two parts, your review in a browser; specification, status file and commits only after your review (*recommended*).

## Not checked in this step
No browser view; no source fetched; no search run; no tests run; nothing changed. Every hook, image, link and point above is an idea, not a found page. I read the specification in full (the audit update included) and `Experiment3.tsx` lines 95 to 102, 576 to 700 (introduction, links) and the outline of the rest. I did **not** read the tutor file (`Experiment3Tutor.tsx`; its wording is taken from the specification), the physics module or its tests, the strip, bars and Part 2 code, or the results code. The Parker Solar Probe figures are as Cosmic Horizons 11's specification records them, not read from NASA by me today.
