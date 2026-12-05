# Research findings: Evidence and Imagination Experiment 4 (Gravity 7 pass, Stage 0)
Date: 2026-12-05 | Gathered by three helper agents; the author re-checked the Frisch and Smith figures against the page scans (OCR). Everything else below was read by a helper through a summarising fetch tool, so **quotes are not checked against raw HTML**. Nothing here is approved wording.

## 1. Frisch and Smith (1963): the paper was read, and it differs from the page
Source: *American Journal of Physics* 31, 342-355 (1963), a 14-page scan, from a Wayback Machine copy of an MIT Junior Lab reference file (`web.archive.org/web/2023/https://web.mit.edu/8.13/8.13c/references-fall/muons/frisch-smith-1963.pdf`, HTTP 200; the original MIT link gives HTTP 500; MIT's index page `web.mit.edu/8.13/www/14.shtml` opens). OCR re-checked by the author on 2026-12-05 for the numbers marked ✔.

| Quantity | The page now (from Wikipedia) | The paper says | |
|---|---|---|---|
| Height of the descent | 1,917 m | **1907 m** ("6255 ft"); the detector is at the "6265-ft level", sea level detector "10 ft above sea level" | ✔ 1907 m, 6255 ft |
| Speed at the top | 0.995 c (0.9954 upper) | "between 0.9950 c and 0.9954 c", "averaged 0.9952 c"; allowing for slowing in the air, "an average of about 0.992 c" | ✔ 0.9952c |
| Count on the mountain | 563 an hour | "563 ± 10" an hour (average of six hours; Table I runs 568, 554, 582, 527, 588, 559) | ✔ 563 ± 10 |
| Count at sea level | 412 an hour | **408 ± 9** an hour (average of five hours; Table I: 412, 403, 436, 395, 393). **412 is run 1 only** | ✔ 408 ± 9, 412 run 1 |
| Muons expected without slowing | 27 | "about 27", a **rough one-hour estimate** (412 observed in that hour, with 568 on the mountain) | ✔ |
| Share arriving | 412 ÷ 563 = 73.2 percent | After removing backgrounds, (408 ± 9 − 11 ± 2) ÷ (563 ± 10 − 13 ± 2) = 397 ± 9 ÷ 550 ± 10 = **0.722 ± 0.021** | ✔ the sum on p. 14 |
| Measured factor | 8.8 ± 0.8 | 8.8 ± 0.8, found with the in-flight speed (about 0.992 c) and a rest lifetime the scan reads as 2.21 µs | ✔ 8.8 ± 0.8 |
| Predicted factor | 8.4 ± 2 (10.2 top, 6.8 bottom) | 8.4 ± 2 (OCR reads 8.442); 10.2 and 6.8 are average **energies in units of the muon's rest energy** at the top and bottom, i.e. the factor at each end | ✔ 8.4 |
| Muons slow down in the air | "not modelled" | Yes: the paper allows for it (10.2 down to 6.8) | |
| Verdict | none | "eminently satisfactory agreement", and the authors say the overall error "is probably somewhat greater than the 0.8 quoted" | helper quote, not re-checked |

Consequences for the page (**not changed; owner's decision**): `MOUNT_HEIGHT_M` (1917), `MOUNT_COUNT_SEA_PER_HOUR` (412), the counted share 73.2 percent, the "27" and every sentence that says the figures come from Wikipedia. The page's own model (one steady speed) is unaffected in kind; its 74.7 percent becomes 74.8 at 1907 m (to be computed and tested if the height changes).

## 2. The film
`archive.org/details/TimeDilation` opened (HTTP 200): "Time dilation, an experiment with mu-mesons", directed by John R. Friedman, with Frisch and Smith, 1963, 35:54, from the PSSC collection, "rights held by Education Development Center"; downloads listed; **not played**. Linking is fine; embedding is not (rights held).

## 3. Rossi and Hall (1941)
Full text **not obtained** (APS gives 403). The abstract (a Wayback copy of the APS page, HTTP 200) says: mesotrons of two ranges were compared; "the softer group … was found to disintegrate at a rate about three times faster than the more penetrating group, in agreement with the theoretical predictions based on the relativity change in rate of a moving clock"; a proper lifetime of (2.4 ± 0.3) × 10⁻⁶ s. Sites and altitudes are **not verified** (a search snippet gives Echo Lake at about 3,200 m). **HyperPhysics' page `Relativ/muonex.html` says Rossi and Hall used Mount Washington at 2,000 m; that appears to be wrong for them and must not be cited.**

## 4. Lobo and others 2025 (arXiv 2406.05150, v3, 4 May 2025): read in full text
Uses the 1977 CERN ring data (muon momentum 3.094 GeV, measured lifetime 64.378 ± 0.026 µs, rest lifetime 2.197 µs) to bound a Planck-scale deformation of time dilation; the bounds are "far from the Planck scale". The journal reference (*Physics Letters B* 866, 2025) was not checked.

## 5. Plain official pages (read through a summarising tool)
| Idea | Page | Notes |
|---|---|---|
| What a muon is | `energy.gov/science/doe-explainsmuons` ("DOE Explains…Muons", updated 16 March 2026) | "Muons exist for only 2.2 microseconds before they decay…"; no time dilation, so safe before the run |
| Muon puzzle and time dilation | `energy.gov/science/doe-explainsrelativity` ("DOE Explains…Relativity") | lays out the cosmic-muon puzzle (**gives the answer: after the run only**); its figures (0.4 miles, 16 miles) are the summariser's paraphrase; the date shown (6 November 2026) is to be checked |
| Cosmic rays making showers | `home.cern/science/physics/cosmic-rays-particles-outer-space` | collisions in the upper atmosphere "creating more particles, mainly pions"; muons "can travel through the atmosphere to penetrate below ground" |
| Air showers | `auger.org/index.php/cosmic-rays` (Pierre Auger Observatory) | what an air shower is; nothing on muons |
| Exponential decay, half-life and mean life | `www2.lbl.gov/abc/wallchart/chapters/03/0.html` (Berkeley Lab, 2000) | N = N₀e^(−t/T); t½ = 0.693 T |
| Muon imaging | `cerncourier.com/a/cosmic-rays-for-cultural-heritage/` (CERN Courier, 24 April 2023) | magazine, not a plain explainer |
| History of the CERN g-2 rings | `cerncourier.com/a/muon-g-2-the-promise-of-a-generation/` (15 April 2021) | ring operating from 1974; nothing on the lifetime figure |
| Fermilab Muon g-2 final result | `news.fnal.gov/?p=333767` (3 June 2025) | 127 parts per billion; **no 64 µs or time-dilation wording on the page as fetched** |
| Not readable | Fermilab "Muons", Symmetry magazine pages, `muon-g-2.fnal.gov`, IAEA muon imaging (HTTP 402), NRC glossary | 403 or 402 |

## 6. Image candidates (licences as stated on Wikimedia Commons, read from the Commons API; the CERN and Fermilab pages themselves could not be read)
| Subject | File | Credit | Licence |
|---|---|---|---|
| CERN muon g-2 storage ring (**1974**, the third CERN ring, not the 1977 run) | `File:Storage_ring.jpg` | CERN (CDS 41876) | CC BY 4.0 |
| Fermilab g-2 ring magnet, 2017 | `File:Fermilab_g-2_(E989)_ring.jpg` | Reidar Hahn / Fermilab | CC BY-SA 4.0 |
| The 600-ton magnet on its journey, 2013 | `File:Photo_of_the_Week-_An_Incredible_Journey_--_Transporting_a_600-ton_Magnet_(9324124048).jpg` | ENERGY.GOV | public domain (as Commons states) |
| Mount Washington Observatory tower | `File:2016-09-03_14_08_03_Observation_tower_at_the_Mount_Washington_Observatory_…jpg` | Famartin | CC BY-SA 4.0 |
| Cloud chamber, Pic du Midi (uploader says muons "probably") | `File:Cosmic_radiations_in_a_diffusion_cloud_chamber.png` | Cloudylabs | CC BY-SA 3.0 |
| Great Pyramid muography (Procureur and others, *Nature Communications* 2023, a technical figure) | `File:North_Face_Corridor,_Great_Pyramid,_muography.webp` | S. Procureur et al. | CC BY 4.0 |

No NASA or ESA image was found. Not checked: whether Frisch and Smith counted at the summit or at the observatory building; the CERN and Fermilab own copyright pages.

## 7. Not found
A readable Rossi and Hall text; any plain official page for storage rings; any official wording for the 64 µs lifetime in the Fermilab ring (a search snippet only; not read); a Fermilab image under a licence read at Fermilab.

## Correction (2026-12-05, same day)
The helper's OCR read the mountain background as "14 ± 3". The author viewed page 14 of the scan as an image: it prints **(563 ± 10) − (13 ± 2)**, so the net mountain count is 550 ± 10 (563 − 13 = 550) and the sea-level background is 11 ± 2. The same page prints the mean life 2.211 µs, c as 2.998 × 10⁸ m/s, "statistical standard deviation only", and "This is eminently satisfactory agreement, easily compatible with the errors in both the theoretical and experimental numbers." Every earlier "14 ± 3" in this folder was wrong and has been corrected.

## Stage 2 verification (2026-12-05, read in Chrome by the author; these replace "read through a summarising tool" above)
Each page below was opened in Chrome and its full text read.

| Page | What was confirmed |
|---|---|
| Fermilab, "Muons" (`fnal.gov/pub/science/particle-physics/experiments/muons.html`) | **Opens in a browser** (the 403 was a bot block). Last modified 04/23/2026. Muons are "heavy, ephemeral cousins of the electron, living for two millionths of a second before decaying"; Muon g-2 is "now-completed" and won the 2026 Breakthrough Prize. No time dilation. Safe before the run |
| DOE, "DOE Explains...Muons" | Updated 16 March 2026. "weigh more than 207 times as much"; "Muons exist for only 2.2 microseconds before they decay into an electron and two kinds of neutrinos. However, because they move at nearly the speed of light, muons travel far before decaying." **That last sentence hints at Prediction 1, so the page is held until after the run** |
| DOE, "DOE Explains...Relativity" | Updated 6 November 2026 (date confirmed). Works the muon puzzle with a factor of "about 40" (0.4 miles against 16 miles). Gives the answer: after the run only |
| CERN, "Cosmic rays: particles from outer space" | Cosmic rays hit the upper air and make "mainly pions"; "The charged pions can swiftly decay, emitting particles called muons"; "about one per second passes through a volume the size of a person's head". Says muons "penetrate below ground", which hints they arrive: after the run only. **This closes the old §29 rule 3(c) gap on how cosmic rays make muons (the introduction's "some of these are unstable… a muon is one of the things they turn into" is now backed by it)** |
| Pierre Auger Observatory, "The Mystery of High-Energy Cosmic Rays" | The address redirects to `auger.org/index.php/outreach/cosmic-rays/cosmic-ray-mystery`; content CC BY-SA 4.0. Cosmic rays are mostly single protons; air shower defined. Nothing on muons: safe before the run |
| Berkeley Lab, "Radioactivity" | Dated 9 August 2000. N = N0 e^−(t/T); t½ = 0.693 T; the lifetime of one nucleus cannot be predicted but the mean can. Safe before the run |
| Internet Archive, "Time dilation, an experiment with mu-mesons" | Film, 1963, director John R. Friedman, features Frisch and Smith, 35:54, rights held by Education Development Center; its own description says the muons, "moving at .99c, keep time at about 1/9th the rest rate": after the run only. **Not played** |
| Wayback copy of the APS abstract of Rossi and Hall (1941) | The abstract text matched the helper's quote exactly; the rest is behind a subscription |
| arXiv abstract page, Lobo, Pfeifer and Morais | v3 of 4 May 2025; "Phys. Lett. B 866 (2025) 139511"; the abstract says it establishes "for the first time, a constraint" of this kind |
| Fermilab news, Muon g-2 final result (3 June 2025) | 127 parts per billion, design goal 140; the Brookhaven ring moved to Fermilab in 2013; Fermilab started up 31 May 2017. **Nothing on time dilation or a 64 µs lifetime.** Fermilab's own pages for that wording were not found |

Not read at all this pass: the CERN Courier pages (field guide, Stage 3), the Procureur muography paper, and any page on the ring's 64 µs lifetime.
