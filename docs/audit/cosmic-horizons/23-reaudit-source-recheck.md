# Source re-check: Cosmic Horizons Experiment 23 (learner's 22), How fast can a black hole grow? (the "little red dots"), re-audit
Date checked: 2026-12-12 | Read-only (no page, module or spec edited, nothing committed). Done by four research agents; I have not re-read the sources myself. "Read how": **raw** = the agent downloaded the full text (PDF text extracted, or HTML with tags stripped) and read it; **summary** = a search or fetch summary; **snippet** = a search result only, not opened. Quotes are the agents' reports, to be checked again before any of it goes on the page.

## The headline
1. **The page's headline numbers hold.** Read raw in the discovery paper (Taylor et al., arXiv:2505.04609, ApJL 2025, v4 read): z = 9.288 ± 0.003; broad Hβ with FWHM 3500 km/s; "canonical" log(M/M☉) = 7.58 ± 0.15 (38 million Suns); "conservative range" 6.65 < log M < 8.50 (4.5 to 316 million Suns). No erratum and no later remeasurement of its mass was found.
2. **The page's Eddington time is now sourced.** Inayoshi, Visbal & Haiman 2020 (arXiv:1911.05791, ARAA), raw: "e-folding time of t_Edd ≈ 50 Myr, assuming a radiative efficiency of ε ≈ 10%", and Eq. 1: t_grow ≈ 0.45 ε / ((1−ε) f_duty) · ln(M/M_seed) Gyr. So the 0.45 Gyr constant **and the (1 − ε) factor are both in a source**. The agent's own check with CODATA constants: 0.4505 Gyr; 50.05 Myr at ε = 0.10; 27.2 Myr at ε = 0.057. **The spec's "some texts drop the (1 − ε) and quote 45" was not found in the source read**; the 45 Myr variant should come out of the spec's open items or be sourced separately.
3. **The seed range 10 to 100 Suns (stellar remnants) is sourced; the page's heavy-seed range needs a small wording check.** The review gives Population III remnants 10 to 100 Suns, direct collapse 10^5 to 10^6, intermediate-mass seeds from dense clusters 10^3 to 10^4. NASA's Chandra page (RACS J0320-35) says "about 10,000 Suns or more". If the page says 10^4 to 10^6 for direct collapse it is consistent only with the cluster route counted.
4. **The discovery paper reads the same numbers a second way that the page must keep saying.** Abstract: "either a massive black hole seed, or a lighter stellar remnant seed undergoing periods of super-Eddington accretion". Section 5.1: a stellar remnant growing at exactly the Eddington rate is too small ("too massive to form from a simple stellar remnant that grows at the Eddington rate"); a 10² Msun remnant starting 100 Myr after the Big Bang at an average Eddington ratio of 1.85 "can easily reproduce" the mass, and "super-Eddington accretion occurs in short bursts". This is a model inference, not a measurement.

## What the paper says about how sure the 38 million is
- The 38 million is the "canonical" single-line estimate. Systematics from applying local mass relations at high redshift "may be as high as 0.5-0.7 dex" (a factor of 3 to 5).
- Upper bound (8.5): from a dust correction (A_V,BLR = 1.9 +1.3/−1.2) giving log M = 8.10 ± 0.40, then the 1σ upper limit.
- Lower bound (6.65): assumes the black hole is at the Eddington rate and converts the Hβ luminosity, so it is "insensitive to the measured Hβ line-width" and "remains robust even if ... electron scattering (Rusakov et al. 2025)".
- **The paper gives no measured Eddington ratio for this object.** The 6.65 floor assumes a ratio of 1.
- Age: the paper says only "≲ 500 Myr"; its stated cosmology (flat, Ωm 0.3, H0 70) gives about 515 Myr at z = 9.288. Planck 2018 gives 520 to 522 Myr (agent's integration). **"About half a billion years" is a fair rounding; the page's 522 million years (Experiment 5's module) agrees with Planck.**
- Stellar mass < 10^9 Suns, so the black hole is "possibly > 5%" of the galaxy's stellar mass.

## Other papers (read raw)
| Source | What it says | Bearing on the page |
|---|---|---|
| Rusakov et al., arXiv:2503.16595 (Nature 2025) | Electron scattering in dense gas means "black hole masses of 10^5-7 M☉, two orders of magnitude lower than previous estimates". Its sample is 12 objects at z = 3.4 to 6.7 plus 18 in a stack (z 2.32 to 6.76) | **Does not cover CAPERS-LRD-z9** (z = 9.29, outside its range). The page may say the idea could lower such masses; it must not say "100 times lower" about this object. Caveats in the paper: masses may be overestimated by < 0.5 dex, and underestimated with heavy dust |
| Pacucci, Ferrara & Kocevski, arXiv:2601.14368 (20 Jan 2026, v1) | Little-red-dot spectra "are naturally reproduced" by an accreting direct-collapse black hole (10^5 Suns seed, 6.2e7 Sun halo, z = 10). "JWST is witnessing the widespread formation of heavy black hole seeds" | A model result, not a measured mass. Does not discuss CAPERS-LRD-z9. Page already links it after the results |
| Vaida & Farber, arXiv:2601.00089 (31 Dec 2025) | A short mini-review by an independent researcher; lists five routes (heavy seeds, primordial black holes, mergers of light seeds, growth faster than Bondi, quasi-stars) and says "much uncertainty exists" | Weak authority; do not link as a review of record. Does not discuss CAPERS-LRD-z9 |
| Whalen et al., arXiv:2609.12049 (ApJL, about 29 Oct 2026) | Models the CAPERS-LRD-z9 spectrum with a 10^7 Sun black hole at Eddington plus 1.2e8 Suns of stars | New since October (model fit, not a remeasurement). **Its wording "inferred to be about 3×10^8 and 10^9" misstates Taylor** (3×10^8 is near Taylor's upper bound, not the mass). Do not copy that figure |

## Real-object numbers
| Item | Result | Read how |
|---|---|---|
| Chandra release, RACS J0320-35 (NASA, 18 Sep 2025) | "estimated at 2.4 times the Eddington limit"; if sustained, it "could have started out ... with a mass less than a hundred Suns"; about a billion Suns; seen **920 million years** after the Big Bang; "300 and 3,000 Suns per year". Paper: Ighina et al., ApJ (arXiv number not found) | raw. **Do not attach the 920 million years to the page's object (about 520 million).** The 2.4 figure is an estimate "if" sustained |
| ESA Euclid, Dún Aonghasa (J1504+6252, 24 Nov 2026) | 360 million Suns, z = 8.13, **630 million years** after the Big Bang, "consuming material at a relatively slow rate", "must have reached its current vast mass in extremely rapid growth episodes". Paper: Wolf et al., A&A, DOI 10.1051/0004-6361/202662243, arXiv:2611.31385 | page raw; paper **abstract only** (the PDF text could not be extracted). Abstract: log M = 8.56 ± 0.43 (reference, Hβ), 8.33 to 8.89 across calibrations (2.1 to 7.8 hundred million), Eddington ratios 0.12 to 0.44, "requires either a massive seed or sustained, highly efficient early growth". **The 360 million has about a factor of 2.7 uncertainty (0.43 dex)**; the page should not present it as exact |
| Efficiency | 10 percent: "most low-z SMBHs assembled the bulk of their mass at z = 2-3 at this efficiency"; about 0.06 for a non-spinning black hole; 0.42 for spin 0.99 (Inayoshi et al., raw). The agent's own calculation: 0.0572 (non-spinning, from the innermost stable orbit), 0.423 (ideal maximum spin) | 0.057 is a **calculated** value, not a quoted one; Thorne 1974 (the 0.32 cap) was not fetched |

## Status-label claims (page "as of October 2026")
- **Still true:** the debate is open. New since 26 October: Whalen et al. (direct-collapse-forming galaxies); two phys.org stories (primordial black holes; collapsing supermassive stars) and a Quanta piece (14 Sep 2026, "Astronomers spar") by snippet only; reviews arXiv:2610.18263 and 2611.39430 and a seed-and-LRD program paper arXiv:2611.07006 (not opened); arXiv:2607.26177 (AESOPICA simulations) says extreme JWST objects need heavy seeds with super-Eddington bursts, or light seeds with efficient bursts (snippet). An "EMBER" little red dot at z = 10.36 (ApJL, 24 Nov 2026) was seen as a title only and has no official page.
- **Stale on the page:** "as of October 2026" (three places), and "No paper was read in full" (Results status box, tutor, three link descriptions): the discovery paper, Rusakov, Pacucci and Vaida & Farber were now read in full.
- **Page claim to check:** the Euclid release's mass (360 million Suns at 630 million years) differs from the page's 38 million at about 520 million years. They are two different objects; the page should say so, since a learner may mix them.

## Plain official pages (read raw by the third agent)
| Page | Date | Early-reveal verdict | Use |
|---|---|---|---|
| NASA Black Holes (already before the run) | undated | **Safe** (no growth time, seed, efficiency or "Eddington"). **Stale:** it still gives QSO J0313-1806 as the most distant | keep, but the "most distant" fact is out of date, so the page must not lean on it |
| NASA/Webb "Newfound galaxy class" (already before the run) | 14 Jan 2025 | **Safe** | keep |
| ESA Euclid quasar release (already before the run) | 24 Nov 2026 | **Risky, not a give-away.** It says "must have reached its current vast mass in extremely rapid growth episodes" and "puts pressure on models" (points the way to Prediction 1 and to "too fast"), but gives no years, seed mass or efficiency | the owner decides whether to move it after the results (as was done for NRAO on Experiment 22) |
| NASA Chandra, "NASA connects little red dots with Chandra, Webb" | 28 Apr 2026 | Safe | candidate, before or after |
| Chandra, "NASA Webb explores family tree of newly discovered distant objects" (the "Saguaro" galaxy) | 29 Jul 2026 | Safe | candidate |
| ESA Webb weic2522 (CANUCS-LRD-z8.6 grows "far faster than we would expect") | 19 Nov 2025 | Risky, not a give-away | candidate after the results |
| NASA, "NASA telescopes discover record-breaking black hole" (UHZ1) | 6 Nov 2023 | **Gives away Prediction 2's theme**: heavy seed (10,000 to 100,000 Suns) against light (10 to 100), and "ones that are born more massive have a head start" | after the results only; the best official seed page found |
| Existing post-run pages (NASA black hole stars, 10 Jun 2026; ESA Webb weic2610, 10 Jun 2026) | | unchanged in substance, no correction notices | keep |

**No plain official page on the Eddington limit was found** (NASA's Chandra release has one plain sentence defining it, which the page already uses). Under §29 rule 3(c) this is a gap to record, with the date searched (2026-12-12) and what was tried (the agents' searches turned up arXiv papers and Simple Wikipedia, neither official).
No CAPERS-specific official page was found. No new NASA, STScI or Chandra release on little red dots for October to December 2026 was found; the search tool can miss recent pages.

## Images (licences read; nothing downloaded into the project)
| Candidate | Credit and terms | Problems | Verdict |
|---|---|---|---|
| ESA/Webb "Little Red Dots (NIRCam image)", 14 Jan 2025, 1548×1032 | "NASA, ESA, CSA, STScI, D. Kocevski (Colby College)"; CC BY 4.0 (ESA/Webb copyright page read) or ESA Standard Licence; NASA allows educational use with acknowledgement | six panels in a 3×2 mosaic, each with white corner text (source name and z, such as "NGDEEP 4321, z = 8.92"); a single panel is only about 516 px. Caption is neutral (no growth time or seed). The STScI mirror's credit was not read | **Best candidate for the introduction.** Show the whole mosaic with its labels explained in the caption |
| ESA Euclid, quasar J1504+6252, 1200×1200 | "ESA/Euclid/Euclid Consortium/NASA, Wolf et al. 2026"; CC BY-SA 3.0 IGO or ESA Standard Licence (terms page not opened) | shows one small red dot among faint galaxies; **not a JWST little red dot**; overlays not checked (the file was not viewed); the article text gives away Prediction 1's direction | usable after the results, or in the field guide |
| NASA Chandra artist's concept, MG B2016+112 (the owner's `black holes.avif`), released 9 Dec 2026 | "X-ray: NASA/CXC/SAO/D. Schwartz et al.; Infrared: NASA/ESA/STScI/Univ. of Arizona; Illustration: NASA/CXC/SAO/M.Weiss; Image Processing: NASA/CXC/SAO/N. Wolk"; no copyright asserted, used per NASA guidelines with acknowledgement (Chandra's policy page read) | every version has an "ARTIST'S CONCEPT" label and an "X-RAY & INFRARED" inset; no unlabelled version found; cropping would cut part of the picture. **The pair is at 11.8 billion light-years (the universe was about 2 billion years old) and "could take about two billion years" to merge.** It shows a merging pair, not growth by feeding, and it is a different epoch from the page's 520 million years | **Not recommended for this page's hook.** Fits better in a mergers context (Experiments 18 to 20); the owner decides where `black holes.avif` goes |
| GN-z11 illustration (Pop III stars) | "NASA, ESA, CSA, Ralf Crawford (STScI)" | off topic (stars, not black holes); terms not read | no |
| EurekAlert "black hole star" image | | the fetch was blocked (118 bytes), so nothing was read | not usable |
| UHZ1 heavy-seed artwork | | not fetched; would reveal the seed size | avoid before the results |

## Early-reveal check on the two predictions (§12)
- **Prediction 1 (how long the growth takes):** none of the three pre-run pages gives a number of years. The ESA Euclid release only points the direction ("extremely rapid growth episodes").
- **Prediction 2 (how small a seed could do it):** none of the three gives a seed mass. The UHZ1 page and the Inayoshi review (50 Myr, 100 to 10^9 Suns → 0.8 Gyr) do, so neither may appear before the run.
- **The page's own introduction** (from the gap report): its "tens of times the mass of the Sun" for a collapsed-star seed names the conventional seed, and "a black hole that begins small has a lot of multiplying to do" points the way. Report only; the owner decides.

## Not verified
- Wolf et al. (Euclid) in full: only the abstract was read.
- Ighina et al. (the Chandra object): the arXiv number was not found.
- Thorne 1974, Salpeter 1964, Volonteri 2010: not fetched.
- The Euclid image's overlays (file not viewed); the STScI mirror pages' credit lines; the Euclid terms page.
- The Quanta, phys.org, MIT, Space.com items and the four 2026 arXiv reviews or program papers: snippets only.
- The "Last Updated Sep 21, 2026" footer on two NASA pages (probably a site-wide template date).
- The tutor and Results wording was not re-read against these findings; the figure "the smallest seed that fits" and Table 3's grid were not recomputed by me. The physics module's constants were not run against the review's Eq. 1 (the agent checked the formula by hand: 0.806 Gyr, matching the paper's 0.81).

## Suggested follow-up for the owner (the agents' suggestions and my reading, not decisions)
1. **Physics check (small, read-only first):** run the module's `tGrowth` against the review's Eq. 1 for 100 Suns to 10^9 Suns at ε = 0.1 (expect about 0.81 Gyr). If it matches, no physics change is needed.
2. Replace "as of October 2026" with "as of December 2026" and rewrite the status around: the CAPERS paper (now read in full, with its 0.5 to 0.7 dex systematics and its two routes), Rusakov (a different sample), Pacucci and Whalen (models), and Euclid's Dún Aonghasa (a different, lighter-feeding object at 630 million years, 360 million Suns, with a factor-of-2.7 uncertainty).
3. Remove "No paper was read in full" (Results, tutor, three link notes).
4. Hook and image: the ESA/Webb little-red-dots mosaic (credited, CC BY 4.0), captioned in three parts; hold `black holes.avif`.
5. Link placement: the ESA Euclid release is "risky" before the run; move it after the results (recommended). Add NASA Chandra's "connects little red dots with Chandra, Webb" (28 Apr 2026) before the run if the owner wants a second plain page. Add the NASA UHZ1 page, Chandra's RACS J0320-35 page and ESA Webb weic2522 after the results.
6. Record the Eddington-limit gap (no plain official page) in the specification's source table under §29 rule 3(c).
7. A field guide after the tutor, as for Experiments 20 to 22: same-scale picture, statements checked, a worked growth sum (e-folding and the boundary seed), timeline, how sure we are, where sources differ.
