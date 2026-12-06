# Draft wording, Stage 1: Evidence and Imagination 7 (is the microwave sky equally warm in every direction?)
Date: 2026-12-06 | **DRAFT for the owner's line-by-line approval (CLAUDE.md §28.1). Nothing is built.** Covers gap-report items G1, G2, G12 and G5. Stage 2 (Words box, links, source updates) and Stage 3 (field guide, tutor, render tests) follow after this stage is approved. Findings: `07-research-findings.md`.

## G1. Start over (behaviour, no new learner wording)
- Visible from the first screen.
- Greyed out until a guess is chosen or a run exists, and while a run is playing.
- Pressing it clears both guesses, the run, the results and the tutor's progress. (Part 2's two settings already reset; this stays.)

## G2. Locked-prediction note (after Run, under the two questions)
> **Your predictions are locked while you try other settings. To change them, press Start over.**

## G12. Housekeeping (no learner-facing change)
Replace the stale "DRAFT of 2026-11-02" and "Steps 2 to 7" comments in the four components and the comment above the chapter entry in `App.tsx` with a plain description of what each holds.

## G5. One real picture, after the run (Part 3, directly under the "Where this stands" box and above Table 1)
**Why after the run:** it shows the pattern the learner is asked to predict (§12). **Why this one:** it is NASA's own three-panel picture of the dipole, with NASA's own description (read), a public-domain licence (as Commons records it) and no other claim. Looked at on screen: three whole-sky ovals as NASA describes.

**Heading and caption:**
> **What the real sky looked like to a satellite.** Here are three maps of the whole sky, made from four years of measurements by NASA’s COBE satellite (its Differential Microwave Radiometers). Each map flattens the whole sky into an oval, the way a world map flattens the globe. The Milky Way, our own galaxy, runs as a band across the middle of each one. Hot and cold areas are shown in colour.
>
> **How to read the three maps.**
> - **The top map** is the sky as the satellite measured it, before anything is taken out. NASA describes it as a smooth change between relatively hot and relatively cold areas, from the upper right to the lower left.
> - **The middle map** is the same sky after that smooth pattern is subtracted. What is left is blotchy, with the Milky Way’s band across the middle.
> - **The bottom map** is the same again, after a model of the Milky Way’s own glow is subtracted as well. The grey band is the strip that is cut out.
> - **The colours** show *where* it is hotter or colder, not *by how much*. NASA says each image has been “histogram equalized”, which makes the link between colour and temperature uneven, and tells readers to use the data for numbers. No colour key is printed on the picture.
>
> **What to look for.**
> - **Look at:** the smooth, two-sided pattern in the top map. **What it means:** one side of the sky is relatively warm and the opposite side relatively cool, changing smoothly between them. NASA says this pattern is only about one thousandth of the sky’s brightness. **Why it matters:** this is the real pattern that Picture 2 put a size on, seen across the whole sky.
> - **Look at:** how different the middle map looks once the smooth pattern is gone. **What it means:** what is left is made of much finer blotches. NASA puts them at about one part in 100,000, which is about 100 times smaller than one part in 1,000. **Why it matters:** the two-sided pattern is by far the biggest pattern in the sky, so it has to be taken out before anything finer can be seen.
>
> **Where the real picture comes from.** **Measured:** all three maps, by NASA’s COBE Science Team (the Differential Microwave Radiometers, four years of data, smoothed to about 10 degrees). **Calculated by NASA, not here:** removing the smooth pattern, and the model of the Milky Way’s glow that is subtracted in the bottom map. **Calculated here:** only the “100 times”, from NASA’s two figures. **Imagined for the question:** nothing.
>
> *Credit: NASA/COBE Science Team (the COBE datasets were developed by the NASA Goddard Space Flight Center under the guidance of the COBE Science Working Group). Licence: public domain, as Wikimedia Commons records it. Source: NASA LAMBDA, “COBE DMR Images” (`lambda.gsfc.nasa.gov/product/cobe/dmr_image.html`); file “CMB temperature at 53 GHz (COBE satellite, 4-year DMR dataset)” on Wikimedia Commons. Resized if needed, no other change.*

*Facts: the three panels and their order, “smoothed to an effective angular resolution of 10 degrees”, “only one thousandth the brightness of the sky” and “one part in 100,000” are NASA's page, read in full. “From the upper right to the lower left” is NASA's too. “Four years” and the Differential Microwave Radiometers are NASA's and the Commons description's. The grey band as “the strip that is cut out” is my reading of NASA's note that an area around the Galactic plane was excluded; it is stated as such.* The "100 times" is 10⁻³ ÷ 10⁻⁵, to be added to the module with a test (a ratio helper) before the build.

**Not shown:** the two-year map `COBE CMB uncorrected.png` (a preliminary map that NASA says was superseded). [Default: **leave it out.**]

## Questions (defaults in brackets)
1. Approve the Start over behaviour and the locked note as written? [Yes.]
2. Use the three-panel COBE picture after the run, with the caption above? [Yes.]
3. Leave the two-year map out? [Yes.]
4. Build this stage next (the ratio helper with a test first, then the picture and caption, the Start over change, the comment housekeeping and render tests, a browser check), then stop for your review? [Yes.]

## Not checked
The caption's description of the middle and bottom panels (the red band, the grey strip) is from what I saw on screen and NASA's text; the picture has no colour key. The reuse terms on NASA's page itself are not read (it prints only the credit).
