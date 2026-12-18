# Draft wording: Black Holes Experiment 10, opening hook and field guide ("the Hawking Radiation field guide")
Date: 2026-12-18 | Status: **BUILT on 2026-12-18 on the owner's standing "approve all defaults" (Step 10 instructions of 2026-12-15). APPROVED by the owner on 2026-12-18 ("wordings approved. update specs and commit").** Step 10 of the clean-up plan, the tenth of the Black Holes group's eleven numbered experiments (Black Holes 11 follows).

## 1. The opening hook (introduction)
**Placement:** a callout above "The question", amber bar, before any definition. **Heading:** "Black holes are predicted to fade away in a burst of radiation. No one has ever seen it happen."
**Text:** NASA's black-hole FAQ says black holes "should very, very slowly lose mass through radiation" and that one "eventually evaporates completely in a burst of radiation". But the small black holes that would end that way are still only a guess: NASA's Roman Space Telescope page says this class "has so far eluded detection", and Hawking himself said of the search for mini black holes of this kind: "People have searched for mini black holes of this mass, but have so far, not found any." Then: what does the idea say and how far can we trust it? Guess first.
**Spoiler rule (§12):** nothing about which black holes are hotter, which way a 10-Sun black hole's mass goes or how the lifetime depends on mass; a render test checks "hotter", "colder", "gains", "cube", "microwave", "temperature" and "2.725" are absent. **Flagged for the owner:** the hook says black holes are predicted to lose mass, which the introduction's question already raises; it could nudge a learner toward "losing" on guess 2.
**Hooks rejected on the way:** Hawking's abstract line about "about 1 million 1 Mton hydrogen bombs" in the last 0.1 s, and his lecture's "x-rays and gamma rays" for a mountain-mass black hole, because each implies that small black holes are hot (guess 1).
**Sources:** NASA's FAQ (raw HTML), NASA's Roman page (7 May 2024), Hawking's 2008 lecture "Into a Black Hole" (Stephen Hawking Estate, through a helper that summarises).

## 2. What the field guide adds and what it leaves alone
- **Adds** "The Hawking Radiation field guide" at the end of the tutor's explanation (after point 10), seven sections. **Leaves alone:** Parts 1 to 3, the Words box, the lab-analogue box, the real-things block, the link lists, tutor points 1 to 10 and every earlier number.
- **Our own picture** "What would a black hole's glow look like?": log-log chart of the wavelength whose photon carries the energy k × T (h c ÷ k T, from the page's temperature) against mass (10¹¹ to 10⁴¹ kg), a straight line at 8π² (about 79) horizon radii at every mass, with shaded bands (gamma rays, X-rays, ultraviolet, visible light, infrared, microwaves, radio waves), the background's roughly 1 mm photons (ESA), the page's six black holes, a mass slider and a table (temperature, glow wavelength and kind of light, power radiated). A 10-Sun black hole's glow is about 2,300 km (radio); a mountain-sized one's is gamma rays; about 5 × 10¹⁸ kg would glow green. Full caption, worked moment, three-part look-fors, "Where the real picture comes from".
- **One picture:** `public/images/black-holes/primordial-black-holes-artist-concept-nasa-goddard.jpg` (NASA SVS "Primordial Black Holes", 7 May 2024; credit "NASA's Goddard Space Flight Center", visualizer Jeremy Schnittman, graphics Scott Wiessinger; NASA's media guidelines: generally not subject to copyright in the United States, educational use with NASA acknowledged; 1,200 pixels wide, original 1,920 by 1,080). Viewed before the caption was written. It shows imagined small black holes, not Hawking radiation. **Restart the dev server and hard-reload if it does not show.**
- **New physics-module numbers (18 new tests, 61 in the file):** `thermalWavelengthMeters`, `horizonRadiusMeters`, `thermalWavelengthInHorizonRadii`, `massForThermalWavelengthKg`, `glowBandOf`, `GLOW_SLIDER`, `trialGlow`, `glowRows`, `GREEN_LIGHT_METERS`, `greenGlowMassKg`, `hawkingPowerWatts`, `hawkingPowerByStefanBoltzmannWatts`, `EARTH_MASS_KG`, `horizonDiameterMillimetersOfEarthMass`, `METERS_PER_LIGHT_YEAR`, `CMB_WAVELENGTH_ESA_METERS`. No existing function changed; no new physics: this page's temperature turned into a wavelength scale, and the power its lifetime formula is built from (checked two independent ways).

## 3. Where each claim comes from (read 2026-12-18 unless noted)
| # | Source | Read how | What it gives |
|---|---|---|---|
| H1 | Hawking, "Black hole explosions?", Nature 248, 30 to 31 (1 Mar 1974) | raw HTML, helper (abstract only) | the title; temperature "≈ 10⁻⁶ (M☉/M) K"; "mass less than 10¹⁵ g would have evaporated by now"; the burst "equivalent to about 1 million 1 Mton hydrogen bombs" |
| N1 | NASA Science, "Frequently Asked Questions (FAQs) on Black Holes" | raw HTML, helper | "very, very slowly lose mass through radiation"; "a burst of radiation"; "Not a lot is really understood about evaporating black holes"; a remnant view (the last two as relayed) |
| N2 | NASA, "How NASA's Roman Mission Will Hunt for Primordial Black Holes" (7 May 2024) | helper | "has so far eluded detection"; Earth-mass ones "could have survived" |
| N3 | NASA SVS "Primordial Black Holes" and NASA's media guidelines | raw HTML (page), helper (guidelines) | the picture, caption, credits; "about as wide as a U.S. dime coin" |
| N4 | NASA "Shedding Light on Black Holes" (13 Aug 2019, updated 22 May 2023) | helper | the slow leak "would, over time, cause the black hole to simply evaporate" |
| W1 | Hawking, "Into a Black Hole" (Stephen Hawking Estate, 2008) | helper that summarises | "would give off x-rays and gamma rays, at a rate of about ten million Megawatts"; "have so far, not found any" |
| E1 | ESA Planck page (21 Mar 2013) | helper | the background's photons "roughly 1 millimetre" |
| C1 | NIST CODATA 2022 values | raw HTML | the module's constants (already used) |
| Earlier | Page 1976, the 2026 papers, the sources of the page's real-things block, NASA Earth fact sheet | read earlier | the timeline rows, Earth's mass 5.9722 × 10²⁴ kg |

**Gaps (§29 rule 3(c)):** no CERN, ESA or Perimeter page on Hawking radiation was fetched; no official page found that says "small black holes are hotter" in so many words; no image of Hawking radiation itself from NASA, ESA or CERN; the Hawking Estate and Cambridge pages were not raw-checked; the Hawking lecture's "mountain" has no mass in kilograms; the information paradox still has no plain official page.

## 4. The guide (as built)
Seven sections: (1) myth, fact or mystery (six rows); (2) the chart, slider and table; (3) NASA's picture with its caption; (4) a six-row timeline (1 Mar 1974 to 1 Jul 2026); (5) how sure; (6) where the sources differ (the 1-Sun temperature; a "mountain"'s 10¹³ watts against this page's 3.6 × 10⁸ for 10¹² kg; the rough wavelength; greybody factors; evaporating completely or leaving a remnant; not covered); (7) four new links (the Hawking lecture, NASA's Roman page, NASA's SVS page, NASA's "Shedding Light on Black Holes") and a source note.

## 5. Corrections made on the way
- A first draft of the Earth-mass caption said its glow was "the same as microwave-oven waves" (no source) and had a garbled sentence on its temperature; both replaced by the module's numbers (about 0.7 m and about 0.02 K, colder than the 2.725 K background).
- The table's note said every black hole heavier than a Moon's mass has a radio glow; the balance mass (0.6 Moon masses) glows at about 5 mm, so the sentence now says "the heavy ones".
- A render test flagged "matches" in the look-for about the amber line; reworded to "is close to".
- The chart's subtitle overran its edge, the "mountain-sized" label was clipped and the background label collided with the dots; fixed after viewing in Chrome.

## 6. Open
- Not checked: sections 1 and 4 to 7 by eye, the slider by hand, narrow widths, dark mode, other browsers, whether the four new links open; no deliberate-break pass on the new render tests; the guide's placement after point 10 was checked in Chrome only.
- Hawking radiation has never been observed from a real black hole; every figure in the guide is a calculation.
