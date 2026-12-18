# Black Holes and Strong Gravity — Closing Synthesis: "Putting It All Together: What Do We Know About Black Holes, and How Sure Are We?"

**Status: APPROVED by the owner on 2026-12-01 ("all defaults" to its ten decisions, with the wording as drafted below, §28.1) and BUILT the same day. Proposed by Claude on 2026-12-01 per `CLAUDE.md` §23 Stages 1 to 3, at the owner's request ("the 'putting it all together' at the end is missing. create and add"). See "Implementation Notes". The owner then asked for the documents and the commit ("update and commit"); the owner's review of the finished page is not recorded beyond that.**

This is a closing section for the "Black Holes and Strong Gravity" group, not a twelfth experiment. It follows the precedent of the Gravity chapter's "Closing Synthesis: Putting It All Together" (`gravity-and-curved-spacetime/09-gps-time-dilation.md`), the Cosmology chapter's (`cosmology/closing-synthesis.md`), the Spacetime Geometry group's (`spacetime-geometry/closing-synthesis.md`) and the Cosmic Horizons recap (`cosmic-horizons/closing-recap.md`). The other groups' sections are not touched.

---

## Overview

Black Holes 11 (why quasars outshine galaxies) is the last experiment of the group; its chapter summary says so. This section sits at the bottom of its page and appears only after the learner reaches the tutor's explanation. It steps back from the eleven experiments and does three things:

1. It tells the group's results as **one story, in order**, tying each claim back to the experiment that showed it, and draws out the thread that runs through them: **measure distance in horizon radii and almost every strong-gravity result is the same for every black hole; the mass sets only the scale.**
2. It says plainly **which things the group treats as established, which it stated and did not derive, and which are still open**, naming the experiment that raised each.
3. It links the group back to the earlier chapters (gravity, gravitational waves, cosmology), using only ties the group's own pages already make.

It carries **no prediction, no controls, no measurement and no new physics.** Every number in it is one the learner has already seen in an earlier experiment's own results, and each is computed from that experiment's own code where a function exists, never typed in separately. It is a closing statement to read, not another round of predict, experiment, observe, explain. It introduces no new term (Decision 3).

---

## Learning Objective

After this section, the learner should be able to:

1. Describe the group as a story from "how small is a black hole" to "how can one outshine a galaxy", and say which experiment supplied each step.
2. Say what stays the same for every black hole when distance is counted in horizon radii (the clock factor, the last safe orbit, the critical aim, the colour of the fall), and what changes with the mass (the size, the stretching felt at the horizon, the temperature, the time to evaporate, the limits on how a black hole forms).
3. Say that there are two descriptions of one fall (the traveler's and the far observer's), and that neither is "the real time".
4. Say which parts of the picture are standard results the group gave without deriving, which have been seen in real black holes, and which are still open: Hawking radiation has never been seen from a real black hole, the heaviest a neutron star can be is not known exactly, how a disk makes its light is not modelled.

---

## Placement and Display

- **Where:** at the bottom of Black Holes 11's page (`QuasarBrightnessExperiment`), below the tutor and below "Going further", shown only once the tutor's explanation is reached (as in the other groups). It is not a separate sidebar page, so a learner cannot read it before running anything (Decision 1).
- **A pointer sentence:** one sentence in Black Holes 11's tutor-free area (the end of its introduction, as Cosmology 10 and Gravity 9 did). The exact sentence is in the wording below.
- **The chapter summary's "next" line** in `src/App.tsx` for Black Holes 11 currently says "This is currently the last experiment in this group. Cosmic Horizons 22 takes up a related question…". It is **not changed** by this specification; Decision 6 asks whether it should mention the closing section.
- **Style:** plain text with a heading, sub-headings and one table, styled distinctly from the tutor's panel (no text box, no "Continue" button), like the other groups' sections. No completion callback.
- **Text only (Decision 4).** No new diagram, so the §14 diagram rules do not apply; the one table is a plain table.
- **Where the code lives:** a small component of its own, `BlackHolesSynthesis.tsx`, rendered by Black Holes 11's page, so that page's component stays as it is. Figures come from one small function, `blackHolesSynthesisFigures()` in `src/physics/`, which only imports the earlier experiments' exports (as `synthesisFigures.ts` does for Spacetime Geometry), with a test that checks each figure against its source and that it defines none itself.

### Figures

Where an earlier experiment exports a constant or function for a figure, the section imports it and rounds it the way that experiment's own text does. The exact export names are confirmed when it is built (the first three rows are known from the modules now; the others are read from each module's results function then). It does not type a number in again.

| Figure in the text | Source |
|---|---|
| Horizon radius 2GM/c², about 3 km for each Sun; the Sun would have to shrink about 236,000 times, Earth about 720 million times, a neutron star about 3 times too big | Black Holes 1 (`horizonRadiusKm`, `HORIZON_KM_PER_SOLAR_MASS` in Black Holes 9) |
| The clock factor √(1 − r_s ÷ r) | Black Holes 2 (`timeNearBlackHoleExperiment`) |
| Last safe circular orbit at 3 horizon radii (6GM/c²) | `LAST_SAFE_ORBIT_IN_HORIZON_RADII` (Black Holes 3) |
| Light circles at 1.5 horizon radii; the critical aim is about 2.6 | `PHOTON_SPHERE_IN_HORIZON_RADII`, `CRITICAL_AIM_IN_HORIZON_RADII` (Black Holes 4) |
| The traveler's finite time and the far clock's unlimited time; stretching bigger at the horizon of a small black hole | Black Holes 5 (`fallingInExperiment`) |
| The flashes that arrive further and further apart; the flash sent at the horizon never arrives | Black Holes 6 |
| The green lamp turning red, then infrared, then microwaves; the colour depends only on the distance in horizon radii | Black Holes 7 (`LAMP_WAVELENGTH_NM`) |
| At a spin of 0.9 the last safe orbits are at 1.16 and 4.36 reference radii (3 with no spin); energy given up 15.6%, 5.7% and 3.9% | Black Holes 8 (`PART_ONE_SPIN`, `energyReleasedFraction`) |
| 1.44 Suns (Chandrasekhar); a neutron star about 12 to 13 km, up to between about 2 and 3 Suns | `CHANDRASEKHAR_LIMIT_SOLAR_MASSES`, `SURE_NEUTRON_STAR_TOP_SOLAR_MASSES`, `SURE_BLACK_HOLE_BOTTOM_SOLAR_MASSES` (Black Holes 9) |
| 1 Sun: about 0.00000006 K; today's background 2.725 K; about 2 × 10⁶⁷ years against 1.4 × 10¹⁰ | `HAWKING_TEMPERATURE_OF_ONE_SUN_KELVIN`, `BACKGROUND_KELVIN`, `LIFETIME_OF_ONE_SUN_YEARS`, `UNIVERSE_AGE_YEARS` (Black Holes 10) |
| 3C 273 about 4 trillion Suns, about 160 times the Milky Way; 5.7 to about 42 percent against 0.71 percent; one week's flicker is about 1 part in 5.2 million of a galaxy's width | `THREE_C_273_LUMINOSITY_SOLAR`, `infallEfficiency`, `FUSION_EFFICIENCY`, `galaxyToSourceWidthRatio` (Black Holes 11) |

---

## Wording (DRAFT, for the owner's line-by-line review, `CLAUDE.md` §28.1)

### The pointer sentence at the end of Black Holes 11's introduction

> **One more thing.** This is the last experiment in this group. Once you have run it and read the tutor's explanation, scroll down to “Putting It All Together”. It steps back and shows how all eleven experiments fit into one story, and which parts of that story are still open.

### The section

> ## Putting It All Together: What Do We Know About Black Holes, and How Sure Are We?
>
> You have now run all eleven experiments in this group. They asked different questions, but they were never separate. Together they tell one story, and one idea runs through nearly all of it. This section puts the pieces in order, and says plainly which parts are established, which we gave you without deriving, and which are still open. It adds nothing new: every number below is one you have already seen.
>
> ### The one idea that runs through the group: count distance in horizon radii
>
> From Black Holes 2 onward you measured distance from a black hole in **horizon radii**, the black hole's own ruler (Black Holes 1). Count that way and almost everything strong gravity did is the **same for every black hole**, a small one of 10 Suns or a giant of billions: the clock slows by the same factor at the same number of horizon radii, the last safe orbit is at the same 3 horizon radii, the same aim is captured, a falling lamp turns the same colour. The mass sets only the scale, the size of the ruler. A few things do depend on the mass, and they are the ones the story picks out below.
>
> ### The story in seven steps
>
> **1. A black hole is a size, not a thing** (Black Holes 1). Any mass becomes a black hole if all of it is squeezed inside its horizon radius, 2GM/c². That is about 3 kilometers for each Sun. Real objects are far from that: the Sun would have to shrink about 236,000 times, Earth about 720 million times, and even a neutron star is about 3 times too big.
>
> **2. Near a black hole, clocks, orbits and light behave differently** (Black Holes 2, 3 and 4). A clock held still near a black hole ticks slowly by the factor √(1 − r_s ÷ r), falling toward zero at the horizon. A circular orbit has a last safe radius at 3 horizon radii, and inside it a small nudge sends a probe in. Light is bent far more than the simple formula says: light aimed closer than about 2.6 horizon radii is captured, and light can circle at 1.5 horizon radii. All of these are the same numbers for every black hole.
>
> **3. Falling in is two stories about one event** (Black Holes 5, 6 and 7). A traveler who falls in reaches the horizon after a finite time on their own watch. A far-away observer receives the traveler's flashes further and further apart, and the flash sent at the horizon never arrives, so they never see the traveler cross. The traveler's lamp also turns redder as it falls, through infrared to microwaves. These are two descriptions of the same event, and neither is “the real time”. What does depend on the mass is what the traveler feels: the stretching at the horizon is far larger for a small black hole than for a giant one.
>
> **4. Spin moves the safe orbit** (Black Holes 8). The space around a spinning black hole is dragged round with it. At a spin of 0.9 the last safe orbit is at 1.16 reference radii for a probe circling with the spin and 4.36 against it, where a black hole that does not spin has 3. The closer in the last safe orbit, the more of its rest-mass energy a probe gives up on the way down: 15.6% with the spin, against 5.7% with no spin and 3.9% against.
>
> **5. Black holes form when nothing can hold a core up** (Black Holes 9). Electrons hold up a white dwarf up to 1.44 Suns. Neutrons hold up a neutron star, about 12 to 13 km across in radius, up to somewhere between about 2 and 3 Suns, which is not known exactly. Above that, nothing known holds the core up, and it collapses until it is inside its horizon.
>
> **6. A black hole is not perfectly black, but today it grows** (Black Holes 10). A black hole gives off a very faint heat, called Hawking radiation, and the smaller it is, the hotter. One of 1 Sun is about 0.00000006 K. Space is warmer than that: the cosmic microwave background is 2.725 K, so every black hole found in space takes in more than it gives out. Left alone in perfectly cold space, a black hole of 1 Sun would take about 2 × 10⁶⁷ years to evaporate, against the universe's 1.4 × 10¹⁰ years.
>
> **7. A black hole that is fed can outshine a galaxy** (Black Holes 11). Gas falling toward a black hole turns 5.7 percent of its mass into light with no spin, and up to about 42 percent in theory, against 0.71 percent for fusion in a star. That is why a quasar like 3C 273, about 4 trillion Suns of light, about 160 times the Milky Way, needs only a few Suns of gas a year. And its flicker limits its size: a source that changes in a week is no wider than about 1 part in 5.2 million of its galaxy.
>
> ### How it fits together
>
> | Experiment | What we saw | What it tells us |
> |---|---|---|
> | 1. How small is a black hole? | About 3 km for each Sun; real objects far larger | A black hole is a size that matter must be squeezed inside |
> | 2. Time near a black hole | A clock slows by √(1 − r_s ÷ r) | Gravity slows time, by the same factor at the same horizon radii |
> | 3. Orbits near a black hole | A last safe orbit at 3 horizon radii | Not every circular orbit is safe |
> | 4. Light near a black hole | Capture inside about 2.6; light circles at 1.5 | Light can be trapped |
> | 5. Falling in | Finite time for the traveler, unlimited for the far clock | Two clocks, neither the real time |
> | 6. Seeing the fall | Flashes arrive ever further apart | The far observer never sees the crossing |
> | 7. The color of the fall | A green lamp turns red, then infrared | The same stretch as in 6 |
> | 8. Spinning black holes | Safe orbit moves to 1.16 or 4.36 at spin 0.9 | Spin changes where orbits are safe and how much energy is released |
> | 9. How a black hole forms | Limits at 1.44 Suns and between about 2 and 3 | Black holes form when nothing known holds the core up |
> | 10. Hawking radiation | 0.00000006 K for 1 Sun; 2 × 10⁶⁷ years | A black hole glows faintly, and today grows |
> | 11. Why quasars outshine galaxies | 5.7 to 42 percent against 0.71; about 1 part in 5.2 million | Feeding turns a larger share of mass into light, from a small place |
>
> ### What is established, what we gave you, and what is still open
>
> **Seen in real black holes.** Real black holes have been photographed, merged and weighed: the two Event Horizon Telescope pictures (Black Holes 10), the gravitational-wave merger GW231123 (Black Holes 8), Gaia BH3 at about 33 Suns (Black Holes 9), and quasars fed by gas falling toward supermassive black holes (Black Holes 11).
>
> **Given and not derived.** The formulas for the clock factor, the orbits, the bending of light, the spin and the Hawking temperature were stated, not derived. They are standard results, and several experiments say where each comes from.
>
> **Still open:**
> - **Hawking radiation has never been seen from a real black hole** (Black Holes 10). The times to evaporate are rough, and about ten times too long against Page's careful calculation.
> - **How heavy a neutron star can be** is known only to between about 2 and 3 Suns (Black Holes 9).
> - **The spin of a real quasar's black hole** is not well known, so the share of mass turned to light is a range (Black Holes 11).
> - **How a disk makes its light, and what drives the jets,** were not modelled (Black Holes 11).
> - **What becomes of the information that fell in** is the information paradox, and it is not solved (Black Holes 10).
>
> ### How this fits with the earlier chapters
>
> This group used ideas from the chapters before it. The slowing of a clock near a black hole is the same slowing you met in Gravity 2, and the bending of light is the same bending you met in Gravity 8, here taken to its extreme. Gravity 7 first asked what a black hole is. The merging black holes of Black Holes 8 are the kind of event the Gravitational Waves chapter is about. And the cosmic microwave background in Black Holes 10 is the one from Cosmology 3. Cosmic Horizons 22 takes up where this group stops, with the question of how fast a black hole can grow.
>
> ### Why we waited until now to say this
>
> We could have started the group with the whole picture, but that would have asked you to accept a list of claims before you had any reason to believe them. Instead each experiment was one small piece, and only now, with all of it in hand, does the picture read as “that is just what I watched happen”.

---

## Decisions Needing Human Review

Each shows Claude's recommended default as used above. "All defaults" is a valid answer.

1. **Placement.** Default: the bottom of Black Holes 11's page, after the tutor and "Going further", shown only after the tutor's explanation (as in the other groups). Alternative: a sidebar page, which exposes the conclusions early.
2. **Where this specification lives.** Default: this separate file, as in Cosmology and Spacetime Geometry. Alternative: inside `11-why-do-quasars-outshine-galaxies.md`, an edit to an approved specification.
3. **No new term.** Default: none ("horizon radii" and "reference radii" are already defined in Black Holes 1 and 8). Alternative: none needed.
4. **Text only.** Default: text plus one table, no diagram. A diagram would bring in the §14 diagram rules.
5. **The thread.** Default: open with "count distance in horizon radii, and the same results hold for every black hole", which is the group's own pattern (the experiments' summaries each say "the same for every black hole") but is stated as one idea only here, in these words. Claude's own framing, flagged for the owner.
6. **The chapter summary and the pointer.** Default: leave Black Holes 11's chapter summary "next" line as it is and add only the one-sentence pointer. Alternative: let the summary's "next" line mention the closing section (a change to approved wording).
7. **The "what is established" block.** Default: three headings ("Seen in real black holes", "Given and not derived", "Still open"), with the real black holes taken only from what the group's pages already show (the two Event Horizon Telescope pictures, GW231123, Gaia BH3, quasars). It says "established" for none of the group's formulas: it says "standard results … stated, not derived", because the group's pages say that. **Confirm this level of confidence is right.**
8. **The ten-times remark in "Still open".** Default: include "about ten times too long against Page's careful calculation", which Black Holes 10's tutor point 9 (added 2026-12-01) now says; its point 8 still says "good to within a few times". The two disagree on the page today, so Claude recommends settling Black Holes 10's point 8 first, or dropping this clause. Alternative: drop the clause.
9. **Ties to other chapters.** Default: Gravity 2, 7 and 8, the Gravitational Waves chapter, Cosmology 3 and Cosmic Horizons 22, all ties the group's own pages already make. Alternative: drop any.
10. **"Seen in real black holes".** Default: include, because the group is mostly calculation and a closing that said only "standard results" would leave the real objects out. The Black Holes 9 and 10 pages already show these images or figures.

Claims drafted here that the earlier specifications do not state in these words (the owner's call, as in Cosmology Decision 7): "A black hole is a size, not a thing" (heading of Step 1); "Real black holes have been photographed, merged and weighed"; the sentence "A few things do depend on the mass"; and the grouping of the open items.

---

## Relationship to Previous Experiments

- **Black Holes 1 to 11:** every step names the experiment it summarises, and every figure is theirs.
- **Gravity chapter's, Cosmology's, Spacetime Geometry's and Cosmic Horizons' closings:** the model (a non-interactive closing statement, shown after the tutor, tying claims to experiments, with a "Why we waited" paragraph).
- **Gravity 2, 7 and 8; the Gravitational Waves chapter; Cosmology 3; Cosmic Horizons 22:** referred to in one sentence each, as above.

## Relationship to Later Experiments

None. It closes the group. If a twelfth experiment were added, this section would need a small wording update (the "last experiment" sentences in the pointer and in Black Holes 11's summary).

---

## Success Criteria

1. The section appears only after the tutor's explanation on Black Holes 11's page, and not before; Start over hides it.
2. It tells the group as seven steps in order, each naming the experiment or experiments that showed it, and includes the table with one row per experiment.
3. Every number in it matches the corresponding experiment's own result and is computed from that experiment's own code where a function exists.
4. It separates what is seen in real black holes, what was given without derivation, and what is open, and names the experiment that raised each open question.
5. It introduces no new physics and no new term.
6. It contains no prediction, text box, control or "Continue" button, and is visually distinct from the tutor panel.
7. No earlier experiment's physics or components are changed, except for the one-sentence pointer added to Black Holes 11's introduction.

---

## Required Checks

1. **A figures test** (small, cheap): `blackHolesSynthesisFigures()` returns each figure from its own source module, and the file defines none itself (an import check like the existing physics import tests).
2. **A render test:** the section has the seven step headings and the table's eleven rows, and no prediction or text box; the pointer is in the introduction; the section is absent on the page at rest.
3. **A browser check:** each figure compared with the same figure in its experiment's own Results or tutor; the section absent before the explanation and present after; Start over hides it; no console errors; no sideways scroll.
4. **The full suite, the type check and `npm run build`.**

---

## Not checked (as drafted)

No figure has been compared with its experiment's own display yet; the export names in "Figures" beyond the first three rows are not confirmed; the Gravity 2, 7 and 8, Cosmology 3 and Cosmic Horizons 22 references were taken from the group's own text and not re-checked against those pages; the Event Horizon Telescope, GW231123 and Gaia BH3 mentions rest on what Black Holes 8, 9 and 10 already say, and no source was re-read for this section.

---

## Implementation Notes

Built 2026-12-01 as one step (no physics, interaction or tutor). Files: `src/physics/blackHolesSynthesisFigures.ts` and `blackHolesSynthesisFigures.test.ts` (new; 7 tests), `src/components/BlackHolesSynthesis.tsx` and `BlackHolesSynthesis.test.tsx` (new; 5 render tests), `QuasarBrightnessExperiment.tsx` (edited: renders the section after "Going further" once the tutor's explanation is reached) and `QuasarBrightnessIntro.tsx` (edited: the "One more thing" pointer at the end of the introduction). No earlier experiment's physics or components changed, and no new term was introduced. The chapter summary's "next" line for Black Holes 11 is unchanged (Decision 6).

**Figures.** Each is read from the earlier experiment's own export by `blackHolesSynthesisFigures()`, which only imports from `blackHoleSizeExperiment`, `orbitsNearBlackHoleExperiment`, `lightNearBlackHoleExperiment`, `spinningBlackHoleExperiment`, `blackHoleFormationExperiment`, `hawkingRadiationExperiment` and `quasarBrightness`, and defines no number of its own (a test checks the imports and that the only numeric literals are 0 and 1). The test compares each figure with the rounded value the group's chapter summaries state (for example 236,000 and 720 million, 1.16 and 4.36, 15.6, 5.7 and 3.9 percent, 1.44, about 6 × 10⁻⁸ K, about 2 × 10⁶⁷ years, about 160 times the Milky Way, about 1 part in 5.2 million).

**Differences from the wording above.** (1) Step 5 reads "about 12 to 13 km in radius", as Black Holes 9's chapter summary does; the draft's "about 12 to 13 km across in radius" was a slip, and the wording block above still has it. (2) The age of the universe shows as 1.4 × 10¹⁰ years, as the chapter summary says; Black Holes 10's tutor shows 1.38 × 10¹⁰. (3) Step 7 says "needs only a few Suns of gas a year" and the figures module has no field for the value (about 4.7), so it is not computed for the text. (4) "0.71 percent" is rounded from the module's 0.0071 × 100 (a first render printed 0.7100000000000001, found by a test and fixed). Nothing else differs.

**Checks.** Deliberate breaks on the figures module (a direction, a swapped source, a typed number, a changed argument, an inverted ratio, an extra import) and on the component (the fusion rounding, the no-spin radius, a step heading, the "mass sets only the scale" sentence, a table row, "Still open" changed to "Proven", Cosmic Horizons 22 changed to 23, the mounting condition, the pointer's "eleven", a button added to the table) were all caught, after the "mass sets only the scale" sentence was given its own assertion. The mounting only after the tutor's explanation cannot be reached by a static render and was checked in Chrome: the section is absent at rest, after the Run and in the middle of the tutor, appears once the explanation is reached (below "Going further"), has no control, no NaN and no sideways scroll, with no console errors, and Start over hides it and keeps the pointer. The type check is clean, the build passes and the full suite passed (5,139 tests in 161 files).

**Open and not checked.** Black Holes 10's tutor point 8 still says the evaporation times are "good to within a few times", while this section's "Still open" list says "about ten times too long against Page's careful calculation" (the default of Decision 8, which recommended settling point 8 first); the two disagree on the page today and are recorded for the owner. Each figure was not compared with the same figure on its own experiment's page in a browser (Required Check 3), only with the chapter summaries by test. Not checked: a phone width, dark mode, other browsers, keyboard use, a real learner. The Gravity 2, 7 and 8, Cosmology 3 and Cosmic Horizons 22 cross-references were taken from the group's own text and not re-checked against those pages; the Event Horizon Telescope, GW231123 and Gaia BH3 mentions rest on what Black Holes 8, 9 and 10 already say.

### Audit Update: the group's field guide (2026-12-18)

Step 10 of the clean-up plan, after the eleven chapters' own field guides. At the owner's request ("complete the field guide for black holes"; scope chosen by the owner, "a guide for the closing synthesis") and with the owner's approval of the wording on 2026-12-18 ("wordings approved. update specs and commit"), a group-level field guide was added after this section. Draft wording and source table: `docs/audit/black-holes-and-strong-gravity/closing-fieldguide-draft-wording.md`. **This section itself is unchanged.** No earlier group did this for its synthesis.

**1. What was added.** "The Black Holes field guide: one mass, eleven chapters" (`BlackHolesFieldGuide.tsx`), mounted by one new line in `QuasarBrightnessExperiment.tsx` after `<BlackHolesSynthesis />` and shown only once the tutor's explanation is reached. Seven sections: (1) myth, fact or mystery (seven rows, including NASA's "Black holes don't suck in other matter"); (2) **our own chart** of how four quantities change with a black hole's mass (the horizon's size, the stretch at the horizon, the Hawking temperature and the time to evaporate, each against a 10-Sun black hole; slopes +1, −2, −1, +3) beside a flat line for everything that does not change when distance is counted in horizon radii, with a slider that fills a table of what each of the eleven chapters says for any mass from 3 Suns to ten billion, and a table of five black holes; (3) three real pictures (the EHT's M87* and Sagittarius A*, and ESO's Gaia BH3, all already in the project); (4) an eleven-row timeline; (5) how sure; (6) where the sources differ, gathered from the eleven chapters; (7) three plain links (NASA's "Black Holes" and "Black Hole Types", ESA's "Black holes") and a source note.

**2. Physics module.** `src/physics/blackHolesFieldGuide.ts` (7 tests): `massSnapshot`, `relativeToReference`, `scalingExponents`, `GUIDE_OBJECTS`, `objectSnapshots`, `GUIDE_SLIDER`, `trialSnapshot`, `REFERENCE_MASS_SOLAR`. It defines no physics and no constant of its own: it imports twelve earlier exports, and tests check the slopes against those functions and that no physical constant is typed in. 8 new render tests in `BlackHolesFieldGuide.test.tsx`.

**3. Open.** No plain official page on the information paradox; NASA's own "Black Holes" page has no sentence on the first black-hole image; NASA's black-hole FAQ is a 1995 Usenet FAQ reposted by NASA, not a modern explainer; ESA's overview is undated; the full papers were not read. Not checked: sections 1 and 4 to 7 by eye, the slider by hand, narrow widths, dark mode, other browsers, the new links opened, deliberate breaks on the new render tests; the guide's placement after the synthesis was checked in Chrome only.
