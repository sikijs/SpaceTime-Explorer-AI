# Draft wording: Evidence and Imagination Experiment 4 (How Long Does a Muon Live?), re-audit
Date: 2026-12-13 | Status: **BUILT on 2026-12-13 in one run at the owner's instruction, reviewed by the owner and committed after "commit and update docs"; no physics change; interface `b8ae1ad`, records after.** Written from the gap report (`04-reaudit-gap-report.md`) and the source re-check (`04-reaudit-source-recheck.md`) with every decision on its default, at the owner's instruction on 2026-12-13 to run Step 7d end to end without committing. Differences from this draft, as built: (1) the hook's second paragraph and its points-to-approve note were corrected before the build (the draft first said "a few thousandths" for 659 m against 15 km; the built text says "more than twenty times that distance"); (2) the tutor has no test hook, so its new wording is tested from its source text; (3) the render tests number 6 new (44 in the file). The original text follows.

## Read this first
1. **Stays as approved:** the physics module's functions and constants, both predictions and their answers, the five stages, the pictures' drawings, Drawing A, the three tables' numbers, the two Commons pictures and their credits (re-confirmed), the field guide's eight sections, and tutor points 1 to 6 and 9 to 11 except where named below.
2. **New:** an opening hook (section 1).
3. **Corrections** (section 2): two dates; the 15 km birth height now credited to the Particle Data Group's cosmic-ray review; the paper's own rest lifetime (2.211 µs) said once; the ring's 0.99942 c named as the page's own arithmetic; the reading statements; Berkeley Lab's address; the Fermilab link note.
4. **Links** (section 3): the PDG cosmic-ray review and NASA's "Ask an Astrophysicist" added after the run; rule 3(c) note re-dated.
5. **No physics change, no new picture, no new physics tests.** Render tests are added and updated.

## 1. The opening hook (new)
Placed first in the introduction, after the status line and before "The question". It gives neither prediction's answer: it does not say how many muons reach the ground or how long a moving muon lasts. It uses only the 15 km (PDG), the 2.2 µs (PDG) and the 659 m (the page's own arithmetic, already in the introduction).

> **A stopwatch that nobody can see.** Every muon carries one. A muon is made in a collision high in the air, typically about 15 kilometres up, and about two millionths of a second later, on average, it falls apart. In that time even light travels only about 659 metres, less than half a mile.
>
> So here is a puzzle that real experiments have tested. A muon made 15 kilometres up has to cover more than twenty times that distance. By the everyday way of counting, almost none should get far. How many are still alive when they reach the ground? And what happens to a muon's stopwatch when the muon moves very fast? Before the page tells you what was found, you will make a guess of your own.

*Points to approve:* (a) "A stopwatch that nobody can see" is a figure of speech for the decay clock; (b) "more than twenty times that distance" is 15,000 m ÷ 659 m = 23 (the page's own `heightInLightDistances`); (c) "almost none should get far" is the everyday expectation the page's own candle comparison already states, not a result, and the page asks the learner to guess the share; (d) the second question names the subject of Prediction 2 (a moving muon's lifetime) without its direction; the page's "What you will do" already says the second prediction concerns muons in a ring.

## 2. Corrections to wording already built
- **Dates.** The status line and Part 3's status box: "as of October 2026" becomes "as of December 2026". The "Want to know more?" paragraph says its links were "opened and read between 31 October and 13 December 2026".
- **15 km** (`MuonLifetimeExperiment.tsx` puzzle step 2; Results "Not checked here"; guide section 5's slider note): "(it comes from an educational page, not from a measurement on this page)" becomes "(the Particle Data Group's cosmic-ray review, in its October 2021 edition, says most muons are made 'typically' 15 km up; HyperPhysics says the same; it is not a measurement made on this page)". The "Not checked here" bullet drops "and one educational page" for the PDG and says the later PDG editions no longer carry the passage.
- **The paper's own rest lifetime.** Tutor point 8, after the paper's calculation: "(That calculation used a rest lifetime of 2.211 microseconds; this page uses the modern 2.197.)" The Results note under Table 1 gets the same clause.
- **The ring's speed.** Results "How sure" note: "The ring's speed, 0.99942 c, is worked out here from the paper's figure γ = 29.33; the abstract does not give it."
- **What was read.** Part 3's "What was read" and "How sure" notes, tutor point 7, the papers-list intro and the guide's source note: "read from a scan" becomes "read from a scan of a teaching copy (pages 342 and 343, 346 to 348 and 353 to 355 viewed as page images on 13 December 2026; the text on 5 December)"; the Particle Data Group's cosmic-ray review "read as text from its PDF"; the plain pages "read as page text on 13 December 2026 (Fermilab's through a copy at the Internet Archive of 5 November)".
- **Berkeley Lab's link** goes to `abc.lbl.gov/wallchart/chapters/03/0.html` (the old address redirects to it).
- **Fermilab's link** note: "Fermilab's site shows a check page to automated tools; it opens in an ordinary browser."
- **Lobo and others:** the reference becomes "Physics Letters B 866 (2025) 139511". **MuLan:** "the refereed report behind the Particle Data Group's average is Tishchenko and others, Physical Review D 87, 052003 (2013), which was not opened."

## 3. Links
- **Before the run:** unchanged except the two notes above. No new plain official page was found for a decaying particle as a clock or a storage ring (rule 3(c)); the note is dated 13 December 2026 and names what turned up and was not read (NASA Stargaze, an archival 2008 page; one Brookhaven technote; a Fermilab high-school lab write-up).
- **After the run, added:** (1) **Particle Data Group, "Cosmic Rays" review, October 2021 edition** (`pdg.lbl.gov/2021/reviews/rpp2021-rev-cosmic-rays.pdf`): "the official source for where most muons are made (typically 15 km) and for the sea-level rate of about one per square centimetre per minute. Later editions were rewritten and no longer have this passage. A technical review, not a plain page." (2) **NASA, Imagine the Universe, "Ask an Astrophysicist" on relativity** (`imagine.gsfc.nasa.gov/ask_astro/relativity.html`, updated 22 October 2020): "a short, plain NASA answer that says muons are made in the upper air, fall apart quickly, and last longer as seen from the ground because they move near the speed of light." Both open in a new tab.

## 4. Tests
- **Physics:** no change (65 tests).
- **Render tests** (`MuonLifetimeExperiment.test.tsx`): new tests for the hook, its order and its absence of answers; "as of December 2026" everywhere; the PDG wording and link after the run only; the NASA link after the run only; the 2.211 µs clause; the 0.99942 c note; the Berkeley address; the rule 3(c) date. Existing assertions on changed strings are updated. Deliberate breaks to confirm each new test catches its change.
- **Browser:** the page is walked in Chrome (introduction and hook, a run, Parts 2 to 4, the tutor to the explanation, the guide) and the address given to the owner.

## Questions for the owner (defaults in italics; all were applied in the build)
1. **The hook** (section 1). *As built.* Alternatives: drop the second question, or open with the 659 metres.
2. **The two added links** (section 3). *Both, after the run.*
3. **Records** (spec, DEVELOPMENT-STATE, tracker). *After the owner's review, together with the commit.*
