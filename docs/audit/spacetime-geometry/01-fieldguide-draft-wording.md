# Draft wording: Spacetime Geometry Experiment 1 (The Interval), opening hook and field guide ("the interval field guide")
Date: 2026-12-19 | Status: **BUILT on 2026-12-19 on the owner's standing "approve all defaults" (Step 10 instructions of 2026-12-15). APPROVED by the owner on 2026-12-19 ("approved. update specs and commit").** Step 10 of the clean-up plan, the first of Spacetime Geometry's ten experiments.

## 1. The opening hook (introduction)
**Placement:** a callout above "The question", amber bar. **Heading:** "Two kinds of signal from one source, after a journey of about 130 million years, reached Earth about two seconds apart."
**Text:** ESO's release says LIGO and Virgo detected gravitational waves on 17 August 2017 and "about two seconds later" two space observatories saw a short gamma-ray burst from the same area; the source was "about 130 million light-years from Earth". Then: a two-second gap in more than a hundred million years is very fine; we come back to it at the end; first a smaller puzzle with a clock, a distance and observers at different speeds. Guess first.
**Spoiler rule (§12):** says nothing about what stays the same, the interval, the recipe or any reason. A render test checks "interval", "same number", "agree", "squared", "subtract", "invariant", "same speed" and "time²" are absent. It does not say the two signals "set out together" (ESO does not).

## 2. What the field guide adds and what it leaves alone
- **Adds** "The interval field guide" after the tutor's explanation and the existing "Going further" list, seven sections. **Leaves alone:** Parts 1 to 3, the Words box, the link list, tutor points 1 to 8 and every earlier number.
- **Our own picture** "Every observer's two readings sit on one curve": time between the ticks against distance between them, the curve of every reading with time² − distance² = 1, dots for the lab, the clock itself and a trial observer; clock-speed buttons (0.3c, 0.6c, 0.9c), an observer-speed slider (−0.9c to +0.9c) and a table of five observers with a "Moon distances" column. Full caption, worked moment (0.6c: 1.25 × 1.25 − 0.75 × 0.75 = 1.00), three-part look-fors, "Where the real picture comes from".
- **One ESO picture:** `public/images/spacetime-geometry/gw170817-merging-neutron-stars-eso1733a.jpg` (artist's impression eso1733a; credit "ESO/L. Calçada/M. Kornmesser"; CC BY 4.0 per ESO's copyright page; ESO's 1,280-pixel screen size). Viewed before the caption was written. The caption says that reading the curved bands as gravitational waves is our guess, not ESO's. **Restart the dev server and hard-reload if it does not show.**
- **New physics-module numbers (6 new tests, 28 in the file):** `LIGHT_SECOND_KM`, `MOON_DISTANCE_KM`, `ESO_GW170817`, `lightSecondsToKm`, `moonDistancesForLightSeconds`, `intervalCurveTime`, `readingsForObservers`, `GUIDE_OBSERVER_SPEEDS`, `GUIDE_CLOCK_SPEEDS`, `GUIDE_SLIDER`, `intervalSpread`. No existing function changed; no new physics. **Left out on purpose:** the reason for the minus sign, light cones and the zero-or-negative question (Spacetime Geometry 2 onward); a test checks the guide does not teach them.

## 3. Where each claim comes from (read 2026-12-19 unless noted)
| # | Source | Read how | What it gives |
|---|---|---|---|
| E1 | ESO eso1733 (16 Oct 2017), image page eso1733a, ESO copyright page | raw HTML, helper | detection 17 Aug 2017; "about two seconds later"; NGC 4993 "about 130 million light-years"; the picture, its caption and credit; CC BY 4.0 |
| M1 | NASA Moon Fact Sheet (last updated 11 Jan 2024) | helper | semimajor axis 0.3844 × 10⁶ km; "roughly ranges from 357,000 km to 407,000 km" |
| N1 | NIST, "The Meter" (updated 28 May 2026) | helper | c "locked" at 299,792,458 m/s since 1983 |
| EO | Einstein Online, "Time dilation on the road" and glossary entry "spacetime" | helper | observers disagree on time and distance; "agree as to what events there are"; **no interval** |
| Earlier | NASA Fermi page, LIGO summary, Wikisource's Minkowski lecture | read 2026-12-01 | Fermi and LIGO figures; the lecture's date, 21 Sep 1908 |

**Gaps (§29 rule 3(c)):** no plain official page on the spacetime interval itself (Einstein Online's pages are partial; NASA's Space Place has none; CERN's and NASA Science's search not tried). Original papers on GRB 090510 and GW170817 not read.

## 4. The guide (as built)
Seven sections: (1) myth, fact or mystery (seven rows); (2) the picture, buttons, slider and table; (3) ESO's picture with its caption; (4) a five-row timeline (21 Sep 1908 to 16 Oct 2017); (5) how sure; (6) where the sources differ (1.7 s against "about two"; 100 against 130 million light-years; NASA's 10⁻¹⁷ against our 4 × 10⁻¹⁸ arithmetic; the Moon's range; translations; not covered); (7) four new links and a source note.

## 5. Corrections made on the way
- The first hook said "a lot of observers who do not agree" and the first caption said speeds "matched"; both tripped the render tests' spoiler and verdict checks and were reworded.
- The headline first said the signals "set out together"; ESO does not say so, so it now says they "reached Earth about two seconds apart".
- Picture labels first overlapped near the bottom of the curve; they now sit on short lines, and the curve's own label moved inside the V.

## 6. Open
- ESO's "about two seconds" and LIGO's 1.7 s are both shown; the hook uses ESO's.
- Not checked: sections 1 and 4 to 7 by eye, narrow widths, dark mode, other browsers, whether the four new links open; no deliberate-break pass on the new render tests; the clock-speed buttons were seen only at 0.3c and 0.6c.
