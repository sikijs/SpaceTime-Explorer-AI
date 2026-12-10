# Re-audit draft wording: Cosmic Horizons Experiment 11 (The fastest spacecraft), step 2 of the second pass
Date: 2026-12-10 | **DRAFT for the owner's line-by-line approval (CLAUDE.md §28.1). Nothing here is built.** | Covers gap-report items 3 (hook), 4 (picture and more links) and 7 (dates). The field guide (item 4's other half) is a separate step, drafted after this one is approved. Items 1 and 2 (Start over, lock note) are already built, awaiting your browser check.

Sources: `11-reaudit-source-recheck.md` (2026-12-10) and a licence read of NASA's SVS pages 12992 and 12997 and NASA's Images and Media Usage Guidelines (read by a helper, 2026-12-10).

## 1. The hook (opens the introduction, above the status line and "The question")
Does not give the sign or size of the lag (Predictions 1 and 2, §12). Numbers 6,167,590 km and 192.22 km/s are already in the physics module (`PARKER`).

> **A machine is flying through the Sun's outer atmosphere, and it has done it thirty times.** On 24 December 2024 NASA's Parker Solar Probe passed 6.1 million kilometres above the Sun's surface, moving at about 192 kilometres every second. At that speed it would cross the Atlantic Ocean in about half a minute. No human-made object has ever gone faster, or flown closer to a star. Out there, two things are acting on its clock at once: how fast it moves and how strong the Sun's gravity is. In the last experiment you met both on the Moon. Here they are pushed to the most extreme values we have ever sent anything to. We are about to ask you to guess what that does to the probe's clock.

- "Half a minute" is 5,570 km (New York to London, about) divided by 192.22 km/s, about 29 seconds. It is a number typed from our own arithmetic. **Owner's choice:** (a) keep it and add a small tested function to the physics module (`crossingSeconds`), or (b) drop the sentence. I recommend (a). The 5,570 km distance is not from a source I read; I recommend saying "roughly the width of the Atlantic" without a number, or reading a source for it first.
- "Thirty times": the 30th close approach is NASA's own count (post of 9 December 2026). The first pass of 24 December 2024 was the 22nd, so "has done it thirty times" means thirty close approaches, not thirty at record distance. **Better wording to avoid that:** "it has now flown past the Sun thirty times". The bold line is changed to that in the final.
- "Outer atmosphere": the page does not yet say the probe flies through the Sun's atmosphere (the corona). I have **not** read a NASA page that says it for this exact flyby, so this phrase is dropped until I do. Replacement bold line: **"A spacecraft has now flown past the Sun thirty times, closer and faster than anything we have ever built."**

## 2. Dates and the status line ("as of December 2026")
**Status line (replaces `:948`):**
> Where this stands (as of December 2026): NASA's Parker Solar Probe is still flying close to the Sun. On 1 December 2026 it completed its 30th close approach, again within 3.8 million miles of the Sun's surface (NASA's post of 9 December 2026; the post gives no speed for this pass). Its record speed, about 430,000 miles an hour, was set on 24 December 2024 and, NASA says, matched on seven flybys up to 4 September 2026. The mission has been extended into 2029. What relativity says about its clock, and whether anyone has measured it, is shown after you press Run, so that you can guess first.

**"Why this spacecraft, and why now" paragraph:** the sentence "NASA reports that it has matched both records on every close approach since, most recently on 4 September 2026, its 29th close approach" is replaced by:
> NASA reports that it has matched the record distance on every close approach since, and the record speed on seven of them up to 4 September 2026 (the 29th). The 30th, on 1 December 2026, was again within 3.8 million miles; NASA's post gives no speed for it.

(Why: the 9 December post gives no speed for the 30th pass, so the page must not claim the speed was matched.)

**Links line (`:1067`):** "This page was written as of December 2026."
**Results status label (`:1417`):** "as of December 2026" only. **The rest of the label (Settled / A calculation) stays as it is.** I found no source reporting a mission measurement of the probe's clock, but a general web search is not proof of absence. I will say so in the status note, not on the page.

## 3. Links ("Want to know more?", above Part 1)
Added to the six already there. Each is fetched and read (by a helper, as summaries); the wording says what the learner will find.
- **NASA: Parker Solar Probe marks its 30th solar encounter** (`https://science.nasa.gov/blogs/parker-solar-probe/2026/12/09/nasas-parker-solar-probe-marks-30th-solar-encounter/`): NASA's account of the close approach of 1 December 2026, with its distance and what the team did.
- **NASA: Parker Solar Probe Beauty Images** (`https://svs.gsfc.nasa.gov/12997`): NASA's own set of photographs and artists' drawings of the probe, from which the pictures above are taken, with their credits.
- **NASA: Images and media usage guidelines** (`https://www.nasa.gov/nasa-brand-center/images-and-media/`): what NASA says about using its pictures. Optional; I would put it in the credit line instead.
- **Dropped or kept:** the NASA reference page (`nasa.gov/reference/parker-solar-probe`) is stale (updated March 2023) and gives an old record; its link text "its purpose and its launch in 2018" is still true. **Keep, but say "an older page"** (owner's choice).
- **To change on or after 16 December:** the SVS animation link `svs.gsfc.nasa.gov/5534` will redirect to `science.nasa.gov/svs/`. I will check where it lands once it does and then update it. Not changed now.
- **Not yet read, so not linked:** the Johns Hopkins APL mission page (`parkersolarprobe.jhuapl.edu`), which NASA's mission page points to. Candidate for the 88-day period; to be fetched.
- **§29 rule 3(c):** no plain official page found for "the probe's orbit period (88 days)" in the pages read. Recorded as a gap, not linked.

## 4. Pictures (credited, NASA; our captions written from what the files show)
Files would be copied to `public/images/cosmic-horizons-11/` so that they do not depend on the SVS redirect. The dev server then needs a restart and a hard reload (owner's note). Files: `psp-clean-room.jpg` (1024 by 774) and, if you want it, `psp-approach-illustration.jpg` (1024 by 576).

### Picture A (photograph), placed after "Why this spacecraft, and why now"
Credit line: **Credit: NASA/Johns Hopkins APL/Ed Whitman.** Source: NASA's Scientific Visualization Studio, "Parker Solar Probe Beauty Images" (released 12 July 2018). NASA says its images "generally are not subject to copyright in the United States" and asks that NASA be acknowledged as the source (NASA Images and Media Usage Guidelines, read 2026-12-10). The SVS page itself states no licence beyond its "Reproduction Guidelines" link, which was not fetched.

> **The Parker Solar Probe on the ground.** A photograph of the spacecraft in a clean room at Astrotech Space Operations in Titusville, Florida, on 6 July 2018, a month before launch and after its heat shield had been fitted.
>
> **How to read this picture.**
> - **The dark flat shape at the top** is the heat shield. NASA calls it the Thermal Protection System. NASA says it is about eight feet (2.4 metres) across, made of two panels of carbon composite around a thick carbon-foam core, with a white coating on the side that faces the Sun. In flight, the probe hides behind it.
> - **The grey, silver and black body below it** is the spacecraft itself, wrapped in thermal blankets. The round dish on the right and the round orange mission patch on the silver panel at the front are part of the spacecraft.
> - **The white room, the wheeled platform and the yellow floor lines** are the clean room, where the probe is kept free of dust.
>
> **What to look for**
> - **Look at:** the dark shield, and how it sits above the rest of the spacecraft. **What it means:** the Sun-facing side takes the heat; everything else stays in its shadow. **Why it matters:** the probe's clock is inside that shadow, in the same place as the rest of the machine, so the clock is an ordinary clock in an ordinary spacecraft, and anything that happens to it near the Sun comes from where it is and how fast it moves, not from anything special about the clock.
> - **Look at:** the people-sized details (the stepped platform, the wheels, the yellow lines). **What it means:** the probe is a machine you could walk round. **Why it matters:** the numbers in this experiment are about a real object that is being flown, not an idea.
>
> **Where the real picture comes from.** *Measured:* this is a photograph, taken by Ed Whitman for Johns Hopkins Applied Physics Laboratory on NASA's behalf. *Calculated here:* nothing. *Imagined for the question:* nothing.

(The second "what to look for" item is weak: it carries no physics. **I recommend dropping it** and keeping only the first. The claim "the probe's clock is inside that shadow" is my inference from the photograph and the shield's purpose, not a NASA statement about where the clock is; **I recommend rewording it to "the spacecraft's equipment is behind that shield"**, which NASA's description supports. Owner decides.)

### Picture B (artist's illustration), optional, placed beside the orbit drawing
Credit line: **Illustration: NASA/Johns Hopkins APL/Steve Gribben.** Same source page and licence note as Picture A.

> **An artist's drawing of the probe near the Sun.** This is an illustration, not a photograph. No camera has taken a picture like this.
>
> **How to read this picture.**
> - **The orange and red disc** behind the probe is the Sun's surface, shown close up with bright loops of glowing gas above it. It is drawn to look dramatic and is not to scale.
> - **The grey spacecraft in front** is the probe, shown from the side with two grey solar panels folded out and a yellow-and-silver arm on the right.
> - **Distances and sizes are not to scale.** At the real closest point the probe is about 6.1 million kilometres above the surface, which is about nine Sun-radii away, and the Sun would not fill the picture.
>
> **What to look for.** **Look at:** how large the Sun looks behind the probe. **What it means:** the drawing exaggerates how close the probe goes. **Why it matters:** the real closest point is the only place the probe is this near; Picture 1 and the orbit drawing below show the real distances.
>
> **Where the real picture comes from.** *Measured:* nothing. *Calculated here:* nothing. *Imagined:* the whole picture is an artist's idea of the view. It is here to show what kind of object the probe is, not to give any number.

(Check: 6,167,590 km / 695,700 km = 8.9 Sun-radii, so "about nine" is from the module's numbers. The statement that the Sun "would not fill the picture" is my reasoning, not a source's, and I'd soften it to "the Sun would look smaller than here". The phrases "solar panels folded out" and "an arm" are from my looking at the picture; NASA's caption says only "Illustration of NASA's Parker Solar Probe approaching the Sun". **Recommend: leave Picture B out** unless you want an illustration; A is enough and B adds an imagined element to a page about real numbers.)

## 5. What stays the same
The predictions and their buttons, the guess marks, every caption already built, the tables, the tutor, "Words and formulas" and the title. No physics changes. One possible small addition to the physics module: `crossingSeconds(distanceKm)` (decision 1 below), with a test.

## 6. Tests the build would add (render tests, as for Experiment 10)
- the hook appears before "The question." and contains none of: slow, lag, tick, faster, microsecond, millisecond, second a day, "35";
- "as of October 2026" no longer appears and "as of December 2026" does;
- the page names the 30th close approach and 1 December 2026, and does not say the speed was matched on the 30th;
- Picture A is present with its credit line, "How to read this picture", Look at / What it means / Why it matters and "Where the real picture comes from";
- every added link opens in a new tab.

## Decisions for the owner
1. **The hook:** approve the shorter bold line ("A spacecraft has now flown past the Sun thirty times, closer and faster than anything we have ever built.") and the paragraph, with (a) the Atlantic comparison kept as a tested function, (b) dropped, or (c) reworded without a number?
2. **Picture A:** approve (with the first "what to look for" item only and the reworded "equipment is behind that shield" line)?
3. **Picture B (the illustration):** leave out (recommended) or include?
4. **The older NASA reference page:** keep with "an older page" in its link text?
5. **The NASA usage-guidelines link:** a link in the list, or only inside the credit line (recommended)?
6. **After approval:** build, run tests, check in Chrome, then the field guide as the next separate step.

## Open items (carried to the status entry)
- The 88-day period is not confirmed by any NASA page read; the JHU APL page has not been fetched.
- The helper read the NASA pages as fetch summaries; the licence wording is quoted from its report and has not been read whole by me. The SVS page states no licence of its own.
- No source found, in two searches, reporting a mission measurement of the probe's clock (a general search, not proof of absence; one search returned only general spacecraft-timekeeping papers and a paper about a different probe).
- Dates: the spec's source table has "Sept. 16" for the 2025 approach where NASA's blog index says 15 September 2025 (25th approach). Not used on the page; to be corrected in the specification when you approve.
- The SVS animation link and the two image URLs change on 16 December 2026 (redirect to science.nasa.gov).
