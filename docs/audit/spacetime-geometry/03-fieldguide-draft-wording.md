# Draft wording: Spacetime Geometry Experiment 3 (Cause Before Effect), opening hook and field guide ("the cause before effect field guide")
Date: 2026-12-19 | Status: **BUILT on 2026-12-19 on the owner's standing "approve all defaults" (Step 10 instructions of 2026-12-15). APPROVED by the owner on 2026-12-19 ("approved. update specs and commit").** Step 10 of the clean-up plan, the third of Spacetime Geometry's ten experiments.

## 1. The opening hook (introduction)
**Placement:** a callout above "The question", amber bar. **Heading:** "A few hours before anyone noticed a star exploding, two underground detectors had already registered something from it."
**Text:** ESO tells the story of Supernova 1987A, in the Large Magellanic Cloud, "at a distance of 163,000 light-years"; its first signs were "noticed early on 24 February" 1987; "A few hours earlier, still on 23 February, two large underground detectors - in Japan and the USA - had registered the passage of high-energy neutrinos." So one signal was noticed here before the other. But does that tell us which event happened first out there? And for two events far apart, how would anyone decide? Guess first.
**Spoiler rule (§12):** says nothing about whether observers can disagree about order, the cone, "same moment", or any answer. A render test checks "flip", "cone", "same moment", "outside", "inside", "every observer", "opposite", "reverse", "cause comes", "interval" and "faster than light" are absent.

## 2. What the field guide adds and what it leaves alone
- **Adds** "The cause before effect field guide" after the tutor's explanation and the existing "Going further" list, seven sections. **Leaves alone:** Parts 1 to 3, the five pictures A to E, the Einstein portrait, the Words box, the link lists, tutor points 1 to 12 and every earlier number.
- **Our own picture** "How slow can an observer be and still find the order flipped?": for five places (the Moon, Mars at its closest, the Sun, Voyager 1, the Andromeda Galaxy at 2.5 million light-years) and a chosen gap in time between an event here and one there, a teal bar on a logarithmic speed scale (10⁻⁷ to 10⁹ metres a second) ending at the slowest observer who can find the order flipped, gap ÷ distance times light's speed; no bar where the gap is as long as light's trip or longer; amber marks for a brisk walk, the space station, Earth round the Sun and light; gap buttons (1 second, 1 minute, 1 hour, 1 day, 1 year), a log slider, and a table (distance, light's trip, Yes or No, slowest observer, a brisk walker's "now" shift). Worked moment: Andromeda at one day needs 86,400 ÷ 7.9 × 10¹³ = 1.1 × 10⁻⁹ times light's speed, about 0.33 metres a second, slower than a brisk walk; a walker's "now" at Andromeda shifts by about 4.1 days each way, about 8.2 apart (our arithmetic, said to be a change in what counts as "at the same moment", not a signal). Full caption, three-part look-fors, "Where the real picture comes from".
- **One ESO photograph:** `public/images/spacetime-geometry/sn1987a-large-magellanic-cloud-eso0708a.jpg` (eso0708a, Schmidt telescope image of the Tarantula Nebula with SN 1987A; credit "ESO"; CC BY 4.0 per ESO's copyright page; ESO's 1,280-pixel screen size, shown at 460 pixels wide). Viewed before the caption was written. A real photograph, not a drawing. **Restart the dev server and hard-reload if it does not show.**
- **New physics-module numbers (9 new tests, 37 in the file):** `ANDROMEDA_DISTANCE_LIGHT_YEARS`, `SN_1987A_ESO`, `WALKING_SPEED_*`, `metresPerSecondToFractionOfLight`, `OrderPlace`, `ORDER_PLACES`, `GAP_BUTTONS`, `GAP_SLIDER`, `flipVerdict`, `flipVerdictsForGap`, `gapSliderSeconds`, `nowShiftSeconds`, `walkerNowShiftSeconds`, `REFERENCE_SPEEDS`. No existing function changed; the flip rule reuses `orderCanFlip` and `simultaneitySpeed`. **Left out on purpose:** why the neutrinos of SN 1987A were noticed first (ESO's page does not say; a test checks the guide does not teach it), entanglement, what the sky shows (Spacetime Geometry 4).

## 3. Where each claim comes from (read 2026-12-19 unless noted)
| # | Source | Read how | What it gives |
|---|---|---|---|
| E1 | ESO eso0708, "SN1987A's Twentieth Anniversary" (24 Feb 2007) | helper | "163,000 light-years"; neutrinos "a few hours earlier, still on 23 February"; first signs "noticed early on 24 February" |
| E2 | ESO image page eso0708a, ESO copyright page | raw HTML (read by me) | caption, credit "ESO", CC BY 4.0, 2,179 × 2,980; image page distance "170000 light years" |
| N1 | NASA, "Messier 31 (The Andromeda Galaxy)" (page updated 10 Nov 2026, from a summarising tool) | helper | "2.5 million light-years" |
| EO | Einstein Online, "The definition of 'now'" (Band 4, 2010) | helper | simultaneity "depends on the chosen frame of reference"; **does not state that the order can flip** |
| Earlier | the sources of tutor points 8 to 12 (UNSW, Pittsburgh, Illinois Physics Van, NASA Goddard, NIST); the NHS "about 3 miles an hour" (reviewed 15 Dec 2022); NASA's ISS speed and Earth-orbit speed | read 2026-12-02 and 2026-12-07 | not re-read today |

**Gaps (§29 rule 3(c)):** no plain official page that says the order of events can differ between observers (Einstein Online's two pages checked; not found on NASA, ESA, CERN). ESA/Hubble pages returned 403 and were not used. No official page gives detector names or neutrino counts for SN 1987A; the guide does not state them.

## 4. The guide (as built)
Seven sections: (1) myth, fact or mystery (seven rows); (2) the picture, buttons, slider and table; (3) ESO's photograph with its caption; (4) a five-row timeline (1905 to 24 Feb 2007); (5) how sure; (6) where the sources differ (163,000 against 170000 light-years; the walker's shift rests on rounded inputs; Einstein Online does not say the order flips; the neutrinos; Andromeda's rounded distance; not covered); (7) four new links and a source note.

## 5. Corrections made on the way
- The type check found that the places' id type did not include Andromeda; the guide now has its own `OrderPlace` type and SG2's is untouched.
- Four count errors in my first test (a one-hour gap flips for Voyager 1 and Andromeda only; at one day only Andromeda) were corrected to match the physics, not the other way round.
- The picture's subtitle collided with the scale labels, and the table's last column was cut off; the plot moved down and the Yes or No cells were shortened (the meaning is in the note under the table).

## 6. Open
- The "a walker's 'now' shifts by days" statement is our own calculation from the page's rule and two rounded figures; it is labelled so.
- Not checked: sections 1 and 4 to 7 by eye, narrow widths, dark mode, other browsers, whether the four new links open, the slider by hand at its extremes; no deliberate-break pass on the new render tests.
