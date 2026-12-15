# Draft wording: Cosmology Experiment 3, opening hook and field guide ("the Cosmic Microwave Background field guide")
Date: 2026-12-15 | Status: **BUILT on 2026-12-15 on the owner's standing "approve all defaults" (Step 10 instructions of 2026-12-15); the owner reviewed and approved the finished page; committed (code) `7ad20c4`; specification and `PROGRESS.md` updated at the owner's "update specs and commit".** Step 10 of the clean-up plan, the third of the Cosmology group.

## 1. The opening hook (introduction)
**Placement:** a callout above "The question", amber bar, larger text, before any definition. **Heading:** "The hiss that would not go away".
**Text:** in the early 1960s two engineers at Bell Telephone Laboratories, Penzias and Wilson, were using a big horn-shaped antenna to listen for faint radio signals from space; they kept finding "noise" nothing would remove; they suspected pigeon droppings and set pigeon traps; "The noise stayed." They visited Robert Dicke at Princeton, whose reaction was, in the AIP's account, "Boys, we've been scooped!" "So what was the hiss? You can find part of the answer in a few minutes: guess first, then travel back to the moment the light was set free."
**Spoiler rule (§12):** it says nothing about the light's temperature then or now and nothing about its direction; a render test checks it for "hotter", "higher", "lower", "colder", "cooler", "warm", "all directions", "every direction", "uniform", "100,000", "2.7", "Kelvin" and "oldest light".
**Finding:** the existing introduction already says the glow comes "from all directions" in "Where this shows up in everyday life", before the second guess (whether the sky is the same in every direction). I did not change that approved wording; the owner may want it moved.

## 2. The field guide: what it adds and what it leaves alone
- **Adds** "The Cosmic Microwave Background field guide" after the tutor's explanation (after its "To read more" links), rendered inside the tutor.
- **Leaves alone:** Parts 1 to 3, the Words and formulas box, the link lists, tutor points 0 to 7 and every earlier number. **One change to approved tutor wording:** the "To read more" note said no page had been found for "the pigeons or the Princeton connection"; the AIP pages now cover both, so it says they are told in the field guide.
- **Does not repeat** tutor point 6 (the three satellites, with NASA's three-map graphic) or point 7 (the redshift).
- **New physics-module numbers (tested, 6 tests):** `COBE_DMR_BEAM_DEGREES`, `SHARPNESS_AXIS_DEGREES`, `SATELLITE_SHARPNESS`, `sharpnessFraction`, `spotsAroundSky`, `sharpnessTrial`, `missionYears`, `AGE_ESTIMATES_BILLION_YEARS`, `ageEstimateGap`. No new physics: 360 ÷ an angle, a log position, a date difference.

## 3. Where each claim comes from (read status, 2026-12-15; all raw text, by helpers)
| # | Source | What it gives | Notes |
|---|---|---|---|
| A1 | AIP Center for History of Physics, "New Tools for Cosmology", section "Pigeons and Cosmology" (no date shown) | "another major (and accidental) radio discovery" resolving the debate "in 1965"; Bell Labs; "noise ... no obvious explanation"; "appeared to come from all directions"; pigeon droppings suspected, "pigeon traps ... in an attempt to eliminate"; visit to Princeton; Dicke: "Boys, we've been scooped!"; "slightly under three degrees" | No Holmdel, no paper, no date. |
| A2 | AIP, "Who Were Penzias and Wilson?" | Penzias joined Bell Labs 1961 (satellite communications); Wilson recruited 1963; project closed, decided to search for radiation from molecules in gas clouds; tested where they expected none; "noise" that "persisted no matter how indefatigably they tracked down instrumental problems"; 1978 prize, a quarter each, Kapitza the other half | |
| A3 | AIP, "Big Bang or Steady State?" | "In 1963 Arno Penzias and Robert Wilson ... realized that they had detected microwaves coming from all around the sky"; Dicke "in 1965 correctly interpreted it as radiation of about 3 degrees Kelvin"; Peebles set to calculate it | **Gives 1963 for the detection, where A1 gives 1965 and ESA 1964:** shown in section 7 of the guide. |
| N1 | NASA LAMBDA, "The COBE Differential Microwave Radiometers (DMR)" | "Each antenna has a 7 degree (FWHM) beam"; observations "over a four-year period ending in December 1993" | |
| N2 | NASA Science, WMAP overview | "first fine-resolution (0.2 degree) full-sky map"; launched June 30, 2001; "ended the collection of science data on August 19th 2010"; 2.7251 and 2.7249 K; COBE found the differences in 1992; "13.77 billion years old to within a half percent" | Only the first 39,400 of 48,463 characters raw. |
| N3 | NASA LAMBDA, COBE overview | launched November 18, 1989; "a part in 100,000"; FIRAS 2.725 ± 0.002 K | |
| E1 | ESA Planck fact sheet (sci.esa.int; "under review", last update 1 September 2019) | launched 14 May 2009; switched off 23 October 2013; "almost 4.5 years" | |
| E2 | ESA, "Planck reveals an almost perfect Universe" (2013) | age 13.82 billion years | |
| M1 | NASA Science Mather Q&A | the heat "covers the entire sky and fills the universe" | Read earlier in this session. |

**Gaps, per §29 rule 3(c) (searched 2026-12-15):** the Moon's apparent size (no NASA page that printed it); Planck's resolution in degrees or arcminutes (only NASA's "one-twelfth of a degree", already in the tutor); the exact date and the 1965 paper; the Nobel Prize's own pages (403); NPS's Holmdel page (404). **Closed:** the pigeons and the Princeton connection (AIP pages), which the 2026-11-30 pass recorded as gaps.

## 4. The guide (as built)
Seven sections: (1) myth, fact or mystery (five rows: from one place in the sky, myth; they set out to find it, myth; pigeons, "a suspect, not the answer"; understood at once, myth; exactly the same temperature, "nearly, not exactly"); (2) **our own log ruler of sharpness**: COBE 7 degrees (its antenna's beam), WMAP 0.2 and Planck one-twelfth of a degree, with "about 51, 1,800 and 4,320 spots round the circle" (360 ÷ the angle), a full caption, a worked moment (COBE to Planck about 84 times narrower) and three look-at items, one of which says the three figures are not like for like; (3) **a trial slider** for the spot width (0.05 to 10 degrees, log, starting at 1 degree: 360 spots), marked trial values; (4) the discovery in order (AIP); (5) a timeline (1961 to 1963; 1963 or 1965; 1978; COBE 18 Nov 1989, 1992, WMAP 30 Jun 2001, Planck 14 May 2009, with mission lengths of about 4.0, 9.1 and 4.4 years); (6) how sure; (7) where the sources differ (the year of the discovery, "about 3 K" against 2.725 K, ages 13.77 and 13.82 (0.36 percent apart, inside NASA's half percent), the release time, the sharpness figures; not covered). Four new links (three AIP pages and NASA LAMBDA's DMR page) and a source note.

## 5. Corrections made on the way
- The slider said "1.0 times narrower" at a satellite's own width; it now says "about the same as" within 5 percent.
- My own test was too strict about the word "Holmdel" (the guide names it only to say no page does); it now checks no claim is made.
- Not corrected, reported: the existing introduction already says "coming from all directions" before the second guess (finding in section 1).

## 6. Open
- Web quotations should be re-checked in a browser; the AIP pages show no publication date; the WMAP page was read only in part. Not checked: narrow widths, dark mode, other browsers, sections 1 and 4 to 7 by eye. No image added, so no dev-server restart is needed.
- Decisions taken on "approve all defaults": hook on the discovery story; own picture with no copied image; four new links; no Moon comparison (not sourced).
