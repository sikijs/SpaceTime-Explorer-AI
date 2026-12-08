# Draft wording: the Welcome page, to draw the learner in
Date: 2026-12-08 | Status: **Built in part, approved by the owner ("all defaults", 2026-12-08), and then revised three times (Revisions 2 to 4 below). The journey cards, the goal paragraph, the settled-and-not paragraph and the closing prompt of this first draft are in the page as built; its hook (section 1) and "Questions to take with you" (section 2) were replaced by Revision 2 and then Revision 3. Was: DRAFT, nothing built.** Request (2026-12-08): "add more exciting and interesting content to this page that makes the user curious and draws him into the project wanting to learn more." Standards: the owner's rule of 2026-12-06 (an introduction hooks and excites the learner); CLAUDE.md §12 (no answers before the learner has predicted) and §15 (simple words).

## What is wrong with the page now (read: `Welcome.tsx`, the chapter titles and group overviews in `App.tsx`, `docs/PROJECT.md` §1 to §3)
1. **It describes the project as it was at the start.** "The goal" says the app builds an understanding of relativity; "How it's organized" says the experiments build on each other "in the sidebar". It never says that there are now eight groups and about ninety experiments, or that they reach black holes, gravitational waves, the expanding universe and results announced this year.
2. **"What you'll explore" shows only the first four chapters**, all from the first group, with seven small icons. A learner never sees what lies beyond.
3. **It opens with a goal, not a question.** There is no moment of "I want to know that".
4. **It has no way to jump into a topic that attracts the learner** except the sidebar's collapsed group names.
What stays: the banner and its credit; the four paragraphs about prediction, the tutor and the freedom to revisit (lightly updated below); the collapsed "Einstein's two theories in plain words" guide; the closing prompt.

## Rules I kept
- **Questions, not answers.** Every teaser below is a question taken from a real experiment title or group overview. None states a result, so nothing is revealed before the learner predicts (§12).
- **No new physical claim.** The only facts used are ones the page already makes (astronauts' clocks, GPS) and the group overviews the owner approved. Anything else would need a source read first.
- **Numbers are counted, not typed:** "N experiments in eight journeys" comes from the chapter list at run time, so it cannot go out of date.

## 1. The hook (new, directly under the banner, above everything else)

> **Time does not pass at the same speed for everyone.**
> Clocks on GPS satellites are built to account for it. Astronauts' clocks run at a very slightly different rate from yours. You can hold this in your head for a moment, and then the questions start. **If a twin flies away and comes back, are they still the same age? Can anything escape a black hole? What did the universe look like when it was a fraction of a second old?**
> **You will not be told the answers. You will be asked to guess, and then to find out.**

(The first sentence is a claim of the project, taught in "A moving clock" and "Does Gravity Change Time?", and the GPS and astronaut statements are the ones already on the page. The three questions are experiment themes ("The Twin Paradox", "What Is a Black Hole?", "The Big Bang"). The sentence "you will not be told the answers" is our own wording, true to §12. **Option B** below makes the opening a question instead.)

**Option B (a question first):**
> **What if "now" is not the same for everyone?** Two flashes of light go off in two places. Do they happen at the same time? You are about to find that the answer depends on who is asking, and that it can be shown with a ruler and a stopwatch.
(This states a result, "the answer depends on who is asking", which is what "At the same time... for whom?" asks the learner to guess. **I do not recommend Option B.** It is here only to show why I chose Option A.)

## 2. "Questions to take with you" (new; six questions, one line each, **no answers**)
1. **Does a clock tick faster at the top of a mountain?** (Gravity and Curved Spacetime: "Does Gravity Change Time?" and "Real Clocks in Orbit".)
2. **Can space itself ripple?** (Gravitational Waves: "Ripples in Spacetime".)
3. **What does a fast-moving cube actually look like?** (Spacetime Geometry: "What does a fast cube look like?".)
4. **Is the universe's expansion measured the same way twice?** (Cosmic Horizons: "Two measurements of the expansion rate"; the group overview says these are results "where measurements disagree".)
5. **What happens to a traveler who falls into a black hole, and what does everyone else see?** (Black Holes and Strong Gravity: "Falling In" and "Seeing the Fall From Far Away".)
6. **Can a wormhole exist, and could you travel back in time?** (Evidence and Imagination: its first two experiments.)
Under them: *"Each one is an experiment you run yourself, starting with a guess."*

(Question 1 is a question about a result the project teaches; it does not say which clock is faster. Questions 4 and 6 use titles as they are. **I have not checked that "faster at the top of a mountain" is how the experiment words it; the experiment's title is "Does Gravity Change Time?" and I would use that exact title if you prefer.**)

## 3. "The goal" (updated; replaces the first paragraph; the "Why it's worth exploring" paragraph stays)
> **The goal.** This app is an interactive laboratory for building an intuitive understanding of **space, time and gravity**: why moving clocks tick differently, why "at the same time" is not the same for everyone, why gravity bends light, what a black hole is, how the universe has grown and what it may become. You build that understanding by running experiments yourself rather than reading about them.

(Changed from "relativity — why moving clocks tick differently, why moving things measure shorter, why 'at the same time'…": the ideas are the same, widened to the project's actual scope per `docs/PROJECT.md` §1 and §2. "How the universe has grown and what it may become" is from the Cosmology titles "Hubble's Law" and "The Fate of the Universe".)

## 4. "Choose a journey" (new; replaces "What you'll explore", which shows only four chapters)
One card for each of the eight groups, in the sidebar's order. Each card has the group's name, how many experiments it has (counted), **one teaser question**, and a **"Start here"** button that opens that group's first experiment. The groups' own approved overviews stay on their pages.

| Journey | Teaser question (draft) | Source of the question |
|---|---|---|
| Relativity of Time and Motion | "If one twin flies away and comes back, are they still the same age?" | title "The Twin Paradox" (the same question as Relativity 10's approved hook) |
| Gravity and Curved Spacetime | "Does gravity change time?" | title "Does Gravity Change Time?" |
| Gravitational Waves | "Can space itself ripple?" | title "Ripples in Spacetime" |
| Cosmology | "How old is the universe, and how do we know?" | titles "The Age of the Universe", "Hubble's Law" |
| Black Holes and Strong Gravity | "What happens to time, light and a falling traveler near a black hole?" | the group overview (owner-approved) |
| Spacetime Geometry: What Is Real, What Is Seen | "What does a fast-moving cube actually look like?" | title "What does a fast cube look like?" |
| Cosmic Horizons | "What if two careful measurements of the same thing disagree?" | the group overview ("where measurements disagree") |
| Evidence and Imagination | "What has been tested, and what has only been imagined?" | the group's own name |

Under the cards, one line: *"You do not have to go in order, but each journey builds on the ones before it, so the first is a good place to begin."* (Replaces the old "How it's organized" line, which said "each one assumes you already understand the ones before it"; **please check that this is still true for the Cosmic Horizons and Evidence and Imagination groups, which I believe stand more on their own.**)

## 5. "How this works" and "The AI tutor" (kept, tightened; no new claim)
> **How this works.** Every experiment follows the same four steps: **predict, run, observe, explain.** You make a guess first. You run the experiment. You look at what happened. Then an AI tutor helps you work out why.
> **The AI tutor** asks what you noticed and what you think it means *before* explaining anything. It does not lecture. Only after you have answered does it walk through why the result came out the way it did.

(Two existing paragraphs merged and shortened; the content is unchanged.)

## 6. "An honest promise" (new; one short paragraph, from the group overviews the owner approved)
> **Some of this is settled and some is not.** Several experiments here are about results announced this year, where scientists still disagree. Each one tells you how settled its result is, so you always know whether you are looking at something well tested or something still being argued about.

(Source: the Cosmic Horizons and Evidence and Imagination group overviews: "Each experiment says how settled its result is, as of October 2026." "Announced this year" is true of at least the Roman image on this page and the experiments dated 2026; **I would say "recent" if you want it safe.**)

## 7. The closing prompt (kept; one word changed)
> **Press "Next" below, or choose a journey above, when you're ready to begin.**

## 8. Optional, not recommended in this step: a "guess first" teaser on the page
A one-question interactive on the Welcome page (for example, two clocks, one flown fast: which is behind?) with the answer held back until the learner starts the first experiment. It would be the most inviting thing on the page, but it needs its own physics module, tests and your approval of the question, and it must not duplicate "A moving clock" (§12 and §16). **I recommend leaving it for a later step.**

## 9. What I would build (after your approval, one step at a time)
1. A small tested function that groups the chapter list into the eight journeys with counts and each group's first experiment in the sidebar's order (so the interface does no counting of its own, §9), and tests.
2. The interface: hook, questions, updated goal, journey cards with "Start here", the kept paragraphs, the honest-promise paragraph, in `Welcome.tsx` and `index.css` (cards share the page's styling; the layout is checked at wide and narrow widths in Chrome).
3. Docs: this file as built, and a line in `DEVELOPMENT-STATE.md`. Commits only when you ask.

## Questions for the owner ("all defaults" is a valid answer)
1. **Hook.** Option A as drafted (*recommended*); a different opening; or none.
2. **Questions to take with you** (section 2). Add as drafted (*recommended*), change any of the six, or leave out.
3. **The goal** (section 3). Widen to the project's whole scope as drafted (*recommended*), or keep the relativity-only text.
4. **Journey cards** (section 4). Replace "What you'll explore" with eight cards and "Start here" buttons (*recommended*), or keep the four-chapter preview and add the cards beneath it. Also: the "How it's organized" sentence, to be checked against the later groups.
5. **Honest promise** (section 6). Add as drafted, with "recent" in place of "this year" (*recommended*), or leave out.
6. **The guess-first teaser** (section 8). Later (*recommended*), now, or never.

## Not checked
No page of the project other than the Welcome page was changed or run for this draft. I have not checked that Question 1 ("the top of a mountain") matches how "Does Gravity Change Time?" words its own scenario, that the later groups still build on the first, or how the cards look at narrow widths. Nothing was viewed in a browser for this draft.

---

# Revision 2 (2026-12-08): "like the first pages of a mystery novel"
Status: **Approved ("all defaults") and built, then partly superseded by Revision 3: its case files 1 and 2 (the star that vanished; two rulers, two answers), the "You are the investigator" panel, the order (prologue, case files, investigator, journey cards, explanation) and the stacked layout are in the page; its GPS prologue and its twin case file were replaced. Was: DRAFT, nothing built from this revision.** Request: the opening built in section 1 of the first draft ("Time does not pass at the same speed for everyone…") is not exciting enough; the owner wants it to read like a mystery novel, so the learner wants to turn the page.

## What makes the first draft flat
It *announces* a surprising fact and then lists questions. A mystery does the opposite: **a scene, a wrong detail, a clue, and a question that is left hanging.** The reader is placed inside the story, not told about it.

## The facts the new opening may use (each one is already on the project's pages, so nothing new needs a source)
- **The clock set wrong on purpose.** The project's GPS tutor (Gravity 9) says GPS satellites' clocks "are set slightly slow before launch (Ashby gives the set frequency as 10.229 999 995 43 MHz instead of 10.23 MHz), so that once in orbit they tick at the right rate as seen from the ground."
- **The star that vanished.** The project's Cosmic Horizons summary: the star M31-2014-DS1, in the Andromeda galaxy, brightened a little in infrared light from 2014, then faded in visible light, and no bright supernova was seen; the discovery team says a black hole hidden in dust, and two other 2026 papers read it as two stars that merged. (Contested, so it is written as an open question.)
- **Two measurements that disagree.** The Cosmic Horizons group overview: "recent results … where measurements disagree"; the experiment "Two measurements of the expansion rate".
- **The twin who comes back.** Relativity 10's approved hook and its two arguments.
Nothing below states what an experiment shows, and every "case" ends on a question (CLAUDE.md §12).

## Option A, "Case files" (recommended): a short prologue, three case files, and "you are the investigator"

> **PROLOGUE**
> **The clock was set wrong on purpose.**
> Before a GPS satellite leaves the ground, an engineer sets its clock to run a little slow. It is not broken. They did it deliberately, because they know that once the satellite is in orbit its clock will run fast, and the only way it will keep the right time is if it starts out wrong.
> **Read that again.** A clock that has to be wrong to be right. One clock, ticking at one speed here and another speed up there.
> That is the first thing that does not add up. It is not the last.
>
> **THE CASE FILES**
> **File 1. The star that vanished.** In 2014, a star in the Andromeda galaxy brightened a little in infrared light. Then it faded from sight, and no great explosion followed. The team that found it thinks its core collapsed into a black hole, in silence. Two other papers read the same clues as two stars that merged. *Who is right?*
> **File 2. Two rulers, two answers.** In recent years, two careful ways of measuring how fast the universe is expanding have given answers that do not match. *Is one of them wrong, or is something missing from our picture of the universe?*
> **File 3. The twin who came back.** One twin flies away and returns. Each can argue, with perfect logic, that the other should be the younger one. *They cannot both be right. Are they the same age?*
>
> **YOU ARE THE INVESTIGATOR**
> Before every experiment, you will be asked to name your suspect: a guess, made first. Only then is the evidence shown. Then an AI tutor asks what you noticed, before it explains anything.
>
> **Choose where to begin the investigation.** *(the eight journey cards, as built)*

### Notes on Option A
- **Order on the page:** prologue, case files, "you are the investigator", the journey cards, and then the existing explanation card ("The goal", "Why it's worth exploring", "How this works", "The AI tutor", "Some of this is settled…"), the two-theories guide and the closing prompt. Today the cards come after the explanation; moving them up puts the "pull" before the reading.
- **Replaces:** the hook of section 1 and the "Questions to take with you" card of section 2 (the case files do the same job). The "goal" paragraph of section 3 stays, in the explanation card.
- **Each case file** gets a small **"Open the file →"** button that opens the first experiment of the journey where the case is investigated: File 1 and File 2 → **Cosmic Horizons**; File 3 → **Relativity of Time and Motion**. (Files 1 and 2 are both in Cosmic Horizons; the prologue's clock is in Gravity and Curved Spacetime, in "Real Clocks in Orbit", and the prologue has no button.) The buttons use the tested journey module; no number is typed.
- **Our own wording, not from a page** (flagged in the code, as elsewhere): "Read that again", "That is the first thing that does not add up", "in silence", "Each can argue, with perfect logic, that the other should be the younger one" (Relativity 10's introduction gives both arguments; "perfect logic" is ours), "name your suspect".
- **Possible overreach to check:** "the only way it will keep the right time is if it starts out wrong" (the tutor says the clocks are set slightly slow so that they tick at the right rate in orbit); "faded from sight" (the page says it faded in visible light); "in silence" (no bright supernova was seen). I think each is fair, but they are the lines I would ask you to read hardest.

## Option B, "One long prologue": a single story, no case files
> **It begins with a clock that is wrong on purpose.**
> Before a GPS satellite leaves the ground, an engineer sets its clock to run a little slow. Not by accident. They know that once it is in orbit it will run fast, and that the only way it will keep the right time is to start out wrong.
> *A clock that has to be wrong to be right.*
> You would think that was the end of the strangeness. It is only the first page.
> In the Andromeda galaxy, a star brightened a little, then faded from sight, and no explosion followed. Astronomers who measure how fast the universe is growing keep getting two answers that will not agree. And somewhere in a physics classroom, two twins are arguing about who is younger.
> **None of these is a trick, and none of them has been explained to you yet.**
> *Turn the page.*
> **You are the investigator.** Before each experiment you will name your suspect: a guess. Only then will the evidence be shown.
(The same facts and the same cautions; shorter and more like a single scene. It has no case-file buttons, so the journey cards below it do the pulling.)

## Option C: keep section 1 of the first draft.

## What I would build (after your approval; one step at a time)
1. **Module (tested):** add `chapterIndexByTitle` (so the case-file buttons find their experiment by name and the page does no lookup of its own), with tests, including a break that a missing title is reported rather than opening the wrong experiment.
2. **Interface:** prologue, case files (as cards with a button), investigator paragraph, the cards moved above the explanation card, the old hook and questions removed; render tests for the order, the wording and the buttons; a look in Chrome.
3. **Docs** and commits only when you ask.

## Questions for the owner ("all defaults" is a valid answer)
1. **Which opening?** Option A, "Case files" (*recommended*); Option B, one long prologue; or Option C, keep the first draft's.
2. **The order.** Move the journey cards above the explanation card (*recommended*), or keep them below.
3. **The "Open the file →" buttons** on the three case files (*recommended*), or no buttons.
4. **The three cases.** As drafted (*recommended*), or swap one (for example the muon that lives too long, or the radio signal that the Sun's gravity delays, both from "Evidence and Imagination").
5. **The lines I flagged** (the clock "starts out wrong", "faded from sight", "in silence", "perfect logic"): keep as drafted (*recommended*) or soften any of them.

---

# Revision 4 (2026-12-08): the collapsible guide, "Einstein's two theories in plain words", made friendly
Status: **Approved ("all defaults"), built in two steps (the four drawings and their small tested module; then the guide) and checked in Chrome. Was: DRAFT, nothing built from this revision.** Request: is the guide good enough, or can it be made more exciting and put the learner at ease "instead of like sitting in a physics class"? The owner answered "all defaults from 1 to 7" to the seven suggestions: (1) a friendlier label and opening; (2) a 30-second version with no formulas; (3) the maths folded away; (4) two "cases"; (5) our own drawings; (6) a short "Questions people ask"; (7) a reassurance line on the page. Defaults chosen: **drawings now**, and **the cases use only facts the guide already states** (no new history).

## What stays and what is new
- **Stays, word for word:** every existing paragraph, formula and worked example of `TwoTheoriesGuide.tsx` (approved 2026-10-30). They move inside a second fold, "Show me the maths", so a nervous reader sees ideas first and the formulas only if they ask.
- **New (our own wording, flagged in the code):** the closed label, the opening, the 30-second version, the two cases, four drawings with captions, "Questions people ask", and one sentence on the page ("Guesses are never scored."). Every fact in the new text is already in the existing guide or in an owner-approved line elsewhere on the project's pages (the experiments say "Guesses are not scored"; the Evidence and Imagination overview says each experiment states what has been tested).
- **No answer is given that the experiments ask the learner to guess.** The guide already explains time dilation and length contraction with 0.6c examples; the new text stays at the same level and uses no preset speed.

## 1. The closed label and the opening (replaces "Optional: Einstein's two theories in plain words (read now, or after a few experiments)" and "Why this guide is here…")
**Closed label:** **New here? The two-minute map.**
**Opening (first lines inside):**
> **Two big ideas. Two surprises.** If you like to see the map before a journey, read on. If you would rather be surprised, skip this and let the experiments find you. You can come back whenever you like.

## 2. "The 30-second version" (no formulas)
> **Special relativity (1905).** Sit in a smooth, steady train with the curtains drawn. No experiment inside can tell you that you are moving. And light always travels at the same speed for everyone, however they move. If both are true, something has to give. What gives is time and space themselves.
> **General relativity (1915).** Gravity is not really a pull. Mass and energy bend spacetime, and everything, light included, follows the straightest path through the bent stage. What we call gravity is that bending.

(Both paragraphs restate sentences already in the guide: Idea 1 and Idea 2 of special relativity with "Something has to give, and what gives is time and space themselves", and Idea 2 of general relativity. The years are the guide's own headings.)

## 3. "Show me the maths" (the second fold)
**Label of the inner fold:** **Show me the maths: formulas and worked examples.**
Inside it, unchanged: "Special relativity (1905): what happens when things move fast" through "General relativity (1915): what gravity is" and its three results. Its first line is new:
> **For anyone who likes to check by hand.** Every example below uses plain arithmetic, and each formula is one that an experiment in this app uses.

(That sentence is the code comment of the guide, approved with it. The old "Why this guide is here" paragraph is dropped, as its job is done by section 1.)

## 4. The two cases (short, each ends on its puzzle; facts from the guide only)
> **The case of the light you can never catch up with.**
> Throw a ball forwards from a moving train and the ball's speed is the train's speed plus your throw. So if you chase a beam of light at half the speed of light, you would expect it to seem to move away from you more slowly. It does not. You still measure its speed as exactly the speed of light, and so does everyone else. *If everyone must get the same speed for light, how can they all be right?*
> **The case of the lift that falls.**
> If the cable of a lift snapped, everyone inside would float, weightless, until the crash. Out in space, far from any planet, with the engine off, you would float in just the same way. In a small, sealed cabin, nothing you could do would tell the two apart. *If falling and floating are the same, what is gravity really?*

(Source: the guide's Idea 2 of special relativity (the ball, the chase at half the speed of light, "you still measure its speed as c") and Idea 1 of general relativity (the lift, the sealed cabin). The questions are our own.)

## 5. Four drawings (our own, imagined for illustration; nothing measured; every part labelled on the drawing)
Each has a caption with what it shows, "Look at / What it means / Why it matters" for the one thing to see, and "Where this picture comes from".
1. **"The smooth train."** A side view of a train carriage on level track, labelled **"train at a steady 200 km/h"**; inside, a cup being poured, with the coffee falling straight down and the label **"the coffee pours exactly as it would in a parked train."** (The guide's own example: 200 km/h, a cup of coffee.)
   *Look at:* the coffee. *What it means:* it falls straight down, as it would in a parked train. *Why it matters:* nothing inside the train can show that you are "really" moving.
2. **"The chase."** Two rows. Row A, **"Lamp at rest"**: a lamp and an arrow marked **"light: c"**. Row B, **"You chase it at half the speed of light"**: you, an arrow marked **"you: 0.5 c"**, the same beam, marked **"light: still c"** (the arrow is the same length as in row A). A faint **"c − 0.5 c = 0.5 c? No: still c"** is *not* drawn, because it would answer the puzzle in the picture; the picture shows only the two equal arrows. *Look at:* the two light arrows. *What it means:* they are the same length. *Why it matters:* that is the odd fact that makes time and space give.
3. **"The sealed cabin."** Two cabins side by side. Left, **"Lift falling near a planet"**; right, **"Ship coasting, engine off, far from any planet"**. In each, a person floating, labelled **"floating"**. *Look at:* the two people. *What it means:* they float in the same way. *Why it matters:* from inside a small cabin you cannot tell them apart.
4. **"The rubber sheet."** A stretched sheet drawn as a grid, a heavy ball making a dip, a small marble curving round it. Labels: **"heavy ball (a planet or star)"**, **"the dip"**, **"marble following the curve"**. The caption says what the guide already says: **"It helps, but it only shows the curving of space, not of time."**
Each caption ends: **Where this picture comes from.** *Imagined for illustration.* *Measured: nothing.* *Calculated here: only the arrow lengths* (drawing 2: half and full, from a constant; drawings 1, 3 and 4 have no numbers).

## 6. "Questions people ask" (four short answers)
> **Do I need maths?** No. Each experiment lets you guess and watch first. The maths in this guide is there for anyone who likes to check by hand, and all of it is plain arithmetic.
> **Has any of this been tested?** Some of it directly and some only partly, and the app tells you which. The *Evidence and Imagination* journey says, experiment by experiment, what has been tested and what has not.
> **Is this "just a theory"?** In science, a theory is not a guess. It is an explanation that makes predictions we can check. Each experiment shows one such prediction and, where one exists, how it compares with the real thing.
> **What if I guess wrong?** Guesses are never scored. A surprise just means there is something to explain.

(Sources: the Evidence and Imagination group overview ("what has been tested in relativity and cosmology and what has not… Each experiment says how settled its result is"), the experiments' own "Guesses are not scored", and CLAUDE.md §12. "A theory is not a guess" is general knowledge and ours; **I will not add any fact about a specific test here without a read source.**)

## 7. The reassurance on the page (in the "You are the investigator" panel, not in the fold)
Current: "Before every experiment, you will be asked to name your suspect: a guess, made first. Only then is the evidence shown. Then an AI tutor asks what you noticed, before it explains anything."
New: "Before every experiment, you will be asked to name your suspect: a guess, made first. **Guesses are never scored.** Only then is the evidence shown. Then an AI tutor asks what you noticed, before it explains anything."

## What the page would look like
Closed: **"New here? The two-minute map."** Open: the opening, the 30-second version, the two cases with drawings 1 and 2 (the train and the chase) under the first case and 3 and 4 (the cabin and the sheet) under the second, then a second fold "Show me the maths", then "Questions people ask".

## What I would build (after your approval, one step at a time)
1. **Drawings:** one new file with the four SVG drawings and their captions, drawing 2's arrow lengths from two named constants; render tests (labels present, the two light arrows equal in length, no NaN, no white, each caption has its three-part look-for and "Where this picture comes from").
2. **The guide:** the new label, opening, 30-second version, cases, inner fold (existing text untouched), questions and the reassurance sentence; render tests (the old guide text is still all there inside the fold; the new text is in the right order; the old label and the "skip this guide" opening are gone); a look in Chrome.
3. **Docs** and commits only when you ask.

## Questions for the owner ("all defaults" is a valid answer)
1. **The label and opening** (section 1): as drafted (*recommended*).
2. **The 30-second version** (section 2): as drafted (*recommended*).
3. **The two case titles and texts** (section 4). Their wording is the part I would ask you to read most closely: "can never catch up with" and "If falling and floating are the same, what is gravity really?" are ours.
4. **The four drawings** (section 5), including leaving the "c − 0.5 c" arithmetic out of drawing 2 on purpose.
5. **The four questions** (section 6), in particular "Is this 'just a theory'?".
6. **The reassurance sentence** (section 7).

---

# Revision 3 (2026-12-08): the prologue built on the banner and NASA's Roman images, and a new File 3
Status: **Approved ("all defaults", 2026-12-08) and built.** It replaces Revision 2's GPS prologue and its twin case file. Recorded here because it was agreed in the conversation and not in this file.
**Request.** The owner asked for the prologue to be related to the banner and to the recent NASA discoveries with the Roman telescope, or to black holes; then "both joined"; and for a File 3 "more exciting" than the twins.

**Facts used (NASA, `science.nasa.gov`, read 2026-12-08 by fetching the pages: "NASA's Roman Sees Stellar Melting Pot in Carina Nebula Complex", "Roman's First Images", and the asset page "Carina Nebula Complex").** Carina is "about 7,500 light-years away"; Roman assembled the mosaic in 9 hours where previous telescopes "would have taken over a month"; the image covers more than 19,000 square light-years, "most of which had never been observed in high resolution before"; "Even as you read this sentence, stars in Carina are dying" (under 15 words, the only quotation, attributed); a Roman scientist says that studying stellar evolution gives clues to "how black holes form"; Roman launched on 30 August and its full science mission starts by 1 January 2027; the first images were released on 7 December 2026. The banner's credit line is the one on NASA's asset page: Image: NASA, STScI, Caltech/IPAC; Image Processing: Joseph DePasquale (STScI), Alyssa Pagan (STScI), Robert Hurt (Caltech/IPAC), Dario Fadda (STScI), Maxime Rizzo (NASA-GSFC). The image is the owner's file (a 1383 x 778 version; the black corner blocks were cropped away, 100 px from the left and 99 px from the right, in `invisible-universe-cropped.webp`; the original is kept as `invisible-universe.avif`).

**The prologue as built** (joined: the Roman picture first, then the black hole): "The light in this picture left about 7,500 years ago." / "Carina is about 7,500 light-years away, which means its light takes about 7,500 years to reach us. A new telescope took this picture: NASA's Roman, which released its first images in December 2026. Roman covered this much sky, in this much detail, in nine hours. Previous telescopes would have needed more than a month, and most of this region had never been seen in high resolution before." / "Now read NASA's own words: 'Even as you read this sentence, stars in Carina are dying.' But the light you are looking at is thousands of years old. *What has happened to those stars since?*" / "Somewhere in this picture, a star is dying. NASA's scientists say they study how stars live and die because it gives them clues to many things, including how black holes form. A black hole is a place where gravity is so strong that not even light gets out. And some black holes begin as stars. *Have we ever seen one begin?*" / "That is the first thing that does not add up. It is not the last."
**Our own words, not from a page:** "left about 7,500 years ago" and "its light takes about 7,500 years to reach us" (our arithmetic from NASA's distance; the second was added at the owner's request after they asked whether it was 7,500 years or 7,500 light-years), "Somewhere in this picture, a star is dying", "Have we ever seen one begin?", "that is the first thing that does not add up". The page does **not** claim that any star in Carina will become a black hole (NASA does not say so).

**File 3 as built** (the owner chose the first of four suggestions): "The monster that eats a Sun a day. In 2024, astronomers at ESO announced a quasar called J0529-4351. It shines over 500 trillion times brighter than the Sun, as bright as tens of thousands of galaxies like ours, and the team says it eats just over one Sun's worth of gas every day. *What could shine like that?*" Source: the project's quasar module (ESO eso2402, 19 February 2024; Wolf et al., Nature Astronomy 2024: "over 500 trillion times more luminous than the Sun", "eats just over a Sun per day"); "tens of thousands of galaxies like ours" is our ratio against the Milky Way's 2 to 3 x 10^10 Suns, tested. The project treats 3C 273's brightness and flicker as illustrative, so no case rests on them.

**The buttons.** Each case file's "Open the file →" opens its own experiment, found by its exact title (`CASE_FILES` in `src/welcomeJourneys.ts`: "A star that vanished: can a star become a black hole without exploding? (M31-2014-DS1)", "Two measurements of the expansion rate", "Why Do Quasars Outshine Galaxies?"); a test reads `App.tsx` to check that each title still exists. This replaced Revision 2's "first experiment of the journey" rule after a check in Chrome showed that File 1 then opened the expansion-rate experiment instead of its own.

# What was built, and what was not checked (all three revisions)
**Built:** `src/welcomeJourneys.ts` (journeys with counts, first experiments and teasers; the case-file targets) with 13 tests; `Welcome.tsx` (banner, prologue, case files, investigator panel, journey cards, the explanation card, the guide, the closing prompt) with 15 render tests; `TwoTheoriesGuide.tsx` (the two-minute map, with the 2026-10-30 text kept word for word in a second fold, checked against `TwoTheoriesGuide.approved-2026-10-30.json`) with 9 tests; `TwoTheoriesDrawings.tsx` (four drawings) with 9 tests and `src/physics/twoTheoriesDrawings.ts` with 8; styles in `index.css`. The full suite stood at 5,970 passing and `tsc --noEmit -p tsconfig.app.json` printed no errors.
**Not checked:** narrow widths (the browser resize did not change the page's viewport), other browsers, dark mode (the prologue uses fixed dark colours), keyboard use, a real learner; the last row of journey cards and the lower part of the prologue on screen; the chase, cabin and sheet drawings inside the real page (they were seen only on their own); the drawings' labels, which scale to about 10 px in the guide's column; NASA's usage rules for the image were not re-read on 2026-12-08 (they were read for Relativity 10).
**The built caption sentences of the four drawings** were written from an outline in the draft and are for the owner's review; two (the cabin's "why it matters" and the sheet's "means") were brought back to the approved meaning after being drafted too strongly.
