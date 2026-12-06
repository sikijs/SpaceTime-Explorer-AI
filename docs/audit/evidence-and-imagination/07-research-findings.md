# Research findings: Evidence and Imagination 7 (is the microwave sky equally warm in every direction?)
Date: 2026-12-06 | Read-only. Nothing on the page has been changed. Gap report: `07-gap-report.md` (G4, G5, G7, G8).

## Sources read today
| Source | How it was read | Reliability of my reading |
|---|---|---|
| **Planck 2018 results. I. Overview and the cosmological legacy of Planck** (Planck Collaboration, arXiv:1807.06205; *A&A* 641, A1) | arXiv's HTML copy (ar5iv), text of the whole paper (393,000 characters); I read the dipole passage and **Tables 2 and 3** | Good for the numbers below; tables came out as text with LaTeX noise, **read twice**. Not the journal version. |
| **Fixsen 2009, "The Temperature of the Cosmic Microwave Background"** (arXiv:0911.1955) | the abstract (read verbatim) | Abstract only. |
| **Secrest and others, "Colloquium: The Cosmic Dipole Anomaly"** (arXiv:2505.23526) | text from the PDF's streams, 134,000 characters (figures and tables not read) | Read for the formulas and sigmas listed in the gap report. |
| **NASA LAMBDA, "DMR Images"** (`lambda.gsfc.nasa.gov/product/cobe/dmr_image.html`) | fetched with `curl` and the page text read in full (7,746 characters) | **Read verbatim.** Credit "NASA / COBE Science Team". |

## What the Planck overview shows
| Item on the page | What the source says | Reading |
|---|---|---|
| speed 369.82 ± 0.11 km/s | "v = (369.82 ± 0.11) km s⁻¹", "β ≡ v/c = (1.23357 ± 0.00036) × 10⁻³", "where we have added in the systematic uncertainties linearly" | **Agrees.** β = 1.2336 × 10⁻³ (the page) matches. |
| direction (l, b) = (264.021°, 48.253°) | Table 2, "Planck 2018": l = **264.021 ± 0.011**, b = **48.253 ± 0.005**; Table 3 the same | **b settled: 48.253°.** The Colloquium's text says 48.243°, which matches the *Planck 2015 nominal* row (48.24 ± 0.02), so the Colloquium's value looks like the older one. **Open item (c) closed.** |
| amplitude 3362.08 ± 0.64 µK (LAMBDA's table) | Table 2, "HFI 2018" and "Planck 2018": **3362.08 ± 0.99 µK**; the table's note: "The uncertainties are dominated by systematic effects" | **The central value agrees; the give-or-take differs: the overview gives ± 0.99, not ± 0.64.** LAMBDA's ± 0.64 may leave out part of the systematics; **not confirmed.** **Reported, nothing changed.** |
| other measurements | Table 2: COBE 3358 ± 24 µK (264.31 ± 0.20°, 48.05 ± 0.11°); WMAP 3355 ± 8 (263.99 ± 0.14°, 48.26 ± 0.03°); Planck 2015 nominal 3364.5 ± 2.0; LFI 2018 3364.4 ± 3.1; HFI 2018 3362.08 ± 0.99 | New: a table the page can quote (field guide). Four independent-looking values agree to within a few µK. |
| "known to about 0.025 %" | "even when we fold in an estimate of systematic uncertainties it is now known to about 0.025 %" | New fact for the field guide. |
| where it points | "just inside the little-known constellation of Crater (near the boundary with Leo)"; the error ellipse is "a few arcsec in radius" | New fact for the field guide (the Colloquium and NASA do not say it). |
| **our Galaxy and the Local Group** (open item h: "not sourced") | **Table 3:** Sun–CMB 369.82 ± 0.11 km/s; Sun–LSR (the Sun's own motion round the Galaxy's neighbourhood) 17.9 ± 2.0; LSR–Galactic centre 239 ± 5; **Galactic centre–CMB 565 ± 5 km/s** (l = 265.76°, b = 28.38°); Sun–Local Group 299 ± 15; **Local Group–CMB 620 ± 15 km/s** (l = 271.9°, b = 29.6°); "using non-relativistic velocity addition and assuming uncorrelated errors" | **Open item (h) closed.** The Local Group moves **faster** than the Sun does, the review says, "due to the roughly anti-coincident direction of our rotation around the Galaxy". The page can say so without suggesting 370 km/s is the Galaxy's speed. |

## What NASA's DMR image page says (and why it matters)
- **It is a plain official page that explains the dipole**, which the specification (and §29 rule 3(c)) recorded as not found on 2026-11-02. It says: "The dipole, a smooth variation between relatively hot and relatively cold areas from the upper right to the lower left, is due to the motion of the solar system relative to distant matter in the universe. The signals attributed to this variation are very small, only one thousandth the brightness of the sky." It also says the fluctuations left after removing it are "only one part in 100,000 compared to the 2.73 degree Kelvin average".
- **It gives the answers, so it goes after the run** (as the LAMBDA dipole-table page does).
- **It warns about the colours:** "Each image has been histogram equalized, giving a non-linear relation between color value and temperature. Use the data products for quantitative analysis." So any caption must say the colours show **where**, not **how much**.
- **It describes the three-panel picture exactly:** "the 53 GHz map (top) prior to dipole subtraction, (middle) after dipole subtraction, and (bottom) after subtraction of a model of the Galactic emission" (the model is from COBE/DIRBE far-infrared and Haslam and others' 408 MHz radio data). The 4-year maps "have been smoothed to an effective angular resolution of 10 degrees". NASA calls the 2-year maps preliminary, "superseded by the 4-year maps".

## Consequences for the page (for the owner to decide; nothing applied)
1. **§29 rule 3(c) for the dipole is closed** by NASA's page (after the run). The "Not linked" entry and the specification's open item (a) need updating.
2. **The ± on the amplitude:** 0.64 (page) against 0.99 (Planck overview). Report only; a change would need your approval.
3. **b = 48.253°** is confirmed; the Colloquium's 48.243° is the older Planck value.
4. **The Galaxy's and the Local Group's speeds** (565 and 620 km/s) can be added to the field guide, with the Sun's 369.82 kept as the page's number.

## Images (read through the Wikimedia Commons API on 2026-12-06 and viewed on screen today)
| File | Credit as printed | Licence as printed | What I saw |
|---|---|---|---|
| `CMB temperature at 53 GHz (COBE satellite, 4-year DMR dataset).png` (432 × 666) | "The COBE datasets were developed by the NASA Goddard Space Flight Center under the guidance of the COBE Science Working Group" (source `lambda.gsfc.nasa.gov/product/cobe/dmr_image.cfm`) | Public domain | Three oval whole-sky maps in colour, one under another: a smooth two-sided pattern (top), a blotchy map with a thick red band across the middle (middle), and the same with the band greyed out (bottom). Matches NASA's own description. |
| `COBE CMB uncorrected.png` (1152 × 640) | the same | Public domain | A single oval map with a smooth warm-and-cool pattern, red at the upper right and blue at the lower left, and a faint line across the middle. A **two-year** map, which NASA calls preliminary. |
| Not used | the Commons plots of element abundance by a private user | CC BY 4.0 | (Evidence 6.) |

## Not checked
The Planck overview's tables came out of an HTML conversion; I read each row twice but not against the PDF. I read only the Fixsen abstract. I did not read the 2021 quasar paper (its PDF gave no text) or the Planck 2018 III paper behind the LAMBDA ± 0.64. The two COBE pictures' licence comes from Commons; I did not read the NASA page's own statement of reuse terms (the page prints only "Image Credit: NASA / COBE Science Team").
