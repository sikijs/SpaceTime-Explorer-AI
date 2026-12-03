# Draft wording: Evidence and Imagination Experiment 1 (Can a Wormhole Exist?), audit
Date: 2026-12-03 | Status: **Done 2026-12-03: Stages 1, 2 and 3 approved ("all defaults"), built and committed as drafted below; differences: the field guide's "Where to next" is an unnumbered section, section 8 holds the art picture, and tutor point 7 gained the pointer sentence (Decision S3-D).** Was: DRAFT for the owner's line-by-line approval (CLAUDE.md §28.1). Nothing is built. Answers so far: "all defaults" to the gap report's six questions (split into stages; formulas held back until after the run; report any Morris–Thorne difference before building; fetched free-licence images only; existing tutor wording untouched; no spec/commit until the finished page is reviewed), and "both" for the two artist images.

This is **Stage 1** of the split: the small fixes (G1, G2) and the images (G5). Stage 2 (Words and formulas box, links) and Stage 3 (field guide, new tutor points) follow after approval. The Morris–Thorne and Fuller–Wheeler papers (G7) have **not** been read yet; that happens in Stage 2/3.

## 1. Images (G5), checked 2026-12-03

Both files were downloaded and viewed. Licences were read on the pages named below.

### Image 1: ESO "Wormhole" (recommended)
- **Source:** https://supernova.eso.org/exhibition/images/1209b-wormhole_cc (large JPEG, 2000 × 2000 px, 1.0 MB). **ESO's caption (read):** "If space were two-dimensional, folding it would enable three-dimensional shortcuts connecting widely separated places. Could our Universe contain similar wormholes?" (the first sentence is verbatim from the page; the second is reconstructed).
- **Licence:** ESO's usage page (read 2026-12-03) says ESO images are CC BY 4.0 "unless noted otherwise"; the image page notes nothing different and names no other licence. The credit must be full, unaltered, clear, visible and not separated from the image, with active links.
- **Credit line to print:** "Image: ESO/L. Calçada (CC BY 4.0), via ESO" with a link to the ESO page and to https://creativecommons.org/licenses/by/4.0/. We do not alter the image.
- **What it shows (my reading of the picture):** a blue wireframe sheet folded over on itself, a narrow neck joining the upper and lower layers, a long red curved arrow that follows the sheet round the fold, and a short red arrow that goes straight up through the neck. ESO's text does not explain the arrows; the meaning below is my reading and is worded as "the picture's arrows".
- **Where:** in the introduction, directly after "An everyday picture" (the mountain road and tunnel), because it shows the same idea.

**Draft caption (Image 1):**
> **A folded sheet and a shortcut.** An artist's picture made by the European Southern Observatory (ESO). Imagine that space were only a flat sheet. Fold the sheet over, and a narrow neck joining the two layers would give a short way from one layer to the other.
> - **The blue grid** is the sheet. It stands for space itself, drawn flat so we can see it. Real space has three dimensions, not two, so this is a picture of an idea.
> - **The long red arrow** follows the sheet round the fold: the way round.
> - **The short red arrow** goes straight through the narrow neck: the way through.
> - **The neck** is what this page calls a throat.
> *Where the real picture comes from:* **imagined.** It is an artist's illustration, not a photograph or a measurement. No wormhole has ever been seen.
> *Credit:* ESO/L. Calçada (CC BY 4.0), via ESO.

### Image 2: NASA / Les Bossinas "wormhole travel" (needs your decision, see Decision A)
- **Source:** Wikimedia Commons file "Wormhole travel as envisioned by Les Bossinas for NASA.jpg" (1200 × 900 px, 170 KB), whose source field is a NASA Glenn Research Center image file. Commons says: digital art by Les Bossinas (Cortez III Service Corp.), 1998; public domain in the United States as a work created by NASA ("NASA material is not protected by copyright unless noted"); Commons' own caption is "warp drive".
- **Not read:** the original NASA page, so I cannot say whether NASA added a note, and I have not seen NASA's own caption. The picture carries the stamp "CD-98-76634".
- **Licence/credit:** NASA's media guidelines (read) allow educational use and ask that NASA be acknowledged as the source. Credit to print: "Digital art by Les Bossinas (Cortez III Service Corp.), 1998, for NASA. Public domain, via Wikimedia Commons."
- **What it shows:** a ship inside a ring flying into a glowing tunnel, with streaks of colour and a galaxy at the far end.
- **Conflict with the approved specification (§3, §20):** Decision 9 (approved) says "every picture says it is a toy shape from the mathematics; no drawing of a traveller or a 'portal'". This image is a traveller in a portal. It also looks more like a "warp drive" than a wormhole throat (Commons' own caption).

**Decision A (owner's):**
1. **(Default of mine) Use it only after the tutor's explanation, in the field guide, under a heading such as "How wormholes are pictured in films and art, and why this picture is not our model"**, with the caption below. That keeps the introduction and the three pictures free of a traveller, which is what Decision 9 protects, and gives the image a real job: telling art from evidence.
2. Use it in the introduction instead (changes Decision 9; needs your approval).
3. Drop it.

**Draft caption (Image 2, if option 1):**
> **A wormhole as an artist imagined it.** Digital art made for NASA in 1998. It shows a ship in a ring flying towards a glowing tunnel. It is *not* a picture of anything that has been seen, and it is *not* what this page's model draws.
> - **Imagined:** the ship, the ring, the tunnel and the galaxy at its end. Nobody knows how a ship could be built to cross a wormhole, or whether any wormhole exists.
> - **Not in our model:** this page's model has no traveller. It only asks whether a ray of light could cross, and what it would take to hold a throat open.
> - **Why it is here:** pictures like this are the reason many people think of a wormhole as a doorway. Compare it with the ESO picture above, which shows the idea more simply.
> *Where the real picture comes from:* **imagined** (an artist's illustration). Nothing in it was measured or calculated.
> *Credit:* Les Bossinas (Cortez III Service Corp.), 1998, for NASA; public domain; via Wikimedia Commons.

## 2. Small interface fixes (G1, G2)

**G1, Start over.** Show the button from the first screen. Greyed out until a guess is chosen or a run exists, and while a run is playing. No wording change; the label stays "Start over". Clearing resets the guesses, the run, the results, the tutor's progress and the trial settings (as it does now).

**G2, locked-prediction note.** After Run, under the guess buttons, one line:
> **Your prediction is locked while you try other settings. To change it, press Start over.**

(Wording is the owner's standing wording from CLAUDE.md §14, unchanged.)

## 3. Tests and files (for Stage 1 build, after approval)
- Files: `WormholeExperiment.tsx` (G1, G2, Image 1 placement), `WormholePictures.tsx` or a small new `WormholeImages.tsx` for the caption block, `public/images/` (the two JPEGs), and render tests added to the existing component tests.
- Physics: **no change**; no new numbers in Stage 1.
- After build: restart the dev server and hard-reload, because images were added under `public/images/` (direct image URL given as a one-click test).
- Not changed: the approved physics, the predictions, the three tables, the existing tutor wording.

## Open before building
- Decision A (Image 2's placement).
- Image sizes: I would store the ESO image at 1200 px wide (about 300 KB) rather than the 2000 px original, unmodified except for size. Resizing is an adaptation; ESO allows it, and the caption would say "resized". Default: yes.
- Not checked: the NASA original page; ESO's own statement of whether the image is an artist's illustration (the page does not say it; the credit and the "folding" caption make it clear, but I should not call it "ESO's illustration" as if ESO said so beyond its credit line); the CC BY 4.0 text itself (I rely on ESO's page, which names it).

---

# STAGE 2 DRAFT (2026-12-03): "Words and formulas" box and links (G3, G4, G7)
**Status: DRAFT for the owner's line-by-line approval (§28.1). Nothing is built.** Stage 1 (ESO picture, Start over, locked note, art picture in Part 4) was reviewed by the owner on 2026-12-03 ("looks good").

## 0. What the reading found (2026-12-03)
| Source | Result | What it supports |
|---|---|---|
| Fuller and Wheeler, *Phys. Rev.* 128, 919 (1962), APS abstract page | **Read (abstract only; full text paywalled, PDF 401).** Abstract: "The (Schwarzschild) throat of the wormhole pinches off in a finite time" and traps the signal in a region of infinite curvature; "in this example causality is preserved"; no signal can ever be sent from one of two regions to the other | Closes spec Open (b) **for the closing claim**: the abstract says the throat pinches off in a finite time. It does not give the Kruskal relation or the numbers (T = 1); those stay "from the standard Kruskal relation, worked here" |
| Einstein and Rosen, *Phys. Rev.* 48, 73 (1935), APS abstract page | **Read (abstract; page tagged "Free to Read").** Authors at the Institute for Advanced Study; a modified theory with regular solutions; physical space as "two identical sheets" with a particle as a "bridge" joining them. The PDF is a scan with no text | Confirms the introduction's "to model a particle, not a tunnel". The full text is **not** read |
| Morris and Thorne, *Am. J. Phys.* 56, 395 (1988) | **Not read.** The AIP page redirected to the wrong article, then a fetch was **blocked by the permission classifier ("Unauthorized Access")**; a second attempt, to a text copy on archive.org, was also blocked. I have **not** tried any other host, tool or agent for this outcome | Open (a) stays open: the throat shape, the tension and "about one Jupiter" are **not checked at the paper**. See Decision S2-B |
| Landis (NASA Glenn), "Negative Mass in Contemporary Physics and its Application to Propulsion" (NTRS 20200000366, presentation of November 2019) | **Read (catalogue abstract only).** Negative mass or "exotic matter" is consistent with general relativity; a violation of the null energy condition is required for faster-than-light travel (citing Morris and Thorne); "still not clear whether bulk negative mass can be manufactured"; it may be limited to the cosmological scale (dark energy) or the quantum limit (Casimir vacuum). It gives no amount | The only **official NASA** source found on negative energy. A technical abstract, **not** plain language, so it does not meet §29 rule 3(b)'s "plain-language" test (rule 3(c) stays for negative energy), but it is a genuine NASA source and can sit in a "more technical" list |
| NASA Breakthrough Propulsion Physics papers (NTRS 19990023204, 19980017317, 19980201240; Millis, 1997 to 1999) | **Read (catalogue abstracts only).** The programme listed "warp drives and wormholes" and "vacuum fluctuation energy" as topics; the goals were "presumably far from fruition"; no amount of negative energy given | Background only; not needed on the page |
| NASA Science "Black Holes" (already linked) | Re-read: says black holes "don't provide shortcuts between different points in space, or portals to other dimensions or universes" | Already supports the introduction's last sentence of "What is known today" |
| LIGO Lab "What are gravitational waves?" | Read: general background; says nothing about echoes | A plain official page for **gravitational waves** (a background idea the introduction uses for "echo") |
| **Casimir effect, official plain page** | **None found.** A search returned a Scientific American article and papers (not official). Guessed NIST and CERN URLs gave 404; Symmetry and Fermilab gave 403 | §29 rule 3(c) stays; the page already says so |
| **Echoes, official plain page** | **None found** | 3(c): add a line; the introduction defines echo in its own words |

## 1. "Words and formulas" box (G3)
**Where:** above Part 1, after the introduction and its links, closed by default, with no Part heading. The introduction gets one line: "**Some new words** (also listed, with formulas, in the *Words and formulas* box below): spacetime, wormhole, mouth, throat, flare-out, Einstein–Rosen bridge, negative energy, exotic matter, null energy condition, tension, pascal, Casimir effect, echo, Bayes factor."

**Box heading:** "Words and formulas (tap to open)"

**Part A, words (visible from the start; every term in plain words, defined before use, §15):**
- **Spacetime:** space and time taken together as one stage. Mass bends it, and the bending is what we feel as gravity.
- **Wormhole:** a possible tunnel through spacetime that joins two places, or two universes. No one has seen one.
- **Mouth, throat:** the two openings of a wormhole, and its narrowest part between them.
- **Flare-out:** the outward bend of the throat's walls on both sides of the narrowest point, like the neck of a vase. A throat that stays open must flare out.
- **Einstein–Rosen bridge:** the first tunnel-like shape, found in 1935 in a model of a particle. It belongs to the full mathematical solution for a black hole.
- **Negative energy, exotic matter:** ordinary matter and light have energy above zero. Negative energy would be below the energy of empty space. Matter that had it would be called exotic. None is known in more than a trace.
- **Null energy condition:** a rule that ordinary matter obeys, that light rays passing it are bent together and never apart. A throat that stays open would have to break it. The page uses the name only.
- **Tension:** a stretching pull, like the pull along a taut rope. Here it is measured as force per square metre.
- **Pascal (Pa):** one newton of force on one square metre. The air around you presses with about 100,000 Pa. **dyn/cm²:** an older unit; 1 dyn/cm² = 0.1 Pa.
- **Joule (J):** a unit of energy. Lifting an apple (about 100 grams) one metre takes about 1 joule.
- **Casimir effect:** two uncharged metal plates held very close together in a vacuum are pushed together by a tiny force. The energy in the gap is slightly below that of empty space: a very small amount of negative energy. It has been measured.
- **Echo (gravitational-wave echo):** a faint repeat of a signal, a little later, in gravitational-wave data. Some ideas say a wormhole, unlike a black hole, would leave one. (Gravitational waves: ripples in spacetime from violent events such as two black holes merging; see the LIGO page in the links.)
- **Bayes factor:** a number that says how much better one explanation fits the data than another. A value near 1 means the data cannot tell them apart. (Table 3 uses it.)
- **Log scale (rulers of masses):** each step along the ruler multiplies the number by the same amount, here a million, so a car and the Sun fit on one ruler.
- **Qubit:** the basic memory unit of a quantum computer (used when the tutor describes the 2022 experiment).
- **Jupiter mass:** the mass of Jupiter, about 1.9 × 10²⁷ kg, used here as a yardstick.

**Part B, formulas (shown only after Run has finished, with the line: "These formulas would give away your predictions, so they appear after the run." before it):**
1. **Mass to hold a throat open:** M = π × b₀ × c² ÷ (2G). Worked for a 1 m radius: π × 1 × (3.00 × 10⁸)² ÷ (2 × 6.67 × 10⁻¹¹) = 2.1 × 10²⁷ kg, which is 1.11 Jupiters. *(Derived on this page; a second formula from a summary, b₀c² ÷ G, gives 0.71 Jupiters; the two differ by π ÷ 2 = 1.57. Neither was checked at Morris and Thorne's paper; see Open.)*
2. **Tension at the throat:** τ = c⁴ ÷ (8π G b₀²). For 1 m: 4.8 × 10⁴² Pa. For 3 km: 5.4 × 10³⁵ Pa (5.4 × 10³⁶ dyn/cm²), the same size as the pressure at the centre of a massive neutron star.
3. **Casimir energy per square metre:** E = π² ħ c ÷ (720 d³) (for ideal plates a distance d apart, taken as negative). For d = 1 µm: 4.3 × 10⁻¹⁰ J per m².
4. **The shortfall:** energy the throat needs (M × c², here 1.9 × 10⁴⁴ J) ÷ the plates' energy (4.3 × 10⁻¹⁰ J) = about 4 × 10⁵³ times too small.
5. **How the simplest throat closes:** on each Kruskal slice T the throat radius solves (r ÷ r_s − 1) e^(r ÷ r_s) = −T², where r_s = 2GM ÷ c². It falls from r_s at T = 0 to 0 at T = 1. *(The closing in finite time is the one claim the Fuller–Wheeler abstract states; the relation and the numbers are the standard Kruskal relation, worked here.)*
(All numbers from `src/physics/wormholes.ts`, already tested; the box shows them from `resultsCheckUp()` and `exampleSteps()`, never typed in.)

## 2. Links (G4)
**Before Part 1 (the "Want to know more?" list), keep the three NASA links and add:**
- **LIGO Lab, "What are gravitational waves?"** (ligo.caltech.edu/page/what-are-gw), read: *"A plain account of what gravitational waves are, for the idea of an 'echo'."*
- **NASA Glenn: Landis, "Negative Mass in Contemporary Physics and its Application to Propulsion"** (ntrs.nasa.gov/citations/20200000366), read as an abstract only: *"A NASA scientist's technical review of negative mass ('exotic matter') and whether it could be made. More technical than the other links."* This does not give an answer to either prediction (no amount, no mention of closing).
- Replace the closing note with: *"No plain NASA or ESA page was found for negative energy, exotic matter, the Casimir effect or gravitational-wave echoes (as of 3 December 2026), so this page explains them in its own words. The NASA Glenn link above is a technical abstract."*

**After the run (the "papers behind these numbers" list in Part 3), add:**
- **Fuller and Wheeler (1962)**, APS abstract page: *"The 1962 paper whose abstract says the Schwarzschild throat 'pinches off in a finite time'. Only the abstract is free; the full paper needs a subscription."*
- **Einstein and Rosen (1935)**, APS abstract page: *"The paper that first described a 'bridge' joining two sheets of space, as a model of a particle. The abstract page is free; the scanned paper is free to download but is an image, not text."*
- **Morris and Thorne (1988): named only, no link** (not read; see Open). The existing wording "without links" stays but now says why: "the full text could not be read for this page".

## 3. New wording on the page for the open items (G7/G8)
Tutor point 7 currently ends: "The mass formula and the throat's shape were not checked against Morris and Thorne's paper, and no paper was read in full." Proposed (replacing only that last sentence): "I read the abstracts of the Fuller–Wheeler and Einstein–Rosen papers; I could not read the text of Morris and Thorne's paper, so the throat's shape, the tension formula and the 'about one Jupiter per metre' figure come from this page's own calculation and from secondary summaries, not from that paper. No paper was read in full." *(Existing approved wording changes by one sentence; needs your yes.)*

## 4. Tests and files (for the Stage 2 build, after approval)
- `WormholeExperiment.tsx` (box above Part 1, links, introduction line), `WormholeResults.tsx` (links after the run), `WormholeTutor.tsx` (point 7's last sentence), a new `WormholeWordsBox.tsx`.
- Physics: **no new numbers**; the box uses `resultsCheckUp()` and `exampleSteps()`.
- Render tests: box closed and present; no formula text (`π × b₀`, `2.1 × 10²⁷`) before the run; formulas present after; every link has `target="_blank"` and `rel`; the Morris–Thorne entry has no `href`.
- Browser check before reporting; no restart needed (no new files in `public/`).

## 5. Decisions for the owner (defaults in brackets)
- **S2-A.** Approve the Words box wording above, with the formulas held until after the run? [yes]
- **S2-B. Morris and Thorne.** A text copy found by search lives on archive.org, and the fetch was **blocked by the permission classifier**. I have **not** worked around it and will not unless you decide. Options: (1) leave it unread and say so on the page (my default; the draft above); (2) you obtain the PDF through a library or your own access, put it in the project folder (or tell me a URL you have rights to), and I read that and check the throat shape, the tension and the Jupiter figure; (3) allow me to fetch the archive.org copy, which you would be authorising explicitly (it is a copy of a paywalled journal article, so you may prefer not to). [1]
- **S2-C.** Add the NASA Glenn (Landis) technical abstract to the before-run list, labelled "more technical"? [yes]
- **S2-D.** Change tutor point 7's last sentence as in section 3? [yes]
- **S2-E.** Add the two APS abstract pages after the run, with the "only the abstract is free" wording? [yes]

## 6. Not checked
No full text of any of the five papers; Landis and the NASA propulsion papers read as catalogue abstracts only; NTRS 20040070788 and 20060000022 not read; NIST, CERN, Symmetry and Fermilab pages on the Casimir effect not read (404 or 403 on guessed URLs, so a better-aimed search of those sites is possible later); the plain-language definitions above are my own, not taken from a page (the unit comparisons "air about 100,000 Pa" and "an apple about 1 joule" are standard everyday figures I have not sourced); no browser view; no tests run for Stage 2.

---

# STAGE 3 DRAFT (2026-12-03): the field guide after the tutor, and new tutor material (G5, G6, G7, G8, G9)
**Status: DRAFT for the owner's line-by-line approval (§28.1). Nothing is built.** Stage 2 (Words and formulas box, links) was built and its page reviewed on 2026-12-03 ("start stage 3").

## 0. What the reading found for this stage (all 2026-12-03; abstracts or pages read by helper agents, not the full papers unless stated)
| Source | What was read | What it gives the guide |
|---|---|---|
| Caltech INQNET, "Wormhole2022" (inqnet.caltech.edu/wormhole2022/), run by the paper's own team; has a "Plain English Summary", glossary and Q&A | Page read (HTTP 200) | Google's **Sycamore** processor; **7 qubits** carry the learned system, **plus 2** (a reference and a probe) = **9**; a 210-term model reduced by machine learning to a "baby" version; result: more entanglement with a negative-energy "shockwave" than a positive one, "consistent with" information crossing by the wormhole mechanism. **The team's own answer to "Did we claim to have produced or observed a wormhole deformation of 3+1-dimensional spacetime?" is "No."** "No rupture of spacetime was created in the hardware of physical space." Wormholes "have not been seen or observed experimentally". Caveats: the exact gravitational dual is not known; the signal is very noise-sensitive (50% more noise would hide it entirely). No image licence stated |
| Google Research blog, 30 Nov 2022 (retitled 17 Feb 2023 "…Making a Dual of a Traversable Wormhole…"), Zlokapa and Neven | Page read | A system "dual to" a traversable wormhole; "a slight asymmetry" between the two energies; a note that the page was retitled "to more accurately reflect the technical contribution". Its wording is more wormhole-literal than Caltech's ("let a particle fall into one side of a wormhole and observed it emerging on the other"); both say it is a model world ("a fictional world", AdS). No licences on its images |
| Weinstein, arXiv:2308.00697 (1 Aug 2023), abstract | Read (abstract only) | One author's commentary (history and philosophy of physics) on a debate: Kobrin, Schuster and Yao questioned the learned model's reliability, the team responded, and Weinstein "remain[s] skeptical" of the responses. **A single critical voice, not a consensus.** I have not read Kobrin et al. |
| Nature paper itself (DOI 10.1038/s41586-022-05424-3) | **Not fetched** (login redirect) | Title and DOI only, from the two pages above |
| Ford and Roman, *Phys. Rev. D* 53, 5496 (1996), arXiv:gr-qc/9510071, abstract | Read | Quantum inequalities limit how much negative energy, and for how long, a free quantum field can have. Applied to static throats: **"either the wormhole must be only a little larger than Planck size or that there is a large discrepancy in the length scales"**, and the negative energy would sit in a thin band far smaller than the throat; "macroscopic traversable wormholes very improbable". **Not a proof**; static throats; a free massless scalar field; carried into curved space by an argument |
| Maeda, *Class. Quantum Grav.* 39, 075027 (2022), arXiv:2107.07052 (v4), abstract | Read | A mathematical wormhole that breaks the energy conditions only near its throat; at about 10 Planck lengths the total negative energy is about −26.5 m_P c², "about −5.77 × 10⁻⁴ g". **A model of a throat a few Planck lengths across, not a macroscopic wormhole** |
| Lobo, *Int. J. Mod. Phys. D* 25, 1630017 (2016), arXiv:1604.02082, abstract | Read | "the flaring-out condition of the throat, which through the Einstein field equation entails the violation of the null energy condition" (in general relativity); in modified gravity, ordinary matter can be enough, with extra curvature terms acting as a "gravitational fluid" |
| Cardoso and Pani, *Nature Astronomy* 1, 586 (2017), arXiv:1707.03021, abstract | Read | Black holes can be ruled out by one observation but never positively proved ("observational evidence for black holes is impossible to come by"); better detectors will probe near the horizon. Does not say echoes have been seen or mention wormholes. Superseded by a *Living Reviews* article (arXiv:1904.05363, not read) |
| Wu and others, arXiv:2512.24730 (v2, 10 Jun 2026; *Phys. Rev. D* 113, 124023; **CC BY 4.0**) | Abstract re-read | "No statistically significant evidence for postmerger echoes" in GW150914, GW231226, GW250114; limits on long-lived ringing; "complementing existing searches" (it does not rule out echoes in general) |
| Lai and others, arXiv:2602.01615 (v2, 1 Oct 2026) | Abstract re-read | ln B(Echo/BBH) = **1.87**; "sensitive to" the waveform and prior choices, "not unusual" in the null tests; does "not provide robust evidence"; supports the black-hole reading. *(Confirms Table 3; no change.)* |
| Lamoreaux, *Phys. Rev. Lett.* 78, 5 (1997), APS abstract page | Read (abstract; full text paywalled) | "Electromechanical system based on a torsion pendulum"; 0.6 to 6 µm; "Agreement with theory at the level of 5% is obtained." **Later commented on** (Lambrecht and Reynaud 2000), so the page says "reported" |
| Physics World, "Thermal Casimir force seen for the first time" (Hamish Johnston, 8 Feb 2011) | Read | A plain news item (not an official lab page; trade magazine of the Institute of Physics): attraction between two uncharged plates in a vacuum; firm confirmation in 1997 by Lamoreaux; a 2011 plate-and-sphere torsion-pendulum measurement of a different, thermal part of the force. Does **not** mention negative energy |
| MIT (Kardar group) "Casimir Forces" talk page | Read | Terse slides, no author or date; **not** suitable as a plain link |
| NASA Glenn, Landis (NTRS 20200000366) | Read in Stage 2 | Already linked |
| **Images** | None found with a stated licence | Google's and Caltech's images have no licence. **The only new image candidate is a figure from Wu and others (CC BY 4.0), which I have not viewed.** Decision S3-C |

## 1. The field guide: layout (copying Gravity 7's pattern, shorter)
- **Where:** in Part 4, after tutor point 7 and replacing the one-image "How wormholes are pictured…" block added in Stage 1 (the Bossinas picture moves into section 7 below with the same caption).
- **Heading:** "The wormhole field guide" with the lead: *"The tutor has finished. This guide goes further. Each section stands alone, so read any of them in any order. Each says where its facts come from, and what is only this page's own explanation."*
- **Each section** has: a short title, plain text, a "Go deeper" list of the links that were read, and a tag on any picture or number: **Calculated here** / **Measured** / **Imagined**.
- **Eight sections** (below), **one interactive** (section 2), then **"Where to next"** and a **source note**.

## 2. The eight sections (draft wording)

### 1. "A tunnel, a particle, a pinch: where the idea came from"
> In 1935 Albert Einstein and Nathan Rosen were trying to describe a particle, not a tunnel. They changed the equations a little and found that physical space could be drawn as **two identical sheets joined by a "bridge"**, and they wrote that a particle would appear as that bridge. In 1962 Robert Fuller and John Wheeler asked whether a signal could cross such a bridge. Their paper's summary says the throat of the (Schwarzschild) wormhole **"pinches off in a finite time"** and traps the signal, so that **cause and effect are preserved**: no signal can be sent from one side to the other. In 1988 Michael Morris and Kip Thorne asked a different question: what would it take to make a wormhole that a traveller could cross? They wrote their answer up as a paper "for teaching general relativity".
> *The first two papers' summaries (abstracts) were read for this page; neither full paper was. Morris and Thorne's paper was not read at all.*
**Go deeper:** Einstein and Rosen (APS abstract; free to read); Fuller and Wheeler (APS abstract; the full paper needs a subscription); NASA Cosmicopia (already above).

### 2. "Watch the simplest throat close" (the interactive)
> Move the slider to choose a moment, T, from 0 (the widest) to 0.99. The picture shows how much of its opening size the throat has left. At T = 1 it is shut. A ray of light from one side would need more time than the throat stays open.
> **Interactive element:** a slider for T from 0 to 0.99; a bar and a number, "the throat is __ of its opening size" (from `throatRadiusFraction(T)`); at 0.99 the note "almost shut; at T = 1 it is gone". Tagged **Calculated here** from the standard Kruskal relation (the same numbers as Picture 2; the Fuller–Wheeler summary supports "pinches off in a finite time", not the numbers).
**Go deeper:** the Fuller–Wheeler abstract again.

### 3. "Why holding a tunnel open needs negative energy, and what physicists mean by it"
> A throat that stays open has to **flare out**, like the neck of a vase. In general relativity that flare **cannot happen with ordinary matter**: a review by Francisco Lobo puts it in one sentence, that the flaring-out of the throat "entails the violation of the null energy condition". The null energy condition is a rule ordinary matter obeys: light rays passing it are bent together and never apart. So a wormhole needs something that spreads the rays instead, which is what "exotic matter" and "negative energy" mean here. A NASA Glenn scientist, Geoffrey Landis, writes in a 2019 talk that negative mass fits general relativity and is needed for any faster-than-light travel proposal, but that it is "still not clear whether bulk negative mass can be manufactured".
> *One thing to know:* Lobo says that in some other theories of gravity (changes to Einstein's equations) ordinary matter may be enough. Those theories are not tested here. This page uses Einstein's general relativity.
**Go deeper:** Lobo (arXiv abstract); Landis (NASA NTRS abstract); Visser and Hochberg (arXiv abstract, linked above after the run).

### 4. "The one negative energy we have measured: the Casimir effect"
> In 1997 S. K. Lamoreaux used a **torsion pendulum** (a thin wire that twists when pushed, like a very sensitive door-closer) to measure the force between two metal surfaces 0.6 to 6 micrometres apart, in a vacuum. His abstract reports agreement with theory "at the level of 5%". That force is the Casimir effect, and it is the only direct measurement of an energy slightly below that of empty space. (Later work questioned some details, so we say *reported*.) For plates a micrometre apart the energy is 4.3 × 10⁻¹⁰ joules per square metre, and Table 1 shows how far that is from what a throat needs.
> *Where the number comes from:* the page's own calculation with the standard Casimir formula (shown in the Words and formulas box); the formula itself was not read in a paper.
**Go deeper:** Lamoreaux 1997 (APS abstract; only the abstract is free); Physics World's plain news piece on a 2011 Casimir measurement (a trade magazine, **not an official lab page**, and it does not mention negative energy).

### 5. "Do the quantum rules allow it? Two papers that disagree in tone"
> In 1996 L. H. Ford and Thomas A. Roman showed that quantum theory limits how much negative energy a simple quantum field can hold, and for how long. Applying that to a throat that stays still, they concluded that **either the throat is only a little bigger than the smallest length in physics (the Planck length, about 10⁻³⁵ metres), or the negative energy is squeezed into a layer far thinner than the throat**. Their summary says macroscopic wormholes are "very improbable". They do not say impossible, and they say they **argue** that the limit carries over to curved space. In 2021 Hideki Maeda published a mathematical wormhole whose negative energy sits only near its throat. At about ten Planck lengths across, its total negative energy is **about −5.8 × 10⁻⁴ grams**. So a throat that small costs almost nothing, but a throat that small is far smaller than an atom's nucleus.
> *The idea in one picture:* a trampoline can sag under a bowling ball (positive energy) but to hold a dent that points the other way you would need to push from below, and quantum rules say you can only push a little, for a little while.  *(The trampoline comparison is this page's own, not from either paper.)*
**Go deeper:** Ford and Roman (arXiv abstract); Maeda (arXiv abstract).

### 6. "What has been searched for: echoes"
> If the thing at the centre of a gravitational-wave event had a surface, or a throat, instead of a horizon, some ideas say the waves would **bounce and come back as faint echoes**. In 2017 Vitor Cardoso and Paolo Pani wrote that a black hole can never be positively proved, only that alternatives can be ruled out by a single observation; better detectors, they said, would probe closer to the horizon. Two searches from 2025 and 2026 are in Table 3. One found "no statistically significant evidence" for echoes in three events and sets limits; it says it does not rule out all echoes. The other looked at one very heavy event and found a Bayes factor whose natural logarithm is 1.87, but says the result depends on the choices of waveform and prior and "does not provide robust evidence". Both support the ordinary black-hole reading.
**Go deeper:** Cardoso and Pani (arXiv abstract); Wu and others (arXiv, CC BY 4.0); Lai and others (arXiv); LIGO Lab's plain page on gravitational waves (above).

### 7. "A wormhole on a quantum computer: what it was, and what it was not"
> In November 2022 a team from Google, Caltech, Harvard, MIT and Fermilab reported an experiment on Google's **Sycamore** processor. A small quantum system, **seven qubits plus two more** (nine in all), was set up so that its behaviour matches what a certain mathematical model of a wormhole predicts: more information got through when a negative-energy pulse was applied than when a positive one was. The team's own page answers the plain question directly: *did they produce or observe a wormhole in ordinary space?* **"No."** They say the experiment "does not substitute for direct probes of quantum gravity", and that the same results can be described as a form of quantum teleportation. Google's blog calls it a system **"dual to"** a wormhole, which is a statement about the mathematics, not about a tunnel. The signal is very delicate: with 50 percent more noise it would have vanished.
> **A debate.** After the paper appeared, physicists Bryce Kobrin, Thomas Schuster and Norman Yao raised concerns about whether the simplified model really behaves like the original; the team answered; and a 2023 commentary by Galina Weinstein says she remains "skeptical" of the answers. *This is one author's report of a debate, not a settled verdict; we have not read the original objections.*
**Go deeper:** the Caltech team page; the Google Research blog; Weinstein's arXiv abstract. *(The Nature paper's own page could not be fetched.)*

### 8. "How to read a wormhole headline" and "How wormholes are pictured in films and art"
> Three questions to ask: **(1) Was it seen, calculated, or simulated?** (Nothing has been seen. The page's pictures are calculated from mathematics. The 2022 experiment was a quantum-computer calculation.) **(2) What does it assume?** (Einstein's general relativity; negative energy; a tunnel that stays still.) **(3) Who says it is a wormhole, and what do they say about the limits?** *(This checklist is this page's own advice, not from a source.)*
> Then the Bossinas picture, with the **same caption approved in Stage 1**, and the line: "Compare it with the ESO picture in the introduction." The introduction's ESO picture is not repeated.
**Go deeper:** NASA Cosmicopia, NASA Science "Black holes" (above); the Caltech Q&A.

### Where to next
> *Experiment 2 of this group, "Can you travel back in time?", uses a wormhole as one way the mathematics allows a path that returns before it left. It asks what else would have to be true.* **(Points to it by its title; adds nothing about its answers.)**

### Source note and Open list (printed at the end of the guide)
> **Where the guide's facts come from.** Read for this page (abstracts or pages, not full papers unless stated): the APS abstract pages of Einstein–Rosen (1935), Fuller–Wheeler (1962) and Lamoreaux (1997); the arXiv abstracts of Ford–Roman, Maeda, Lobo, Cardoso–Pani, Weinstein, Wu et al. and Lai et al.; NASA Glenn's Landis abstract; the Caltech and Google Research pages on the 2022 experiment; Physics World's 2011 piece. **This page's own** (not from a source): the trampoline comparison, the torsion-pendulum comparison, the three headline questions, the pictures' calculations, the Kruskal slider, and all plain-language definitions. **Not read:** Morris and Thorne (1988) in any form; the full text of every paper above; the Nature paper; Kobrin, Schuster and Yao's objections; Cardoso and Pani's longer review. **Not found:** a plain official page for the Casimir effect, negative energy or echoes. **Dates:** pages read 3 December 2026.

## 3. New tutor material
Tutor points 1 to 7 are **unchanged**. After point 7 the guide begins; the tutor gets one short pointer (added to point 7's end, only if you say yes): *"If you want to go further, the field guide below covers each of these ideas."* (Decision S3-D.)

## 4. Tests and files (for the Stage 3 build, after approval)
- `WormholeFieldGuide.tsx` (new), `WormholeTutor.tsx` (render the guide in place of the one-image block; point 7's pointer), `WormholeImages.tsx` (the art figure reused by section 8), `WormholeExperiment.test.tsx`.
- Physics: **no new numbers** except what already exists: `throatRadiusFraction`, `casimirEnergyPerAreaJPerM2`, `resultsCheckUp`. New tested constants for the sourced figures: 7 + 2 = 9 qubits, 5 percent, 0.6 to 6 µm, ln B = 1.87 (already in `ECHO_SEARCHES`), −26.5 m_P c² and −5.77 × 10⁻⁴ g, ~10 Planck lengths, a unit conversion check of the last two (tests: −26.5 m_P c² in grams ≈ −5.77 × 10⁻⁴ g).
- Render tests: every link opens in a new tab; no link to the unread papers (Morris and Thorne, the Nature page); the slider shows the physics module's value at T = 0, 0.5, 0.9, 0.99; the source note names the unread items.
- After build: browser check of every section at normal width; restart not needed unless an image is added (Decision S3-C).

## 5. Decisions for the owner (defaults in brackets)
- **S3-A.** Approve the eight sections and the layout above? [yes, with edits you mark]
- **S3-B.** Keep the Weinstein commentary and the Kobrin–Schuster–Yao mention in section 7, flagged as one author's report of a debate? [yes]
- **S3-C.** Look at a figure from Wu and others (CC BY 4.0) for section 6 and propose it for your approval, or leave the guide without a new image (Google's and Caltech's images have no stated licence)? [no new image]
- **S3-D.** Add the one-line pointer to tutor point 7's end? [yes]
- **S3-E.** Morris and Thorne: still unread. Unless you supply a copy or tell me to fetch the archive.org one, the guide says so in its source note. [as is]

## 6. Not checked
No full text of any paper; the Nature page was not fetched; Cardoso and Pani's *Living Reviews* version, Kobrin et al. and the Fermilab publication were not read; the licence of Weinstein's arXiv paper is CC BY 4.0 per its page but no figure from it is used; the "Planck length about 10⁻³⁵ metres" and "smaller than an atom's nucleus" figures are standard values I did not source; no browser view; no tests run for Stage 3.
