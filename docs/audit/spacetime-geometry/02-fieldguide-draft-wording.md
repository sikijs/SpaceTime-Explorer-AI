# Draft wording: Spacetime Geometry Experiment 2 (Light Cones), opening hook and field guide ("the light cone field guide")
Date: 2026-12-19 | Status: **BUILT on 2026-12-19 on the owner's standing "approve all defaults" (Step 10 instructions of 2026-12-15). APPROVED by the owner on 2026-12-19 ("approved. update specs and commit").** Step 10 of the clean-up plan, the second of Spacetime Geometry's ten experiments.

## 1. The opening hook (introduction)
**Placement:** a callout above "The question", amber bar. **Heading:** "On 18 November 2026 a spacecraft became the first human-made object to be a full day away, at the speed of light."
**Text:** NASA says Voyager 1, launched in 1977, reached one light-day from Earth that day, about 16.1 billion miles; its project manager: "Even traveling at the speed of light, signals now take 24 hours to reach the spacecraft and 24 hours to reach us." A question sent today gets its answer two days later (our sum). So whatever anyone on Earth does now, nothing from here can touch Voyager 1 for a whole day. Is there a way to tell, for any two events, whether one could reach the other? Guess first.
**Spoiler rule (§12):** does not name the cone's regions, the speed-needed test, "only light" or which region means which answer. A render test checks "reachable", "unreachable", "speed needed", "light only", "only light", "inside", "outside", "interval" and "light cone" are absent.

## 2. What the field guide adds and what it leaves alone
- **Adds** "The light cone field guide" after the tutor's explanation and the existing "Going further" list, seven sections. **Leaves alone:** Parts 1 to 3, the Words box, the link lists, tutor points 1 to 10 and every earlier number.
- **Our own picture** "Real places on the light cone": log-log chart of the time available (1 second to 1,000,000 seconds) against distance (1 to 100,000 light-seconds), both scales drawn the same size so the "only light: distance = time" line is at 45 degrees; green tint below it (reachable), red above (unreachable); five dashed lines for the Moon, Mars at its closest, the Sun, Mars at its farthest and Voyager 1; time buttons (1 second, 1 minute, 1 hour, 1 day, 2 days), a log slider and a table (distance, light needs, speed needed, case). In exactly 1 day Voyager 1 is the light-only case (86,400 ÷ 86,400 = 1). Full caption, worked moment, three-part look-fors, "Where the real picture comes from".
- **One NASA picture:** `public/images/spacetime-geometry/voyager-1-light-day-nasa-jpl-caltech.jpg` (NASA's artist's concept from the release, credit "NASA/JPL-Caltech"; NASA's media usage guidelines: content "generally not subject to copyright in the United States", educational use allowed, NASA to be acknowledged as the source; the 1,280-pixel version converted from PNG to JPEG, otherwise unaltered). Viewed before the caption was written. The caption says that reading the beam as the craft's signal is our guess, not NASA's. **Restart the dev server and hard-reload if it does not show.**
- **New physics-module numbers (8 new tests, 34 in the file):** `kilometresToLightSeconds`, `VOYAGER_1_LIGHT_DAY_SECONDS`, `SUN_MEAN_DISTANCE_KM`, `PLACES`, `placeReach`, `reachForAllPlaces`, `REACH_TIME_BUTTONS`, `REACH_SLIDER`, `reachSliderSeconds`, `earliestArrivalSeconds`, `countReachable`, `VOYAGER_1_SPEED_KM_PER_HOUR`, `speedAsFractionOfLight`. No existing function changed; the verdicts reuse `classifyEventPair`. **Left out on purpose:** the order of events (Spacetime Geometry 3), seeing the past (4), the cone in three directions; a test checks the guide does not teach them. A second observer's verdicts for the big numbers are not shown: the existing zero tolerance (10⁻⁹) is too tight for squares of 86,400.

## 3. Where each claim comes from (read 2026-12-19 unless noted)
| # | Source | Read how | What it gives |
|---|---|---|---|
| V1 | NASA, "NASA's Voyager 1 Makes History Reaching One Light-Day From Earth" (19 Nov 2026) | helper | reached one light-day 18 Nov 2026; "about 16.1 billion miles (25.9 billion kilometers)"; 24 hours each way; "about 38,000 mph (61,155 kph)"; commands weekly; no science data since 14 Nov; confirmed with the carrier signal and trajectory calculations; the picture and its credit |
| V2 | NASA, "What Is a Light-Day?" (updated 24 Nov 2026) | helper | 16,094,799,096 miles; Sun "about eight minutes and 20 seconds"; 49 years, two months and 11 days |
| S1 | NASA Sun Fact Sheet (updated 9 May 2024) | helper | mean distance 149.6 × 10⁶ km |
| G1 | NASA media usage guidelines (updated 27 Oct 2026) | helper | reuse and credit rules |
| M1 | NASA Moon Fact Sheet | read earlier today (Spacetime Geometry 1) | 384,400 km |
| Earlier | CERN, OPERA, ICARUS, NASA's two Mars pages | read 2026-12-02 | OPERA and ICARUS bounds; Mars 3 to 22 minutes |

**Gaps (§29 rule 3(c)):** no plain official page on the light cone itself (searched 2026-11-19, 2026-12-02; not re-searched). NASA's Voyager 1 blog post on data resuming (8 December) not read, only its teaser. Original papers not read.

## 4. The guide (as built)
Seven sections: (1) myth, fact or mystery (seven rows); (2) the picture, buttons, slider and table; (3) NASA's picture with its caption; (4) a five-row timeline (21 Sep 1908 to 18 Nov 2026); (5) how sure; (6) where the sources differ (Mars 3 to 22 against about 4 to 24 minutes; the light-day in miles and kilometres; the Sun's 8 min 20 s; Voyager 1's health; CERN's 20 ppm against the paper; not covered); (7) four new links and a source note.

## 5. Corrections made on the way
- The first chart's green tint spilled past the top edge, the Moon's distance showed as "1" in the table, the region labels collided with the trial label and the legend was cut off; all fixed after viewing in Chrome.
- The "1 day" button first went through a logarithm and landed a hair off 86,400 seconds, so Voyager 1 showed red instead of amber; the time is now kept in seconds.
- Mars at its closest (188 light-seconds) is nearer than the Sun (499), so the places are listed in that order.

## 6. Open
- Not checked: sections 1 and 4 to 7 by eye, narrow widths, dark mode, other browsers, whether the four new links open, the slider by hand at its extremes; no deliberate-break pass on the new render tests.
