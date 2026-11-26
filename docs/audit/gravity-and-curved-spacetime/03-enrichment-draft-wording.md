# Draft wording: Gravity and Curved Spacetime Experiment 3, added detail
Date: 2026-11-26 | Status: BUILT at the owner's request ("audit exp 3 the same way", after the Gravity 2 pattern); committed `e9986b4` (code) and `d683c04` (docs). Owner decisions A and B answered "keep" on 2026-11-26; checked in a browser the same day (see section 6); the rest of the wording is **not yet approved line by line** (CLAUDE.md §28.1). Follows `02-enrichment-draft-wording.md`.

## What this change does (and what it leaves alone)
- **Introduction:** clearer account of what Experiment 1 showed, a sharper "The question" and "Why even ask this", and a labelled setup drawing with a caption.
- **Tutor:** a new point 8 with a real Hubble photograph, caption and credit.
- **Links after the tutor:** two NASA pages.
- **Cabins:** the labelled cabin boxes (`LabelledCabin`) now have the dark picture background (as Gravity 1 did).
- **Physics module:** one small tested function, `shoemakerLevy9Numbers()`, for the numbers in point 8 (§9).
- **Does not change** the prediction, graph, guess marks, Parts 2 and 3, the Words box, or any existing physics number.
- **Why the comet is in the tutor only:** it says a planet can pull a body apart, which comes close to the answer the learner predicts (§12).

## 1. Introduction (the old "The question" and "Why even ask this" are replaced)
> **What Experiment 1 showed.** Imagine you are sealed inside a closed box with no windows, and you let go of one ball. If the box rests on the ground, gravity pulls the ball down to the floor. If the box is far out in empty space with a rocket pushing it upward, faster and faster, nothing pulls the ball. It stays where you let go, and the floor speeds up to meet it. Inside the box the two look exactly the same, so with one ball you cannot tell which box you are in.
>
> **The question.** This time we drop two balls side by side in each box, 1 metre apart. Do the two balls behave the same way in both boxes?
>
> **Why even ask this.** One ball sits in one place. Two balls sit in two different places, and with two you can watch something a single ball cannot show: the distance between them. If a planet's pull and a rocket's push were the same in every way, that distance would behave the same in both boxes, and the two boxes still could not be told apart. If it does not, they can. This experiment checks which.

Replaced wording: "In Experiment 1 ... a single ball fell the same way ... Does the same hold for two balls?" and "One ball can only tell you how it moves. Two balls ... This experiment looks at that distance in both cabins."

### Setup drawing and caption (new, after "What happens")
Drawing: the planet cabin on a grey "ground of a planet" strip and the rocket cabin with a flame; in each, a teal left ball and a red right ball, "1 m apart" and "2 m above the floor"; labels "Gravity pulls the balls down" and "A rocket pushes the cabin up". **No arrows are drawn on the balls**, because a converging pull would show the answer (§12).

> **How to read this drawing.** It is a sketch of the setup before anything is dropped, made for this page. It shows nothing that was measured or calculated, and it does not show what the balls do.
> - **The left box** is the planet cabin. It sits on the ground of a planet (the grey strip), so gravity pulls the balls toward the floor. **The right box** is the rocket cabin. It is in deep space, and the rocket flame under it pushes the whole cabin upward.
> - **The teal ball** is the left ball and **the red ball** is the right ball, in both cabins. They are the same colours in the animations below, so you can follow each one.
> - **"1 m apart"** is the gap between the two balls, side by side. **The thin grey line down the left side of each box** shows that the balls start 2 metres above the floor. A metre is a little more than a big stride.
>
> **Look at:** the two balls in each box, 1 m apart. **What it means:** they start in two different places, side by side and at rest, exactly the same in both boxes. **Why it matters:** because they start the same way, any difference you see later in the gap between them has to come from the cabin, not from the start.
> **Look at:** the planet box with its gravity label, and the rocket box with its flame. **What it means:** one box is pulled by a planet, the other is pushed by a rocket, and the page makes the two as strong as each other. **Why it matters:** this is Experiment 1's pair of boxes again, so any new difference is about having two balls, not about one box being stronger.
>
> **Where the real picture comes from.** *Imagined for explanation:* a drawing made for this page. It is not a photograph and not a measurement, and it carries no guess mark.

**Owner decision A (answered 2026-11-26: keep).** "A metre is a little more than a big stride" is my comparison (no source). Kept.

## 2. Tutor, new point 8 (after point 7, before the closing line)
> **8. A planet that pulled a comet apart.** Tides can do more than raise the sea. In July 1992 a comet, Shoemaker-Levy 9, passed very close to Jupiter. NASA says it was torn apart by tidal forces resulting from the planet's powerful gravity. The side of the comet nearer Jupiter was pulled harder than the side farther away, which is the same difference you met in point 5. When the Hubble Space Telescope photographed it on 17 May 1994, there were 21 fragments in a row, spanning about 114,000 km. That is about 9 times the width of the Earth (114,000 ÷ 12,742 = 8.9). In July 1994 the fragments hit Jupiter.

Numbers: 21, 114,000 km and 17 May 1994 are NASA's; 12,742 km is twice the 6,371 km Earth radius already used in point 6; 8.9 is calculated by `shoemakerLevy9Numbers()` (tested).
**Owner decision B (answered 2026-11-26: keep).** "The side of the comet nearer Jupiter was pulled harder ..." is my explanation of NASA's "tidal forces", using point 5's reasoning. The NASA pages say only "torn apart by tidal forces". Kept.

### Picture and caption (under point 8)
Image: `public/images/gravity-tidal/sl9-nasa-hubble-1994.jpg` (1280×640, the NASA page's 1280 rendition, 34 KB), credit "NASA/ESA, H. Weaver and E. Smith (STScI)", viewed before use.

> **A real photograph: the fragments of Comet Shoemaker-Levy 9, seen by Hubble on 17 May 1994.** *Image: NASA/ESA, H. Weaver and E. Smith (STScI).*
> **What you are looking at.** Each bright dot is one piece of the broken comet, and a faint fuzzy patch sits beside most of them. The pieces are in a line, and the line is about 114,000 km long.
> **Why it matters.** This is the stretching side of the tidal effect from point 5, at work on a real object far bigger than your cabin. Jupiter pulled the near side of the comet harder than the far side until the comet could no longer hold together.
> **Where the real picture comes from.** *Measured*: photographed by the Hubble Space Telescope. It is a real picture, not one of this page's drawings, and it carries no guess mark. The span and the count are NASA's; the comparison with the Earth is calculated here.

I left out colour claims: the pages say nothing about the image's colours, so the caption does not either.

## 3. Links after the tutor (two added, before NOAA)
> **NASA: "Comet Shoemaker-Levy 9"** — the story of the comet in the tutor's point 8: it passed close to Jupiter in July 1992, was torn apart by tidal forces from the planet's gravity, and its fragments hit Jupiter in July 1994. (NASA Science; page last updated 19 May 2025.) `https://science.nasa.gov/solar-system/comets/p-shoemaker-levy-9`
> **NASA: "Comet Shoemaker-Levy 9 Fragments (1994)"** — the Hubble photograph shown in the tutor, with NASA's caption: all 21 fragments, spanning about 114,000 km (710,000 miles). (NASA Science; image of 17 May 1994, credit NASA/ESA, H. Weaver and E. Smith, STScI; page last updated 2 November 2024.) `https://science.nasa.gov/resource/comet-shoemaker-levy-9-fragments-1994`

The list's lead-in now says "These pages name tides and say what a planet's pull can do ... Checked on 12 November 2026 (the two NASA Shoemaker-Levy 9 pages on 26 November 2026)."

## 4. Cabins
`LabelledCabin` now has the dark picture background (`#0b1020`), lighter green and red arrows, and a light "floor" line and label. **Gravity 5 uses the same component, so its cabins are dark too.** The older `Cabin` (Experiment 5) is unchanged.

## 5. Source table (§29 rule 3, dates checked)
| Item | Source | Checked | Status |
|---|---|---|---|
| Torn apart by tidal forces; close approach July 1992; impacts 16 to 22 July 1994; "more than 20 pieces" | NASA Science, "Comet Shoemaker-Levy 9" (page last updated 19 May 2025) | 2026-11-26, read by a helper (short quotes) | Read through a helper |
| 21 fragments, about 114,000 km (710,000 miles), image of 17 May 1994, credit NASA/ESA, H. Weaver and E. Smith (STScI) | NASA Science, "Comet Shoemaker-Levy 9 Fragments (1994)" (resource date 18 June 2019, updated 2 November 2024) | 2026-11-26, read by a helper | Read through a helper |
| The image | NASA Science asset (1280 px rendition), downloaded and viewed | 2026-11-26 | Seen. **Neither NASA page states reuse terms**; both link "NASA Brand & Usage Guidelines", which I did not read. Gravity 1 used a NASA photo on the same basis |
| ESA/Hubble copy (opo9413a, 8 February 1994) | esahubble.org | 2026-11-26, read by a helper | Not used: it gives no span or count and its page states no licence |

## 6. Checked and not checked
**Checked in a browser, 2026-11-26** (local server, main checkout): the intro setup drawing and its caption; the dark cabins after a run; the tutor's point 8, the Hubble photo (1280×640, loads), its caption and credit; both NASA links (right addresses, open in a new tab); Gravity 5's Part 1 cabins (dark, with the floor clock box). **Fixed after the check:** the caption now says "the thin grey line down the left side of each box" (the 2 m line is drawn in both boxes). **Seen, not changed:** the photo's alt text says "red-orange", which the visible caption does not (the photo is red); in Gravity 5's planet cabin the word "gravity" touches the teal ball at one moment of the animation.
**Not checked:** narrow widths; dark mode; a real learner; NASA's reuse terms; the pages beyond a helper's short quotes.
