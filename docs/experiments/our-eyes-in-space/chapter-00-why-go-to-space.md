# Our Eyes in Space — Chapter 0: Why Go to Space?

**Status: BUILT and COMMITTED (`f814098`, `d8cf67d`); wording approved by the owner on 2026-12-21. The specification was approved by the owner on 2026-12-20 ("all defaults": every open decision at its recommended value, including the verdict rule, radio as "partly", the far-infrared stretch not guessed, one set of band boundaries, the five telescope buttons, the hook, and "% blocked"). Build step 1 (physics module and tests) is done; steps 2 to 7 are not started. The learner-facing wording below is still a draft until the owner approves it line by line (§28.1).** Sources and gaps: `01-source-check.md`. The data behind Part 2: `chapter-00-opacity-curve-trace.md` (approved by the owner 2026-12-20). All learner-facing wording is a draft for approval line by line (§28.1).

## Owner's decisions so far

- 2026-12-20: three-level verdicts from NASA's chart (1); the agent redraws the picture and credits NASA's chart, the Wikimedia copy is not shown (2); seven bands (3); the tinted-window comparison is acceptable (5); no second control (6).
- Decision 4 (four heights) was **withdrawn**: NASA's chart has no height axis (see "Source limits"). The owner chose Part 2 as **"Choose a wavelength"** (Decision 7a) and approved the traced curve, the two open questions "as recommended" (applied below, marked **[as recommended]** so the owner can see what was assumed).

## Overview

Every telescope in this group sits above the air. This opening chapter asks why. The learner predicts, for seven kinds of light from radio waves to gamma rays, whether each reaches the ground. A tested model then shows NASA's picture of how much of each wavelength the air blocks, and the learner slides along the spectrum to see it for any wavelength, including the ones the group's telescopes use.

## Learning Objective

After this chapter the learner can say, in their own words:
- light comes in many kinds, from radio waves to gamma rays, and our eyes see only a narrow strip of them;
- the air lets some kinds through, blocks others, and blocks some only partly, so some of the sky can only be seen from above it;
- this is one of the reasons Hubble, Chandra, Webb, Planck and the other telescopes in this group are in space (blur and light pollution are further reasons, mentioned but not modelled).

## Physical Situation

Light from a distant source travels down through Earth's atmosphere to the ground. For each wavelength, the model gives how much is blocked on the way (the "opacity").

### Simplifying assumptions (stated to the learner, in plain language)
- One picture for the whole atmosphere, at sea level, on a clear day. Real blocking changes with weather, place, height and season.
- The numbers come from NASA's published picture of atmospheric opacity. It is an illustration drawn by NASA, not a table of measurements, so every value is approximate.
- Only blocking by the air is modelled. Blur and light pollution are not.
- Above the atmosphere nothing blocks the light (stated as a fact of where "above the atmosphere" is, not drawn from the chart).

### Not introduced
Redshift, the microwave background, lensing, orbits other than "above the air", telescope mirrors and resolution, and heights (no height is claimed anywhere).

## Source limits (recorded 2026-12-20)

- NASA's chart plots **opacity against wavelength at the ground**. It has **no altitude axis**, and no fetched page gives a height at which any band gets through. The chapter makes no height claim.
- The curve comes from the vector file on Wikimedia Commons (vectorised by Mysid in 2008 from a NASA image, marked public domain). Its outline was read from the file's coordinates and reduced to 131 values (0.1 nm to 1 km, steps of 0.1 in log wavelength). Not checked: the Wikimedia vector against NASA's original image.
- No official numeric dataset exists. The page must say "NASA's picture, approximate".

## Physics Model

The model is a lookup and a few rules. It lives in `src/physics/` and uses no React.

**Data (the traced table):** `groundOpacityTable`, 131 pairs of (log10 wavelength in metres, opacity from 0 to 1), from `chapter-00-opacity-curve-trace.md`.

**The seven bands, with one set of boundaries [as recommended]:** NASA's pages give ranges for visible light and X-rays only; the Earth Observatory page gives rough ranges for the rest, and they overlap at ultraviolet/X-ray. The chapter picks and states one set, and says it is a choice:

| Band | Range used | Where it comes from |
|---|---|---|
| Gamma ray | shorter than 0.03 nm | NASA's X-ray range ends at 0.03 nm; NASA gives gamma rays no range |
| X-ray | 0.03 nm to 3 nm | NASA, spectrum page (X-rays) |
| Ultraviolet | 3 nm to 380 nm | starts where X-rays end; ends where NASA's visible range begins |
| Visible | 380 nm to 700 nm | NASA, spectrum page (visible light) |
| Infrared | 0.7 µm to 100 µm | NASA Earth Observatory |
| Microwave | 1 mm to 1 m | NASA Earth Observatory |
| Radio | longer than 1 m (the chart runs to 1 km) | NASA Earth Observatory |

**The stretch from 100 µm to 1 mm [as recommended]** is fully blocked on the chart and falls between NASA's infrared and microwave ranges. It is drawn and labelled "far infrared and sub-millimetre" on the pictures and appears as an extra row in the table, but it is **not** one of the seven guesses.

**Gamma rays:** the chart's axis starts at 0.1 nm, longer than any gamma ray. The verdict for gamma rays is taken from the chart's own words and NASA's spectrum page ("blocked by Earth's atmosphere"), not from the curve, and the picture marks them at the left edge, "shorter than this chart goes".

**Verdict rule (a design choice, flagged for approval):** for a band, the *share that gets through* is the fraction of its wavelength range (measured on the log scale) where the traced opacity is below 50%. "Mostly reaches" if the share is at least 0.8, "mostly blocked" if at most 0.2, otherwise "partly". The module computes every verdict; the table below is the **expected** result and the tests confirm it:

| Band | Expected verdict |
|---|---|
| Gamma ray | mostly blocked (from the source text) |
| X-ray | mostly blocked |
| Ultraviolet | mostly blocked |
| Visible | mostly reaches |
| Infrared | partly |
| Microwave | partly |
| Radio | partly (waves up to about 15 m reach the ground, longer ones are blocked) |

(Earlier chat notes called radio "mostly reaches". The rule gives "partly" because the band runs to 1 km. The owner can change the band or the rule.)

**Functions (`src/physics/`):** `lightBands()`, `groundOpacityAt(wavelengthM)` (linear interpolation on the log scale), `bandShareThrough(band)`, `bandVerdict(band)`, `verdictRow(bandName)` for the guess marker, `farInfraredStretch()`, `energyToWavelengthM(keV)` and `frequencyToWavelengthM(Hz)` for the telescope buttons, and `telescopeBands()` below.

**Telescope jump buttons (only those with a sourced range):**

| Telescope | Range | Source |
|---|---|---|
| Hubble | 115 to 2,500 nm | NASA Hubble overview |
| Chandra | 0.2 to 10 keV (ACIS), that is about 6.2 nm to 0.12 nm by λ = hc/E | Chandra specs page; the conversion is calculated here |
| Webb | 0.6 to 28 µm | NASA Webb FAQ |
| Planck | 27 GHz to 1 THz, that is about 11 mm to 0.3 mm by λ = c/f | ESA fact sheet; the conversion is calculated here |
| Roman | 0.48 to 2.3 µm | NASA WFI technical sheet |

Gaia, TESS and Euclid have no wavelength range in the source check, so they have no button until their chapters source one (a gap, recorded).

## Learner Controls

- **Part 1 (no control):** seven guesses, then Run.
- **Part 2 (the control):** a wavelength slider from 0.1 nm to 1 km, and a row of buttons that jump to each telescope's range (above). It changes the Part 2 picture only. A note beside it says: "Your guesses do not change the drawings or tables, but this slider does."

## Prediction Activity

One question: **"For each kind of light, how much of it do you think gets through the air to the ground?"** Seven choices, each "mostly reaches", "partly" or "mostly blocked". All seven must be chosen before Run is available. **Locked after Run** with: "Your prediction is locked while you try other settings. To change it, press Start over." **Start over** is always visible, greyed until a guess is chosen or a run has finished, and greyed while a run is playing. It clears the guesses, the run, the results and the tutor's progress.

**Guess marks (§14, "Predictions and the Real Results"):** in Picture 1, each guess is a **white ring** in the lane the learner chose, joined by a line to a prominent white **YOUR GUESS** box. It is only a marker (a verdict has no size), and the caption says so. It appears only once the real verdict beside it has been drawn. It shows the guess only; no "right", "wrong" or "matched" (the tutor marks them). The real result is a filled colour dot in its own lane.

## Experiment Behavior

### Introductory text (draft; no answers given, §12)

> **Opening hook (boxed callout).** *The most famous telescope ever built was sent above the sky for a reason a bigger mirror cannot fix.* Source line: NASA, "Why Have a Telescope in Space?"
>
> **The question.** Telescopes on mountains are cheaper and easier to repair. Why did astronomers spend billions to put some of them in space?
>
> **What you will do.** You will guess which kinds of light reach the ground. Then you will see NASA's picture of how much of each kind the air blocks, and slide along the whole spectrum to check any kind of light for yourself.
>
> **Light comes in more kinds than we can see.** Light travels as waves. The *wavelength* is the distance from the top of one wave to the top of the next. Your eyes can see only wavelengths from about 380 to 700 nanometres (a nanometre is a billionth of a metre): violet at the short end, red at the long end. Longer than red is *infrared* (you feel it as warmth), then *microwaves* (the kind a microwave oven uses) and *radio waves*. Shorter than violet is *ultraviolet* (the light that tans skin), then *X-rays* (the kind used for bones) and *gamma rays*. The Sun and the stars send out all of them.
>
> **A layer can be clear to one colour and not to another.** Tinted window glass lets sunlight in while blocking much of the heat and ultraviolet. A layer can treat different wavelengths differently. Earth's atmosphere is a layer too.
>
> **Some new words.** wavelength, band, atmosphere, absorb, opacity (how much of the light a layer blocks), infrared, ultraviolet, X-ray, gamma ray, microwave, radio wave. (All appear in "Words and formulas".)
>
> **Assumptions.** One picture for the whole atmosphere, at sea level, on a clear day; NASA's picture is an illustration and the numbers are approximate; only blocking by the air is shown.
>
> **Your predictions never change the real pictures or tables.** Your guesses are drawn on them in white and shown again beside the results. The slider in Part 2 does change the drawing in Part 2, and nothing else.

### Display (the Four Parts, §14)

Above Part 1: the introduction, "Want to know more?" and the collapsed "Words and formulas" box (no heading).

**Part 1, "Predict, then watch" (amber `#d97706`).** Lead: "Choose what you think happens to each kind of light, then press Run and watch NASA's picture fill in." The seven choices, Run, Start over, and **Picture 1** (below). The lead gives no answers.

**Part 2, "Now try it yourself" (pink `#be185d`).** Lead: "Slide along the spectrum and see how much of any kind of light the air blocks." The slider, the telescope buttons, and **Picture 2**.

**Part 3, "The results" (teal `#0f766e`).** Lead: "Here are the numbers behind the pictures, with a guide to reading them."

**Part 4, "The tutor" (blue `#0066cc`).** Lead: "Talk it through with the tutor."

**Parts 2, 3 and 4 appear as soon as the first Run has finished** (§14), with nothing hidden behind a second step.

### Picture 1: "Which kinds of light get through?" (drawn on Run)

A horizontal strip of the spectrum, seven labelled bands in order (gamma ray, X-ray, ultraviolet, visible, infrared, microwave, radio), the visible band drawn in its real colours and the rest in a neutral colour. Under each band, three labelled lanes: "Mostly reaches the ground", "Partly", "Mostly blocked". A filled dot in one lane per band is the real verdict. The "far infrared and sub-millimetre" stretch is a labelled grey mark between infrared and microwave, not a guessed band. White rings (the guess) join to YOUR GUESS boxes once the real dot is drawn. Bands fill in from left to right, one every second, over about 8 seconds; the playback speed never changes a verdict (§11).

### Picture 2: "How much of this wavelength does the air block?" (Part 2)

A graph of the traced curve: wavelength along the bottom (0.1 nm to 1 km, labelled with units), "How much of the light is blocked (0% to 100%)" up the side. The curve is filled and coloured by band, with every band labelled on the canvas. A marker follows the slider, with a label "At the ground: X% blocked" and a second panel on the right, "Above the atmosphere: 0% blocked, nothing in the way", drawn flat. The far-infrared stretch is labelled. The caption and "Where the real picture comes from" sit beneath.

### Captions (drafts, learner-facing, for approval)

**How to read Picture 1** *(shown once the picture has built up, each "look at" item shown only once its feature is drawn)*

> **What this picture is.** A map of seven kinds of light, from the longest waves (radio) to the shortest (gamma rays), showing whether each reaches the ground. It is NASA's picture of the air, reduced to a verdict for each kind. It is the same for every learner; your guesses do not change it.
>
> **What is drawn.**
> - **The strip across the top** is the spectrum. Each box is one kind of light. Only the visible box is in colour, because it is the only kind your eyes can see.
> - **The three rows** are the three possible answers. The row a coloured dot sits in is NASA's picture's verdict for that band.
> - **A filled coloured dot** is the real verdict. **A white ring joined to a YOUR GUESS box** is your guess. The ring only marks the row you chose; it has no size or position of its own.
> - **The grey mark between infrared and microwave** is a stretch ("far infrared and sub-millimetre", about 100 micrometres to 1 millimetre) that NASA's picture shows as fully blocked. It is not one of the seven you guessed.
> - **Units.** A nanometre (nm) is a billionth of a metre. A micrometre (µm) is a millionth of a metre. "Mostly reaches" means that at least 80% of that kind's wavelengths get through; "mostly blocked" means at most 20% do; "partly" is in between.
>
> **A worked moment.** For visible light (380 to 700 nanometres) the picture shows the dot in "Mostly reaches": across that range, NASA's picture shows between about 8% and 36% blocked. If your ring is in the same row as the dot, your guess and the picture agree; the tutor will go through all seven with you.
>
> **What to look for.**
> - **Look at:** the row the dot sits in for each band. **What it means:** that kind of light is (or is not) mostly getting through to the ground, on a clear day at sea level. **Why it matters:** a telescope on the ground can only see the kinds that get through.
> - **Look at:** your white ring next to the coloured dot, band by band. **What it means:** where your guess and NASA's picture sit side by side. **Why it matters:** it shows where your intuition was and was not already right. The tutor explains why.
> - **Look at:** the grey far-infrared mark. **What it means:** an extra stretch NASA's picture shows as blocked, between two of your bands. **Why it matters:** it shows that "infrared" and "microwave" are not separated by a clean line in the air's behaviour.

**Where the real picture comes from.** *Measured:* the air's blocking was measured by NASA, shown in NASA's published picture of atmospheric opacity (an illustration, approximate). *Calculated here:* each verdict is worked out from that picture by a rule (the share of each band's wavelengths that get through). *Imagined:* nothing, except your own white guesses.

**How to read Picture 2** *(drafted fully before the UI is built)*

> **What this picture is.** NASA's picture of how much of each wavelength the air blocks on the way down to the ground, drawn as a graph. You choose a wavelength with the slider and the picture marks it.
>
> **What is drawn.**
> - **The coloured, filled shape** is how much light is blocked at each wavelength: if the shape reaches the top (100%), none of that light reaches the ground; if it sits at the bottom (0%), all of it does.
> - **The labels along the bottom** are the seven kinds of light and the far-infrared stretch, so you can see where each begins.
> - **The marker** follows the slider. Beside it: "At the ground: X% blocked".
> - **The panel on the right** shows the same wavelength above the atmosphere: 0% blocked, because there is nothing in the way.
> - **The telescope buttons** jump to the wavelengths that Hubble, Chandra, Webb, Planck and Roman look at.
> - **Units.** nm = a billionth of a metre; µm = a millionth of a metre; mm = a thousandth of a metre; km = a thousand metres. 100% blocked means none gets through.
>
> **A worked moment.** Press the Webb button. Webb sees from 0.6 to 28 micrometres. The marker shows how much the air blocks at one wavelength in that range, for example at 2 micrometres (look at the number beside the marker). Above the air, the same wavelength is not blocked at all.
>
> **What to look for.**
> - **Look at:** the marker for each telescope button. **What it means:** how much of that telescope's light the air would block if it were on the ground. **Why it matters:** the more that is blocked, the stronger the reason to fly.
> - **Look at:** the right-hand panel. **What it means:** nothing blocks any wavelength above the air. **Why it matters:** this is why a telescope in space can see every kind of light.
> - **Look at:** the narrow gaps in the infrared part of the shape. **What it means:** a few wavelengths of infrared get through, between stretches that do not. **Why it matters:** this is why some ground telescopes can still do some infrared work, while others need space.

**Where the real picture comes from.** *Measured:* NASA's published picture of atmospheric opacity. *Calculated here:* the numbers on the graph are read from NASA's picture (131 points, smoothed, approximate). The telescope ranges are from each mission's official pages (the Chandra and Planck ranges are converted here from energy and frequency to wavelength). *Imagined:* nothing; "above the atmosphere" is a stated fact, not a measurement.

## Results Display (Part 3; the reading guide, §14 "Reading the Results")

1. **A check-up table, near the top.** The reference is NASA's picture. Rows are the seven bands, plus the far-infrared stretch (labelled "not guessed"). Columns: *band; range used; how much of it gets through (share); the verdict.* No "healthy" or cut-off words; the verdict is the rule's.
2. **A note under the table, headed "What this table tells us".** For each row: what it is, what it means with the real numbers, and why it matters, plain words. It must say how sure the numbers are (approximate, from an illustration, one clear day).
3. **A second table, for the telescopes:** *telescope; range it sees; how much of that range gets through on the ground.* It is for the five telescopes with a sourced range (Hubble, Chandra, Webb, Planck, Roman). Its note says the same: it follows no control but the slider and shows the real chart's values only.
4. **The learner's predictions, shown beside the results:** one line per band, the guess and the table row where its verdict appears, with a small tag on that row. Guess only; no "matched" or "right".
5. A closing line: "The slider shows NASA's picture at the wavelength you choose. It does not say what the air is like on any particular day."

All numbers come from the physics module, tested; the interface only displays them (§9).

## Expected Observations

Visible light mostly gets through (with some blur); X-rays, ultraviolet and gamma rays are mostly blocked; infrared, microwaves and long radio waves are partly blocked in stretches; above the air, nothing is blocked. **The verdicts above come from the rule on the traced curve and are checked by tests.**

## Expected Learner Understanding

The atmosphere is a filter: clear to some kinds of light, dark to others, patchy to others. To see the blocked kinds, the instrument must go above it.

## New Concepts Introduced

Wavelength, band, atmospheric absorption, opacity, "above the atmosphere".

## Relationship to Previous Experiments

Independent of the earlier groups; it follows the Welcome page. Later chapters in this group rely on it.

## Relationship to Later Experiments

Chandra (X-rays), Hubble (ultraviolet to near-infrared), Webb (infrared) and Planck (microwaves) each name their band and link back here. The "Seen by" panel on existing experiments points to these chapters.

## Required Physics Tests (`src/physics/`)

1. Traced table: 131 rows; log wavelengths ascending in steps of 0.1 from −10 to 3; every opacity between 0 and 1; opacity is 1 (within 0.01) at 0.1 nm, 10 nm and 100 µm, and under 0.02 at 10 cm.
2. Bands: seven bands in order from gamma ray to radio; ranges positive, contiguous (no gap or overlap) except gamma rays, which have only an upper limit; the boundaries are exactly the ones in the table above.
3. `groundOpacityAt`: returns the traced value at a grid point; interpolates between grid points; clamps outside 0.1 nm to 1 km.
4. `bandShareThrough` and `bandVerdict`: the expected verdict for each of the seven bands (gamma by source text); the rule thresholds (0.8 and 0.2) behave as stated at their edges.
5. The far-infrared stretch lies between 100 µm and 1 mm and is at least 99% blocked at its centre.
6. Telescope bands: Chandra's 0.2 to 10 keV gives about 6.2 nm to 0.124 nm; Planck's 27 GHz to 1 THz gives about 11.1 mm to 0.3 mm; Hubble, Webb and Roman ranges are as sourced; each is inside the chart's range except where stated.
7. Above the atmosphere, opacity is 0 for every wavelength.
8. **Guesses never change results:** the verdicts, shares, tables and curve are identical for any two different sets of guesses.
9. Guess markers: each choice maps to its lane; different choices give different markers (deterministic).
10. A deliberate-break check (as in earlier experiments): changing one table value or one threshold fails at least one test.

## AI Tutor Behavior (§12, §13; the sequence, drafts for approval)

1. **Observe.** "Look at Picture 1. For which bands does your white ring sit in a different row from the coloured dot?" (points to the marks by name).
2. **Compare.** "Which result surprised you most, and what did you expect?" The tutor asks before it explains.
3. **Explain (after the learner has answered).**
   - Marks each guess against the real verdict, one by one, kindly.
   - Why the air treats kinds of light differently, in plain words: air is made of molecules and atoms that each take in particular wavelengths and let others pass, the way tinted glass takes in some and not others. It will say that visible light mostly passes, and that X-rays and ultraviolet are taken in high above the ground (NASA and Chandra pages), without inventing a height.
   - Daily-life comparison: tinted window glass, as approved.
   - Why the groups telescope in this chapter go to space: Chandra for X-rays; Hubble for ultraviolet (NASA's "Why Have a Telescope in Space?"). Webb and Planck are named, with their bands, as what the next chapters study.
   - Two further reasons NASA gives, not modelled: air blurs images, and city lights make the sky bright.
4. **How sure are we?** The numbers are read from NASA's picture of one clear day at sea level; real days vary. The picture is an illustration and approximate.
5. **Where next?** Hubble (Chapter 1).

The tutor never invents physics and does not contradict the module.

## Links ("Want to know more?"), all fetched and read on 2026-12-20 through a summarising tool; re-check before approval

- NASA, "Why Have a Telescope in Space?" (science.nasa.gov/mission/hubble/overview/why-have-a-telescope-in-space/)
- NASA Earth Observatory, absorption bands and atmospheric windows (science.nasa.gov/earth/earth-observatory/remote-sensing)
- NASA Goddard, "Imagine the Universe", observatories across the spectrum (imagine.gsfc.nasa.gov/science/toolbox/emspectrum_observatories1.html; an old page, updated 2014)
- NASA, the electromagnetic spectrum (science.nasa.gov/ems/)
- Chandra, "Chandra 101" (chandra.harvard.edu/edu/chandra101.html)
- Chandra, "X-ray absorption" (chandra.harvard.edu/xray_astro/absorption.html)
- NASA, "Webb's Orbit" (science.nasa.gov/mission/webb/orbit/; updated 30 April 2025), added 2026-12-21: why Webb sits at L2. Read 2026-12-21 through a summarising tool.
- ESA, "L2, the second Lagrangian Point" (esa.int/Science_Exploration/Space_Science/Herschel/L2_the_second_Lagrangian_Point; published 2003, facts unchanged), added 2026-12-21: where L2 is. Read 2026-12-21 through a summarising tool.

**Gaps (§29 3(c), searched 2026-12-20):** no official page was found that ties infrared blocking to water vapour; the introduction does not claim it. No numeric dataset for atmospheric opacity exists. The Wikimedia vector's NASA original was not read.

## Words and formulas (collapsed box)

wavelength, band, **L2, Lagrange point (added 2026-12-21)**, atmosphere, absorb, opacity, infrared, ultraviolet, X-ray, gamma ray, microwave, radio wave, nanometre, micrometre, "share that gets through". **Formulas, with a worked example from the page's own numbers:** wavelength from energy, λ = hc/E, used for Chandra's buttons (1.24 ÷ 0.2 keV ≈ 6.2 nm; the constant 1.24 keV·nm is `hc`, stated as such and checked in the tests); wavelength from frequency, λ = c/f, used for Planck's (300 mm·GHz ÷ 27 GHz ≈ 11 mm).

## Images

- **Picture 1 and Picture 2 are drawn by us** (SVG). They are credited "Opacity values read from NASA's chart of atmospheric opacity". The Wikimedia copy is not shown (owner's decision 2).
- No photograph is planned. Any later picture needs its terms read and the owner's approval.

## Decisions Needing Human Review (what is still open)

1. **The verdict rule** (share of the band below 50% opacity; 0.8 and 0.2 thresholds). Approve or change. It is a design choice, not a published scale.
2. **Radio is "partly"** under the rule, because the band runs to 1 km. Keep, or narrow the radio band (for example to 1 m to 10 m)?
3. **The far-infrared stretch** appears labelled but is not a guessed band **[as recommended]**; confirm.
4. **One set of band boundaries** (the table above) **[as recommended]**; confirm.
5. **Telescope buttons** limited to Hubble, Chandra, Webb, Planck and Roman, because Gaia, TESS and Euclid have no sourced wavelength range yet.
6. **The hook** and the opening sentence of the introduction (draft above).
7. **Whether the slider's "At the ground" number** should appear as "% blocked" (as drawn) or "% gets through" (the reverse); the source says "opacity", so "% blocked" is used.

## Success Criteria

Physics tests and render tests pass; `tsc --noEmit -p tsconfig.app.json`, `npm run build` and the full suite pass; the page is checked in a browser (§28.4); the owner has reviewed the wording and the finished page.

## Explicit Exclusions

Heights and altitudes; blur and light pollution as models; telescope mirrors, resolution, redshift, the microwave background, orbits; any claim that a guess is right or wrong before the tutor.

## Build order once approved (the one-step rule, §6)

1. Physics module and tests; **stop**. 2. Basic UI (Picture 1, Part 1); **stop**. 3. Guess marks and Start over; **stop**. 4. Part 2 (slider, Picture 2); **stop**. 5. Results with the reading guide; **stop**. 6. Tutor; **stop**. 7. Complete-flow check and browser review; **stop**. Registration in `src/App.tsx` (the new group `Our Eyes in Space`, placed second in `groupOrder`, chapters appended to the end of `chapters` so saved progress is not disturbed) happens in step 2.

## Implementation Notes

**Build step 1 (2026-12-20): physics module and tests. Not committed.** `src/physics/whyGoToSpace.ts` (the 131-value traced curve, `groundOpacityAt`, `aboveAtmosphereOpacity`, the seven bands, the far-infrared stretch, `rangeShareThrough`, `bandShareThrough`, `bandVerdict`, the guess-marker helpers, `energyToWavelengthM`, `frequencyToWavelengthM`, the five telescope bands) and `src/physics/whyGoToSpace.test.ts` (29 tests). Results of the rule on the traced curve: gamma ray, X-ray and ultraviolet mostly blocked (shares 0, 0, 0.004); visible mostly reaches (1.000); infrared 0.349, microwave 0.614 and radio 0.417, all "partly". Telescope shares on the ground: Hubble 0.489, Chandra 0, Webb 0.490, Planck 0.036, Roman 0.801.

**Correction to Required Physics Test 2:** the bands are contiguous except that the far-infrared stretch (100 µm to 1 mm) lies between infrared and microwave by design, and gamma rays have no lower limit. The test says so.

**Deliberate-break check (test 10):** four deliberate breaks were each caught (a first-row table value, a visible-range value and a far-infrared value in the curve; the 0.2 threshold; a band boundary; the 0.5 opacity threshold). An earlier first attempt at breaking a table value did nothing (the edit did not apply) and was redone.

**Checked:** the new test file (29 passed); the full suite (250 files, 7,415 tests passed); `tsc --noEmit -p tsconfig.app.json`; `npm run build` (the chunk-size warning is the same one the build already gives).

**Not checked:** no UI exists yet; the traced curve has not been compared with NASA's original image (only with the Wikimedia vector); the curve values were read through a script from the vector file's coordinates.

**Build step 2 (2026-12-20): basic UI. Not committed.** New: `src/components/WhyGoToSpaceExperiment.tsx` (title, hook, introduction, Words box, "Want to know more?", Part 1 with seven guesses, Run, Start over, the stage line, Picture 1 and its caption), `WhyGoToSpacePictures.tsx` (Picture 1 and `pictureOneCaption`), `WhyGoToSpaceWordsBox.tsx`, `WhyGoToSpaceExperiment.test.tsx` (25 render tests). Changed: `src/App.tsx` (the group "Our Eyes in Space" second in `groupOrder`, a draft group overview, a draft chapter summary built from the physics module's numbers, and the chapter appended at the end of `chapters` so saved progress is undisturbed); `src/physics/whyGoToSpace.ts` gained `bandOpacityRange()` (30 physics tests now).

**Where this step differs from the spec, for the owner to decide:**
1. **Links are split around the run.** Before the run the page lists only two neutral NASA pages (Anatomy of an Electromagnetic Wave; Visible Light). The six pages that say what the air does to light (NASA "Why Have a Telescope in Space?", Earth Observatory, Goddard, NASA spectrum, Chandra 101, Chandra absorption) and the "no official page on water vapour" note appear only after the run, because they would give away the answers (§12; Evidence 3 did the same). The spec had listed them together.
2. **Picture 1's strip runs from gamma rays (left) to radio (right)**, as the spec's Picture 1 description says; the spec's caption draft said "from the longest waves (radio)" first. The caption now says shortest on the left.
3. **The worked moment's numbers come from the module:** visible light is blocked between about 8% and 46% (the spec's 8% to 36% was read at grid points; the interpolated value at the 380 nm edge is 46%).
4. **The worked moment no longer says that a ring in the same row "agrees" with the dot**, because the guess mark must not say matched or right (§14); the tutor marks guesses.
5. **The far-infrared mark is drawn at stage 6**, with microwaves; its caption item and bullet appear at the same stage.
6. A **temporary dashed "Build note"** appears after the run, saying that Parts 2 to 4 are built in the next steps. It must be removed when they are.
7. The Welcome page has no teaser for the new group yet (its wording is the owner's to approve).

**Checked:** 25 new render tests; the full suite (251 files, 7,441 tests passed); `tsc --noEmit -p tsconfig.app.json`; `npm run build`. **In Chrome (localhost:5199):** the group appears second in the sidebar with its overview; the page renders; seven guesses, Run, a full 8-second run, seven verdict dots and seven YOUR GUESS boxes; Start over resets everything. Two layout faults were found by eye and fixed (white lines crossing the percentage text; a cramped far-infrared label). **Not checked:** narrow widths, dark mode, other browsers, the other guess combinations by eye, the full caption's last paragraphs, a real learner.

**Build step 4 (2026-12-20): Part 2, the wavelength slider and Picture 2. Not committed.** (The owner said "go ahead" after step 2; step 3, the guess marks and Start over, was already built inside step 2, so the work went straight to Part 2.) `WhyGoToSpacePictures.tsx` gained `PictureTwo`, `pictureTwoCaption`, `readoutLines` and `telescopeLine`; `WhyGoToSpaceExperiment.tsx` gained Part 2 (pink heading and lead, the slider, five telescope buttons, a readout, Picture 2, its caption and the "trial values" line), shown as soon as the first run has finished; `src/physics/whyGoToSpace.ts` gained `bandAtWavelength()`. 33 physics tests and 37 render tests in all.

**What Part 2 does.** A slider from 0.1 nm to 1 km on a log scale (default about 550 nm), and buttons for Hubble, Chandra, Webb, Planck and Roman that put the marker in the middle (on the log scale) of that telescope's range and draw its range as a pink dashed box. Picture 2 draws NASA's traced curve as a filled shape coloured by band, band labels along the axis (the far-infrared stretch labelled; gamma rays noted as off the chart), a pink marker that follows the slider with the label "At the ground: X% blocked", and a right-hand panel "Above the atmosphere" fixed at 0% (labelled a stated fact). Moving the slider clears the telescope choice. Nothing in Part 2 uses white: it carries no guess.

**Differences from the spec, for the owner to decide:**
1. Part 2 has one pink "trial values" line under the picture, and the note beside the controls says "Your guesses do not change the drawing or any table, but this setting does". The spec asked for the second note only where a comparison table exists, so it is not repeated there.
2. The vertical axis title is rotated and reads "How much of the light is blocked".
3. The Chandra and Planck buttons jump to the middle of their ranges on the log scale (0.877 nm and 1.82 mm), not to a typical wavelength.
4. The temporary "Build note" now says only Parts 3 and 4 are still to be built.

**Checked:** the full suite (251 files, 7,456 tests); `tsc --noEmit -p tsconfig.app.json`; `npm run build`. **In Chrome (localhost:5199):** Part 2 appears after the run; the slider moves the marker and updates the readout; each of the five telescope buttons sets the marker, the readout and the dashed range box; the right-hand panel stays at 0%; four layout faults were found by eye and fixed (the vertical title overlapping the 50% label, a clipped "100%", dead space under the picture, a long gamma-ray note). **Not checked:** narrow widths, dark mode, other browsers, touch use of the slider, the end of the Picture 2 caption on screen, a real learner.

**Build step 5 (2026-12-20): Part 3, the results with the reading guide. Not committed.** New `src/components/WhyGoToSpaceResults.tsx` (Part 3, teal), shown as soon as the first run has finished, after Part 2. It has: the lead; a "Where this stands (as of December 2026)" box (what is well established, that the numbers are an illustration and approximate, what was not checked); "Your predictions, beside the results" (one line per band, the guess only, "They are not marked here"); a "How to read these results" paragraph; **Table 1** (eight rows: the seven bands and the far-infrared stretch, marked not one of the seven guesses; columns kind of light, range used, share that gets through, verdict by the page's rule, a plain reading; each guess shown as a bracketed tag on its row) and its note; **Table 2** (the five telescopes: range and the share that would get through on the ground) and its note; a closing line. Each note is "What this table tells us" with what it is, what it means (real numbers; a worked calculation for infrared: 2.15 steps of ten, 0.75 of a step gets through, 0.75 ÷ 2.15 ≈ 35%), why it matters and how sure the numbers are. Physics module: `resultRows()`, `bandSpanDecades()`, `verdictMarginPoints()`, `telescopeRows()`, `guessLines()` (41 physics tests); 47 render tests.

**For the owner to decide:**
1. The check-up's reference is NASA's picture itself, so its "How to read it" column gives the share and the rule's verdict, not "close" or "weak". There is no accepted range for a share, and the note says the rule is made for this page.
2. Table 2 has no verdict column (the spec asked for none), and Roman's share (80%) is within 1 point of the rule's 80% line, so its note says it could move either way. A test keeps that claim true.
3. The "Where this stands" box says the pages were read "through a tool that summarises pages". That is accurate but is a development detail; say if it should go.
4. The spec's optional "Published value" comparison table for the slider was not added (the slider only moves a marker, as the spec's own rule says).
5. The temporary "Build note" now says only Part 4 is still to be built.

**Checked:** the full suite; `tsc --noEmit -p tsconfig.app.json`; `npm run build`. **In Chrome (localhost:5199):** after a run, Part 3 appears with its lead, the "Where this stands" box, the predictions block, Table 1 (guess tags on the right rows) and Table 2. **Not checked:** the notes under each table on screen, narrow widths, dark mode, other browsers, a real learner.

**Build step 6 (2026-12-20): Part 4, the tutor. Not committed.** New `src/components/WhyGoToSpaceTutor.tsx`; `WhyGoToSpaceExperiment.tsx` now shows Part 4 (blue heading, lead, the tutor) as soon as the first run has finished and passes `onTutorComplete`, and the temporary "Build note" is removed. Physics module: `guessResults()` and `guessesMatchedCount()` (44 physics tests); 57 render tests in all.

**The sequence.** Two typed questions, one at a time, each needing a few words before "Continue": (1) observe Pictures 1 and 2 (which kinds of light are in which row; what the shape does as the marker moves); (2) compare, naming the white rings, the YOUR GUESS boxes and Table 1's bracketed guesses, and saying that nothing is marked yet. Then the explanation, which marks the seven guesses one by one ("matched" or "did not match") with a count from the module, and six points: (1) what the air does, in one picture, with the tinted-window comparison and Table 1's shares; (2) what takes the light in (NASA's "absorption bands"; about 95 percent of UV-B taken in by ozone; an X-ray meets as many atoms as in a 5-metre wall of concrete; the pages read do not say which gas takes in which infrared, so none is claimed); (3) what it means for each telescope (Table 2's shares for Chandra, Planck, Hubble and Webb, and the infrared dips); (4) two more reasons not shown (blur, city lights); (5) how sure we are (an illustration; infrared is 15 points from a verdict line; no height axis); (6) where next (Hubble). The chapter summary in `App.tsx` shows after the explanation.

**For the owner to decide:**
1. The spec had listed tutor points 1 to 5; this draft has two questions and six explanation points (the spec's "Explain" was split into points 1 to 4).
2. Point 2 gives two sourced facts (ozone and UV-B; the concrete wall for X-rays) and says plainly that no page read ties a gas to the infrared. Say if the mechanism should be kept shorter.
3. Point 3 names Roman nowhere (its share, 80%, is on the rule's line and sits in Table 2 only); Gaia, TESS and Euclid are not in Table 2 because they have no sourced wavelength range yet.
4. The summary's "long radio waves (42 percent of the radio band...)" wording is a draft.

**Checked:** the full suite; `tsc --noEmit -p tsconfig.app.json`; `npm run build`. **In Chrome (localhost:5199):** Part 4 appears after the run with no marking early; the Continue button needs a reply; two replies reach the explanation, which marks 4 of 7 for the test guesses (gamma, X-ray, visible and infrared matched; ultraviolet, microwave and radio did not), and the chapter summary then appears. **Not checked:** the rest of the explanation's points on screen, narrow widths, dark mode, other browsers, a real learner.

**Build step 7 (2026-12-20): complete-flow check and review against this specification. Not committed.**

**Added in this step.** Three complete-flow tests in `WhyGoToSpaceExperiment.test.tsx` (61 render tests in all): all 2,187 sets of guesses give a match count from 0 to 7 and every count occurs; Picture 1 and the tutor's explanation render without error, with the right count, for every third set; the real verdict dots, and every number in Part 3, are the same whichever guesses are made (only the guess tags differ). **A speed fix found by the first attempt of that test:** each render recomputed every band share (2,000 samples per band) in about 20 ms, which would also have re-run on every move of the slider, so the module now works out each share, each opacity range and the results rows once and keeps them (the values never change; 44 physics tests unchanged and passing).

**Checked in Chrome (localhost:5199):** the Welcome page lists "Our Eyes in Space, 1 experiment" (with no teaser line, see below) and has no error; the sidebar shows the group second; Next from Relativity 11 goes to "Why Go to Space?", Next from it goes to Gravity 1, and Previous returns; a full run, both tutor replies and the explanation save progress under position 89 (the end of the list) with every earlier entry untouched; the page has no horizontal overflow; the two tables sit in a horizontally scrolling wrapper.

**Review against the specification (every item built, except where noted):**

| Spec item | Status |
|---|---|
| Learning objective, three points | Built: the tutor and the chapter summary cover all three |
| Part 1: seven guesses, one Run, locked after Run, Start over always visible, greyed until needed | Built and seen working |
| Picture 1: strip, three lanes, cyan dots, white rings with YOUR GUESS boxes drawn only after the dot, far-infrared mark, legend, about 8 s, speed never changes a verdict | Built |
| Part 2: wavelength slider, five telescope buttons, Picture 2 with marker, right-hand panel, caption, trial-values line, shown after the first run | Built |
| Part 3: check-up table, a note under each table, predictions beside the results, closing line | Built (the optional "published value" table for the slider was left out, by the spec's own rule) |
| Part 4: observe, compare, explain; guesses marked only in the explanation; how sure we are; where next | Built |
| Parts 2 to 4 appear after the first run | Built |
| Introduction: hook, question, what you will do, kinds of light, tinted-window comparison, new words, assumptions, "predictions never change the real pictures" | Built |
| "Want to know more?" and "Words and formulas" above Part 1 | Built (links split around the run, see step 2) |
| A caption on every picture with three-part "what to look for", "where the real picture comes from", units, a worked moment | Built |
| Required physics tests 1 to 10 | Built and passing (44 tests, with the deliberate-break check done in step 1) |
| Explicit exclusions (no heights, no blur model, no mirrors, no redshift) | Kept |
| "Seen by" panel on existing experiments | Not part of this chapter (Phase D) |
| Group teaser on the Welcome page | **Not built**: its wording is the owner's to approve |
| `docs/DEVELOPMENT-STATE.md`, the status tables, `CLAUDE.md` §27 | **Not updated**: wait for the owner's approval |

**Known limits, for the owner to decide:**
1. **Pictures on a phone.** The two pictures scale to the page width, so at about 375 px wide their smallest labels would be about 3.7 px, too small to read. Other experiments' pictures do the same. The tables scroll sideways. A fix would be to let the pictures scroll sideways below a minimum width.
2. **Not checked at all:** dark mode, other browsers, touch use of the slider, a real learner. The screenshot tool did not follow a resized window, so narrow widths were checked by measurement only.
3. **The wording is still a draft** for the owner's line-by-line approval (§28.1): the hook, the introduction, the words box, both captions, the results guide, the tutor, the group overview, the chapter summary and "What's next".
4. **Source gaps (§29 3(c)), unchanged:** no official numeric opacity table; no official page tying infrared absorption to a gas; the traced curve was not compared with NASA's original image; every page was read through a summarising tool, so exact quotations (UV-B 95 percent; the 5-metre concrete wall; "absorption bands") must be re-checked against the pages before approval.

**Owner's correction (2026-12-21, after reviewing step 7): "the tutor offers only 2 questions and not 3. the field guide is not there".** Both were gaps in this specification, which had drafted a two-question tutor (observe, compare) and no field guide. Every other experiment has three tutor questions and, from the Gravity 7 standard (2026-11-28), a field guide after the tutor's explanation. Fixed in this pass. Not committed.

**The third question (conceptual).** After the observe and compare questions, and before any marking: "Suppose you built a much bigger X-ray telescope, with a mirror far larger than any built so far, and stood it on the ground. Would that fix the problem for X-rays? Tell me why you think so." It follows the hook's own claim ("a reason a bigger mirror cannot fix"). The explanation now has seven points: it marks the guesses, then (1) what the air does, (2) what takes the light in, (3) what it means for the eight telescopes, (4) **about the question you were asked** (a bigger mirror gathers more of the light that arrives; Table 1 shows 0% of the X-ray range gets through, so it would gather more of almost nothing; for visible light, where 100% gets through, a bigger mirror does help, and how much is the next chapter's question), (5) two more reasons (blur, city lights), (6) how sure we are, (7) where next. Part 4's lead now says three questions.

**All eight telescopes now have a sourced wavelength range** (the sourcing was done on 2026-12-21, see `01-source-check.md`): Gaia 330 to 1,050 nm (ESA); TESS 600 to 1,000 nm (NASA HEASARC); Euclid 550 to 2,000 nm (the visible camera's 550 to 900 nm joined to the near-infrared instrument's 900 to 2,000 nm, ESA, 2 February 2023). So Part 2 now has eight buttons (in launch order: Hubble, Chandra, Planck, Gaia, TESS, Webb, Euclid, Roman) and Table 2 has eight rows. **A consequence the owner should see:** the shares for TESS (100%), Gaia (90%), Euclid (87%) and Roman (80%) are high, so the air's blocking does not explain on its own why they fly. Table 2's note, the tutor's point 3 and the field guide now say so plainly (NASA's page on Hubble names other reasons: blur and city lights), and leave "what each was built to do" to its own chapter.

**The field guide** (`WhyGoToSpaceFieldGuide.tsx`, after the tutor's explanation; six sections in the style of the other guides, each with "Go deeper" links, and a "Where this guide comes from" note): (1) **the spectrum, end to end (try it)**: a wavelength slider that gives the frequency and the energy of the light, a table of the seven kinds with what NASA's pages say about each; (2) **what the ground can still do**, kind by kind, from NASA's pages (radio and rain, microwaves through clouds, infrared on high dry sites, visible with blur, UV and X-rays need space, gamma rays and the atmosphere as a detector); (3) **where the eight telescopes look**: Picture 3, all eight ranges under a copy of NASA's curve, with a full caption; (4) **the eight eyes at a glance**: a table of launch, place, mirror, range and status for each telescope, as of 21 December 2026, with a source per telescope and the facts not found; (5) **more than one reason to fly**; (6) **next**. Physics module: `TELESCOPE_FACTS`, `wavelengthToFrequencyHz()`, `wavelengthToEnergyEV()`, the three new ranges and the reordering by launch date (52 physics tests); 77 render tests in all. **No photograph is used** (no NASA or ESA picture's terms have been read yet); the telescope chapters will add credited pictures.

**Checked in Chrome:** three questions then the explanation (the third question appears on the third reply); the field guide, the converter (550 nm gives 545 THz and 2.25 eV, and two display faults at the extremes found and fixed), and Picture 3 with all eight bars. **Not checked:** the other guide sections on screen, narrow widths, dark mode, other browsers, a real learner. **Open (source):** Planck's exact switch-off date was not confirmed on a page read; Euclid's filter edges disagree within one ESA page (only the combined range is used); every page was read through a summarising tool.

## Owner's addition (2026-12-21): the introduction names the eight telescopes and explains L2

**Request.** The owner asked for brief content in the introduction on the telescopes the group will deal with, their locations and ranges, and what L2 is. After a proposal, the owner approved the wording ("approved"), chose the table form, and then asked for two additions: a sentence saying that L2 is one of five Lagrange points, and the table of all five. Built in one step.

**Where it sits.** After "A layer can treat different colours differently" and before "Some new words", still above Part 1 and with no Part heading. The "Some new words" line now names L2 and Lagrange point.

**1. "Meet the eight space telescopes"** (a table, three columns: telescope; looks mostly at; where it is). Launch order. The kinds of light are in words only and the table carries no wavelength numbers and no statement about what the air does (§12); exact ranges stay in the field guide and Picture 3. Rows (data in `TELESCOPE_INTRO_ROWS`): Hubble, ultraviolet, visible light and near-infrared, low Earth orbit about 480 km up; Chandra, X-rays, a long oval orbit 10,000 to 140,000 km out; Planck, microwaves, around L2 (finished 2013); Gaia, visible light, around L2 then a retirement orbit (finished 2025); TESS, red light and near-infrared, a high Earth orbit with two laps per Moon orbit; Webb, infrared, around L2; Euclid, visible light and near-infrared, around L2; Roman, visible light and near-infrared, reached L2 on 8 December 2026. The places repeat `TELESCOPE_FACTS`; a test checks that the same eight telescopes appear and that exactly five are at L2.

**2. "What is L2?"** L2 is about 1.5 million km from Earth, directly behind Earth as seen from the Sun, about four times as far as the Moon. The pull of the Sun and Earth together balances so that a craft goes round the Sun in step with Earth and stays the same distance behind us. It never passes into Earth's shadow; the Sun, Earth and Moon lie in one direction so one shield blocks all three; it is not perfectly steady, so telescopes there use small thrusts. Five of the eight are at L2. The paragraph gives only "balance of pulls" and no step-by-step reason, because neither agency page gives one.

**3. "L2 is one of five such spots, called Lagrange points"** and a small table of L1 to L5 (data in `LAGRANGE_POINTS`) with a "Where this comes from" column. Note under it: read 21 December 2026; neither agency page explains step by step why the balance matches Earth's year; Webb goes round L2 and does not sit exactly on it.

**Source status (read 2026-12-21, through a summarising tool).**

| Statement | Source | Status |
|---|---|---|
| L2 is 1.5 million km from Earth, directly "behind" Earth as seen from the Sun, about four times as far as the Moon | ESA, "L2, the second Lagrangian Point" (2003) | Read |
| A craft there "orbits the Sun at the same rate as the Earth"; no Earth-shadow heating and cooling | ESA, same page | Read |
| The combined gravity of Sun and Earth balances, so Webb "keeps up with the Earth"; Sun, Earth and Moon in one direction so one sunshield blocks them; Webb orbits around L2; the points are metastable and need small thrusts; L1 is 1.5 million km towards the Sun | NASA, "Webb's Orbit" (updated 30 April 2025) | Read |
| L3 on the far side of the Sun; L4 and L5 60 degrees ahead of and behind Earth and stable; SOHO at L1 | This page's own standard-physics explanation | Not from a page read; marked so in the table |
| A runner keeping pace beside you (Words box) | This page's own comparison | Not from a source |

**Gaps (§29 3(c)).** No page read gives a step-by-step reason why the balance of pulls matches Earth's year (both agencies only state it). ESA's Gaia and Euclid orbit pages returned 404 on 2026-12-21 (ESA appears to have changed its addresses; its L2 page names a new address, `esa.int/articles/about-us/directorates/science/l2-the-second-lagrangian-point`, which was not fetched). NASA's "What is a Lagrange Point?" was read but not linked: it still calls Webb a "future home" and gives no L2 distance. ESA's L2 page is dated 2003.

**Field guide changes.** Section 4's L2 sentence now points back to the introduction. The "Where this guide comes from" note no longer says the L2 idea has no source; it says the L2 facts come from the two pages and that the other four Lagrange points are this page's own explanation.

**Tests added.** Physics (4): same eight telescopes as `TELESCOPE_FACTS` in launch order; five at L2 and each agreeing with the facts; kinds of light with no digit and no word about the air; five Lagrange points in order, each with a source line. Render (2): the telescope table and its position before "Some new words" with no nanometre figure; the L2 paragraph, the five-point table, the unsourced marking, and both links.

**Checked.** Type check clean; 135 tests in the two files pass. **Not checked:** the full suite and `npm run build`; the page in a browser; narrow widths. The links were read once through a summarising tool.

## Narrow-screen check and the swipe hint (2026-12-21)

**Checked in Chrome at about 500 pixels wide** (the L2 addition): the order of the new blocks, both tables (8 and 5 rows), both links (new tab), the Words-box entries, no sideways scroll of the page, no script error. **Found:** each new table scrolls sideways inside its own box, and with nothing to show that, the right-hand columns were cut off ("Where it is", "Used for", and the "Where this comes from" column that marks what is not from a source). **Fix (owner asked for the hint):** a small grey line under each of the two tables: "On a narrow screen, slide the table sideways to see all its columns." One test added (two hints, one under each table); 80 tests pass in the render file, type check clean; looked at again in Chrome. Older tables elsewhere in the project were not checked for the same problem. **Not checked:** dark mode, other browsers, the page at desktop width in this pass.

