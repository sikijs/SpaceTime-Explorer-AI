# Gap report: Relativity of Time and Motion Experiment 4 (The light clock), added detail (Gravity 7 standard)
Date: 2026-12-07 | Status: **Done: answered 2026-12-07 ("all defaults"), drafted, approved, built and approved by the owner after review the same day (physics `8f7ec43`, interface `117efab`; see `04-enrichment-draft-wording.md` and the specification's "Added detail" section). Was: Step 1 only (read-only), nothing changed, no source fetched, no search run, no test run, page not viewed.** Earlier audit: the four-Parts audit of 2026-11-08 (`04-gap-report.md`, `04-draft-wording.md`, specification "Audit Update"). Models for this pass: Relativity 1 (`cb26383`, `da571f7`, `cb3ab13`), Relativity 2 (`8616062`, `928623b`, `aec69f4`) and Relativity 3 (`58e19fe`, `abafa6b`, `e725616`). Owner's standing rules: **Gravity 7 is the standard** (2026-11-28) and **the introduction must hook the learner and make them curious** (2026-12-06).

## What is already met (read: the specification in full, `Experiment4.tsx` lines 139 to 160 and 800 to 935, the file outline; the page was not viewed)
Four Parts; two light-clock panels and two tick bars with a white YOUR GUESS mark; Start over; a collapsed "Words and formulas" box; a long, careful introduction (the question, what a light clock is, the mirror size, a seven-step "Why does time dilation happen?" section with a 3-4-5 triangle, "Reading the clocks and the bars together", assumptions); a tutor with a ball-in-a-train comparison, both views, the worked diagonal, the formula, "your numbers", the traveller point, the guess marked and four points. Physics module: `lightClockExperiment.ts` with 43 tests; 21 render tests.

## Gaps against the Gravity 7 standard
| # | Gap | Now | Standard |
|---|---|---|---|
| G1 | **No hook** | Opens "**The question.** In 'A moving clock', the moving clock measured less time than the lab clock. This effect is called time dilation. But why does it happen?" | An opening that makes the learner lean in. **Easier than Relativity 3:** this page already explains the whole reason in the introduction, so a hook may point at the puzzle. It must still not give the number the learner guesses (§12) |
| G2 | **No photograph** | Two drawings and a bar chart. No credited image | One or two credited public images of real light-based clocks (for example NIST's optical atomic clocks, whose "tick" is the swing of a light wave). **None found or fetched** |
| G3 | **The clock's size is stated, not felt** | "mirrors 150,000 km apart ... real clocks 15 cm, about a billion ticks a second" (the 15 cm figure is from Einstein Online through a helper; the 2026-11-08 notes say I did not compare it with the page) | Our own drawing, **"From a giant clock to a real one"**: a ladder of light-clock sizes (half a light-second, a kilometre, a metre, 15 cm) with the tick rate of each, from the module. It also lets me **re-read the Einstein Online page myself** and fix the open item |
| G4 | **Two links only** | NASA "How big is space" and Einstein Online | More links, in two places: before Part 1, pages that explain light, clocks and speed; after the tutor ("Going further"), real tests and how atomic clocks use light. Links already read elsewhere in the project can be re-read and reused |
| G5 | **The tutor has no "how do we know?"** | The explanation stops at the formula, the traveller and the next chapter | One or two sourced points: **the idea is tested on real clocks** (NIST's 2010 optical-clock comparison; aircraft clocks), pointing forward to "How long does a muon live?" (Evidence and Imagination 4) and "Real clocks in orbit" (Gravity 9), not repeating them. Relativity 3 already has "has anyone seen this?", so **this must not repeat it: a decision for you (question 3)** |
| G6 | **No field guide** | None after the tutor | A short guide with one interactive element from the module. Candidate: **"Build a light clock"**: slide the mirror gap from 15 cm to half a light-second and see the tick rate and, at a chosen speed, how much longer each tick lasts in the lab. The ratio is the same for any size, which is the point. Needs a **new tested function** for the tick rate and the lab tick at any gap |
| G7 | **Open items from 2026-11-08** | (a) Einstein Online page read through a helper only. (b) No plain official page for "light-second", "reference frame", "time dilation". (c) Relativity 3's source table may still lack the 15 cm example. (d) The "Why" section and the clocks-and-bars box had a blanket approval, no line-by-line re-read | (a) read it myself; (b) search again (§29 rule 3(c)); (c) check and report; (d) **ask you** whether to re-read them with you |
| G8 | **Date** | Links "Checked on 8 November 2026" | Re-read and re-date |

## Findings for the owner (observations only; nothing changed)
1. **§12 on this page.** The prediction is the moving tick (1.155 s at 0.5c). Because the introduction already teaches the triangle, a learner can work the number out; that is the approved design. New material before Part 1 must not print 1.155, nor the 0.866 factor, nor a worked 0.5c case. The 0.6c example (3-4-5) in the "Why" section is already the page's safe example and I would keep using it.
2. **Overlaps to point to, not repeat.** The size of the effect: Relativity 3. Muons: Evidence and Imagination 4. Satellite clocks: Gravity 9. Light's speed being the same for everyone: Relativity 5 (next). The twins: Relativity 10.
3. **Why a hook is easier here.** The question "Why would a moving clock tick slowly?" is a real puzzle the learner has just met in Relativity 3. A scene such as a giant clock with mirrors 150,000 km apart, or a real clock whose tick is a light wave, hooks without telling the answer.
4. **Sign-off.** The 2026-11-08 audit records no owner review of the finished page. I will not treat it as given.
5. **Dark mode.** Not in scope; unchecked, as before.

## Boundaries
- No physics changes: `runLightClockExperiment` and its tests stay. New tested functions only where a new number needs one.
- The specification's exclusions stay: no parallel light clock, no length contraction, no simultaneity, no gravity, no acceleration, no "Lorentz factor" or "gamma".
- Nothing is revealed that the learner is asked to guess (§12).
- Wording is the owner's to approve line by line (§28.1). Every figure, image and link comes from a page fetched and read first; images need a licence fetched (restart the dev server when images are added).

## Proposed content for Step 2 (drafted only after your answers)
1. **Hook:** two or three options to pick from, none giving the moving tick.
2. **Pictures:** one or two credited images, and our own "From a giant clock to a real one" drawing with a caption and a "Where the real picture comes from" line.
3. **Links:** before Part 1 pages that give nothing away; "Going further" after the tutor.
4. **Tutor:** one or two new points after the existing four (if you say yes), pointing forward.
5. **A short field guide** (three or four stops) with the "Build a light clock" interactive.
6. **Source work** for G7, recorded in the specification only after your approval.

## Decisions needed from the owner ("all defaults" is a valid answer)
1. **Hook (G1).** Draft two or three options for you to pick (*recommended*).
2. **Images and the size drawing (G2, G3).** Look for one or two credited images and add our own size ladder (*recommended*), re-reading Einstein Online for the 15 cm figure.
3. **Real tests (G5).** Add one or two sourced points on how the idea is tested, pointing to Relativity 3, Evidence 4 and Gravity 9 and not repeating them (*recommended*); or leave the tutor as it is.
4. **Links (G4, G8).** Search, read and add official pages in the two places, and re-date (*recommended*).
5. **Field guide (G6).** Add a short guide with "Build a light clock" (*recommended*), or none.
6. **The unread wording (G7d).** Go through the "Why" section and the clocks-and-bars box line by line with you in the draft (*recommended*), or keep the blanket approval.
7. **Source gaps (G7b).** Search again for plain official pages on "light-second", "reference frame" and "time dilation", recording any gap (*recommended*).
8. **Deliberate-break checks.** Run them on the new physics and render tests (*recommended*).
9. **Pace.** Fetch and read sources, then draft, your approval, physics, interface in two parts, your review in a browser; specification, status file and commits only after your review (*recommended*).

## Not checked in this step
No browser view; no source fetched; no search run; no tests run; nothing changed. Every hook, image, link and point above is an idea, not a found page. I read the specification in full and `Experiment4.tsx` lines 139 to 160 and 800 to 935, with a text search of the rest. I did **not** read the tutor file (`Experiment4Tutor.tsx`; its wording is taken from the specification), `LightClockWhy.tsx` in full, the physics module's code or tests, the drawing code, or the results code. The "15 cm, about a billion ticks a second" figure is as the page states it, not re-read from its source.
