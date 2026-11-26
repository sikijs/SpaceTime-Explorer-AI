# Draft wording: Gravity and Curved Spacetime Experiment 2, added detail
Date: 2026-11-26 | Status: BUILT at the owner's request ("yes to both 1 and 2 ... add additional content in the intro also", "draw the stair-step picture for the tutor", "this content in the intro is vague ...", "the clocks animation have a white background"), committed `6c56d4a`. The wording below is **not yet approved line by line** (CLAUDE.md §28.1). The pattern follows `01-enrichment-draft-wording.md`.

## What this change does (and what it leaves alone)
- **Adds** to the introduction: a setup drawing with its caption, a "Why clocks make a good test" paragraph, and a fuller account of what Experiment 1 showed.
- **Adds** to the tutor's explanation: point 4, with a staircase drawing; and two links after the tutor.
- **Changes** the clock box (`RocketCabinClocks`) to a dark background with light text.
- **Does not change** any physics, number, guess mark, graph, Part 2 to 3, or the Words box. No physics-module code is added: every number is quoted from a page that was read.
- **Why the real-world tests are in the tutor only:** they say the higher clock runs faster, which is the answer to the learner's prediction (§12).

## 1. Introduction

### 1a. "What Experiment 1 showed" (new; replaces the vague "Why even ask this" sentence "...gravity and acceleration can't be told apart from inside a closed cabin, to clocks instead of a falling ball")
> **What Experiment 1 showed.** Imagine you are sealed inside a closed box with no windows, and you let go of a ball. There are two ways the box could be set up:
> - **On the ground.** The box rests on the surface of a planet. Gravity pulls the ball down, and it falls to the floor.
> - **In a rocket.** The box is far out in empty space, where there is no gravity at all, and a rocket underneath pushes it upward, faster and faster. The ball is not pulled by anything. It simply stays where you let go, while the floor speeds up toward it and meets it.
>
> Inside the box, both look exactly the same: the ball moves toward the floor in the same way, at the same rate. You have no window, so nothing you can do inside the box tells you which of the two you are in. You may have felt a small version of this in a lift that starts moving upward. For a moment you feel heavier, as if gravity had grown stronger, though nothing about gravity changed. The lift's push felt like gravity. Experiment 1 called this the idea that gravity and acceleration (a steadily growing speed) cannot be told apart from inside a closed box.

### 1b. "Why even ask this" (rewritten)
> **Why even ask this.** Experiment 1 only tried it with a falling ball. This experiment uses the same idea on a new object: a pair of clocks. In everyday life we take it for granted that a clock on your kitchen counter and a clock on a high shelf tick at the same rate, and nobody has ever noticed otherwise. The rocket is the easy case to think through, because there we can follow exactly what the push does to the two clocks. If the rocket and the ground really are indistinguishable from inside the box, then whatever we find out in the rocket also has to be true for clocks sitting at two heights under gravity. So we watch two clocks in the rocket first, and ask what that tells us about clocks on the ground.

**Owner decision A.** The lift example is mine. It is a common daily-life comparison, but it has no source and may differ from the car example in Gravity 1's introduction. Keep it, or match Gravity 1?

### 1c. Setup drawing and caption (new, after "What happens")
Drawing: the closed cabin labelled "Rocket cabin (closed box)"; an amber ceiling clock and an indigo floor clock, labelled; a grey line "gap between the clocks"; an orange "Rocket flame"; a white arrow "The push: the cabin speeds up". It shows no result and no guess mark.

> **How to read this drawing.** It is a sketch of the setup, drawn for this page. It shows nothing that was measured or calculated, and it does not show what the clocks do.
> - **The square box** is the rocket cabin, a closed box. **The flame underneath** is the rocket, and **the white arrow on the right** says the push makes the cabin go faster and faster, upward.
> - **The solid indigo clock** is fixed to the floor. **The amber clock** is fixed to the ceiling. They are identical, and the page uses the same colours for them in the graphs: indigo for the floor clock, amber for the ceiling clock.
> - **The grey line on the left** marks the gap between the two clocks, the height of the cabin. A tall cabin has a big gap; a short one has a small gap.
>
> **What to look at:**
> - **Look at** the two clocks, one low and one high. **What it means:** they are in the same cabin, pushed together, but at different heights. **Why it matters:** the height difference is the only difference between them, so it is the thing the experiment tests.
> - **Look at** the gap and the push. **What it means:** together they decide the "strength" explained above: a harder push or a bigger gap gives a larger strength. **Why it matters:** this is why Part 2 has one strength control instead of two.
>
> **Where the real picture comes from.** *Imagined for explanation:* a drawing made for this page. It is not a photograph and not a measurement, and it carries no guess mark.

### 1d. "Why clocks make a good test" (new)
> **Why clocks make a good test.** A clock is only as useful as it is steady. The best atomic clocks today are extremely steady: NIST reports one that would keep time to within 1 second in about 3.7 billion years. A clock that steady would show up even a very small disagreement with another clock. So if there were any difference between a clock low in the cabin and a clock high in the cabin, these are the instruments that could find it. This page asks the question first in a simple, exaggerated form, so that you can see it.

The 3.7 billion years is from the NIST 2010 release (read 2026-11-26). The paragraph says nothing about whether the clocks differ.

## 2. Tutor, new point 4 (after "3. This is real", before the closing line)
> **4. A real test, one step up a staircase.** In 2010, scientists at NIST (the US National Institute of Standards and Technology) compared two nearly identical atomic clocks in different laboratories, joined by a 75-meter optical fiber. They raised one clock by 33 centimeters, about 1 foot, which is about the height of one stair. The higher clock ran at a slightly faster rate than the lower one, as the theory predicted. NIST says the difference adds up to about 90 billionths of a second over a 79-year lifetime, far too small for a person to notice. It is far smaller than the effect in your run, which was made large so that you could see it. This is the same direction you saw: the higher clock runs faster. (NIST news release, 23 September 2010.) In 2022, a team at JILA did the same kind of test over only about a millimeter, the width of a sharp pencil tip, using the top and bottom of a single cloud of ultracold atoms, and again the lower atoms ticked more slowly. (JILA release, 16 February 2022.)

**Owner decision B.** "About the height of one stair" is my comparison, not NIST's (NIST says 33 cm, about 1 foot, and, in the other quote, "a couple of steps higher on a staircase"). Keep it?
**Owner decision C.** "This is the same direction you saw" assumes the learner ran the experiment, which they have by the time the explanation shows.

### Staircase drawing and caption (new, under point 4)
Drawing: two steps; an indigo "Lower clock: ticks very slightly slower"; an amber "Higher clock: ticks very slightly faster"; a "33 cm (about 1 foot)" arrow; "Sketch, not to scale. Idea of the 2010 NIST test." No guess mark.

> **How to read this drawing.** Two identical clocks stand on two steps of a staircase. The higher step is 33 centimeters, about 1 foot, above the lower one.
> **Look at** the two clock labels. **What it means:** NIST found the higher clock ticks very slightly faster than the lower one. The difference adds up to about 90 billionths of a second over a 79-year lifetime. It is far too small to feel. **Why it matters:** it points the same way as your run: the higher clock is the faster one. It is not a calculation of this page; the real clocks showed it.
> **Look at** the 33 cm arrow. **What it means:** the whole difference came from a height of about one stair. **Why it matters:** in your run the height difference was exaggerated so you could see the effect. The real effect is tiny, and it needed the steadiest clocks in the world to be measured.
> **Where the real picture comes from.** *Measured* (by NIST scientists, 2010): that the higher clock ticked faster, the 33 cm and the 90 billionths of a second. *Imagined for explanation:* the staircase and the clock faces, which are this page's own drawing and are not to scale. It carries no guess mark.

## 3. Links after the tutor (two added; placed before "Putting Einstein to the Test")
> **NIST: "Pair of Aluminum Atomic Clocks Reveal Einstein's Relativity at a Personal Scale"** — the news release for the real test in the tutor's point 4: two atomic clocks, one raised 33 centimeters (about 1 foot), and the higher one ran slightly faster. It gives the size of the difference, about 90 billionths of a second over a 79-year lifetime, and compares it to aging a little faster on a higher stair. (NIST; released 23 September 2010, updated 3 February 2025. The result was published in Science, 24 September 2010.)
> `https://www.nist.gov/news-events/news/2010/09/nist-pair-aluminum-atomic-clocks-reveal-einsteins-relativity-personal-scale`

> **JILA: "JILA Atomic Clocks Measure Einstein's General Relativity at Millimeter Scale"** — the release for a 2022 test on the smallest height yet: the top and bottom of one cloud of about 100,000 ultracold strontium atoms, separated by about a millimeter, the width of a sharp pencil tip. The atoms at the two heights ticked at different rates, as predicted. (JILA, a joint institute of CU Boulder and NIST; published 16 February 2022; the result is in the 17 February 2022 issue of Nature.)
> `https://www.colorado.edu/jila/2022/02/16/jila-atomic-clocks-measure-einsteins-general-relativity-millimeter-scale`

The list's lead-in now says "Checked on 12 November 2026 (the 2010 NIST release and the 2022 JILA release on 26 November 2026)".

## 4. Clock box
`RocketCabinClocks` now has the dark picture background (`#0b1020`) with light text and the graphs' amber and indigo labels, instead of the white card. **Gravity 5 uses the same component, so its clock box is dark too.**

## 5. Source table (§29 rule 3, dates checked)
| Item | Source | Checked | Status |
|---|---|---|---|
| 33 cm, 90 billionths of a second in 79 years, 3.7 billion years, 75 m fiber, Science 24 Sept 2010 | NIST release, 23 Sept 2010 (updated 3 Feb 2025) | 2026-11-26, read by a helper, short quotes (125-character limit) | Read through a helper; the figures are the release's, not checked against the paper |
| 1 mm, ~100,000 strontium atoms, "tick at different rates", Nature 17 Feb 2022 | JILA / CU Boulder release, 16 Feb 2022 | 2026-11-26, read by a helper | Read through a helper. The page gives no author list or DOI. It never says "faster": that the lower atoms tick more slowly rests on its words "a clock ticks more slowly at lower elevations" |
| Pound-Rebka (1959, Harvard tower) | APS News and PRL pages (403); Harvard Physics PDF (403) | 2026-11-26 | **Not read, not used.** §29 rule 3(c) gap |
| A photograph or licensed picture | NIST "Putting Einstein to the Test" collage (credit J. Wang/NIST; mixes in photos of Einstein and a mountain with no credit); NIST cartoon (credit Loel Barr for NIST, 200×400); Nature cover (credit Nature); Smithsonian rubidium clock (credit NASM) | 2026-11-26 | **None embedded.** NIST's copyright page: content "may be distributed or copied" "with the exception of material marked as copyrighted"; credit "requested". The collage's third-party parts are unknown |

## 6. Not checked
How the new pieces look in a browser (the owner's screen was not seen by the agent); narrow widths; dark mode; Gravity 5's clock box by eye; the exact claim "lower atoms ticked more slowly" against the JILA paper.
