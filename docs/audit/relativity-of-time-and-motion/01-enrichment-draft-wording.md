# Draft wording: Relativity of Time and Motion 1 (What Does a Clock Measure?), added detail
Date: 2026-12-06 | Status: **Approved by the owner on 2026-12-06 ("approved") and built the same day, in two parts ("go ahead" for part B); committed as `cb26383` and `da571f7`. Differences when built: point 8 omits "in France"; the Huygens drawing is not repeated in the guide's timeline; `quartzFractionalError` and `OPTICAL_CLOCK_FIGURES` were added to the module. Was: DRAFT for the owner's approval (CLAUDE.md §28.1), nothing built.** Owner's answers of 2026-12-06: "all defaults" to the eight questions of `01-enrichment-gap-report.md`. New owner rule the same day: the introduction must hook the learner and make them curious and excited.

Every quotation below was fetched on 2026-12-06 **through a summarising fetch tool**, so quotes are near-verbatim, not guaranteed word for word. Each must be checked against the live page before the wording goes on the page.

---
## 1. Research findings (what the pages said)

| Idea | Source (all fetched 2026-12-06) | What it says |
|---|---|---|
| The second | NIST, "How Do You Measure a Second?" (updated 27 May 2026) | "9,192,631,770 cycles"; "accurate to within one three hundred millionths of a second per year" |
| Quartz watch | NIST, "Timekeeping and clocks FAQs" (updated 11 Oct 2024) | crystal "usually 32,768 Hz"; counted "by dividing it by 32,768 to equal one second 'ticks'"; "Clocks work by counting a periodic event with a known frequency"; a 0.1 Hz error means "roughly, 0.26 seconds per day" |
| Hertz | NIST, "SI Units – Time" (updated 8 Jan 2026) | "One hertz is the same as one cycle per second" |
| Why clocks need a repeat | NIST, "How Do Atomic Clocks Work?" (updated 21 Aug 2026) | a clock needs "a mechanism that oscillates, or ticks with a steady beat" and "a device that counts those beats and displays the time" |
| Cesium fountain | NIST news, "NIST-F2" (3 Apr 2014) | "would neither gain nor lose one second in about 300 million years" (NIST-F2; retired since) |
| Optical clocks | NIST, "Second: The Future" (updated 25 Sep 2023); NIST news, aluminium ion clock (14 Jul 2025) | optical clocks run at frequencies "tens of thousands of times higher" than cesium's; the ion clock's uncertainty is 5.5 × 10⁻¹⁹ |
| Redefinition status | BIPM, "28th CGPM 2026" and Resolution 4 (13 to 15 Oct 2026); BIPM FAQ | **No new definition of the second has been adopted.** Resolution 4 asks for a proposal for the 29th CGPM in 2030 |
| World time | BIPM, "Coordinated Universal Time" (undated) | UTC is "computed by the BIPM from clock and time-transfer data contributed by around 80 time laboratories worldwide and approximately 450 atomic clocks" |
| History | NIST, "Second: The Past" (updated 25 Sep 2023) | Huygens, first pendulum timepiece, 1657; quartz oscillators from the 1920s; Essen's cesium clock 1955; the 1967 definition |
| A clock in space | NASA JPL, "What Is an Atomic Clock?" (19 Jun 2019) | Deep Space Atomic Clock "off by only one second every 10 million years" (tests on Earth) |

**Figures that differ between pages, never to be mixed:** NIST-F1 "one second in 20 million years" and 0.03 ns/day; NIST-F2 300 million years; NIST's home page "one three hundred millionth of a second per year"; the atomic-clocks page 13.8 billion years; BIPM about 80 labs and 450 clocks against NIST's "more than 80 labs, more than 400 clocks". Each is quoted with its own page, and the page names the clock.

**Not read, so not used:** Galileo's role (Smithsonian page: HTTP 403); the "15 halvings" and "±15 seconds a month" claims (only in PDFs that came back binary); Resolution 5 and anything about leap seconds (a search snippet only); NPL, PTB and the SI Brochure (not searched); the draft-resolutions PDF.

---
## 2. The hook (new introduction opening, before "The question")
Three options. **My recommendation: Option A, with Option C's last sentence added.** Pick one, mix, or ask for more. None gives away the guess (§12), none mentions relativity, and none goes beyond one clock.

**Option A, "The great counter"**
> **Look at your wrist.** Inside a quartz watch is a sliver of crystal, thinner than a hair, shaking 32,768 times every second, and a tiny circuit counts every shake. Now go to a laboratory in Colorado, where a machine counts the shakes of cesium atoms. It counts 9,192,631,770 of them and says: *that was one second*.
> Two machines, very different, doing one simple thing: **counting**. In this first chapter you will find out what that counting really gives us, and why it is the secret behind every clock ever made.

(32,768: NIST FAQ. 9,192,631,770: NIST. "Colorado" is true of NIST's Boulder clocks but **was not on a page I read**, so I would say "a laboratory" and drop Colorado unless you want me to check. "Thinner than a hair" is our own picture and is **not sourced**; I would drop it too. Final text below has both removed.)

**Final text of Option A:**
> **Look at your wrist.** Inside a quartz watch is a sliver of crystal shaking 32,768 times every second, and a tiny circuit counts every shake. Now picture a laboratory where a machine counts the shakes of cesium atoms. It counts 9,192,631,770 of them and says: *that was one second*.
> Two very different machines, doing one simple thing: **counting**. In this first chapter you will find out what that counting really gives us, and why it is the secret behind every clock ever made.

**Option B, "The one-second mistake"**
> **A mistake of one second can send a spacecraft hundreds of thousands of miles off course.** NASA says so about missions to Mars, because a spacecraft's distance is worked out from the time a signal takes to make the trip. So clocks that go to space must be astonishingly steady. NASA's Deep Space Atomic Clock is off by only one second in 10 million years.
> What is a clock, that it can be trusted like that? It is something you can understand in a few minutes, and it starts with one question.

(NASA's Mars wording came from a fetch summary and a search snippet, **so it must be checked on the live page.** The 10-million-years figure is from the JPL page.)

**Option C, "Older than the dinosaurs"**
> **Imagine a clock started 300 million years ago.** That is before the first dinosaurs. NIST says its cesium fountain clock NIST-F2 would neither gain nor lose even one second in about 300 million years. Yet every clock, from that one to the cheapest watch, is built on the same simple idea.

("Before the first dinosaurs" is **our own comparison, not NIST's**: the dinosaurs date is common knowledge and not from a page I read. I would mark it as ours or leave it out.)

**Where the existing text goes.** After the hook: "The question", "What a clock actually does", "A daily-life picture", "How real clocks count" (now with images and the drawing, section 3), "What happens", "Your job", "Your guess and the real pictures", "Some new words", "What we assume", unchanged except the "Some new words" line (section 6). The "exactly seven ticks" line stays, as the owner decided on 2026-11-08.

---
## 3. Images and our own drawing
**Introduction (under "How real clocks count"):**
1. **A quartz tuning-fork crystal with its case removed.** Credit: "Chribbe76 / Wikimedia Commons (public domain)". Licence as stated: "released into the public domain". Caption: *"A quartz crystal taken out of its case. It is cut in the shape of a tiny tuning fork. Most watch crystals vibrate 32,768 times a second. (Source: Wikimedia Commons.)"* (The 32,768 is from the NIST FAQ; Commons' own caption also says "most".) A small, low-resolution file (640 × 759 px), shown small.
2. **Huygens' pendulum clock of about 1673** (drawing from his *Horologium Oscillatorium*). Credit: "Christiaan Huygens, via Wikimedia Commons (public domain)". Caption: *"A pendulum clock, drawn by its maker Christiaan Huygens. The gears count the swings. NIST dates Huygens's first pendulum timepiece to 1657."* ("Gears count the swings" is from a fetch summary of a NIST page: check.)
3. **NIST-F2 cesium fountain clock**, credit "NIST", after the cesium sentence. Caption: *"NIST's cesium fountain clock NIST-F2, with two of the physicists who built it. It counts the vibrations of cesium atoms. Photo: NIST, 2014."* **Licence caution:** the image page states no licence. NIST's copyright page says its content "may be distributed or copied" and asks for credit. I would use it on that basis, **and you should decide whether that is firm enough.**

**Tutor and field guide only (not in the introduction):**
4. **NIST ytterbium optical lattice clock**, credit "Burrus/NIST" (same NIST licence caution; the file is 3.77 MB and must be shrunk).
5. **NASA's Deep Space Atomic Clock**, credit "Courtesy NASA/JPL-Caltech" (JPL's image-use policy, not public domain: credit required, no implied endorsement).

**Rejected:** the quartz-watch back photo (its Commons label says "32,768 kHz", wrong). **Not found:** a chip-scale atomic clock image.

**Our own drawing "From shakes to ticks"** (in the introduction, after the crystal photo). Labelled boxes in a row: *crystal: 32,768 shakes in one second* → *counter: divides by 32,768* → *one tick*, with a second row showing the cesium version *9,192,631,770 vibrations → one tick*. Every number comes from the physics module. Colours: shakes grey, tick amber (the real events), no white (white means the learner's guess).
Caption (full):
> **How to read this drawing.** It shows what a clock does, step by step. **Left box:** the thing that repeats. In a watch it is a crystal; each shake is one *vibration*. **Middle box:** the counter. It does not tell time; it only counts, then lets one tick through for every set of shakes. **Right box:** one *tick*, one second on the clock. **Top row** is a quartz watch: 32,768 ÷ 32,768 = 1. **Bottom row** is an atomic clock: it counts 9,192,631,770 cesium vibrations for one tick. *(Hertz, Hz, means "per second": 32,768 Hz is 32,768 shakes every second.)*
> - **Look at:** the two rows. **What it means:** the watch counts 32,768 shakes and the atomic clock counts 9,192,631,770, but each row ends in the same thing, one tick. **Why it matters:** a clock is not defined by what it counts but by the fact that it counts something regular.
> - **Look at:** the middle box in both rows. **What it means:** the number in it is how many shakes make one tick. **Why it matters:** that number is a choice that makes the tick equal one second; it is not a feature of nature.
> **Where the real picture comes from.** The 32,768 comes from NIST. The 9,192,631,770 is the official definition of the second (NIST). The arrows and boxes are our own drawing; nothing here is measured by us or imagined.

---
## 4. "Want to know more?" list
Order: introduction list (before Part 1), then "Going further" after the tutor's explanation. Each opens in a new tab. **Official sources only; each fetched 2026-12-06.** There is **no paper** to link, because the page uses no real experimental result; the NIST-F2 release stands as the official release behind the one figure quoted from it (§29 rule 3(a)).

**Before Part 1 (about what a clock is):**
1. NIST, "How Do You Measure a Second?": what the second is and how an atomic clock counts cesium vibrations (updated May 2026).
2. NIST, "Timekeeping and clocks FAQs": how clocks of every kind count a regular repeat, including the quartz watch (October 2024).
3. NIST, "SI Units – Time": the official definition of the second and of the hertz (January 2026).
4. NIST, "How Do Atomic Clocks Work?": why atoms make good "ticks", with a swing-pushing comparison (updated August 2026).
5. NIST, "Atomic Clocks": the starting page for NIST's plain pages on atomic clocks.

**After the tutor's explanation ("Going further"):**
6. NIST, "A Brief History of Atomic Time": from the first atomic clock to optical clocks.
7. NIST, "Second: The Past": pendulums, quartz, and the 1967 definition.
8. NIST news, "NIST Launches a New U.S. Time Standard: NIST-F2" (April 2014): the release behind the 300-million-years figure.
9. NIST, "How Do We Know What Time It Is?": how clocks all over the world are combined into one time.
10. BIPM, "Coordinated Universal Time (UTC)": how the world's time is made from about 450 clocks.
11. NIST, "Second: The Future" and BIPM, "Frequently Asked Questions concerning the Redefinition of the Second": why scientists may one day change the second, and when they will decide.
12. NASA JPL, "What Is an Atomic Clock?" and NASA, "Deep Space Atomic Clock (DSAC) Overview": a clock built for space travel.
13. NIST, "Everyday Time and Atomic Time, Part 3" (a NIST physicist's blog, April 2021): why a quartz crystal keeps steady time. *(A blog by a NIST author; flagged so you can decide.)*

**Gaps (§29 rule 3(c)):** no plain official page read on Galileo or on the pendulum's history beyond NIST's "Second: The Past"; no optical-clock page beyond item 11; NPL, PTB and the SI Brochure not searched.

---
## 5. Tutor: points 6 to 8 (after the existing five; existing points unchanged)
Shown only after the guess is marked (they follow the explanation). All stay with one clock at rest (spec §17).

**6. Clocks use many different repeats.** *Same idea, different beat.* The first pendulum timepiece was made by Christiaan Huygens in 1657. Quartz crystals came into clocks in the 1920s. Cesium atoms have set the length of the second since 1967. A pendulum swings, a crystal shakes, an atom vibrates: each is a regular repeat, and in each the clock counts it. Everyday comparison (ours): a drummer keeping a beat, and a friend counting the beats aloud, are doing what any clock does. (NIST, "Second: The Past"; NIST FAQ. The drummer is our own.)

**7. How steady is steady?** A watch crystal vibrates at 32,768 Hz. Suppose it runs 0.1 Hz too fast. That is 0.1 ÷ 32,768 ≈ 0.000003, about 3 parts in a million. A day has 86,400 seconds, and 0.000003 × 86,400 ≈ 0.26, so the watch would be off by about a quarter of a second a day. NIST gives the same figure ("roughly 0.26 seconds per day"). NIST's cesium fountain clock NIST-F2 "would neither gain nor lose one second in about 300 million years". **Quartz is very good; cesium is far better.** Optical clocks are better still: NIST says they "run at frequencies tens of thousands of times higher" than cesium's. Scientists may one day define the second with them; as of December 2026 they have **not**: the 28th CGPM met in October 2026 and asked for a proposal for 2030 (BIPM Resolution 4). (NIST FAQ; NIST 2014 release; NIST "Second: The Future"; BIPM.)

**8. Who keeps the world's time?** No single clock does. The BIPM, in France, computes the world's official time, UTC, from about 450 atomic clocks in about 80 laboratories (BIPM). Each is one clock counting its own repeats; they are compared, not merged into one tick. *(Next chapter: "Two clocks at rest" adds a second clock.)* (BIPM; the sentence about comparison is our summary, flagged below.)

---
## 6. Words box additions and the introduction's "Some new words" line
Add: **Crystal (quartz)** a solid that vibrates at a very steady rate when electricity flows through it; **Cesium atom** the kind of atom whose vibrations define the second; **Atomic clock** a clock that counts the vibrations of atoms; **UTC** the world's official time, worked out from many clocks; **Formula: ticks** *ticks = vibrations ÷ vibrations per tick*, worked example from the page: 32,768 ÷ 32,768 = 1 tick (shown from the start; it does not give the guess away, since it is about a watch and not the 10-second run). The existing "Formula: elapsed time" entry still waits until after the run. The "Some new words" line gains crystal, cesium, atomic clock and UTC.

---
## 7. Field guide after the tutor ("The clock museum")
Six short sections, each with its links beside it and one interactive element built from the physics module. Opens only once the tutor's explanation is reached.
1. **A tick counter (interactive).** Choose a clock: *a quartz watch (32,768 Hz)* or *a cesium atomic clock (9,192,631,770 Hz)*. Drag a "seconds" slider (1 to 10). The page shows the vibrations counted and the ticks produced. A second slider, for the quartz watch only, "How far off the crystal is (0 to 1 Hz)", shows the error per day (0.1 Hz: about 0.26 s, as NIST says). Text: *"These are your own numbers. They show how counting works, not a measurement of any real watch."*
2. **Pendulum, crystal, atom (timeline).** Huygens 1657; quartz in the 1920s; Essen's cesium clock 1955; the 1967 definition. Huygens drawing. Links 6 and 7.
3. **How steady is steady? (table).** Rows: quartz watch (0.26 s/day for a 0.1 Hz error), NIST-F1 (one second in 20 million years), NIST-F2 (300 million), Deep Space Atomic Clock (10 million, tests on Earth), optical clocks (see the page). **The caption says the figures come from different tests and must not be ranked by the table alone.**
4. **Who keeps the world's time?** UTC; about 450 clocks, about 80 labs. Links 9 and 10.
5. **A clock in deep space.** The NASA photograph; why a spacecraft carries its own clock. Links in 12.
6. **The next second?** The ytterbium optical clock photograph; BIPM Resolution 4; "no change yet". Link 11.
Closing **source note**: the sentences flagged "ours" below.

---
## 8. Physics module (CLAUDE.md §9, §10)
New, tested, deliberately broken: `vibrationsCounted(frequencyHz, seconds)`, `ticksFromVibrations(vibrations, vibrationsPerTick)`, `quartzDailyError(offsetHz)` (0.1 Hz returns about 0.2637 s; 0 returns 0), and the constants `QUARTZ_HZ = 32768` and `CESIUM_HZ = 9192631770`. The existing `runClockExperiment` and its 7 tests stay. Render tests for the new drawing, links, points 6 to 8 and the guide.

---
## 9. Own text, not from a read page (to be flagged on the page)
The drummer comparison; the "heart beating" and "stopwatch" comparisons already present; the "compared, not merged" sentence in point 8; the sentence in point 6 that each repeat is "regular"; the "tick = a set number of shakes is a choice" remark in the drawing caption; any use of "before the dinosaurs" (Option C). The 2^15 fact is arithmetic (2¹⁵ = 32,768) and is not stated as NIST's.

## 10. Open (§29 rule 3(c)); things not read or not checked
- Not read: Galileo; NPL, PTB, SI Brochure; Resolution 5 and anything on leap seconds (left out of the draft on purpose); the NIST pages' exact wording (summarising fetch).
- Weaker licences: the NIST and NASA photographs rest on general statements, not per-image licences (section 3).
- Not checked: how the page looks; narrow widths; dark mode; the tutor's existing text (I have not read `ExperimentTutor.tsx`; the five existing points are taken from specification §20).

## 11. Questions for the owner
1. **Hook:** A (recommended), B, C, a mix, or more options?
2. **Images:** the crystal and Huygens (clean public-domain licences) in the introduction, and the NIST-F2 photo (NIST's general "may be copied, credit requested" wording)? Default: all three. The NIST ytterbium and NASA photos stay in the field guide.
3. **Field guide:** all six sections (default), or fewer?
4. **Leap seconds:** leave out (default, because the BIPM resolution text was not read).
5. **Item 13, the NIST blog:** keep (default) or drop?
