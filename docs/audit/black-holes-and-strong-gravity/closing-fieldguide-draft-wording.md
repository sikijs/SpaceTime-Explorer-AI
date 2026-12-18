# Draft wording: the Black Holes group's own field guide ("The Black Holes field guide: one mass, eleven chapters")
Date: 2026-12-18 | Status: **BUILT on 2026-12-18 at the owner's request ("complete the field guide for black holes"; scope chosen by the owner: "a guide for the closing synthesis"). APPROVED by the owner on 2026-12-18 ("wordings approved. update specs and commit").** Step 10 of the clean-up plan, the group-level capstone that follows the eleven chapters' own field guides. No earlier group did this for its synthesis, so it is new.

## 1. Placement and what it adds
- **Where:** after the closing synthesis ("Putting It All Together") at the bottom of Black Holes 11's page (`QuasarBrightnessExperiment.tsx`), shown only once the tutor's explanation is reached, so it gives nothing away early (CLAUDE.md §12). One line is added to that component; the synthesis and the chapter are otherwise unchanged. **No hook:** the synthesis has no introduction to hook.
- **Seven sections:** (1) myth, fact or mystery (seven rows); (2) our own chart, slider and two tables; (3) three real pictures; (4) an eleven-row timeline; (5) how sure; (6) where the sources differ, gathered from the eleven chapters; (7) three plain links and a source note.

## 2. The chart, slider and tables
- **Chart** "What changes with a black hole's mass, and what does not?": log-log, mass (3 Suns to ten billion) against each quantity divided by its value for a 10-Sun black hole. Four sloping lines: the horizon's size (Black Holes 1; mass), the stretch felt at the horizon (Black Holes 5; 1 ÷ mass²), the Hawking temperature (Black Holes 10; 1 ÷ mass) and the time to evaporate (Black Holes 10; mass³). A grey dashed flat line stands for everything that does not change with the mass when distance is counted in horizon radii: the clock slowing (2), the last safe orbit (3), the capture circle (4), the fall's timing and colour (6, 7), the energy shares (8) and the quasar's fuel (11). Five teal ticks mark the five black holes of the table; pink rings follow the slider. Full caption, worked moment (Sagittarius A* against a 10-Sun black hole), three-part look-fors, "Where the real picture comes from".
- **Slider** "Try a black hole (trial values): every chapter, for one mass": a table with one row for each of the eleven chapters, saying what it says for the chosen mass and whether it changes with the mass.
- **Table** "Five black holes": a 10-Sun black hole, Gaia BH3 (33 Suns), GW231123's heavier black hole (137), Sagittarius A* (4.3 million) and M87* (6.5 billion), with horizon radius, stretch at the horizon, the fall from 10 radii and the Hawking temperature with its direction.
- **Physics module (new file `src/physics/blackHolesFieldGuide.ts`, 7 tests):** `massSnapshot`, `relativeToReference`, `scalingExponents`, `GUIDE_OBJECTS`, `objectSnapshots`, `GUIDE_SLIDER`, `trialSnapshot`, `REFERENCE_MASS_SOLAR`. It **defines no physics and no constant of its own**: it imports twelve earlier exports (horizon radius, clock factor, last safe orbit, critical aim, stretch, traveler's clock, energy shares, core outcome, Hawking temperature, lifetime and direction, the quasar fuel, the speed of light), and tests check the slopes (+1, −2, −1, +3) against those functions and that no physical constant is typed in.

## 3. The pictures (all already in the project)
`m87-eht-eso1907a.jpg` and `sgra-eht-eso2208.jpg` ("EHT Collaboration (CC BY 4.0), via ESO", unaltered, as on Black Holes 1) and `gaia-bh3-eso2408a.jpg` ("ESO/L. Calçada/Space Engine (spaceengine.org)", ESO's CC BY 4.0). Captions say what each shows, give a worked moment from the module and three-part look-fors; the EHT caption says the dark patch is the shadow, not the horizon, and that the colours are not the light's own.

## 4. Where each claim comes from (read 2026-12-18 unless noted)
| # | Source | Read how | What it gives |
|---|---|---|---|
| N1 | NASA Science, "Black Holes" (updated 17 Nov 2026) | raw HTML, helper | "Black holes don't suck in other matter. From far enough away, their gravitational effects are just like those of other objects of the same mass."; "These objects aren't really holes..."; "There is much we don't know about black holes, like what matter looks like inside their event horizons."; the 2020 Nobel Prize for tracking stars near the Milky Way's centre |
| N2 | NASA Science, "Black Hole Types" (updated 12 Aug 2026) | raw HTML, helper | stellar, intermediate-mass and supermassive kinds; a star of "around 20 times the Sun's mass or more"; Sagittarius A* "4 million times the mass of the Sun"; "Scientists are puzzled by the size gap"; "numerous candidates ... proven difficult to confirm" |
| E1 | ESA, "Black holes" (undated) | raw HTML, helper | "In 1784 John Michell argued ..." (dark stars); a core of more than three Suns is crushed; the 2019 EHT "dark silhouette"; a merger first detected by LIGO in 2015 |
| N3 | NASA's black-hole FAQ | raw HTML, helper | a **1995 Usenet FAQ reposted by NASA**, not a modern NASA explainer; used only as the earlier chapters already use it |
| Earlier | every other source named here | read in the chapters' own guides | the chapters' figures and dates |

**Gaps (§29 rule 3(c)):** no plain official page on the information paradox (as before); NASA's own page has no sentence on the first black-hole image (ESA's does); the supermassive-black-holes address redirected to a video page with no usable mass sentence, so the mass comes from NASA's types page; the full papers were not read.

## 5. Source differences the guide gathers in one place (section 6)
NASA's "around 20 times the Sun's mass" and ESA's "more than three Suns" against this group's 1.4, 2 to 3 and 3 (a whole star against its core; not reconciled); Sagittarius A*'s mass (NASA 4 million, the group 4.3 million); the 1-Sun black hole's temperature (three values); NASA's 1995 "1,000 Suns" against this group's 1 g marker near 46,000; Chandra's "six times" and "42 times" against 5.7% and 42%, and ESO's implied 9%; where visible light ends (750 against 700 nm); "dim", "freeze" or "wink out"; not covered.

## 6. Corrections made on the way
- A first draft said the shadow is "about 2.6 times the horizon's radius across"; it is the shadow's radius that is about 2.6 times the horizon's, and the caption now says so.
- A sentence that credited Black Holes 3 with showing that far-away orbits are like a star's was removed from the vacuum-cleaner row: only NASA's sentence is claimed.
- A render test's import count was wrong (15, then 12); fixed to the module's twelve imports.

## 7. Open
- Not checked: sections 1 and 4 to 7 by eye, the slider by hand, narrow widths, dark mode, other browsers, whether the three links open; no deliberate-break pass on the new render tests; the guide's placement after the synthesis was checked in Chrome only.
- NASA's FAQ is a 1995 repost; ESA's overview is undated.
