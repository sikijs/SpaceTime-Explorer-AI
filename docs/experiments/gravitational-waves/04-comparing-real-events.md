# Gravitational Waves — Experiment 4: Comparing Two Real Events

**Status: approved (2026-10-03), approved as written with one change — a free mass slider is added alongside the two presets (see "Decisions Needing Human Review" item 2, now resolved). Physics model, physics tests, UI, prediction interaction, results panel, and AI tutor are built and wired into the guided journey; see "Implementation Notes." Its complete-flow test and final review against this specification/PROJECT.md/AGENTS.md (CLAUDE.md §21 Step 10) are done (2026-10-04; one gap found and fixed there — see "Implementation Notes"). The owner's line-by-line wording approval (§28.1) has not yet been done.**

This specification was drafted per `CLAUDE.md` §23 Stage 3, following a proposal Claude Code made in conversation on 2026-10-03, in response to the milestone set after Gravitational Waves Experiment 3's wording approval. The owner chose this direction, together with a planned Experiment 5 ("Stretched by Motion: Redshift of a Receding Source") to follow it, from a list of several alternatives Claude proposed. The owner asked that this experiment (Experiment 4) be specified and approved first, with Experiment 5 to follow afterward, per the project's one-at-a-time workflow (`CLAUDE.md` §6).

---

## Overview

Experiments 2 and 3 built a complete toy model of an inspiraling pair: a chirp that rises in pitch and loudness, and the orbital energy loss that causes it. Both were driven by one abstract "mass" slider, with no connection yet to any specific, named, real event.

This experiment makes no changes to that physics. It applies the exact same, already-tested model to two real, named gravitational-wave detections — GW150914 (the first detection, 2015, two black holes) and GW170817 (2017, two neutron stars) — so the learner sees how mass alone changes the signal's pitch, loudness, and duration, using an idea they already understand rather than new mechanics. It also makes concrete a term Experiment 1's introduction already names but never develops: "multi-messenger astronomy."

This is not invented behavior: GW150914 and GW170817 are both real, published LIGO/Virgo detections, and the qualitative differences this experiment asks the learner to compare — a short, high-mass, black-hole chirp versus a longer, lower-mass, neutron-star chirp, with only the second one accompanied by light — are exactly as reported.

---

## Learning Objective

After this experiment, the learner should understand:

1. The same chirp-and-energy-loss model from Experiments 2 and 3 applies to any inspiraling pair — only the mass differs between a real black-hole merger and a real neutron-star merger.
2. A much larger mass (black holes, GW150914) produces a louder, faster-rising, shorter-duration chirp than a much smaller mass (neutron stars, GW170817) — reusing the mass relationships Experiments 2 and 3 already established, now anchored to two named, real events instead of an abstract slider.
3. GW170817, unlike GW150914, was also observed in light (a gamma-ray burst and a glowing afterglow seen by telescopes in the following days and weeks) — because neutron stars have surfaces and material that can radiate light when they collide, while merging black holes do not. This is why only one of the two events had a visible counterpart.
4. Seeing the same event in more than one way — gravitational waves and light — is called "multi-messenger astronomy," and it let scientists confirm GW170817's location, distance, and nature far more precisely than the gravitational-wave signal alone could.

---

## Physical Situation

The same L-shaped detector arms, live readout, and two graphs (arm length vs. time, orbital energy vs. time) as Experiments 2 and 3. No new animation or diagram is introduced. The only change is which mass drives the run: instead of a single free-ranging slider, the learner chooses between two named presets, each standing in for a real event.

### Simplifying assumptions (must be stated to the learner, in plain language)

- Everything Experiments 1–3 already state still applies here unchanged: the effect is hugely exaggerated, only one wave pattern is shown, no real detection hardware is modeled, the merger itself is not modeled, and the mass-to-chirp and mass-to-energy relationships are toy formulas, not the real post-Newtonian equations.
- **The two presets are a simplified stand-in for GW150914 and GW170817, not a faithful reconstruction of either signal.** The toy model is not capable of reproducing a real waveform; only the qualitative direction (bigger total mass → louder, faster, shorter chirp) is preserved.
- **The mapping from each event's real mass (in solar masses) onto this project's existing dimensionless toy mass scale (0.2–6, from the Black Hole experiment) is a presentation choice**, not a physical calculation — see "Decisions Needing Human Review."
- The light counterpart seen for GW170817 is stated as a real, independently-reported fact, not something this experiment's physics model computes.

### Not introduced

Any new physics formula (this experiment adds none), a real waveform reconstruction of either event, how scientists actually infer mass and distance from a real signal's exact shape (already excluded in Experiment 2), and any other real event (GW190521, GW170608, etc. — a candidate for a possible later experiment, not this one).

---

## Physics Model

No new physics. Reuses Experiment 2's `chirpRunFor`/`chirpStateAt` and Experiment 3's `orbitalEnergyStateAt` exactly, imported rather than modified or recomputed.

The only new code is a small, explicitly-labeled preset mapping from each named event to a toy `mass` value on the existing scale:

```typescript
// src/physics/gravitationalWaveRealEventsExperiment.ts

// No new physical formula. Maps two real, named events onto Experiment 2/3's existing
// dimensionless mass scale (0.2–6), as a presentation choice, not a physical calculation.
// Reuses gravitationalWaveChirpExperiment.ts's chirpRunFor/chirpStateAt and
// gravitationalWaveEnergyExperiment.ts's orbitalEnergyStateAt unchanged.

export interface RealEventPreset {
  id: 'gw150914' | 'gw170817'
  label: string             // e.g. "GW150914 (two black holes)"
  realDescription: string   // short, plain-language real-world description
  toyMass: number           // the mapped value on the existing 0.2–6 toy mass scale
  hadLightCounterpart: boolean
}

export const REAL_EVENT_PRESETS: RealEventPreset[]
```

Both presets' `toyMass` values are within the existing `[0.2, 6]` range already validated by `chirpRunFor`/`orbitalEnergyStateAt`; no change to either function's validation or formulas is required.

Structured independently of any UI, per `CLAUDE.md` §9. `CLAUDE.md` §11 applies exactly as in Experiments 1–3.

---

## Learner Controls

- **Event preset**, a choice between two labeled quick-select options: "GW150914 (two black holes)" and "GW170817 (two neutron stars)." Choosing a preset sets the mass slider (below) to that preset's mapped `toyMass`.
- **Mass**, the same free-ranging slider, range (0.2–6), and label as Experiments 2 and 3, reusing it directly rather than introducing a new control. The learner may drag it freely, including to values between or beyond the two presets' mapped values, exactly as in Experiments 2 and 3. Dragging the slider away from a preset's exact value is treated as a "custom" mass, not tied to either named event.
- **Run**, identical in behavior to Experiments 2 and 3: plays forward from `time = 0` to the current mass's `cutoffTime`, driving the live readout, arm diagram, and both graphs.

The preset control is disabled until the prediction is entered, matching the rest of the project.

---

## Prediction Activity

Before the control and results are shown, the learner is asked one question:

1. "GW150914 came from two black holes, each tens of times heavier than our Sun. GW170817 came from two neutron stars, each only a little heavier than our Sun. Which one do you think produced the louder, faster-rising chirp?" (The black holes / The neutron stars / They would be the same)

This is chosen to make the learner apply what Experiments 2 and 3 already taught about mass, to a new, concrete, real-world comparison, rather than scoring new content.

Choices are not scored. The control is disabled until the prediction is entered.

---

## Experiment Behavior

### Display

- The same live readout, L-shaped arm diagram, arm-length graph, and energy graph as Experiments 2 and 3, unchanged, driven by whichever mass (preset or custom slider value) is current.
- A short, fixed real-world description shown beside each preset choice (e.g., "Detected September 14, 2015 — the first gravitational wave ever observed" / "Detected August 17, 2017 — also seen in light by telescopes around the world").
- When the slider is moved away from a preset's exact value, the display indicates the mass is now a custom value, not tied to either named event.

### Results

States which mass was run (naming the preset if the slider is at an exact preset value, or stating "custom mass" otherwise), the resulting chirp duration and final loudness/energy-radiated figures (reusing Experiments 2 and 3's own result values), then compares the learner's prediction to what actually happened. If the learner has run both presets, an additional side-by-side comparison line states the ratio (e.g., "GW150914's chirp was both louder and faster than GW170817's"). The light-counterpart fact (GW170817 yes, GW150914 no) is stated only when a preset's exact value was run, since it is a fact about the two real events, not about an arbitrary custom mass.

### Introductory text

Drafted and built (`src/components/GravitationalWaveRealEventsExperiment.tsx`), covering the question, a plain-language definition of black holes/neutron stars, what happens, the learner's job, what to look for, the "multi-messenger astronomy" term, and the assumptions — not yet given the owner's line-by-line review per `CLAUDE.md` §28.1.

---

## AI Tutor Behavior

Follows the predict → observe → explain pattern of the prior experiments:

- **Before results:** helps the learner form their prediction; does not reveal the answer.
- **After "Run" completes (for whichever preset was run first):**
  1. Observation: "What did you notice about this chirp compared to the ones you've run before?"
  2. Prediction comparison: the learner's predicted answer beside what actually happened.
  3. Conceptual question: "Why would two black holes, so much heavier than two neutron stars, produce a louder and faster chirp?" — intended to have the learner restate Experiments 2 and 3's own mass relationship in their own words, applied to this new comparison.
  4. Explanation: (1) this reuses the exact same chirp and energy-loss model as Experiments 2 and 3 — only the mass differs; (2) GW150914's much larger total mass is why its chirp is louder and reaches its final moment faster; (3) names "multi-messenger astronomy": GW170817, from two neutron stars, was also seen in light (a gamma-ray burst and a glowing afterglow), because neutron stars have surfaces and material that can radiate light when they collide, while black holes do not; (4) this is why GW170817 could be pinned down to a specific galaxy and distance with far more precision than GW150914 could, directly from the added light observations; (5) this toy model is a simplified stand-in, not a faithful reconstruction of either real signal.

---

## Required Physics Tests

Because this experiment reuses Experiments 2 and 3's physics unchanged, no new physics tests of `chirpStateAt`/`orbitalEnergyStateAt` are required. The following test the new preset mapping only:

1. Both entries in `REAL_EVENT_PRESETS` have a `toyMass` strictly within `[0.2, 6]` (the existing validated range).
2. GW150914's preset has a strictly larger `toyMass` than GW170817's preset (confirms the mapping preserves the real, much larger black-hole mass as the larger toy value).
3. `REAL_EVENT_PRESETS` contains exactly the two specified `id` values, each with a non-empty `label` and `realDescription`.
4. Passing each preset's `toyMass` into `chirpRunFor`/`orbitalEnergyStateAt` does not throw, and produces a `cutoffTime` that is strictly shorter for GW150914 than for GW170817 (confirms the "larger mass reaches its final moment sooner" relationship, already proven generally in Experiment 2's own tests, holds for these two specific values).
5. `hadLightCounterpart` is `true` for GW170817's preset and `false` for GW150914's preset.

---

## Decisions Confirmed

All items were confirmed by the owner in conversation on 2026-10-03, approving the specification as written except where noted.

1. **This is the next experiment to build**, chosen by the owner from several alternatives Claude proposed (triangulation, noise/detection, ringdown, comparing real events, redshift from a receding source).
2. **Experiment 5 will be "Stretched by Motion: Redshift of a Receding Source,"** to follow this experiment once it is complete, per the project's one-at-a-time workflow (`CLAUDE.md` §6). That experiment is not specified here and requires its own proposal and approval.
3. **No new physics formula is introduced.** This experiment reuses Experiments 2 and 3's chirp and energy-loss models exactly, adding only a preset mapping and real-world narrative.
4. **Scope is limited to GW150914 and GW170817**, the two most widely known, well-documented real events (the first detection, and the first with a confirmed light counterpart). Other real events remain a candidate for a possible later experiment, not this one.
5. **A free mass slider is included alongside the two presets** (resolving former "Decisions Needing Human Review" item 2), rather than presets only as originally drafted — see "Learner Controls."
6. **`toyMass` values accepted as drafted:** GW170817 → `0.3`, GW150914 → `5.5` (former item 1).
7. **Real-world figures accepted as drafted** (former item 3): GW150914 (September 14, 2015; two black holes of roughly 36 and 29 solar masses, merging into a ~62-solar-mass black hole, about 1.3 billion light-years away); GW170817 (August 17, 2017; two neutron stars of roughly 1.4 solar masses each, about 130 million light-years away, with a gamma-ray burst detected 1.7 seconds after the gravitational-wave signal).
8. **Title accepted as drafted:** "Comparing Two Real Events" (former item 4).

---

## Decisions Needing Human Review

None open. All items from the original draft were resolved at approval (2026-10-03); see "Decisions Confirmed" items 5–8.

---

## Success Criteria

1. No new physics formula is introduced; Experiments 2 and 3's `chirpStateAt`/`orbitalEnergyStateAt` are reused exactly, imported and not recomputed.
2. The learner predicts the single question before the control and results are shown.
3. The two presets visibly produce different chirp durations and loudness/energy figures, consistent with Experiment 2 and 3's own mass relationships applied to the two mapped `toyMass` values.
4. The learner can, after the tutor conversation, state in their own words why GW150914's chirp is louder and faster (larger mass) and why only GW170817 had a light counterpart (neutron stars have radiating material; black holes do not).
5. The term "multi-messenger astronomy" is defined in plain language at the point it is introduced, consistent with `CLAUDE.md` §15.
6. Real-world grounding is limited to named, independently-verified facts about GW150914 and GW170817 — never invented or unverified numbers presented as real.
7. The introduction, results panel, and tutor each state plainly that the two presets are a simplified stand-in, not a faithful reconstruction of either real signal.
8. `CLAUDE.md` §11 holds: playback speed does not change `toyMass` or any computed value.

---

## Implementation Notes

Implemented so far, per `CLAUDE.md` §21/§23 Stage 5 and §6 (one-step-at-a-time): the physics model and its tests (`src/physics/gravitationalWaveRealEventsExperiment.ts`, `src/physics/gravitationalWaveRealEventsExperiment.test.ts`); no new physics formula, `REAL_EVENT_PRESETS` maps the two named events onto the existing mass scale as drafted. Basic UI is also built (`src/components/GravitationalWaveRealEventsExperiment.tsx`): preset buttons, the free mass slider, Run, a live readout, and the arm diagram, reusing Experiments 2 and 3's already-tested physics directly, and wired into the guided journey (`src/App.tsx`, as "Experiment 4 — Comparing Two Real Events" under the "Gravitational Waves" group). This step deliberately has no prediction gating, results panel, or tutor yet.

All 5 required physics tests pass; the full suite (283/283) and `tsc --noEmit` are clean. Verified in a browser: both preset buttons correctly set the mass slider (GW150914 → 5.5, GW170817 → 0.3) and show their real-world description; the free slider still moves independently; "Run" animates the arm diagram and live readout (frequency/amplitude rising, remaining orbital energy falling, e.g. 0.191 → 0.030 over a GW170817 run) and re-enables cleanly on completion; no console errors. Chapter navigation (expanding "Gravitational Waves," selecting "4. Comparing Two Real Events") works correctly.

The learner prediction interaction is also built: the single required question (per "Prediction Activity") gates the preset buttons, mass slider, and Run button until answered, matching the project's established pattern (e.g. Experiment 3) — the prediction locks in on first "Run" and a "Change prediction" control reopens it without resetting the chosen mass. Verified in a browser: controls are disabled before a prediction is made, selecting "The black holes" enables them, running locks the prediction in and shows the "Change prediction" control, and clicking it correctly reopens the question. No console errors.

The Results panel is also built, per the specification's "Results" section: states which mass was run (naming the preset, or "a custom mass" when the slider is off either preset value), the run's final frequency/amplitude and energy radiated (reusing Experiments 2 and 3's own result values), compares the learner's prediction to the actual answer (GW150914/black holes always wins, per the preset mapping), states the light-counterpart fact only when a preset's exact value was run, and — once both presets have been run — an added "Comparing your two runs" callout stating the actual measured ratio between them. Matches Experiment 3's own precedent of clearing stale results when the mass changes after a completed run. Verified in a browser: ran GW150914 (mass 5.5) — results showed cutoff time 0.164, frequency 3.162, amplitude 0.522, 4.950 of 5.500 energy units radiated, correct prediction comparison, and the "not seen in light" fact; then ran GW170817 (mass 0.3) — results updated correctly (cutoff 3.000, frequency 3.162, amplitude 0.028, 0.270 of 0.300 radiated, "also seen in light" fact), and the "Comparing your two runs" callout appeared with the correct numbers from both runs. No console errors.

The AI tutor is also built (`src/components/GravitationalWaveRealEventsTutor.tsx`), following the predict → observe → explain pattern of the prior experiments exactly as specified: an observation question, a prediction-comparison step, a conceptual question, then the five-point explanation from "AI Tutor Behavior" (reuse of Experiments 2/3's model, GW150914's mass advantage, multi-messenger astronomy, GW170817's precise localization, and the toy-model caveat). Wired with `onExplained`/`onTutorComplete` exactly as Experiment 3's tutor is. Verified in a browser: completed all three reflection steps after a GW150914 run; the five-point explanation displayed correctly; the App-level "What you learned" summary and sidebar checkmark appeared immediately after, confirming `onTutorComplete` fires correctly. No console errors.

Its detector-arm animation gained, after the physics/UI/tutor build above, a labeled strain-wave overlay on each arm, a caption explaining the arms/strain/source, and a slower (7000ms) playback speed — all requested and verified in a browser across several iterations; the caption was tightened twice in response to feedback that it was too cluttered/dense, settling on a short intro sentence plus three bullet points. During that work, a real bug was found and fixed: the overlay's two arms initially shared one unsigned amplitude, so the wavy pattern looked identical on both arms regardless of mass, contradicting both the actual physics (`armXLength`/`armYLength` move with opposite sign) and the caption's own claim that the arms move oppositely — fixed by giving the Y arm's wave amplitude the opposite sign (CLAUDE.md §9, §16: a visualization must not imply a physical relationship the underlying model doesn't have).

Its complete-flow test (2026-10-04) covered the full learner path in one session: sidebar navigation into the chapter, the full introduction, the prediction question, both named presets (GW150914: cutoff 0.164, frequency 3.162, amplitude 0.522, 4.950/5.500 energy radiated; GW170817: cutoff 3.000, frequency 3.162, amplitude 0.028, 0.270/0.300 radiated), the "Comparing your two runs" callout, a custom mass run (3.0, correctly labeled "not tied to either named event," light-counterpart fact correctly omitted), all three tutor reflection steps, the five-point explanation, and the App-level "What you learned" summary and sidebar checkmark appearing immediately after. No console errors throughout; `localStorage` progress recorded correctly (`completed`/`explained` both set for this chapter).

Its final review against this specification, `docs/PROJECT.md`, and `AGENTS.md` (§21 Step 10, 2026-10-04) found one gap, now fixed: the Results panel's light-counterpart sentence was hardcoded as `runSummary.presetId === 'gw170817'` instead of reading the `hadLightCounterpart` field `REAL_EVENT_PRESETS` already defines for exactly this purpose — a duplicated, UI-side re-derivation of a fact the physics/data model already states authoritatively (AGENTS.md "Physics Authority" / "Do not hide important physical calculations inside UI code"). Fixed to look up `hadLightCounterpart` from `REAL_EVENT_PRESETS` directly; re-verified in a browser that both presets' light-counterpart sentences still render correctly. No other gaps found: all 8 Success Criteria, all "What we assume" bullets, and the required physics tests were checked directly against the running application and the test suite (283/283 passing, `tsc --noEmit` clean).

Not yet done: the owner's line-by-line wording approval (§28.1) for the introduction, prediction prompt, results panel, and tutor text (all currently placeholder-free and verified correct, but not yet reviewed word-for-word by the owner).

### Audit update (2026-11-07)

Brought to the newer rules of CLAUDE.md §14 and §28 (`docs/AUDIT-PLAN.md`, Rule E). The owner chose all the gaps of `docs/audit/gravitational-waves/04-gap-report.md` and approved the wording in `docs/audit/gravitational-waves/04-draft-wording.md` as written (2026-11-07). The earlier text of this specification, including its note that the wording approval had not been done, stands except where this note says otherwise. The wording added after the owner's first look (items 3, 5 and 6 below) is the agent's draft and is not yet approved.

  1. **The page in four Parts.** Part 1 "Predict, then watch" (the prediction, Run, Picture 1 the arms, Picture 2 the two events side by side), Part 2 "Now try it yourself" (a mass slider, 0.2 to 6, "Run your mass", Drawing A the arms and Drawing B the two events with a pink row for the learner's mass), Part 3 "The results" and Part 4 "The tutor". Parts 2 to 4 appear after the first event has finished. A "Start over" button replaces "Change prediction"; once Run is pressed the guess is locked until Start over. The two preset buttons and the preset-matching mass buttons of the first build are gone from Part 2.
  2. **One Run plays both events.** The draft had the learner press Run once for each event. The owner found that confusing, so a single Run plays GW150914 (toy mass 5.5) and then GW170817 (toy mass 0.3) back to back, with a pause of under a second between them. "Run again" replays both. There are no event-choice buttons.
  3. **The guess mark.** The learner's guess (the black holes, the neutron stars or the same) is drawn in white on Picture 2 and Drawing B: a box "YOUR GUESS: ...", a thick outline round the chosen event's bar and a triangle by its name, in Panel A (final loudness) and repeated in Panel B (length of the run); for "the same" both bars are outlined and joined by a bracket with an equals sign. It is drawn as soon as the first event has finished. If the marked event has not finished, its outline is dashed and holds no bar, so no length is shown early. It shows only a choice, never "right" or "wrong", and never changes a bar.
  4. **Introduction and captions.** The introduction no longer gives the answer; it adds the definitions of black hole and neutron star, "Some new words", a "Words and formulas" box and a "Want to know more?" list (LIGO, NASA and the four papers: arXiv 1602.03837, 1710.05832, 1710.05833 and 1602.03920). Every picture has labels on the canvas and a full caption: how to read it, what you see and when, a worked moment, "What to look for" as Look at / What it means / Why it matters, and "Where the real picture comes from".
  5. **Part 3.** "Your guess, beside the results" (no verdict), "How to read these results", Table 1 (the two runs side by side, with tags on the rows the guess relates to) and "What this table tells us", Table 2 (facts about the two real events) with "Why the light matters", "GW150914 and light" (the unconfirmed Fermi flash, reported 0.4 seconds after the wave), "How sure the numbers are" and sources. No check-up table: the toy model does not compute the real masses or distances. Source links sit under each table: Table 1's line is shown from the start and Table 2's is always visible.
  6. **Tutor.** Three questions (what did you notice; compare, naming the white mark, Picture 2 and Table 1; why different chirps), available after the first event has finished. Then an eight-point explanation, given once both events have finished: your guess marked, with the numbers and "matched" or "did not match" from the module and a short note for each possible guess; why the larger mass gives a louder, quicker chirp (loudness proportional to the mass, run lasting 0.9 ÷ the mass, with a swing comparison); what stayed the same (the pitch range and the share of energy left); multi-messenger astronomy; what the light added; what the pink row showed; what the toy model is and is not; and what was learned. The tutor counts as finished only once both events have finished and the explanation is shown.
  7. **Physics module.** New tested functions: the comparison of the two events (`eventComparison`), the per-mass summary (`eventRunSummary`, `eventPresetSummary`), the guess outcome (`louderOutcome`, `louderGuessMatches`, `louderGuessMarker`) and the real-event facts, with 16 new physics tests and render tests for the pictures and the tutor. The physics model itself is unchanged.
  8. **Browser check (agent, 2026-11-07).** With the guess "The neutron stars" (a wrong guess): one Run played both events, the guess appeared on Picture 2 and Drawing B, the three tutor questions appeared, and the explanation marked the guess as not matching. Commit `983e030`.
  9. **Not done, and open.** The owner has not approved the wording of items 3, 5 and 6 or reviewed the finished page. Not viewed: the other guess answers, "Run again", Part 2 runs after the sequence, narrow widths, other browsers, keyboard use, a real learner. The "natural thought that lighter objects make the sharper chirp" line in the tutor's note for the neutron-star guess is the agent's own and is not from a source. The only page listed for "multi-messenger astronomy" is the LIGO science summary, which the page itself labels as technical, not beginner-simple.

## Added detail: the real signals beside the toy ones, what the light showed, and since then (2026-11-29)

Built to `docs/audit/gravitational-waves/04-enrichment-draft-wording.md` at the owner's request (the same added-detail pass as Gravitational Waves 1 to 3, to the standard of 2026-11-28: "use exp 7 of Gravity as the standard for all audits and changes going forward"). The owner answered "all defaults" to the eight decisions of `04-enrichment-gap-report.md`, approved the draft wording, and then approved the finished page after the agent's browser check ("approved"). Code committed as `c6bc3cf` (physics module and tests) and `177dd90` (interface and picture); documents in the commit after them. The prediction, the pictures and captions, Parts 1 and 2, Table 1, tutor points 1 to 8 (apart from one reworded note), the 15 existing links and every existing physics number are unchanged.

**What was added**
* **Introduction:** a neutral "What this page builds on" paragraph (after "The question"; it names no result and says nothing about durations or which signal is longer, which a render test checks) and ESO's artist's picture of a neutron-star merger (`eso1733a`, credit "ESO/L. Calçada/M. Kornmesser", licensed CC BY 4.0, read on ESO's copyright page; copy in `public/images/gw-events/`), with a caption, two look-for items and a "Where the real picture comes from" line (imagined for explanation).
* **Part 3, Table 2:** GW170817's energy cell changed from "not given in the sources read for this page" to "at least about 0.025 Suns' worth of mass (a lower limit: the paper could only say how much was sent out before the stars' tides took over)" (the paper's E_rad > 0.025 M☉c²).
* **Tutor:** the neutron-star guess's note no longer says "it is a natural thought that…" (the agent's own, unsourced line from the first audit) and now says only what this page's rule gives; point 9, the real signals beside the toy ones (the toy neutron-star run is 18.3 times as long, 5.5 ÷ 0.3; GW150914 lasted about 0.2 s and held about 8 cycles; GW170817 stayed in LIGO's band about 100 s, counted from 24 Hz, and held about 3,000 cycles; 375 times as many cycles; chirp masses about 30 Suns against 1.1977, about 25 times apart; the direction is the real one and the size is not), with a three-bar drawing (violet toy bar; two cyan real bars) and a caption with the worked numbers; point 10, what the light showed (a kilonova, blue then red over days, ejecta up to one-fifth the speed of light, signs of gold and platinum, caesium and tellurium, a firework comparison flagged as this page's own); point 11, since then (390 events by the GWTC-5.0 catalogue of 26 May 2026; GW230529).
* **Links after the tutor:** three, each read on 2026-11-29: ESO's press release eso1733; LIGO Lab's GWTC-5.0 news release; LIGO Lab's news release on GW230529. A note says that no official page read says whether a second neutron-star merger has been seen with light, so the page does not say.
* **Physics module:** `realSignalFacts()` (GW150914's numbers from Experiment 2's `realInspiralFacts()`, GW170817's from the paper, the ratios computed, the toy ratios from `eventComparison()`) and `catalogueFacts()`; 8 new tests (27 in the file). 7 new render tests (19 in the file). The full suite, the type check and the build pass (4,890 tests).

**Corrections and findings**
* **The real signal lengths are counted differently.** The GW170817 paper: about 100 s "(calculated starting from 24 Hz)" and about 3,000 cycles "in the frequency range considered". LIGO Lab's "Sources" page: "over 100 seconds"; its press release: "about" and "approximately 100 seconds". GW150914: about 8 cycles over 0.2 s from 35 to 150 Hz (the paper's body); NASA's Fermi page says "little more than a quarter of a second". The page says "hundreds of times" and gives 500 and 375 as rough.
* **The paper gives GW170817's radiated energy only as a lower limit** (E_rad > 0.025 M☉c², the energy before strong tidal effects at about 600 Hz); it is not set beside GW150914's 3.0 as a ratio.
* **The heavy-element wording differs by page:** LIGO's release says "gold and platinum" and elsewhere "lead and gold"; NASA's illustration caption gives "hundreds of Earth masses of gold and platinum", a caption and not a measurement, so no quantity is used.
* **The gamma-ray delay:** the paper and NASA say 1.7 s; LIGO's release and ESO say "about two seconds"; the page's existing 1.7 stands. LIGO's release has a slip ("Approximately 130 million years ago").
* **The paper confirms a Gravitational Waves 3 sentence:** "Observations of PSR B1913+16 found that its orbit was losing energy due to the emission of gravitational waves, providing the first indirect evidence of their existence."
* **The ESO picture is not as the draft described.** Viewed, it is one bright burst with curved blue bands; the caption was rewritten from the picture and ESO's file description, and the "looks like ripples" reading is flagged as the page's, not ESO's. **LIGO's GW170817 chart was dropped** (a 300 × 123 pixel thumbnail with no axis labels).
* **One helper's fetch of LIGO's GW170817 press-release page was denied by the system;** another helper read it. No further attempt was made.

**Source status (read 2026-11-29)**

| Claim | Source | Status |
|---|---|---|
| About 100 s from 24 Hz; about 3,000 cycles; chirp mass 1.1977; E_rad > 0.025 M☉c²; 1.7 s; 40 Mpc; 28 deg² | Abbott et al., PRL 119, 161101 (2017), arXiv:1710.05832 (CC BY 4.0) | Abstract verbatim; body through a locally decoded PDF |
| 0.2 s, about 8 cycles, chirp mass about 30 Suns | Abbott et al., PRL 116, 061102 (2016), arXiv:1602.03837 | Body through a decoded PDF (Experiment 2's pass) |
| "over 100 seconds"; "about 100 seconds"; gold and platinum; "first cosmic event observed in both" | LIGO Lab "Sources and Types"; LIGO Lab press release for GW170817; LSC science summary | Read through helpers |
| Blue to red over days; one-fifth the speed of light; caesium and tellurium | ESO press release eso1733 (16 Oct 2017) | Read through a helper |
| Radioactive decay of heavy elements as the source of the light | NASA Chandra page (16 Oct 2017) | Read through a helper (partly cut off) |
| 390 events; GWTC-5.0; about three-quarters from the fourth run; GW230529 | LIGO Lab news releases of 26 May 2026 and 5 Apr 2024; GWOSC | Read through a helper |
| ESO images CC BY 4.0, credit unaltered; NASA content "generally not subject to copyright", educational web use allowed | ESO's copyright page; NASA's "Images and Media" (updated 27 Oct 2026) | Read through a helper |
| A firework comparison for spectra | | **No source read**; flagged on the page as its own |
| Whether a second neutron-star merger has been seen with light | | **No official page read says either way; not stated** |

**Open**
* **Rereading:** the LIGO, ESO and NASA quotations came through helpers and must be checked against the live pages. Neither the ESA/Hubble credit rule for images captioned "NASA and ESA" nor LIGO's GW170817 press-release page by a second reader was confirmed.
* **A second neutron-star merger seen in light:** not stated; the catalogue counts change (the last part of the fourth run is still to be released).
* **No field guide** for this experiment (the owner's default). The Gravity 7 standard is the owner's spoken instruction and is not written in `CLAUDE.md` or `docs/AUDIT-PLAN.md`, which were not edited. The earlier open item stands: the only page listed for "multi-messenger astronomy" is the LIGO science summary, which the page labels as technical.
* **Not checked:** the other guess answers, "Run again", "Start over", narrow widths, dark mode, other browsers, keyboard use, a real learner; the three new links' labels by eye; the drawing's axis line after its last nudge (type check and render tests pass).
* **Checked in Chrome on 2026-11-29 (about 1,295 px):** the introduction's ESO picture and its caption, a run with the guess "the neutron stars" (both events), the three tutor questions, the reworded note, point 9 and its drawing and caption, points 10 and 11 (present), and Table 2's new cell.

## Audit Update: field guide (2026-12-14)

Built as the **third Gravitational Waves experiment of Step 10 of the clean-up plan** (field guides for the chapters that lack one; one experiment at a time; the Gravity chapters and Gravitational Waves 2 and 3 are done), at the owner's "all defaults"; the owner then asked to update the specifications and commit (2026-12-14). Draft and source table: `docs/audit/gravitational-waves/04-fieldguide-draft-wording.md`. Committed `589bbf2` (code). The wording was built on the owner's defaults and is **not yet approved line by line** (§28.1). The introduction, Parts 1 to 3, the Words and formulas box, the tutor's points 0 to 11 (including the light's 1.7 seconds, NGC 4993, the kilonova, the real signals and the catalogue), the three link lists, the toy chirp and energy models and every earlier number do not change. **No new physics formula is introduced** (this specification's "Not introduced" list): the guide's one calculation is a division, marked "calculated here".

**What changed.** A "multi-messenger field guide" (`GravitationalWaveRealEventsFieldGuide.tsx`) appears after the tutor's explanation, after its "Want to know more?" links (rendered inside the tutor, which owns the explained state). It is not shown earlier, so it gives nothing away before the guess (§12). Seven sections:
1. Myth, fact or still a mystery? (five rows: same moment; gravity slower than light, "not found"; one telescope; all the light at once; the detectors pointed at the galaxy).
2. How the hunt for the light unfolded, with **our own log-scale ruler of arrival times after the merger** (Fermi GBM, gamma rays, 1.7 seconds; the Swope telescope, visible light, 10.9 hours; Swift, ultraviolet, about 15 hours; Chandra, X-rays, 9 days; the Very Large Array, radio, 16 days), a "How to read this picture" caption, a worked moment (10.9 hours is 39,240 seconds, about 23,000 times the 1.7 seconds), three look-at / what-it-means / why-it-matters items and a "Where the real picture comes from" line; the merger time 12:41:04 UTC, about 6 minutes to LIGO's automated find, 31 square degrees at 40 Mpc.
3. What a gap of 1.7 seconds says about gravity: **calculated here** 130 million years is about 4.1 × 10¹⁵ seconds, so 1.74 seconds is about 4 × 10⁻¹⁶ of the trip, beside the published limit of between −3 × 10⁻¹⁵ and +7 × 10⁻¹⁶ times the speed of light (arXiv 1710.05834); the guide says it does not reproduce the paper's own derivation.
4. How big was the search? (31 square degrees, ESO's 35; the two distances agree). No Moon or share-of-sky comparison.
5. A timeline (14 September 2015; 17 August 2017; 16 October 2017; 20 October 2017; 26 May 2026). 6. How sure are we? 7. Where the sources differ (the gap's roundings; 31 against 35 square degrees; "less than 11 hours", "10.9 hours", "Within 12 hours"; the X-rays "after the merger" against NASA's "after the source was discovered"; the ultraviolet; "about 70" against "dozens"), and what the guide does not tell you.
Then "Going further" (one new link: the gamma-ray paper; the others are already on the page) and a source note.

**Physics module (CLAUDE.md §9, §10).** `MULTI_MESSENGER_FACTS`, `LIGHT_ARRIVALS`, `ARRIVAL_AXIS`, `arrivalLogFraction`, `speedGapEstimate`, `arrivalMultipleOfGamma` and three time constants in `src/physics/gravitationalWaveRealEventsExperiment.ts` (6 new tests); 7 new render tests in `GravitationalWaveRealEventsExperiment.test.tsx`. Full suite 6,771 tests, `tsc` and `npm run build` pass.

**Corrections made on the way:** the trip time uses ESO's and NASA's "about 130 million light-years" only; the ruler's labels were moved after the first browser view (a footnote ran off the edge, stems cut through label text, the radio stem crossed a tick label).

**Gaps recorded (§29 rule 3(c)), searched 2026-12-14:** the distance and emission-delay assumption behind the published speed limit (not in the abstract; the paper's body was not read); a plain official explainer of why the X-rays were late beyond NASA's one sentence; a plain official page on the speed of gravity (not claimed).

**Not checked:** narrow widths, dark mode, other browsers; the sections other than the opening and the ruler were not viewed by eye; quotes are verbatim from the 2026-12-14 read, not re-read a second time on the live pages; NASA's and ESO's pages returned only about their first 39,000 characters verbatim. Checked in Chrome on the dev server (about 1,295 px): the flow to the tutor's explanation and the ruler with its caption.

## Audit Update: opening hook (2026-12-20)

Approved by the owner on 2026-12-20 ("approved. update specs and commit"); code in `50e525d` (`src/components/GravitationalWaveHooks.tsx`). This chapter had no opening paragraph of facts, so one was added in the boxed style of Cosmology 1, Relativity 1 to 11, Gravity 1 to 9 and Gravitational Waves 7: title "Two detections, two years apart", two short paragraphs of real figures, and a source line ("Where these facts come from: the LIGO press releases for GW150914 and GW170817. As of December 2026."). It gives no answer to the chapter's prediction (CLAUDE.md §12); note: both events' masses are left out; "about 70" observatories is a paraphrase on LIGO's page. The figures were checked against the live pages on 2026-12-20 through a summarising fetch tool, so quotations are extracts, not guaranteed verbatim. Title, paragraphs and source line are new wording, approved with the rest. Not checked: narrow widths, dark mode, other browsers.
