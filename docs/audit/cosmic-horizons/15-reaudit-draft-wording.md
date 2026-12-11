# Re-audit draft wording: Cosmic Horizons Experiment 15 (How big is a neutron star, and where do they end?), step 2 of the audit
Date: 2026-12-11 | **DRAFT for the owner's line-by-line approval (CLAUDE.md §28.1). Nothing here is built.** | Covers gap-report items 3 (hook), 4 (picture, links, field-guide outline) and 7 (dates), plus the new results from the source re-check. Items 1 and 2 (Start over, lock note) are already built, with three render tests, and not yet checked in a browser or committed.

Sources: `15-reaudit-source-recheck.md` (2026-12-11; every paper read as an abstract through a summarising tool, none in full). The picture was downloaded and looked at.

## 0. §12 check: what the hook, picture and links must not give away
Prediction 1 asks whether a 1.4-Sun star squeezed to a radius of 6 km would be a black hole (answer: no, a black hole of that mass has a radius of about 4.1 km). Prediction 2 asks how many times stronger surface gravity is than on Earth (about 100 billion). So **before the run nothing may give a gravity figure, a black-hole radius for a neutron-star mass, or a size picture that compares a neutron star with a smaller "quark star" or a black hole.** The introduction already gives "about 12 km" and "about 1.4 Suns" as the question's inputs, so the hook may say "as wide as a city".
The re-check found that none of the eight pre-run pages states a gravity figure or a black-hole radius (read through a summarising tool, so a stray sentence could be missed). **Chandra's illustrations page has a size-comparison picture ("about 12 miles ... a quark star about 7 miles") and NASA's 2019 J0030 page gives 25.4 and 26 km: neither is used before the guesses.**

## 1. The hook (opens the introduction, above the status line)
> **A star heavier than the Sun, squeezed into a ball about as wide as a city.** That is a neutron star. An X-ray telescope bolted to the outside of the International Space Station has watched the flashes from one of them as it spins, and used them to measure how big it really is. The answer tells us how hard matter can be squeezed before it gives way. You will make two guesses before you see any numbers.

Check against the page: "a ball about as wide as a city" is NASA's own wording ("a sphere about as wide as New York City's Manhattan Island is long", Types of stars, updated 12 August 2026), and the page already gives about 12 km for the radius. "Bolted to the outside of the Space Station" is the NICER mission page (launched 3 June 2017; the photograph below shows it on the Station's truss). "Watched the flashes from one of them as it spins" is the page's "What was found" account of a pulsar. "How hard matter can be squeezed before it gives way" is our own plain-words summary, not a quotation. No gravity, no black hole, no 6 km.

## 2. Dates and the status text ("as of December 2026")
The four places that say "as of October 2026" (status line, "Where the question stands", links line, Results label) become "as of December 2026". The status line becomes:

> **Where this stands (as of December 2026):** space-telescope measurements of the size of a neutron star agree to about a kilometre, and that is strong evidence. How heavy a neutron star can be, and what the heavier object in one 2023 gravitational-wave event is, are still open. What the measurements add up to is shown after you press Run, so that you can guess first.

(Only the date changes here; it was already true.)

The Results label becomes:

> **Where this stands (as of December 2026).** **Strong evidence:** a neutron star of about 1.4 Suns is about 11 to 12 km in radius, to within about a kilometre. NICER measured one, a second pulsar’s range overlaps it (that second result is a preprint still waiting to be refereed), and a newer analysis of the first star, posted in October 2026, gives a smaller give-or-take (about 0.4 km); this page’s numbers are the 2024 paper’s. **Open:** how heavy a neutron star can be before nothing can hold it up (one analysis, now published in a journal, puts the most at {estimateLo} to {estimateHi} Suns, and it depends on assumptions), and what the heavier object in GW230529 is (the paper says that gravitational-wave data alone cannot say whether it is a neutron star or a black hole).

Differences from the present text: "NICER measured one, a second pulsar's range overlaps it" gains the preprint note; a new clause for the October 2026 analysis; "one 2026 estimate" becomes "one analysis, now published in a journal". The GW230529 clause is **unchanged**: the re-check saw only search snippets about 2026 papers (a low-mass black hole or a heavy spinning neutron star), and I did not fetch them, so nothing from them goes on the page.

Other places that say "preprint" for Kasza and Wolf: the line under the maximum-mass row of Table 3 ("the estimate is one team's, and it is a preprint", `:1774`) becomes "the estimate is one team's, and it depends on assumptions"; the link text at `:1796` drops "preprint" (it becomes "2026, published in the Journal of Subatomic Particles and Cosmology"). The comment in `neutronStarSize.ts:38` ("read only through a news story") is corrected to say that the abstract was read on arXiv.
**Checks before approving:** the "about 0.4 km" is the abstract's 11.35 (−0.39, +0.40) km; the Stammler paper's mass is 1.377 Suns against the page's 1.418 (within about one sigma); I propose **not** changing the page's 11.36 and 1.418, which the whole module and its tests use, and saying so in the label (as drafted) and in the field guide.

## 3. Links
**Before Part 1 ("Want to know more?"):** seven stay (the Chandra neutron-star page is moved behind the results, see item 6). Their descriptions change where the re-check found them off:
1. NASA: Types of stars: unchanged.
2. NASA: Black holes: unchanged.
3. NASA: Aging into gianthood: reworded to say it is about red giants, not neutron stars ("what a red giant is made of: the star that, if it is heavy enough, ends as a neutron star or a black hole").
4. NASA SVS: NICER tests matter's limits: reworded to "a NASA animation of the inside of a neutron star (an artist's concept, not a photograph), made for a 2021 result on one pulsar, and what is still not known about its centre".
5. Chandra: White dwarfs: marked "an older page, from 2012".
6. ~~Chandra: Neutron stars~~ **Moved to after the results (correction 2026-12-11).** The page says gravity on a neutron star is "more than 100 billion times as great as on Earth", which is Prediction 2's answer. It is now in the list of papers and pages after the results, marked as an older page from 2017, with a line saying why it was kept until then.
7. NASA: NICER: reworded to "what NICER is, where it sits on the Space Station, and the mission's news".
8. LIGO: GW230529: unchanged.
**New before the run:** none. (No new official plain-language page on pulsars was fetched, so §29 rule 3(c) records: no plain official page found for "pulsar" or "millisecond pulsar" beyond the NICER page and Chandra's neutron-star page.)

**After the results (the papers):** the four already there, with Kasza and Wolf reworded as above, plus: **Stammler, Guillot, Gonzalez-Caniulef and others, arXiv:2610.41846** (October 2026: a fuller look at the first pulsar, 11.35 km with a smaller give-or-take; abstract read only); **Kini, Watts, Guillot and others, arXiv:2602.23743** (February 2026: a new look at a third pulsar, J0030, 12.68 km, which now overlaps the first; abstract read only); **Miller, "What we have learned from NICER about neutron star radii", arXiv:2609.36169** (an Annual Review, September 2026: a refereed overview by a member of the NICER team).

## 4. Picture (credited; caption written from what the file shows)
NASA's photograph "NICER Payload" (NASA ID `iss057e055500`, 22 October 2018), taken by the Space Station's External High Definition Camera 1. NASA's own description: "View of the Neutron Star Interior Composition ExploreR (NICER) payload, attached to ExPRESS Logistics Carrier-2 (ELC-2) on the S3 Truss." File: `images-assets.nasa.gov/image/iss057e055500/iss057e055500~large.jpg` (1920 × 1078), page `images.nasa.gov`, NASA Johnson Space Center. Licence: none stated on what I read; NASA's media guidelines presumably apply (**to confirm before building; the credit line below claims no licence**).

What the file shows (I looked at it): a white box with a honeycomb of small round openings at one end, mounted on a metal frame, in front of a huge solar panel (the purple-blue cells with orange edges, part of the Station's solar array), against the black of space; blue circuit boards on the frame below, and a yellow pole crossing the lower part.

Caption, for approval:
> **The telescope that measured it.** A photograph of NICER, NASA’s X-ray telescope, bolted to the outside of the International Space Station. The white box with the honeycomb of small round openings is the instrument; the openings are where X-rays come in. Behind it is part of one of the Station’s solar panels, and beyond that, the black of space. NICER was not made to take pictures of neutron stars. It counts X-rays and records exactly when each one arrives, and that timing is what lets scientists work out how big a spinning neutron star is. **Where the picture comes from:** *measured:* a real photograph, taken by a camera on the Station. *Calculated here:* nothing. *Imagined:* nothing. It shows no neutron star. Credit: NASA (the Station’s External High Definition Camera 1), NASA ID iss057e055500, 22 October 2018.
>
> **What to look for.** **Look at** the small round openings in a honeycomb. **What it means:** each lets X-rays into the instrument. **Why it matters:** X-rays do not get through the air, so a telescope like this has to be above it, and the Station is one place to put it.

*Checks before approving:* "the openings are where X-rays come in" and "records exactly when each one arrives" are the standard description of NICER (NASA's NICER page); I did not read a sentence saying this in plain words, so the wording is ours and is marked so. "X-rays do not get through the air" is general knowledge, not from a page read.
Not used before the guesses: Chandra's illustrations (the size-comparison one gives Prediction 1's neighbourhood away), NASA's 2019 J0030 page (gives 25.4 and 26 km). NASA's SVS animation of the inside of a neutron star (`svs.gsfc.nasa.gov/13832`) is held for the field guide.

## 5. The field guide (outline only; full wording after the outline is approved)
Shown after the tutor's explanation, in the pattern of Experiments 9 to 14. Seven sections:
1. **Pictures of the real thing.** Chandra's real X-ray picture of the Vela pulsar's jet (NASA/CXC/PSU/G. Pavlov et al.; Chandra's policy: "no claim to copyright is being asserted ... used in accordance with NASA guidelines") and NASA's all-sky NICER X-ray map (`svs.gsfc.nasa.gov/13214`, real NICER data). *Needs the pictures downloaded and looked at before wording; direct URLs were not extracted.*
2. **A myth quiz.** "A neutron star is a star that has gone out"; "a neutron star is nearly a black hole"; "scientists know how heavy a neutron star can be"; "the star's size is known exactly". Each checked against the sources.
3. **What each team found.** A bar picker of every radius result: J0437 (2024: 11.36 km, 10.7 to 12.3 km; October 2026: 11.35 ± 0.4 km), J0614 (9.88 to 12.77 km, a preprint), J0030 (12.68 +1.31/−1.04 km), and the NASA round figure ("about 20 kilometers across", a radius of about 10 km); each with who, when, how it was read. All numbers from the physics module (new entries, tested first).
4. **A timeline** from the 2017 launch to the 2026 papers, each row with a source.
5. **How sure are we?** Strong (the size to about a kilometre, from more than one pulsar and team), open (the maximum mass; GW230529), and the weak links said plainly (all from abstracts; the second pulsar is unrefereed and its joint fit underpredicts the XMM data; the maximum-mass figure depends on assumptions; the first pulsar's mass differs between 2024 and 2026 analyses).
6. **What the sources say, and where they disagree** (NASA's "about 20 km across" against NICER's range; the limit values; the J0437 mass).
7. **What this guide does not tell you.**
Our own readings are labelled "ours". New module `neutronStarGuide.ts` with tests, in the pattern of `whiteDwarfGuide.ts`.

## 6. Tests the build would add (to `NeutronStarSizeExperiment.test.tsx`, which already covers Start over)
The hook text and its position before "The question", and that it has no gravity or black-hole wording; "as of December 2026" in all four places and no "October 2026"; the NICER photograph with its credit and no licence claim; the pre-run links; the later papers absent before the run; no "preprint" next to Kasza and Wolf and "preprint" next to Miller; the field guide absent before the tutor's explanation and present after. Physics tests for the new radius entries when the field guide is built.

## Decisions for the owner
1. **Approve or edit each section**, especially the hook (section 1), the Results label (section 2) and the picture caption (section 4).
2. **The October 2026 analysis of the first pulsar:** mention it in the label as drafted (recommended), or leave it for the field guide.
3. **The photograph:** NICER on the Station (recommended), or a real NICER or Chandra X-ray picture once downloaded and looked at.
4. **The GW230529 clause:** keep it unchanged (recommended, since only search snippets were read), or add a sentence once the 2026 papers are fetched.
5. **Licence:** accept a credit with no licence claim for the NASA photograph (as for Experiment 14), or ask me to look for NASA's media-usage page first.

## Not read or not verified
Every paper beyond its abstract; whether the October 2026 J0437 paper and the February 2026 J0030 paper are refereed; the NASA picture's licence line; "bolted to the outside" and "records exactly when each X-ray arrives" against a plain NICER page; the field-guide pictures; the page in a browser.
