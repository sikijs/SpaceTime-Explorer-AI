# Gravitational Waves — Experiment 2: The Chirp (A Wave That Builds)

**Status: implemented (2026-09-30). Physics, physics tests, UI, prediction interaction, results panel, and tutor are built and wired into the guided journey; complete-flow tested in a browser; final review against this specification, `docs/PROJECT.md`, and `AGENTS.md` complete (see "Implementation Notes"); owner's line-by-line wording approval (§28.1) complete (2026-09-30). Not yet committed to git.**

**Audit update 2026-11-06:** this experiment was brought to the newer rules of `CLAUDE.md` §14 ("Predictions and the Real Results", "Reading the Results" in part, "The Page in Four Parts", "Animated Diagrams") and to the introduction standard of §29 by the audit in `docs/AUDIT-PLAN.md`. Where the sections below (Learner Controls, Prediction Activity, Experiment Behavior, AI Tutor Behavior) differ from the last Implementation Note ("Audit update"), that note governs. The physics model (`chirpRunFor`, `chirpStateAt`) and its ten original tests are unchanged.

This specification was drafted per `CLAUDE.md` §23 Stage 3, following the proposal Claude Code made in conversation on 2026-09-29, in response to the milestone set after Gravitational Waves Experiment 1's wording approval. All items under "Decisions Confirmed" below were settled with the owner in that conversation, before implementation begins.

---

## Overview

Experiment 1 modeled a gravitational wave arriving at one constant frequency and amplitude — and its own specification flagged this as a deliberate simplification: "real events (like two black holes spiraling together) actually build up in both strength and speed right until the moment of collision," calling this a "chirp," not modeled there.

This experiment models that chirp directly. It reuses Experiment 1's detector arms and its exact stretch/squeeze formula unchanged, but now drives it with a frequency and amplitude that both increase over the run, as two massive objects (reusing the Black Hole experiment's "mass" idea) spiral closer together and orbit faster right up to an idealized final moment. The wave's pitch rises, its loudness rises, and then the run stops — the same "idealized instantaneous event" treatment this project already gives the Twin Paradox's turnaround.

This is not invented behavior: the September 2015 LIGO detection (Experiment 1's own real-world grounding) was recognizable as a "chirp" for exactly this reason — its pitch and loudness both rose over about two-tenths of a second, right up to the moment the two black holes merged.

---

## Learning Objective

After this experiment, the learner should understand:

1. A real gravitational wave from an inspiraling pair doesn't arrive at one steady note — it **chirps**: rising in both pitch (frequency) and loudness (amplitude) as the two objects spiral closer together, right up to the final moment.
2. This happens because the two objects orbit faster as they get closer together (the same "closer and faster" relationship already seen in the Orbit experiment), and a faster orbit produces a faster-oscillating, stronger wave.
3. A bigger mass pair produces a louder wave and reaches its final moment sooner than a smaller mass pair — reusing the same abstracted "mass" idea as the Black Hole experiment.
4. The instant of merger itself is not modeled here — the run stops at an idealized cutoff, the same simplification already used for the Twin Paradox's turnaround, because modeling the collision itself is out of scope.
5. LIGO's real 2015 detection was recognized specifically because of this chirp shape — the observed signal's rising pitch and loudness let scientists work out how massive and how far away the source was.

---

## Physical Situation

The same L-shaped free-floating detector arms as Experiment 1. Rather than a wave of fixed frequency and amplitude, the arms now respond to a wave whose frequency and amplitude both increase over the run, modeling the final stretch of an inspiraling pair (such as two black holes) before an idealized "merger" cutoff.

### Simplifying assumptions (must be stated to the learner, in plain language)

- Everything Experiment 1 already states still applies here: the effect is hugely exaggerated, only one wave pattern ("plus polarization") is shown, and no real detection hardware is modeled.
- **The exact moment of merger, and everything after it (the "ringdown"), is not modeled.** The run stops at an idealized cutoff shortly before the point where the toy formula below would otherwise blow up — the same treatment this project already gives the Twin Paradox's turnaround (an unmodeled instantaneous event, looked at only from before and after).
- **The relationship between mass, chirp speed, and loudness is a simple, explicitly-labeled toy formula** (see "Physics Model"), not the real post-Newtonian inspiral equations that actually govern this. It is chosen to be qualitatively correct in direction (bigger mass → shorter time to the final moment, and a stronger wave) without claiming to be the real formula.
- The mass control reuses the Black Hole experiment's same dimensionless mass scale and range, not real solar masses.

### Not introduced

The real post-Newtonian phase/frequency evolution equations, the merger and ringdown waveform itself, the second ("cross") polarization, real units or real astrophysical masses, and how LIGO actually extracts mass and distance from a real chirp's exact shape (candidates for a possible later experiment, not this one).

---

## Physics Model

Reuses Experiment 1's exact strain/arm-length relationship unchanged. The only new physics is making `frequency` and `amplitude` themselves increase over time, and accumulating oscillation phase numerically (the same step-based numerical style already used by `orbitExperiment.ts` and `blackHoleExperiment.ts`) rather than a closed-form phase formula, since frequency is no longer constant.

```typescript
// src/physics/gravitationalWaveChirpExperiment.ts

// Reuses gravitationalWaveExperiment.ts's BASE_ARM_LENGTH.
// Reuses blackHoleExperiment.ts's mass scale and range (0.2–6, dimensionless).

export interface ChirpState {
  time: number
  frequency: number   // current instantaneous oscillation rate, increasing over the run
  amplitude: number   // current strain amplitude, increasing over the run
  strain: number
  armXLength: number
  armYLength: number
}

export interface ChirpRun {
  mergerTime: number   // the time at which the toy formula's growth factor would diverge
  cutoffTime: number   // < mergerTime; the run stops here (the idealized "final moment")
}

export function chirpRunFor(
  mass: number,           // > 0, reuses Black Hole experiment's mass scale
  baseFrequency: number,  // > 0, frequency at time = 0
  baseAmplitude: number   // > 0, amplitude at time = 0
): ChirpRun

export function chirpStateAt(
  time: number,           // >= 0, must be <= cutoffTime for the given run
  mass: number,
  baseFrequency: number,
  baseAmplitude: number
): ChirpState
```

```
mergerTime(mass)     = MERGER_TIME_CONSTANT / mass        // bigger mass → shorter time to merger
cutoffTime(mass)     = CUTOFF_FRACTION * mergerTime(mass)  // e.g. CUTOFF_FRACTION = 0.9, stops short of the divergence

s(time, mass)        = time / mergerTime(mass)             // 0 at start, → 1 at the (unreached) merger
growthFactor(s)      = 1 / sqrt(1 - s)                     // 1 at start, grows without bound as s → 1

frequency(time)      = baseFrequency * growthFactor(s)
amplitude(time)      = baseAmplitude * growthFactor(s) * (mass / REFERENCE_MASS)  // bigger mass → louder, at any given s

phase(time)          = 2π * (numerically accumulated integral of frequency(τ) from 0 to time,
                         one simulation step at a time — same style as the existing orbit/black-hole integrators)

strain(time)         = amplitude(time) * sin(phase(time))
armXLength(time)     = BASE_ARM_LENGTH * (1 + strain(time) / 2)   // identical to Experiment 1
armYLength(time)     = BASE_ARM_LENGTH * (1 - strain(time) / 2)   // identical to Experiment 1
```

`REFERENCE_MASS` is a constant (candidate: `1`, the low end of a "typical" black hole in this project's existing mass scale — open to the owner's judgment, see "Decisions Needing Human Review").

Structured independently of any UI, per `CLAUDE.md` §9. `CLAUDE.md` §11 (simulation time separate from playback speed) applies exactly as it does in Experiment 1.

---

## Learner Controls

- **Mass**, reusing the exact same slider, range (0.2–6), and label as the Black Hole experiment, for direct continuity — a bigger mass produces a louder, faster-arriving chirp.
- **Run**, which plays the chirp forward from `time = 0` to `cutoffTime` and then stops — no fixed cycle count this time, since the run's natural endpoint is the idealized "final moment," not a fixed number of oscillations.

`baseFrequency` and `baseAmplitude` are fixed constants, not learner-facing controls, to keep this experiment's one new idea (mass driving the chirp) the sole focus rather than compounding several sliders (see "Decisions Needing Human Review" — an open question on whether this simplicity is right).

The mass control is disabled until both predictions are entered, matching the rest of the project.

---

## Prediction Activity

Before the controls and results are shown, the learner is asked three questions, in order:

1. "As the two objects spiral closer together, do you think the wave's pitch (how fast it oscillates) speeds up, slows down, or stays the same?" (Speeds up / Slows down / Stays the same)
2. "Do you think the wave also gets stronger (louder) as it approaches the final moment, gets weaker, or stays the same strength?" (Stronger / Weaker / Stays the same)
3. "If you compare a small-mass pair to a large-mass pair, which one reaches its final moment sooner?" (The small-mass pair / The large-mass pair / They take the same time)

Choices are not scored. The control is disabled until all three predictions are entered.

---

## Experiment Behavior

### Display

- A live readout of the current frequency, amplitude, and strain, and the two arm lengths (matching Experiment 1's live readout).
- The same L-shaped arm diagram as Experiment 1, now visibly speeding up and growing more extreme as the run approaches its cutoff.
- A live-updating graph of both arm lengths against simulated time (matching Experiment 1's graph), which will visibly show the oscillation's period shrinking and its amplitude growing as the run proceeds — a distinctly different-looking graph from Experiment 1's steady, even sine wave, and the clearest single "aha" moment of this experiment.
- The run stops cleanly at `cutoffTime`; nothing marks a "merger" event on screen beyond the animation simply ending (consistent with treating it as unmodeled, per the Twin Paradox's turnaround precedent).

### Results

States the run's mass, the starting and final (at cutoff) frequency and amplitude, and how much shorter the run was for a larger mass compared to a smaller one (if the learner tries both) — then compares all three predictions to what actually happened.

### Introductory text

Not yet drafted — per `CLAUDE.md` §28.1, learner-facing wording is drafted only after this specification itself is approved, then shown to the owner for line-by-line review before being considered final.

---

## AI Tutor Behavior

Follows the predict → observe → explain pattern of Experiment 1:

- **Before results:** helps the learner form all three predictions; does not reveal the answer.
- **After "Run" completes:**
  1. Observation: "What did you notice about the wave's pitch and loudness as the run went on?"
  2. Prediction comparison: the learner's three predicted answers beside what actually happened (pitch rises, loudness rises, bigger mass reaches the final moment sooner).
  3. Conceptual question: "Why would two objects spiraling closer and closer together make the wave both faster and stronger, right up until they meet?" — intended to draw on the Orbit experiment's already-established "closer orbits are faster" idea, without restating its physics.
  4. Explanation: (1) names "chirp"; (2) as the pair spirals inward they orbit faster, and a faster orbit produces a faster-oscillating, stronger wave; (3) a bigger mass pair follows this pattern on a shorter timescale, which is why it reaches its final moment sooner; (4) the exact final moment (merger) and what follows it are not modeled here — an idealized cutoff, the same treatment already given to the Twin Paradox's turnaround; (5) a real chirp's rising shape is exactly how LIGO scientists work out how massive and how far away a real source was — GW150914's real signal rose in frequency from roughly 35 Hz to roughly 250 Hz over about two-tenths of a second before merging, the same kind of rising "whoop" this experiment models in miniature.

---

## Required Physics Tests

1. At `time = 0`, `frequency === baseFrequency` and `amplitude === baseAmplitude`, for any valid `mass`.
2. `frequency` and `amplitude` are both strictly increasing functions of `time` over `[0, cutoffTime]`, for any valid inputs.
3. `armXLength - BASE_ARM_LENGTH === -(armYLength - BASE_ARM_LENGTH)` at every `time` (the same opposite-and-equal invariant as Experiment 1), within floating-point tolerance.
4. A larger `mass` (with the same `baseFrequency`/`baseAmplitude`) produces a strictly shorter `cutoffTime` than a smaller `mass`.
5. A larger `mass` (with the same `baseFrequency`/`baseAmplitude`) produces a strictly larger `amplitude` than a smaller `mass`, at the same fraction of its own run (same `s`).
6. `cutoffTime < mergerTime` strictly, for any valid `mass` (confirms the run never reaches the formula's divergence).
7. `mass <= 0`, `baseFrequency <= 0`, `baseAmplitude <= 0`, or `time < 0` throws, matching the project's existing validation pattern.
8. `time` greater than the run's own `cutoffTime` throws (the physics model must not silently extrapolate past the point it's valid for).
9. The function is deterministic across repeated calls for the same inputs.
10. Scaling `baseFrequency` or `baseAmplitude` alone (holding `mass` fixed) scales `frequency(time)`/`amplitude(time)` proportionally at every `time`, without changing `mergerTime` or `cutoffTime` (confirms the toy formula's mass-dependence is isolated to timing and loudness, not baseline scale).

---

## Decisions Confirmed

All items were confirmed by the owner in conversation on 2026-09-29.

1. **This is the next experiment to build**, following directly from Experiment 1's own flagged simplification (the constant-frequency/amplitude wave).
2. **The merger itself is not modeled.** The run stops cleanly at an idealized cutoff, matching the Twin Paradox's treatment of its own unmodeled turnaround — no ringdown, no merger waveform.
3. **The mass control reuses the Black Hole experiment's existing mass slider and range**, rather than a new, unconnected "inspiral rate" control — giving a direct cross-experiment callback.
4. **The mass-to-chirp relationship uses a simple, explicitly-labeled toy formula** (not the real post-Newtonian inspiral equations), chosen only to be qualitatively correct in direction: bigger mass → shorter time-to-merger and a louder wave.
5. **Title confirmed as written:** "The Chirp: A Wave That Builds."
6. **The toy formula's exact shape and constants are confirmed as drafted** (`growthFactor = 1/sqrt(1-s)`, mass scaling amplitude linearly against `REFERENCE_MASS`), as a qualitatively-correct, explicitly-labeled stand-in for the real post-Newtonian equations.
7. **Only one new learner control (mass), with `baseFrequency`/`baseAmplitude` fixed constants.** Confirmed as the simplest option: keeps this experiment's one new idea (mass driving the chirp) as the sole focus, consistent with `CLAUDE.md` §16's scope-control principle, rather than compounding several sliders at once.
8. **The real-world figure for the tutor's final explanation point** — GW150914's signal rising from roughly 35 Hz to roughly 250 Hz over about two-tenths of a second — is included as stated, a widely-cited public figure from the 2016 LIGO discovery announcement, phrased with "roughly"/"about" hedging consistent with how this project already states other real figures (e.g. Experiment 7's "1.3 billion light-years").
9. **This does not close the chapter.** A further Gravitational Waves experiment (e.g., how LIGO actually reads mass and distance off a real chirp) remains an open, welcome direction to propose once this one is built.

---

## Success Criteria

1. The physics model reuses Experiment 1's strain/arm-length formula exactly, adding only a new, self-contained, explicitly-documented time-varying frequency/amplitude model (per "Physics Model" above).
2. The learner predicts all three questions before the control and results are shown.
3. The results and live display visibly show both frequency and amplitude increasing over the run, then stopping cleanly — no merger or ringdown is shown or implied.
4. A larger mass produces both a shorter run and a louder final signal than a smaller mass, and the learner can, after the tutor conversation, state why (faster orbits as the pair spirals inward) in their own words.
5. The introduction, results panel, and tutor state plainly that the merger itself is unmodeled (an idealized cutoff), and that the mass-to-chirp relationship is a simplified stand-in for the real physics, not the real equations.
6. Real-world grounding is limited to named, independently-verified facts about GW150914's chirp — never invented or unverified numbers presented as real (see "Decisions Needing Human Review" item 4).
7. `CLAUDE.md` §11 holds: playback speed does not change `mass`, `baseFrequency`, `baseAmplitude`, or any computed value.

---

## Implementation Notes

Implemented per §21/§23 Stage 5 and §6 (one-step-at-a-time): physics model and physics tests (`src/physics/gravitationalWaveChirpExperiment.ts`, `src/physics/gravitationalWaveChirpExperiment.test.ts`), basic UI, UI+physics wiring, learner prediction interaction, results panel, and AI tutor (`src/components/GravitationalWaveChirpExperiment.tsx`, `src/components/GravitationalWaveChirpTutor.tsx`), wired into the guided journey in `src/App.tsx`. `BASE_FREQUENCY` (1) and `BASE_AMPLITUDE` (0.03) were chosen as the fixed constants the specification leaves open, as a visual/scale judgment call rather than a physics one; at the high end of the mass slider (6) the strain reaches roughly 0.57, well past Experiment 1's 0.05–0.4 range, which the owner may want to revisit.

It has had its complete-flow test in a browser (predictions → run at a small mass → results → tutor; a second run at a large mass to confirm the cross-run comparison sentence; Previous/Next navigation and remount-on-switch behavior; no console errors) and its final review against this specification, `docs/PROJECT.md`, and `AGENTS.md` (§21 Step 10). Four gaps were found and fixed there:

1. The page heading duplicated the group heading already shown above it ("Gravitational Waves, Experiment 2 — ..." instead of "Experiment 2 — ...", inconsistent with Experiment 1's own heading).
2. The introduction's four required simplifying assumptions were stated as only three — the fourth ("The mass control reuses the Black Hole experiment's same made-up mass scale, not real solar masses") was missing.
3. The term "chirp" was used in the chapter title but never defined in the introduction before the tutor's explanation; added a defining clause to the "What happens" paragraph.
4. Success Criterion 5 requires the introduction, results panel, and tutor to each state that the mass-to-chirp relationship is a simplified stand-in for the real physics — only the introduction did; added a matching sentence to both the results panel and the tutor's final explanation.

After that review, the owner asked for several further refinements, all made and then approved: a "A daily-life picture" paragraph was added to the introduction (a coin spun flat on a table, its clatter speeding up and getting louder right until it stops); the Results panel gained a plain-language definition of "strain," a loudness multiplier ("about 3.2× louder than it started"), and a "Comparing your two runs" callout (shown once the learner has tried two different masses) noting that multiplier is the same regardless of mass; a "Change predictions" control was added, matching the one already added to the Orbit experiment, letting the learner revisit their three predictions after submitting without losing their chosen mass; and the live one-line readout below the Run button was changed to stay hidden until a run has actually started (matching the Black Hole experiment's precedent), since it had been showing idle rest-state numbers before the learner did anything.

The owner's line-by-line wording approval (§28.1) is complete (2026-09-30), approved as written with no changes requested. The graph's live animation (arm lengths vs. simulated time) could not be visually confirmed in the automated browser session used for testing here, since its backgrounded tab throttles `requestAnimationFrame`; the numeric readout and final-frame values were confirmed correct, and the graph code is a direct reuse of Experiment 1's already-shipped, working implementation (with a wider Y-axis range to cover the full mass slider) — worth a quick manual glance in a normal browser tab. Not yet committed to git.

- **Audit update (2026-11-06, the second experiment of the Gravitational Waves group in the audit of `docs/AUDIT-PLAN.md`, after Experiment 1 as the pilot; record `docs/audit/gravitational-waves/02-draft-wording.md`; uncommitted at the time of writing).** The owner approved the introduction wording ("wording approved", in conversation on 2026-11-06) and, after reviewing the finished page, approved the whole audit update ("review approved", 2026-11-06). The agent has not checked the page in a browser. The physics model is unchanged. Committed 2026-11-06 (`be019d0`, `1d039b9`, `8df57e1`).
  1. **Page in four Parts.** Part 1 "Predict, then watch" (amber): the three predictions, Run at the fixed pair of mass 0.3 (it plays over 8 seconds, as before 3.5), Picture 1 (the arms), Picture 2 (the graph) and Picture 3 (two bars: the time to the final moment for mass 0.3 and mass 3.0). Part 2 "Now try it yourself" (pink), shown after the Part 1 run: an explanation, the mass slider (0.2 to 6, starting at 0.5), "Run your mass", Drawing A (the arms), Drawing B (the graph) and Drawing C (bars for the Part 1 pair and your pair), which follow the slider (the arm lines are drawn when "Run your mass" is pressed), and "Comparing your runs". Part 3 "The results" (teal) and Part 4 "The tutor" (blue). **The mass slider is no longer used before the first run, and the graph's vertical axis is no longer fixed at 0.5 to 1.5**: it is chosen from the run (the largest distance from 1.000 that either arm reaches, rounded up to the next 0.01), so that the swings can be seen. The slider's earlier default of 1.0 gave only 1.4 swings, too few to see the pitch change. A "Start over" button replaces "Change predictions"; it clears the predictions, both runs, Part 2's mass and the tutor.
  2. **Predictions.** All three guesses are choices, so each is only a marker. White YOUR GUESS boxes: guess 1 as two white brackets along the bottom of Picture 2 (the first as long as the real first swing, 0.93 time units; the second at the end of the run, half, twice or the same length) and guess 2 as two white arrows on the rest line (the first as tall as the real first peak; the second half, twice or the same height), both drawn when the run has finished; guess 3 as a white diamond on the end of the bar of the pair named on Picture 3, drawn with the bars. The same marks are drawn in Part 2: guesses 1 and 2 on Drawing B, but only where the feature exists (a full first swing, two peaks), so not at masses of about 2 and above, where the caption says so; guess 3 on Drawing C, where "small-mass" and "large-mass" mean the lighter and heavier of the two pairs shown (both bars if the masses are equal or the guess is "the same time"). The real values never read the guesses.
  3. **Early reveal removed (§12).** The introduction's coin picture and "What happens" no longer say that the pitch and loudness build; the Results "In fact" lines are gone; the tutor's observe and compare steps no longer give an answer, and the compare step names the white marks. The tutor's explanation starts with "Your guesses, marked".
  4. **Introduction.** Four new paragraphs before the daily-life picture: what a gravitational wave is in short; two heavy objects spiralling together (black hole, mass, orbit, spiral and inspiral defined, with the waves carrying energy away so that the pair draws closer); a real example (GW150914, 14 September 2015, about 1.3 billion light-years away, a signal two-tenths of a second long); and what a chirp is (the name comes from the sound LIGO can make from its signals; the page does not say how the pitch changes). They do not say that a closer pair orbits faster or that the pitch and loudness rise. The coin picture is replaced by a guitar-string picture of pitch and loudness. "Some new words", a collapsed "Words and formulas" box (the fuller "chirp" and "swing" entries and the frequency, time-to-final-moment and arm-length formulas appear only after the Part 1 run) and a "Want to know more?" list (last in the introduction) were added. Cross-references now name their chapters.
  5. **Pictures and captions.** Every picture and drawing has a full caption (how to read, what you see and when, a worked moment, what to look for as Look at / What it means / Why it matters, and "Where the real picture comes from" with Measured / Calculated here / Imagined). The worked moments and look-for items appear only once the run has finished. Picture 3's bars are green and orange so that they are not mistaken for the arm colours; Drawing C's bars are green and pink.
  6. **Part 3.** "Your guesses, beside the results" (the guess, the question and where its number is, with no verdict); "How to read these results"; a check-up against GW150914 (the pitch rise 7.1 times against 3.16: less; the length of the signal: not comparable, since a time unit here is not a second; the peak strain 1.0 × 10⁻²¹ against about 0.028: more than 10¹⁹ times larger); Table 1 (frequency and amplitude, start and final moment), Table 2 (each arm's shortest, longest and final length) and Table 3 (the two pairs: time to the final moment, swings, amplitude), each with "What this table tells us" and tags "guess 1" to "guess 3" on the rows or column they relate to; "Where these numbers come from"; "A real chirp" and the paper. No table follows the slider (optional, §14).
  7. **Two changes to approved text, decided by the owner (question 7 of the draft).** The sentence in "Comparing your runs", "mass changes only how long the chirp takes, not the shape of its rise", is replaced, because this specification's own Learning Objective 3 and the module make a bigger mass louder (amplitude is proportional to mass): the new text says the rise is the same in both runs and that mass changes both the time and the loudness overall, with the amplitudes. The tutor's point 3 gains "It is also louder overall". The old Results sentence "off by about |strain| × 50 %" is replaced by "each arm moves by half the strain" with the number from the module.
  8. **Sources (checked 4 and 6 November 2026).** In the introduction: LIGO Lab "Sources and Types of Gravitational Waves", LIGO Lab "What are Gravitational Waves?", NASA Space Place "What Is a Gravitational Wave?", NASA Space Place "What Is a Black Hole?", ESA "Black holes"; under "A real chirp": arXiv 1602.03837. **Source gaps (§29 rule 3(c) by analogy):** no plain official page was searched for "orbit" and "spiral", so the page defines them in everyday words; no page read says in plain words that a heavier pair reaches its final moment sooner, so the page does not claim one; the LIGO "chirp" page `/page/gw-chirp` returned HTTP 500 on 2026-11-04 and was not tried again.
  9. **Tutor.** Observe, compare (no verdict, names YOUR GUESS 1, 2 and 3, Picture 2, Picture 3, Tables 1 to 3, and Drawing B and C), the conceptual question unchanged, and an explanation that begins "0. Your guesses, marked" with the real numbers and "matched" or "did not match" from the module, then points 1 to 5 with the Orbits experiment's and the twin paradox experiment's chapters named and GW150914's 35 to 250 hertz beside this page's 3.16.
  10. **Physics module.** New tested functions (28 new test cases; 38 in the file): `chirpRunSummary`, `graphHalfRange`, `firstAndLastSwing`, `chirpArmTrace`, `chirpCheckUp`, `armMoveForStrain`, `pitchGuessRatio`, `loudnessGuessRatio`, `timingGuessTargets`, `timingGuessTargetsBetween`, `pitchOutcome`, `loudnessOutcome`, `timingOutcome`, the three `...GuessMatches` functions and the constants `BASE_FREQUENCY`, `BASE_AMPLITUDE`, `PART1_MASS`, `REFERENCE_PAIRS`, `REAL_CHIRP`. The real answers are computed from the model; `ACTUAL_PITCH`, `ACTUAL_LOUDNESS` and `ACTUAL_TIMING` no longer exist in the component. The shared drawing helpers `ArmsPicture`, `PartHeader`, `useRunner` and the colours are now exported from `GravitationalWaveExperiment.tsx` and reused here.
  11. **Not done, and open.** No browser check by the agent (the owner's review is recorded above, without detail of what was checked); no check at narrow widths, in other browsers, with a wrong guess, at the extreme masses or with a real learner; whether the guess boxes overlap the lines at each mass is unchecked. No check-up row can be compared like for like (the toy formula is a stand-in). The chapter title "A Wave That Builds" hints at the answers to Predictions 1 and 2 and is unchanged (the owner's decision). The tutor's point 2 ("the pair orbits faster as it gets closer") still has no worked example or daily-life comparison (§15). Open source gaps: "orbit" and "spiral".

## Added detail: the end of a long story, how a chirp is read, and the real inspiral (2026-11-29)

Built to `docs/audit/gravitational-waves/02-enrichment-draft-wording.md` at the owner's request (the same added-detail pass as Gravitational Waves 1, to the standard of 2026-11-28: "use exp 7 of Gravity as the standard for all audits and changes going forward"). The owner answered "all defaults" to the six decisions of `02-enrichment-gap-report.md` (their own neutral drawing only, introduction, tutor and links only with no field guide, the paper's own numbers, every source read first), approved the draft wording, and then approved the finished page after the agent's browser check ("approved"). Code committed as `e2f541d` (physics module and tests) and `1a0a474` (interface); documents in the commit after them. The three predictions, the arms and graphs, the guess marks, Parts 1 to 3, tutor points 1 to 5, the check-up and every existing physics number are unchanged.

**What was added**
* **Introduction (after "What a chirp is"):** "What this page builds on" (the Experiment 1 page and the Gravity page on orbits, with NASA Space Place's plain definition of an orbit); "A real signal is only the very end of a long story" (LIGO catches "from a fraction of a second to tens of seconds"; the first black-hole signal lasted two-tenths of a second); a new labelled drawing, "Two objects on a shrinking spiral" (`GravitationalWaveChirpPictures.tsx`: two dots, two grey spiral paths, a centre and an arrow to a far detector; nothing white; no wave, no arm and nothing about pitch or strength), with a "How to read this drawing" caption, one look-for item in three parts and a "Where the real picture comes from" line (imagined for explanation). The draft's second look-for item (a mechanism about the wave being spread out, with no source read) was dropped (decision B). A sixth introduction link: NASA Space Place, "What Is an Orbit?".
* **Tutor, after point 5:** point 6, how scientists read a chirp (the pitch and how fast it rises give the chirp mass; about 30 Suns, a total of about 70 Suns in the detector frame; the page's heavy pair finished in 0.300 against 3.000, so its pitch rose 10 times faster, the direction matching the real one while the page's rule is a stand-in); point 7, what the real inspiral looked like (0.2 s, about 8 cycles, 35 to 150 Hz where the strength was largest; 75 orbits a second, half the wave's 150; equal point masses about 350 km apart; "about the distance from London to Paris" flagged as this page's own comparison); point 8, hear it (LIGO Lab's sound video, linked and not embedded).
* **Links after the tutor:** six, each read on 2026-11-29: NASA Space Place "What Is an Orbit?"; LIGO Lab's video "The Sound of Two Black Holes Colliding"; LIGO Lab's news release of 11 February 2016; the LIGO Scientific Collaboration's science summary of GW150914; the collaboration's "Gravitational-Wave Science"; the Gravitational Wave Open Science Center's learning path (data under CC BY 4.0). The paper link's text gained a sentence: the body gives the inspiral as 35 to 150 hertz in about 8 cycles over 0.2 seconds.
* **Physics module:** `realInspiralFacts()` (the paper's numbers, with the orbital frequency computed as half the end frequency) and `heavyOverLightRiseSpeed()` (3.000, 0.300, 10, both rises 3.16); 7 new tests (45 in the file). 9 render tests in `GravitationalWaveChirpExperiment.test.tsx` (one checks that the introduction never says pitch or loudness rise or which mass is quicker, CLAUDE.md §12). The full suite, the type check and the build pass (4,867 tests).

**Corrections and findings**
* **The page's existing real-chirp wording mixes two things in the paper.** The abstract says the signal "sweeps upwards in frequency from 35 to 250 Hz"; the body says "Over 0.2 s, the signal increases in frequency and amplitude in about 8 cycles from 35 to 150 Hz, where the amplitude reaches a maximum", and LSC's summary caption says the same. So 35 to 150 Hz is the 0.2 s of the inspiral and 250 Hz is reached in the whole signal. Part 3's "A real chirp", Table 3's check-up (`REAL_CHIRP`, a real rise of about 7.1 times) and tutor point 5 join the abstract's 250 Hz to the 0.2 s. **Not changed (decision A, option a: the approved wording and `REAL_CHIRP` stay).** Tutor point 7 gives the body's figures and says the abstract's 250 hertz is for the whole signal, so the page now shows both. **Open for the owner:** correct Part 3, Table 3 and point 5 to 35 to 150 Hz in 0.2 s (the real rise becomes about 4.3 and `REAL_CHIRP` and its tests change), or to 35 to 250 Hz with no duration.
* **The mass frame:** the paper's total of about 70 Suns is in the detector frame; the abstract's 36 + 29 = 65 is in the source frame. The page says 65 for the pair in point 7 and labels 70 as the detector frame.
* **The inspiral's length differs by page:** LIGO Lab says "over millions of years", its press release "over billions of years", and the same LIGO page says the objects had likely orbited "for billions of years". The page says only that two black holes can circle for a very long time.
* **The fetch tool could not read the paper's PDF;** its body was read through a locally decoded copy. The chirp-mass formula's symbols were partly lost in decoding, so the page states the direction of the relationship and gives no formula with numbers.

**Source status (read 2026-11-29)**

| Claim | Source | Status |
|---|---|---|
| 0.2 s, about 8 cycles, 35 to 150 Hz; chirp mass about 30 Suns, total about 70 Suns (detector frame); 75 Hz orbital is half the wave's; about 350 km apart | Abbott et al., PRL 116, 061102 (2016), arXiv:1602.03837 | Abstract read verbatim; body read through a decoded PDF |
| 35 to 250 Hz; 36 and 29 Suns; 62 Suns; 3.0 Suns radiated; peak strain 1.0 × 10⁻²¹; 410 Mpc | the same abstract | Read verbatim |
| 35 to about 150 Hz over two tenths of a second (Figure 1 caption) | LSC science summary of GW150914 | Read; no date shown |
| "from a fraction of a second to tens of seconds"; chirp; "two-tenths of a second" | LIGO Lab, "Sources and Types of Gravitational Waves" | Read through a helper; no date |
| The chirp as sound; the first two runs real, the next two raised | LIGO Lab video "The Sound of Two Black Holes Colliding" (11 Feb 2016) | Read through a helper; audio credited "Caltech/MIT/LIGO Lab", no licence stated, so linked and not embedded |
| About 29 and 36 Suns; about 3 Suns converted | LIGO Lab news release (11 Feb 2016) | Read through a helper |
| "A regular, repeating path that one object in space takes around another" | NASA Space Place, "What Is an Orbit?" (updated 29 Sep 2023) | Read directly |
| Data released under CC BY 4.0 | GWOSC pages | Read through a helper |
| "About the distance from London to Paris" | | **No source read** (flagged on the page as this page's own) |
| Why the pitch rises faster for a heavier pair, in the real physics | | **Direction only**, from the paper's chirp-mass formula; no mechanism and no formula with numbers shown |

**Open**
* **Plain official page for "spiral" (and the inspiral's length):** none found; the introduction defines it in its own words (§29 rule 3(c)). "Orbit" now has NASA Space Place's page.
* **The 35 to 250 Hz wording** (above): the owner's decision.
* **Pages that could not be fetched, so not linked:** LIGO Lab's "gw-sounds" and "ligo-gw-chirp" (HTTP 500 twice), ESA's gravitational-waves page (404), NASA's gravitational-waves focus-area page (404), the PRL page (403).
* **The Gravity 7 standard is the owner's spoken instruction;** it is not written in `CLAUDE.md` or `docs/AUDIT-PLAN.md`, which were not edited. Decision 2 of the gap report (no field guide for this experiment) means this page has no field guide after the tutor; Gravitational Waves 1's guide covers the field.
* **Not checked:** the spiral caption's full text and the introduction's pre-run view by eye; the other guess answers; "Start over"; narrow widths, dark mode, other browsers, keyboard use, a real learner; the new links against their live pages (the page summaries came through helpers, so a quotation should be rechecked).
* **Checked in Chrome on 2026-11-29 (about 1,295 px):** the spiral drawing (labels, no white), a run with the guesses "Speeds up", "Gets weaker" and "They take the same time", the three tutor questions, points 6 to 8 and the six links (all open in a new tab).

## Audit Update: field guide (2026-12-13)

Built as the **first Gravitational Waves experiment of Step 10 of the clean-up plan** (field guides for the chapters that lack one; one experiment at a time; the Gravity chapter, 1 and 3 to 9, is done), at the owner's "all defaults"; the owner then asked to update the documents and commit ("update and commit", 2026-12-13). Draft and source table: `docs/audit/gravitational-waves/02-fieldguide-draft-wording.md`. Committed `35d2654` (code). The wording was built on the owner's defaults and is **not yet approved line by line** (§28.1). The introduction, Parts 1 to 3, the Words and formulas box, the tutor's points 0 to 8 (including the chirp mass, the real inspiral and "Hear it"), the two link lists and every earlier number do not change. **The page's own simulation still uses its labelled toy formula** (`chirpRunFor`); the guide's first-order rule is used only by the guide, as a labelled calculation.

**What changed.** A "chirp field guide" (`GravitationalWaveChirpFieldGuide.tsx`) appears after the tutor's explanation, below "Want to know more?" (it is rendered inside the tutor, which owns the explained state). It is not shown earlier, so it gives nothing away before the guesses (§12). Eight sections:
1. Myth, fact or still a mystery? (every merger chirps as long; a heavier pair chirps longer; a chirp is something you hear; a neutron-star chirp is a quiet black-hole chirp; only ground detectors; heard once).
2. The rule behind "heavier means a shorter chirp": time left = (5/256) (π f)^(−8/3) (G × chirp mass ÷ c³)^(−5/3), **called a calculation made on this page** (no plain official page states it), with **our own log-log graph** of pitch against the time left before the merger for GW150914 (teal, chirp mass about 30) and GW170817 (yellow, about 1.19), two parallel lines, with orange published marks; a "How to read this graph" caption, a worked moment (about 101 hertz 10 milliseconds before the merger for the black holes, about 24 hertz 100 seconds before it for the neutron stars), three look-at / what-it-means / why-it-matters items and a "Where the real picture comes from" line.
3. A check on GW150914: chirp mass about 28 (source frame) and 31 (detector frame, redshift 0.09); the rule gives 0.17 seconds from 35 hertz (LIGO: 0.2) and 8.7 cycles from 35 to 150 hertz (paper: about 8).
4. A check on GW170817: masses 1.17 and 1.60 Suns, chirp mass about 1.19 (calculated), 12 orbits a second so about 24 hertz (calculated), the rule gives 101 seconds (LIGO: about 100); about 217 times longer than GW150914 at the same pitch; the gamma-ray burst 1.7 seconds later in one sentence.
5. Chirps from space: LISA (ESA factsheet, 28 April 2022: three spacecraft about 2.5 million km apart, planned launch ~2035, selected 20 June 2017, adopted 25 January 2024; NASA: "milliHertz"; 196 Earth diameters, calculated). No numeric band and no signal length in months or years.
6. A timeline. 7. How sure are we? 8. Where the sources differ (150 hertz against 250 hertz; chirps "typically" a fraction of a second to tens of seconds against over 100 seconds; the neutron stars' two mass ranges; LISA's launch year), and what the guide does not tell you.
Then "Going further" (four links: LIGO's GW170817 summary, ESA's LISA factsheet, NASA's LISA page and site; the others are already on the page) and a source note.

**Physics module (CLAUDE.md §9, §10).** `chirpMassSuns`, `timeLeftSeconds`, `pitchAtTimeLeft`, `cyclesBetween`, `gw150914Check`, `gw170817Check`, `chirpCurve`, `CHIRP_GRAPH_AXES`, `chirpLogFraction`, `lisaArmInEarthDiameters` and `CHIRP_GUIDE_FACTS` in `src/physics/gravitationalWaveChirpExperiment.ts` (9 new tests); 7 new render tests in `GravitationalWaveChirpExperiment.test.tsx`. Full suite 6,745 tests, `tsc` and `npm run build` pass.

**Corrections made on the way:** the neutron-star factor is 217 (from the calculated chirp mass), not the 215 or 220 first written; the worked moment's black-hole pitch is about 101 hertz at 10 milliseconds before the merger, not at 0.1 seconds; the graph's labels were moved after a layout check found a clipped label and overlaps. Every quoted fragment was re-checked against the live page (all matched).

**Gaps recorded (§29 rule 3(c)), searched 2026-12-13:** a plain official page stating the first-order rule (calculated and checked instead); GW170817's chirp mass and starting pitch (not on LIGO's summary; calculated); LIGO's numeric frequency band; LISA's band in numbers and signal lengths in months or years; a source that heavier pairs end at a lower pitch (not claimed).

**Not checked:** narrow widths, dark mode, other browsers. Checked in Chrome on the dev server (about 1,295 px): the whole flow to the guide, the eight sections, four links, no bad numbers; the graph's text was checked in the page for clipping and overlap (labels moved), and the caption was viewed on screen; the graph itself was not viewed by eye.

## Audit Update: opening hook (2026-12-20)

Approved by the owner on 2026-12-20 ("approved. update specs and commit"); code in `50e525d` (`src/components/GravitationalWaveHooks.tsx`). This chapter had no opening paragraph of facts, so one was added in the boxed style of Cosmology 1, Relativity 1 to 11, Gravity 1 to 9 and Gravitational Waves 7: title "Two-tenths of a second", two short paragraphs of real figures, and a source line ("Where these facts come from: LIGO's "Gravitational wave sources" page. As of December 2026."). It gives no answer to the chapter's prediction (CLAUDE.md §12); note: the 35 to 250 Hz figures and "increases in pitch" are left out, because they answer the prediction; the Hz figures were not verifiable from an official page. The figures were checked against the live pages on 2026-12-20 through a summarising fetch tool, so quotations are extracts, not guaranteed verbatim. Title, paragraphs and source line are new wording, approved with the rest. Not checked: narrow widths, dark mode, other browsers.
