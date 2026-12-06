# Draft wording: Evidence and Imagination 5, Stage 1 (G1, G2, G12, G5)
Date: 2026-12-05 | Status: **DRAFT for the owner's approval. Nothing built.** Stages 2 and 3 are drafted after Stage 1 is approved.

## G1. Start over
- Always visible from the first screen, next to Run.
- Greyed out until a guess is chosen or a run exists, and while a run is playing.
- Pressing it clears both guesses, the run and the tutor's progress, **and puts Part 2's two settings back to Venus and 1 solar radius**.

## G2. Locked note (shown after Run, under the two prediction blocks)
> Your predictions are locked while you try other settings. To change them, press Start over.

## G12. Code comments only
Remove "DRAFT of 2026-11-01" and "come in later steps" from the file headers of the four components. No behaviour change.

## G5. Images (all fetched; licence and credit read on Commons' record, 2026-12-05; NASA asks to be credited and says its content is generally not copyrighted in the United States)
Each has a credit line and licence under it. Small size, with a one-line plain caption. **None shows or hints at any result (§12).**

1. **In "How a trip is timed", after the radar sentence: the Goldstone dishes.**
   > Large radio dishes at NASA's Goldstone Deep Space Communication Complex in the Mojave Desert, California. Dishes like these send signals to spacecraft and listen for the reply, as the radar in this paragraph does.
   > Credit: NASA. Public domain. Image: Wikimedia Commons, "Goldstone Deep Space Communication Complex".
   *(Check at build: the Commons description says "three 34 m antennas"; I would not print "34 m" unless I read it on NASA's page.)*

2. **In "The question", after the first paragraph: the Sun.**
   > The Sun, seen in extreme ultraviolet light by NASA's Solar Dynamics Observatory on 1 August 2010. The colours are added: this light is invisible to our eyes. The bright patch is a solar flare.
   > Credit: NASA/SDO/AIA. Public domain.

3. **In "The numbers, in steps", beside step 2: Venus.**
   > Venus, mapped by the radar of NASA's Magellan spacecraft. Radar can see through Venus's thick clouds. The colours are added. The trip in this experiment is different: a pulse from the Earth, past the Sun, to Venus and back.
   > Credit: NASA/JPL. Public domain.
   *(I would not say here that planets were used as radar targets; that is Will's, and is placed in the after-run links.)*

4. **In "Where the question comes from": Cassini.**
   > An artist's picture of the Cassini spacecraft at Saturn in 2004, just after the engine burn that put it into orbit. The test of 2002 that this page names was made while Cassini was still on its way to Saturn.
   > Credit: NASA/JPL. Public domain. Artist's concept, not a photograph.
   *(Date and event come from the Commons title "Cassini Saturn Orbit Insertion"; the 2004 date is **my reading of that event, to be confirmed on a NASA page before it is printed**.)*

5. **After the run, in Part 3, under Table 3's note: a Viking lander.**
   > The Viking 2 lander on Mars, in a picture the lander took of itself. The Viking landers took part in one of the radio tests listed in Table 3.
   > Credit: NASA. Public domain.
   *(Only after the run, because it points at a test result. The Millstone Hill radar is left out: it is not the dish used in the 1960s tests. No Arecibo or Mercury image.)*

## What I need from you
Approve, change or strike each of the four items G1, G2, G12 and G5, and answer the three decisions at the end of `05-research-findings.md`. After approval I build Stage 1 only, with a test for Start over and the note, show the page and wait.

After the images are added, restart the Vite dev server and hard-reload.
