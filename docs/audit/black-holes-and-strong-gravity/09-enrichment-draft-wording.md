# Draft wording: Black Holes 9 (How does a black hole form? What can hold a dead star's core up?), added detail
Date: 2026-12-01 | Status: **Approved with "all defaults" on 2026-12-01 and built as drafted, except that two paper titles in section 4 were wrong in the draft and were corrected from the pages (Romani and others, "PSR J0952-0607: Tightening a Record-High Neutron Star Mass"; Even and Tohline, "Constructing Synchronously Rotating Double White Dwarf Binaries"). The owner then asked for the documents and the commit ("update docs and commit"). Was: DRAFT.** Answers received 2026-12-01: "all defaults" to the ten decisions of `09-enrichment-gap-report.md` (this pass; no image; tutor points 9 and 10; record the Nauenberg source and the coefficient comparison, re-check and date the block; two to four read links after the tutor; the M31-2014-DS1 candidate labelled as disputed and papers-only, and the 2025 refit; point 5's "newer studies point to the lower end" left as approved and the question recorded; no guide; deliberate-break checks on new code only; draft, your approval, build, your review, then specification and commits).

**How the sources were read.** Helper agents fetched every page with a tool that returns extracted text, so quotations are "as relayed", except the arXiv abstracts returned in full. PDFs (Selvelli and Gilmozzi, Even and Tohline, Kawahara et al., Dai et al.) were downloaded and their text extracted locally, so equations may be garbled and I mark where I reconstructed them. Nothing here is new physics: **no physics-module change and no new physics tests**; the 43 tests, the model's numbers and the approved 0.0131 coefficient stay.

## 1. Tutor: new points 9 and 10 (Part 4, after "8. The honest limits"; explanation step only, after all three guesses are marked)

**9. How sure are the limits, and have they moved?** *(plain words; a short list, then a limit)*

- **The white dwarf limit.** NASA's and Chandra's pages say "about 1.4 times the mass of the Sun"; this page uses 1.44. Both are the same result at different precision: one derivation (Even and Tohline, 2009) gets 1.4355 with its own constants. *(Our reading of the two figures.)*
- **The neutron star limit has moved a great deal.** Oppenheimer and Volkoff's 1939 paper, for a gas of free neutrons, found that "for masses greater than 3/4 solar masses there are no static equilibrium solutions". They did not know the forces between neutrons, which matter. Today the heaviest well-measured neutron star, PSR J0952−0607, is 2.35 ± 0.17 Suns (Romani and others, 2022: "the largest well-measured mass found to date"), 2.35 ± 0.11 in a refit of December 2025. The 2022 paper says the maximum is above 2.19 Suns "at 1σ", and the 2025 refit says above 2.27. Two studies of the 2017 neutron-star merger (GW170817) put the maximum at about 2.16 to 2.17 Suns, with their own uncertainties. *(Our reading, not a source's: the range is being squeezed from both sides, so "somewhere between about 2 and 3" on this page is a safe description, and the exact number is still being worked on.)*
- **An object in the gap.** The LIGO–Virgo–KAGRA paper on GW230529 reports a merger with an object of 2.5 to 4.5 Suns, "between the most massive neutron stars and the least massive black holes observed in the Galaxy", and calls it "further evidence for compact objects existing within the purported lower mass gap". This is the "not known" stretch of the ladder, met in nature.
- **The limit.** This page uses round values (2 and 3 Suns) for a range that is still being measured, and a core mass is not a star's whole mass: NASA's 8 and 20 Sun figures are for the whole star.

**10. Is that the only way a black hole forms, and where next?** *(a short list; no teaching of Black Holes 10 or 11)*

- **Another end of the ladder.** LIGO's science summary of GW231123, the merger Black Holes 8 uses for its spins, says current theories suggest black holes "between approximately 60 and 130 solar masses should be rare or nonexistent", a "forbidden" range thought to come from explosions "that either tear heavy stars apart (pair-instability supernovae) or eject a significant portion of their mass before collapse". The merger's black holes lie in or above that range, and the paper says this "suggests the formation of black holes from channels beyond standard stellar collapse". *(Quoted from LIGO's summary and the paper's abstract. This page's model starts from a dead core of 3 Suns or more and does not model that.)*
- **Black Holes 10** asks how a black hole might end.
- **Black Holes 11** asks how a black hole that is fed gas can outshine a whole galaxy.

## 2. Where the formula comes from (a new line under "The simple math" in Part 3; default: there only, not in the words box)

**Where the size formula comes from.** Its shape is Nauenberg's 1972 approximation (*The Astrophysical Journal* 175, 417), as printed in Even and Tohline (2009), Selvelli and Gilmozzi (2019) and other papers. Written the way those papers print it, R = k × (M ÷ M_Ch)^(−1/3) × √(1 − (M ÷ M_Ch)^(4/3)), the published k is 0.0112 to 0.0115 R☉. This page's 0.0131 is the same as k = 0.0116 in that form, a fit to a numerical calculation, about 1 to 4 percent from the published values. For Sirius B, Bond and others (2017) measured a radius of 0.008098 ± 0.000046 R☉; this page's formula gives about 0.0079. *(All comparisons are our own arithmetic; Nauenberg's paper itself was not read.)*

## 3. The real-things block and the introduction's date line

- **Date:** the block's heading becomes "Real dead stars and young black holes (outside this page's model), as of December 2026", and the introduction's "As of November 2026" line becomes "As of December 2026". Re-read on 2026-12-01 and unchanged: ESO eso2408, the Gaia BH3 abstract, NASA's black hole types page (updated 12 August 2026), NASA Imagine's neutron stars page (updated 23 September 2021), the N6946-BH1 NASA page (25 May 2017; still "black hole candidate"), the PSR J0952−0607 abstract.
- **New item, added to the neutron-star bullet:** "A refit of the same pulsar, published in December 2025, gives 2.35 ± 0.11 Suns (Romani and others, arXiv)."
- **New item (default yes), a paragraph after the N6946-BH1 picture's caption or in the list:** **M31-2014-DS1, a candidate in dispute.** "A 2024 paper (De and others) reported that a star in the Andromeda Galaxy faded until it could not be seen, and said it may have collapsed to a black hole without a supernova. A follow-up in January 2026 using the James Webb Space Telescope, the Submillimeter Array and Chandra found a bright mid-infrared source still at the same place and no X-rays, and said a merger of two stars could explain what was seen; another paper that month argued that the failed-supernova explanation needs unlikely fine-tuning. So, like N6946-BH1, it is a candidate, not a settled case. These are research papers, not releases by NASA, ESA or ESO." *(Sources: arXiv 2410.14778, 2601.05317 and 2601.14497, read as relayed. Whether De and others appeared in a journal, and where, was not confirmed.)*
- **The intro's last line,** "No plain official page was found for the 'mass gap'", is kept for the lower gap (GW230529); the upper gap now has LIGO's plain summary (point 10), so the line will say "for the lower mass gap".
- **The links list's note on the two limits:** "These two were not read for this page" becomes "Chandrasekhar's was not read; the text of Oppenheimer and Volkoff's, as hosted on a JILA course page, was read for point 9" (default yes).

## 4. "Going further" list after the explanation (each link read; shown only once the explanation is shown)

1. **LIGO, "GW231123: The most massive black hole binary detected through gravitational waves"** (a science summary): a plain page on black holes in the "forbidden" mass range. Read, as relayed (also in Black Holes 8's list).
2. **Romani and others, "The Heaviest Known Galactic Neutron Star: PSR J0952−0607, a Refit"** *(the exact title will be read from the arXiv page before building; the page is arXiv 2512.05099, December 2025)*: the refit that raises the lower limit on the maximum neutron star mass. **Abstract read; full paper not.**
3. **Even and Tohline, "Mass-radius relation derivation" (arXiv 0908.2116, 2009):** *(title to be confirmed on the page before building)* a paper deriving the white dwarf relation that this page's formula approximates. A research paper, not plain; the link line says so. **Appendix A read; full paper not.**

Each opens in a new tab with a one-line plain description.

## 5. Pictures
**None added (default).**

## 6. Sources and gaps (for the specification's Open list, after your approval)
- **Closed or narrowed:** the closed form for the white dwarf's size "was not found in a source": **now found** in four papers, all citing Nauenberg 1972; the coefficient 0.0131 is still this page's own fit, about 1 to 4 percent from the published values. The Chandrasekhar and Oppenheimer–Volkoff papers: Oppenheimer–Volkoff's text read on a JILA course page; Chandrasekhar's and Nauenberg's not read.
- **Citation caution:** all papers cite Nauenberg as *ApJ* 175, 417 (1972). A reference to *Am. J. Phys.* 40, 1133 that I supplied to the search was not found and is not used.
- **Still open under §29 rule 3(c):** no NASA or ESA page was found that gives 1.44 for the Chandrasekhar limit (NASA and Chandra say 1.4); no plain official page for the lower mass gap; no official release for M31-2014-DS1; nothing official for a new lightest or heaviest neutron star, a new lower-gap object beyond GW230529 or a new Gaia black hole since BH3 (Gaia DR4 may bring more, found only in a search snippet).
- **Not read:** Nauenberg 1972, Chandrasekhar 1931 and 1935, Hamada and Salpeter 1961, Provencal 1998; the full text of the arXiv papers; the NICER papers and GW230529's abstract were not re-read this pass (the GW230529 quotations above are fragments as relayed by the arXiv interface).
- **Not checked at all so far:** the page in a browser beyond the 2026-11-18 view. Step 5 will look, including Pictures 1 and 3, the guess marks and Tables 1 to 5.

## Questions for the owner (default in italics)
A. **Point 9's list** (*as drafted*, including "our reading: the range is being squeezed from both sides"), or shorten it.
B. **Point 10's pair-instability item** (*as drafted*, quoted from LIGO's summary and the paper), or leave it out.
C. **The formula-source line** under "The simple math" in Part 3 only (*as drafted*), or also in the words box.
D. **The M31-2014-DS1 item** (*add*, as a disputed candidate from papers), or leave it out.
E. **The links note** about which limit papers were read (*change*), or leave it.
F. **"Going further"** three links (*as drafted*), or two.
G. **Point 5's** "(some newer studies point to the lower end)" (*left as approved*; the question is recorded in the specification).
H. **Build tests:** about 6 render tests (points 9 and 10 hidden before the explanation and shown after, the formula line, the links, the new date and items, no Black Holes 10 or 11 teaching) and a deliberate-break check on them (*yes*).

## Not checked
No browser view; nothing in the code changed. Sources are as relayed except the arXiv abstracts. The 1.4355 figure is Even and Tohline's, from extracted PDF text; the k = 0.0116 conversion and the 1 to 4 percent comparison are my own arithmetic. Two titles in section 4 will be read from their pages before building.
