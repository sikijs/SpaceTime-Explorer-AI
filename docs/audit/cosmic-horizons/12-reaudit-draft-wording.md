# Re-audit draft wording: Cosmic Horizons Experiment 12 (Betelgeuse and its companion), step 2 of the second pass
Date: 2026-12-10 | **DRAFT for the owner's line-by-line approval (CLAUDE.md §28.1). Nothing here is built.** | Covers gap-report items 3 (hook), 4 (pictures, links, field guide outline) and 7 (dates), plus the mass question the source re-check raised. Items 1 and 2 (Start over, lock note) are already built and checked, uncommitted.

Sources: `12-reaudit-source-recheck.md` (2026-12-10); image pages read in a browser on 2026-12-10 (ESA/Hubble `opo9604a`, `opo2602`; ESO `eso2611b`, read earlier through a helper); the three picture files were downloaded and looked at.

## 0. A catch about the pictures (§12): where each one may go
Prediction 1 asks how far out Betelgeuse's surface would reach if it sat where the Sun is. Prediction 2 asks how often noise alone would make a spot as strong as the reported 1.5 sigma.
- **The 1996 Hubble picture gives Prediction 1 away.** Its own drawing includes a "Size of Star" bar beside bars for "Size of Earth's Orbit" and "Size of Jupiter's Orbit". It can only appear after the learner has predicted.
- **ESO's SPHERE picture bears on Prediction 2.** A bright spot with a cross-hair invites the reading "this is real" before the learner has judged how strong a 1.5 sigma spot is. It also reports the newer, higher mass. After the run.
- **The artist's concept of the wake is safe before the run.** It is labelled "Artist's Concept", shows a companion and a wake, and gives neither answer. (It does show the companion about one star-diameter from the star's centre; the introduction already says the companion would move through the star's outer atmosphere.)

So: **one picture in the introduction (the artist's concept), two in the field guide after the tutor (1996 Hubble, ESO SPHERE).** Owner may prefer the SPHERE picture beside the results; I recommend the field guide.

## 1. The hook (opens the introduction, above the status line)
Gives neither answer. No number about size or sigma.
> **Hidden in the glare of one of the brightest stars in the sky, there may be a second star.** Betelgeuse is the orange-red star on Orion's shoulder, a red supergiant near the end of its life. For years astronomers have suspected something small circles it, so close that it moves through the star's outer atmosphere. In 2025 a team announced they had probably seen it, and in 2026 more teams reported signs of it. We are about to ask you two questions about the star, and then show you how sure anyone can be.

Check against sources read: "orange-red", "Orion's shoulder", "red supergiant" are the introduction's and NASA's; "so close that it moves through the star's outer atmosphere" is the CfA and ESA/Hubble wording of 5 January 2026 (the page's "companion ... passing through the extended outer atmosphere of the supergiant"); "in 2025 ... probably seen" (Howell; "probable direct-imaging detection"); "in 2026 more teams reported signs" (Dupree 2026, Matthews 2026, Montargès 2026). "Hidden in the glare" is the introduction's existing phrasing (it says "hidden in its glare"). Nothing claims it is confirmed.

## 2. Dates and the status line ("as of December 2026")
- **Status line (`:887`):** "Where this stands (as of December 2026): Betelgeuse is a red supergiant, near the end of its life. Whether it has a companion star is still being tested, with reports in 2025 and 2026 and the next good chance for a direct look on 26 November 2027 (from a 2025 paper). What the evidence adds up to is shown after you press Run, so that you can guess first."  (the date's source becomes Howell and others, not NASA's release, which says only "November 2027".)
- **Links line (`:1034`) and Results status label (`:1411`):** "as of December 2026".

## 3. The mass question (owner's decision 1; the Results status label, Table 3, the tutor's explanation and the chapter summary are all affected)
Today's label says: "**Open:** the companion's mass (estimates run from about 1.2 to 1.6 solar masses, and one analysis excludes more than about 1.5) and its exact nature." The page's physics default for the companion's mass is 1.6.

What the sources read say:
| Source | Companion mass |
|---|---|
| Goldberg, Joyce and Molnár (2024) | M sin i = 1.17 ± 0.7 solar masses (abstract as printed; a minimum mass, from the star's wobble) |
| Howell and others (2025) | about 1.6, range about 1.4 to 2.0, from a 10-million-year isochrone; "in disagreement" with another work's 0.6 |
| Montargès and others, ESO (28 July 2026) | "around two to three times the mass of the Sun" |

**Recommended wording** (reports the newer claim, changes no number the page calculates, changes no physics):
> **Open:** the companion's mass and its exact nature. Estimates differ: about 1.2 solar masses (Goldberg and others 2024, a minimum from the star's wobble), about 1.4 to 2.0 (Howell and others 2025), and about two to three (ESO's announcement of 28 July 2026, from a new VLT image). Each rests on different assumptions, and none has been confirmed by a second view. ESO says a second look, about a year later and on the other side of the star, is still needed.

and in the "Strong evidence" line: "**Strong evidence:** it has a companion. Several independent signs agree with an orbit of about 6 years, and a new image from ESO's Very Large Telescope (July 2026) is described by ESO as the strongest evidence yet. No view has yet been confirmed by a second look."

(The words "one analysis excludes more than about 1.5" are dropped: I have no source in this pass for them. **Owner's choice** if you want it kept.)
**Open for the owner:** the page's companion-mass *control* (Part 2) has a default of 1.6 and runs to a range the specification fixed in 2026-10. It is a "trial value" control, so it need not change, but its stated range should include 3. I have not looked at the range; the physics step would check it. Not changed.

## 4. Pictures (credited; captions written from what the files show, which I opened and looked at)
Files would be copied into `public/images/cosmic-horizons-12/` so the page does not depend on the sites' addresses. A dev-server restart and hard reload are then needed to see them (owner's note).

### Picture A (in the introduction, after "The question"): the artist's concept of the wake
Credit line: **Credit: NASA, ESA, E. Wheatley (STScI); science: A. Dupree (CfA).** Source: ESA/Hubble `opo2602` (5 January 2026, 3840 x 2160; the screen copy shown here is smaller). ESA/Hubble's usage page says its images are released under Creative Commons Attribution 4.0 International, with the credit clear and unaltered and any edits stated (read on `esahubble.org/copyright/` by a helper, 2026-12-10); the image page states no licence of its own.

> **An artist's idea of Betelgeuse and its companion.** This is an illustration, not a photograph. Nobody has taken a picture like this.
>
> **How to read this picture.**
> - **The glowing ball in the middle** is Betelgeuse, drawn with a mottled, bubbling surface. Its true surface cannot be seen so sharply by any telescope.
> - **The wide orange haze round it** is the star's extended outer atmosphere, a thin, huge cloud of gas that surrounds the star far beyond its surface.
> - **The tiny white dot below the star** is the companion star. ESA/Hubble says it is "not to scale": it would be a pinprick next to Betelgeuse, which is hundreds of times larger. Its distance from the star is to scale compared with the star's width.
> - **The dark red curve** is the wake, a trail of denser gas that astronomers think the companion stirs up as it moves through the star's atmosphere. It starts thin at the companion and widens as it spreads out. The words "Artist's Concept" are printed in the corner.
>
> **What to look for.** **Look at:** the tiny dot and the dark curve that starts at it. **What it means:** a small star orbiting very close to a giant one would drag a trail of gas behind it, much as a boat leaves a wake. **Why it matters:** this wake is one of the signs astronomers have looked for, because the companion itself is almost too faint to see in the star's glare.
>
> **Where the real picture comes from.** *Measured:* nothing. *Calculated here:* nothing. *Imagined:* the whole picture is an artist's idea, made by STScI for NASA and ESA to show the result of a 2026 study led by Andrea Dupree. It carries no number and shows no measurement.

(Words "bubbling" and "mottled" are from my looking at the file; ESA/Hubble's own description says "the disk of a red-orange star ... surrounded by a diffuse orange cloud ... a yellow dot ... a dark red cloud". The dot looks white to me; their description says yellow; I would write "tiny bright dot". The sentences about the wake and the companion's size are ESA/Hubble's. "Much as a boat leaves a wake" is my own comparison (§15). **Owner decides.**)

### Picture B (field guide, after the tutor): Hubble's 1996 picture
Credit line: **Credit: Andrea Dupree (Harvard-Smithsonian CfA), Ronald Gilliland (STScI), NASA and ESA.** Source: ESA/Hubble `opo9604a` (released 10 December 1996, 2761 x 2025 px, a collage). Same licence note as Picture A.

> **The first direct picture of the surface of a star other than the Sun.** Hubble's Faint Object Camera took this ultraviolet picture of Betelgeuse in 1996. The page it comes from calls it "the first direct image of a star other than the Sun".
>
> **How to read this picture.**
> - **The orange and yellow blob (top left)** is Betelgeuse as Hubble saw it. It is about as sharp as the camera could make it. The colours were added by the scientists: they show how bright each part is, not what colour the star "really" is.
> - **The three bars below it** are drawn to the same scale as the blob. "Size of Star" is the longest. "Size of Earth's Orbit" is a short bar. "Size of Jupiter's Orbit" is longer than Earth's and shorter than the star's.
> - **The black square with white dots (right)** is a wide view of the sky: the stars of Orion, joined by thin lines into the shape of the Hunter. Betelgeuse is the bright star at the upper left, marked by four short yellow lines.
>
> **What to look for.** **Look at:** the "Size of Star" bar next to the "Size of Jupiter's Orbit" bar. **What it means:** on this picture's own scale the star is wider than Jupiter's whole orbit. (This is the answer to your first question, now shown.) **Why it matters:** this is the same fact your Picture 1 drew from the star's angle and distance; a picture taken thirty years ago already showed it.
>
> **Where the real picture comes from.** *Measured:* the blob is a real Hubble image from 1996, with colour added to show brightness. *Calculated here:* nothing. *Imagined:* nothing; the bars are NASA's and ESA's own scale marks.

(**Careful:** my reading of the bars is from looking at the picture. The star bar is visibly the longest; whether it is "wider than Jupiter's whole orbit" depends on whether the Jupiter bar shows the orbit's radius or its diameter, which the picture does not say. This page's own Picture 1 says the star's radius is 3.1 to 4.1 AU against Jupiter's orbit at 5.2 AU, so the star is smaller than Jupiter's orbit. **I recommend the caption say only "the longest bar, longer than the Jupiter and Earth bars", and not the "wider than" line.** The first draft above shows the risk; the final wording takes it out. The picture's distance of "650 light years" is on its page; the page uses 168 parsecs (about 550 light-years).)

### Picture C (field guide, after the tutor): ESO's SPHERE image of the candidate companion
Credit line: **Credit: ESO/M. Montargès et al.** Source: ESO `eso2611b` (28 July 2026, 1009 x 1006 px). ESO's usage page: Creative Commons Attribution 4.0 International, credit clear and unaltered, any change stated (read 2026-12-10).

> **The newest image of the candidate companion, from ESO's Very Large Telescope (July 2026).** A picture taken with the SPHERE instrument in December 2024, with Betelgeuse's own light removed by computer.
>
> **How to read this picture.**
> - **The white circle in the middle** marks where Betelgeuse itself is. Its glare has been subtracted, so the circle looks empty.
> - **The bright spot with white tick marks (lower left)** is the candidate companion, as marked by the team.
> - **The yellow and brown ripples all over the picture** are not stars. They are leftover patterns from the telescope and from the subtraction, a kind of noise.
>
> **What to look for.** **Look at:** the marked spot and the ripples around it. **What it means:** the spot stands out from the ripples, but the ripples are of similar brightness in places, so it takes a careful analysis to say how likely it is that the spot is real. ESO says it is the strongest evidence yet, and also that a second look, about a year later and on the other side of the star, is still needed. **Why it matters:** this is how hard the question is: a real signal and the noise look alike, which is exactly what the sigma number measures.
>
> **Where the real picture comes from.** *Measured:* a real image from ESO's VLT/SPHERE, December 2024, processed by the team. *Calculated here:* nothing. *Imagined:* nothing. It does not show the star's surface or the companion's size.

(The "ripples of similar brightness in places" is my reading of the picture, not ESO's wording; it is the same message as Picture 3 of this page. ESO's own caption says only: circle = removed Betelgeuse, bright source consistent with Betelgeuse B. **Owner decides** whether to keep my sentence about the ripples.)

## 5. Links added (each fetched and read, by a helper; 2026-12-10)
- **ESO: "Astronomers find strongest evidence yet that Betelgeuse has a companion"** (`https://www.eso.org/public/news/eso2611/`): ESO's account of the 28 July 2026 result and its call for a second look. After the results (the page's list of papers), because it states a mass.
- **ESA/Hubble: Betelgeuse and wake of its companion star** (`https://esahubble.org/images/opo2602/`): where picture A comes from, with ESA/Hubble's description.
- **ESA/Hubble: The Atmosphere of Betelgeuse** (`https://esahubble.org/images/opo9604a/`): the 1996 picture and its page. Field guide.
- **CfA release** (already linked): keep.
- **Montargès and others (A&A, 2026), "VLT/SPHERE images the candidate companion of Betelgeuse"**: the paper itself was **not read** and its arXiv or DOI address was not found; not linked until fetched.
- **§29 rule 3(c) gap recorded:** no plain official page found for what "sigma" means.
- **Distances.** One sentence added to the introduction, as the sources differ: "Sources give Betelgeuse's distance as roughly 550, 650, 700 or 750 light-years; this page uses 168 parsecs, about 550 light-years, from the 2020 study the 2025 paper uses. Your distance control in Part 2 covers the range." (Check: 168 pc x 3.2616 = 548 light-years.)

## 6. The field guide (outline only; full wording after the outline is approved)
Six sections, as for Experiments 9 to 11, after the tutor's explanation:
1. **Myth, fact or still a mystery?** Three cards: "Betelgeuse is about to explode" (NASA's page, updated March 2026, says about another 100,000 years, read by a helper; the specification already records this); "The companion has been photographed and confirmed" (a probable detection at about 1.5 sigma in 2025; ESO's strongest-yet image in 2026; a second look still needed); "We know how far away Betelgeuse is" (the sources give different distances).
2. **"What each sign shows" (the interactive piece):** pick one of five signs of a companion (the long cycle; the 2025 picture; the wake; the radio shape; the 2026 SPHERE picture) and see what it measures, the year, how strong the source says it is, what it cannot tell you. Numbers (1.5 sigma; the 2170-day cycle; the three mass claims) as module constants with their sources, tested.
3. **Picture B and Picture C** with their captions.
4. **A timeline:** Goldberg 2024; Howell 2024 observation and 2025 paper; Dupree 5 January 2026; Matthews 3 August 2026; ESO 28 July 2026; the next elongation, 26 November 2027 (from Howell and others, "not yet"); eight rows with sources.
5. **How sure are we?** and **What the bodies say** (NASA, ESO, CfA, ESA/Hubble), in our words.
6. **What this guide does not tell you.**

## 7. Tests the build would add
- the hook before "The question", containing none of: "Jupiter", "Mars", "Earth's orbit", "sigma", "1.5", "million", "1 time in";
- no "as of October 2026" on the page; "as of December 2026" present;
- Picture A with its credit, "Artist's Concept"-style note, "How to read", Look at / What it means / Why it matters and "Where the real picture comes from"; **Pictures B and C absent before the tutor's explanation** (§12) and present after;
- the status label no longer says "excludes more than about 1.5", and mentions ESO's two to three solar masses; every added link opens in a new tab.

## Decisions for the owner
1. **The hook:** approve as drafted?
2. **The mass wording (section 3):** approve the recommended version (reports ESO's newer, higher claim; drops "one analysis excludes more than about 1.5" for lack of a source)? Or keep that phrase?
3. **Pictures:** approve A in the introduction and B and C in the field guide after the tutor (the reason is in section 0)? The captions need the corrections noted under B and C.
4. **The distance sentence** in the introduction?
5. **The field guide outline** (section 6): approve, then I draft its full wording?
6. **Next:** physics (module constants for the field guide's "signs" with tests), then build, check in Chrome, then docs and the commit when you ask.

## Not read or not verified
The A&A paper behind eso2611 and ESO's page in full; the journal version of Howell and others; the licence wording on each image page itself (taken from the two sites' usage pages); whether the Part 2 companion-mass control's range includes 3; the tutor's and the chapter summary's wording on mass.
