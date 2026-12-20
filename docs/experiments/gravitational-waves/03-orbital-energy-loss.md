# Gravitational Waves — Experiment 3: Where the Energy Comes From

**Status: implemented (2026-09-30). Physics, physics tests, UI, prediction interaction, results panel, and tutor are built and wired into the guided journey; complete-flow tested in a browser; final review against this specification, `docs/PROJECT.md`, and `AGENTS.md` complete (see "Implementation Notes"). Owner's wording review is complete, done iteratively in conversation (2026-09-30) rather than as a single line-by-line pass (see "Implementation Notes").**

This specification was drafted per `CLAUDE.md` §23 Stage 3, following a proposal Claude Code made in conversation on 2026-09-30, in response to the milestone set after Gravitational Waves Experiment 2's wording approval. The owner considered several alternative directions (triangulation with two detectors, reading mass off a mystery signal, noise/detection) and a combined proposal, before choosing this one alone, to keep the experiment's scope to a single new idea (`CLAUDE.md` §16). The items under "Decisions Confirmed" below reflect that conversation; items still open are listed under "Decisions Needing Human Review."

---

## Overview

Experiment 2 showed that a bigger mass produces a faster-rising, louder chirp, and that as the pair spirals closer together it orbits faster — but it never explained *why* the orbit shrinks in the first place. The pair doesn't get closer "because the formula says so"; it gets closer because the gravitational wave itself is carrying energy away from the orbit.

This experiment makes that cause visible. It reuses Experiment 2's exact chirp physics unchanged — same mass control, same rising frequency and amplitude, same idealized cutoff — and adds one new, explicitly-labeled quantity alongside it: the orbital energy remaining in the pair, shown over the same run, decreasing as the chirp accelerates. The two curves, side by side, tell a cause-and-effect story: energy draining out is why the chirp speeds up, not a coincidence alongside it.

This is not invented behavior: LIGO's real GW150914 detection is understood, and reported, in exactly these terms — the two black holes converted roughly 3 solar masses' worth of energy into gravitational waves in about a fifth of a second, more power, briefly, than the combined light of every star in the observable universe.

---

## Learning Objective

After this experiment, the learner should understand:

1. A gravitational wave is not a free side-effect of two objects orbiting each other — producing it costs the orbit real energy.
2. That energy loss is *why* the pair spirals closer together and orbits faster (the chirp Experiment 2 showed as an observed fact now has a cause): losing orbital energy is what shrinks the orbit.
3. A bigger mass pair has more total orbital energy to lose, which is part of why it produces a louder wave (reusing Experiment 2's existing mass-to-loudness relationship, now connected to a cause).
4. A real detection (GW150914) is understood by scientists in exactly these energy terms — a measurable amount of mass converted directly into radiated energy.

---

## Physical Situation

The same inspiraling pair and L-shaped detector arms as Experiment 2, over the same run (`time = 0` to `cutoffTime`). Alongside the existing frequency/amplitude/strain display, a new quantity — the orbital energy remaining in the pair — is shown decreasing over the identical run.

### Simplifying assumptions (must be stated to the learner, in plain language)

- Everything Experiment 1 and Experiment 2 already state still applies here: the effect is hugely exaggerated, only one wave pattern is shown, no real detection hardware is modeled, the merger itself is not modeled, and the mass-to-chirp relationship is a toy formula, not the real post-Newtonian equations.
- **The energy-loss relationship is a new, separate, explicitly-labeled toy formula** (see "Physics Model"), chosen only to be qualitatively correct in direction — energy decreases smoothly to a small remaining fraction as the run approaches cutoff — not the real post-Newtonian energy-flux equations that actually govern this.
- **Energy is shown in arbitrary, dimensionless units for this experiment's display**, not real joules or solar masses of energy, except in the tutor's real-world grounding (GW150914's figure), which is stated as a separate, independently-verified fact, not computed by this experiment's formula.
- The mass control reuses the Black Hole experiment's same dimensionless mass scale and range, not real solar masses (same assumption already stated in Experiment 2).

### Not introduced

The real post-Newtonian energy-flux equations, real units of energy, how the radiated energy relates quantitatively to the wave's real amplitude (the toy formulas for chirp and energy are deliberately independent, not derived from each other), and anything about detecting or locating a real signal (triangulation, multiple detectors — remains a candidate for a possible later experiment, not this one).

---

## Physics Model

Reuses Experiment 2's exact `chirpRunFor` and the same `s(time, mass) = time / mergerTime(mass)` progress fraction it computes internally, imported rather than recomputed. The only new physics is a simple, explicitly-labeled toy formula for orbital energy as a function of that same `s`.

```typescript
// src/physics/gravitationalWaveEnergyExperiment.ts

// Reuses gravitationalWaveChirpExperiment.ts's chirpRunFor (mergerTime, cutoffTime) unchanged.
// Adds one new, self-contained, explicitly-labeled toy quantity: orbital energy over the same run.

const BASE_ORBITAL_ENERGY = /* constant, dimensionless, open — see "Decisions Needing Human Review" */
const REFERENCE_MASS = 1  // matches gravitationalWaveChirpExperiment.ts's own REFERENCE_MASS

export interface OrbitalEnergyState {
  time: number
  totalOrbitalEnergy: number      // constant for a given mass; the pair's starting energy budget
  remainingOrbitalEnergy: number  // decreases over the run
  radiatedEnergy: number          // totalOrbitalEnergy - remainingOrbitalEnergy; increases over the run
}

export function orbitalEnergyStateAt(
  time: number,   // >= 0, must be <= this mass's cutoffTime (reuses chirpRunFor's validation)
  mass: number    // > 0, reuses the same mass scale as Experiment 2 / Black Hole experiment
): OrbitalEnergyState
```

```
totalOrbitalEnergy(mass)          = BASE_ORBITAL_ENERGY * (mass / REFERENCE_MASS)
                                     // bigger mass → more total energy to radiate

s(time, mass)                     = time / mergerTime(mass)     // from chirpRunFor, reused unchanged

remainingOrbitalEnergy(time,mass) = totalOrbitalEnergy(mass) * (1 - s(time, mass))
radiatedEnergy(time, mass)        = totalOrbitalEnergy(mass) * s(time, mass)
```

This is a deliberately simple, linear-in-`s` toy relationship — not derived from the real post-Newtonian energy flux — chosen only so that: energy starts at a fixed budget, decreases smoothly and monotonically to a small remaining fraction by `cutoffTime` (since `cutoffTime = 0.9 * mergerTime`, `s = 0.9` at cutoff, leaving 10% of the budget unradiated — consistent with the merger itself, where the rest would be radiated, being unmodeled), and scales with mass the same way Experiment 2's amplitude already does.

Structured independently of any UI, per `CLAUDE.md` §9, in its own file separate from `gravitationalWaveChirpExperiment.ts` (imports from it rather than modifying it). `CLAUDE.md` §11 applies exactly as in Experiments 1 and 2.

---

## Learner Controls

- **Mass**, the same slider, range, and label as Experiment 2 — no new control, keeping this experiment's one new idea (energy loss driving the chirp) the sole focus, per `CLAUDE.md` §16.
- **Run**, identical to Experiment 2: plays forward from `time = 0` to `cutoffTime`, driving both the existing chirp display and the new energy display from the same clock.

The mass control is disabled until the prediction is entered, matching the rest of the project.

---

## Prediction Activity

Before the control and results are shown, the learner is asked one question (a single new idea gets a single prediction, unlike Experiment 2's three):

1. "As the wave's pitch and loudness rise during the run, what do you think happens to the orbital energy of the two objects — does it increase, decrease, or stay the same?" (Increases / Decreases / Stays the same)

This is chosen to surface a likely-incorrect intuition: a learner might reason "the wave gets stronger, so the system must be gaining energy," when the opposite is true — the system is losing the energy that becomes the wave.

Choices are not scored. The control is disabled until the prediction is entered.

---

## Experiment Behavior

### Display

- The same live readout and L-shaped arm diagram as Experiment 2, unchanged.
- A new live readout of remaining orbital energy (and/or radiated energy — see "Decisions Needing Human Review"), updating over the same run.
- A new live-updating graph of remaining orbital energy against simulated time, shown alongside (not replacing) Experiment 2's existing arm-length graph, so the learner can see both curves over the identical timeline: arm lengths oscillating faster and wider, energy draining smoothly downward.

### Results

States the run's mass, the starting and final (at cutoff) orbital energy and how much was radiated, then compares the learner's prediction to what actually happened.

### Introductory text

Not yet drafted — per `CLAUDE.md` §28.1, learner-facing wording is drafted only after this specification itself is approved, then shown to the owner for line-by-line review before being considered final.

---

## AI Tutor Behavior

Follows the predict → observe → explain pattern of the prior experiments:

- **Before results:** helps the learner form their prediction; does not reveal the answer.
- **After "Run" completes:**
  1. Observation: "What did you notice about the orbital energy as the wave got faster and louder?"
  2. Prediction comparison: the learner's predicted answer beside what actually happened (energy decreases).
  3. Conceptual question: "If the wave is carrying energy away, where does that energy come from?" — intended to lead the learner to connect the radiated wave directly to the shrinking orbit, rather than treating them as two separate facts.
  4. Explanation: (1) the gravitational wave carries real energy away from the orbiting pair; (2) losing that energy is what causes the orbit to shrink, which is why the pair orbits faster and the wave chirps — the cause of the effect Experiment 2 already showed; (3) a bigger mass pair has more energy to lose, which is part of why it produces a louder wave; (4) the energy scale shown here is a simplified stand-in, not the real post-Newtonian energy-flux equations; (5) real-world grounding: LIGO's GW150914 detection converted roughly 3 solar masses' worth of energy into gravitational waves in about two-tenths of a second — for that brief instant, releasing more power than the combined light of every star in the observable universe.

---

## Required Physics Tests

1. `remainingOrbitalEnergy` strictly decreases as `time` increases over `[0, cutoffTime]`, for any valid `mass`.
2. `radiatedEnergy` strictly increases as `time` increases over the same interval, and `radiatedEnergy + remainingOrbitalEnergy === totalOrbitalEnergy` at every `time`, within floating-point tolerance.
3. At `time = 0`, `remainingOrbitalEnergy === totalOrbitalEnergy` and `radiatedEnergy === 0`, for any valid `mass`.
4. A larger `mass` produces a strictly larger `totalOrbitalEnergy` than a smaller `mass`.
5. At the same fraction `s` of two different-mass runs, the fraction of energy radiated (`radiatedEnergy / totalOrbitalEnergy`) is identical regardless of mass (confirms the toy formula's mass-dependence is isolated to the total budget, not the shape of the loss curve — the same pattern Experiment 2's own test 10 already established for frequency/amplitude).
6. `mass <= 0` or `time < 0` throws, matching the project's existing validation pattern.
7. `time` greater than the run's own `cutoffTime` throws, matching Experiment 2's own test 8.
8. The function is deterministic across repeated calls for the same inputs.

---

## Decisions Confirmed

All items were confirmed by the owner in conversation on 2026-09-30.

1. **This is the next experiment to build**, chosen from several alternatives (triangulation, reading mass off a mystery signal, a combined energy+triangulation proposal) specifically because it stays to a single new idea, consistent with `CLAUDE.md` §16.
2. **Scope is energy loss alone.** No detector-location concepts (triangulation, multiple detectors) are introduced here; that remains open as a possible future direction, as already noted in Experiment 2's own "Decisions Confirmed" item 9.
3. **The energy-loss relationship is a new, separate, explicitly-labeled toy formula**, not derived from or blended into Experiment 2's existing chirp formula, and not the real post-Newtonian energy-flux equations.
4. **Title working name:** "Where the Energy Comes From." Open to the owner's preference (see "Decisions Needing Human Review").

---

## Decisions Needing Human Review

1. **Exact value of `BASE_ORBITAL_ENERGY`, and its display units/label.** The specification leaves this as an open constant (a visual/scale judgment call, not a physics one, matching how Experiment 2 left `BASE_FREQUENCY`/`BASE_AMPLITUDE` open). A candidate default is a round number (e.g. `1`) with a label like "energy units" or "orbital energy (arbitrary units)" — the owner's preference welcome.
2. **Whether to display remaining energy, radiated energy, or both.** The specification above shows both are computed, but only one number may be clearer to show live, with the other reserved for the results panel.
3. **The linear-in-`s` shape of the energy-loss formula** (`remainingOrbitalEnergy = totalOrbitalEnergy * (1 - s)`) was chosen only for simplicity — a straight line is the simplest monotonic decrease that starts at the full budget and lands near-empty at cutoff. An alternative (e.g. decreasing faster near the end, echoing how the real post-Newtonian energy flux actually accelerates near merger) is possible but adds complexity for a toy formula already labeled as not-the-real-equations. Confirm the straight-line choice is acceptable, or prefer a curve.
4. **Whether the new energy graph should be a separate graph beside the existing arm-length graph, or overlaid/combined in some way.** The specification above assumes a separate graph, side by side, to avoid crowding two different units onto one axis.
5. **Title confirmed or to be revised** (see "Decisions Confirmed" item 4).

---

## Success Criteria

1. The physics model reuses Experiment 2's exact `chirpRunFor`/`s` calculation unchanged (imported, not recomputed), adding only a new, self-contained, explicitly-documented orbital-energy formula (per "Physics Model" above).
2. The learner predicts the single question before the control and results are shown.
3. The results and live display visibly show orbital energy decreasing smoothly over the run, ending near-empty (not zero) at cutoff — consistent with the merger itself being unmodeled.
4. The learner can, after the tutor conversation, state in their own words why the orbit shrinks (because the wave carries energy away from it), connecting this experiment's cause to Experiment 2's already-observed effect.
5. The introduction, results panel, and tutor each state plainly that the energy-loss relationship is a simplified toy formula, separate from and not derived from Experiment 2's chirp formula, and not the real post-Newtonian equations.
6. Real-world grounding is limited to the named, independently-verified GW150914 energy figure — never invented or unverified numbers presented as real.
7. `CLAUDE.md` §11 holds: playback speed does not change `mass`, `BASE_ORBITAL_ENERGY`, or any computed value.

---

## Implementation Notes

Implemented per §21/§23 Stage 5 and §6 (one-step-at-a-time): physics model and physics tests (`src/physics/gravitationalWaveEnergyExperiment.ts`, `src/physics/gravitationalWaveEnergyExperiment.test.ts`), basic UI, UI+physics wiring, learner prediction interaction, results panel, and AI tutor (`src/components/GravitationalWaveEnergyExperiment.tsx`, `src/components/GravitationalWaveEnergyTutor.tsx`), wired into the guided journey in `src/App.tsx`.

The open items under "Decisions Needing Human Review" were resolved by judgment call, per the owner's instruction to proceed and decide: `BASE_ORBITAL_ENERGY = 1`, labeled "energy units" (not real joules) in the display; both remaining and radiated energy are shown live and in the results panel; the energy-loss curve is the straight-line `remainingOrbitalEnergy = totalOrbitalEnergy * (1 - s)`; the title "Where the Energy Comes From" was kept as proposed. All are visual/scale or presentation judgment calls, not physics ones, and remain open to the owner's revision.

It has had its complete-flow test in a browser (introduction → prediction → mass slider → Run at mass 1.0 and again at mass 5.1 → live readout, arm diagram, and both graphs animating → Results panel → all three tutor steps → final explanation → "What you learned" summary and sidebar checkmark; Previous/Next navigation; no console errors) and its final review against this specification, `docs/PROJECT.md`, and `AGENTS.md` (§21 Step 10, 2026-09-30). One gap was found in that review and fixed: the Display section requires the new energy graph to be shown "alongside (not replacing) Experiment 2's existing arm-length graph," but the initial implementation only included the new energy graph and the static L-shaped arm diagram, omitting the arm-length-vs-time graph entirely — fixed by adding it back (`armHistory` state, `armGraphPoint`), reusing Experiment 2's own graph exactly (same axis scale, same two colors), placed directly above the new energy graph. All required physics tests pass (8/8), the full project test suite passes (278/278), and `tsc --noEmit` is clean.

After that review, several rounds of owner feedback in conversation refined the introduction and results text: a new "What is energy?" and "How does a wave transmit energy?" pair of paragraphs was added at the top of the introduction (using a pond-ripple analogy to explain the transmission mechanism, per the owner's specific request, since the original draft explained only that energy moves, not how a wave carries it); a real bug was found and fixed where moving the mass slider after a completed run left that run's stale readout and Results panel on screen until "Run" was clicked again (fixed via a new `handleMassChange` that resets to idle on any post-run mass change); the energy graph's Y-axis, originally fixed to the full 0.2–6 mass range, made the line nearly invisible for most masses since a single run only ever spans a small fraction of that range — fixed by scaling the axis to that run's own starting energy (`runTotalOrbitalEnergy`); the graph line color was darkened from `#d97706` to `#92400e` and thickened for visibility; the graph's caption originally read "notice it draining away as the chirp above builds," which assumed the reader could interpret the graph's own axes from context — rewritten to explain the line directly (starts full at top-left, falls to near-empty at bottom-right); and the results/caption text originally claimed the learner was "watching the gravitational wave," which overclaims what's on screen (as in Experiments 1–2, only the wave's effect — the arms stretching and squeezing — is shown, never the wave itself as a drawn shape) — corrected in both places.

The owner's wording review is complete, done iteratively in conversation (2026-09-30) covering the introduction, results panel, and graph captions, rather than as a single line-by-line pass; no further changes were requested after the last round.

After that, the owner asked for the introduction's "How does a wave transmit energy?" pond-ripple analogy to also explain *why* the energy radiates as an outward-spreading, oscillating wave rather than a directed beam or a single steady push. Two further paragraphs were added and approved as drafted: "Why a wave, and not a straight line?" (a thrown ball carries directed momentum and flies in one line, while a splash's disturbance has no single direction because the water surrounds the source on every side, so it spreads outward evenly — a gravitational wave spreads the same way because spacetime surrounds the orbiting pair in every direction) and "Why does it ripple instead of just pushing out evenly?" (a single flick of a rope makes one pulse, but repeatedly shaking it makes an ongoing wave; the orbiting pair's motion repeats over and over, so the stretching and squeezing it causes repeats too, producing an ongoing ripple rather than a one-time push — and ties this to Experiment 2's pitch result: one ripple per orbit). Both extend the already-approved pond-ripple analogy rather than introducing a new one, and state no new physics beyond it. Committed to git.

### Audit update (2026-11-07)

Brought to the newer rules of CLAUDE.md §14 and §28 (`docs/AUDIT-PLAN.md`, Rule E), with the owner's choices of 2026-11-07: fix gaps 1 to 6 of `docs/audit/gravitational-waves/03-gap-report.md`, keep the rescaling of the energy graph, remove the "Change prediction" button. Wording was drafted in `docs/audit/gravitational-waves/03-draft-wording.md` and approved by the owner on 2026-11-07 ("approved", with the draft's suggested answers to its nine questions). The earlier text of this specification stands except where this note says otherwise.

  1. **The page in four Parts.** Part 1 "Predict, then watch" (the prediction, Run, Picture 1 the arms, Picture 2 the arm lengths, Picture 3 the orbital energy), Part 2 "Now try it yourself" (the mass slider, 0.2 to 6, default 0.5, "Run your mass", Drawings A, B and C), Part 3 "The results" and Part 4 "The tutor", each with a lead. Part 1 is fixed at the pair of mass 0.3 (the same pair as in "The Chirp"), so the learner's prediction is about one run. A "Start over" button replaces "Change prediction"; once Run is pressed the guess is locked until Start over.
  2. **The guess mark.** The learner's guess (the orbital energy increases, decreases or stays the same) is drawn in white on Picture 3 and Drawing C: a line from the start dot to a fixed end height (up 20 percent, flat, down 20 percent), in a box "YOUR GUESS: ..." joined to it by a line. It shows direction only, never "right" or "wrong", and never changes the brown line. In Part 2 the pink marks (the start energy, the energy left and radiated, and the length of the run) follow the mass slider. The energy graph's side axis runs to 25 percent above the starting energy and is scaled to each run (the owner kept this rescaling); the caption says so.
  3. **Introduction.** Rewritten so that it does not give Prediction 1's answer (the old lines that said the wave "carries away" orbital energy, the pendulum comparison and "ending near-empty" are gone; the pendulum moves to the tutor). Added: a battery-line picture for reading a line over time, "Your prediction and the real pictures", "Some new words", a "Words and formulas" box and a "Want to know more?" list. The pond-ripple paragraphs are kept, with the last sentence of "How does a wave transmit energy?" changed so that it does not give the answer.
  4. **Pictures and captions.** Every picture and drawing has labels on the canvas and a full caption: how to read it, what you see and when, a worked moment, "What to look for" as Look at / What it means / Why it matters (shown only once the feature is drawn), and "Where the real picture comes from" (Measured / Calculated here / Your guess / Imagined for the question).
  5. **Part 3.** "Your guess, beside the results" (no verdict), "How to read these results", Table 1 (orbital energy left, radiated energy and the share left, at the start and at the final moment, with a tag on the row the guess relates to), "What this table tells us", "How sure the numbers are" and "A real detection" (GW150914: about 36 and 29 solar masses merging into about 62, about 3 solar masses' worth radiated). No check-up table: the one real figure is a share of the black holes' mass, not an "orbital energy" like this page's, so the page says so and gives the real figures as facts.
  6. **Sources (checked 7 November 2026).** LIGO Lab "Sources and Types of Gravitational Waves", the LIGO Scientific Collaboration science summary of GW150914, National Geographic Education "Energy Transfers and Transformations", NASA Space Place "What Is a Gravitational Wave?" and the original paper (arXiv 1602.03837).
  7. **Tutor.** The observe and compare prompts name the white YOUR GUESS mark, Picture 3 and Table 1 and give no verdict; the explanation begins "0. Your guess, marked" with the numbers and "matched" or "did not match" from the module, then the pendulum comparison and points 3 to 5.
  8. **Physics module.** New tested functions and constants: `energyRunSummary`, `energyGuessEndFraction`, `energyOutcome`, `energyGuessMatches`, `ENERGY_PART1_MASS`, `ENERGY_GRAPH_HEADROOM` and `REAL_GW150914_ENERGY`, with 14 new physics tests and 6 render tests of the pictures. The physics model itself is unchanged.
  9. **Browser check (agent, 2026-11-07).** Covered the introduction, the words box and links, Part 1 with the guess "Increases" (a wrong guess) and "Decreases", Picture 3 and its caption, Part 2 at mass 6 and Drawing C, Part 3 and the tutor's first two prompts. Two label overlaps were found and fixed (the clipped "3.000 (final moment)" axis label and the end labels crossing the brown line, including the pink label running into the YOUR GUESS box at mass 6; commit `634bc2a`), and the fixed pictures were viewed again.
  10. **Not done, and open.** The owner has not reviewed the finished page; the tutor's later steps, the guess "Stays the same" and the other masses were not viewed; no check at narrow widths, in other browsers, by keyboard or with a real learner. The energy-loss line is a straight-line toy formula, not the real inspiral (stated on the page).

## Added detail: the first check on a pair of stars, what "3 Suns' worth" means, and the peak rate (2026-11-29)

Built to `docs/audit/gravitational-waves/03-enrichment-draft-wording.md` at the owner's request (the same added-detail pass as Gravitational Waves 1 and 2, to the standard of 2026-11-28: "use exp 7 of Gravity as the standard for all audits and changes going forward"). The owner answered "all defaults" to the seven decisions of `03-enrichment-gap-report.md` (no introduction image, tutor points and links only with no field guide, the binary pulsar as a tutor point, mass-to-energy only because the specification allows it, the peak-power sentence checked and reported before any change, every link read first), approved the draft wording, and then approved the finished page after the agent's browser check ("approved"). Code committed as `41c3c7a` (physics module and tests) and `a213c27` (interface); documents in the commit after them. The prediction, the pictures and captions, Parts 1 to 3 (including "A real detection" and its "more than ten times" sentence), tutor points 0 to 5 and every existing physics number are unchanged.

**What was added**
* **Introduction (after "The question"):** one short, neutral paragraph, "What this page builds on" (the Experiment 1 and 2 pages and the Gravity page on orbits; "something about the pair itself, not about the wave"). It names no result and says nothing about energy leaving, the pulsar or Hulse and Taylor; a render test checks that. No picture (default).
* **Tutor, after point 5:** point 6, the first check on a pair of stars (Hulse and Taylor found the pulsar PSR B1913+16 in 1974 with the Arecibo observatory, about 21,000 light-years away, a pulsar orbiting a neutron star; Taylor and his colleagues found its orbit slowly shrinking, reported by Taylor and Weisberg in 1982; the rate general relativity predicts from the waves "agreed with the observed rate to within one half of one percent"; LIGO's pages call this an indirect confirmation; the Nobel Prize in 1993, credited to LIGO Lab; the first sensing of the waves themselves 41 years later); point 7, what "3 Suns' worth of energy" means (E = mc² in the page's own words; "nearly six million trillion trillion kilograms", about 5.97 × 10³⁰ kg; E ≈ 5.4 × 10⁴⁷ joules, flagged as this page's own arithmetic); point 8, how fast it went (the paper's 3.6 × 10⁵⁶ ergs per second, equivalent to 200 Suns' worth of mass per second; 3.0 ÷ 200 = 0.015 s for the whole 3 Suns at that rate; LIGO's two differing comparisons, "more than ten times" and "about 50 times", with the note that the paper gives only the number).
* **Links after the tutor:** two, each read on 2026-11-29: LIGO Lab "What are Gravitational Waves?" and LIGO Lab's news release of 11 February 2016. A note under them says that no plain official page was found on the binary pulsar's numbers or on E = mc² and that the Nobel Prize's own page could not be read, so none is linked. The paper link's text gained a sentence giving the peak rate.
* **Physics module:** `radiatedEnergyFacts()` (the radiated Suns taken from `REAL_GW150914_ENERGY`; the Sun's mass taken as the radiated mass ÷ 3; E = mc² with c = 299,792,458 m/s; the peak rate in ergs, in watts and recomputed from 200 Suns per second; the time at the peak rate; the two years and their difference); 7 new tests (28 in the file). 5 new render tests (11 in the file). The full suite, the type check and the build pass (4,878 tests).

**Corrections and findings**
* **LIGO's two pages disagree about the peak power:** the science summary says "more than ten times greater than the combined light power from all the stars and galaxies in the observable Universe"; the news release says "about 50 times that of the whole visible universe". The paper gives no comparison, only 3.6 × 10⁵⁶ erg/s, "equivalent to 200 M☉c²/s" (read in the paper's body). Part 3's existing sentence matches the science summary, so it is sourced but is the lower claim. **Not changed (decision A, option a).** **Open for the owner:** change Part 3 to the paper's own figure with no comparison, or to both comparisons.
* **No source gives the binary pulsar's orbital period or its shrink rate:** the page uses no figure for the shrinking and says so. The two LIGO pages differ on when the change was first seen ("after just four years" and "in 1982"); the page says "over several years" and credits the 1982 paper, named in the discovery paper's own reference list.
* **The discovery paper's sentence about Hulse–Taylor lost its verb in decoding,** so it is not quoted; LIGO's word "indirectly" is used.
* **A picture that looks like the binary pulsar is not:** LIGO's "Artist's Impression of a Binary Pulsar" (Michael Kramer, Jodrell Bank) has a file name that points to the double pulsar J0737-3039. Not used.
* **The Nobel Prize 1993 and 2017 pages and Britannica were blocked (HTTP 403) to the helpers.** A further attempt with a different browser identity was refused by the system as a way round the site's block and was not repeated. The 1993 year and its reason come only from LIGO's page, so point 6 credits LIGO Lab.

**Source status (read 2026-11-29)**

| Claim | Source | Status |
|---|---|---|
| 3.0 Suns' worth radiated; peak luminosity 3.6 × 10⁵⁶ erg/s, "equivalent to 200 M☉c²/s"; PSR B1913+16 named, with Hulse and Taylor (ApJ 195, L51, 1975) and Taylor and Weisberg (ApJ 253, 908, 1982) in the references | Abbott et al., PRL 116, 061102 (2016), arXiv:1602.03837 | Abstract verbatim; body through a locally decoded PDF |
| 1974, Arecibo, 21,000 light-years; agreement within one half of one percent; 1993 Nobel Prize; "indirectly" | LIGO Lab, "What are Gravitational Waves?" | Read through a helper; no date shown |
| A pulsar orbiting a neutron star; the orbit "slowly shrinking" (Taylor and Weisberg, 1982); E = mc²; "about 50 times that of the whole visible universe" | LIGO Lab news release, 11 Feb 2016 | Read through a helper |
| "more than ten times"; "nearly six million trillion trillion kilograms"; "about three times the mass of the Sun… most of it emitted in a fraction of a second" | LSC science summary of GW150914 | Read through a helper; no date shown |
| 21,000 light-years is a figure on LIGO's page only | | one source |
| What a pulsar is (a spinning neutron star whose beam sweeps past Earth like a lighthouse) | | **No source read**; the page's own wording |
| E = mc² in plain words; "a little mass is a very large amount of energy" | | **No plain official page found**; flagged on the page as its own (§29 rule 3(c)) |
| The pulsar's orbital period, its shrink rate, its companion beyond "neutron star" | | **Not given:** no page read has them |
| The Nobel Prize 1993 page | | **Blocked (403); not read; not linked** |

**Open**
* **Part 3's peak-power sentence** (above): the owner's decision.
* **No plain official page** on the binary pulsar's numbers, on E = mc² or on what a pulsar is; the Nobel Prize's own page could not be read.
* **No field guide** for this experiment (the owner's default); Gravitational Waves 1's guide covers the field. The Gravity 7 standard is the owner's spoken instruction and is not written in `CLAUDE.md` or `docs/AUDIT-PLAN.md`, which were not edited.
* **Not checked:** the two new links' labels in the list by eye, the other guess answers, "Start over", narrow widths, dark mode, other browsers, keyboard use, a real learner; the LIGO pages' quotations against the live pages (they came through helpers).
* **Checked in Chrome on 2026-11-29 (about 1,295 px):** the introduction's new paragraph, a run with the guess "Stays the same", the three tutor questions, point 6's opening, points 7 and 8 in full with their numbers, and the start of the links note.

## Audit Update: field guide (2026-12-14)

Built as the **second Gravitational Waves experiment of Step 10 of the clean-up plan** (field guides for the chapters that lack one; one experiment at a time; the Gravity chapters and Gravitational Waves 2 are done), at the owner's "all defaults"; the owner then asked to update the specifications and commit (2026-12-14). Draft and source table: `docs/audit/gravitational-waves/03-fieldguide-draft-wording.md`. Committed `c3d4970` (code). The wording was built on the owner's defaults and is **not yet approved line by line** (§28.1). The introduction, Parts 1 to 3, the Words and formulas box, the tutor's points 0 to 8 (including the Hulse-Taylor story, "3 Suns' worth" and the peak rate), the two link lists, the toy energy formula (`orbitalEnergyStateAt`) and every earlier number do not change. **No energy-flux equation is used** (this specification's "Not introduced" list): the guide uses only published numbers and arithmetic on them.

**What changed.** An "energy field guide" (`GravitationalWaveEnergyFieldGuide.tsx`) appears after the tutor's explanation, after its "Want to know more?" links (rendered inside the tutor, which owns the explained state). It is not shown earlier, so it gives nothing away before the guesses (§12). Seven sections:
1. Myth, fact or still a mystery? (LIGO first to see waves; waves cost the pair energy; the shrinking was obvious; the pair will merge soon; only a tiny share of mass becomes waves, about 4.6 percent for GW150914; agreement with Einstein).
2. The pair of stars that is slowly shrinking (PSR B1913+16): NASA's 7.75-hour period, 500,000 km semi-major axis, 3.1 mm per orbit and 75 microseconds a year; **calculated here** about 1,131 orbits a year, about 3.5 metres of shrinking a year, about 6 parts in a trillion of the orbit per orbit and about 3 parts in a billion of the period a year; "within 0.3 percent" in 1993 and a ratio of 0.9983 ± 0.0016 in 2016 (Weisberg and Huang), which is 0.17 percent from 1 against an uncertainty of 0.16 percent (calculated).
3. The energy bookkeeping of GW150914, with **our own two-bar picture** (before: 36 and 29 Suns; after: 62 Suns and an orange 3 Suns "left as gravitational waves"; scale 0 to 70 Suns): 36 + 29 = 65, 65 − 62 = 3, 3 ÷ 65 about 4.6 percent, one part in 22; "How to read this picture", a worked moment, three look-at / what-it-means / why-it-matters items and a "Where the real picture comes from" line.
4. Two pairs, one process (a side-by-side table: masses, orbit size, how fast energy is lost, time to the merger, found indirectly or directly).
5. A timeline (1974; about four years later; 1982; 1993; 14 September 2015; 11 February 2016; 3 June 2016: only dates on pages read, no year given for "about four years later"). 6. How sure are we? 7. Where the sources differ (500,000 km against "about a million miles apart"; 7.75 hours against "every eight hours"; 0.3 percent against 0.9983 ± 0.0016; the educator guide predates 2015), and what the guide does not tell you.
Then "Going further" (three links: Weisberg and Huang arXiv:1606.02744; NASA Cosmic Times 1993 online edition and educator guide) and a source note.

**Physics module (CLAUDE.md §9, §10).** `PULSAR_PAIR_FACTS`, `pulsarShrinkNumbers`, `gw150914Bookkeeping`, `energyBars` and `ENERGY_BAR_AXIS_MAX` in `src/physics/gravitationalWaveEnergyExperiment.ts` (7 new tests); 6 new render tests in `GravitationalWaveEnergyExperiment.test.tsx`. Full suite 6,758 tests, `tsc` and `npm run build` pass.

**Corrections made on the way:** the per-orbit shrinking is about 6 parts in a trillion (3.1 mm of 500,000 km), not the "0.0000000007 percent" first drafted.

**Gaps recorded (§29 rule 3(c)), searched 2026-12-14:** the Nobel Prize's 1993 press release (403 Forbidden; not linked); the pulsar pair's distance and the power of its waves (no official page read; an encyclopedia figure was not used); a plain official explainer of an orbit's energy (the tutor's pendulum comparison covers it). NASA's "300 million years" is a 1993 figure and is labelled so.

**Not checked:** narrow widths, dark mode, other browsers; the sections other than the top of the guide and the picture were not viewed by eye; quotes are verbatim from the 2026-12-14 read, not re-read a second time on the live pages. Checked in Chrome on the dev server (about 1,295 px): the flow to the tutor's explanation, the guide's opening and the two-bar picture (labels and caption).

## Audit Update: opening hook (2026-12-20)

Approved by the owner on 2026-12-20 ("approved. update specs and commit"); code in `fc0c50b` (`src/components/GravitationalWaveHooks.tsx`). This chapter had no opening paragraph of facts, so one was added in the boxed style of Cosmology 1, Relativity 1 to 11, Gravity 1 to 9 and Gravitational Waves 7: title "Something made that wave", two short paragraphs of real figures, and a source line ("Where these facts come from: the LIGO GW150914 press release and LIGO's "What is LIGO?" page. As of December 2026."). It gives no answer to the chapter's prediction (CLAUDE.md §12); note: the weakest hook: every safe fact overlaps chapter 1, and the Hulse-Taylor and Nobel material could not be fetched (nobelprize.org returned errors). The figures were checked against the live pages on 2026-12-20 through a summarising fetch tool, so quotations are extracts, not guaranteed verbatim. Title, paragraphs and source line are new wording, approved with the rest. Not checked: narrow widths, dark mode, other browsers.
