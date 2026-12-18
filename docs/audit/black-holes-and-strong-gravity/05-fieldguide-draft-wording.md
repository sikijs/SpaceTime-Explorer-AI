# Draft wording: Black Holes Experiment 5, opening hook and field guide ("the Falling In field guide")
Date: 2026-12-18 | Status: **BUILT on 2026-12-18 on the owner's standing "approve all defaults" (Step 10 instructions of 2026-12-15). The owner approved the three decisions in section 6 and the wording ("wordings approved. update specs and commit", 2026-12-18).** Step 10 of the clean-up plan, the fifth of the Black Holes group.

## 1. The opening hook (introduction)
**Placement:** a callout above "The question", amber bar, before any definition. **Heading:** "No one will ever send a person to a black hole. So how can we say what the fall would be like?"
**Text:** ESA puts the nearest known black hole, Gaia BH1, "just 1560 light-years away"; NASA gives Voyager 1's speed as 17.0 km/s relative to the Sun; at that speed the trip would take about 28 million years (the sum is in the physics module: `yearsAtVoyagerSpeed`). "Nobody has watched anything cross the edge of a black hole, and nobody will soon. What we have is Einstein's theory, worked out on paper, and this page puts it in your hands. Before you run anything, guess what a traveler who falls in would find."
**Spoiler rule (§12):** nothing about how long a fall takes, the far-away clock or the stretching; a render test checks "finite", "clock", "stretch", "spaghetti", "tidal", "torn", "horizon", "never" and "noodle" are absent.
**Why this hook:** the page already had the star-shredding and G2 stories (the real-things block and tutor point 9, both after the run), and G2's survival would hint at question 3. A hook about why this is a thought experiment spoils nothing.

## 2. What the field guide adds and what it leaves alone
- **Adds** "The Falling In field guide" at the end of the tutor's explanation (after point 10), seven sections. **Leaves alone:** Parts 1 to 3, the Words box, the real-things block, the link lists, tutor points 1 to 10 and every earlier number.
- **Our own picture** "How hard is the stretch at a black hole's edge, for black holes of different mass?": log-log chart of the stretch across a 2 m body at the horizon against mass (1 to ten billion Suns), with this page's three black holes, Gaia BH3 (33 Suns) and a million-Sun black hole; a dashed 1 g line, the mass where the edge stretch is 1 g (about 46,000 Suns), an amber line at about 229 million Suns (our estimate, imagined star), one mass slider and a table (stretch and where a Sun-like star is torn apart). Full caption, worked moment, three-part look-fors and "Where the real picture comes from".
- **One ESO picture:** `public/images/black-holes/tidal-disruption-artwork-eso2018a.jpg` (ESO's artist's impression of a star torn by a supermassive black hole, eso2018a; credit "ESO/M. Kornmesser"; CC BY 4.0 per ESO's copyright page; ESO's 1,280-pixel "screen" size, original 4,800 by 2,910; ESO states it is not AI generated). Viewed before the caption was written. **Restart the dev server and hard-reload if it does not show.**
- **New physics-module numbers (12 new tests, 59 in the file):** `horizonMassForStretchInG`, `sunLikeStarTornApartAtHorizonRadii`, `SUN_LIKE_STAR_SWALLOWED_WHOLE_SOLAR_MASSES`, `HORIZON_STRETCH_OBJECTS`, `horizonStretchRows`, `HORIZON_STRETCH_SLIDER`, `trialHorizonStretch`, `VOYAGER_1_SPEED_KM_PER_SECOND`, `NEAREST_KNOWN_BLACK_HOLE_LIGHT_YEARS`, `yearsAtVoyagerSpeed`. No existing function changed; the module's imports are unchanged.

## 3. Where each claim comes from (read 2026-12-18)
| # | Source | Read how | What it gives |
|---|---|---|---|
| E1 | ESO eso2018 (12 Oct 2020) | raw HTML, helper | 215 million light-years; "roughly the same mass as our own Sun", "lost about half"; "over a million times more massive"; "velocities up to 10 000 km/s"; image credit and caption |
| E2 | ESO copyright page | raw HTML, helper | images CC BY 4.0, credit clear, unaltered |
| E3 | ESO eso1151 (14 Dec 2011), eso1512 (26 Mar 2015) | raw HTML, helper | G2 "is not going to survive the experience"; closest approach May 2014; "not ... significantly stretched", "a young star with a massive core" |
| E4 | ESO eso2408 | raw HTML, helper | Gaia BH3: 33 Suns, "a mere 2000 light-years" |
| N1 | NASA "What Happens When Something Gets 'Too Close' to a Black Hole?" (3 May 2023) | raw HTML, helper | tidal forces, spaghettification; "The exact effects of a black hole depend on its mass" |
| N2 | NASA Voyager 1 page | raw HTML, helper | "17.0 km/second relative to the Sun" (as of 21 Aug 2024) |
| A1 | ESA "Gaia discovers a new family of black holes" (30 Mar 2023) | WebFetch, helper | Gaia BH1 "just 1560 light-years away" (NOIRLab's page says about 1600) |
| Earlier | NASA FAQ (1995), ESA heic1622 (13 Dec 2016), NASA Swift (27 Jul 2026), ESO eso2612 (19 Aug 2026) | read 2026-12-01 | the 1,000-Sun line, the 100-million-Sun line, the timeline rows |

**Gaps (§29 rule 3(c)):** no NASA, ESA or ESO plain page says a very massive black hole swallows a star whole (ESA 2016 stands in); NASA's tidal-forces page has no small-against-giant comparison, so none is attributed to it; the NASA 2024 visualization pages (SVS) and all papers beyond abstracts were not read.

## 4. The guide (as built)
Seven sections: (1) myth, fact or mystery (six rows); (2) the chart, slider and table; (3) the ESO picture with its caption; (4) a nine-row timeline (1995 to 19 Aug 2026); (5) how sure; (6) where the sources differ (1,000 against about 46,000 Suns; 100 million against our estimate; G2; "over" against "about" a million; 4.3 against 4 million Suns for Sagittarius A*; not covered); (7) four new links (ESA Gaia, NASA Voyager 1, NASA tidal forces, ESO eso2408) and a source note.

## 5. Corrections made on the way
- A first test run failed on two words that the page's own "no verdict" check flags ("right of it", "matches the tables"); reworded.
- The hook's travel time rounds to 28 million years (27.5), not 27; the test and text agree.
- The chart's labels for the 10-Sun, Gaia BH3 and trial markers overlapped at the slider's first position; the slider now starts at 1,000 Suns, Gaia's label sits under its dot and the trial label sits near the top of the chart.

## 6. Decisions (approved by the owner, 2026-12-18)
1. **Our rough rule** for a Sun-like star torn apart (stretch across its width equals its own surface pull; r³ = 4 M R³ / m; about 229 million Suns) stays, labelled as ours and set beside ESA's "at least 100 million".
2. **NASA's 1,000 Suns (1995 FAQ) against our 46,000** are both reported, not reconciled.
3. **ESO's "over a million" against NASA's "about a million"**: the chart uses exactly one million.

## 7. Open
- Not checked: sections 1 and 4 to 7 by eye, the hook by eye, narrow widths, dark mode, other browsers, keyboard use of the slider, whether the four new links open, the chart after the final label change; no deliberate-break pass on the new render tests.
- ESA's Gaia page was read through a helper; the NASA FAQ's own working for 1,000 Suns was not seen.
