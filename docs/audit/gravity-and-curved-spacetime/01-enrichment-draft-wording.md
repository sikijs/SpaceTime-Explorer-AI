# Draft wording: Gravity and Curved Spacetime Experiment 1, added detail ("free fall")
Date: 2026-11-26 | Status: **BUILT on 2026-11-26 (`83f8589`); recorded on 2026-12-12.** The four questions in section 6 were answered by the build, not by a recorded reply: the astronaut is named, the photograph is embedded, the sentence "in free fall, gravity can seem to disappear" was cut, and the ESA, CNES and "Cabin B from outside" extras were not built. The commit also restyled the cabin boxes (black, a bright ball, lighter arrows), which this draft did not mention. All of this is recorded in the specification's "Added Detail and Re-audit" section; the owner was asked on 2026-12-12 and "all defaults" kept it as built. The original text follows unchanged ("Nothing here is built" below was true when it was written).

Source: the enrichment review of 2026-11-26 (the owner asked whether extra detail, pictures or images from NASA, ESA or Hubble would make Gravity 1 clearer). This draft covers only the first proposal of that review: **the central idea (a sealed cabin pushed by a rocket looks the same from inside as a cabin at rest on the ground) has no real-world anchor**, and no learner meets a real observation until the links after the tutor.

## What this draft changes (and what it leaves alone)
- **Adds** one new point to the tutor's explanation (Part 4), a picture to go with it, and two links after the tutor.
- **Does not change** the introduction, Parts 1 to 3, the Words and formulas box, the graph, the guess marks, any number, or any physics. No new physics-module code is needed, because every number below is quoted from a page that was read, not calculated.
- **Why only the tutor:** a free-fall example says "everything falls together", which comes close to the answer the learner is asked to predict. Under §12 it must come after the guess and the run. For the same reason it is **not** put in the "Words and formulas" box, which is open from the start.

---

## 1. New tutor point: "The same idea in reverse: free fall"

Goes **after point 2** ("This is called the equivalence principle"). Old points 3 and 4 become 4 and 5. The tutor's closing line ("Try other accelerations in Part 2...") stays last.

> **3. The same idea, the other way round: free fall.** Astronauts on the International Space Station float. A common guess is that there is no gravity up there. There is: NASA says Earth's gravity at the station's height is still about 90 percent of its strength on the ground. A person who weighs 100 pounds on the ground would weigh about 90 pounds at that height. The astronauts float because they are in *free fall*. The station, the astronaut and every object inside are all falling toward Earth together, and they also move sideways so fast (about 17,500 miles an hour) that they keep falling *around* Earth and never hit it. Because everything falls together, nothing presses the astronaut against the floor. The astronaut and a dropped apple fall at the same rate, so the apple seems to hang in the air beside them.
>
> You can feel a small taste of this on a fun-park drop ride. When the cabin starts to fall, you and a coin let go of in front of you fall together, and the coin seems to hover. (NASA makes this same comparison.)
>
> From inside a sealed cabin, falling freely feels the same as floating in empty space far from any planet. **[OWNER DECISION 1]** This is the equivalence principle seen from the other side: in the cabins of this experiment, a push can imitate gravity. In free fall, gravity can seem to disappear.

**Picture** (placed under this point, with the credit line and caption below):

> *[Photograph]* NASA astronaut Karen Nyberg on the International Space Station, 12 July 2013, with a water bubble floating in front of her face. Her hair floats too.
> **Credit:** NASA (Johnson Space Center). NASA Image and Video Library, ID iss036e018295, titled "Faces in water bubbles".
> **What you are looking at.** This is a real photograph taken inside the station. Nothing here is drawn or calculated. The water has no "down": the bubble hangs in the air, and her hair floats up and out.
> **Why it matters.** The station is in free fall around Earth, and so are the astronaut, the water and the camera. Nothing presses the water against a floor, so it keeps its round shape and hangs there.
> **Where the picture comes from.** *Measured* (photographed by astronauts aboard the station). It is a real picture, not one of this page's drawings, and it has no guess mark.

**Check on the numbers and claims in point 3** (all read on 2026-11-26; see the source table):

| Claim in the draft | Where it comes from |
|---|---|
| "no gravity up there" is a common mistake | NASA STEM page: "Some people think that there is no gravity in space. In fact, a small amount of gravity can be found everywhere in space." |
| about 90 percent; 100 lb becomes 90 lb | NASA STEM page: "Earth's gravity is about 90 percent of what it is on the planet's surface" and the 100-pound ladder example |
| falling together, around Earth, never hits it | NASA STEM page: "all falling toward but around Earth. Since they are all falling together, the crew and objects appear to float"; "keeps falling toward the ground but never hits it" |
| 17,500 miles an hour | both NASA pages |
| the apple | NASA Glenn page: "the apple, the astronaut and the station" |
| drop ride and a coin | NASA STEM page: an object let go at the start of the fall "would appear to float in front of the person" (the coin is my wording for "an object") |

---

## 2. New links, after the tutor's explanation

Added to `AFTER_LINKS`, in the page's existing style (what the learner will find, then the source and date). They go after the tutor because they say outright that objects fall together.

> **NASA: "What Is Microgravity?" (for students)** — a plain account of why astronauts float: they are in free fall, falling around Earth with the station, and gravity at the station's height is still about 90 percent of its strength on the ground. It also compares this with a falling cabin on a fun-park ride. (NASA STEM Team; published 15 February 2012, page updated 18 November 2026; written for students.)
> `https://www.nasa.gov/learning-resources/for-kids-and-students/what-is-microgravity-grades-5-8/`

> **NASA: "What is Microgravity?" (Glenn)** — the same idea with an apple: the apple, the astronaut and the station all fall together, around Earth and not toward it. It gives gravity at about 250 miles up as 88.8 percent of its strength on the ground. (NASA; published 13 February 2009, page updated 25 July 2023.)
> `https://www.nasa.gov/centers-and-facilities/glenn/what-is-microgravity/`

Both open in a new tab. Note for the learner-facing text: the two pages give "about 90 percent" and "88.8 percent" because they name slightly different heights. The wording above says so by naming both.

---

## 3. Source table (§29 rule 3, dates checked)

| Item | Source | Checked | Status |
|---|---|---|---|
| Free fall, 90 percent, 17,500 mph, drop ride | NASA STEM Team, "What Is Microgravity?" (grades 5 to 8) | 2026-11-26, fetched and quoted verbatim | Read |
| Apple and station, 88.8 percent | NASA, "What is Microgravity?" (Glenn) | 2026-11-26, fetched and quoted verbatim | Read |
| Photograph | NASA Image and Video Library record iss036e018295 (title, centre JSC, date 2013-07-12), and the image itself, opened and looked at | 2026-11-26 | Read and seen |
| NASA media use | NASA media guidelines (educational use allowed, NASA acknowledged as the source, no NASA logo, no implied endorsement) | Read by the review's helpers on 2026-11-26; **I have not read this page myself** | Re-read before building |

**Correction to the review.** The review said the photos on the NASA STEM page are "each credited NASA". They are not: the page shows no credit lines. The photograph above is therefore taken from the NASA Image and Video Library, where the record gives the centre (Johnson Space Center), the date and the title. That record spells the astronaut's name "Nyberger"; the draft uses "Nyberg". **[OWNER DECISION 2]** Whether to name her at all. The caption would work without a name.

---

## 4. Not drafted (listed so you can see they were considered)
- **A "Cabin B seen from outside" drawing** (the floor rising while the ball hangs still). It needs a new tested physics function and a specification change. Larger. Say if you want it as the next step.
- **ESA Zero-G Airbus page, and the CNES MICROSCOPE page.** The review fetched them. I have **not** read them, so they are not drafted. If you want them, I will read them first.
- **Embedding the Apollo 15 hammer-and-feather video.** The page already links it. Embedding would host a 4 to 20 MB file, so I recommend leaving it as a link.
- **A lift example in "Words and formulas".** The introduction already has the car example. It would repeat it.

## 5. Things I noticed (not changed)
- The introduction asks whether you could "tell … whether … racing through empty space". That is the same question the learner is asked to predict. It matches the wording you approved on 2026-11-11, so I have not touched it, but it is borderline under §12.
- The Words box says "g ... 9.8 m/s²". The NASA pages say 88.8 percent "at about 250 miles". Nothing on this page uses height, so there is no conflict.

## 6. Questions for the owner
1. **Owner decision 1:** keep or cut the last sentence of point 3 ("in free fall, gravity can seem to disappear")? It states the equivalence principle in its other direction. The Gravity 1 specification may not define that, and CLAUDE.md §8 says not to fill gaps by guessing. If cut, point 3 stays a plain description of what NASA says.
2. **Owner decision 2:** name the astronaut in the caption, or leave her unnamed?
3. Embed the photograph (credit "NASA"), or link to it only? Embedding means copying one 83 KB file into the project.
4. Do you want the ESA, CNES or "Cabin B from outside" extras as a second step?

## 7. What was and was not checked
- **Checked:** both NASA pages (fetched; quoted verbatim by a helper, not read by me); the image record; the image (viewed).
- **Not checked:** the NASA media guidelines page (read by helpers only); how the new point looks on the page; narrow widths; dark mode; the photo's licence beyond NASA's general guidelines.
- **Not changed:** any source code, the specification, `DEVELOPMENT-STATE.md`, the tracker.
