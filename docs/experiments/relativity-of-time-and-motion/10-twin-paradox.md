# Experiment 10: The Twin Paradox

**Status: APPROVED by the project owner.** All items under "Decisions Needing Human Review" are resolved. The title is final, not a working title — "the twin paradox" is the term's actual, standard name in physics.

**Implementation: complete.** Physics/simulation function (`runTwinParadoxExperiment` in `src/physics/twinParadoxExperiment.ts`) and its tests, interface (`src/components/Experiment10.tsx`), prediction, results panel, and tutor (`src/components/Experiment10Tutor.tsx`) are in place, following the design below, and wired into the guided journey (`src/App.tsx`, chapter 10). Complete-flow test done in a browser (intro → prediction → CALCULATE → results → all three tutor steps → chapter summary). Final review against this specification (§21 Step 10) is done — no gaps found; the implementation matches the spec exactly, including the intro and tutor wording, the physics interface and formulas, all five Required Physics Tests, the controls (no "0c" preset), and the exclusion list (no acceleration, general relativity, Doppler shift, or "radar time" reasoning anywhere in the component or tutor). The owner approved the wording on 2026-10-13 (recorded in `CLAUDE.md` §27 and `docs/DEVELOPMENT-STATE.md`; this header said "not yet done" until 2026-11-11, which was stale). A fault found later in the audit, the results and tutor naming the wrong twin as older, was fixed on 2026-11-02 (`9c3e0d2`); the review's "no gaps found" above predates it. The page was rebuilt in the audit of 2026-11-11: see "Audit Update (2026-11-11)" at the end, which wins where it differs from the text above.

## Overview

Experiment 3 taught the learner a single fact: a clock moving relative to an observer ticks slower than the observer's own clock. Experiment 10 takes that same fact and applies it to a complete round trip, using it to resolve a famous apparent contradiction — the "twin paradox."

Two twins start the same age. One (call them the Traveler) boards a ship and travels at a constant, very high speed to a distant point, then turns around and comes back at the same speed. The other (the Earthbound twin) never moves from the lab. When the Traveler returns, the two compare ages.

Here is the apparent contradiction: from the Earthbound twin's point of view, the Traveler's clock is moving, so it runs slow — the Traveler should be younger when they return. But relative motion goes both ways: from the Traveler's point of view (while cruising at constant speed), it's the Earthbound twin who is moving, so *that* clock should run slow instead. Both twins seem to have an equally good argument that the *other* one aged less. They cannot both be right. Something has to break the symmetry — and the experiment's job is to show the learner what, and why the Traveler is unambiguously the one who ages less.

This experiment introduces no new relativistic calculation. It reuses Experiment 3's exact time-dilation function, applied to a round-trip lab duration instead of a single tick.

---

## Learning Objective

After this experiment, the learner should understand:

1. The situation is *not* actually symmetric, even though it can look that way at first: the Traveler changes direction partway through the trip, and the Earthbound twin never does.
2. Because of that asymmetry, the Traveler's total elapsed time over the whole round trip is genuinely less than the Earthbound twin's — not a difference of opinion or point of view, but something both twins agree on when they're back together in the same place, at the same time, comparing the same two clocks.
3. This isn't a new physical effect. It's the same time dilation from Experiment 3, just added up over an entire journey instead of a single tick.
4. The "paradox" is only a paradox if you (incorrectly) assume both twins are in an equally valid, unchanging point of view the whole time. They aren't.

---

## Physical Situation

### Reused from Experiment 3

The exact time-dilation relationship from Experiment 3 (`runMovingClockExperiment` in `src/physics/movingClockExperiment.ts`): a clock moving at speed `v`, for a given lab-frame duration, reads a shorter elapsed time by the factor `√(1 − v²/c²)`. Nothing about that relationship is changed or recomputed here.

### What is new

A *simulation*-layer setup (not a new physics formula — see `AGENTS.md`, "Separation of Responsibilities") that describes a round trip: the Traveler moves away from Earth at speed `v`, covers a fixed one-way distance, turns around, and returns at the same speed. This determines a lab-frame duration for the whole trip, which is then handed directly to Experiment 3's own function to find the Traveler's elapsed time.

### Simplifying assumptions (all must be stated to the learner, in plain language)

- Flat spacetime: no gravity (same as Experiments 3–9).
- The Traveler moves at a constant speed `v` on the way out and the same constant speed `v` on the way back — no gradual speeding up or slowing down.
- **The turnaround itself is treated as instantaneous, and what physically happens during it is not modeled here.** This is a deliberate simplification: real acceleration and deceleration would take time and involve physics beyond this app's scope (and beyond special relativity's flat-spacetime, constant-velocity assumptions used everywhere else in this app). Because the turnaround can be made arbitrarily brief without changing the two constant-speed legs before and after it, treating it as an instant is a standard, well-accepted simplification, not a new physical claim.
- Both twins are the same age when the Traveler departs.
- The one-way distance to the far point is fixed for this experiment (see Learner Controls).

### Not introduced

Acceleration as a modeled physical process, general relativity, any description of what either twin *sees* (visually, via Doppler-shifted light) during the trip, the "radar time" method some textbooks use to resolve the paradox in more detail, and any scenario beyond this single there-and-back journey.

---

## Physics Model

No new relativistic calculation. A new *simulation* function sets up the round trip and hands off to Experiment 3's existing physics:

```typescript
export interface TwinParadoxResult {
  distance: number // light-seconds, one-way
  velocity: number // fraction of c
  labElapsedTime: number // total round-trip time for the Earthbound twin
  travelerElapsedTime: number // total elapsed time for the Traveler
  ageDifference: number // labElapsedTime - travelerElapsedTime
  timeDilationFactor: number // reused from Experiment 3's runMovingClockExperiment
}

export function runTwinParadoxExperiment(distance: number, velocity: number): TwinParadoxResult
```

```
oneWayLabTime   = distance / velocity
labElapsedTime  = 2 * oneWayLabTime
travelerElapsedTime = runMovingClockExperiment(labElapsedTime, velocity).movingClockElapsedTime
ageDifference   = labElapsedTime - travelerElapsedTime
```

`runTwinParadoxExperiment` performs no relativistic calculation of its own — the only new arithmetic is `distance / velocity` and doubling it to get a lab duration; the actual time-dilation result comes directly from calling `runMovingClockExperiment`, unmodified.

---

## Learner Controls

- **Speed of the Traveler:** 0.1c, 0.3c, 0.5c, 0.8c, or Other from 0.01c to 0.9c. **No "0c (at rest)" preset** — unlike prior experiments, `v = 0` would mean the Traveler never reaches the far point, so the round trip never completes. This is a necessary difference from the control pattern used in Experiments 3–9, not an oversight.
- **One-way distance:** fixed at **2 light-seconds** (proposed default — the owner may adjust this). Not a learner control, matching the pattern of fixing one quantity (Experiment 3's tick length, Experiments 6–9's rod length) and varying only speed.

---

## Prediction Activity

Before the result is revealed, the learner is shown the setup (both twins starting at the same age, the Traveler's speed they chose) and asked:

> Two twins start at the same age. One stays on Earth. The other travels away at [chosen speed]c, turns around, and comes back at the same speed. When they're back together, comparing the same two clocks: are they the same age, is the Earth twin older, or is the traveling twin older?

Choices: "Same age" / "The Earth twin is older" / "The traveling twin is older". Not scored. START (or the equivalent reveal control) is disabled until a prediction is entered, matching Experiments 1–9. (From 2026-11-11 the control is called Run and the guess is drawn on the picture; see the Audit Update.)

---

## Experiment Behavior

### Introductory text (plain-language draft — for the owner's approval, `CLAUDE.md` §28.1)

Drafted at a true-layman reading level: short sentences, one idea per sentence, anchored to what the learner already knows from Experiment 3, with a concrete example, no unexplained terms.

> **The question.** Imagine two twins, the same age. One of them boards a spaceship and travels away from Earth at a very high speed, turns around, and comes back. The other twin just stays home. When the traveling twin gets back, are they still the same age?
>
> **Why this seems like it shouldn't matter.** You already know, from Experiment 3, that a moving clock ticks slower than a clock that isn't moving. So it seems easy: the traveling twin's clock is the one that's moving, so they come back younger. But here's the catch — motion is relative. While the ship is cruising at a constant speed, the twin on the ship could just as fairly say *they're* holding still and it's the Earth twin who is moving away and coming back. By that reasoning, the Earth twin should be the younger one instead. Both arguments can't be right at the same time. This is called **the twin paradox**, and it isn't really a paradox — it's a puzzle with a definite answer, and this chapter shows you why.
>
> **What breaks the tie.** There's one thing that isn't the same for both twins: only the traveling twin turns around. The Earth twin stays put the whole time. That difference — not just "who is moving," but who changes direction — is what settles the question, and you're about to see it happen.
>
> **What you're about to do.** Choose a speed for the traveling twin's trip. Before we calculate the result, make a prediction: when the twins are reunited, will they be the same age, will the Earth twin be older, or will the traveling twin be older?
>
> **What we assume.**
> - There's no gravity involved — just steady motion (same as Experiments 3–9).
> - The ship travels at a constant speed on the way out, and the same constant speed on the way back.
> - We treat the ship's turnaround as instantaneous — happening all at once, rather than gradually slowing down and speeding back up. What actually happens during that quick turnaround isn't part of this experiment; we only look at before and after it.
> - Both twins start at exactly the same age when the ship departs.

### Display

A short, direct results panel (numeric, like Experiment 3 — no diagram in this experiment; a visual of the traveling twin's journey is a candidate for a later, separate experiment, see below). **Superseded on 2026-11-11 by the owner's approval of a two-bar picture of the two clocks (see "Audit Update (2026-11-11)"); the worldline diagram below is still a candidate for a later experiment.**

### Run

Static, like Experiment 3: pressing the reveal control computes and displays the full result at once. No animation needed — there's no visual scene to play out, only two ages to compare.

---

## Results Display

- Chosen speed.
- One-way distance (2 light-seconds, so the learner sees the fixed value being used).
- Earth twin's elapsed time (the round-trip lab duration).
- Traveling twin's elapsed time.
- Age difference (Earth twin's time − traveling twin's time).
- The time dilation factor (already introduced in Experiment 3's results, reused here).
- The learner's prediction, shown beside the actual outcome.

---

## Expected Observations

1. At every tested speed `v > 0`, the traveling twin's elapsed time is less than the Earth twin's — the traveling twin is always the younger one upon return.
2. The age difference grows as speed increases.
3. The relationship matches Experiment 3 exactly: the traveling twin's elapsed time equals the round-trip lab duration multiplied by the same `√(1 − v²/c²)` factor from Experiment 3.

---

## Expected Learner Understanding

The learner should be able to say: "It looks like a contradiction at first, because motion is relative and each twin could say the other one is moving. But the two twins aren't actually in the same situation: only the traveling twin turns around. That difference breaks the symmetry, and it's why, when they're back together comparing the same two clocks, they both agree the traveling twin aged less. It's not a matter of opinion — it's the same time dilation from Experiment 3, just added up over the whole trip."

---

## New Concepts Introduced

1. **The twin paradox** as a named idea: the apparent (but resolvable) contradiction that arises from applying time dilation to a round trip.
2. The general idea that changing direction (needing to turn around) breaks the symmetry between two observers who would otherwise each have an equally valid claim that the other's clock runs slow. This is explained conceptually, without naming or modeling acceleration as a physical process.

No mathematics beyond what Experiment 3 already introduced (the time dilation factor) is required.

---

## Relationship to Previous Experiments

- **Experiment 3 (moving clock):** this experiment's entire physics result is Experiment 3's `runMovingClockExperiment`, applied to a round-trip lab duration instead of a single tick. No new relativistic formula.
- **Experiment 2 (two clocks at rest):** the Earth twin's own reference frame (never changing) is what Experiment 2 already established as the baseline "at rest" case.

## Relationship to Later Experiments

None approved. A visual companion piece — a spacetime diagram (reusing Experiments 8/9's diagram infrastructure) showing the Earth twin's straight vertical worldline against the Traveler's V-shaped one, with the turnaround as the bend in the V — is a natural, visually compelling candidate for a later experiment, but is explicitly not part of this proposal, to keep this experiment's scope small and numeric, matching Experiment 3's own style.

---

## Required Physics Tests

1. `runTwinParadoxExperiment` performs no independent relativistic calculation: `travelerElapsedTime` for a given `(distance, velocity)` is exactly `runMovingClockExperiment(2 * distance / velocity, velocity).movingClockElapsedTime` — cross-checked directly against Experiment 3's own function, not a duplicated formula.
2. `labElapsedTime` equals `2 * distance / velocity` exactly, for every tested speed and the fixed distance.
3. For every tested `v > 0` (matching Experiments 3, 6–9's discrete speed-array test pattern): `ageDifference > 0`, and `ageDifference` strictly increases as `v` increases, for the fixed distance.
4. Invalid inputs are rejected consistently with Experiment 3's own guard clauses (`distance > 0`; `0 < velocity < c` — note `velocity = 0` is invalid here, unlike Experiment 3, since the trip would never complete).
5. Deterministic across repeated calls; independent of any UI or animation state.

---

## AI Tutor Behavior

Follows the pattern of Experiments 3–9: no pre-run step beyond helping with the prediction, each step after the reveal needs a typed answer, plain language throughout.

- **After the result is revealed:**
  1. Observation: "Look at the two ages. Is the traveling twin younger, older, or the same age as the Earth twin?"
  2. Prediction comparison: the learner's predicted outcome beside the actual one.
  3. Conceptual question: "Both twins could argue the other one's clock should run slow, since motion is relative. But only one of them turns around. Why do you think that difference matters?"
  4. Explanation, tied to what's on screen: (1) the traveling twin is younger — genuinely, not just from one point of view; (2) the two twins are not actually in symmetric situations: the Earth twin never changes direction, the traveling twin does; (3) that asymmetry is what allows both twins to agree, once reunited, on who aged less — there's no contradiction, because the "each one thinks the other is moving" reasoning only holds while both stay at constant velocity, and the Traveler doesn't; (4) the numbers themselves are nothing new — it's Experiment 3's time dilation, applied to the whole round trip.
  - The tutor must not introduce acceleration as a modeled physical process, general relativity, Doppler shift, or the "radar time" method; those are outside this specification.

---

## Decisions Needing Human Review

Resolved by the project owner during Stage 1/2 of this proposal (see `CLAUDE.md` §23):

1. **Turnaround handling — resolved.** Idealized, instantaneous turnaround, explicitly stated as an assumption. No acceleration is modeled.
2. **Prediction style — resolved.** Three choices ("same age" / "Earth twin older" / "traveling twin older"), to surface both the naive-symmetry misconception and its reverse.
3. **Diagram vs. numeric — resolved.** Numeric only, matching Experiment 3's style. A spacetime-diagram companion piece is left as a candidate for a separate, later experiment.
4. **One-way distance — resolved.** Fixed at 2 light-seconds, as proposed.
5. **Preset speed range — resolved.** 0.1c, 0.3c, 0.5c, 0.8c, Other (0.01c–0.9c), matching Experiments 6–9's range, minus the "0c (at rest)" option (see Learner Controls).
6. **Title — resolved (final).** "The Twin Paradox" — not a working title, since it's the term's actual, standard name in physics.

### Implementation notes (tutor)

- **Daily-life example (added 2026-09-26, at the owner's request, per `CLAUDE.md` §15).** A "A familiar version of this" paragraph was inserted into step 2, after the sentence stating the traveling twin changes direction and the Earth twin doesn't. It compares the asymmetry to two friends starting at the same corner — one stays put, the other walks to a store and back — illustrating only the "who turned around" fact, not any physics of aging, Doppler shift, or acceleration. This stays within the spec's exclusion list. The tutor already substituted real numbers throughout step 1, so no further math addition was needed, consistent with the spec's note that "no mathematics beyond what Experiment 3 already introduced" belongs here.

---

## Success Criteria

1. The traveling twin's elapsed time is computed entirely by calling Experiment 3's existing physics function on a round-trip lab duration — no independently recomputed relativistic value.
2. The learner predicts before seeing the result; the reveal control requires a prediction.
3. The results make visible, without inventing any new physics, that the traveling twin is unambiguously younger for any `v > 0`.
4. The tutor resolves the apparent paradox by pointing to the broken symmetry (the turnaround), not by asserting the answer without explanation.
5. The learner can describe, in their own words, why the two twins' situations aren't actually symmetric, and why that resolves the paradox.
6. No acceleration physics, general relativity, Doppler shift, or "radar time" reasoning is introduced.

---

## Audit Update (2026-11-11)

Built to `docs/audit/relativity-of-time-and-motion/10-draft-wording.md` (approved by the owner on 2026-11-11, "all defaults" to the sixteen questions in `10-gap-report.md`, with the owner's own decisions below). This section records what the page now does; where it differs from the text above, this section wins.

**Owner's decisions of 2026-11-11 beyond the defaults**
- "What breaks the tie" stays in the introduction as approved, and the daily-life paragraph is **expanded** (what steady motion feels like, what a change of speed or direction feels like, what the push is and is not), and ends with a pointer to the tutor.
- The links are **shown from the start with a spoiler warning**, because every page found says which twin is younger. The earlier default (hold them until after the tutor) was replaced at the owner's request.
- The tutor gains three steps explaining **how a turnaround leads to an age gap** (a clock counts its own path; why the Earth twin's view is the simple one; why the traveling twin cannot claim to be at rest). The optional "2.000 s jump" check (the "radar time" bookkeeping) was **left out**, so the exclusion list above still holds.

**What the page now does**
- **The page in four Parts.** Part 1 (amber): the one guess, **Run** (replacing CALCULATE) and the picture, fixed at 0.5c. Part 2 (pink): the speed (0.1c, 0.3c, 0.5c, 0.8c, "Other" 0.01c to 0.9c, opening at 0.8c; still **no 0c**) and a picture that follows it, with "Runs so far". Part 3 (teal): the results, with a note under each block. Part 4 (blue): the tutor. The introduction, a collapsed "Words and formulas" box and the "Want to know more?" list sit above Part 1.
- **Parts 2, 3 and 4 appear when the Part 1 bars have stopped**, and `onComplete` fires then.
- **The picture (added; the specification above said "numeric only").** Two bars on one dark scale: "The Earth twin's clock (stays home)" in blue and "The traveling twin's clock (goes and returns)" in purple, growing together over a 4-second playback and stopping at the Earth twin's total. When they stop, a bracket "The gap" joins the bar ends, with its number. Playback speed never changes the totals. Part 2's picture uses pink for the learner's speed. The worldline diagram stays a candidate for a later experiment.
- **The guess marker (Predictions and the Real Results).** The guess has no size, so it is a white marker in a YOUR GUESS box joined by a dashed line: a level mark for "same age", an arrow up at the Earth twin's bar for "the Earth twin is older", an arrow down at the traveling twin's bar for "the traveling twin is older". The caption says it is only a marker. It appears with the bracket, never moves a bar, and is shown again beside the results as a tag. Part 2 has no marker.
- **Where the real picture comes from** is written under each picture: nothing measured; both bars calculated here from the speed of light, a 2 light-second trip each way and the moving-clock rule of "The moving clock"; the journey imagined.
- **Start over, not Change prediction.** "Start over" is always visible and greyed until there is something to clear and while a trip plays; the guess is locked after Run.
- **Results.** Speed, one-way distance, the two clock readings, the gap (with a "your guess" tag), the time dilation factor and the guess, with a "What these results tell us" note under each block. The old "It is actually..." line is gone. No check-up table and no setting-following table (the only reference is the formula itself).
- **Tutor.** Observe ("Look at the two bars..."), compare (names the white marker and gives the bar ends and the gap), conceptual (unchanged), then the explanation: 1 the traveling twin really is younger, 2 the twins are not in the same kind of situation (with the two friends), **3 a clock counts its own path (two drivers, 6 km and 10 km, and the twist that the detour gives the smaller clock reading), 4 why the Earth twin's view is the simple one (4 s out, 4 s back, 8.000 s; 8.000 × 0.866 = 6.928 s; no acceleration in the arithmetic), 5 why the traveling twin cannot claim to be at rest (their point of view changes at the turn; what counts as "the same moment" depends on who is moving)**, 6 that is what resolves the paradox, 7 nothing new happened, 8 your guess, marked (no score), 9 try it in Part 2 (0.1c and 0.8c gaps from the module). The tutor still never models acceleration, general relativity, Doppler shift or radar time.
- **Chapter titles replace chapter numbers** ("The moving clock"), and "light-second", "c" and "acceleration" are explained where first needed.
- **Words and formulas** (collapsed): twin paradox, elapsed time, age, Earth twin, traveling twin, round trip, turnaround, constant speed, acceleration, light-second, c, time dilation factor, and two formulas with worked examples at 0.4c and 0.6c, so the box gives no answer to the guess.
- **Links** (checked 2026-11-11 through helper agents, who returned the text of the Einstein Online pages but not their pictures): Einstein Online, "The case of the travelling twins" and "Twins on the road" (Markus Pössel, Max Planck Institute for Gravitational Physics, 2010), both under a spoiler warning. Gaps recorded (§29 rule 3(c)): the Fermilab twin-paradox pages and the Hafele and Keating papers (*Science* 177, 1972) returned HTTP 403 and were not read, so they are not linked; a NIST page on aluminum atomic clocks (2010) was found but not fetched; no plain official page found for the light-second; a NASA Goddard "Ask an Astrophysicist" answer was read but not linked (a long page of unrelated questions, loosely worded); the experiment has no real result of its own, so no paper is linked.
- **Physics module** (`src/physics/twinParadoxExperiment.ts`, tested): the model is unchanged; added `olderTwin` (moved from the component's fixed `actualOutcome`, which is gone), `twinClocksAt` (both clocks at a fraction of the trip, for the playback), `twinBarScaleEnd`, `guessMarkerFor`, `markTwinGuess` and `twinWorkedNumbers`. The file has 17 tests (6 original plus 11 new). Components: `Experiment10.tsx`, `Experiment10Pictures.tsx` (the bars and captions), `Experiment10Tutor.tsx` (with the exported `Experiment10Explanation`); `Experiment10.test.tsx` has 12 render tests (it replaces `Experiment10.test.ts`).

**Not checked.** Narrow widths, other browsers, keyboard use and a real learner; the tutor's steps 4 to 9 were not viewed in the browser, only the start of the explanation; the helpers' summaries of the Einstein Online pages were not compared with the pages by the agent.

## Added detail (2026-12-07)

The same pass as Relativity 1 to 9 (`01-clock.md` §21; `02-two-clocks.md` to `09-same-time-different-line.md`, "Added detail"), to the Gravity and Curved Spacetime 7 standard, with the owner's rule of 2026-12-06 that **the introduction must hook the learner and make them curious and excited**. The owner answered "all defaults" to the ten questions of `docs/audit/relativity-of-time-and-motion/10-enrichment-gap-report.md` and "all defaults" to the eight questions of `10-enrichment-draft-wording.md`, then "approved" after reviewing the built page in a browser (2026-12-07). Built in two parts (physics `ad298bd`, interface `729405a`). Where this section differs from the text above, this section wins. The Audit Update's links (shown from the start with a spoiler warning, the owner's decision of 2026-11-11) are kept; the November audit's commits were `0ca4b2f` (physics), `264f7c2` (interface) and `a08787e` (docs).

**The rule for this page (CLAUDE.md §12).** The learner predicts which twin is older when they meet. The introduction already gives both arguments (approved 2026-11-11, including "so they come back younger" as the first). Before Part 1 nothing new says who is younger, gives the Kelly brothers' clock result or gives a gap for any trip. Everything that states the result (Einstein 1905, Langevin, the real tests, the trips tool, the space-station year) comes **after the tutor's explanation**. Tests check that the hook contains none of "younger", "older", "aged more or less", "slower", "faster" or "dilat" and no number, and that the page before the explanation contains none of "Langevin", "Kelly", "NIST", "Going further", "field guide" or "Two paths".

1. **Hook** (new, above "The question"; Option A): "**In 2015, NASA sent one twin to space and kept the other at home.** Scott Kelly spent 340 days aboard the International Space Station. His identical twin, Mark, also an astronaut, stayed on Earth. NASA's scientists compared the two to see what a year in space does to a body: ten research teams, looking at genes, gut bacteria, thinking and more." Then: "**Here is a different question about twins like these.** If one goes away and comes back, are they still exactly the same age? Not their bodies, their clocks. This chapter asks you to guess." (NASA, "Twins Study | About" and "FAQs – NASA Twins Study", read 7 December 2026: 340 days, March 2015 to March 2016, "his identical twin, remained on Earth", "ten separate research teams". **NASA's pages do not mention relativity or clocks**; "genes, gut bacteria, thinking and more", "Not their bodies, their clocks" and the second paragraph are our own words.)
2. **Image** (introduction, under the hook): `Mark and Scott Kelly at the Johnson Space Center, Houston Texas.jpg` on Wikimedia Commons, NASA/Robert Markowitz, dated 19 January 2015 by Commons, **public domain** (a work of NASA), the 1,280 × 854 px copy Commons serves, with no change by us; NASA's media guidelines (updated 27 October 2026) allow educational use and ask that NASA be acknowledged, with no implied endorsement. **What I saw when I looked at it:** a posed portrait of two bald men in blue NASA flight jackets in front of a blue picture of the space station and Earth, with name patches reading "MARK KELLY CAPTAIN USN" (left) and "SCOTT KELLY" (right). **The Commons description says they are speaking to news media outlets, which does not match the picture**, so the caption claims only the names on the patches and Commons' date (a test blocks "news media", "press conference" and "speak"). It is a **photograph**; the caption has a "Where the real picture comes from" line.
3. **Wording changes from the line-by-line re-read, all by default:** **R1** the typed "about 300,000 km" (introduction, two words-box entries, the diagram's caption) now comes from `lightSecondsToRoundedKm`; **R2** the one-way distance moved into the module as `TWIN_ONE_WAY_LIGHT_SECONDS` (the component keeps `DISTANCE_LIGHT_SECONDS` as an alias); **R3** both link lists say "Checked on 7 December 2026"; **R4** nothing else changed (the introduction, captions, results notes, tutor steps 1 to 9 and words box are as approved on 2026-11-11). The drivers' "6 km" and "10 km" are our own everyday illustration and stay. The read was partial: `Experiment10Pictures.tsx` and the results code after line 530 were not read in full.
4. **Links.** Before Part 1, **three new** that do not say who is younger: NASA "Twins Study | About", NASA Science "Cosmic Distances" (what a light-year is; it does not define the light-second) and NASA Goddard's Swift Learning Center "Newton's Second Law" (any change of speed or direction is an acceleration; it does not say you feel it as a push). Then the spoiler warning and the **two Einstein Online pages** (kept; re-read, "Twins on the road" described as a hiking picture and a triangle of roads). After the tutor, **"Going further", six**: NASA Goddard "Ask an Astrophysicist" (Relativity; two 1997 answers), NIST "Putting Einstein to the Test" (April 2025), NASA Space Place "Is Time Travel Possible?", CERN Courier "Francis Farley 1920–2018", Einstein 1905 section 4 (Fourmilab) and Langevin's "The Evolution of Space and Time" (1911, Wikisource). Not linked: Fermilab (HTTP 403), the CERN Document Server (bot check), Hafele and Keating's papers (403).
5. **Tutor, new after "Try it in Part 2"** (points 1 to 9 unchanged; numbered 10 to 13): **10. Where was this first written down?** (Einstein's end of section 4, "will be ½ t v²/c² second slow"; half the trip time times the speed squared; at 0.1c a 40 s trip gives 0.200 s against the exact 0.201 s, both from the module; Langevin's traveller at 0.99995c, two years against two hundred); **11. Has anyone tested it?** (NIST, NASA Space Place, CERN Courier's "the most accurate test of the 'twin paradox'" at 0.9994c to 0.1 percent; the honest limit that no person has made such a trip; "muons in a ring turn all the time" marked as our reading; pointers to "The moving clock", "Do fast muons live longer?" and "Real clocks in orbit: GPS"); **12. The Kelly brothers' clocks** (NASA's pages do not mention clocks; 340 days at 28,000 km/h gives about **0.0099 s**, **our own calculation, special relativity only, gravity not counted**); **13. What this page did not show** (pointers to "The Interval" and "The Block's Own Axes"). The explanation was moved into exported components `Experiment10Explained` and `Experiment10Explanation`.
6. **Field guide** ("Trips to real places", four stops; new file `TwinFieldGuide.tsx`): (1) our own drawing **"Two paths, two readings"**: the Part 1 trip on a spacetime diagram, position across and time up on equal scales (40 px for one light-second and one second), the Earth twin's straight line in blue and the traveling twin's out-and-back path in purple with a dot for every second of each twin's own clock (8 dots against 6 whole dots and part of another at 0.5c), the readings 8.000 s and 6.928 s and the gap 1.072 s, the turn drawn as a sharp corner said to be the page's simplification, with a full caption (how to read it, a worked moment, two look-fors in the three-part form, "Where the real picture comes from": calculated here, imagined for the trip, measured nothing); nothing in it is white; (2) the **"Trips to real places"** tool: a place (Proxima Centauri 4.25 light-years, NASA Goddard; the Andromeda galaxy 2.5 million light-years, NASA Science; "Langevin's star (about 100 light-years)", our derivation from his story; or a typed distance) and a speed (0.5c, 0.8c, 0.9c, 0.99c, 0.99995c, Langevin's, or typed), showing the Earth twin's clock, the traveling twin's clock and the gap in years to four significant figures (under a year, plain units); it opens on Proxima Centauri at 0.8c: **10.63 years, 6.375 years, gap 4.25 years**; Andromeda at 0.99995c gives about 5,000,000 and 50,000 years; Langevin's star at 0.99995c gives 200 and 2 years; with sources, "A year here is 365.25 days", and "These are your own numbers. Like this page, the tool ignores the speeding up and slowing down… No one has."; (3) **"How do we know?"**: the real tests and the Kelly brothers' year with the limit; (4) **"Where the idea came from"**: Einstein 1905 and Langevin, and pointers. A closing **source note** lists the page's own words.
7. **Words box.** Before the run: unchanged apart from R1. **After the explanation only:** "Small-speed rule (Einstein, 1905)" (40 s at 0.1c gives about 0.200 s; the exact rule 0.201 s), "Light-year" (31,557,600 seconds, 365.25 days, times 299,792.458 km every second, about 9.46 million million km; NASA gives 9.461), "Proxima Centauri" (4.25 light-years, NASA), "Muon storage ring" (our plain words) and "Langevin's traveller".
8. **Physics module** (`twinParadoxExperiment.ts`; the model and existing results unchanged). Added and tested: `TWIN_ONE_WAY_LIGHT_SECONDS` (2), `twinPathsFor` (the paths and the tick times of each twin's own clock; refuses a tick spacing that is not positive and finite), `einsteinSmallSpeedGap` (½ t v²; refuses a negative time and a speed below 0 or at c or more), `twinTripFor` (a trip in light-years through the existing run and `LIGHT_YEAR_SECONDS`; refuses a distance that is not positive and finite and a speed outside (0, 1)), `TWIN_TRIPS` and `TWIN_TRIP_SPEEDS` (each with a source) and `spaceStationYearGapSeconds` (340 days at the station's 28,000 km/h, special relativity only). 20 new tests (36 in the file); nineteen deliberate breaks tried, all caught after one test gap was closed (the table's Proxima value was first untested; removing the tick-spacing check is caught only as an out-of-memory crash, because a zero spacing loops forever). `Experiment10.test.tsx` has 31 render tests (19 new); about thirty deliberate breaks tried and six gaps closed (the tool missing from the guide, the drawing's scale, the formatting of short trips, a wrong figure masked by a typed duplicate in the guide's source note, one missing phrase in point 12, and a hook that said "aged more").
9. **Bugs found and fixed:** the drawing's time-axis numbers overlapped the Earth twin's labels, the "time" label sat on the Earth twin's reading and the position label collided with its tick numbers and the legend (all found in Chrome; the time axis moved to the far left and the drawing made taller); the tool rounded 6.375 to 6.37 at three significant figures (now four); the guide's source note typed "0.0099 s" (now from the module); five test mistakes of mine (a pattern that matched CSS values and one that matched "right now", an assertion on text React wraps in a tag, a comparison on text only shown after a run, a script that clicked Part 2's button instead of the tool's).
10. **Sources (read 7 December 2026 through helper agents using a summarising fetch tool, so every quotation is an extract).**

    | Idea | Source | Date printed |
    |---|---|---|
    | "While Scott Kelly spent 340 days in space his brother Mark Kelly was on Earth."; "ten separate research teams"; no mention of relativity or clocks | NASA, "FAQs – NASA Twins Study" and "Twins Study | About" | updated 2 Dec 2026 (looks like a site stamp) and 2 Aug 2024 |
    | The photograph: NASA/Robert Markowitz, public domain; JSC2015-E-004209 | Wikimedia Commons, `Mark and Scott Kelly at the Johnson Space Center, Houston Texas.jpg` | taken 19 Jan 2015 (per Commons) |
    | Educational use allowed, NASA acknowledged, no implied endorsement | NASA, "Guidelines for using NASA Images and Media" | updated 27 Oct 2026 |
    | "If one of two synchronous clocks at A is moved in a closed curve… will be ½ t v²/c² second slow." | Einstein, 1905, end of section 4, Fourmilab's English text (no translator named by the fetched text) | 30 June 1905 |
    | A traveller "locked in a projectile" at a speed "only one twenty-thousandth less than the velocity of light"; "Returned to Earth he has aged two years… finds our world two hundred years older" | Langevin, "The Evolution of Space and Time", Wikisource (community translation, CC BY-SA 3.0) | 1911; page edited 26 Nov 2022 |
    | "they find that Remus is younger than Romulus"; "It is this changing of frames, rather than the physical effects of acceleration" | NASA Goddard, "Ask an Astrophysicist", Relativity | 1997 answers; "Last Updated" 22 Oct 2020 (from a summary) |
    | "compared the ticking rates of atomic clocks on airplanes, satellites and skyscrapers to ones on the ground"; the twin who goes on a spaceship | NIST, "Putting Einstein to the Test" | 3 Apr 2025; updated 17 Apr 2025 |
    | "The clock on the fast-moving airplane was slightly behind the clock on the ground." | NASA Space Place, "Is Time Travel Possible?" | article updated 30 Apr 2020 |
    | Muon storage rings: "the most accurate test of the 'twin paradox'" for "a 'muon clock' moving at a speed of 0.9994c", accuracy 0.1% | CERN Courier, "Francis Farley 1920–2018" | 28 Sep 2018 |
    | "Afterwards, when the twins are reunited on Earth, the travelling twin is markedly younger…"; "Acceleration plays the same role as a joint" | Einstein Online, "The case of the travelling twins" and "Twins on the road" (Pössel); the pictures were read only by alt text | 2010 |
    | "Proxima Centauri is slightly closer at 4.25 light years."; a light-year "equal to 9.461 x 10¹² km" | NASA Goddard, "The Nearest Neighbor Star" | updated 8 Dec 2020 |
    | "2.5 million light-years" | NASA Science, "Messier 31 (The Andromeda Galaxy)" | none on the page |
    | "Acceleration is the change in velocity, so changing the speed and/or the direction of an object is an acceleration." | NASA Goddard Swift Learning Center, "Newton's Second Law" | 25 May 2018 |

    **Facts that may change:** the pages' wording and addresses; NASA's rounded distances. The numbers on the page come from the physics module, from exact constants and from the sources' rounded figures.
11. **Open (§29 rule 3(c)).**
    - **Closed:** the typed "about 300,000 km"; the fixed one-way distance now lives in the module; a plain official page on the twin paradox now exists on the page (NASA Goddard's Q&A, NIST, NASA Space Place); the stale "not yet committed" in the Development State row.
    - **Still open:** no plain page defining the **light-second** (NASA's "Cosmic Distances" only mentions that light-seconds exist; Relativity 3's NASA Glenn Moon page not re-read); Fermilab's twin-paradox page (HTTP 403); the CERN Document Server's 1977 report and review chapter (bot check), so no storage-ring figure is used beyond the Courier's sentence; Hafele and Keating's papers (403); **NASA's Twins Study pages do not mention relativity, so the hook's link to clocks is ours**; NASA Goddard's Q&A is from 1997 and its date is from a summary; the Einstein Online pictures were read only from alt text and file names; the Fourmilab text names no translator; Langevin's is a community translation; all quotations are extracts through a summarising tool and **the Einstein quotation has not been checked against the live Fourmilab page by us**; Proxima's distance is NASA Goddard's 2020 figure (the same page gives 4.22 as a travel time, a different rounding); **the Commons description of the Kelly photograph does not match the picture** (it says a press talk; the picture is a posed portrait), which is why the caption claims less.
    - **Our own words, not from a page:** the hook's "genes, gut bacteria, thinking and more", "Not their bodies, their clocks" and second paragraph; "Two paths, two readings" and its sums; point 10's 0.200 and 0.201 s; point 11's "muons in a ring turn all the time"; point 12's 0.0099 s and the gravity remark; the trips tool, its sentences and numbers and "Langevin's star (about 100 light-years)"; the words-box entries; R1 to R3; "we do not repeat" Langevin's view of acceleration.
    - **Not checked:** the drawing after the last layout fix beyond one screenshot, narrow widths (the drawing is 760 px wide), dark mode (the tutor box keeps fixed light colours), other browsers, keyboard use, a real learner; the Experiment 10 chapter summary in `src/App.tsx` was not re-read; not every link was opened.


## Audit Update: opening hook style (2026-12-20)

Approved by the owner on 2026-12-20 ("approved. update specs and commit"); code in `28a73b5`. The hook's approved paragraphs are unchanged. It is now shown as the boxed callout that Cosmology 1 and Relativity 1 use (amber left border, light amber background), with a new title, "Two twins, one year apart", and a new source line: "Where these facts come from: NASA's "About the Twins Study" page. As of December 2026." Both are new wording, approved with the rest. The source line was written from the component's code comments, not from a fresh read of the pages. Not checked: narrow widths, dark mode, other browsers.
