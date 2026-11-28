# Draft wording: Gravitational Waves Experiment 1, added detail
Date: 2026-11-28 | Status: **BUILT on 2026-11-28 after the owner answered "all defaults" to the nine decisions; committed `1b3bb81` and `c752e27`.** Differences from this draft, as built: (1) the set-up drawing and the two-panel drawing each had label fixes after the first browser look (a station label overlapping the note, an "Arm Y" label cut off, a note running off the edge); (2) "drawn much shorter" became "drawn much smaller" so that the neutral drawing never uses the word "shorter" near an arm; (3) the tutor's pieces are exported so the render tests can read them. Was: **DRAFT, not built, nothing approved.** Asked for by the owner on 2026-11-28 ("Added detail: Gravitational Waves 1", the same pass as Gravity 1 to 9). Follows `docs/audit/gravity-and-curved-spacetime/09-enrichment-draft-wording.md`. **All sources below were read through helpers on 2026-11-28 (the Nobel and LIGO pages with `curl` and the paper's PDF decoded locally); quotations still need a check against the live pages before they are shown to a learner.**

## What this change would do (and leave alone)
- **Introduction (§1):** a recap, "Why even ask?", a real-size set-up drawing, LIGO Hanford from the air (a LIGO Lab photograph), a layout paragraph, new words and two neutral links. All neutral: nothing says what the arms do while the wave passes or what state they are in afterwards (§12).
- **Tutor (§2):** three new points after point 5: how LIGO measures such a small change (with a drawing), the first detection with its numbers, and why it won a Nobel Prize and why it took 99 years.
- **Links after the tutor (§3):** five added.
- **Physics module (§4):** two small tested functions.
- **Does not change:** the two predictions, the arms and graph, the guess marks, Parts 1 to 3, the tutor's questions or points 1 to 5, or any existing number.
- **Does not repeat later experiments:** the chirp (Gravitational Waves 2), the real events GW170817 and others (4) and the 7 millisecond gap between detectors (6) are left out on purpose.

## Findings from the source search (please read first)
1. **LIGO's own sensitivity figures disagree.** "What is an Interferometer?" says a wave can change an arm by "1/1,000th the width of a proton"; "LIGO Key Facts" says a detector can sense "1/10,000th the width of a proton"; LIGO's 2016 press release says smaller than "one-ten-thousandth the diameter of a proton (10⁻¹⁹ metre)". **The draft uses only the press release** (it gives the number and the comparison together) and does not quote the 1/1,000th.
2. **The page's existing "about 10,000 times smaller than the nucleus of an atom"** (Part 3 and tutor point 4, sourced to LIGO's "What are Gravitational Waves?") **is stronger than the Nobel Prize's "thousands of times smaller than an atomic nucleus".** The signal here, 4 × 10⁻¹⁸ m, against a typical nucleus of about 10⁻¹⁴ m, is about 2,500 times smaller (my arithmetic, not a source). **I have not changed the existing wording.** Open item, owner's decision (decision 8).
3. **Not used, because not verified:** Einstein's "1918" papers (no official page says it); the peak power ("about 50 times the whole visible universe" appears only in the press release, the Nobel page words it differently, and the paper's own figure could not be read); "about 10⁻¹⁸ m" as a quoted source figure (it is calculated here, 4 km × 10⁻²¹); the Earth curving "nearly a metre" over 4 km (the drop at the end of 4 km is about 1.26 m by my arithmetic, so the wording is loose).
4. **Different pages give different numbers for the same thing:** the time (09:50:45 UTC in the paper, 09:51 in the press release), the duration (0.2 s in the paper, "a few tenths of a second" at Nobel, "a fraction of a second" in the press release), the bounces in an arm ("about 300", "about 1,200 km" or "over 1,000 km"). **The draft uses the paper's numbers and the pages' "about 300".**
5. **Picture terms.** LIGO Lab's image-use policy says images "may be used for any purpose without prior permission" and asks for the credit "Courtesy Caltech/MIT/LIGO Laboratory". It is not public domain or Creative Commons. **The Nobel Prize's pages forbid copying their text or images without permission** (their illustrations are © Johan Jarnestad/The Royal Swedish Academy of Sciences), so the draft **links** to them and **does not quote or reproduce** them.

## 1. Introduction
Placed as marked. Nothing here says which way an arm moves, or whether a wave leaves a lasting change.

### 1.1 After "The question"
> **What the earlier experiments showed.** This page uses three things you have met.
> - **"Relativity of Time and Motion", Experiment 5:** nothing can travel faster than light, and a change in the shape of spacetime is no exception.
> - **"Gravity and Curved Spacetime", Experiments 3 and 4:** over a wide enough region, free-falling things do not all move the same way, and two paths that are each "as straight as possible" can drift together when space is curved.
> - **"Gravity and Curved Spacetime", Experiment 5:** how much spacetime curves depends on the mass and on how far away you are.
>
> Those experiments were about a curve that stays in one place. This one asks what happens when the curve moves.
>
> **Why even ask this?** Albert Einstein worked out in 1916 that a changing curve of spacetime should spread outward as waves. In the same paper he worked out that any wave from a realistic source would be so small that, he wrote, it would never play a role in physics (MIT science page, by Rainer Weiss). So for almost a hundred years the question was whether such a wave could ever be told from nothing at all.
>
> **A real detector, for scale.** The detectors in the United States have two arms at right angles, each **4 kilometres (2.5 miles)** long: a **laser** at the corner sends light down both, a mirror at the end of each arm sends it back, and the two returning beams are compared. The arms are steel tubes about 1.2 metres wide with almost all the air taken out (about one-trillionth of normal air pressure). Each mirror weighs about 40 kg. The page's arms use the same L shape, drawn from a rest length of 1.000.

### 1.2 After "What happens": drawing and photograph
**Set-up drawing (new),** dark background, labelled, "not to scale". An L seen from above: at the corner a box "corner station: the laser and a splitter that sends the light down both arms, and a light detector"; two arms drawn at right angles, labelled **Arm X** and **Arm Y** (as on this page) and "4 km long in a real detector (drawn much shorter)"; a mirror at the end of each, "mirror"; cyan arrows out along each arm and back; a note "the two returning beams are compared at the corner". **No wave, no change in any length and nothing white** (white is the learner's guess).
> **How to read this drawing.** It is a sketch of how a real detector is built, made for this page. It shows what is involved, not what a wave does.
> - **The L** is the detector seen from above. **Arm X** and **Arm Y** are the two arms, each with a mirror at the far end. **The cyan arrows** are the laser light going down each arm and coming back.
> - **The corner station** holds the laser, the splitter and the light detector. The returning beams are compared there.
> - It is not to scale: in a real detector each arm is 4 km long, and the page draws the arms as one rest length, 1.000.
>
> **Look at:** the two cyan paths, one down each arm. **What it means:** the same light is sent both ways and brought back together, so the corner can compare the two arms. **Why it matters:** this is why a real detector has two arms and not one: it compares them, and this page lets you watch both.
> **Look at:** the mirrors at the ends. **What it means:** each arm's length is the distance from the corner to its mirror. **Why it matters:** the "arm lengths" on the rest of the page are exactly these distances.
> **Where the real picture comes from.** *Imagined for explanation:* a drawing made for this page. It is not a photograph and not a measurement, and it carries no guess mark.

**Photograph (new): "LIGO Hanford from the air".** LIGO Lab's aerial photo of the Hanford, Washington detector, with LIGO's own labels (viewed 2026-11-28): the corner station with its buildings at the bottom, one arm running to the upper right with a yellow arrow marked "4km (2.5mi)", a "Mid Station @2km (1.25mi)" and an "End Station @4km (2.5mi)", and the second arm running off to the left. Credit line: *Courtesy Caltech/MIT/LIGO Laboratory* (LIGO Lab's image-use policy: images "may be used for any purpose without prior permission"; the policy page is linked).
> **How to read this picture.** It is a real photograph of one of the two detectors, taken from the air. The long straight lines running off across the flat ground are the two arms, each a tube 4 km long. **The yellow arrow and labels** were added by LIGO to show the distances.
> **Look at:** the Corner Station and the arm that runs away from it. **What it means:** the buildings at the corner are where the laser and the light detector sit; the arm is a steel tube running 4 km to the End Station. **Why it matters:** this is the thing the page's drawings stand for, and it shows how large it is.
> **Look at:** the second arm, running off to the left. **What it means:** the two arms are at right angles, making an L. **Why it matters:** the two-arm shape is what the page's two arms copy.
> **Where the real picture comes from.** *Measured:* a photograph of LIGO Hanford, credited to Caltech/MIT/LIGO Laboratory. It is a real picture, not a drawing, and it carries no guess mark.

### 1.3 After "Your predictions and the real pictures"
> **How the page is laid out.** Part 1 (amber) is where you make two predictions and then watch a wave pass through the two arms. Part 2 (pink) lets you choose a wave of your own. Part 3 (teal) holds the results and Part 4 (blue) is the tutor, which opens after your first Run. More reading is listed after the tutor.

### 1.4 Two neutral links above Part 1 (the existing note says the papers wait until after the results)
Both pages were read on 2026-11-28 and say nothing about what the arms do while a wave passes. The existing three plain links stay.
> **LIGO Lab, "What is LIGO?"** (`https://www.ligo.caltech.edu/page/what-is-ligo`): plain language: two enormous laser detectors about 3,000 kilometres apart, each with two 4 km steel vacuum tubes in an L. (No date on the page; read 2026-11-28.)
> **LIGO Lab, "LIGO Key Facts"** (`https://www.ligo.caltech.edu/page/facts`): plain language: the vacuum (about one-trillionth of an atmosphere), the steel tubes and the size of the detector. (No date; read 2026-11-28.)

### 1.5 New words (introduction and words box)
- **Laser:** a very pure, narrow beam of light of one colour.
- **Interferometer:** a device that splits a beam of light, sends the halves along different paths and brings them back together to compare the paths. LIGO's name has one in it: "Laser Interferometer Gravitational-Wave Observatory".
- **Vacuum:** a space with almost all the air taken out.
- **Proton:** one of the particles in the middle of an atom. It is about 10⁻¹⁵ metres wide *(unsourced; no page read gives this, see open items)*.
- After the tutor's explanation only: **Solar mass:** the mass of the Sun, used to weigh stars and black holes; **Beam splitter:** a mirror that lets half the light through and sends half the other way.

## 2. Tutor: three new points after point 5
Shown only when the explanation opens, so nothing gives away a guess (§12).

### Point 6: how LIGO measures such a small change (with a drawing)
> **6. How LIGO measures it.** A real detector does not watch the arms with a ruler. It uses light, in five steps.
> 1. **Split.** A 1064-nanometre (infrared) laser beam is split in half by a beam splitter. Each half goes down one arm.
> 2. **Bounce.** In each arm the light is bounced back and forth between two mirrors about 300 times before it comes back, which makes its trip about 1,200 km long instead of 4 km (4 km × 300; LIGO's page gives "about 1200 km").
> 3. **Return.** The two beams come back to the corner and meet.
> 4. **Cancel.** With both arms the same length, the beams are set up so that they cancel and no light reaches the detector: the screen stays dark.
> 5. **Compare.** If a wave makes one arm longer and the other shorter, the beams no longer cancel. A little light reaches the detector, and the amount tells how different the arms are.
>
> **How small a change.** LIGO says a change in arm length smaller than one ten-thousandth of the width of a proton (10⁻¹⁹ metre) can be detected (LIGO's 2016 press release). The change a real wave of strain 10⁻²¹ makes in a 4 km arm is 4 km × 10⁻²¹ = 4 × 10⁻¹⁸ metres (this page, calculated; the same figure as in Part 3). That is **40 times bigger than the smallest change LIGO says it can detect** (4 × 10⁻¹⁸ ÷ 10⁻¹⁹), and about **4 trillionths of the laser's wavelength** (4 × 10⁻¹⁸ ÷ 1.064 × 10⁻⁶ ≈ 3.8 × 10⁻¹²). *Why the difference matters:* the page's model gave Arm X = 1 + strain ÷ 2 and Arm Y = 1 − strain ÷ 2, so the two arms differ by exactly the strain. That difference, and not the size of either arm, is what the light compares.
> **Two limits.** The page's "five swings" and exaggerated size are made up to be visible; the real change is far smaller and the real wave lasts a fraction of a second. And LIGO's pages give two other figures for the smallest change (1/1,000th and 1/10,000th of a proton's width), so this page quotes only the press release.

**Drawing (new, in point 6):** two panels side by side on a dark background, "Same detector, two moments". Left, "no wave": both arms the same length, the two cyan beams returning together, an "out" arrow labelled "no light reaches the detector: dark". Right, "a wave passing (hugely exaggerated)": Arm X drawn slightly longer, Arm Y slightly shorter, the beams returning out of step, an "out" arrow labelled "some light reaches the detector". Labelled "not to scale"; arm lengths read "1.000" and "1.000" (left) and "1.100" and "0.900" (right), chosen for visibility and said to be so.
> **How to read this drawing.** It shows the same detector at two moments, made for this page. **Left:** no wave; the two returning beams cancel and the detector sees nothing. **Right:** a wave is passing, Arm X is longer and Arm Y shorter (hugely exaggerated), the beams no longer cancel, and some light reaches the detector.
> **Look at:** the light that reaches the detector in the right panel. **What it means:** it appears only when the two arms are different lengths. **Why it matters:** this is how a length change smaller than a proton is turned into something a light sensor can read.
> **Where the real picture comes from.** *Imagined for explanation:* a drawing made for this page. The lengths are chosen for visibility, not measured, and it carries no guess mark.

### Point 7: the first detection, 14 September 2015
> **7. The first detection.** At 09:50:45 UTC on 14 September 2015 both LIGO detectors saw the same signal (the paper's time; the press release rounds it to 09:51). It lasted about 0.2 seconds. The researchers worked out that it came from two black holes spiralling into each other and merging.
> - **The masses.** About 36 and 29 times the mass of the Sun joined to make one black hole of about 62 solar masses. 36 + 29 = 65, and 65 − 62 = 3, so about **3 solar masses** of mass were turned into gravitational waves (the paper: 3.0 ± 0.5 solar masses of energy, with 36 (+5/−4), 29 (+4/−4) and 62 (+4/−4); every uncertainty is a 90 percent range).
> - **How far.** The paper puts it 410 million parsecs away (a parsec is 3.26 light-years), about 1.3 billion light-years: 410 million × 3.26 ≈ 1.34 billion. The paper's range is wide (+160/−180 million parsecs).
> - **How sure.** The researchers said a chance match like this should happen less than once in 203,000 years of data, which is more than 5.1 standard deviations, the level scientists call a discovery. They announced it on 11 February 2016.
>
> **Two limits.** The masses, the distance and the energy are the researchers' best estimates from a model fitted to the signal, not direct measurements, which is why each has a range. And "less than once in 203,000 years" is for the search for merging pairs; the paper gives other, less strict figures for the more general search.

### Point 8: a prediction that waited 99 years, and the Nobel Prize
> **8. Why it mattered.** Einstein predicted gravitational waves in 1916 and, according to Rainer Weiss, wrote near the end of that paper that the waves were so small they would never matter. The signal arrived in 2015: **99 years later** (2015 − 1916). In 2017 the Nobel Prize in Physics went to Rainer Weiss, Barry Barish and Kip Thorne for decisive contributions to the LIGO detector and the observation of gravitational waves. *(These are facts from the Nobel Prize's press release, put in this page's own words; the page links to it and does not copy it.)*

## 3. Links after the tutor (five added)
> **LIGO Lab, "What is an Interferometer?"** (`https://www.ligo.caltech.edu/page/what-is-interferometer`): the laser, beam splitter, two arms and photodetector of point 6, with the "dark when the arms match" idea. (No date; read 2026-11-28.)
> **LIGO Lab, "LIGO's Interferometer"** (`https://www.ligo.caltech.edu/page/ligos-ifo`): the 4 km arms, the bounces ("about 300 times") and the effective 1,200 km. (No date; read 2026-11-28.)
> **LIGO Lab press release, "LIGO Opens New Window on the Universe…"** (`https://www.ligo.caltech.edu/page/press-release-gw150914`): the announcement of 11 February 2016, with the masses, the 1.3 billion years and "smaller than one-ten-thousandth the diameter of a proton". (No date shown on the page; read 2026-11-28.)
> **The Nobel Prize in Physics 2017: press release** (`https://www.nobelprize.org/prizes/physics/2017/press-release/`; 3 October 2017): who won and what for. A page to read; its text and pictures are not reused here.
> **MIT, "100 Years of Gravitational Waves"** (`https://science.mit.edu/100-years-gravitational-waves`), by Rainer Weiss: Einstein's 1916 prediction and why he thought the waves could never be measured. (Read 2026-11-28.)

The lead-in would add "(new pages read on 28 November 2026)". The two papers already listed after the results stay.

## 4. Physics module (planned, tested, §9, §10)
In `gravitationalWaveExperiment.ts`:
- `ligoDetectorFacts()`: arm 4 km; wavelength 1064 nm; mirror 40 kg; bounces 300; effective path 4 km × 300 = 1,200 km; the change in a 4 km arm at strain 10⁻²¹ (4 × 10⁻¹⁸ m, reusing the page's existing function); LIGO's stated smallest detectable change 10⁻¹⁹ m; the ratio 40; the ratio to the wavelength (3.8 × 10⁻¹²); the two arms' difference equals the strain (from the page's Arm X and Arm Y formulas); the drawing's lengths 1.100 and 0.900.
- `firstDetectionNumbers()`: 36, 29, 62 and the radiated 3 (36 + 29 − 62), 410 Mpc and 1.3 billion light-years (410 × 3.2616 ≈ 1,337 million), 203,000 years, 5.1, 0.2 s, 1916 and 2015 (99 years).
- Tests: the source figures; 40; 3.8 × 10⁻¹²; arm difference = strain for any amplitude; 36 + 29 − 62 = 3; 410 Mpc is within 5 percent of 1.3 billion light-years; 2015 − 1916 = 99; deterministic.

## 5. Source table (dates read 2026-11-28)
| Statement | Source | Status |
|---|---|---|
| Two detectors, two 4 km (2.5 mi) steel vacuum tubes in an L, about 1.2 m wide, 3,000 km apart | LIGO Lab, "What is LIGO" | Read (extract) |
| Vacuum about one-trillionth of an atmosphere; sensitivity "1/10,000th the width of a proton" | LIGO Lab, "LIGO Key Facts" | Read (extract); disagrees with the "1/1,000th" on "What is an Interferometer?" (finding 1) |
| Laser 1064 nm; mirrors 40 kg fused silica; about 300 bounces; about 1,200 km | LIGO Lab, "LIGO's Laser", "LIGO Technology", "LIGO's Interferometer", "LIGO Optics" | Read (extracts); "over 1,000 km" on one page, "about 1200 km" on another |
| Beams recombine to cancel; a wave puts them out of phase and light emerges | LIGO Lab, "What is an Interferometer?" | Read (extract) |
| Smallest detectable change below one ten-thousandth of a proton's diameter (10⁻¹⁹ m) | LIGO Lab press release (11 Feb 2016) | Read in full |
| 14 Sep 2015, 09:50:45 UTC; 36, 29 and 62 solar masses; 3.0 ± 0.5 radiated; 410 Mpc; 5.1 σ; one in 203,000 years; 0.2 s | Abbott et al., PRL 116, 061102 (2016), arXiv:1602.03837 | Abstract read verbatim; body read through a decoded PDF (the peak luminosity's number was lost and is not used) |
| Einstein predicted gravitational waves in 1916; wrote they would never matter | LIGO Lab "What are Gravitational Waves?"; MIT "100 Years of Gravitational Waves" (Weiss); the paper | Read |
| Nobel Prize in Physics 2017 to Weiss, Barish and Thorne "for decisive contributions to the LIGO detector and the observation of gravitational waves" | nobelprize.org press release (3 Oct 2017) | Read in full (`curl`); the site's terms forbid copying text or images, so facts only |
| A proton is about 10⁻¹⁵ m wide | Standard figure | **No source read** |
| 1 parsec = 3.26 light-years | Standard figure | **No source read**; the 1.3 billion light-years is from the Nobel page and LIGO's 2016 release |
| Photograph of LIGO Hanford, credit and terms | LIGO Lab image page and image-use policy | Policy read; the image page states no terms of its own and links to the policy; photograph viewed 2026-11-28 |
| Einstein's "1918" papers; the peak power; the Earth's curve over 4 km | | **Not used** (finding 3) |

## 6. Checked and not checked
- **Read:** the sources above, all through helpers; the paper's abstract verbatim; the Nobel and LIGO pages with `curl`.
- **Not read:** the paper's peak-luminosity number; the Physical Review Letters page and `ligo.org` (403); the Advanced LIGO paper's PDF.
- **Not checked:** the built page, narrow widths, dark mode, other browsers, a real learner.

## Decisions for the owner (defaults in bold)
1. **Introduction additions (§1.1 to §1.3, §1.5):** recap, "Why even ask this?", "A real detector, for scale", the set-up drawing, the layout paragraph and the new words. **Add.**
2. **The Hanford photograph (§1.2):** **use LIGO Lab's 2023 aerial, with the credit "Courtesy Caltech/MIT/LIGO Laboratory"**, or leave it out.
3. **Two neutral links above Part 1 (§1.4).** **Add.**
4. **Point 6 and its drawing (§2).** **Add.** The "40 times" and "4 trillionths" figures are calculated here and labelled so.
5. **Point 6's wording on the bounces:** **give only LIGO's "about 300 times" and "about 1,200 km"**; I did not add my own claim that the bounces make the same change "add up 300 times", because no page I read says it that way.
6. **Point 7, the first detection (§2).** **Add**, using the paper's numbers and ranges.
7. **Point 8 (1916, 99 years, the Nobel Prize), as facts in our own words with a link and no quotation or picture (§2, §3).** **Add.**
8. **The existing "about 10,000 times smaller than the nucleus of an atom" (Part 3, tutor point 4):** **leave as it is** and record the Nobel wording ("thousands of times") as an open item; or change it to "thousands of times".
9. **Links after the tutor (§3), five added.** **Add.**
