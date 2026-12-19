# Draft wording: Spacetime Geometry Experiment 4 (What You See Is the Past), opening hook and field guide ("the seeing the past field guide")
Date: 2026-12-19 | Status: **BUILT on 2026-12-19 on the owner's standing "approve all defaults" (Step 10 instructions of 2026-12-15). APPROVED by the owner on 2026-12-19 ("approved. update specs and commit"), including the picture's licence position as stated.** Step 10 of the clean-up plan, the fourth of Spacetime Geometry's ten experiments.

## 1. The opening hook (introduction)
**Placement:** a callout above "The question", amber bar. **Heading:** "Hubble watched the light of one star's outburst reach Earth twice, months apart."
**Text:** in 2002 a star called V838 Monocerotis, "about 20,000 light-years from Earth", flared up; NASA says its light "travels to the dust and then is reflected to Earth", and "Because of this indirect path, the light arrives at Earth months after light coming directly toward Earth from the star itself." Then: everything we see is light that has been on a journey; when something moves while its light is on the way, where does it look to be, and does it look the way it really moves? Guess first.
**Spoiler rule (§12):** says nothing about an image that seems to move faster or slower, or any speed. A render test checks "faster", "slower", "illusion", "apparent", "expanding", "balloon", "speed of light", "1.5", "toward the lab" and "approach" are absent.

## 2. What the field guide adds and what it leaves alone
- **Adds** "The seeing the past field guide" after the tutor's explanation and the existing "Going further" list, seven sections. **Leaves alone:** the introduction, Parts 1 to 3, Panel B and the white ring, the Words box, the link lists, tutor points 1 to 10 and every earlier number.
- **Our own picture** "How fast does the image move, for every real speed?": real speed (0 to 0.9c) across, image speed (0 to 9c) up; a teal curve for a spaceship coming toward the lab (v ÷ (1 − v)), a blue curve for one going away (v ÷ (1 + v)), a dashed diagonal (image speed = real speed), an amber line at the speed of light, a ring where the teal curve crosses it (a real 0.5c), and a pink dotted trial line with two dots; speed buttons (0.3c, 0.5c, 0.6c, 0.9c), a slider and a table. Worked moment: 0.6 ÷ (1 − 0.6) = 1.5c and 0.6 ÷ (1 + 0.6) = 0.375c; at 0.9c, 9c and 0.474c. The comparison is postcards (the tutor's), not a whistle (which edges toward Spacetime Geometry 8's Doppler shift). Full caption, three-part look-fors, "Where the real picture comes from".
- **One NASA picture:** `public/images/spacetime-geometry/v838-mon-light-echo-nasa-esa-bond.jpg` (the four Hubble frames of the V838 Monocerotis light echo dated 20 May, 2 September, 28 October and 17 December 2002; credit "NASA, ESA and H.E. Bond (STScI)"). **Licence position, to be confirmed by the owner:** NASA's page prints no licence; NASA's media usage guidelines (read 2026-12-19) say its content is "generally not subject to copyright in the United States" and may be used for educational purposes if NASA is acknowledged; ESA is also credited, and ESA/Hubble's licence page (CC BY 4.0, read on 2026-12-02 for the M87 picture) could not be fetched again today. The credit is kept in full and the caption says all this. Viewed before the caption was written. **Restart the dev server and hard-reload if it does not show.**
- **New physics-module numbers (5 new tests, 46 in the file):** `GUIDE_SPEED_BUTTONS`, `GUIDE_SPEED_SLIDER`, `imageSpeedRow`, `realSpeedForImageSpeed`, `V838_MON`, `daysBetweenDates`, `apparentEdgeSpeed`, `v838ApparentEdgeSpeed`. No existing function changed; the curves reuse `closedFormImageSpeed`. **Left out on purpose:** aberration, colour and the fast cube (Spacetime Geometry 7 to 10); a test checks the guide does not teach them. The echo's speed is NOT derived from the spaceship formula (an echo's geometry differs), and the guide says so.

## 3. Where each claim comes from (read 2026-12-19 unless noted)
| # | Source | Read how | What it gives |
|---|---|---|---|
| V1 | NASA, "Hubble Watches Light from Mysterious Erupting Star Reverberate Through Space" (26 Mar 2003) | helper | "about 20,000 light-years"; light "reflected to Earth" arrives "months after" the direct light; "continuously changing cross-sections"; no faster-than-light statement in the text read |
| V2 | NASA, "Light Echo from Star V838 Monocerotis" (image page) | helper | "apparent diameter of the nebula appears to balloon from 4 to 7 light-years"; "the illusion that the dust is expanding into space faster than the speed of light"; "the dust shells are not expanding at all"; credit "NASA, ESA and H.E. Bond (STScI)"; no licence printed |
| V3 | the picture itself | downloaded and viewed | four frames dated 20 May, 2 September, 28 October, 17 December 2002 |
| G1 | NASA media usage guidelines (updated 27 Oct 2026) | helper (read earlier today for Spacetime Geometry 2) | reuse and credit rules |
| Earlier | the sources of tutor points 7 to 10 (NASA, NRAO, Cohen, the M87 papers), the ESA/Hubble licence page | read 2026-12-02 | not re-read today |

**Gaps (§29 rule 3(c)):** no plain official page gives this page's formula for a straight-line image. Not found (the helper guessed URLs that returned 404): a NASA page for the Webb record galaxy, for Betelgeuse's light-travel time and for lunar laser ranging; none is used. The helper's "last updated 20 March 2025" for the release came from a summary of the page's end and is stated as such.

## 4. The guide (as built)
Seven sections: (1) myth, fact or mystery (seven rows); (2) the picture, buttons, slider and table; (3) NASA's four photographs with caption; (4) a five-row timeline (31 Aug 1994 to Jan 2026); (5) how sure; (6) where the sources differ (NASA's two pages; the rough 2.6 times; the licence; the jet's speed; echo against spaceship; not covered); (7) three new links and a source note.

## 5. Corrections made on the way
- The receding image at 0.6c first showed "0.37c" (rounding of 0.375); the guide now shows three significant figures so it matches the page's "0.375c".
- The first comparison, a train's whistle, was replaced by the tutor's postcards.
- Chart labels crowded the bottom right at high speeds; the diagonal's and the blue curve's labels moved into a legend.
- The echo's "about 2.6 times the speed of light" is flagged as rough (rounded sizes; NASA's "first" and "last" images taken to be the 20 May and 17 December panels).

## 6. Open
- Not checked: sections 1 and 4 to 7 by eye, narrow widths, dark mode, other browsers, whether the three new links open, the slider by hand at its ends; no deliberate-break pass on the new render tests.
