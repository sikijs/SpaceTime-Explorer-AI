# Draft wording: Relativity of Time and Motion 4 (The light clock), added detail
Date: 2026-12-07 | Status: **Approved by the owner on 2026-12-07 ("all defaults") and built the same day, in two parts; the built page approved after review; committed as `8f7ec43` and `117efab`. Differences when built: the hook merges Option A with Option C's last two sentences; "The question" keeps its first three sentences only; the size drawing's axis runs from 0.1 m to a million km and the unsourced London to Rome comparison is dropped, as the default said; the triangle in stop 3 also got a full "How to read this drawing" caption (not in the draft); the 1.155 s rounding bug in the field-guide tool was found in Chrome and fixed. Was: DRAFT for the owner's approval (CLAUDE.md §28.1), nothing built, committed or changed in the app.** Answers to the gap report: "all defaults" (2026-12-07), including **decision 6: the "Why" section and the clocks-and-bars box are re-read line by line below (section 5)**. Models: Relativity 1 to 3 added-detail drafts (`03-enrichment-draft-wording.md`).

Every quotation below was fetched on 2026-12-07 **through a summarising fetch tool** (it limits quotes to about 125 characters), so quotes are extracts and must be checked against the live page before they go on the page. Unit conversions and all arithmetic are ours.

**The §12 rule for this page.** The learner predicts the moving clock's tick at 0.5c. Before Part 1 nothing may print that tick (1.155 s), the 0.866 factor, or any worked 0.5c case. Everything in sections 2 to 4 is about **the rest clock, the size of a light clock, and what real clocks tick on**. The page already tells the learner that a moving clock counts less time (that was Relativity 3), so the hook may say so; it may not say by how much at 0.5c.

---
## 1. Research findings (fetched 2026-12-07 unless stated)

| Idea | Source | What it says |
|---|---|---|
| Light clock sizes and tick rates | Einstein Online (Max Planck Institute for Gravitational Physics), Markus Pössel, "From light clocks to time dilation", *Einstein Online* Band 13 (2021), 1004. **Re-read through a helper, not by me** | "If the mirrors are placed at a distance of 150,000 kilometers, our light clock ticks exactly once per second." "at a mirror distance of only 15 centimeters, for example, our clock would tick every billionth of a second." **This confirms the page's "15 cm, about a billion ticks a second" (open item G7a)** |
| Speed of light is the same for all observers | same page | "the postulate of the constancy of the speed of light: light travels at the constant speed of 299,792,458 meters per second" (the sentence goes on "or about 300,000 kilometers per second") |
| Triangle / Pythagoras | same page | **Not on the page.** It shows a "zigzag" path, with one example at "about 86.7 percent of the speed of light" where "the zigzag path is exactly twice as long as the vertical up-and-down" and "it takes twice as long" |
| Einstein Online's pictures | same page | Four images (two animated GIFs, two JPGs), each marked "© Daniela Leitner, Markus Pössel – Einstein Online"; **no licence stated**. So **we do not embed them**; we link |
| What a clock is, and what an atomic clock ticks on | NIST, "How do atomic clocks work?" (created 22 Aug 2024, updated 21 Aug 2026) | "A clock is, at its core, a marriage of two components: a mechanism that oscillates, or ticks with a steady beat, and a device that counts those beats and displays the time." "What ticks in an atomic clock are the light waves used to energize atoms." Cesium: "9,192,631,770 cycles" of light make one second |
| Optical clocks | NIST, "Optical Clocks: The Future of Time" (updated 20 Jul 2026) | atoms with "frequencies of light that are visible to the human eye"; "The microwaves that power beam clocks and fountain clocks oscillate nearly 10 billion times per second." "A visible light wave can pack 100,000 times more oscillations into a second" (the page gives **no** exact optical figure) |
| An optical clock's rate | NIST news, "NIST Pair of Aluminum Atomic Clocks Reveal Einstein's Relativity at a Personal Scale" (23 Sep 2010, updated 3 Feb 2025) | the ion "vibrates between two energy levels over a million billion times per second" |
| NIST photograph | NIST image page "Ytterbium Lattice Atomic Clock": "NIST's ultra-stable ytterbium lattice atomic clock." Credit **Burrus/NIST**, created 22 Aug 2013, ref. 13PML032. Also captioned "Optical lattice clock at NIST" on the "Optical Clocks" page | Direct file: `nist.gov/sites/default/files/images/2017/01/23/ytterbium_lattice_atomic_clock.jpg`. **Pixel size: not on the page. Licence: not on the image page** |
| NIST reuse | NIST, "Copyrights & Disclaimers" (updated 2 Jun 2026) | "With the exception of material marked as copyrighted, information presented on NIST sites are considered public information and may be distributed or copied." "Use of appropriate byline/photo/image credits is requested." No separate statement about photographs |
| Real tests | NIST, "Putting Einstein to the Test" (created 3 Apr 2025) | "Each test confirmed Einstein's predictions that moving clocks tick more slowly than stationary ones" (so it **states the effect: after the run only**). GPS: "atomic clocks aboard GPS satellites run 38 microseconds per day faster than earthbound clocks" (gravity and speed together; Gravity 9 covers it) |
| The speed of light, plain | NASA Glenn, "How 'Fast' is the Speed of Light?" (no date or author on the page): "Light travels at a constant, finite speed of 186,000 mi/sec." Circles the equator "approximately 7.5 times in one second". NASA Science, "How Big is Our Galaxy, the Milky Way?" (updated 13 Nov 2026): "In one second, light travels 186,000 miles (300,000 km)." and "We use light-time to measure the vast distances of space. It's the distance that light travels in a specific period of time." | **Light-second:** the word appears only in an image name and alt text, so this is **the nearest page, not a definition** (see gaps) |
| Reference frame | Einstein Online dictionary, "inertial observer" page (Max Planck Institute for Gravitational Physics; no author or date). Its appended "reference frame" entry: "An object together with a recipe to determine locations relative to that object and to measure time, is called a reference frame." and "whenever there is talk about a moving clock, one must give the additional information: Moving relative to whom or what?" | A **partial** answer to the gap on "reference frame". The first paragraph is more technical ("the first law of classical mechanics"), so this is flagged |
| Moon distance (for the hook) | NASA Glenn, read 2026-12-06 for Relativity 3: "The moon is about 1.3 light-seconds away" | used for "more than a third of the way to the Moon" (**our arithmetic**: 0.5 ÷ 1.3 ≈ 0.38) |

**Arithmetic (ours, c = 299,792,458 m/s exactly).** One round trip is twice the gap, 2L. Tick time = 2L ÷ c. Gap half a light-second (149,896 km): 1 s, 1 tick a second. Gap 1,000 km: 0.00667 s, about **150** ticks a second. Gap 1 m: 6.67 ns, about **150 million** ticks a second. Gap 15 cm: 0.3 m ÷ 299,792,458 m/s = 1.0007 ns, about **1 billion** (999,308,193) ticks a second. A speed with a tick exactly twice as long: 1 − v² = 1 ÷ 4, so v = √0.75 = **0.8660** c (Einstein Online says "about 86.7 percent"; **our 86.6 and its 86.7 differ in the last digit; we use our own and say so**).

**Found but not used.** NASA Goddard's "Frames of Reference: The Basics" (Stern, archival, 2004, vector algebra: not plain, and it does not mention time). Light-minute: NASA's page gives both 17,960,000 and 18,000,000 km, so it is not used.
**Not read, so not used.** The 2010 paper (*Science* 329, 1630) itself; any official page on the triangle derivation; any NASA/ESA/CERN page on the light clock (the search found only Einstein Online and NIST).

---
## 2. The hook (new introduction opening, above "The question")
None gives the answer to the prediction. **Recommendation: Option A with Option C's last two sentences.**

**Option A, "A clock you could watch tick"**
> **A clock you could watch tick.** Imagine a clock whose tick is a flash of light bouncing between two mirrors. Put the mirrors 150,000 kilometres apart, more than a third of the way to the Moon, and the flash needs exactly one second to go up and back: *tick*. Move the mirrors to just 15 centimetres apart and the same clock ticks about a billion times every second.
> Either way it is only two mirrors and a flash of light. In the last chapter a clock that moved counted less time than the clocks in the lab. This chapter opens that kind of clock up to see why.

(Sources: Einstein Online for 150,000 km and 15 cm; NASA Glenn for the Moon, with our division. "A clock that moved counted less time" repeats what "A moving clock" showed and what the existing "The question" already says.)

**Option B, "A clock that ticks on light"**
> **The best clocks in the world tick on light.** A clock NIST built in 2010 counted a single atom swinging "over a million billion times per second", and what it counted was a wave of light. A light clock is the same idea made big enough to follow with your eyes: a flash of light, two mirrors, and a count of the trips.
> In the last chapter a clock that moved counted less time than the clocks in the lab. Now we open that kind of clock up.

(One slight care: the NIST clock counts an atom's vibration, driven by laser light; the page says "What ticks in an atomic clock are the light waves used to energize atoms". "A wave of light" follows that sentence.)

**Option C, "What can a clock do?"**
> **A clock is only a steady beat and something to count it.** That is all NIST says a clock is. So what could such a machine possibly do to count *less* time just because it is moving? To find out, we build the simplest clock there is.

(Pure curiosity; no figures. Used as the last two sentences of A if you prefer a question: *"A clock is only a steady beat and something that counts it. So what could such a machine do to count less time just because it moves?"*)

**Where the existing text goes:** after the hook come "The question" (now the second paragraph, shortened: *"In 'A moving clock', the moving clock measured less time than the lab clock. This effect is called time dilation. But why does it happen?"*), "What a light clock is", "How far apart are the mirrors?" (updated, section 3), the new "Is there a real clock like this?", the "Why" section, "What happens", "Your job", "Your guess and the real pictures", "How this differs…", "Some new words" and "What we assume", unchanged except where noted.

---
## 3. Pictures and the size of a light clock
**3.1 "How far apart are the mirrors?"** (the existing paragraph, with the 15 cm sentence sourced and pointed to the drawing). Replace *"Real light clocks are much smaller: with the mirrors only 15 cm apart, a clock would tick about a billion times a second."* by *"A smaller clock ticks faster. Einstein Online's example is a clock with its mirrors only 15 centimetres apart: it would tick about once every billionth of a second, a billion times a second. The drawing below shows four sizes. We use the giant clock so that the numbers are easy to read."*

**3.2 Our own drawing "From a giant clock to a small one"** (after that paragraph). A vertical or horizontal list of four clocks, each a small pair of mirrors with a flash, **drawn on a times-ten-style scale** (labelled). For each: mirror gap and ticks a second. Green for this experiment's clock; grey for the others. **Nothing white, no pink or amber**, no moving clock. Rungs:

| Mirror gap | One tick (our arithmetic) | Ticks a second |
|---|---|---|
| half a light-second, about 150,000 km (**this experiment**, green) | 1 second | 1 |
| 1,000 km | 0.0067 s | about 150 |
| 1 metre | 6.7 billionths of a second | about 150 million |
| 15 centimetres (Einstein Online's example) | 1.0 billionth of a second | about 1 billion |

Caption:
> **How to read this drawing.** It shows four light clocks of different sizes. Each is two mirrors with a flash of light going up and back down between them. The **green** clock is the one this experiment uses. The **grey** ones are smaller. Under each is the distance between its mirrors and **how many times a second it ticks**. A tick is one trip up and back. 1,000 km is about the distance from London to Rome; *(**question 4: keep this comparison?** It is a general fact I have not sourced; the default is to drop it)*. A **billionth of a second** is called a nanosecond.
> **A worked moment.** The 15 cm clock: the flash goes up 15 cm and down 15 cm, 30 cm in all, which is 0.3 metres. Light goes 299,792,458 metres every second. So one tick takes 0.3 ÷ 299,792,458 ≈ 0.000000001 second, a billionth of a second. In one second there are about a billion such ticks.
> **What to look for.** **Look at** the green clock and the 15 cm clock. **What it means:** the green clock ticks once a second; the small one ticks about a billion times a second, a billion times faster. **Why it matters:** the size of the clock only sets how fast it ticks. This experiment uses the giant one because one tick is slow enough to follow. **Look at** the numbers as the mirrors get closer. **What it means:** every time the gap is cut to a thousandth, the ticking gets a thousand times faster. **Why it matters:** a tick is a distance divided by a speed; a shorter distance means a shorter tick.
> **Where the real picture comes from.** The 15 cm and 150,000 km figures are Einstein Online's examples. The 1,000 km and 1 metre rows and every tick rate are **calculated here** from the speed of light. Light clocks this exact do not exist; they are **imagined** ideal clocks. Nothing is measured.

**3.3 New introduction paragraph "Is there a real clock like this?"** with the NIST photograph.
> **Is there a real clock like this?** Real clocks do not bounce light between mirrors 150,000 km apart. But the best clocks in the world do count light. NIST says a clock is "a marriage of two components: a mechanism that oscillates, or ticks with a steady beat, and a device that counts those beats", and in an atomic clock, "what ticks … are the light waves used to energize atoms". A NIST clock built in 2010 counted a vibration of "over a million billion times per second". At that rate one tick lasts about a millionth of a billionth of a second. A mirror light clock with that tick would need mirrors only about 0.00015 millimetres apart (**our arithmetic**: light goes 0.3 millionths of a metre in that time, and the flash must go up and down, so each trip is half that). Not the same machine, but the same idea: a steady beat and something to count it.

Photograph: **NIST's ytterbium lattice atomic clock** (Burrus/NIST, 22 August 2013; NIST says its pages are "public information" except where marked copyrighted and requests a credit; pixel size to be read at build). Caption:
> *"A real clock whose ticks are the swings of light. This is NIST's ytterbium lattice atomic clock: atoms, made in the oven (the large metal cylinder on the left), are held in the vacuum chamber in the centre and probed by laser light carried to the clock by five fibres. Photo: Burrus/NIST."* (Closely follows NIST's own caption: "Ytterbium atoms are generated in an oven … and sent to a vacuum chamber … to be manipulated and probed by lasers. Laser light is transported to the clock by five fibers".)
> **Where the real picture comes from.** A photograph taken by NIST (credit Burrus/NIST). It is not a mirror light clock. The 0.00015 mm sum is our own.

*(Open: the image page states no licence; the reuse rests on NIST's general copyright page, as with the Relativity 1 and 2 NIST pictures. Tell the owner to restart the dev server when the image is added.)*

**Not embedded:** Einstein Online's animations (© Leitner and Pössel, no licence stated). They are linked from the list.

---
## 4. Links
**Before Part 1** (they give nothing away):
1. NASA Science, "How Big is Our Galaxy, the Milky Way?" (read today, page updated 13 Nov 2026): light's distance in a second and "light-time". **Replaces** the existing "Our Milky Way Galaxy: How Big is Space?" address, which I did not re-fetch today (the old address may redirect; owner to say).
2. NASA Glenn, "How 'Fast' is the Speed of Light?": a three-sentence, plain page with everyday comparisons (no date on the page).
3. NIST, "Meet the Constants" (read 2026-12-06 for Relativity 3, updated 10 Sep 2026): the exact speed of light, 299,792,458 m/s.
4. NIST, "How do atomic clocks work?": what a clock is (a beat plus a counter) and what an atomic clock ticks on.
5. NIST, "Optical Clocks: The Future of Time": clocks that tick on visible light.
6. Einstein Online, "From light clocks to time dilation" (the existing link, re-read today): the light clock with animations. Keep before Part 1, as approved, **because the introduction already explains the whole reason**.
7. Einstein Online dictionary, "inertial observer" (with its "reference frame" entry), labelled **"a more technical page"**: partial answer for "reference frame" (§29 rule 3(c)).

**After the tutor ("Going further"):** NIST, "Putting Einstein to the Test" (states the effect); NIST's 2010 news release (a clock moving at "about 20 miles per hour", read for Relativity 3); NASA Space Place, "Is Time Travel Possible?" (a simpler read; read for Relativity 3); ESA, "Clocks, gravity, and the limits of relativity" (**advanced**, flagged; read for Relativity 3). Pointers, not links: Relativity 3 (real tests), Evidence and Imagination 4 (muons), Gravity 9 (clocks in orbit).
**Gaps (§29 rule 3(c)), searched 2026-12-07:** "light-second" has no plain official **definition**; the nearest page is NASA Science's "light-time" page above, which only shows the word in a graphic. "Reference frame": the Einstein Online dictionary gives a one-sentence definition, **partly** closing the gap; NASA Goddard's archival page was read and rejected (technical). "Time dilation" as a plain page: only NIST's "Putting Einstein to the Test" and Einstein Online (both linked). No official page derives the light-clock triangle, apart from Einstein Online's picture, which has no triangle. The 2010 paper not read.

---
## 5. The existing "Why" section, the clocks-and-bars box and the tutor, read line by line (decision 6)
I read all of `LightClockWhy.tsx`, the clocks-and-bars box (`Experiment4.tsx` 640 to 715) and `Experiment4Tutor.tsx`. **The arithmetic in every step checks** (1 s at rest; 3-4-5 at 0.6c; 1.25 s; 8 s over 10 lab seconds; 1 ÷ 1.25 = 0.8). Four wording points for you to decide; everything else stays as approved.

| # | Where | What I found | Proposed change (default **A**) |
|---|---|---|---|
| W1 | "Why" Step 2, last lines: "…both trips leaning the same way along the direction of motion. That is an upside-down 'V'." | An upside-down V has its two legs leaning **opposite ways on the page**, so "leaning the same way" may puzzle a careful reader. What is true is that **both trips go forward**. | **A (default):** "…both trips carry the flash forward along the direction of motion. That is an upside-down 'V'." **B:** leave. |
| W2 | "Why" Step 7: "If a light clock and some other clock were side by side, they could not disagree, so the other clock must slow down in the same way." (the step itself says it "goes a little beyond") | The reason is left out. Why could they not disagree? Because a traveller could then tell that they were moving by comparing the two, without looking outside. | **A (default):** add one sentence: "If they could disagree, someone riding with them could tell they were moving just by comparing the two, without looking outside." No new term. **B:** leave as it is. (Whether "motion at a steady speed cannot be felt" is covered in Relativity 5 I have not checked; the sentence stands without it.) |
| W3 | Tutor, formula paragraph: "It never quite reaches 0, because v always stays below 1 — the clock never quite reaches light speed." | Stated as fact with no source or reason on this page. It is correct, and Relativity 5 is "Why can't light go faster?", so the page should defer. | **A (default):** keep and add "(the next chapter looks at why)". **B:** leave. |
| W4 | Tutor, traveller paragraph: "a traveller who ages one year on the ship could find that many years have gone by on the lab's clocks." | "Could" is cautious and the specification marks it as owner-approved; it is outside the light clock's own physics, and the twin paradox is Relativity 10. | **Keep as approved** (no change). |

The clocks-and-bars box (stopwatch: 62 s at the finish and a 20 s lap; the table; "That difference is time dilation") reads correctly and I propose **no change**. The blanket approval of 2026-11-11 is replaced by yours on this section.

---
## 6. Tutor: new points after the explanation (old point 4, "What comes next", becomes point 7)
Shown only after the guess is marked and the explanation read, so they may state the effect.

**4. Real clocks tick on light too.** The mirror clock is imaginary, but the idea is real. NIST says a clock is a steady beat and something that counts it, and in an atomic clock the beat is light: a NIST clock built in 2010 counted a vibration of "over a million billion times per second". One tick of that clock is about a millionth of a billionth of a second. A mirror clock with that tick would need mirrors about 0.00015 millimetres apart. We use a giant one so that you can follow a single tick. *(Sources: NIST; the last two sums are ours. Same figures as the introduction's "Is there a real clock like this?", so this point only points back to it: **question 3, keep or drop**.)*

**5. A tick exactly twice as long.** At what speed would a moving clock's tick take twice as long as the rest clock's? A tick of 2 seconds. The flash goes up the slant for 1 second, so the slant is 1 light-second long, while the clock rises only 0.5, so the sideways part is √(1² − 0.5²) = √0.75 ≈ 0.866 light-seconds in that second: the clock moves at 0.866c. Try **0.866** as "other" in Part 2: the tick is 2.000 seconds. *(Numbers from the module. Einstein Online gives the same example as "about 86.7 percent"; our figure is 86.6, the last digit differs.)*

**6. How do we know?** NIST says that clocks on aeroplanes, satellites and skyscrapers have all been compared with clocks on the ground, and that "each test confirmed Einstein's predictions that moving clocks tick more slowly than stationary ones". The real tests are described in **Relativity 3 ("A moving clock")**, with the muon in **Evidence and Imagination 4** and clocks in orbit in **Gravity 9**. This chapter adds one thing: these tests show *that* a moving clock counts less; this chapter's light clock shows *why*. *(No figure is repeated.)*

**7. What comes next.** (the old point 4, unchanged)

---
## 7. Words box additions
Before the run: **Frequency** (how many times a second something repeats); **Ticks per second**, formula *ticks per second = c ÷ (2 × mirror gap)*, worked example: gap 0.15 m, 299,792,458 ÷ 0.3 ≈ 999,000,000, about a billion; **Nanosecond** (a billionth of a second, as in Relativity 2); **Atomic clock** (a clock whose beat is light tuned to atoms, as NIST says); **Optical clock** (an atomic clock that uses visible light). After the run only: nothing is added (the "shrinking factor" is already in the tutor).

---
## 8. Field guide after the tutor ("Build a light clock")
Four short stops with links beside each and one interactive element.
1. **Build a light clock (interactive).** Choose a mirror gap (half a light-second; 1,000 km; 1 m; 15 cm) and a speed (0, 0.5, 0.866 or 0.99, or type one). It shows: ticks a second at rest; one tick at rest; one tick of the same clock moving, seen from the lab; and *how many times longer*. **The "how many times longer" does not change with the size, only with the speed.** Text: *"These are your own numbers. They are ideal clocks with a flash going straight up and down; the numbers are not a measurement of any real clock."*
2. **Real clocks that tick on light.** NIST's photograph (again, with credit), the 2010 clock and the optical clocks page, with the flagged limits (a clock counting an atom is not a mirror clock).
3. **A tick exactly twice as long.** The 0.866 triangle (sides 0.5, 0.866 and 1) drawn with the learner's tool from the module; a link to Einstein Online's animation, which is not embedded (© noted).
4. **Where this has been tested.** The pointers in point 6 and the NIST "Putting Einstein to the Test" link.
Closing **source note** lists our own words (section 10).

---
## 9. Physics module (new, tested first, deliberately broken)
In `lightClockExperiment.ts`, the existing functions and results unchanged: `SPEED_OF_LIGHT_M_PER_S` (299,792,458, exact); `lightClockAtGap(gapMetres, velocity)` (rest tick = 2L ÷ c, ticks per second, moving tick, "times longer"; rejects a gap ≤ 0 or velocity outside 0 ≤ v < c); `GAP_LADDER` (the four rungs and their sources); `speedForTickFactor(factor)` (v = √(1 − 1/f²); factor 2 gives 0.8660; factor must be ≥ 1); `mirrorGapForTickRate(ticksPerSecond)` (the 0.00015 mm sum). Tests: the four rungs, the exact 15 cm figure (0.3 ÷ 299,792,458), the factor is the same at every gap, the twice-as-long case (0.866 gives 2.000), the round trip with `runLightClockExperiment` at the half-light-second gap (1.155 at 0.5c), and the error cases.

---
## 10. Own text, not from a read page (flagged on the page)
The size drawing and its rows for 1,000 km and 1 m; "more than a third of the way to the Moon" (0.5 ÷ 1.3); "each cut to a thousandth makes ticking a thousand times faster"; the 0.00015 mm sum; the 0.866 case and its triangle; "the size only sets how fast it ticks"; "these tests show *that*, this one shows *why*"; the three proposed edits W1 to W3.

## 11. Open (§29 rule 3(c))
No plain official definition of "light-second"; "reference frame" only partly closed (a more technical dictionary entry); the old NASA "How Big is Space?" address not re-fetched; the 2010 paper not read; the Einstein Online page, NIST pages and NASA pages were read **through a summarising tool**, so quotes are extracts; the NIST photograph's licence rests on NIST's general statement and its pixel size is unread; Einstein Online's animations are © and linked only; not checked: how it looks, narrow widths, dark mode, the drawing code.

## 12. Questions for the owner ("all defaults" is a valid answer)
1. **Hook:** A with C's last two sentences (default), or B, or C alone?
2. **Pictures:** our four-size drawing and the NIST ytterbium photograph in the introduction (default)?
3. **Tutor:** new points 4, 5, 6 before "What comes next" (now 7); **keep point 4**, which repeats the introduction's NIST sum (default), or drop it?
4. **"1,000 km is about the distance from London to Rome"** in the caption: unsourced, so **drop it** (default).
5. **Links:** replace the old NASA "How Big is Space?" address with "How Big is Our Galaxy?" (default); add NASA Glenn's speed page, the three NIST pages and the Einstein Online dictionary entry (flagged "more technical") (default)?
6. **"Why" section and tutor wording:** W1 A, W2 A, W3 A, W4 keep (defaults)?
7. **Words-box additions** as in section 7 (default)?
8. **Field guide:** the four stops, with "Build a light clock" (default)?
9. **Pace:** after your approval, physics and tests first (with deliberate breaks), then the interface in two parts, then your review in a browser; specification, status file and commits only after your review.
