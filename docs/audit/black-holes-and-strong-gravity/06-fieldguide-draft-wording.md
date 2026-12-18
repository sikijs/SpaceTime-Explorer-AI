# Draft wording: Black Holes Experiment 6, opening hook and field guide ("the Seeing the Fall field guide")
Date: 2026-12-18 | Status: **BUILT on 2026-12-18 on the owner's standing "approve all defaults" (Step 10 instructions of 2026-12-15). APPROVED by the owner on 2026-12-18 ("wordings approved. update specs and commit").** Step 10 of the clean-up plan, the sixth of the Black Holes group.

## 1. The opening hook (introduction)
**Placement:** a callout above "The question", amber bar, before any definition. **Heading:** "Everything you see is already old news."
**Text:** on 18 November 2026 NASA's Voyager 1 reached one light-day from Earth ("the distance light travels in 24 hours", about 25.9 billion km, from the physics module's `ONE_LIGHT_DAY_KM`); NASA's team "heard from the probe 24 hours later, the time it took for the spacecraft's radio signal traveling at the speed of light to reach Earth"; whatever we hear from Voyager 1 left it a day ago. Then: a traveler falling into a black hole sends a flash every few seconds on their own watch; what would an observer far away receive? Guess first.
**Spoiler rule (§12):** nothing about the spacing, whether the last flash arrives or the two causes; a render test checks "further", "closer", "apart", "never", "stretch", "horizon", "gravity", "receding" and "arrive later" are absent.
**Correction made on the way:** a first draft said a command to Voyager 1 takes a day to arrive. NASA's page gives only the one-way signal time from Voyager to Earth, so the hook says that and nothing more.
**Source:** NASA's "NASA's Voyager 1 Makes History Reaching One Light-Day From Earth" (19 Nov 2026, release 26-098), raw HTML through a helper.

## 2. What the field guide adds and what it leaves alone
- **Adds** "The Seeing the Fall field guide" at the end of the tutor's explanation (after point 9), seven sections. **Leaves alone:** Parts 1 to 3, the Words box, the real-observations block, the link lists, tutor points 1 to 9 and every earlier number.
- **Our own picture** "How close to the edge was the traveler when the last flash you can receive was sent?": log-log chart of the number of zeros in the gap above the horizon against how long the observer waits (1 second to 10 billion years), for the page's three black holes (the Part 1 fall, released from 10 horizon radii); a mass-free slider for the wait with black-hole buttons, and a table of five waits. A year of waiting reaches about 93 zeros for M87* and about 69 billion zeros for the 10-Sun black hole. Full caption, worked moment, three-part look-fors, "Where the real picture comes from".
- **One ESA picture:** `public/images/black-holes/xmm-newton-light-echoes-infographic-esa.jpg` (ESA's infographic "Light echoes from behind a black hole", XMM-Newton, published 28 Jul 2021; credit "©ESA"; ESA Standard Licence; 1,200 pixels wide, original 4,000 by 2,250). Viewed before the caption was written. **Restart the dev server and hard-reload if it does not show.**
- **New physics-module numbers (6 new tests, 51 in the file):** `ONE_LIGHT_DAY_KM`, `lightTravelDays`, `SECONDS_PER_YEAR`, `horizonLightTimeSeconds`, `lastFlashReached`, `WAIT_ROWS`, `lastFlashRows`, `WAIT_SLIDER`, `trialWait`. No existing function changed; no new physics: this page's arrival time turned around (each tenfold closing of the gap costs 2 ln 10 light-times, bisection on the page's own arrival time for short waits).

## 3. Where each claim comes from (read 2026-12-18 unless noted)
| # | Source | Read how | What it gives |
|---|---|---|---|
| N1 | NASA Voyager 1 one-light-day release (19 Nov 2026) | raw HTML, helper | the quotes in the hook; 25.9 billion km; 24 hours |
| E1 | ESA "XMM-Newton sees light echo from behind a black hole" (28 Jul 2021) and its image page | raw HTML, helper | the infographic's labels (flare 2.5 hours, 10 million Suns, 30 million km), "arrived ... with a delay"; licence "ESA Standard Licence" |
| E2 | ESA terms and conditions for images and videos | raw HTML, helper | educational use free of charge, credit "©ESA" |
| N2 | NuSTAR news 129 (4 Aug 2021) | read 2026-12-01 | "with a delay of several minutes" |
| Earlier | NASA JPL Cassini page (2 Oct 2003); ESO eso1835 (2018); NASA Goddard "Anatomy of Black Holes"; NASA 2024 visualization page; the 1995 FAQ | read 2026-12-01 | the timeline rows and the "hover" and "freeze" quotes |

**Gaps (§29 rule 3(c)):** ESA's credit panel is filled by script and was empty in the fetched page, so no illustrator's name could be read and the credit is ©ESA only; no plain NASA, ESA or ESO page says that flashes arrive further apart or gives the gravitational delay very near an edge; the NuSTAR artwork (credit "Dan Wilkins") was found but not used, because its policy disclaims copyright ownership; the Cassini image (640 by 350) was too small and had no credit or licence; the full papers were not read.

## 4. The guide (as built)
Seven sections: (1) myth, fact or mystery (six rows); (2) the chart, slider and table; (3) ESA's infographic with its caption; (4) a six-row timeline (1995 to 18 Nov 2026); (5) how sure; (6) where the sources differ ("hover" or "freeze", one flash or the last you can see, waiting a very long time, not covered); (7) one new link (NASA Voyager 1) and a source note.
**Kept clear of Black Holes 7:** the guide says nothing about colour, brightness, fading or redshift; the 1995 FAQ's wording on dimming is left out and the guide says what real light does is Black Holes 7's question. A render test checks the words are absent.

## 5. Corrections made on the way
- The hook's Voyager claim (above).
- The existing "no Black Holes 7 words" test read the whole explanation; it now stops before the guide.
- The chart's x-axis caption wrongly said each step is ten times the last; it now says equal distances mean equal multiples of the time. The last tick label was clipped at the right edge and now ends there; a note explains the flat part along the bottom (waits too short to hear from near the edge).
- "1 hours" and "1 days" fixed to singular.

## 6. Open
- Not checked: sections 1 and 4 to 7 by eye, the slider and buttons by hand, narrow widths, dark mode, other browsers, whether the new link opens, the chart after the final caption fixes; no deliberate-break pass on the new render tests.
- The ESA illustrator's name; the wording "about 93 zeros" depends on this page's equations holding at gaps no test has reached.
