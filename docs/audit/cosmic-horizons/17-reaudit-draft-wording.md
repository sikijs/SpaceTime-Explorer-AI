# Re-audit draft wording: Cosmic Horizons Experiment 17 in the specification's numbering, Experiment 16 as the learner sees it (A star that vanished), step 2 of the audit
Date: 2026-12-11 | **DRAFT for the owner's line-by-line approval (CLAUDE.md §28.1). Nothing here is built.** | Covers gap-report items 3 (hook), 4 (picture, links, field-guide outline) and 7 (dates), plus the new results from the source re-check. Items 1 and 2 (Start over, lock note) are already built, with three render tests, and not yet checked in a browser or committed.

Sources: `17-reaudit-source-recheck.md` (2026-12-11; the Science paper and the Ohio State page read as raw text, everything else as summaries or abstracts, no paper in full). The picture was downloaded and looked at.

**Owner's decision of 2026-12-11 on the push energy:** keep the module and the three buttons, and add a note (below). The physics and Prediction 1 are not changed.

## 0. §12 check: what the hook, picture and links must not give away
Prediction 1 asks how strong the push is, compared with an ordinary supernova (nearest button: about 1 in 10,000). Prediction 2 asks how many of every 100 massive stars could end by failing this way (nearest button: about 10 to 20). So **before the run nothing may give the push energy, the fraction of stars, or "10 to 30 percent"**, and nothing may say what the star became, because the status label calls that contested. The five pre-run links were downloaded and searched as raw text: none states either. **Pages that do are all after the results already or must be:** the Ohio State page ("10 to 30 percent of massive stars die as failed supernovae", raw text), the same line on the LBTO copy, NASA's 2017 Hubble page and JPL's "collapsing star" page, and AAS Nova's push range.

## 1. The hook (opens the introduction, above the status line)
> **A star in the next big galaxy grew a little brighter, then faded away, and no explosion was seen.** The Andromeda galaxy is our nearest large neighbour, and in 2014 astronomers noticed one of its stars change. Ten years later it had all but vanished from view. Did it collapse straight into a black hole, with no flash at all? Or is something else hiding there? Some astronomers say one thing, and others say the other. You will make two guesses before you see any numbers.

Check against the page: the star, the galaxy, "2014", "by 2023" and "faded" are the page's own "What was found". "Ten years later" is our simple count (2014 to 2023 or 2024; the page says "by 2023": the hook says "ten years later" loosely, so I propose "Within about ten years it had all but vanished" or "By 2023 it had all but vanished"; **owner's choice, I used the second in the build wording below**). "No flash at all" and the two readings are in "The question". No push, no fraction, no verdict. Revised sentence: *"By 2023 it had all but vanished from view."*

## 2. Dates, the status text, and the push note
The four places that say "as of October 2026" become "as of December 2026". The status line becomes (changes in **bold**):

> **Where this stands (as of December 2026):** a bright star in the Andromeda galaxy grew a little brighter in infrared light, then faded from view, and no bright supernova was seen. That is strong evidence of what happened to its light. What it became is contested: the team that found it says a black hole, and two other 2026 papers read it as two stars that merged. How often stars end this way is open. What the numbers add up to is shown after you press Run, so that you can guess first.

(Unchanged apart from the date: the three claims still hold, per the re-check.) The Results label adds the publication facts and the push note:

> **Where this stands (as of December 2026).** **Strong evidence:** the star M31-2014-DS1 in the Andromeda galaxy brightened a little in infrared light from 2014, then faded in visible light by a factor of more than {fade}, and no bright supernova was seen. **Contested:** what it became. The team that found it says a black hole (*Science*, February 2026, and a follow-up with JWST and Chandra in March 2026); two other 2026 papers, **both now published**, read it as two stars that merged. **Open:** how often massive stars end without exploding: published estimates run from about {low} in 100 to about {high} in 100. **A note on the push:** the page’s range for the push, 10⁴⁷ to 10⁴⁸ erg, is from the *Science* paper. The same team’s March 2026 paper gives about 10⁴⁶ erg, which is weaker still. Either way “about 1 in 10,000” is the nearest of the three answers you were given.

Source for the note: the re-check (De and others, ApJL, arXiv:2601.05774, abstract read: "consistent with a ~10⁴⁶ erg energy ejection"). **What the re-check did not establish: whether the 10⁴⁶ erg is the same quantity as the shock energy.** The note therefore says only "gives about 10⁴⁶ erg" and does not say the first figure was wrong. Where the note goes: the Results label (above) and the note under the table that gives the push's range. **The tutor's explanation says "about 1 in 10,000 of a typical supernova's" (`FailedSupernovaTutor.tsx:26`); I propose adding the same one sentence there after you approve this draft.**

**A clarity fix to the page's wording about a source (corrected 2026-12-11, at build time).** The page's Picture 2 and its tutor call the second push range "the other 2026 paper's wording" (`FailedSupernovaExperiment.tsx:357`, `:708`; `FailedSupernovaTutor.tsx:115`, `:206`). **My first draft called this a mis-attribution to the merger papers. That was wrong.** The two papers the page means are both the discovery team's: the *Science* paper (February 2026) and the JWST and Chandra paper in ApJ Letters (March 2026), which AAS Nova summarises. The page's own table and links already credit AAS Nova correctly. But "the other 2026 paper" is easy to confuse with "two other 2026 papers" (Beasor and Soker, the merger readings), so the build says "the discovery team's March 2026 paper, as AAS Nova summarises it". No number or physics changed.

Other date changes: "Where the question stands (October 2026)" becomes "(December 2026)" and gains "(the two merger papers are now published)"; the links line says "as of December 2026". The "arXiv ... 2026" labels on the Beasor and Soker links become "published in MNRAS, January 2026" and "published in the Open Journal of Astrophysics, July 2026" (section 3).

## 3. Links
**Before Part 1 ("Want to know more?"):** the five stay unchanged (checked as raw text, 2026-12-11; dates: NASA star types 12 August 2026, NASA black holes 17 November 2026, Space Place supernova 2021, infrared waves 2023, light-year 2020). Their blurbs are unchanged; the "older page" marks are added for Space Place supernova ("from 2021") and light-year ("from 2020").
**After the results (the papers and pages):** the seven already there, with these changes:
1. De and others, *Science*: published 12 February 2026 (the page's "February 2026" is right).
2. **AAS Nova: blurb reworded** to "a plain summary of the discovery team's JWST and Chandra paper (De and others, ApJL, March 2026): the dust cloud, no X-rays yet, and a push weaker than in the *Science* paper. It is not a summary of the merger papers."
3. NASA JPL: unchanged (held back; it states the verdict).
4. Beasor and others: "(*Monthly Notices of the Royal Astronomical Society*, January 2026)".
5. Soker: "(*Open Journal of Astrophysics*, July 2026)".
6. Neustadt and others, Ohio State: unchanged. (The Ohio State page says 10 to 30 percent: it stays here, after the results.)
**New after the results:** **De and others, "Fading into darkness: A weak mass ejection and low-efficiency fallback accompanying black hole formation in M31-2014-DS1", arXiv:2601.05774** (ApJL, March 2026; abstract read: about 10⁴⁶ erg, about 0.1 Sun of ejecta, a black hole of about 5 Suns); **Fores-Toribio and Kochanek, arXiv:2604.05019** (Open Journal of Astrophysics, September 2026 version; abstract read: merger remnants should be 10 to 100 times brighter than their progenitors and failed-supernova remnants about 10 times dimmer, which favours the black-hole reading).
§29 rule 3(c): no plain official page was found from ESA, NOIRLab, STScI or Chandra on this event; NASA's JPL release is the official one (held back). No plain official page for "failed supernova" itself beyond JPL's and NASA Hubble's 2017 page (both held back).

## 4. Picture (credited; caption written from what the file shows)
NASA Space Place's picture of the Andromeda galaxy (`spaceplace.nasa.gov/review/light-year/light-year3.en.jpg`, 800 × 600), from its page "What is a light-year?", which the experiment already links. NASA's own caption on that page: "An image of the Andromeda galaxy, as seen by NASA's GALEX observatory. Credit: NASA/JPL-Caltech". The page states no licence on what the raw text showed. **No real picture of the star M31-2014-DS1 itself exists that I could find**; the Caltech/IPAC artist's concept shows a black hole and so would put one of the two contested readings before the learner's guesses, and is held for the field guide.

What the file shows (I looked at it): a tilted spiral galaxy, bluish-white along its arms, with a yellowish glowing core, filling the middle of the picture from lower left to upper right; a small yellow-orange oval galaxy below and to the right of it; many small yellow dots and a few larger blue ones scattered over a black background; and a scalloped dark edge in the top left and top right, where the pieces of the picture meet.

Caption, for approval:
> **The galaxy where it happened.** A photograph of the Andromeda galaxy, the nearest large galaxy to ours, taken by NASA’s GALEX observatory. The blue-white swirl is Andromeda’s disc of stars; the yellow glow at the middle is its core; the small oval below it is a smaller galaxy beside it. The dots scattered over the black are stars of our own galaxy, in front of it. NASA’s Space Place page gives its distance as 2.5 million light-years, so we see it as it was 2.5 million years ago. The star in this experiment is one star among the billions in this picture, far too small to pick out. (GALEX looked at the sky in ultraviolet light; the colours are chosen for display. That detail is ours, not from the page.) **Where the picture comes from:** *measured:* a real photograph. *Calculated here:* nothing. *Imagined:* nothing. It shows no vanished star. Credit: NASA/JPL-Caltech.
>
> **What to look for.** **Look at** the yellow glow at the middle and the blue-white arms. **What it means:** the arms are where young stars are; the glow is older ones. **Why it matters:** a massive star, the kind that ends in a collapse, is short-lived and is found among the young stars, so the places to look for a vanishing one are in the arms.

*Checks before approving:* "the dots are stars of our own galaxy, in front of it" is general knowledge, not from the page; "young stars in the arms" and "a massive star is found among the young stars" are standard accounts, not read on a page, so marked ours; "the small oval below it is a smaller galaxy" I read from the picture and have not matched to a name (it is probably one of Andromeda's companions, and the caption does not name it). The "ultraviolet" sentence is ours.

## 5. The field guide (outline only; full wording after the outline is approved)
Shown after the tutor's explanation, in the pattern of Experiments 9 to 15. Seven sections:
1. **Pictures.** The Caltech/IPAC artist's concept of the star's collapse (credit Caltech/IPAC, Keith Miller; JPL says "Standard NASA content usage applies per JPL Image Use Policy" and AAS Nova says CC BY 4.0, neither read at source), labelled **imagined**, with the line that it shows one of the two readings; and NASA, ESA and P. Jeffries (STScI)'s illustration of the earlier candidate N6946-BH1 (asset page states no licence), labelled imagined. *Both to be downloaded and looked at before wording. The owner's `black holes.avif` is held for Experiments 21 and 22.*
2. **A myth quiz.** "A star that dies without a supernova is a rare thing nobody has seen"; "astronomers agree what happened to this star"; "the push is as strong as in an ordinary supernova"; "if there is no flash, the star did not collapse". Each checked against the sources.
3. **The candidates.** A short list of the four known candidates (N6946-BH1, M101-OC1, N4736-OC1 and M31-2014-DS1), with status and source as the re-check gives them, **each marked "candidate", and none "confirmed"**.
4. **A timeline.** 2014 (brightening), 2017 (the first candidate, Ohio State), 2021 (the survey count), January 2026 (Beasor), 12 February 2026 (*Science*), 2 March 2026 (ApJL), 24 July 2026 (Soker), September 2026 (Fores-Toribio and Kochanek), each with a source and "read how".
5. **Two readings side by side.** A table: what a black hole would give (infrared fading, no bright flash, X-rays expected in about 27 years, per AAS Nova) against what a merger would give (a dust-covered star, still an infrared source, no X-rays), each with its source and who argues it. No verdict.
6. **How sure are we?** Strong (the fade), contested (what it became), open (how common), with what would settle it as questions only: *Do X-rays appear in the next decades? Does JWST show the infrared source fade further? Is there a second clear case?*
7. **What this guide does not tell you.**
Our own readings are labelled "ours". The numbers come from the physics module (new entries, tested first, pattern of `whiteDwarfGuide.ts`).

## 6. Tests the build would add (to `FailedSupernovaExperiment.test.tsx`, which already covers Start over)
The hook before "The question" with no energy or fraction wording; "as of December 2026" in all four places and no "October 2026"; the Andromeda photograph with its credit and no licence claim; no mention of "10 to 30 percent", the push or "black hole" as a conclusion in the hook or the caption; the AAS Nova link text says it summarises the discovery team's paper; the "other 2026 paper's wording" attribution gone; the push note in the Results label; Beasor and Soker marked published; the new papers absent before the run; the field guide absent before the tutor's explanation and present after.

## Decisions for the owner
1. **Approve or edit each section**, especially the hook (section 1), the push note (section 2) and the correction to the AAS Nova attribution.
2. **The hook's "ten years later":** keep "By 2023 it had all but vanished from view" (the page's own date), or "ten years later".
3. **The picture:** the NASA/JPL-Caltech photograph of the Andromeda galaxy (recommended), or none until a real picture of the star is found.
4. **The tutor:** add the one-sentence push note to its explanation too (recommended), or leave the tutor unchanged.
5. **The Fores-Toribio and Kochanek paper:** list it after the results (recommended, labelled "abstract read"), or leave it for the field guide.

## Not read or not verified
Every paper beyond its abstract; whether 10⁴⁶ erg is the same quantity as the 10⁴⁷ to 10⁴⁸ erg; the licences of the artist's concepts and of the Space Place photograph; JPL's raw text (403 to a plain download); AAS Nova read only as a summary; the page in a browser.
