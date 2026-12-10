# Re-audit draft wording: Cosmic Horizons Experiment 13 (Catching a supernova in the act), step 2 of the second pass
Date: 2026-12-10 | **DRAFT for the owner's line-by-line approval (CLAUDE.md §28.1). Nothing here is built.** | Covers gap-report items 3 (hook), 4 (picture, links, field-guide outline) and 7 (dates), plus one new line from the source re-check. Items 1 and 2 (Start over, lock note) are already built and checked, uncommitted.

Sources: `13-reaudit-source-recheck.md` (2026-12-10). The picture page (ESA/Hubble `heic0602a`) was read in a browser and the file downloaded and looked at.

## 0. §12 check: what the hook and picture must not give away
Prediction 1 asks what share of the collapse's energy is visible light. Prediction 2 asks how long before May 2023 the star really exploded (the answer is the light's travel time, about 22 million years). So **neither the hook nor the picture's caption may say how far away the galaxy is in light-years, or how long the light travelled, or how much of the energy is light.** The Hubble portrait's own page gives "23 million light years"; that number is left out of the caption, and the caption says only "a galaxy a long way off" (the page's Prediction 2 text already says this).

## 1. The hook (opens the introduction, above the status line)
> **A star was caught dying, and astronomers had its picture from before.** On 19 May 2023 a Japanese amateur astronomer, Kōichi Itagaki, spotted a new bright point of light in the Pinwheel Galaxy. It was a star exploding. Because that galaxy has been photographed again and again, astronomers could go back through old pictures and find the star as it was before the end. In the first days, telescopes round the world showed that it had been shedding gas for years. We are about to ask you two questions about the explosion, then show you what the evidence says and where it still disagrees.

Check against what the page already says: the amateur's name, the date of discovery and "in the first days after the explosion, spectra ... showed dense gas that it had thrown off before it exploded" are the page's own text ("What was found", line 928). "Photographed again and again" and "find the star as it was before" come from the specification's overview and the status line ("astronomers had photographed the star before it blew up"). The Pinwheel Galaxy is M101 (the page says M101; ESA/Hubble gives both names). Nothing says how far, how long ago, or how bright.

## 2. Dates and the status line ("as of December 2026")
Four places change from "October 2026" to "December 2026": the status line (`:850`), "Where the question stands" (`:975`), the links line (`:1021`) and the Results status label (`:1336`). The status line's text stays:
> Where this stands (as of December 2026): in May 2023 a red supergiant exploded in a galaxy called M101, and astronomers had photographed the star before it blew up. How heavy it was is still debated. What the evidence adds up to is shown after you press Run, so that you can guess first.

**One new sentence in the Results status label, after the mass line** (the re-check found it):
> An analysis posted in August 2026 (Aghaei Abchouyeh) found no gravitational-wave signal from SN 2023ixf and read that as no black hole forming, which it uses to say the star was probably below about 20 Suns. That is an inference, not a measurement of the star, and it does not settle the argument.

(The "about 20 Suns" is the paper's "progenitor mass likely below ~20 Msun" from its abstract; the helper read the abstract and I have not read the paper. The claim "no gravitational-wave signal" and "no black hole forming" are the helper's reading of the abstract; **the final wording must be checked against the abstract before it is built.**) **Owner's choice:** include the sentence, or leave it for the field guide.

## 3. Links ("Want to know more?", above Part 1) and after the results
Added before the run (fetched and read by a helper, 2026-12-10):
- **NASA: Star Basics** (`https://science.nasa.gov/universe/stars/`, updated 12 August 2026): a plain account of how a heavy star's core collapses and explodes, leaving a neutron star or black hole.
- **ESA/Hubble: Largest ever galaxy portrait, the Pinwheel Galaxy** (`https://esahubble.org/images/heic0602a/`): where the picture comes from, with ESA/Hubble's description.

After the results (they state a mass or a result, §12), in the list of papers: none added (the re-check's new papers are in the field guide). **Dropped from consideration:** the A&A dust paper stays in its place and could not be re-read (HTTP 403).
**Not to be used:** the Chandra "Stellar evolution" page's SN 1987A link (it goes to a non-official forum); the page links the Chandra page itself, which is fine.
**§29 rule 3(c) gaps recorded:** no dedicated official page on neutrinos from SN 1987A (a short CERN paragraph exists); no plain official page on SN 2023ixf itself found (not searched beyond the arXiv lists).

## 4. Picture (credited; the caption is written from what the file shows, which I opened and looked at)
Placed after the "What was found" paragraph. File to be copied to `public/images/cosmic-horizons-13/` (screen size, 1280 x 1001). A dev-server restart and hard reload are then needed to see it.

Credit line: **Image: European Space Agency & NASA** (ESA/Hubble `heic0602a`, 28 February 2006). ESA/Hubble's page also lists acknowledgements: the project investigators for the original Hubble data (K. D. Kuntz, F. Bresolin, J. Trauger, J. Mould and Y.-H. Chu); image processing, Davide De Martin (ESA/Hubble); CFHT image: Canada-France-Hawaii Telescope / J.-C. Cuillandre / Coelum; NOAO image: George Jacoby, Bruce Bohannan, Mark Hanna / NOAO / AURA / NSF. ESA/Hubble releases its images under Creative Commons Attribution 4.0 International, credit clear and unaltered (usage page read 2026-12-10).
> **A licence question for the owner.** The page says the Hubble data "was superimposed over ground-based images" from the Canada-France-Hawaii Telescope and NOAO. The credit is "ESA & NASA", and ESA/Hubble's licence covers its images, but the ground-based parts belong to other observatories, and I have not read their terms. **Options:** (a) use it with the full acknowledgement list as the credit line (recommended; ESA/Hubble states the credit and offers the image for reuse), (b) leave the picture out until the CFHT and NOAO terms are read.

> **The Pinwheel Galaxy, the home of the supernova.** A Hubble portrait of the galaxy, released in 2006. It does **not** show SN 2023ixf, which exploded in 2023.
>
> **How to read this picture.**
> - **The bright, cream-coloured heart** at the centre is the galaxy's core, packed with older stars.
> - **The spiral arms** wind outward from it. This is a "grand design" spiral, the kind with two clear arms, which ESA/Hubble says makes it one of the best-known examples.
> - **The blue-white knots along the arms** are regions where many stars are being born, which ESA/Hubble calls the galaxy's "supergiant star-forming regions".
> - **The dark brown threads** between the arms are lanes of dust that block the light behind them.
> - **The scattered orange and white dots round the galaxy** are mostly stars of our own galaxy and galaxies far behind this one. (That sentence is our own reading, not ESA/Hubble's.)
>
> **What to look for.** **Look at:** the blue-white knots along the spiral arms. **What it means:** the galaxy is still making stars. **Why it matters:** the star that exploded was one of the heaviest kind, which live short lives, so supernovas happen in galaxies that keep making new stars, as this one does. (NASA's page says stars of about eight to twenty Suns end by exploding; this is our own link from that to the star-forming knots.)
>
> **Where the real picture comes from.** *Measured:* a real Hubble image from 2006 (blue, green and infrared filters), combined with ground-based images, with colours chosen for display. *Calculated here:* nothing. *Imagined:* nothing. It shows no supernova, and it is not one of the pre-explosion pictures that teams searched for the star.

(Two lines to check: "mostly stars of our own galaxy and galaxies far behind this one" is general knowledge, not from a source I read. **I recommend dropping it** and saying nothing about the dots. "Not one of the pre-explosion pictures that teams searched" is **not known**: Pledger and Shara used Hubble archive images of M101, and I have not read which. **I recommend saying only "It shows no supernova, because it was taken years before."**) The words "older stars" in the core are also general knowledge; ESA/Hubble's page does not say it. Drop or keep: owner decides.

## 5. The field guide (outline only; full wording after the outline is approved)
Six sections, as for Experiments 9 to 12, after the tutor's explanation:
1. **Myth, fact or still a mystery?** Three cards: "A supernova is mostly a flash of light" (no: most of the energy leaves as neutrinos, which is Prediction 1's answer, now shown); "Astronomers know how heavy the star was" (no: the seven estimates run from about 8 to about 24 Suns, and dust may have fooled the low ones); "Neutrinos from SN 2023ixf were detected" (no: IceCube found none; the only supernova whose neutrinos have been detected is SN 1987A, in the page's own words).
2. **"What each team found" (the interactive piece):** pick one of the seven mass estimates (Pledger and Shara 8 to 10; Kilpatrick about 11; Niu 16.2 to 17.4, or 17 to 19; Soraisam 20 ± 4; the A&A dust paper, not re-read; the August 2026 "below about 20" inference; Utrobin's 13.2 is the ejecta, not the star, so it is **not** listed as a progenitor mass) and see the method, what it assumed about dust, and what it cannot tell you. Numbers as module constants with their sources, tested.
3. **Possibly a picture** (the owner may prefer none: no NASA, ESA or NOIRLab picture of SN 2023ixf itself was found in this pass).
4. **A timeline:** 18 May 2023 (the explosion, from the review); 19 May (Itagaki's discovery); May to August 2023 (the four progenitor papers); July 2025 (the review; the IceCube limits); August 2026 (Aghaei Abchouyeh); November 2026 (the Hubble flash-spectra paper); and the "not yet" rows: a re-image of the site showing whether the star is gone (none found), and a neutrino detection (none).
5. **How sure are we?** and **What the sources say**, in our words.
6. **What this guide does not tell you.**

## 6. Tests the build would add
- the hook before "The question", containing none of: "million", "light-year", "years ago", "energy", "neutrino", "percent", "light share";
- no "as of October 2026" or "(October 2026)" on the page; "as of December 2026" present;
- the picture present with credit, how to read, Look at / What it means / Why it matters and the source line; no "23 million" in its caption;
- the field guide absent before the tutor's explanation and present after it; every added link opens in a new tab.

## Decisions for the owner
1. **The hook:** approve as drafted?
2. **The August 2026 sentence in the status label:** include, or keep for the field guide? (It must be checked against the paper's abstract before building.)
3. **The picture:** approve the Pinwheel Galaxy portrait with option (a) (full acknowledgement list as the credit), and with the two risky lines in the caption dropped as recommended? Or leave the picture out (option b)?
4. **The two links:** approve?
5. **The field guide outline:** approve, so I can draft its full wording?
6. **Next:** physics (module constants for the mass estimates and timeline, with tests), then build, a Chrome check, then docs and a commit when you ask.

## Not read or not verified
The August 2026 paper itself (abstract through a helper); the A&A dust paper (HTTP 403); ESA/Hubble's licence on the image page itself (taken from the site's usage page); the CFHT and NOAO terms; which Hubble images the progenitor papers used; the chapter summary in `src/App.tsx`; the tutor's wording.
