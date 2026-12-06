# Draft wording, Stage 1: Evidence and Imagination 6 (the early universe's recipe)
Date: 2026-12-06 | **DRAFT for the owner's line-by-line approval (CLAUDE.md §28.1). Nothing is built.** Covers gap-report items G1, G2, G12 and G5. Stage 2 (Words box, links, source updates) and Stage 3 (field guide, tutor points, render tests) follow after this stage is approved. The PDG findings are in `06-research-findings.md`.

## G1. Start over (behaviour, no new learner wording)
- Visible from the first screen.
- Greyed out until a guess is chosen or a run exists, and while a run is playing.
- Pressing it clears both guesses, the run, the results and the tutor's progress, **and puts Part 2's two settings back to 180 seconds and the real mass difference**.

## G2. Locked-prediction note (after Run, under the two questions)
> **Your predictions are locked while you try other settings. To change them, press Start over.**

## G12. Housekeeping (no learner-facing change)
Replace the stale "DRAFT of 2026-11-01" and "come in later steps" comments in the four components with a plain description of what each file holds.

## G5. Images in the introduction
**Only one image passed the check:** the ESA Planck map of the oldest light. No licence was found for the Large Binocular Telescope or the Subaru Telescope, and no ESA/Hubble picture of a very metal-poor galaxy was found. **Decision for you: use the Planck map only, or leave this stage with no image** (the page's own drawings stay). Image slot, after the paragraph that says where this page fits in the Cosmology chapter:

> **The oldest light we can see, for comparison.** This is a map of the sky made by the Planck satellite. It shows the glow left over from when the universe was about 380,000 years old. The patch of the story on this page happened much earlier: in the first few minutes, long before this light was set free. Nothing in this picture is used to work out the numbers on this page. It is here to show how far back the two stories reach. The map is looked at in Cosmology, Experiment 3.
>
> *Credit: ESA and the Planck Collaboration. Licence: CC BY-SA 3.0 IGO or the ESA Standard Licence. Source: esa.int, Planck CMB, 21 March 2013.*

It gives no answer (§12). "Cosmology, Experiment 3" is the learner's numbering of the microwave-background experiment, to be checked against `src/App.tsx` before building. **Restart the dev server and hard-reload after this stage adds the image.**

## Questions
1. Use the Planck map (above wording), or no image? [Use it, if the ESA terms page, once fetched, confirms the credit and licence.]
2. Approve the Start over behaviour and the locked note as written? [Yes.]
