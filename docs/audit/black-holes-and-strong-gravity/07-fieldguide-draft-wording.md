# Draft wording: Black Holes Experiment 7, opening hook and field guide ("the Color of the Fall field guide")
Date: 2026-12-18 | Status: **BUILT on 2026-12-18 on the owner's standing "approve all defaults" (Step 10 instructions of 2026-12-15). APPROVED by the owner on 2026-12-18 ("wordings approved. update specs and commit").** Step 10 of the clean-up plan, the seventh of the Black Holes group.

## 1. The opening hook (introduction)
**Placement:** a callout above "The question", amber bar, before any definition. **Heading:** "The most famous picture of a black hole was made with light that no eye can see."
**Text:** light is a wave and its color is set by its wavelength, the distance from one crest to the next (defined before use). NASA says the eye can detect wavelengths "from 380 to 700 nanometers"; green is around 550. ESO says the Event Horizon Telescope took its 2019 picture of M87* "at a wavelength of 1.3mm", about 2,364 times longer than green light (module function `timesLongerThanGreen`), so the orange glow cannot be the light's own color. Then the page's green-lamp question as "a smaller version" of "what color is light from a black hole's surroundings, really?".
**Spoiler rule (§12):** nothing about what a falling lamp's color does, whether it stays visible or whether the mass matters; a render test checks "redder", "redshift", "bluer", "stretch", "no limit", "without limit", "falling away" and "infrared" are absent. **Flagged for the owner:** the hook's "no eye can see" comes near guess 2's subject (visibility) without answering it.
**Sources:** ESO eso1907 (10 Apr 2019), NASA "Visible Light" spectrum page, both raw HTML through helpers.

## 2. What the field guide adds and what it leaves alone
- **Adds** "The Color of the Fall field guide" at the end of the tutor's explanation (after point 9), seven sections. **Leaves alone:** Parts 1 to 3, the Words box, the real-observations block, the link lists, tutor points 1 to 9 and every earlier number.
- **Our own picture** "Which lamp would the observer receive as green light?": log-log chart of the lamp wavelength needed (received wavelength ÷ stretch factor) against the traveler's distance above the edge (the Part 1 fall, from 10 horizon radii), with shaded bands (visible 380 to 700 nm, ultraviolet 10 to 380 nm, X-rays 0.03 to 3 nm), colour buttons (violet 380, green 550, red 700 nm), a distance slider and a table of seven distances. At 5 radii the lamp is about 348 nm (ultraviolet); by 0.01 above the edge it is an X-ray; by 0.0001 it is shorter than any X-ray NASA lists; each tenfold closing needs a tenfold shorter lamp.
- **Two pictures:** NASA's "Diagram of the Electromagnetic Spectrum" (`electromagnetic-spectrum-diagram-nasa.jpg`, NASA's image service at 1,200 pixels wide; the page prints no separate credit line, so credit "NASA" with NASA's educational-use rule) and the existing EHT picture of M87* (`m87-eht-eso1907a.jpg`, "EHT Collaboration (CC BY 4.0), via ESO", as on earlier pages). Both viewed before the captions were written. **Restart the dev server and hard-reload if the new one does not show.**
- **New physics-module numbers (13 new tests, 55 in the file):** `XRAY_RANGE_NM`, `lampBandOf`, `RECEIVED_COLORS`, `lampWavelengthForReceivedNm`, `gapWhereLampNeedsToBeBelowNm`, `LAMP_NEEDED_GAPS`, `lampNeededRows`, `LAMP_GAP_SLIDER`, `trialLamp`, `EHT_OBSERVING_WAVELENGTH_NM`, `EYE_RANGE_NM_NASA`, `timesLongerThanGreen`. No existing function changed; no new physics: this page's stretch factor turned around.

## 3. Where each claim comes from (read 2026-12-18 unless noted)
| # | Source | Read how | What it gives |
|---|---|---|---|
| N1 | NASA spectrum pages: visible light, X-rays, gamma rays, ultraviolet, overview | raw HTML, helper | eye "from 380 to 700 nanometers"; X-rays "between 0.03 and 3 nanometers"; gamma rays "the smallest wavelengths" (no number); ultraviolet (no range) |
| N2 | NASA spectrum diagram and NASA's media guidelines | raw HTML, helper | the picture; educational use with NASA acknowledged; no credit line printed |
| E1 | ESO eso1907 (10 Apr 2019) | raw HTML, helper | "at a wavelength of 1.3mm"; says nothing about the picture's colors |
| E2 | ESA "Planck and the cosmic microwave background" | raw HTML, helper | wavelengths "have grown ... to roughly 1 millimetre" "due to the expansion of space" |
| Earlier | ESA/Hubble heic0516, ESO eso1825, NASA Chandra (2020), XRISM (Jan 2026), NASA Goddard "Anatomy of Black Holes", NASA 2024 page, the 1995 FAQ | read 2026-12-01 | the timeline rows and the "dim", "hover" and "freeze" quotes |

**Gaps (§29 rule 3(c)):** the pages read do not say how the EHT picture's colors were chosen; NASA gives no number for gamma rays or for ultraviolet; no plain NASA, ESA or ESO page says the stretching has no limit toward the edge; NASA's diagram has no printed credit line; the full papers were not read.

## 4. The guide (as built)
Seven sections: (1) myth, fact or mystery (six rows); (2) the chart, buttons, slider and table; (3) the two pictures with full captions; (4) a five-row timeline (13 Dec 2005 to 28 Jan 2026); (5) how sure; (6) where the sources differ (where visible light ends, 750 against 700 nm; the X-ray and ultraviolet edges, with 3 to 10 nm left uncovered; "dim"; one wavelength against many; the EHT's colors; not covered); (7) three new links (NASA X-rays, NASA gamma rays, ESA Planck) and a source note. **Brightness** is not modelled: the guide reports what NASA's pages say about "dim" and labels it outside the model.

## 5. Corrections made on the way
- Two render-test words were flagged by the page's own checks ("correct" in "nor correct the word dim", "horizon" in "Event Horizon Telescope"); reworded and the test list changed.
- The chart's band labels overlapped at the top and the subtitle ran past the picture's edge; labels moved and the subtitle shortened after viewing in Chrome.
- A first draft of the EHT caption said the EHT's gas "gives out these long waves itself"; no page read says so, so it now says only that the EHT's picture is not of a falling lamp.

## 6. Open
- Not checked: sections 1 and 4 to 7 by eye, the slider and buttons by hand, narrow widths, dark mode, other browsers, whether the three new links open; no deliberate-break pass on the new render tests.
- The 10 to 380 nm ultraviolet range is this page's own convention (NASA gives none).
