# Draft wording: Evidence and Imagination Experiment 4 (How Long Does a Muon Live?), Gravity 7 pass
Date: 2026-12-05 | Status: **All three stages built and approved by the owner on 2026-12-05 ("they are fine" after each) and committed. Differences from this draft, all reported to the owner: the mountain background is 13 ± 2, not 14 ± 3 (read on the page image); the cloud-chamber file is a slide screenshot, so its toolbar is hidden by cropping on the page; the tower caption leaves out the mountain's height; "give-or-take" is defined at first use in Picture 1; the paper's link and the source notes moved from Stage 2 into Stage 1 because the numbers changed; DOE Muons and CERN's cosmic-ray page are held until after the run; the muography figure was dropped; the Rossi and Hall comparison says the modern give-or-take is about 136,364 times smaller (the first draft said a million times, which was wrong).** Draft text below is as proposed. | Gap report: `04-gap-report.md` | Research: `04-research-findings.md`

Owner's answers so far (2026-12-05): all eight defaults of the gap report (three stages; formulas held back until after the run; read the two papers; credited images only; a modern example only if read; Start over also resets Part 2; new tutor points appended; draft first), **and, on the paper:** "use the paper's figures"; unread sources are marked "not read" or left out.

Plain-language rule (CLAUDE.md, top): every new line below is meant for a reader with basic science. Numbers are computed from the physics module once it is changed (§9); the values here were computed by hand on 2026-12-05 and are re-checked when the module is built.

---

## Part 0. What changes in approved numbers (the owner chose "use the paper's figures")

| Item | Now (from Wikipedia's account) | New (from the paper, read 2026-12-05) |
|---|---|---|
| Height of the fall | 1,917 m | **1,907 m** (the paper: 6255 ft) |
| Speed at the top | 0.995 c (0.9954 upper) | 0.995 c kept as the model's one steady speed; the paper's range at the top is 0.9950 to 0.9954 c, average 0.9952 c; allowing for slowing in the air the paper uses about 0.992 c |
| Count on the mountain | 563 an hour | 563 ± 10 an hour (the average of six hours) |
| Count at sea level | 412 an hour | **408 ± 9** an hour (the average of five hours; 412 was the first hour only) |
| Share that arrived | 412 ÷ 563 = 73.2 percent | **72.2 ± 2.1 of every 100**: the paper's figure after it took off the background counts, (408 − 11) ÷ (563 − 13) = 397 ÷ 550 = 0.722. The plain 408 ÷ 563 is 72.5 |
| "Expected without slowing" | 27 (Wikipedia) | about 27, but the paper calls it a rough estimate from a single hour; the page's own figure is 5.4 of every 100 |
| Model, lifetime unchanged | 5.37 percent, trip 6.427 µs, 2.925 lifetimes | **5.45 percent, trip 6.393 µs, 2.910 lifetimes** |
| Model, with the longer lifetime | 74.67 percent | **74.78 percent** (rounds to 74.8) |
| Muon's own view | road 191.5 m, trip 0.642 µs, 0.292 lifetimes | **road 190.5 m, trip 0.6385 µs, 0.291 lifetimes** |
| Measured factor | 8.8 ± 0.8 | unchanged: 8.8 ± 0.8 (the paper) |
| Paper's calculated factor | 8.4 ± 2 | unchanged: 8.4 ± 2 (the paper) |
| Prediction 1's answer button | about 75 | unchanged (74.8) |
| Everything about the ring | | unchanged |

Where the new numbers appear (all read from `muonLifetime.ts`, §9): Prediction 1's text, Picture 1 (the green mark becomes "72.2 of every 100, the paper's figure", with its ± 2.1 drawn as a short bar), Picture 3, Drawing A's preset row, Table 1 rows 1 to 3, Table 2, Table 3's "How sure", the tutor's items 1, 3, 5 and 7, the chapter summary, and the "Where this stands" card. **Open choice (question A below):** the model's 0.995 c is the speed at the top; the paper's average speed in flight is about 0.992 c. At 0.992 c the same model gives 69.2 percent. The page should say so, so that the model's 74.8 is not read as the paper's own calculation.

New or changed module functions, each with a test and a deliberate break (§10): `MOUNT_HEIGHT_M = 1907`; `MOUNT_COUNT_SEA_PER_HOUR = 408` with ± 9 and `MOUNT_COUNT_TOP_PER_HOUR = 563` with ± 10; the paper's background counts 11 ± 2 and 13 ± 2; `mountCountedShare()` returning 0.722 with its ± 0.021; `mountRunOneSea = 412` (the first hour); the paper's top and bottom energies 10.2 and 6.8 (named as energies in units of the muon's rest energy); `meanDecayLengthM(beta)` = β γ c τ₀ (new; for the field guide).

---

## Stage 1. Small fixes and images (G1, G2, G12, G5)

### 1a. Start over, locked note (G1, G2)
- Start over is shown from the first screen, greyed out until a guess is chosen or a run exists, and while a run plays. It also resets Part 2's speed and height to 0.995 c and 1.907 km.
- Locked note, shown after Run, under the guess buttons: **"Your prediction is locked while you try other settings. To change it, press Start over."**

### 1b. Comments (G12)
Update the "DRAFT" and "later steps" comments in `MuonLifetimeExperiment.tsx`, `MuonLifetimeTutor.tsx` and `App.tsx`. No behaviour change.

### 1c. Images (credit and licence printed under each; all as Commons states them)
In the introduction (none shows an answer):
1. After "The question": **the Mount Washington Observatory tower** (Famartin, CC BY-SA 4.0, via Wikimedia Commons).
   *Caption:* "The summit of Mount Washington in New Hampshire, 1,917 m above sea level. In 1962 two physicists counted muons here, and again at sea level, to see how many survive the fall. This is a photograph of the summit today, not of the 1962 experiment, and it does not show a muon." (Height to be changed to the paper's figure of the muons' fall, 1,907 m; the summit's own height is the Observatory's, not the paper's, and is not stated unless read; **owner: keep the height out of the caption?**)
2. After "How a muon is made": **the cloud-chamber photograph** (Cloudylabs, CC BY-SA 3.0). *Caption:* "A cloud chamber at the Pic du Midi, 2,877 m up in the French Pyrenees. Fast particles from space leave thin white trails of droplets. The photographer says some of the trails are 'probably' muons, so we cannot say which one is a muon. It shows the idea that you can see cosmic particles arrive; it is not a measurement."

After the tutor (field guide, Stage 3): the CERN ring (1974, CC BY 4.0), the Fermilab ring (Reidar Hahn / Fermilab, CC BY-SA 4.0) and the pyramid muography figure (Procureur and others, CC BY 4.0). Captions in Stage 3.

**Not used:** the "air shower" drawing (not looked at), the UCAR drawing (licence unclear) and the Rossi and Hall site pictures (none found).
**Tell the owner to restart the Vite dev server and hard-reload** after the images are added.

---

## Stage 2. Words and formulas box, links, and sources stated on the page (G3, G4, G8)

### 2a. "Words and formulas" box (collapsed, above Part 1, no Part heading)
Opening line: **"Words and formulas. Tap to open. The words are here from the start. The formulas that would give away your predictions appear only after the run."**

Words (before the run; each in plain terms):
- **Muon:** a tiny particle like an electron, but about 200 times heavier. It does not last: at rest it falls apart after about 2.2 millionths of a second.
- **Cosmic ray:** a very fast particle from space that hits the air.
- **Decay:** a particle falling apart into lighter ones.
- **Average lifetime:** the average time a muon lasts. About 2.197 µs at rest. **Half-life:** the time for half of a crowd to go; for a muon at rest it is 0.693 × 2.197 = 1.52 µs. The page uses the average lifetime.
- **Microsecond (µs):** one millionth of a second.
- **Share still alive:** out of every 100 muons, how many have not decayed.
- **Storage ring:** a circular track of magnets that keeps particles going round so that they can be timed for as long as they last.
- **c, fraction of c:** c is the speed of light, about 300,000 km every second; 0.995 c is 99.5 percent of that.
- **Frame of reference, relative to the lab:** whose rulers and clocks are used (Relativity 2).
- **Give-or-take (±):** the size of the uncertainty a measurement states.
- **Special relativity:** the theory of the first chapter; it is not explained until after the run.
- **Background:** counts that come from something other than the muons being studied, taken off by the paper.

Formulas before the run (worked from the page's own numbers):
1. **Distance = speed × time.** 300,000 km/s × 0.0000022 s = 0.66 km (659 m). *Meaning:* how far light goes in one muon lifetime.
2. **Share left after n lifetimes = 0.368 multiplied by itself n times.** Three lifetimes: 0.368 × 0.368 × 0.368 = 0.05, so 5 of every 100. *Meaning:* the clock's regular shrinking, as in the introduction. In symbols, N = N₀ × e^(−t ÷ τ), with e = 2.718…; that is the same rule and the same 0.368 (e⁻¹).

Formulas held back until the run is complete (they say that a moving muon lasts longer):
3. **The factor** 1 ÷ √(1 − β²), β = speed ÷ c. At 0.995 c: β² = 0.990025; 1 − 0.990025 = 0.009975; √0.009975 = 0.0999; 1 ÷ 0.0999 = 10.01.
4. **Lifetime in flight = factor × lifetime at rest.** 10.01 × 2.197 = 22.0 µs.
5. **Average distance before falling apart = speed × factor × lifetime at rest × c.** At 0.995 c: 0.995 × 10.01 × 659 m = 6,560 m.
6. **The road in the muon's view = height ÷ factor.** 1,907 m ÷ 10.01 = 190.5 m.
(The tutor works items 3, 4 and 6 step by step as it does now; the box does not replace that.)

"Some new words" line in the introduction, replacing the bullet list's role as the only place: **"Some new words are explained in the list below and in the Words and formulas box: half-life, background, give-or-take, storage ring. More appear in the box after the run."** (The list in the introduction stays; the box repeats and adds.)

### 2b. "Want to know more?" (every link below is read before approval; those marked ◆ were read only through a summarising tool, and the owner may ask me to re-read them in a browser)
**Before Part 1** (nothing gives away an answer):
1. **Fermilab: Muons** (kept): "a short, plain account of what muons are". *Opened in a browser on 2026-10-31; returned 403 to a script on 2026-12-05. Re-open before approval.*
2. ◆ **U.S. Department of Energy, "DOE Explains…Muons"** (updated 16 March 2026): "a plain page on what a muon is: about 207 times heavier than an electron, made when cosmic rays hit the air, and gone after 2.2 millionths of a second".
3. ◆ **CERN, "Cosmic rays: particles from outer space"**: "how fast particles from space hit the top of the air and make showers of other particles, including muons".
4. ◆ **Pierre Auger Observatory, "The Mystery of High-Energy Cosmic Rays"**: "what an air shower is: one fast particle hits an air molecule and the pieces rain down as millions of particles".
5. ◆ **Berkeley Lab, "Radioactivity" (Nuclear Science Wall Chart)**: "how a crowd of unstable particles shrinks with time, and how half-life and average lifetime are related (half-life = 0.693 × average lifetime)". *Dated 2000; says so on the page.*

**After the run** (they give the answers away):
6. ◆ **U.S. Department of Energy, "DOE Explains…Relativity"**: "the cosmic-muon puzzle laid out in plain words, and how time dilation answers it". *Its page date and figures to be checked in a browser before approval.*
7. **Frisch and Smith (1963), the mountain paper**: "the 14-page scan of the original paper, read for this page; the page's mountain numbers come from it". *Link: the Wayback Machine copy of an MIT teaching file (the MIT original returned an error). The label says it is a scan on the Internet Archive, not the publisher's page.*
8. **"Time Dilation: An Experiment with Mu-Mesons" (film, 1963, Internet Archive)**: "a 36-minute teaching film in which Frisch and Smith run the mountain experiment". *The page was read; the film was not played.* (**Owner: "rights held by Education Development Center": link only, never embed.**)
9. Bailey and others, *Nature* 1977 (kept); 10. Particle Data Group, mean life (kept); 11. MuLan (kept); 12. HyperPhysics "Atmospheric Muons" (kept, "an educational page, not an official source").
13. **Rossi and Hall (1941), abstract** (Wayback Machine copy of the APS page): "the first test: it says that softer mesotrons decayed about three times faster than harder ones, as the relativity change in a moving clock predicts, and gives a lifetime of 2.4 ± 0.3 µs". *Abstract only; the full text was not read.*
14. **Lobo and others (2025), arXiv:2406.05150**: "a recent paper that uses the 1977 ring data to ask whether time dilation changes at very high energy; it finds no sign and says its bounds are far from the Planck scale". *Read in full text; the journal reference was not checked.*

**Not linked and why** (replaces the old "Not linked" paragraph; §29 rule 3(c)): *Frisch and Smith's publisher page and Rossi and Hall's publisher page returned "forbidden" to every automatic request on 2026-12-05. Fermilab's and Symmetry magazine's pages on muons could not be read by the helpers. No plain official page was found for storage rings or for the ring's 64 µs lifetime. HyperPhysics' page on the muon experiment says Rossi and Hall measured on Mount Washington; that appears to be wrong, so it is not linked.*

### 2c. Sources stated on the page (G8): new wording
- **"Where this stands" card, "What was read":** "the Particle Data Group's page for the muon's lifetime at rest; the abstract of the CERN ring paper; **and the whole of Frisch and Smith's 1963 paper, read from a scan on 5 December 2026** (earlier versions of this page used Wikipedia's account of it, which differs in places: see Table 1's note). Rossi and Hall's 1941 paper was read only as an abstract."
- **"Not checked here":** "how muons are made and how high up, beyond one educational page; whether the paper's figures can be rechecked against the original journal pages (the scan is a teaching copy); the full text of Rossi and Hall."
- **Table 1 note on the mountain row (new sentence):** "Earlier versions of this page used 1,917 m and 412 muons at sea level from a summary of the paper. The paper itself gives 1,907 m, and 412 was the count in the first hour only; the average of five hours is 408 ± 9."
- **Table 3 "How sure":** "the mountain figures are from the paper, read from a scan; the ring figures are from the abstract of the CERN paper; the rest lifetime is from the Particle Data Group."

---

## Stage 3. Field guide, new tutor points, render tests (G6, G7, G10, G11)

### 3a. Tutor: new points appended after point 7 (existing points 1 to 7 change only in the numbers of Part 0)
**8. What the paper itself did.** "Frisch and Smith did not count in one hour. They counted for six separate hours on Mount Washington and five at sea level (in Cambridge, Massachusetts). They averaged 563 ± 10 muons an hour on the mountain and 408 ± 9 at sea level. Some of every count was not from the muons they wanted (13 and 11 an hour), so they took those off: 397 ÷ 550 = 0.722, which is 72.2 of every 100, give-or-take 2.1. Their own calculation, which allows for the muons slowing down in the air, gave a factor of 8.4 ± 2, and they measured 8.8 ± 0.8. They called the agreement 'eminently satisfactory' and added that their overall error was probably a little more than the 0.8 quoted." *(Quotation from the scan; a plain 'eminently satisfactory' and the caution are the authors' words, not the page's verdict.)*

**9. The first test, in 1941.** "Rossi and Hall compared two groups of muons (then called mesotrons) of different speeds and found that the slower group fell apart about three times faster than the harder-to-stop group, as the change in rate of a moving clock predicts. They worked out a lifetime of 2.4 ± 0.3 µs. This page read only the paper's abstract, so it does not say more about how they did it."

**10. A ring today.** "Muons are still kept going round rings. Fermilab's Muon g-2 experiment announced its final result on 3 June 2025. It measured something else: the size of a tiny wobble in the muon, to 127 parts in a billion. That is not a lifetime test. The page on which this was read does not mention time dilation, so this page does not say that the experiment tested it."

**11. How sure we are, and where next.** "Settled: moving muons last longer, by the factor special relativity gives, in the tests listed. The tests are old; one modern paper (Lobo and others, 2025) uses the 1977 ring data to ask whether the factor changes at very high energy and finds no sign. This page's model is simpler than the paper's and the paper's own error is larger than the number it quotes. The next experiment turns from motion to gravity: does a radio signal passing close to the Sun arrive late?"

(Existing points 4 and 7's source notes are updated: "a count read through Wikipedia" removed; item 7 says "the paper and the CERN abstract".)

### 3b. Field guide after the tutor's explanation (`MuonLifetimeFieldGuide.tsx`)
Opening line: **"Field guide. You have finished the run and the tutor. These pages go further. Each section has links. A slider lets you try other speeds."**

1. **A clock made of a crowd.** What "average lifetime" and "half-life" mean, with the coin-flip crowd and 2.197 µs and 1.52 µs. Links: Berkeley Lab chart, DOE Explains Muons. (No new physics: shows 0.693 × 2.197 = 1.52 µs.)
2. **1941: Rossi and Hall, the first test.** Abstract only, as in tutor 9. Link: the APS abstract copy.
3. **1962: Frisch and Smith on Mount Washington.** The idea (muons of one speed range, picked by iron blocks; counted high up and at sea level), the six and five hours, Table I's numbers, the film. *Image:* the Observatory tower (the same photo, not repeated if used in the introduction: **owner: use here instead of the introduction?**). Links: scan, film.
4. **1974 to 1977: the ring at CERN.** *Image:* the CERN storage ring in 1974 (CERN, CC BY 4.0, via Wikimedia Commons). *Caption:* "The storage ring of the muon g-2 experiment at CERN, photographed in September 1974. The 1977 lifetime paper used the CERN ring of this kind. This photograph is of the ring in 1974, three years before the paper." Links: CERN Courier, "Muon g-2: the promise of a generation"; Bailey and others.
5. **Try other speeds (slider; from the module).** A slider from 0.5 c to 0.99999 c (the same five settings, plus any value between) shows the factor, the lifetime as the ground measures it, and **how far a muon goes on average before it falls apart**, beside the 659 m it would go if nothing slowed it: at 0.5 c, 380 m; at 0.9 c, 1,360 m; at 0.995 c, 6,562 m; at the ring's 0.99942 c, 19,330 m; at 0.99999 c, 147,275 m. A line says which of these mean "the muons made at 15 km reach the ground" (share from 15 km: 10.2 percent at 0.995 c). These are **trial values**, not measurements; the real pictures do not change with it. Every number from `muonLifetime.ts`.
6. **Today.** The Fermilab ring (Reidar Hahn / Fermilab, CC BY-SA 4.0) and its 2025 result (said as tutor 10 says it); cosmic-ray muons used to look inside the Great Pyramid (*image:* Procureur and others, *Nature Communications* 2023, CC BY 4.0, labelled "a diagram of the result, not a photograph, and not the ScanPyramids team"). Links: Fermilab press release; CERN Courier, "Cosmic rays for cultural heritage".
7. **What these tests do not show.** Not other clocks; not what happens to muons under other conditions; the page's model is simpler than the paper's; the errors are the paper's, not ours.
8. **Where next.** Experiment 5, without giving its answer away.
Source note: "Sections 1 to 4 and 6 are in our own words from the pages linked; sections 3 and 5's numbers are from the paper's scan and the module; nothing in section 6 comes from a page that discusses time dilation."

### 3c. Render tests (G11): new file `MuonLifetimeExperiment.test.tsx`
Start over visible, disabled, enabled, and clears Part 2; locked note; the Words box collapsed with the held-back formulas absent until the run completes; links before and after the run; images with credit lines; field guide appears after the tutor's last reply; the paper's numbers in Part 3. Physics tests for each new constant and function, each with a deliberate break.

---

## Questions for the owner (default in brackets)
A. **Steady speed in the model.** Keep 0.995 c (the speed at the top, as approved) and say on the page that the paper's average speed in flight is about 0.992 c (which gives 69.2 percent in this model)? [Keep, and say so.]
B. **Image placement.** Mount Washington tower in the introduction (with the height left out of the caption) and the other images as above? [Yes.]
C. **1974 ring photograph** for the 1977 paper, captioned plainly as 1974? [Yes.]
D. **Links to Wayback Machine copies** (the paper's scan and Rossi and Hall's abstract), each labelled as a copy on the Internet Archive? [Yes.]
E. **Fermilab's "Muons" page:** keep the link, since it opened in a browser in October and returned 403 only to a script? I would re-open it in Chrome before approval. [Keep; re-open it in Chrome.]
F. **Page heading prefix:** keep "Experiment 4 — " or follow Evidence 3's heading? [Match Evidence 3.]
G. **Tutor points 8 to 11** as drafted? [Yes.]
H. Approve the wording above, in stages, before I build Stage 1? [Yes, stage by stage.]

## Not checked
Every number marked "by hand" has not yet been computed by the module or tested. The helpers' page quotes (DOE, CERN, Auger, Berkeley Lab, Fermilab news) came through a summarising tool and are not checked against raw pages. The image licences are as Commons states them; CERN's and Fermilab's own statements were not read. The film was not played. Rossi and Hall's full text was not read. No browser view yet.
