# Draft wording: Relativity of Time and Motion 2 (Two Clocks at Rest), added detail
Date: 2026-12-06 | Status: **Approved by the owner on 2026-12-06 ("all defaults") and built the same day, in two parts; committed as `8616062` and `928623b`. Differences when built: the Schriever photograph moved from the introduction to the field guide, and the rack photograph took its place, because the Schriever photograph shows two displays with the same digits and would hint the answer (§12); "the world's two best-known time-keeping laboratories" became "two time-keeping laboratories in the United States"; the NASA Glenn stop was left out; `nanosecondsToLightFeet` and the facts object were added to the module. Was: DRAFT for the owner's approval (CLAUDE.md §28.1), nothing built.** Owner's answer of 2026-12-06: "all defaults" to the nine questions of `02-enrichment-gap-report.md` (which includes using BIPM's "about 80 laboratories" in both chapters). Standing rule: the introduction must hook the learner and be exciting.

Every quotation below was fetched on 2026-12-06 **through a summarising fetch tool**, so quotes are near-verbatim and must be checked against the live page before they go on the page.

---
## 1. Research findings

| Idea | Source (fetched 2026-12-06) | What it says |
|---|---|---|
| Counts for UTC | BIPM, "UTC" (undated) | "computed by the BIPM from clock and time-transfer data contributed by around 80 time laboratories worldwide and approximately 450 atomic clocks" |
| The same, NIST's version | NIST, "How Do We Know What Time It Is?" (updated 28 May 2025) | "Some 90 other labs around the world send data from around 450 clocks to BIPM as well" (**the two pages disagree: about 80 and about 90 laboratories**) |
| NIST and the Naval Observatory | the same NIST page | "They have agreed to sync their time scales to within 20 nanoseconds (billionths of a second) and compare them regularly via satellite" |
| Circular T | BIPM, "Circular T" (page lists Jan 2026 back to Jan 1988); NIST page above | a monthly publication; gives "the differences [UTC – UTC(k)] every five days, for about 80 institutes"; published monthly without interruption since 1 March 1988 |
| A national time scale | NIST, "Introduction to UTC(NIST)" (updated 29 May 2026) | kept with "an 'ensemble' of atomic clocks": "10 to 15 clocks, all of which reside in the NIST laboratories in Boulder, Colorado"; a weighted average in which some clocks are given more "weight"; "typically differs from UTC by less than three billionths of a second (3 ns)" |
| How the weights work | NIST, "How UTC(NIST) Works" (updated 2 Jan 2026) | the most stable clocks get the most weight |
| A nanosecond | NIST blog, "Auld Lang 'Time'…" (28 Dec 2023) | "A nanosecond is one billionth of a second"; light "travels about 1 foot in a nanosecond" |
| A frame of reference | **No plain official page found** (see section 6) | |

**Two figures that must not be mixed:** NIST's UTC(NIST) is typically within 3 ns of UTC; NIST and the Naval Observatory agree to within 20 ns. They are different comparisons.

**A sentence already on the page is not on any page I read.** Tutor point 3 (and the 2026-11-08 source table) say NIST's and the Naval Observatory's time scales "rarely drift more than a few nanoseconds apart". Re-reading NIST's page found only "sync their time scales to within 20 nanoseconds". The draft below replaces it with NIST's own wording.

**Not read, so not used:** every US Naval Observatory page (HTTP 403), so no USNO clock count and no USNO statement; any plain official page on the *causes* of clock drift (temperature, ageing parts); a NIST page for the NIST time-scale photograph.

---
## 2. The hook (new introduction opening, above "The question")
All three give no answer to Prediction 1 (§12): none says whether this page's clocks agree. **Recommendation: Option A, with Option C's last paragraph.**

**Option A, "A billionth of a second"**
> **A nanosecond is one billionth of a second.** In that time, NIST says, light travels about one foot. Now think of the world's two best-known time-keeping laboratories, NIST in the United States and the US Naval Observatory. They have agreed to keep their clocks in step to within 20 of those nanoseconds, and they check this regularly. **Why does anyone have to *check* whether two clocks agree?**
> That is the question of this chapter, asked of two very simple clocks. Put two clocks in two different places, and let them run. Will they agree?

(All of it is from NIST's page and blog. "Light travels about one foot in a nanosecond" brings in the speed of light **as a size comparison only**; the specification's exclusions do not list it, but Relativity 5 teaches it. **Needs your decision, question 5.**)

**Option B, "The report card"**
> **Every month, the world's clocks get a report card.** The BIPM, which computes the world's official time, publishes a report called Circular T. For about 80 laboratories it lists how far each laboratory's own time is from the shared world time, with a value every five days. Even the best clocks in the world are checked, and their owners are told how they did.
> In this chapter you will ask the question behind that report card, of two very simple clocks.

**Option C, "Left alone"**
> **Imagine two clocks left completely alone in two different places.** Nothing touches them. Nobody adjusts them. They both start at 00:00:00 and run side by side for a while.
> Will they still agree? That is what you are about to find out, and it is a better question than it sounds.

**Where the existing text goes:** after the hook come "The question", "Why even ask this", "What happens", the blue reference-frame box (now with its drawing, section 3), "How real clocks in different places are checked" (updated, section 5), "Your job", "Your guesses and the real pictures", "Some new words" and "What we assume". "The question" begins "In 'One clock', one clock measured…" and stays.

---
## 3. Pictures
**In the introduction**
1. **Our own drawing "A room is a reference frame"**, under the blue box. A room seen from above: Clock A on one wall and Clock B on another, two people sitting still, a double-headed line between the clocks labelled "distance stays the same", and a small "0" arrow on each clock, person and the line, labelled "not moving compared with the others". Neutral grey and the page's blue; **nothing white**.
   Caption:
   > **How to read this drawing.** It shows a room seen from above, as a map. **The two boxes labelled Clock A and Clock B** are clocks fixed at different places. **The two people** are sitting still. **The double-headed line** joins the two clocks; it is labelled because the distance between them stays the same. **The small "0" next to each** means that thing is not moving compared with the others.
   > **A worked moment.** Clock A is 4 metres from Clock B. Ten seconds later it is still 4 metres away, because neither moved. A group like this, standing still relative to one another, is what we call one **reference frame**.
   > **What to look for:** **Look at** the line between the clocks. **What it means:** its length does not change. **Why it matters:** that is the test for belonging to one reference frame: nothing in the group moves compared with the others.
   > **Where the real picture comes from.** Our own drawing. Nothing in it was measured or imagined; the 4 metres is only an example. (Section 6: the idea of a reference frame is explained in our own words.)
2. **A room of atomic clocks, a backup site.** U.S. Space Force photo of the US Naval Observatory's alternate master clock room at Schriever Space Force Base, 27 October 2023, public domain (a work of a Space Force member). Credit line: *"U.S. Space Force SBD1 photo by Airman 1st Class Justin Todd (VIRIN 231027-F-JC347-1007), via Wikimedia Commons."* Caption: *"Racks of atomic clocks in a backup clock room. Wikimedia Commons describes it as the Naval Observatory's alternate clock site in Colorado, kept in step with the main one in Washington, D.C. It shows that even a national time-keeper uses clocks in different places and keeps them in agreement."*
   **Caution:** the description and the "kept in step" claim are Commons' words. I could not fetch a USNO page (403) to confirm them, so the caption will say "Wikimedia Commons describes it as". The photo itself is a US federal work and clean.

**In the field guide only**
3. **A rack of cesium clocks with a hydrogen maser (USNO Master Clock ensemble, Washington D.C.).** US Navy work, public domain, credit "US Naval Observatory", 600 × 357 px (small, shown small). Caption: *"A row of atomic clocks side by side, with a hydrogen maser, a different kind of atomic clock, in front. An 'ensemble' means a group like this used together."*

**Rejected or unused:** "U.S. Naval Observatory Master Clock.jpg" (CC BY 2.0, Tony Webster; 36 MB, would need resizing and a CC BY credit); the NIST hydrogen-maser array photograph (no licence found on a NIST page); the ALMA maser (CC BY 4.0; direct URL unverified). **Gaps:** no BIPM, PTB or NPL hall, no licensed UTC world map, no photograph of two clocks side by side.

---
## 4. Links
**Before Part 1 (introduction):**
1. NIST, "How Do We Know What Time It Is?": how a worldwide network of clocks is compared to make one shared time (existing; re-read, updated May 2025).
2. BIPM, "Coordinated Universal Time (UTC)": how the world's official time is computed, with about 450 clocks (new).
3. BIPM, "Circular T": the monthly report that tells each laboratory how far its time is from the world's (new).
4. NIST, "Introduction to UTC(NIST)": how one country keeps its time with a group of clocks (new).
5. NIST blog, "Auld Lang 'Time'…": what a nanosecond is, in everyday terms. *(A blog by NIST staff, so one author's voice.)* (new)

**After the tutor ("Going further"):**
6. NIST, "How UTC(NIST) Works": how the most steady clocks are given the most weight (new).
7. NIST blog, "Keeping Time at NIST" (23 June 2020): a history of how NIST has kept time (fetched; new).
8. *Optional, your decision (question 4):* NASA Glenn, "Relative Velocity – Ground Reference" and "Aircraft Reference": two plain pages on measuring speed from the ground or from the plane. **They define a "reference point", not a frame, and have no clocks;** they are linked only as "choosing what you measure from", never as a definition of a reference frame.

**Gaps (§29 rule 3(c)):** a plain official page defining a reference frame: none found (searched 2026-11-08 and 2026-12-06: NASA Glenn and Goddard, UNSW; pages from AMNH, Fermilab, Monash, Physics Classroom and PhET returned 403 or unreadable files; no results from NASA Space Place, ESA or CERN). The NASA Goddard "Lesson 23" page stays unlinked (it states that time flows differently in two frames, which is a later chapter's discovery). A USNO page: all returned 403. A plain page on why clocks drift: none found.

---
## 5. Corrections and additions to the text already on the page
**Introduction paragraph "How real clocks in different places are checked"** (replaces the 2026-11-08 text; the laboratory count follows BIPM, as you answered):
> Real clocks are not simply trusted to agree. About 450 atomic clocks in about 80 laboratories around the world are compared with each other all the time, and every month the BIPM, the international bureau that computes the world's time, publishes how far each laboratory's own time is from the shared world time. You met this world time, called UTC, in "One clock". The clocks on this page are an idealized version: they are set to the same reading at the start and nothing disturbs them.

(The clause "the international bureau that computes the world's time" is from BIPM's UTC page; the sentence "nothing disturbs them" is the page's existing idealization.)

**Tutor point 3** (replaces "…about 90 laboratories…rarely drift more than a few nanoseconds apart"):
> **3. Real clocks have to be kept in agreement.** On this page the two clocks agree because we set them to. Real clocks are checked: about 450 atomic clocks in about 80 laboratories are compared, and every month the BIPM publishes how far each laboratory's own time is from the shared world time. NIST and the US Naval Observatory have agreed to keep their time scales within 20 nanoseconds of each other, and they compare them regularly by satellite. A nanosecond is one billionth of a second.

---
## 6. Tutor: new points (after point 3; the old point 4 "What comes next" becomes point 7)
Shown only after the guesses are marked. All stay inside the specification's exclusions: no motion, simultaneity, time dilation, acceleration or gravity.

**4. How close is "in agreement"?** For the world's best clocks, "agree" is a number. NIST and the Naval Observatory keep their time scales within 20 nanoseconds of each other. NIST's own time scale typically differs from UTC by less than 3 nanoseconds. These are two different comparisons, so the numbers are not meant to match. A nanosecond is one billionth of a second: NIST's own blog says light travels about a foot in one, so 20 nanoseconds is about 20 feet of light's travel and 3 nanoseconds about 3. *(If you rule out the light comparison, question 5, this point keeps only the sizes in nanoseconds.)*

**5. Even one "clock" can be a team.** NIST's time scale is not one clock. It is kept with an ensemble of 10 to 15 clocks in Boulder, Colorado, combined in a weighted average in which the steadiest clocks count most. So the NIST clock is itself many clocks kept in agreement.

**6. Two ordinary watches.** In "One clock", a watch crystal that ran 0.1 Hz fast was off by about 0.26 seconds a day. Suppose two such watches are set together, one running 0.1 Hz fast and one exactly right. After one day they are apart by about 0.26 seconds, and after a week by about 1.8 seconds. Nothing mysterious has happened: real watches are never exactly alike, so two of them slowly drift apart. That is the ordinary reason laboratories compare their clocks and publish the differences. *(The numbers are this page's arithmetic on NIST's example, from the physics module. The sentence "real watches are never exactly alike" is our own, and no page read says why clocks drift.)* **This is not what the experiment shows: the two clocks on this page are ideal, and they agree.** *(Question: would you rather this last sentence were left to point 7? It states the experiment's result, which the tutor has already given in the explanation above.)*

**7. What comes next.** (the old point 4, unchanged) Both clocks here stand still in one reference frame. In the next chapter, "A moving clock", one of them moves, and you will compare it with a clock at rest.

---
## 7. Words box additions
Add: **Nanosecond** one billionth of a second (0.000000001 s); **Time scale** a continuous count of time kept by a laboratory from its clocks (our plain meaning); **Ensemble** a group of clocks used together; **Circular T** the monthly report from the BIPM that says how far each laboratory's time is from UTC. **Formula: two watches** *gap = (error of one watch − error of the other) ÷ 32,768 × 86,400 seconds × days.* Worked example: one watch 0.1 Hz fast, one exactly right: (0.1 − 0) ÷ 32,768 × 86,400 ≈ 0.26 seconds after one day. (Shown from the start; it is about watches, not about the 10-second run.) The "Some new words" line gains these.

---
## 8. Field guide after the tutor ("The clock room")
Five short stops, each with links beside it and one interactive element from the physics module.
1. **Two watches (interactive).** Sliders: watch A's error (−1 to +1 Hz), watch B's error (−1 to +1 Hz), days (1 to 30). Shows each watch's drift per day, and the gap between them after the chosen days. Text: *"These are your own numbers. They show how two ordinary watches drift apart. They say nothing about the two ideal clocks of the experiment."*
2. **Comparing the world's clocks.** UTC, Circular T and the counts: "around 80 laboratories and approximately 450 clocks" (BIPM); NIST's page says some 90 laboratories, so the pages differ a little. Links 2, 3 and 1.
3. **One country's time, a team of clocks.** UTC(NIST), the ensemble of 10 to 15 clocks, the weights, and the rack photograph. Links 4 and 6.
4. **How small is a nanosecond?** One billionth of a second; light about a foot; NIST and the Naval Observatory within 20 ns (about 20 feet of light), UTC(NIST) within 3 ns. Link 5. **Our arithmetic is flagged.**
5. **Choosing what you measure from (only if you approve links 8):** the NASA Glenn pair, labelled as covering the idea of a reference point only.
Closing **source note** lists our own words: the room drawing, "real watches are never exactly alike", the definitions of time scale, and the two-watches slider.

---
## 9. Physics module
New, tested, deliberately broken: `twoWatchesGap(errorAHz, errorBHz, days)` (signed offsets; returns each watch's drift per day, the gap after `days`, using `QUARTZ_HZ` and `SECONDS_PER_DAY` from Relativity 1), and a `CLOCK_COMPARISON_FACTS` object holding the figures the text quotes (450 clocks; about 80 laboratories by BIPM and about 90 by NIST; 20 ns; 3 ns; 10 to 15 clocks; one billion nanoseconds in a second). `runTwoClockExperiment` and its tests stay. Render tests for the new drawing, links, points 4 to 7, words and guide.

---
## 10. Own text, not from a read page (to be flagged on the page)
The room drawing and its 4-metre example; "real watches are never exactly alike" and the reason for drift; "time scale" in plain words; the two-watches slider; the 20-feet and 3-feet arithmetic; the idealization "nothing disturbs them" (already on the page); the kitchen-timer comparison and the specification's sentence "everyone standing still in that frame agrees about time" (already on the page, kept by the owner on 2026-11-08, still unsourced).

## 11. Open (§29 rule 3(c))
- No plain official page defining a reference frame; no USNO page read (all 403); no page on the causes of drift; the Schriever photograph's description is Commons' wording.
- Quotes came through a summarising tool; the NASA Glenn pair was read through the same tool.
- Not checked: how it looks, narrow widths, dark mode (the tutor box keeps fixed light colours), the existing page's strip and Part 2 code.

## 12. Questions for the owner
1. **Hook:** A with C's last paragraph (recommended), B, C, or a mix?
2. **Pictures:** the room drawing and the Schriever photo in the introduction, the rack photo in the guide (default), or fewer?
3. **Renumbering:** new tutor points 4 to 6 go before the old point 4, which becomes point 7 (default). Or keep "What comes next" as point 4 and add the new ones after it?
4. **NASA Glenn pair:** leave out (default) or link as "choosing what you measure from"?
5. **Light comparison ("a foot in a nanosecond"):** keep, as a size only (default, it is NIST's own wording), or drop it?
6. **Point 6's last sentence ("This is not what the experiment shows…"):** keep, move into point 7, or drop?
7. **The two corrections in section 5** (about 80 laboratories; the "rarely a few nanoseconds" sentence replaced by NIST's 20 nanoseconds): approve as drafted (default)?
