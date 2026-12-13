# Draft wording: Evidence and Imagination Experiment 3 (Can Speeds Simply Be Added?), re-audit
Date: 2026-12-13 | Status: **BUILT on 2026-12-13 after the owner's "all defaults" at the gap report, the source re-check and this draft, then "commit and update docs"; no physics change; interface `cace307`, records after.** Differences from this draft, as built: (1) Picture 2's source line and Table 1's note also changed ("four of its eight pages" and "read in part" became "with our own translation" and "read as page images"); (2) the field guide's Fermi "Go deeper" list and the Part 3 Fermi bullet say the paper was partly read; (3) tutor point 7 already said the page read Fizeau's and the 1964 paper as scans and a typed copy, so it is unchanged; (4) 10 new render tests (the draft said "new tests"). The original text follows. Written from the approved gap report (`03-reaudit-gap-report.md`) and the source re-check (`03-reaudit-source-recheck.md`), with the owner's "all defaults" at each (all six gap-report decisions and decisions A to E of the re-check on their defaults).

## Read this first
1. **Stays as approved:** the physics module's functions and constants, both predictions and their answers, the five stages, Pictures 1 to 3's drawings, Drawing A, the three tables' numbers, the Fermi all-sky picture, NASA's photon-race illustration (credit as NASA prints it, no licence claimed), the field guide's nine sections, and tutor points 1 to 3, 6 and 7, except where named below.
2. **New:** an opening hook (section 1).
3. **Corrections** from the source re-check (section 2): "Since 1983"; the two DOE descriptions; Fizeau's air test; the Fermi "0.9 s"; the rule's source; von Laue; Michelson and Morley's scan; "two beams"; the PS figure; Alvager's DOI; the pion's "theoretical doubts".
4. **Dates** (section 3): "as of December 2026" in five places, only where the check was made.
5. **Links** (section 4): three added after the run (OpenStax, the von Laue translation, LHAASO), one description corrected, the rule 3(c) note re-dated.
6. **No physics change, no new picture.** No new physics tests; render tests are updated for the changed strings (section 6).

## 1. The opening hook (new)
Placed first in the introduction, after the status line and before "The question". It gives neither prediction's answer: it does not say what 0.5 c with 0.5 c makes, and it does not say what a flash from a fast source does. It uses only what the page already says in "The question" and "Where the question comes from".

> **A sum you have used all your life.** Throw a ball forward from a moving car, and someone standing on the road sees the ball move at the car's speed plus your throw. Add the two numbers. You have done this sum, one way or another, for as long as you have thought about speed, and nobody has ever seen it go wrong on a road, a train or a plane.
>
> But has anyone tried it where the speeds are enormous? Here the question is a real one: is that plain sum *exactly* true, or only true for the slow things we meet every day? Two real experiments, one from 1851 with water flowing past a beam of light, and one from 1964 with a flash of light from a particle moving at almost the speed of light, put it to the test. Before the page tells you what they found, you will make a guess of your own.

*Points to approve:* (a) "as long as you have thought about speed" is the page's own phrasing, with no source (not a historical claim about Galileo); (b) "put it to the test" says the tests exist, which the page already says; (c) it keeps "exactly true, or only true for the slow things" because that is the question the page asks and not an answer.

## 2. Corrections to wording already built
### 2.1 "Since 1983" (Words box, `AddingSpeedsWordsBox.tsx:47`)
Replace "Since 1983 the metre has been *defined* from it:" with "Today the metre is *defined* from it:" (the rest of the sentence stays). NIST and BIPM both give the definition; neither states the year.

### 2.2 The two DOE descriptions
- **Before the run, the pion link** (`AddingSpeedsExperiment.tsx`): "says that a neutral pion falls apart into two photons. It is about how long the pion lasts, not about its speed." becomes "shows a pion falling apart into two photons. It is about how long the pion lasts, not about its speed."
- **After the run** (`AddingSpeedsResults.tsx`): "plain pages that say the speed of light in a vacuum cannot be passed and is the same for any observer. Neither explains how to add speeds." becomes "plain pages. NASA's says accelerators push particles to 99.99999896 percent of the speed of light (one figure for the Large Hadron Collider and Fermilab together). The Department of Energy's says the speed of light in a vacuum is the same for any observer, whatever the motion of the observer or of the light's source. Neither explains how to add speeds."

### 2.3 Fizeau's air test
- **Field guide section 2** (`:243`): "He also tried moving air, at {air.airSpeedMPerS} metres a second, and saw no noticeable shift." becomes "He reports an earlier test with moving air, at {25} metres a second, that showed no noticeable shift." The next sentence (complete carrying would have given 0.82, Fresnel's rule 0.000465, too small to see) stays.
- **Field guide section 2 source line** (`:255`): "We read four of the paper's eight pages" becomes "We read the paper's pages 2 to 8 as page images on 13 December 2026 (page 1 on 4 December); the translation from the French is our own".
- **The page's other statements of what was read** (Results `:71`, `:232`, `:239`; tutor point 4 at `AddingSpeedsTutor.tsx:166`, the field guide's source note `:340`): "four of the eight pages" and "part of Fizeau's paper" become "the paper as page images, in French, with our own translation".

### 2.4 The Fermi figures (tutor point 10 and field guide section 5)
- **Tutor point 10** (`AddingSpeedsTutor.tsx:189`). Replace the middle: "They arrived about {0.9} of a second apart, after about {7} billion years of travel (NASA)." with "NASA says the photons arrived within about nine-tenths of a second of each other, after about 7 billion years of travel. The paper's own figures are different in kind: it gives an upper limit on any delay, under 0.859 seconds, and not a measured gap." Replace the closing bracket with: "(NASA's figures (7.3 billion light-years, a million times the energy, about 7 billion years) are NASA's own and are not in the paper. The paper was partly read, as text decompressed from its PDF, with its tables garbled; its redshift is 0.903 and its 31 GeV photon came 0.829 seconds after the burst began.)"
- **Field guide section 5** (`:312`, `:318`). Same change to the sentence, and the source line becomes: "**Where this comes from:** NASA's account of the result (read as a summary, 13 December 2026), and the paper itself, **partly read** (text decompressed from the PDF, tables garbled)."
- **A sentence added to section 5** (LHAASO, Decision D): "A later burst, GRB 221009A, seen by the LHAASO observatory in China, gave stronger limits: its 2024 paper says the effect would have to be more than 10 times the Planck energy for a linear dependence on energy, improving earlier bounds by factors of 5 to 7 (*Physical Review Letters* 133, 071501; abstract read only)."
- **Module:** `fermiGrb090510` is **not changed** (Decision B); its comment records that 0.9 s is NASA's rounding of an upper bound.

### 2.5 The rule's source (Results status box, `AddingSpeedsResults.tsx:~73`; tutor point 7)
Replace "and the rule itself was checked only against a short account in a Wikipedia article, not a textbook." with "The rule itself was checked against a free university textbook, OpenStax University Physics Volume 3, section 5.6 (read as a summary on 13 December 2026), which prints the rule, says that two speeds below c never add to more than c, and says that light leaves a moving source at c. Its worked example is the light case; the 0.5 c with 0.5 c sum is this page's own working of the printed rule."

### 2.6 Von Laue and Mattingly (Results papers list, last bullet)
Replace "Not linked: von Laue's paper of 1907 … and Mattingly's review … which turned up in a search and was never opened." with:
> • [von Laue, "The Entrainment of Light by Moving Bodies in Accordance with the Principle of Relativity" (1907), English translation on Wikisource](https://en.wikisource.org/wiki/Translation:The_Entrainment_of_Light_by_Moving_Bodies_in_Accordance_with_the_Principle_of_Relativity): shows that Fresnel's fraction follows from adding speeds by the rule, which is what Picture 2 uses. Read as a summary on 13 December 2026; the German original (*Annalen der Physik* 328, 989) was not read.
> • **Not read:** Mattingly's review of tests of the same principles (*Living Reviews in Relativity* 8, 5, 2005; arXiv:gr-qc/0502097). Its abstract was read on 13 December 2026; the paper's text could not be extracted.

### 2.7 Michelson and Morley (Results list `:251`, guide link list `:82`, Part 3 how-sure `:232`, summary)
"This is a typed copy of the paper on Wikisource." becomes "This is a typed copy of the paper on Wikisource; its figures and equations were also checked in a scan of the journal on 13 December 2026." The guide link's *what* becomes "the repeat of Fizeau's experiment with longer tubes. A typed copy; the scan was also viewed." Part 3's "a typed copy, whose figures and equations were not seen" becomes "a typed copy, whose figures and equations were checked in a scan". Their air test is not added (Decision C).

### 2.8 Two small points the re-check raised
- **Tutor point 8** (earlier tests): the "different theoretical doubts" phrase attaches, in the paper, to the 1960s terrestrial tests. Change "Arguments from the orbits of close double stars gave a far smaller limit, below about a millionth, but the authors say such arguments were open to 'different theoretical doubts'." to "The authors say the earlier terrestrial tests were 'either of low accuracy or subject to different theoretical doubts'. Arguments from the orbits of close double stars gave a far smaller limit, below about a millionth." (The paper's text, read as page images on 13 December 2026.)
- **Alvager's DOI** (Results `:245`): "This link goes to the publisher's record of the paper." becomes "This link goes to the publisher's record of the paper, which may be behind a paywall."

### 2.9 The Proton Synchrotron and "two beams" (Words box, field guide section 6)
- The "Want to know more?" CERN PS description ("first run in 1959, a ring of magnets 628 metres round") is confirmed and **stays**. No new wording gives 19.2 GeV/c to that page (it is from the 1964 paper; checked in the draft that no sentence credits it to CERN).
- **Field guide section 6** (`:325`): "That machines of this kind send two beams the other way is general knowledge, not from a page we read." becomes "CERN's Large Hadron Collider page says its two beams 'travel in opposite directions in separate beam pipes' (read as a summary, 13 December 2026)." and the link list for section 6 keeps CERN's LHC page.

## 3. "As of" dates
| Place | Now | Becomes |
|---|---|---|
| Status line, `:109` | "Status as of October 2026: Settled." | "Status as of December 2026: Settled." (the rest unchanged) |
| "Want to know more?" paragraph, `:202` | "This page was written as of October 2026." | "This page was checked as of December 2026." |
| Part 3 status box, `AddingSpeedsResults.tsx:65` | "Where this stands (as of October 2026): Settled." | "(as of December 2026)" |
| Part 3 "What was read" | the 4 December list | "What was read" restated per sections 2.3 to 2.7 and dated 13 December 2026 |
| Field guide source note, `:340` | the 4 December reading list | restated per sections 2.3 to 2.9, dated 13 December 2026 |
| Rule 3(c) note, `AddingSpeedsExperiment.tsx:~235` | "(Searched again on 4 December 2026.…)" | "(Searched again on 13 December 2026. One university course page on adding speeds, by John Norton of the University of Pittsburgh, and one APS News page on Fizeau turned up but were not read, so they are not linked.…)" |
| Group blurb in `App.tsx` | "as of October 2026" | **unchanged here**; it waits for the end of Step 7, as planned |

## 4. Links
- **Before the run:** unchanged, except the pion description (section 2.2). **No new plain official page was found** (rule 3(c)); none is added. OpenStax is a free university textbook, not an official page, and it states both answers, so it goes after the run.
- **After the run (papers list), added:** (1) OpenStax University Physics Volume 3, section 5.6, "Relativistic Velocity Transformation" (openstax.org/books/university-physics-volume-3/pages/5-6-relativistic-velocity-transformation): "the rule as a free textbook prints it, with a worked example of a ship sending a laser signal; it does not mention Fizeau." (2) The von Laue translation (section 2.6). (3) LHAASO, arXiv:2402.06009 (*Phys. Rev. Lett.* 133, 071501): "a later gamma-ray-burst test of whether light's speed depends on its energy; abstract read." Each opens in a new tab.
- **Field guide:** section 1's "Go deeper" gets OpenStax; section 5's gets LHAASO.
- **Not linked (and said so):** Norton's page and the APS page (not fetched or read).

## 5. Chapter summary
`addingSpeedsSummary()` (App.tsx:356): its last sentence about sources is checked in the build and changed only if it says "Wikipedia" or "typed copy only"; the numbers do not change. No new sentence unless the owner asks.

## 6. Tests
- **Physics:** no change, so the 53 tests are unchanged. The full suite, type check and build are run after the build.
- **Render tests** (`AddingSpeedsExperiment.test.tsx`, `AddingSpeedsFieldGuide.test.tsx`): new tests for the hook's text, "Status as of December 2026", the absence of "Since 1983" and of the words "neutral pion falls apart", Fizeau's air test as "an earlier test", the "under 0.859 seconds" sentence in tutor point 10, OpenStax and the von Laue link after the run and **not before**, the rule 3(c) note's date, and "Today the metre is defined". Existing assertions on the changed strings are updated. Deliberate breaks to confirm each new test catches its change.
- **Browser:** after the build, the page is walked in Chrome (intro, a run, Parts 2 to 4, the tutor to the explanation, all nine field-guide sections, narrow width) and the address given to the owner.

## 7. Records (after the build and the owner's approval)
The specification's re-audit section, `DEVELOPMENT-STATE.md`, `docs/audit/PROGRESS.md` and this file's status line, in a docs commit after the interface commit, as for Experiments 1 and 2.

## Questions for the owner (defaults in italics)
1. **The hook** (section 1). *Use as drafted.* Alternatives: a shorter two-sentence version, or a hook about the two experiments first.
2. **Dropping the year 1983** (section 2.1). *Drop it.* Alternative: find the BIPM brochure and keep it.
3. **The Fermi wording** (section 2.4). *"Within about nine-tenths of a second", the paper's bound under 0.859 s, and the LHAASO sentence.*
4. **The three added links** (section 4). *All three, after the run.*
5. **The order of work.** *Physics (none), then the interface in one commit, then the records.*
