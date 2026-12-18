# Draft wording: Black Holes Experiment 9, opening hook and field guide ("the How a Black Hole Forms field guide")
Date: 2026-12-18 | Status: **BUILT on 2026-12-18 on the owner's standing "approve all defaults" (Step 10 instructions of 2026-12-15). APPROVED by the owner on 2026-12-18 ("wordings approved. update specs and commit").** Step 10 of the clean-up plan, the ninth of the Black Holes group.

## 1. The opening hook (introduction)
**Placement:** a callout above "The question", amber bar, before any definition. **Heading:** "One sugar cube of a dead star would weigh about as much as a mountain."
**Text:** NASA says of a neutron star, the crushed core a massive star leaves behind: "One sugar cube of neutron star material would weigh about 1 trillion kilograms (or 1 billion tons) on Earth – about as much as a mountain", and calls it the "most dense object known", with the mass of a Sun squeezed down to the size of a city. Then: what squeezes a dead core that hard, what can hold it up, and is there a point where nothing can? Guess first.
**Spoiler rule (§12):** nothing about a white dwarf's size, a limit, the mass at which a core becomes a black hole or how the limits compare; a render test checks "limit", "smaller", "1.4", "chandrasekhar", "heavier", "electron" and "degeneracy" are absent.
**Source:** NASA Imagine the Universe, "Neutron Stars" (text updated March 2017; the site shows a banner that NASA is not updating it during a funding lapse), raw HTML.

## 2. What the field guide adds and what it leaves alone
- **Adds** "The How a Black Hole Forms field guide" at the end of the tutor's explanation (after point 10), seven sections. **Leaves alone:** Parts 1 to 3, the Words box, the real-stars block, the link lists, tutor points 1 to 10 and every earlier number.
- **Our own picture** "How tightly is each kind of dead core squeezed?": log-log chart of average density (mass ÷ volume of a sphere of this page's radius) against mass, for white dwarfs (the page's radius formula), neutron stars (12 km) and black holes (the horizon radius), with the Sun, Sirius B, PSR J0437−4715, PSR J0740+6620 and the page's three black holes marked, a water line, kind buttons, a mass slider and a table of seven objects. A neutron star averages about 3.8 × 10¹⁷ kg per cubic meter; a 10-Sun black hole averages less; M87* averages about 0.44 (less than water), on this naive measure. Full caption, worked moment, three-part look-fors, "Where the real picture comes from".
- **One picture, reused:** `public/images/black-holes/crab-hubble-heic0515a.jpg` (already on Black Holes 1), credit "NASA, ESA and Allison Loll/Jeff Hester (Arizona State University). Acknowledgement: Davide De Martin (ESA/Hubble)"; ESA/Hubble's copyright page: Creative Commons Attribution 4.0 International with the full credit shown. Its caption here is about what a star's death leaves behind, and carries a derived clue: the Crab's neutron star pulses 30 times a second, so a 12 km neutron star's equator moves about 2,262 km/s (0.75% of the speed of light), while an Earth-sized white dwarf's would move about 4.0 times the speed of light, which is impossible.
- **New physics-module numbers (12 new tests, 51 in the file):** `SOLAR_MASS_KG`, `averageDensityKgPerM3`, `sunMeanDensityKgPerM3`, `sugarCubeMassKg`, `deadCoreRadiusKm`, `deadCoreDensityKgPerM3`, `DENSITY_RANGES`, `trialDensity`, `DENSITY_OBJECTS`, `densityRows`, `nasaChecks`, `equatorSpeedKmPerS`, `equatorSpeedOverLight`, `CRAB_PULSES_PER_SECOND`. No existing function changed; no new physics: this page's own sizes turned into a density, and a speed from a spin rate.

## 3. Where each claim comes from (read 2026-12-18 unless noted)
| # | Source | Read how | What it gives |
|---|---|---|---|
| N1 | NASA Imagine "Neutron Stars" (text updated March 2017) and "White Dwarfs" (last updated 23 Sep 2021) | raw HTML, helper | the sugar cube; "about 20 kilometers across"; "most dense object known"; an Earth-sized white dwarf at 1 × 10⁹ kg per cubic meter; Earth at 5.4 × 10³ |
| N2 | NASA Sun fact sheet (last updated 9 May 2024) and Earth fact sheet (15 Nov 2024) | raw HTML, helper | Sun mass 1,988,400 × 10²⁴ kg, radius 695,700 km, density 1408; Earth radius 6371 km, density 5513 (the Sun sheet prints 5514) |
| E1 | ESA/Hubble heic0515 (1 Dec 2005) and image page, copyright page | raw HTML, helper | 1054, six light-years, pulses 30 times a second, "the crushed ultra-dense core of the exploded star", the colours' meaning, the credit, CC BY 4.0 |
| N3 | NASA Hubble Messier 1 page (updated 24 Apr 2025) | raw HTML, helper | the same pulse rate |
| Earlier | the sources of the page's real-stars block and the tutor's point 9 | read 2026-12-01 | the timeline rows, the limits, the NICER radii |

**Gaps (§29 rule 3(c)):** no page read gives the Crab pulsar's size or mass; the ESA/Hubble image page prints no licence (the copyright page gives CC BY 4.0); the NASA Imagine pages are dated and carry a banner that the site is not being updated; Chandrasekhar's and Oppenheimer and Volkoff's papers were not read.

## 4. The guide (as built)
Seven sections: (1) myth, fact or mystery (six rows); (2) the chart, buttons, slider and table; (3) the Crab picture with its caption and the spin clue; (4) an eight-row timeline (1054 to 4 Dec 2025); (5) how sure; (6) where the sources differ (NASA's round numbers against this page's arithmetic; the Sun's mass and density; 1.4 against 1.44; a black hole's "density"; the Crab pulsar's size; not covered); (7) three new links (ESA/Hubble's Crab release, NASA's Messier 1 page, NASA's Sun fact sheet) and a source note.

## 5. Corrections made on the way
- The Sun's mass was first typed as 1.9885 × 10³⁰ kg; NASA prints 1,988,400 × 10²⁴ kg, so the constant is 1.9884 × 10³⁰ (the Sun's density from it is within 2% of NASA's 1408).
- An Earth-sized white dwarf at 30 turns a second needs 4.0 times the speed of light (6,371 km radius), not the 3.8 first estimated with 6,000 km.
- The chart's top-left cluster of neutron stars and the 10-Sun black hole was crowded; the density scale now reaches 10²¹ and the labels were moved after viewing in Chrome.

## 6. Open
- Not checked: sections 1 and 4 to 7 by eye, the buttons and slider by hand, narrow widths, dark mode, other browsers, whether the three new links open; no deliberate-break pass on the new render tests; the guide's placement after point 10 was checked in Chrome only (a static render cannot reach the explanation step).
- The Crab pulsar's own size is not known to this page; a black hole's "density" is a naive measure.
