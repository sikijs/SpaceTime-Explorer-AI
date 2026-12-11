# Re-audit draft wording: Cosmic Horizons 20 (specification), Experiment 19 for the learner. DRAFT, for the owner's approval (CLAUDE.md §28.1). Nothing below is built yet.
Date: 2026-12-11 | Sources: `20-reaudit-source-recheck.md`. Every figure was read in a source on 2026-12-11 (the discovery paper as raw text of all three versions).

## 0. Already done (awaiting your review, not wording you must approve line by line)
- **Start over** always visible, greyed out until there is a guess or a run, and while a run plays; the lock note "Your prediction is locked while you try other settings. To change it, press Start over." (your fixed wording). Checked in Chrome. Uncommitted.
- **The module now holds the published version's numbers** (`src/physics/heaviestMerger.ts`, tests updated, 58 pass): the discovery paper is published as ApJL 993, L25; its version 3 (10 November 2025) moved some figures slightly, and the page was using version 1's. The page's text reads these from the module, so these already changed on the page:

| Quantity | Was (version 1) | Now (published, version 3) |
|---|---|---|
| Lighter black hole | 103 (+20, −52) Suns | **101 (+22, −50)** |
| Heavier black hole | 137 (+22, −17) | **137 (+23, −18)** |
| The black hole they made | "heavier than 225" (typed in the page); range 182 to 251 | **about 222** (the page now reads it from the module); range **180 to 250** |
| Redshift | 0.39 (+0.27, −0.24) | **0.40 (+0.27, −0.25)** |
| Signal-to-noise | 22.5 | **20.7** |
| Second spin's lower range | 0.80 (−0.51) | **0.80 (−0.52)**, so the lowest spin in the range is 0.28, not 0.29 |
| The heavier one in the gap | not held | **28 percent** (26 in version 1) |
| Sum of the two best-fit masses | 240 | **238** (the paper's own total is 236; the page's sum is its own arithmetic); the 5 percent assumed share gives 226.1, inside the final range; the subtraction of best fits gives 16 Suns, **6.7 percent** (was 6.25) |
| 0.686 | "from a search summary" | **0.68646 ± 0.00004, with 4.84 percent of the mass radiated** (Scheel et al., arXiv:0810.1767); the specification's "gr-qc/0701164" was wrong (that paper is about recoil kicks) |

(Where the tables on the page quote 5 percent against "about 6 percent" from the best fits, the "about 6 percent" is now 6.7. The learner-facing "Table 4" wording that says "6.25 percent" or "1.25 points" needs to read from the module; I will check that when I build.)

## 1. Opening hook (replaces the bold "Where this stands (as of October 2026)" status paragraph at the top; the status moves down to "Where the question stands")
It must not give away Prediction 1 (how much mass the merger sends out) or Prediction 2 (the spins).

> **Two black holes, each too heavy to have come from a single star, collided, and we heard it.** In November 2023 the LIGO detectors recorded a signal that lasted about a tenth of a second. It came from the heaviest merger of black holes ever heard in gravitational waves. Stars should not leave black holes in the weight range these were in, so how did they get there? Nobody knows yet, and that is the question this experiment is about.

(Facts: November 2023 and "about a tenth of a second" from the paper, read raw; "heaviest ever heard in gravitational waves" as the page's status says; "a single star should leave none in that range" is the theory the introduction already explains. The final sentence "Nobody knows yet" is the page's own existing status.)

## 2. "As of" wording
Every "as of October 2026" and "(October 2026)" becomes **"as of December 2026"**: five places (the opening, "Where the question stands", the links line, the Results status box and the title of Table 5).

## 3. "Where the question stands (December 2026)" — added sentences
> The masses and spins are published (the *Astrophysical Journal Letters*, October 2025). They carry wide give-or-takes, and the teams say that the computer models of the signal disagree with one another for a signal this short and this heavy, and that none of them has been tested against black holes spinning faster than about 0.8, so the real uncertainties may be larger than the ranges shown. The origin of the black holes is still open: new papers in 2026 weigh each idea, and none has settled it.

## 4. The gap's lower edge: correct the attribution (two places on the page, and Table 5's note)
Now (wrong): "a 2025 catalogue analysis put the lower edge nearer 44". 
Proposed: "**an outside analysis of the fourth catalogue's black holes** (Tong, Fishbach and Thrane, *Nature*, 1 April 2026) put the lower edge near **44** Suns. LIGO's own catalogue paper says the gap is predicted to begin at about **45 to 50**." (The page already says that the band's edges, 60 and 130, are the theory's.)

## 5. Table 5 (what has been proposed), changes
- **Earlier mergers:** add "The 5 percent holds for one of the two computer models of the signal; with the other the same paper finds it well under 1 percent."
- **Lensing:** the paper is now published (*Astrophysical Journal Letters*, 25 August 2026). Add: "Two other analyses disagree about how strong the case is: one puts it at about 4 sigma and calls that 'insufficient for a claim' (November 2026); another finds the event 'cannot be claimed as lensed'." ("Sigma" is already defined in the Words box? To be checked when building; if not, it is added there.)
- **Overlapping signals:** Hu et al. is now published (*Astrophysical Journal*, 2026).
- The title: "(as of December 2026)".

## 6. Links
**Before the run (unchanged):** NASA Black holes; NASA Space Place "What is a gravitational wave?". Both read as raw text on 2026-12-11: **no early reveal** for either prediction (the NASA black-holes page says "all black holes spin" and gives one fast example, which is only a mild nudge towards Prediction 2). No NASA, ESA or NSF page on the mass gap was found (rule 3(c)); the specification and status entry will say so.

**After the results:** the discovery paper now named with its journal (*Astrophysical Journal Letters* 993, L25, open access) and its arXiv link; **new:** the LIGO/Caltech news release of 15 July 2025 ("the plain official story, with pictures"); Scheel and others (2009), "the paper that gives 0.686"; Tong, Fishbach and Thrane (*Nature*, April 2026), "where the 44 comes from"; arXiv:2611.31389 (November 2026), "a new look at the lensing idea". Kept: the LIGO science summary and detection page (**read only through a summarising tool; ligo.org refuses script fetches**), the Monash article, the two hierarchical papers, the IOP lensing paper (now with its publication date).

## 7. Picture (one, in the introduction, under the hook)
**The twin LIGO detectors**: a real photograph of the two observatories side by side (the desert site at Hanford, Washington, on the left, and the forest site at Livingston, Louisiana, on the right), credit **LIGO Lab/Caltech/MIT** (LIGO's Image Use Policy: free for any purpose, with credit). I opened and looked at it: two aerial photographs, each showing a long white building with a long straight tube running away from it. It carries no masses, gap or spins, so it gives nothing away. (The identification of which site is which is mine, from the dry landscape on the left and the forest on the right; the source names the two sites but does not say which side is which.)

Caption draft (three-part "What to look for"; "Where the picture comes from"):
> **Where the signal was heard.** Two photographs taken from the air of the two LIGO detectors, one in Washington state (left) and one in Louisiana (right). Each is a pair of tubes, each about 4 kilometres long, arranged in an L; in each photo you can see the long straight tube leaving the main building. A passing gravitational wave stretches and squeezes space very slightly along one tube compared with the other, and lasers measure the change. The two sites are about 3,000 kilometres apart. GW231123 was recorded by both.
> **What to look for.** • **Look at** the long straight tube. **What it means:** one arm of the detector, about 4 km long. **Why it matters:** the wave changes its length by far less than the width of a proton, so a long arm makes the change easier to measure. • **Look at** the two different landscapes. **What it means:** two sites far apart, one dry and one wooded. **Why it matters:** a real wave reaches both sites; local shaking reaches only one, so two sites help rule out false alarms. 
> **Where the picture comes from.** *Measured:* nothing (it is a photograph of the buildings). *Calculated here:* nothing. *Imagined:* nothing.
> Credit: LIGO Lab/Caltech/MIT, from the Caltech copy of the news release of 15 July 2025.

(Facts to check before building: "about 4 km", "about 3,000 km apart" and "recorded by both" are standard LIGO facts read on LIGO's pages for Experiment 17; the discovery paper says "only the two LIGO detectors were online" (read raw). Distance 3,000 km was in the Experiment 17 draft from LIGO's detectors page.) **Not proposed:** the infographic and the signal plot (they carry the masses and the gap; not viewed); an artist's concept of GW231123 (none found).

## 8. Field guide (after the tutor): proposed sections, to the Gravity 7 pattern
1. **Picture:** the infographic or signal plot **only if viewed and cleared** after the tutor (I would view them first); otherwise this section is the simulation-free "A picture of what the numbers mean": no image, so omitted. *Default: omit the section and say so in the notes, because no safe, viewed after-results picture exists yet.*
2. **Myth, fact or still a mystery?** Four statements: "GW231123 is the heaviest black hole ever found" (No: it is the heaviest *merger* heard in gravitational waves; supermassive black holes weigh millions to billions of Suns); "The heavier black hole is certainly in the forbidden gap" (No: 28 percent in the gap, 72 above it, by the paper's own figures); "Lensing explains it" (No: published, but the claim is called insufficient); "Hierarchical mergers explain it" (Possible: the paper-by-paper figure of 5 percent holds for one model and under 1 percent for another).
3. **The climb picker:** the page's own "climb" (two black holes of 40 Suns merge into 76, and so on) worked step by step for 20, 30, 40, 50 Suns from the module, with how many rounds reach the gap.
4. **A timeline** (sourced rows): July 2025 announcement; October 2025 ApJL; 10 November 2025 version 3 (the numbers moved slightly); April 2026 the Nature paper on the gap's edge and the Monash article; 25 August 2026 the lensing paper published; 23 November 2026 the lensing re-analysis at 3.96 sigma. Each row says how it was read.
5. **How sure are we?**: strong: it is a very heavy merger; weak links: waveform models disagree, the origin is open, the gap's edges differ by source, the 5 percent for hierarchical assembly depends on the model, the LIGO summary page was read through a summarising tool only.
6. **Where the sources differ:** version 1 against version 3 of the paper (103 against 101, 225 against 222); 60 to 130 (theory) against 44 (an outside measurement) against 45 to 50 (LIGO's own prediction); 26 against 28 percent.
7. **What this guide does not tell you.**

## 9. Decisions for the owner
1. **Hook** wording (section 1). 2. **Status additions** (section 3). 3. **Gap attribution** (section 4). 4. **Table 5 changes** (section 5). 5. **Links** (section 6). 6. **The detector photograph and its caption** (section 7). 7. **Field guide**: sections 2 to 7 as listed, section 1 omitted (no safe picture). Say "all defaults" to take everything as drafted. Nothing will be built, and nothing committed, until you approve.

## 10. What changed while building (owner approved "all defaults")
- The field guide has **six** sections as drafted (the "Picture" section omitted); the climb picker shows the four starting masses for four rounds.
- The introduction's own sentence "A 2025 study ... found the gap's lower edge nearer 44" (a third wrong attribution, not found at the gap-report stage) now reads "An outside study published in 2026 ... found the gap's lower edge nearer 44".
- The "Where the picture comes from" line on the "twin detectors" photograph says all three of measured, calculated and imagined are "nothing" (it is a photograph of buildings).
- The Table 5 primordial-black-hole row, and the "6 and 4 first-generation black holes" figure, were not changed (not in the draft).

