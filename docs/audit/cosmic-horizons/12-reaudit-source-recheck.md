# Source re-check: Cosmic Horizons Experiment 12 (second pass)
Date: 2026-12-10 | Read-only. Pages were fetched and summarised by a helper agent (fetch summaries; the Howell paper's HTML full text and the arXiv abstracts were read by it as text, not by the author). Nothing in the page has been changed because of this.

## The headline: a newer result the page does not have
**ESO press release eso2611, 28 July 2026**, "Astronomers find strongest evidence yet that Betelgeuse has a companion" (`https://www.eso.org/public/news/eso2611/`), lead author Miguel Montargès, VLT/SPHERE, observed December 2024; paper "VLT/SPHERE images the candidate companion of Betelgeuse", Astronomy and Astrophysics (bibcode 2026A&A...711L..12M).
- It reports a companion of **"around two to three times the mass of the Sun"**, where earlier work expected about one (Montargès: "Because it is more massive than predicted, we see it!").
- It calls Howell's result a "possible direct detection". The text read gives no sigma and no separation.
- It plans confirmation: "we still need to observe it in one year on the other side of the star". It says nothing about November 2027.
- **What it conflicts with on the page:** the status label says no clear direct image has confirmed the companion and gives its mass as "about 1.2 to 1.6 solar masses, and one analysis excludes more than about 1.5" (`BetelgeuseCompanionExperiment.tsx:1422`), and the physics module's companion mass is 1.6. Howell's own range is 1.4 to 2.0 (about 1.6 likeliest). The page's Table 3, the tutor's explanation, the chapter summary and the status label all need the owner's decision on how to present a 2 to 3 solar mass claim. **Not done in this pass:** nothing on the page has been touched, and the physics (the companion mass control's default) is not to change without the owner (§8, §16).
- The ESO page was read as a summary. The A&A paper itself and ESO's own wording on "confirmed" were not read.

## Other items
| Item | Result |
|---|---|
| Howell and others, arXiv:2507.15749 | Fetched. Only v1 ("Submitted 21 Jul 2025"); "Accepted for publication in ApJL". **The citation "ApJL 988 L47" was not confirmed** from the pages read (the JPL page links the journal version at `iopscience.iop.org/article/10.3847/2041-8213/adeaaf`, not fetched). Abstract: 52 mas at 115 degrees, "only a 1.5σ detection", about six magnitudes fainter. Full text (HTML): S/N about 1.6, separation 52 ± 2 mas, position angle 115 ± 5 degrees, observed 9 December 2024, three days after the predicted elongation of 6 December; diameters 40 ± 1.4 mas (2020) and 41 ± 1.2 mas (2024); distance 168 pc; mass about 1.6 (1.4 to 2.0) from a 10-million-year isochrone; "5σ is usually the accepted confidence level"; elongations 2024 Dec 6, 2027 Nov 26, 2030 Nov 15, 2033 Nov 4 (from Goldberg). The page's numbers hold. |
| "Five predictions" | The word "five" is not in the paper. The helper counted five items in the list (appearance at quadrature, separation, position angle, magnitude difference, mass). This matches the page's "five boxes in Picture 3" (the count is ours). The mass item is the one eso2611 now disputes. |
| Goldberg, Joyce and Molnár, arXiv:2408.09089 | Fetched (v2, 18 Oct 2024; "accepted to the Astrophysical Journal"). Abstract, as printed: **"M sin i =1.17±0.7 M⊙"** and "an orbital separation of 1850±70 R⊙, or 2.43 (+0.21/−0.32) times the radius of Betelgeuse"; long secondary period 2170 days. The ±0.7 is as printed (a possible typo; the specification's open item stands, not corrected). |
| Dupree and others, arXiv:2601.00470 | Exists. 12 authors, submitted 1 January 2026, "accepted by ApJ"; spectra vary with the roughly 2000-day period, "a trailing and expanding wake". Page's claim holds. |
| Matthews and others, arXiv:2608.02847 | **Exists** (submitted 3 August 2026, "Accepted to the Astronomical Journal"). Radio ellipticity correlates with the companion's orbital phase. The citation holds. |
| New results after 1 October 2026 | **None found, but incompletely searched.** The arXiv author pages for Howell and MacLeod returned 404; the other "Goldberg" page was a different person; NOIRLab's news pages returned an empty response; NASA's Betelgeuse page (last updated 9 March 2026) does not mention the companion and still says about 700 light-years. The newest Betelgeuse item in ESO's news search is eso2611 (28 July 2026). |
| The date "26 November 2027" | **Not on the JPL page** the page links as the NASA release (it says only "November 2027"). It is in Howell and others (from Goldberg and others). eso2611 does not repeat it. The status label can keep the date but should cite the paper, not NASA's release. |
| JPL release (23 July 2025) | Loads. Image credit: "Data: NASA/JPL/NOIRlab. Visualization: NOIRLAB". |
| CfA release (5 January 2026) | Loads. "next emergence in 2027"; the distance is given as "roughly 650 light-years" there and "about 750" on an ESA/Hubble page (the page uses 168 pc, about 550 light-years; see below). Image credit "NASA, ESA, Elizabeth Wheatley (STScI)" (artist's concept), no licence stated. |
| ESA/Hubble heic2014a | Loads. "Betelgeuse's Dust Cloud (Artist's Impression)", 13 August 2020, credit "ESO, ESA/Hubble, M. Kornmesser", 1632 x 1630 px. States no licence of its own; ESO's CC BY 4.0 notice is the relevant one. |
| NASA "Stars" page | Loads; updated 12 August 2026; no Betelgeuse item. |
| "Sigma" (§29 rule 3(c)) | **No plain official page found.** CERN's "What does 'five sigma' mean?" tile links to a page about the Higgs boson's future, with no sigma explanation. Recorded as a gap. The best source is Howell's own sentence ("5σ is usually the accepted confidence level for a robust companion detection"). |

## Distances on the pages (a note, not a conflict)
The page uses 168 parsecs (Howell, from Joyce and others 2020), about 550 light-years. CfA says "roughly 650 light-years", an ESA/Hubble page says 750, NASA's Betelgeuse page says "around 700". Sources differ; the learner may meet any of them. The page's distance control already covers this range (the specification mentions 153 pc and 195 pc). Worth one sentence in the introduction; the owner decides.

## Image candidates with licences
- **eso2611b, "VLT image of Betelgeuse's companion"** (credit "ESO/M. Montargès et al.", 28 July 2026, 1009 x 1006 px): `https://cdn.eso.org/images/large/eso2611b.jpg`. ESO licence (read on `eso.org/public/outreach/copyright/`): "licensed under a Creative Commons Attribution 4.0 International License", with the credit clear and visible and unaltered, modifications indicated, the ESO logo excluded, no endorsement implied. **Best candidate**, and it fits the hook, but it shows a candidate companion as a faint spot, which the caption must say exactly; the ESO caption says a circle marks the removed star and the bright source consistent with Betelgeuse B.
- **eso1121a, "The flames of Betelgeuse"** (ESO/P. Kervella, 2011, 1352 x 1352 px): an infrared image of the star's gas (not the companion). Same ESO licence.
- **ESA/Hubble heic2014a**, an artist's impression of the 2019 to 2020 dust cloud (credit "ESO, ESA/Hubble, M. Kornmesser", 1632 x 1630 px): usable under ESO's notice, but it is an artist's picture and must be labelled as such.
- **NASA/JPL/NOIRLab speckle image** (the Gemini North picture of the 2024 detection): licence not confirmed (JPL's "Image Policy" not fetched; NOIRLab's release page was not found). Not usable until read.

## What this changes for the next step
- The page's status label, Table 3 and the tutor's closing explanation carry the mass and "no clear direct image" claims. Both are now contradicted or complicated by eso2611. The owner decides how to word a result that says "strongest evidence yet, about two to three solar masses" beside the page's 1.2 to 1.6 and Howell's 1.4 to 2.0.
- "As of December 2026" and a new link to eso2611 are the minimum; the status label ("Strong evidence" with "Open: the mass") may stand, but its mass range needs a source for each number it quotes.

## Not read or not verified
The A&A paper behind eso2611; ESO's page in full; the journal version of Howell and others (volume and pages); anything from NOIRLab (its news pages returned an empty response); the Gemini image licence; whether any newer news exists on pages not searched.
