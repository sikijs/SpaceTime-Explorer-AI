# Draft wording: Black Holes 1 (How small must something be to become a black hole?), added detail
Date: 2026-12-01 | Status: **Approved with "all defaults" on 2026-12-01 and built as drafted, with one later change at the owner's request: the words box became the shared panel and moved above the links. The owner viewed the page and approved it. Was: DRAFT.** Answers received 2026-12-01: (1) added-detail pass; (2) replace the guide's old links; (3) leave the guide itself; the other questions of `01-enrichment-gap-report.md` are taken as the defaults.

**How the sources were read.** Four helper agents fetched the pages with a tool that returns *summarised* text, so every quotation below is "as relayed", not raw page text. Where a figure is printed in the interface, it is marked "spot-check" for you to confirm on the page, or I list it as not confirmed and do not use it. This is weaker than a raw-page reading and I say so rather than call it "read".

## 1. Tutor: point 7 shortened, new points 8 to 10 (Part 4, after both guesses are marked)

**7. Not covered here** (replaces the current text). *What time does near a black hole, what orbits and light do near it, and what falling in is like are the next experiments of this group. An optional guide to black holes appears just below this.* (Same meaning as now; the pointer to the guide stays.)

**8. How sure are these numbers?** *The horizon radius is only as sure as the mass it comes from. Because the radius is directly proportional to the mass (point 2), any uncertainty in the mass passes straight into the radius. Two examples from the table.*
- *M87\*: the Event Horizon Telescope team gives its mass as (6.5 ± 0.7) billion Suns. Horizon radius = mass × 2.95 km per Sun. So 6.5 billion × 2.95 km ≈ 19 billion km, and the ± 0.7 billion Suns moves that by about ± 2 billion km. The size of the horizon is known to roughly one part in ten.*
- *Sagittarius A\*: the GRAVITY team gives 4.30 million Suns, with a precision of about ± 0.25 percent. That is about 12.7 million km, known far more closely, because astronomers followed several stars around it for years. (ESO's pages round the mass to "four million".)*
- *The neutron star is the least sure of the three. Its radius is not one number: NASA's NICER pages give values from about 11 to 14 km, and this page used 12 km as a round figure. The squeeze needed (about 2.9 times) would change with it.*
- *And every number here is for a black hole that does not spin and has no electric charge. A spinning one has a more complicated horizon (a later experiment of this group).*
*Why it matters: a number with a size attached is a measurement. A number without one is a promise.*

**9. How can anyone weigh a black hole nobody can see?** *Nobody can put a black hole on a scale. Astronomers watch what it does to things near it. Daily-life comparison: you can tell how heavy the Sun is from how fast the planets go round it, because a heavier Sun pulls harder and the planets must move faster to stay in orbit (Gravity and Curved Spacetime, Experiment 6). For Sagittarius A\* the stars are the planets: the GRAVITY team's mass comes from the paths of several stars circling it. For M87\* the 6.5 billion comes from the Event Horizon Telescope paper, which also gives the ring's measured width, 42 ± 3 millionths of an arcsecond. The glowing ring is not the horizon itself; Black Holes 4 explains what it is.*

**10. Where this goes next.** *Four questions are waiting, one in each of the next experiments: what time does near the horizon (Black Holes 2), what orbits are possible (Black Holes 3), what happens to light (Black Holes 4), and what falling in feels like (Black Holes 5).*

*Drafter's own, not from a source: the planets comparison in point 9, and the sentence "a number without one is a promise". Sources for 8 and 9: EHT Collaboration 2019, Paper I (arXiv 1906.11238; abstract: "(6.5±0.7) x 10^9 Msun" and "42±3 micro-as"); GRAVITY Collaboration 2021, A&A 657, L12 (arXiv 2112.07478; abstract: "M = 4.30 x 10^6 M_sun with a precision of about ±0.25%"); NASA NICER pages already on this page (11.36 to about 13.7 km, read 2026-11-16). All figures spot-check. The 19 billion km and 12.7 million km come from the module (`objectCards`); the ± 2 billion km would be a new tested function.*

## 2. New links, after the tutor ("Going further", each opens in a new tab)
1. **EHT Collaboration, "First M87 Event Horizon Telescope Results. I. The Shadow of the Supermassive Black Hole"** (arXiv 1906.11238, 2019): *the paper behind the first picture, and the 6.5 billion Suns.* Abstract fetched; the PDF was not readable.
2. **GRAVITY Collaboration, "The mass distribution in the Galactic Centre from interferometric astrometry of multiple stellar orbits"** (arXiv 2112.07478, 2021): *the paper behind Sagittarius A\*'s 4.3 million Suns.* Abstract fetched.
3. **LIGO Lab, "GW250114: 10 Years of Gravitational-Wave Astronomy"** (ligo.org, 10 September 2025): *the clearest gravitational-wave signal so far.* Replaces Wikipedia and Milano-Bicocca in the guide (see 3 below).

Not linked, with the reason (CLAUDE.md §29 rule 3(c)): **Schwarzschild's 1916 paper** (the arXiv translation's PDF could not be read, and its abstract argues against black holes, so I will not link it; the 1916 date stays as the owner approved it and goes in the specification's "Not sourced" list); **a plain official page for the neutron-star mass limit** (Chandra's neutron-star page states no threshold; NASA's returned 404); **the Nobel Prize and EHT sites** (403 again; ESO's eso1907 and eso2017, already linked, stand in).

## 3. The guide's old links replaced (the guide's text is not otherwise changed, per your answer 3, except the four corrections in 4)
| Old link | New link | What the new page supports |
|---|---|---|
| Wikipedia, GW250114 | LIGO Lab page above; the paper, arXiv 2509.08054 (*Physical Review Letters* 135, 111403) | Area-law test; masses of 34 and 32 Suns; "highest signal-to-noise ratio observed to date". The arXiv abstract text could not be fetched |
| Univ. of Milano-Bicocca, area theorem | MIT News, "Ten years later, LIGO is a black-hole hunting machine" (10 Sep 2025) | Total horizon area before about 240,000 km², after about 400,000 km², confidence 99.999 percent. Spot-check |
| MIT News, "black hole star" | The paper, Naidu, Matthee et al., *Nature* 2026 (doi 10.1038/s41586-026-10846-4); ERC release (12 Aug 2026) as the readable page. MIT News stays as a second link | MoM-BH\*-1, 660 million years after the Big Bang. **The Nature page would not load; "100,000 Suns" is from the MIT page only** |
| ScienceDaily, "growing too fast" | Waseda University release (22 Jan 2026); paper Obuchi et al., *ApJ* 997, 156 (arXiv 2511.05029) | Accretion "about 13 times the Eddington limit" |
| Phys.org, "rarest black hole event" | UNC-Chapel Hill release on EurekAlert (27 Jul 2026); paper Stein et al., *ApJ Letters* 1006 (doi 10.3847/2041-8213/ae77f3) | TDE 2025abcr about 30,000 light-years from its galaxy's centre; a black hole of roughly a million Suns. The paper was read to 100,000 of 154,120 characters |

The guide's Wikipedia-free "Sources" intro line ("read in October 2026") would say "October and December 2026". Unchanged: the NASA, STScI, ESA and arXiv Hawking links.

## 4. Four corrections in the guide that the new sources require (your approval needed; each changes a statement the owner approved)
1. **"The loudest and clearest so far, GW250114"** → *"The clearest so far, GW250114 (the highest signal-to-noise ratio of any detection)"*. The sources say "clearest" and "highest SNR"; none says "loudest".
2. **"(detected in January 2025) … about 33 and 32 Suns merging into one of about 62"**. LIGO's page says 34 and 32 Suns; the arXiv abstract (search snippet only) gives 33.6 and 32.2. I could not confirm the January 2025 date or the 62. Default: print *"about 34 and 32 Suns"* from the LIGO page, drop the date and the 62 unless you can read them on the arXiv abstract.
3. **"taking in matter at about 13 times the Eddington limit"** → *"at about 13 times the Eddington limit by one estimate (from its X-rays; an estimate from its ultraviolet light gives only about 1.4 times)"*. Both figures are in the paper's abstract (12.8 ± 3.9 and 1.44 ± 0.24).
4. **The Phys.org line "known to us only from a search summary"** goes, because the replacement is a read release.

## 5. The introduction's news section (as of November 2026)
- **CSIRO item:** "first truly independent check" → *"first truly independent validation"*, which is the page's own word.
- **Heading:** "(as of November 2026)" → "(as of December 2026)". Re-read 2026-12-01: no update note on any of the five pages and the numbers match. **One thing to know:** NASA's QSO1 page now shows "Last Updated: Sep 21, 2026"; no correction note was seen, but what changed was not checked.
- **No new item added:** nothing from 16 November to 1 December could be fetched and read. A search snippet's "14 Nov 2026 Euclid quasars" was wrong (the release is 6 July 2026), so it is not used.

## 6. Specification and status wording (Step 7, after your review of the page)
Open list: remove the guide's old-links item and the NASA-Sun fact; add the 3(c) gaps (Schwarzschild 1916 readable page; neutron-star limit; Nobel; EHT site; the smallest known black hole, 3.8 Suns; the Nature black-hole-star paper; the M87\* distance, not in the abstract; the arXiv abstracts of GW250114). Fix the out-of-date "Black Holes 2 to 10 are not yet re-read".

## 7. Questions for the owner (each with a default)
1. **Tutor points 8 to 10 and the shortened point 7 as drafted?** *(default: yes)*
2. **The three new links after the tutor?** *(default: yes)*
3. **The five guide replacements in section 3?** *(default: yes)*
4. **The four guide corrections in section 4?** Point 2 and 3 change a number the owner approved. *(default: yes, with point 2's "34 and 32")*
5. **The CSIRO word and the "December 2026" heading?** *(default: yes)*
6. **The ± 2 billion km figure in point 8:** add one small tested function to the module, with a deliberate-break check. *(default: yes)*
7. **Where the tutor's new points sit:** after the existing seven, in the same box, shown only in the explanation step. *(default: yes)*

## Not checked in this step
No browser view; no code written; no tests run. Every quotation is as relayed by a summarising fetch tool. The Nature paper, the arXiv abstract of GW250114, the PDFs of Schwarzschild and of the EHT paper, and the three source sites that returned 403 were not read.
