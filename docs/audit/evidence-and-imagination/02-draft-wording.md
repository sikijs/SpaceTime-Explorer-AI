# Draft wording: Evidence and Imagination Experiment 2 (Can You Travel Back in Time?), audit
Date: 2026-12-03 | Status: **Done 2026-12-03: Stages 1, 1b, 2 and 3 approved by the owner and built as drafted below (differences: the source notes of the Gödel and grandfather blocks say what was read in plain words instead of "read as above"; the field guide's Section 4 names Visser as 1992, the arXiv date).** The owner answered "all defaults" to the gap report's seven questions, so the work is split into three stages; this is **Stage 1: the small fixes (G1, G2) and the images (G5)**. Stage 2 (Words and formulas box, links: G3, G4, G8) and Stage 3 (field guide, reading the 1988 paper, new tutor points: G6, G7, G10) follow after approval.

## 1. Images (G5), checked 2026-12-03

Both pictures were downloaded and viewed. Licence pages were read by a helper agent and are quoted below; **I did not re-read the licence pages myself**, so treat the quotes as second-hand until you say otherwise.

### Image 1: NASA's GPS orbits (new)
- **Page:** https://svs.gsfc.nasa.gov/5627 (NASA Scientific Visualization Studio, "Global Navigation Satellite System (GNSS) Fleet", released 19 March 2026). **File:** `gnss_02_usa.00001_preview.jpg`, 1920 × 1080 (the per-constellation "USA (GPS)" still).
- **Licence:** NASA's media guidelines (https://www.nasa.gov/multimedia/guidelines/index.html): NASA content "generally [is] not subject to copyright in the United States. You may use this material for educational or informational purposes, including ... Internet Web pages ... NASA should be acknowledged as the source of the material." No separate licence line was found on the SVS page itself.
- **Credit line to print:** "Visualization by Kel Elkins (Science and Technology Corporation), NASA's Scientific Visualization Studio." The page itself says "Visualization by Kel Elkins (Science and Technology Corporation)"; "NASA's Scientific Visualization Studio" is added from the host site.
- **What it shows (I viewed it):** a small Earth (Asia and Australia facing us) inside about thirty thin teal rings, the orbits, on a black star field. **It shows no satellite body and no clock.** The caption says so.
- **Where:** in the introduction, directly after "What is known today", because that paragraph is where the page says GPS must allow for clocks running at different speeds (NASA Space Place, read 2026-10-30).

**Draft caption (Image 1):**
> **The orbits of the GPS satellites.** A computer drawing made by NASA's Scientific Visualization Studio. The small ball in the middle is the Earth. Each thin teal ring is the path of one GPS navigation satellite going round it.
> - **The rings** are orbits, drawn to show where the satellites go. **The satellites themselves and the clocks inside them are not drawn.**
> - **Why it is here:** NASA's Space Place page says clocks on satellites and aircraft run at a different speed from clocks on the ground, and that GPS has to allow for this. These rings are the paths of such clocks.
> *Where the real picture comes from:* **calculated** by NASA from the satellites' orbits, as a visualization. It is not a photograph. The clock difference itself is **not** in the picture; the page's source for it is NASA Space Place.
> *Credit:* Visualization by Kel Elkins (Science and Technology Corporation), NASA's Scientific Visualization Studio. NASA content, used for education under NASA's media guidelines, with NASA acknowledged as the source. A resized copy (1920 × 1080 as published; no other change).

### Image 2: ESO's folded sheet (reused from Evidence 1)
- **File:** already in the project (`public/images/evidence-wormhole/eso-wormhole.jpg`, 1200 × 1200). Licence and credit were fetched and read for Evidence 1 on 2026-12-03: ESO/L. Calçada, CC BY 4.0, via https://supernova.eso.org/exhibition/images/1209b-wormhole_cc. **Not re-fetched this pass.** No new file is added; the page points at the same file.
- **Where:** in the introduction, directly after "Where the idea comes from", because that paragraph is where the page says a wormhole's two mouths are treated like the twins.
- **Why reuse:** Experiment 1 already showed it. Here it answers a different question: where the tunnel's two ends are. The caption points back to Experiment 1 and adds no new claim about the picture.

**Draft caption (Image 2):**
> **A folded sheet and a shortcut (from Experiment 1).** An artist's picture made by the European Southern Observatory (ESO). Imagine that space were only a flat sheet. Fold it over, and a narrow neck joining the two layers would be a short way from one layer to the other.
> - **The narrow neck** stands for the wormhole's tunnel. **Its two ends**, one on the upper layer and one on the lower, stand for the two mouths this page calls A and B.
> - **The blue grid** is space, drawn flat. Real space has three dimensions, so this is a picture of an idea.
> - **Not drawn here:** time. This picture shows only the shortcut through space. How a clock difference between the mouths turns it into a path in time is what Pictures 1 to 3 draw.
> *Where the real picture comes from:* **imagined.** An artist's illustration, not a photograph or a measurement. No wormhole has ever been seen.
> *Credit:* ESO/L. Calçada (CC BY 4.0), via ESO. Unaltered apart from resizing.

### Candidates not used (and why)
- **ESA "Spacetime curvature"** (https://www.esa.int/ESA_Multimedia/Images/2015/09/Spacetime_curvature, credit ESA–C.Carreau, "ESA Standard Licence": free for education with credit, no commercial use). Viewed: a white grid with three coloured balls in dips. It shows "mass curves space", which the Gravity chapters already teach, and it has nothing to do with time travel. **Not used.**
- **ESA ACES on the ISS** (640 × 480, a blurry white panel; not recognisable as a clock). **Not used.**
- **NASA all-satellite fleet picture** (busier, six countries): **not used**, the GPS-only picture is simpler.
- **Hafele–Keating (aircraft clocks) and the NIST height-clock cartoon:** **no usable picture.** The Navy/USNO photograph could not be fetched ("Access Denied") and no licence was read; the NIST cartoon is 200 × 400 pixels and its page grants no explicit licence, only asks for a credit. The page will name the Hafele–Keating experiment in words in Stage 2/3 and link a source, but show no picture of it.
- **Stanford/Barron Storey art on nasa.gov** and the **ESO Supernova "Inter-Universe wormhole concept"** (credit "Wikipedia Creative Commons", no stated licence): **rejected**, rights not clear.
- **The NASA/Bossinas wormhole art** (a ship in a portal): stays in Evidence 1's field guide only. Decision 9 of this specification says no traveller or portal in the pictures.

**Decision A (owner's):**
1. **(Default of mine)** Add Image 1 (GPS) and Image 2 (ESO reused) as above.
2. Add only Image 2.
3. Add none; wait for Stage 2/3.

**Decision B (owner's):** NASA's guidelines are the licence for Image 1 and I found no per-item licence line on the SVS page. NASA content is public-domain-like in the United States, and credit is asked for. Accept? [Yes.]

## 2. Small interface fixes (G1, G2)

**G1, Start over.** Show the button from the first screen. Greyed out until a guess is chosen or a run exists, and while a run is playing. The label stays "Start over". Clearing resets the guesses, the run, the results, the tutor's progress and the trial settings (as now). Exactly as built in Evidence 1.

**G2, locked-prediction note.** After Run, under the buttons, one line (the owner's standing wording from CLAUDE.md §14, unchanged):
> **Your prediction is locked while you try other settings. To change it, press Start over.**

## 3. Tests and files (for the Stage 1 build, after approval)
- **Files:** `TimeTravelExperiment.tsx` (G1, G2, the two figures' placement); a new small `TimeTravelImages.tsx` for the two captions; one new file `public/images/evidence-time-travel/nasa-gps-orbits.jpg` (the SVS preview, unaltered); a new `TimeTravelExperiment.test.tsx` with render checks (the pattern of `WormholeExperiment.test.tsx`).
- **Render checks:** both credits, licence links and "Where the real picture comes from" lines are present; Start over is present and disabled at rest; no locked note at rest; no Part 2, 3 or 4 before the first run.
- **Physics:** no change; no new numbers in Stage 1.
- **After the build:** the type check, the full test suite, the build, and a look in Chrome at the normal and a narrow width. You will need to **restart the dev server and hard-reload**, because an image is added under `public/images/`.
- **Not changed:** the approved physics, both predictions, the three tables, the existing tutor wording, and the introduction's approved wording (the figures are inserted between paragraphs, with no edit to any paragraph).

## 4. §12 and §14 check on the draft
- Neither caption gives an answer to either prediction, mentions the 6-year or 4-year figures, or says whether a path back exists.
- Neither picture is white-marked or carries a guess; nothing in them is white by our choice.
- "Where the real picture comes from" separates measured, calculated and imagined in both.
- The introduction's claim that GPS needs the correction is NASA Space Place's (read 2026-10-30); the caption repeats only that.

## Not checked
No licence page was read by me in this pass (the helper agent read NASA's guidelines and the SVS page; I did not re-check). I did not read the SVS page's own text, only the agent's report of it. The full-size SVS file was not downloaded; the 1920 × 1080 preview is what would be used. No browser view; no build yet.

---

# Stage 1b: a richer introduction (owner's request, 2026-12-03: "the intro needs more content to make the user more curious and the topic interesting")
Status: **DRAFT for the owner's approval. Nothing is built.** Existing approved paragraphs stay as they are; the additions go **between** them. Every fact below was read on a fetched page by a helper agent on 2026-12-03 (quotes are close paraphrase, because the fetch tool summarises); **I have not re-read the pages myself.** Arithmetic marked "worked here" is ours.

## A. Placement
1. **"A question to start with"** (new): before "The question".
2. **"A story: how a novel started it"** (new): after the ESO picture (end of "Where the idea comes from").
3. **"Real clocks, real differences"** (new, with a four-row table and two worked calculations): after the GPS picture, before "What you will do".
4. **Links** (new): added to "Want to know more?" (section D).

## B. The wording

### 1. A question to start with (before "The question")
> **Start with a strange fact.** You are travelling in time right now. Not backwards, and not in a machine: you are moving forward, one second every second, like everyone else. So the real question is not "can we move in time?" It is "can anyone move through it at a *different* rate from everyone else, or turn round and go the other way?"
>
> The first half of that has already been answered by experiment, with clocks you could hold in your hand. The second half has not. This page keeps the two apart: what has been measured, and what exists only in the mathematics.

### 2. A story: how a novel started it (after the ESO picture)
> **A novel asked for a scientific shortcut.** In the early 1980s the astronomer Carl Sagan was writing a novel, *Contact* (1985), and wanted his heroine to cross huge distances. He asked the physicist Kip Thorne at Caltech whether a black hole would do it. Thorne told him no, and suggested a wormhole instead (Princeton Alumni Weekly; Linda Hall Library).
>
> That conversation gave physicists a new thing to calculate: a wormhole that a person could cross. A few years later, in 1988, Thorne and two colleagues, Michael Morris and Ulvi Yurtsever, published the paper this page draws: what else could such a wormhole do, if its two mouths were treated like the twins? The question was asked as mathematics. It was not a plan for a machine.
>
> *Where this comes from:* two secondary sources (a university alumni magazine and a library's history-of-science page). **We did not find a Caltech page that says the novel led to the 1988 paper, so the page says only that the conversation happened and that the 1988 paper came a few years later, not that one caused the other.**

### 3. Real clocks, real differences (after the GPS picture)
> **Forward time travel is real, and very small.** Nobody has yet been sent into the future by a lot. But clocks have been sent into the future by a *little*, and measured:
>
> | Where | What was found | Source |
> |---|---|---|
> | **Airliners, 1971** | Hafele and Keating flew four caesium atomic clocks round the world, once east and once west, and compared them with clocks at the US Naval Observatory. The eastward clocks lost 59 ± 10 billionths of a second; the westward clocks gained 273 ± 7 billionths. Relativity had predicted a loss of 40 ± 23 and a gain of 275 ± 21. | US Navy / USNO 50th-anniversary article; NIST |
> | **The International Space Station** | After six months at about 28,800 km/h, the astronauts return 0.007 seconds "younger" than if they had stayed on the ground. | ESA, "Timing is everything" |
> | **Two clocks one foot apart** | NIST put two aluminium atomic clocks 33 cm apart in height. The higher clock ran slightly faster, as predicted. Over a 79-year lifetime the gap would be about 90 billionths of a second. | NIST, 2010 |
> | **GPS satellites** | Without correction, GPS clocks would run about 38 millionths of a second a day too fast compared with clocks on the ground. | NIST |
>
> **What the table tells us.**
> - **What it is:** four real measurements or official figures, from very different clocks.
> - **What it means:** moving fast makes a clock run slow, and being higher up (less gravity) makes it run fast. The two effects are real and have been measured. A satellite has both; GPS's 38 millionths of a second is the *net* of them (NIST: about 7 millionths slow from speed, 45 millionths fast from height).
> - **Why it matters:** these differences are tiny, far too small for anyone to notice. Yet satellites depend on them. **Worked here:** light covers about 300,000 km every second, so in 38 millionths of a second it covers 300,000 × 0.000038 = about 11 km. A GPS receiver works out where you are from signal timing, so an uncorrected clock would put you about 11 km wrong after one day (Ashby, *Physics Today*, reaches the same size). Over a year the clock would have run ahead by 38 millionths × 365 = about 0.014 seconds.
>
> So the first half of the strange fact is settled: **a clock that moves or sits higher really ends up in the future of one that does not**. Everyday speeds make the gap tiny. **How big could the gap be, and could it ever be turned into something stronger than "a little into the future"? That is what the rest of this page asks.**

### 4. A line for "Some new words" (used in Stage 2's box)
- **Atomic clock:** a clock that keeps time by counting the extremely regular vibrations of atoms. **Our own plain summary; the helper agent read no source page for this definition, and it is to be sourced in Stage 2.**
- **Microsecond** (a millionth of a second) and **nanosecond** (a billionth of a second): the units in the table above.

## C. §12, §14 and sources check
- **Nothing here gives either answer.** No 0.8c case, no "6 years", no offset of 4, no yes or no for "get back before they left", and no mention of Hawking's conjecture. The 0.007 s, 38 µs and 59/273 ns figures are real measurements at everyday speeds and are *not* the page's 0.8c case.
- **Settled and Open stay apart:** the table is entirely Settled (the future); the story is history, not a claim about the past.
- **No traveller or portal picture is added** (Decision 9).
- **Dropped because it could not be verified:** Gödel's 1949 paper as a birthday gift for Einstein and Einstein's reaction ("disturbed me"); the Caltech chain novel → 1988 paper; any official figure for a mountain-versus-sea clock (only a prediction and a planned experiment exist); Hafele–Keating's numbers from the original *Science* paper (403; the numbers come from the Navy article).
- **Two sources are not official-government:** Princeton Alumni Weekly and the Linda Hall Library; Ashby's article is from *Physics Today* (AIP), not a government page. ESA gives 39 µs a day for GPS where NIST gives 38 (counted differently); the page uses NIST's.
- **Not checked:** I did not re-read any page. The agent's fetch tool returns summaries, not exact text.

## D. Links to add to "Want to know more?" (before Part 1)
1. ESA, "Timing is everything" (esa.int/ESA_Multimedia/Images/2019/02/Timing_is_everything): the astronauts' 0.007 seconds and the station's speed.
2. NIST, "Putting Einstein to the test" (nist.gov/atomic-clocks/a-powerful-tool-for-science/putting-einstein-test): why GPS clocks differ by 38 millionths of a second a day.
3. NIST, "Putting Einstein to the test with the world's most accurate clocks" (blog) (nist.gov/blogs/taking-measure/putting-einstein-test-worlds-most-accurate-clocks): the airliner flights and the clock tests that followed.
4. NIST 2010 news, "Pair of aluminum atomic clocks reveal Einstein's relativity at a personal scale": two clocks one foot apart.
5. US Navy / USNO 50th-anniversary article on Hafele and Keating (dvidshub.net/news/printable/407785): the numbers from the flights.
6. Physics Today, Ashby, "Relativity and the Global Positioning System" (physicstoday.aip.org/features/relativity-and-the-global-positioning-system): the 11 km figure.
7. Princeton Alumni Weekly, "Physicist to Hollywood" (paw.princeton.edu/article/physicist-hollywood) and the Linda Hall Library's Kip Thorne page: the Sagan story.

**Held until after the run (they contain or lead to the answers):** the Stanford Encyclopedia of Philosophy "Time Travel and Modern Physics" (plato.stanford.edu/entries/Time-travel-phys/: it defines closed timelike curves, cites Gödel 1949 and says none has been observed; it also discusses chronology protection) and Thorne's own Caltech biography page. Each link would be re-opened and read by me before the wording is final.

## E. Decisions for the owner (defaults in brackets)
1. **Add all three blocks** (a starting question, the *Contact* story, "Real clocks, real differences" with its table)? [Yes.] Alternative: only block 3.
2. **The *Contact* story** rests on secondary sources and I say so on the page. Keep it, with that note? [Yes.] Alternative: drop it.
3. **The table's closing question** ("How big could the gap be...?") stays neutral and gives no answer. Approve? [Yes.]
4. **Links 1 to 7** before Part 1, and the SEP and Thorne's page after the run? [Yes.]
5. **Do I re-read the seven pages myself** before building, instead of relying on the helper's report? [Yes.]
6. **Any other topic you want in the introduction?** For example the grandfather paradox (kept for the tutor, Decision 7), or Gödel's universe (named only now).

---

# Stage 1b, revision 2 (owner's answers, 2026-12-03: decisions 1 to 5 "all defaults"; decision 6: "include the two examples in the intro" = Gödel's universe and the grandfather paradox)
Status: **DRAFT for the owner's approval. Nothing is built.** Blocks 1 and 3 and the table above stand as drafted. Block 2 (the *Contact* story) is **replaced** below, because my re-read of the pages differs from the helper's first report. Two new blocks are added: **4 (Gödel's universe)** and **5 (the grandfather paradox)**.

## What my re-read of the sources changed (helper agents fetched the pages again on 2026-12-03; fetch tools return summaries, so quotes are close paraphrase)
- **ESA, NIST (three pages), the Navy/USNO article:** every figure in the table was confirmed on its page (0.007 s and 28,800 km/h; 7 + 45 → 38 µs a day; 33 cm and 90 billionths of a second over 79 years; 59 ± 10 and 273 ± 7 ns against predictions of 40 ± 23 and 275 ± 21). The 59/273 numbers appear **only** on the Navy page; NIST's blog says only "within the margin of error". **The NIST blog (25 Feb 2026) is the page that says an uncorrected 38 µs a day would make GPS signals "useless".**
- **Physics Today (Ashby, 1 May 2002):** "more than 11 km" in one day is confirmed. It gives the offset as a fraction (4.4645 parts in ten billion), **not** in microseconds; so the 38 µs figure comes from NIST and the 11 km from Ashby. They agree with our own arithmetic (300,000 km/s × 0.000038 s ≈ 11 km).
- **Sagan and Thorne:** both pages confirm the conversation but are **less specific than my first draft**. Princeton Alumni Weekly says Sagan "ran the idea past" Thorne of a character crossing galaxies through a black hole, and Thorne said use a wormhole. The Linda Hall page says Sagan "wrote to him" about scientists sent into a black hole, that a black hole would rip travellers apart but a wormhole "might do the job", and that Sagan "revised his book accordingly" (early 1980s; the novel is 1985). **Neither page mentions the 1988 paper.** My earlier "asked whether a black hole would do it" is replaced.
- **Stanford Encyclopedia of Philosophy ("Time Travel and Modern Physics", revised 6 March 2023; the last ~26,000 characters came as a summary only):** it **cautions that observations tell us "very little" about whether closed timelike curves exist**, so "none has been seen" is true but weak evidence (see Decision H). It does not call the grandfather paradox solved or unsolved.

## Block 2, replaced: A novel asked for a shortcut (after the ESO picture)
> **A novel asked for a shortcut.** In the early 1980s the astronomer Carl Sagan was writing a novel, *Contact* (published 1985). He wanted a character to cross huge distances, and he took the idea of a black hole to the physicist Kip Thorne. Thorne said a black hole would tear a traveller apart, but that a wormhole "might do the job". Sagan changed his book (Linda Hall Library; Princeton Alumni Weekly).
>
> That exchange gave physicists a question worth calculating: what would it take for a person to cross a wormhole? In 1988 Thorne and two colleagues, Michael Morris and Ulvi Yurtsever, published the paper this page draws, which asks what else such a wormhole could do if its two mouths were treated like the twins. It was asked as mathematics, not as a plan for a machine.
>
> *Where this comes from:* two secondary sources (a university alumni magazine and a library's history-of-science page). **Neither says that the novel led to the 1988 paper, so the page says only that the conversation happened and that the paper came a few years later.**

## Block 4 (new): Gödel's universe, one way to make a loop in time (before "A novel asked for a shortcut", after the ESO picture)
> **A universe that spins.** In 1949 the mathematician Kurt Gödel found a surprising answer to Einstein's equations: a model of a universe in which all the matter is rotating. Its spacetime has paths that loop back to their own past.
>
> You met light cones in the Spacetime Geometry chapter: at every moment, the cone of everything light could reach from there. In Gödel's model the rotating matter makes the cones **tilt**. The Stanford Encyclopedia of Philosophy says such tilting can produce closed timelike curves, and that in Gödel's spacetime one passes through every point. The tilt means a path that always goes forward in the traveller's own time can still come round to where it began, at an earlier moment.
>
> **A comparison of our own (not from a source):** think of a whirlpool in a river. A leaf on its surface keeps moving downstream along the water, yet the flow carries it round in a circle. Gödel's rotation does something like that to the cones.
>
> **What the model is not.** It is a model, drawn to show what Einstein's equations *allow*. The same entry says the loops in Gödel's spacetime are not free-falling paths, so following one would need a traveller to keep accelerating, and published fuel calculations "should discourage any would-be time travelers". It does not say our universe is built like this, and **this page does not either**. This experiment draws the other idea, the wormhole, because it needs only the clock arithmetic you already know.
>
> *Where this comes from:* the Stanford Encyclopedia of Philosophy, "Time Travel and Modern Physics" (read as above: **most of the page was read word for word, but not its last section**). The whirlpool comparison is ours.

## Block 5 (new): the grandfather paradox (after "A universe that spins", before "What is known today")
> **The puzzle everyone asks about.** If a path back in time existed, people would ask: *what if you went back and stopped your own grandfather from having children?* Then you would never have been born, so you could not have gone back. This is called the **grandfather paradox**. The Stanford Encyclopedia of Philosophy states it as: you "kill your grandfather, thereby preventing your own existence".
>
> **What physicists say about it.** In some simple model worlds the equations allow a consistent story, and in a consistent story something always makes the attempt fail: a jammed pistol, a second event nobody planned. The same entry says that a closer analysis of these paradoxes "largely reversed" the old view that any such path must be thrown out. It also says the story can often be completed in many different ways, and it does not claim the puzzle is solved.
>
> **What this page does and does not do.** It does **not** say that a path back in time exists, and it does not resolve the grandfather paradox. Prediction 2 asks only whether the page's **model** contains such a path. The paradox is only something people ask *if* one did.
>
> *Where this comes from:* the Stanford Encyclopedia of Philosophy (the quoted statement and the summary of the physicists' view were read in the part read word for word; the entry's closing section, which sums up what is left of the paradox, came only as a summary and is **not** used).

## Checks and flags
- **§12 (the main risk).** Block 5 speaks about *if* a path existed, which could hint at Prediction 2's answer (whether the model has one). I wrote it conditionally and said so on the page ("it does **not** say that a path exists"). **Decision G** lets you choose a safer placement.
- **Decision 7 of the specification** says the paradox is "named and described as an unresolved puzzle; no resolution taught". Block 5 names it and reports what the source says (a consistent story exists in model worlds). It teaches no resolution (many-worlds, self-consistency, Novikov), and says only that physicists' view has shifted. Decision 7 is **not changed**; **tutor point 6** (which says "no one has settled it") rests on the same unread-in-full summary, and the SEP entry says neither "solved" nor "unsolved". I would reword it only in Stage 3, with your approval.
- **Gödel:** the SEP text I could confirm says: tilting cones from rotating matter; closed curves through every point; the loops need acceleration; fuel calculations discourage. It gives no figure for the universe's rotation and I give none (spec Open item e).
- **Neither new block gives a prediction's answer**, mentions Hawking's conjecture, or draws a traveller. The page already says "Gödel 1949" in "Where the idea comes from"; Block 4 expands that paragraph without changing it.
- **Sources not official government:** SEP, Princeton Alumni Weekly, Linda Hall Library, *Physics Today*. I did not find a NASA or ESA page on either topic (§29 rule 3(c) applies; the page already says so).
- **Not checked:** I have not read any page myself; helper agents did, twice. The SEP entry's last ~26,000 characters (including its conclusions) reached only as a summary; nothing from them is used.

## New decisions for the owner (defaults in brackets)
- **F. Block order** in the introduction: starting question → the question → everyday picture → words → *where the idea comes from* → ESO picture → **A universe that spins** → **A novel asked for a shortcut** → **The puzzle everyone asks about** → what is known today → GPS picture → **Real clocks, real differences** → what you will do. [Yes.]
- **G. The grandfather paradox and §12.** Keep block 5 in the introduction, worded conditionally as drafted? [Yes, per your answer to 6.] Alternative: put it in the introduction only as a one-line pointer ("a famous puzzle, which the tutor takes up after your run") and keep the text for the tutor.
- **H. "No path back in time has ever been seen".** The page says this in several places. The SEP entry warns that observations tell us very little about it. Keep the sentence but add one line in "What is known today": "Seeing none does not prove none can exist: what we can observe tells us very little about the shape of spacetime as a whole (Stanford Encyclopedia of Philosophy)." [Yes.]
- **I. Links (before Part 1):** the seven agreed links plus the Stanford Encyclopedia entry as an eighth, now that the introduction rests on it. [Yes.] (This changes my earlier plan to hold the SEP until after the run; the entry's closing sections are not read in full, and it mentions chronology protection in one sentence: confirm you accept that.)

---

# Stage 2: the "Words and formulas" box, the links and the results' sources line (G3, G4, G8)
Date: 2026-12-03 | Status: **DRAFT for the owner's approval. Nothing is built.** Stage 1 and 1b are built, checked in Chrome and **approved by the owner on 2026-12-03 ("approved"); not committed, because a commit was not asked for (CLAUDE.md §28.5), and the specification is not yet updated.** Sources below were read by a helper agent on 2026-12-03 (its fetch tool returns summaries; I read no page myself).

## 1. What the helper could and could not read (decides what may be linked)
| Item | Result | Consequence |
|---|---|---|
| NIST "How Do You Measure a Second?" (caesium atoms absorb microwaves at 9,192,631,770 cycles a second, which defines the second) | Read | Plain page for **atomic clock** and **second**: **link** |
| NASA Science, "10 Things Einstein Got Right" (updated March 2025: fast clocks run slow, clocks in weaker gravity run fast, GPS clocks run ahead by millionths of a second a day) | Read; plain to technical | **Link** (one more plain page on clocks) |
| NASA Space Place "Is Time Travel Possible?" and NIST "Putting Einstein to the Test" | Read (already linked) | Also serve as the plain pages for **time dilation** |
| NIST "Beams of Atoms: the first atomic clocks"; NPL "second (s)"; NIST SI Units – Time | Read; plain to technical | Not linked (the NIST page above covers it); NPL's wording is formal |
| Plain official page for **light cone / spacetime diagram** | **None found** (search limited to NASA, ESA and similar returned only arXiv and NTRS papers) | **§29 rule 3(c) gap**, searched 2026-12-03 |
| Plain official page for the **twin paradox** | **None found** (only NASA's Twins Study, which is biology) | **Rule 3(c) gap** |
| Plain official definition of **microsecond / nanosecond** | **None found** | The page defines them itself (a millionth and a billionth of a second: general knowledge, not sourced). **Rule 3(c) gap** |
| Hafele and Keating, *Science* 177 (1972) 166 and 168 | Science pages: 403. PubMed pages: cookie wall; only a PubMed search listing came back (PMID 17779917 and 17779918; its summary says "directionally dependent time differences... in good agreement with predictions") | **Not linked** (no page that shows the paper was read). The figures come from the Navy article and NIST |
| Gödel 1949, *Rev. Mod. Phys.* 21, 447 (APS record page: title, volume, issue; **no abstract**) | Read as a record only | Candidate for the after-run papers list, labelled "record page only, no abstract shown"; **I will open it in Chrome before building** |
| Hawking 1992, *Phys. Rev. D* 46, 603 | APS, ADS, DOI: 403 or empty. INSPIRE's data record was read: its abstract says the averaged weak energy condition "must be violated on the Cauchy horizon" and "the laws of physics do not allow the appearance of closed timelike curves". INSPIRE's human page is a JavaScript page that the helper could not read | Stays **not linked** unless I confirm in Chrome that `inspirehep.net/literature/319817` shows the record to a person |
| arXiv hep-th/9202090 | **Is Visser's commentary, not Hawking's paper** (already correct on the page) | No change |

## 2. The "Words and formulas" box (G3): a collapsed box above Part 1, below "Want to know more?"
**Closed at first.** Label: **Words and formulas.** Two parts; **the second part appears only after Run has finished** (§12).

### Part A: words (shown from the start)
- **Time dilation:** a moving clock counts fewer ticks than a clock that stays still. A clock higher up, where gravity is weaker, counts more. Both are real and measured (NIST; NASA).
- **Atomic clock:** a clock that keeps time by counting the very regular "quantum jumps" of atoms. In a caesium clock, atoms absorb microwaves of one exact frequency, and **9,192,631,770 cycles of it make one second** (NIST).
- **Caesium (cesium):** the metal whose atoms most atomic clocks use. The spelling "cesium" is American.
- **Microsecond** and **nanosecond:** a millionth of a second (0.000001 s) and a billionth of a second (0.000000001 s). Light travels about 300 metres in a microsecond and about 30 centimetres in a nanosecond. *(Our own arithmetic: 300,000 km a second ÷ 1,000,000 = 0.3 km; ÷ 1,000,000,000 = 0.3 m.)*
- **Spacetime diagram:** a drawing with space across and time up, so that a journey becomes a line. This page's Pictures 2 and 3 are spacetime diagrams.
- **Worldline:** the line a thing leaves on a spacetime diagram as it goes through time. A clock that stays still makes a straight line going up.
- **Light cone:** (as the introduction defines it) the events that light, or anything slower, could reach from one event.
- **Closed timelike curve:** (as the introduction defines it) a path that always goes forward in your own time and still returns to an earlier moment.
- **Offset:** the gap between two clocks that started equal and have been on different journeys.
- **Wormhole, mouth and throat:** (as the introduction defines them) a possible tunnel with two openings, the mouths, and a narrow middle, the throat.
- **Negative energy:** the odd kind of energy a stable throat would need (Experiment 1).
- **Light-year and light-travel time:** as the introduction defines them.
- **Gödel's universe:** a 1949 model of a spinning universe in which light cones tilt; one of the two ideas this page names, the other being the wormhole.
- **Grandfather paradox:** the puzzle that if you went back and stopped your own grandfather having children, you could not have been born to go back.
- **Model** and **idealisation:** a simplified version of the real thing, with some details left out on purpose, so that the main idea stands out. Every picture here is one.
- *Held until after the run (they name what the page is asking about):* **chronology protection** (a conjecture, named in the tutor and the papers list); and the formulas below.

A line added to the introduction, after "Words you will need": "**Some new words** in the introduction and in the box below: time dilation, atomic clock, microsecond, nanosecond, spacetime diagram, worldline, Gödel's universe, grandfather paradox, model." *(Stage 1b used "atomic clock", "caesium", "billionths" and "millionths" before this box existed; the box now defines them.)*

### Part B: formulas shown from the start
> **Speed as a fraction of light.** β = v ÷ c, the speed v as a fraction of the speed of light c. A speed of 0.5 c is half the speed of light, and β = 0.5.
> **Light-travel time.** Time = distance ÷ speed. Light takes 1 year to cross 1 light-year.
> **A prefix.** A millionth of a second times 300,000 km a second is 0.3 km, as in the introduction's GPS example.
> (The formulas for B's clock, the offset and the closed path appear after the run.)

### Part C: formulas shown only after Run has finished (each number from `exampleSteps()` and `tutorFigures()`, never typed in)
> **Moving clock.** A moving clock counts k times as many years as a clock that stays still, where k = √(1 − β²). *Worked example from this page's run:* β = 0.8, β² = 0.64, 1 − 0.64 = 0.36, k = 0.6.
> **B's clock.** B's years = T × k = 10 × 0.6 = **6 years**.
> **The offset.** Δ = T − T × k = T (1 − k) = 10 − 6 = **4 years**.
> **The closed-path test.** A path back exists in this model when **Δ > d ÷ c**. Here 4 years > 1 year. *Daily-life comparison (our own):* a border between two time zones an hour apart. Fly west for 30 minutes and you land with the local clock reading 30 minutes *earlier* than when you took off. That is only a change of label. The tunnel here is the same kind of jump, but of years, and the clocks at the mouths really differ by that much.
> **Time gained, at best.** Δ − d ÷ c = 4 − 1 = **3 years** earlier.
> **Smallest speed for a path back** (with T = 10 years and 1 light-year): about **0.436 c** (the speed at which Δ = 1 year).
> *All of these are the page's model. None is a measurement of a wormhole; none has been seen.*

## 3. Links (G4)
**Before Part 1**, added to "Want to know more?" after the existing items:
1. **NIST, "How Do You Measure a Second?"**: how an atomic clock uses caesium atoms, and why 9,192,631,770 cycles make one second. A plain page.
2. **NASA Science, "10 Things Einstein Got Right"**: a short list, including why clocks run slow when moving and fast when higher up, and how GPS clocks run ahead by millionths of a second a day. Plain to technical (a high-school level page).

**After the run**, in the papers list: **Gödel 1949** (the APS record page, with a note that it shows only the title and volume: *to be confirmed in Chrome*), and **Hafele and Keating 1972** *named, not linked*: "the journal's pages refused our check on 2026-12-03, so the figures in the introduction come from the US Navy's article and NIST."

**The §29 rule 3(c) note** (the existing line under the list, extended). Replace: "NASA's Cosmicopia page touches on time travel and wormholes, but no plain NASA or ESA page was found that explains closed timelike curves or a wormhole used as a time machine, so this page explains those in its own words." with:
> "NASA's Cosmicopia page touches on time travel and wormholes, but we found no plain NASA or ESA page that explains closed timelike curves, a wormhole used as a time machine, light cones and spacetime diagrams, or the twin paradox, so this page explains those in its own words. We also found no plain official page that defines a microsecond or a nanosecond, so the box defines them. (Searched on 3 December 2026.)"

## 4. The results' sources line (G8)
Now (`TimeTravelResults.tsx:67`): "The numbers come from this page's own calculation and from search results and summaries. NASA's Space Place page was read. No paper was read in full."
Proposed:
> "The numbers in the tables come from this page's own calculation. The real measurements in the introduction come from the pages linked there (ESA, NIST, the US Navy and NASA), which were read by a helper and not by the author in full detail. NASA's Space Place page was read. **No paper was read in full.**" 

*(Stage 3 will read the 1988 paper if it can be fetched, and this line will be updated again then.)*

## 5. Tests and files (for the Stage 2 build, after approval)
- **Files:** a new `TimeTravelWordsBox.tsx`; `TimeTravelExperiment.tsx` (box above Part 1, links, the extended rule-3(c) note, the "Some new words" line); `TimeTravelResults.tsx` (the sources line); the physics module gets any missing formula inputs as small tested functions (the box's numbers are from `exampleSteps()` and `tutorFigures()`, which exist; `smallestSpeed` exists).
- **Render tests:** the box is collapsed at rest; Part A is present; the formulas for B's clock, the offset and the closed path are **absent before Run and present after**; none of 6, 4, 3 years or 0.436 appears before Run; the two new links are before Part 1; the rule-3(c) note names the four gaps; the results line is updated.
- **Browser check:** open and close the box, run, and see the second part appear; narrow width.
- **Not changed:** the physics, predictions, pictures, tables, tutor and Stage 1/1b wording.

## 6. Decisions for the owner (defaults in brackets)
1. **Words box:** the entries above, including the three held-back items? [Yes.]
2. **The time-zone comparison** in the closed-path formula is **our own** (no source, like the tutor's existing time-zone comparison). Keep it, labelled as our own? [Yes.]
3. **Two new links** before Part 1 (NIST second; NASA "10 Things")? [Yes.]
4. **Hafele and Keating:** named, not linked, with the reason on the page? [Yes.]
5. **Gödel 1949 (APS record page) and Hawking (INSPIRE record):** I open both in Chrome before building; link only a page that shows the right record to a person. [Yes.]
6. **The microsecond and nanosecond definitions** are general knowledge with no official page to cite (a 3(c) gap, stated on the page). Accept? [Yes.]
7. **The results' sources line** as proposed? [Yes.]
8. **Commit Stage 1, 1b and the audit docs now?** I did not, because you did not ask. [Ask me when you want it; I would make one interface commit and one docs commit, with the specification updated only when the whole pass is done, as for Evidence 1.]

---

# Stage 3: reading the 1988 paper, two new tutor points and a field guide (G6, G7, G10)
Date: 2026-12-03 | Status: **DRAFT for the owner's approval. Nothing is built.** Stage 2 is built, checked in Chrome and **approved by the owner ("all defaults", 2026-12-03)**; the Stage 1, 1b and 2 work is **not committed** (a commit has not been asked for) and the specification is **not updated**.

## 1. What reading the 1988 paper showed (the page's most important source finding)
**How it was read.** The Caltech record (`authors.library.caltech.edu/9262/`) links a 4-page PDF that is **scanned images**. A helper OCR'd the four pages locally; **I checked the key passages myself in the OCR text** (p. 1447, the set-up and the sentence about going backward; p. 1448, the Cauchy horizon; a search for "Jupiter" returns nothing). Figures 1 and 2 are drawings and were **not read**, and some equations came out garbled, so equations are quoted nowhere.

| Open item of the specification | What the paper says | Verdict |
|---|---|---|
| **(b) Sign of the tunnel link** (entering B exits A earlier) | "the left mouth remains at rest while the right mouth accelerates to near-light speed, then reverses its motion and returns to its original location... This motion causes the right mouth to 'age' less than the left as seen from the exterior. Consequently... by traversing the wormhole from right mouth to left, one can travel backward in time" (p. 1447) | **Closed for the direction.** The moved mouth is the younger one, and passing through from it to the other mouth goes backward in time: this page's B (moved) to A (stayed). The paper does not give the "equal clock readings" bookkeeping in numbers, which stays this page's arithmetic. |
| **(a) The closed-path rule** (Δ must exceed the outside light-travel time d ÷ c) | **No formula and no such condition anywhere in the paper.** It says only that "at late times" traversal gives a closed timelike curve. | **Not closed, and now known to be this page's own working.** The rule follows from simple arithmetic (leave B at t, come out of A at t − Δ, run outside, arrive at t − Δ + d ÷ c, which is before t when Δ > d ÷ c), and the earlier "search summary" quote (distance less than the time shift) **remains unverified at any source I read.** The page must say so. |
| **(c) The effect of acceleration and turn-around on the offset** | The paper's metric includes the moving mouth's acceleration and a condition that keeps the throat's size nearly constant, but it gives **no number for how acceleration changes the time shift.** | **Stays open.** The page already says the turn-around is left out. |
| **(d) "The earliest moment is when the machine was made"** (tutor point 5, marked as our own) | "The region of spacetime containing closed timelike curves is separated from that without such curves by a Cauchy horizon" (p. 1448); the horizon is generated by one closed null path through the throat. | **Partly supported:** closed paths exist only after a boundary. It does **not** say "no earlier than the moment the gap first exceeded the light-travel time" in those words. Tutor point 5 stays marked as our reading, with one added sentence. |
| **Energy** | "the wormhole's stress-energy tensor must violate the averaged weak energy condition"; and if quantum field theory forbade that, "one could rule out advanced civilizations maintaining traversible wormholes". It leaves the question open. | Matches the page and Experiment 1. |
| **"About one Jupiter" (Evidence 1's specification, Open (a))** | **Not in this paper.** It gives the mass only in geometric units (M equal to r0). | **Flag for Evidence 1 only. I have changed nothing there.** |

Other sources read (helpers, 2026-12-03):
- **Stanford Encyclopedia of Philosophy, "Time Travel and Modern Physics"** (Smeenk, Arntzenius and Maudlin; first published 2000, substantive revision 6 March 2023): **now read word for word to the end.** Section 10: what remains of the grandfather paradox is that some model worlds are "overconstrained" and others "underconstrained"; whether realistic models are one or the other is "as yet unclear"; "neither directly rules out the possibility of time travel"; "it does not follow that time travel is physically possible"; "The only serious proof of the possibility of time travel would be a demonstration of its actuality." Section 9 (Deutsch): quantum mechanics can give a consistent story for any starting state, but "one does not obtain genuine time travel in Deutsch's account": "no system travels to an earlier time in the same world" (the cost is a many-worlds picture).
- **Kim and Thorne 1991** (the quantum build-up at the Cauchy horizon): only a tool's paraphrase of an INSPIRE record was read, and **it conflicts with Thorne's own Caltech biography page** on whether the mechanism prevents closed curves. **I use neither and say nothing about their verdict.** (Open.)
- **Hawking 1992** (INSPIRE abstract) and **Visser 1993** (arXiv abstract) are as in Stage 2; Luminet 2021, the 2024 and 2025 papers and the 2026 quantum-hardware paper are as already on the page (abstracts only).

## 2. A change to approved tutor wording (needs your decision, Decision L1)
The existing **point 8** ends: "...the model is this page's reading of summaries of the 1988 paper and its abstract, and no paper was read in full." That is no longer true: the 1988 paper has now been read. Proposed replacement of that last sentence only:
> "The numbers here are exact for the model. The 1988 paper describes the same set-up: one mouth is sent out to near the speed of light and brought back, so that it ages less, and going through from that mouth to the other would be a path back in time. **The paper does not give the rule this page uses, that the gap between the clocks must be longer than the light-travel time outside; that rule is this page's own working.** The papers and pages in the lists were read in part, as the lists say."

And the existing **point 5**'s closing bracket "(This is this page's own reading of the model; it was not checked at a source.)" becomes:
> "(This is this page's own reading of the model. The 1988 paper says only that the region with paths back in time is separated from the rest by a boundary called a Cauchy horizon; it does not give this argument in these words.)"

## 3. Two new tutor points, appended after point 8 (Decision L2)
> **9. What the 1988 paper says, step by step.** (1) Take a wormhole whose two mouths start side by side. (2) Leave the left mouth at rest. Send the right mouth out to near the speed of light, turn it round and bring it back. (3) "This motion causes the right mouth to 'age' less than the left." That is the twins again. (4) "Consequently, at late times by traversing the wormhole from right mouth to left, one can travel backward in time." That is the page's mouth B and mouth A: going through from the mouth that moved leads to the other mouth's earlier time. The paper adds that the energy of its wormhole would have to break a condition called the averaged weak energy condition, and it leaves open whether quantum physics forbids that. **What the paper does not do:** it gives no formula for how long the trip must be, and it does not give the rule that the gap must beat the light-travel time. (Source: Morris, Thorne and Yurtsever, Physical Review Letters 61, 1446 (1988), read on 3 December 2026 from the four scanned pages; its two figures could not be read.)
>
> **10. What is left of the grandfather paradox.** The Stanford Encyclopedia of Philosophy sums it up this way. In some model worlds the equations give a consistent story: something always stops you. Whether realistic models are like that is "as yet unclear". None of this rules time travel in or out: it "does not follow that time travel is physically possible", and "the only serious proof of the possibility of time travel would be a demonstration of its actuality". So the puzzle shows only that a story with a path back can be told without contradiction in some models. It says nothing about whether nature allows one.

## 4. Physics module: one new function and its tests (Decision L3)
The field guide's slider uses `timeForOffsetToReach(beta, offset)`, which exists and is tested (0.8 c, 1 year → 2.5 years). **New:** `buildUpTimeFigures(beta)` for the slider: years the moving mouth needs before the gap reaches 1 light-year's worth of light-travel time, and the same in plain words; a range constant (0.1 c to 0.99 c). **Tests:** 0.8 c → 2.5 years; 0.5 c → 1 ÷ (1 − √0.75) ≈ 7.46 years; 0.1 c → about 199.5 years; 0.99 c → about 1.164 years; the time falls as speed rises; speed 0 and 1 are rejected. Two deliberate breaks, as for the other stages. **No existing function changes.**

## 5. The field guide after the tutor's explanation (a `TimeTravelFieldGuide.tsx`, opens after the explanation only)
Heading: **Field guide: the evidence and the imagination.** Seven sections, each with its links beside it, a source note at the end, and no new pictures (**no picture with a checked licence was found for these topics; Decision L5**). Drafts:

### 1. What the 1988 paper does and does not say
The same four steps as tutor point 9, with a plain list of **what is not in the paper** (no formula for the trip length, no rule comparing the gap with the light-travel time, no mass in kilograms, no number for the effect of the turn-around). Links: **Morris, Thorne and Yurtsever (Caltech record)**; **Princeton Alumni Weekly** and the **Linda Hall Library** for the story of the novel.

### 2. Try it: how long must the moving mouth travel? (the slider)
> **Your own trial values.** Slide the speed of the moving mouth. With the mouths 1 light-year apart, the page works out how many years the mouth must travel before the gap between the clocks has grown to 1 year, the least that a path back needs.
> At 0.8 c: 2.5 years. At 0.1 c: about 199.5 years, about two centuries.
> **What it means:** the faster the mouth goes, the sooner the gap beats the light-travel time. A slow mouth would need a very long wait.
> **Why it matters:** a path back in this model does not appear at the moment of the first push: it appears only when the gap has grown long enough. This is this page's own arithmetic from the twin formula (the offset builds up at a steady rate, the turn-around left out). The 1988 paper does not give it.
Source note: **our own arithmetic, not from a source.** The slider changes only this panel; the page's real pictures and tables do not change.

### 3. Gödel's spinning universe
More of section 3 of the Stanford entry in plain steps (a model of a universe in which matter rotates; light cones tilt; closed paths pass through every point; following one needs a traveller to keep accelerating; fuel calculations discourage it; the entry does not say our universe is like this). **Not added:** any number for the universe's rotation (spec Open (e)). Links: **Gödel 1949 (APS record)** and the **Stanford Encyclopedia entry**.

### 4. What might stop a time machine
A short, honest table of who says what: **Hawking 1992** (abstract: the laws of physics do not allow closed timelike curves to appear); **Visser 1993** (in the model problems he studies, back-reaction supports Hawking's conjecture); **Luminet's 2021 survey** (no general protection mechanism is currently known); **Bunyaratavej, Burikham and Senjaya 2024** and **Park and Maeda 2025** (the conjecture holds in two particular black-hole models); **the Stanford entry** ("several partial results that do not fully settle the question"). **Not stated:** Kim and Thorne's verdict, because the two sources I could read disagree (Open). A line: "A conjecture argued for, supported in some models, unproved in general."

### 5. Quantum mechanics and the loop
The Stanford entry's section 9 in plain words (Deutsch's approach gives a consistent story for any starting state, but a traveller ends in a different "world" and does not reach an earlier time in the same world), and the **2026 quantum-hardware paper** (a circuit that simulates that mathematics on IBM hardware; it simulates the mathematics and travels nowhere). Links: the Stanford entry and the **Morapakula and Ikeda paper**.

### 6. How to read a time-travel headline (our own checklist, labelled as ours)
1. **Forward or backward?** Forward is measured (the table in the introduction). Backward has never been seen.
2. **Is there a measurement or a model?** A calculation in a model is not an observation.
3. **Does it need a wormhole or negative energy?** None has been seen (Experiment 1).
4. **Does it say "closed timelike curve"?** Then it means a path back in time **in a model**.
5. **Is a quantum computer involved?** It simulates the mathematics; it does not travel (the 2026 paper).
6. **What would count as proof?** The Stanford entry: "a demonstration of its actuality".

### 7. Where next
Experiment 3 (adding speeds) and Experiment 4 (do fast muons live longer?) are settled tests of the same special relativity.

**Source note (printed at the end of the field guide).** Read word for word: the Stanford Encyclopedia of Philosophy entry (3 December 2026, by helpers); the 1988 paper (four scanned pages, OCR; figures not read). Read as abstracts only: Hawking (INSPIRE), Visser, Luminet, the 2024 and 2025 papers, the 2026 quantum paper. **Not read:** Gödel's paper, the body of any other paper, Kim and Thorne, the 1988 paper's figures. **Our own:** the slider's arithmetic, the headline checklist, the whirlpool and time-zone comparisons. **No plain official page** for closed timelike curves, light cones, spacetime diagrams or the twin paradox (§29 rule 3(c)).

## 6. Tests and files (for the Stage 3 build, after approval)
- **Files:** `timeTravel.ts` (+ tests), a new `TimeTravelFieldGuide.tsx`, edits to `TimeTravelTutor.tsx` (the two replacements and points 9 and 10) and `TimeTravelExperiment.tsx` (the guide after the tutor).
- **Render tests:** the guide is **absent before the explanation** and present after; the slider values equal the module's; the two replaced tutor passages and two new points are present; the field guide gives neither prediction's answer *before* the explanation (it is hidden); and the words "Kim", "Thorne's verdict" do not appear as a claim.
- **Browser check** (Chrome): through the tutor to the guide, the slider, narrow width.

## 7. Decisions for the owner (defaults in brackets)
- **L1.** Replace the last sentence of tutor point 8 and the closing bracket of point 5 as above (the 1988 paper was read; our closed-path rule is our own)? [Yes.]
- **L2.** Append tutor points 9 and 10 as drafted? [Yes.]
- **L3.** Add `buildUpTimeFigures` and its tests for the slider? [Yes.]
- **L4.** The field guide's seven sections as drafted, with the slider and the source note? [Yes.]
- **L5.** No new pictures in the field guide (none with a checked licence)? [Yes.] Alternative: reuse a picture from earlier in the page.
- **L6.** Kim and Thorne's verdict left out because the two sources I read disagree? [Yes.]
- **L7.** The "one Jupiter" finding is for Evidence 1 only: leave it, and tell you in the report? [Yes, and offer a separate fix later.]
- **L8.** After approval and the build, would you like the specification, `DEVELOPMENT-STATE.md` and a commit? [Only when you ask.]
