import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import {
  candidatesPerConfirmed,
  COUNTS,
  dipReadout,
  EARTH_RADIUS_KM,
  PERIOD_JUMPS,
  PERIOD_SLIDER_DAYS,
  periodReadout,
  PLANET_JUMPS,
  PLANET_SLIDER_EARTH_RADII,
  SECTOR_DAYS,
  STAR_SLIDER_SUN_RADII,
  tessNumbers,
  TESS_ORBIT_DAYS,
  TESS_RESULTS,
  TESS_TECH,
  TOI700_PLANETS,
  toi700dEnergyFraction,
} from '../physics/tessChapter'
import { CaptionBlock } from './BlackHoleGrowthPictures'
import { percentText, ppmText } from './TessChapterPictures'
import { ExternalLink } from './TidalEffectExperiment'
import type { LookFor } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 5 (TESS): the field guide, shown after the tutor's explanation (the Gravity 7 standard). The wording is Claude's DRAFT of 2026-12-22, for the owner's approval (CLAUDE.md §28.1).
// Sources, read on 2026-12-22 (the two image pages as raw HTML by the main session, the rest through a tool that returns summaries, so quotations must be re-checked on the pages): NASA's "TESS Reveals Dazzling Night
// Sky" and "TESS Artist Concept Images" (NASA's Scientific Visualization Studio), NASA's TOI-700 release (7 Jan 2020), HEASARC's anniversary page and "TESS reaches 1000 confirmed exoplanets" (8 Oct 2026), the NASA
// mission page (15 Dec 2026), NASA's habitable-zone page, the NASA Exoplanet Archive. Every number comes from the physics module (CLAUDE.md §9). The two pictures are NASA's, credited as printed, shown at a reduced
// size (the originals are 7,740 x 3,900 and 6,000 x 4,529 pixels) with nothing else changed, under NASA's media guidelines (NASA content is generally not subject to copyright in the United States; NASA should be
// acknowledged). Nothing is drawn on a picture by this page. Nothing here says what the learner was asked to predict before they have predicted it (CLAUDE.md §14), and the guide appears only after the explanation (CLAUDE.md §12).

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', fontSize: '0.95rem', lineHeight: 1.6 } as const
const small = { fontSize: '0.8125rem', lineHeight: 1.6 } as const
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }
const buttonStyle = { marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' } as const
const GUIDELINES = 'https://www.nasa.gov/nasa-brand-center/images-and-media/'
const withCommas = (x: number) => Math.round(x).toLocaleString('en-US')
const sig = (x: number, digits = 3) => Number(x.toPrecision(digits)).toLocaleString('en-US', { maximumFractionDigits: 6 })

function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section style={{ marginTop: '1.75rem', paddingTop: '1rem', borderTop: `2px solid ${GUIDE}` }}>
      <h4 style={{ margin: '0 0 0.75rem', color: GUIDE, fontSize: '1.125rem' }}>
        {n}. {title}
      </h4>
      {children}
    </section>
  )
}

function Deeper({ items }: { items: { href: string; label: string; what: string }[] }) {
  return (
    <div style={{ ...small, marginTop: '0.5rem' }}>
      <strong>Go deeper</strong> (links open in a new tab):
      <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.25rem' }}>
        {items.map((i) => (
          <li key={i.href}>
            <ExternalLink href={i.href}>{i.label}</ExternalLink>: {i.what}
          </li>
        ))}
      </ul>
    </div>
  )
}

const LINK = {
  transit: { href: 'https://science.nasa.gov/exoplanets/whats-a-transit', label: 'NASA: What’s a transit?', what: 'a planet crossing its star dims the light, and what that tells us (8 November 2024).' },
  spaceplace: { href: 'https://spaceplace.nasa.gov/transits/en/', label: 'NASA Space Place: What Is a Transit?', what: 'a kid-level page with a brightness graph (29 March 2024).' },
  how: { href: 'https://science.nasa.gov/exoplanets/how-we-find-and-characterize/', label: 'NASA: How we find and characterize exoplanets', what: 'how a dip in starlight reveals a planet (14 September 2026).' },
  archive: { href: 'https://exoplanetarchive.ipac.caltech.edu/docs/poet_calculations.html', label: 'NASA Exoplanet Archive: How predicted observables are calculated', what: 'the rule for the depth of a transit, in the archive’s words.' },
  esa: { href: 'https://hackanexoplanet.esa.int/challenges-size/', label: 'ESA: Hack an Exoplanet, the size challenge', what: 'the same rule, with its equation, for learners.' },
  sector: { href: 'https://heasarc.gsfc.nasa.gov/docs/tess/sector.html', label: 'TESS Science Support Center: TESS observations', what: 'the sectors one by one, and the current one.' },
  whatIs: { href: 'https://heasarc.gsfc.nasa.gov/docs/tess/what-is-tess.html', label: 'TESS Science Support Center: What is TESS?', what: 'the mission’s goals, cameras, orbit and sectors.' },
  mission: { href: 'https://science.nasa.gov/mission/tess/', label: 'NASA: the TESS mission page', what: 'NASA’s home page for the mission (15 December 2026).' },
  mit: { href: 'https://tess.mit.edu/', label: 'MIT: the TESS site', what: 'the team that leads the mission.' },
  skyPage: { href: 'https://science.nasa.gov/svs/tess-reveals-dazzling-night-sky', label: 'NASA: TESS Reveals Dazzling Night Sky', what: 'the picture in section 4, with NASA’s caption and credit (13 May 2026).' },
  craftPage: { href: 'https://science.nasa.gov/svs/tess-artist-concept-images', label: 'NASA: TESS Artist Concept Images', what: 'the picture in section 4, with NASA’s credit (22 September 2017).' },
  milestone: { href: 'https://heasarc.gsfc.nasa.gov/docs/tess/tess-reaches-1000-confirmed-exoplanets.html', label: 'TESS Science Support Center: TESS reaches 1,000 confirmed exoplanets', what: 'the milestone and the follow-up community (8 October 2026).' },
  toi700: { href: 'https://www.nasa.gov/universe/nasa-planet-hunter-finds-its-1st-earth-size-habitable-zone-world/', label: 'NASA: Planet hunter finds its first Earth-size habitable-zone world', what: 'TOI-700 (7 January 2020).' },
  hz: { href: 'https://science.nasa.gov/exoplanets/habitable-zone/', label: 'NASA: The habitable zone', what: 'what the habitable zone is (3 September 2025).' },
  anniversary: { href: 'https://heasarc.gsfc.nasa.gov/docs/tess/april-18th-marks-the-two-year-anniversary-of-tess-in-space.html', label: 'TESS Science Support Center: two years in space', what: 'the prime mission and its first finds, including a planet round two stars (16 April 2020).' },
  paper: { href: 'https://arxiv.org/abs/1406.0151', label: 'Ricker and others (2015): The Transiting Exoplanet Survey Satellite (arXiv)', what: 'the TESS paper (a technical page for astronomers).' },
  fact: { href: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/', label: 'NASA: the planetary fact sheets', what: 'the radii used on this page.' },
}

// A credited picture with its full caption (CLAUDE.md §14): where it comes from, what it shows, what to look at.
function Figure({ file, alt, width, height, origWidth, origHeight, credit, pageHref, pageLabel, children }: { file: string; alt: string; width: number; height: number; origWidth: number; origHeight: number; credit: string; pageHref: string; pageLabel: string; children: ReactNode }) {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img src={`${BASE}images/our-eyes-tess/${file}`} alt={alt} width={width} height={height} loading="lazy" decoding="async" style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: `min(100%, ${width}px)` }} />
      <figcaption style={captionStyle}>
        <em>
          Credit: {credit}, via <ExternalLink href={pageHref}>{pageLabel}</ExternalLink>. NASA’s page gives no licence line of its own, so this page follows <ExternalLink href={GUIDELINES}>NASA’s media guidelines</ExternalLink>: NASA content is generally not subject to copyright in the United States, and NASA should be acknowledged as the source. Shown at a reduced size ({width} × {height} pixels; the original is {origWidth.toLocaleString('en-US')} × {origHeight.toLocaleString('en-US')}), with nothing else changed and nothing drawn on it by this page.
        </em>
        {children}
      </figcaption>
    </figure>
  )
}

// ---- Section 1: how big is the dip (try it) ----
function DipTry() {
  const [planetLog, setPlanetLog] = useState(0)
  const [starLog, setStarLog] = useState(0)
  const [jump, setJump] = useState<string | null>('earth')
  const planet = Math.pow(10, planetLog)
  const star = Math.pow(10, starLog)
  const r = dipReadout(planet, star)
  const earth = dipReadout(1, 1)
  const example = jump === null ? null : PLANET_JUMPS.find((j) => j.id === jump)
  const says: Record<string, string> = {
    earth: 'The first real case: the dip of Earth’s size in front of the Sun’s.',
    jupiter: 'NASA’s radii for Jupiter and the Sun give the dip of Picture 1.',
    toi700b: 'NASA (7 January 2020): TOI-700 b is “almost exactly Earth-size” and goes round every 10 days.',
    toi700d: 'NASA (7 January 2020): TOI-700 d is “20% larger than Earth”, “orbits every 37 days”, and gets “86% of the energy that the Sun provides to Earth”.',
    toi700c: 'NASA (7 January 2020): TOI-700 c is “2.6 times larger than Earth” and goes round every 16 days.',
  }
  return (
    <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: `1px solid ${GUIDE}`, borderRadius: '6px' }} data-testid="tess-guide-dip">
      <label htmlFor="tess-guide-planet-slider" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
        Try it: a planet of {sig(planet)} Earth radii in front of a star of {sig(star)} Sun radii
      </label>
      <input
        id="tess-guide-planet-slider"
        type="range"
        min={Math.log10(PLANET_SLIDER_EARTH_RADII.min)}
        max={Math.log10(PLANET_SLIDER_EARTH_RADII.max)}
        step={0.01}
        value={planetLog}
        onChange={(event) => {
          setJump(null)
          setPlanetLog(Number(event.target.value))
        }}
        aria-label="Planet's size, from 0.5 to 20 Earth radii, on a log scale"
        style={{ width: '100%', maxWidth: '640px' }}
      />
      <input
        id="tess-guide-star-slider"
        type="range"
        min={Math.log10(STAR_SLIDER_SUN_RADII.min)}
        max={Math.log10(STAR_SLIDER_SUN_RADII.max)}
        step={0.01}
        value={starLog}
        onChange={(event) => setStarLog(Number(event.target.value))}
        aria-label="Star's size, from 0.2 to 3 Sun radii, on a log scale"
        style={{ width: '100%', maxWidth: '640px', display: 'block', marginTop: '0.5rem' }}
      />
      <div style={{ margin: '0.5rem 0' }}>
        {PLANET_JUMPS.map((j) => (
          <button
            key={j.id}
            type="button"
            onClick={() => {
              setJump(j.id)
              setPlanetLog(Math.log10(j.earthRadii))
            }}
            className={`toggle-button${jump === j.id ? ' is-selected' : ''}`}
            style={buttonStyle}
          >
            {j.label} ({sig(j.earthRadii)} Earth radii)
          </button>
        ))}
      </div>
      <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
        The dip is <strong>{percentText(r.percent)}</strong>, which is {ppmText(r.ppm)} and <strong>{sig(r.depth / earth.depth)} times</strong> the dip of an Earth-size planet in front of the Sun.
      </p>
      <p style={{ ...paragraph, marginBottom: 0 }}>
        {example !== null && example !== undefined ? says[example.id] : 'No real planet is named at this setting, so this page names none.'} The dip is this page’s own sum from the area rule. Your sizes are trial values; the star here is your own, and TOI-700’s real star is smaller than the Sun.
      </p>
    </div>
  )
}

// ---- Section 2: how many dips in a sector (try it) ----
function SectorTry() {
  const [log, setLog] = useState(Math.log10(10))
  const [jump, setJump] = useState<string | null>('toi700b')
  const days = Math.pow(10, log)
  const r = periodReadout(days)
  return (
    <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: `1px solid ${GUIDE}`, borderRadius: '6px' }} data-testid="tess-guide-sector">
      <label htmlFor="tess-guide-period-slider" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
        Try it: a planet that goes round every {sig(days)} days
      </label>
      <input
        id="tess-guide-period-slider"
        type="range"
        min={Math.log10(PERIOD_SLIDER_DAYS.min)}
        max={Math.log10(PERIOD_SLIDER_DAYS.max)}
        step={0.01}
        value={log}
        onChange={(event) => {
          setJump(null)
          setLog(Number(event.target.value))
        }}
        aria-label="Orbit time, from 1 to 400 days, on a log scale"
        style={{ width: '100%', maxWidth: '640px' }}
      />
      <div style={{ margin: '0.5rem 0' }}>
        {PERIOD_JUMPS.map((j) => (
          <button
            key={j.id}
            type="button"
            onClick={() => {
              setJump(j.id)
              setLog(Math.log10(j.days))
            }}
            className={`toggle-button${jump === j.id ? ' is-selected' : ''}`}
            style={buttonStyle}
          >
            {j.label} ({j.days} days)
          </button>
        ))}
      </div>
      <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
        In one {SECTOR_DAYS}-day sector this planet shows <strong>{r.fewest === r.most ? `${r.most} dip${r.most === 1 ? '' : 's'}` : `${r.fewest} to ${r.most} dips`}</strong>, depending on when its first dip falls. {SECTOR_DAYS} ÷ {sig(days)} = {sig(SECTOR_DAYS / days)}.
        {r.longerThanSector ? ' Its orbit takes longer than the sector.' : ''}
      </p>
      <p style={{ ...paragraph, marginBottom: 0 }}>
        The sector’s {SECTOR_DAYS} days is this page’s own sum (NASA: “at least 27 days”). No page read says how many dips are enough to call a planet real. Your orbit time is a trial value unless you chose a TOI-700 button, whose times are NASA’s.
      </p>
    </div>
  )
}

export function TessChapterFieldGuide() {
  const t = TESS_TECH
  const r = TESS_RESULTS
  const n = tessNumbers()
  const dipLook: LookFor[] = [
    {
      look: 'what happens to the dip as you slide the planet’s size, and then the star’s.',
      means: `a planet twice as wide makes a dip four times as deep, and a star half as wide does the same. An Earth-size planet in front of the Sun gives ${percentText(n.earthPercent)}; Jupiter-size gives ${percentText(n.jupiterPercent)}.`,
      matters: 'the dip is the share of the star’s face that the planet covers, so it is the sizes squared that count. So the same small planet makes a deeper dip in front of a small star than in front of a big one.',
    },
  ]
  const sectorLook: LookFor[] = [
    {
      look: 'the number of dips as you slide the orbit time from a short orbit to a long one.',
      means: `a planet that goes round in 10 days shows ${periodReadout(10).fewest} to ${periodReadout(10).most} dips in a sector; one that takes 37 days (TOI-700 d) shows ${periodReadout(37).fewest} to ${periodReadout(37).most}.`,
      matters: 'a long orbit gives a dip only now and then. TESS can show it only if it looks at the same patch of sky for more than one sector, and the places where sectors overlap help with that.',
    },
  ]
  const skyLook: LookFor[] = [
    {
      look: 'the glowing arc across the picture, and the blue and orange dots.',
      means: `NASA says the arc is the plane of the Milky Way. The blue dots are the ${r.allSky.confirmedBlue} confirmed planets and the orange dots the ${withCommas(r.allSky.candidatesOrange)} candidates, as of ${COUNTS.nasa2025.date}. That is about ${sig(candidatesPerConfirmed(), 2)} candidates for each confirmed planet (this page’s own sum).`,
      matters: 'most of the dots are candidates that still need following up, as the tutor said. The picture shows how many stars TESS has marked, not how many planets are proved.',
    },
    {
      look: 'the black areas inside the oval and the thin black lines.',
      means: 'NASA says the black areas are “regions TESS has not yet imaged”. The thin lines are gaps between the pieces the picture was assembled from; NASA’s caption for this picture does not explain them, so this page does not.',
      matters: 'even after 96 sectors, the map has gaps. Where a patch of sky has not been looked at, no planet there can have been found by TESS.',
    },
  ]
  const craftLook: LookFor[] = [
    {
      look: 'the four dark openings inside the large pale cone at the front of the spacecraft.',
      means: 'in this artist’s picture, the four cameras sit side by side inside a big shade, which matches the four cameras of the drawing in the introduction. (This page’s reading of an artist’s picture; NASA’s caption says only “Artist concept of TESS spacecraft”.)',
      matters: 'it shows what the labelled drawing in the introduction stands for, and that the real spacecraft has parts the drawing leaves out, such as the solar panels and a dish.',
    },
  ]

  return (
    <div style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: `4px solid ${GUIDE}` }} data-testid="tess-field-guide">
      <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>Field guide: TESS</h3>
      <p style={{ ...paragraph, color: 'var(--text-muted)' }}>
        This guide is for exploring. It has two things to try, two credited pictures from NASA, the story of the mission, what it found, and where it stands today. It follows the same standard as the rest of the chapter: where a sum is this page’s own, it says so.
      </p>

      <Section n={1} title="How big is the dip (try it)">
        <p style={paragraph}>
          The chapter’s one rule turns two sizes into a dip. Choose a planet, or one of the real ones, and a star. The top slider is the planet’s size and the lower one the star’s.
        </p>
        <DipTry />
        <CaptionBlock
          title="the try-it above"
          intro="Two sliders and five buttons. The sliders are trial sizes; the buttons are real planets whose sizes NASA gives."
          bullets={[
            <>
              <strong>The first sentence under the buttons</strong> gives the dip in percent and in parts per million, and how many times Earth’s dip it is. <strong>The line below it</strong> quotes what NASA says about the planet, where you chose one.
            </>,
            <>
              <strong>Units.</strong> An Earth radius is {EARTH_RADIUS_KM} km, NASA’s equatorial radius. A Sun radius is 695,700 km. A part per million is a millionth.
            </>,
          ]}
          worked={
            <>
              TOI-700 d is {TOI700_PLANETS[2].earthRadii} times Earth’s radius, so its dip in front of the Sun would be {TOI700_PLANETS[2].earthRadii} × {TOI700_PLANETS[2].earthRadii} = {sig(TOI700_PLANETS[2].earthRadii ** 2)} times Earth’s, {percentText(dipReadout(TOI700_PLANETS[2].earthRadii, 1).percent)}. In front of its own, smaller star it would be deeper.
            </>
          }
          lookFor={dipLook}
          whereFrom={
            <>
              <em>Stated by NASA:</em> the radii of the Sun, Jupiter and Earth, and the sizes of TOI-700’s planets as NASA words them. <em>Calculated here:</em> every dip, by the area rule. <em>Imagined:</em> your own sizes and the Sun-size star.
            </>
          }
        />
        <Deeper items={[LINK.transit, LINK.spaceplace, LINK.how, LINK.archive, LINK.esa]} />
      </Section>

      <Section n={2} title="How many dips in a sector (try it)">
        <p style={paragraph}>
          TESS stares at one strip of sky for about a month. Choose an orbit time, or one of TOI-700’s three planets, to see how many dips fall in one sector.
        </p>
        <SectorTry />
        <CaptionBlock
          title="the try-it above"
          intro="One slider and three buttons. The slider is a trial orbit time; the buttons are the three planets of TOI-700, with the orbit times NASA gives."
          bullets={[
            <>
              <strong>The sentence under the buttons</strong> gives the fewest and the most dips that a sector can hold, and the sector’s length divided by the orbit time.
            </>,
            <>
              <strong>Units.</strong> A day is 24 hours. A sector is two of TESS’s own orbits of {TESS_ORBIT_DAYS} days, {SECTOR_DAYS} days.
            </>,
          ]}
          worked={
            <>
              TOI-700 c goes round every 16 days: {SECTOR_DAYS} ÷ 16 = {sig(SECTOR_DAYS / 16)}, so a sector holds {periodReadout(16).fewest} to {periodReadout(16).most} of its dips.
            </>
          }
          lookFor={sectorLook}
          whereFrom={
            <>
              <em>Stated by NASA:</em> TOI-700’s orbit times and “at least 27 days” for a sector. <em>Calculated here:</em> the sector as two orbits and every count. <em>Imagined:</em> your own orbit time.
            </>
          }
        />
        <Deeper items={[LINK.sector, LINK.whatIs]} />
      </Section>

      <Section n={3} title="TESS’s story">
        <p style={paragraph}>
          <strong>Launch and orbit.</strong> TESS was launched on {t.launchDate} on a {t.rocket} rocket from {t.launchSite} (MIT’s page says {t.launchDateMit}). It goes round Earth in an orbit of {TESS_ORBIT_DAYS} days, from {t.perigeeEarthRadii} to {t.apogeeEarthRadii} Earth radii away, twice for every one time the Moon does. Four cameras with a combined field of {t.fieldTotalDegrees.short} by {t.fieldTotalDegrees.long} degrees stare at one sector at a time.
        </p>
        <p style={paragraph}>
          <strong>The prime mission and its extensions.</strong> The two-year prime mission ended in {t.primaryMissionEnd}. A first extended mission ran to {t.firstExtensionEnd}, and a second added {t.secondExtensionYears} years; NASA’s mission page says that second extended mission was completed as of September 2025, and that TESS is “currently on extended mission”. No page read gives the dates of a third. HEASARC’s live page says TESS is in Sector {t.currentSector.number} and that Sector {t.currentSector.nextNumber} begins on {t.currentSector.nextStart}.
        </p>
        <p style={paragraph}>
          <strong>The data.</strong> The pictures are sent to Earth every {TESS_ORBIT_DAYS} days at the closest point of the orbit, processed at NASA Ames and kept at the {t.archive} archive. Candidates are then followed up with other telescopes before they are called planets.
        </p>
        <Deeper items={[LINK.mission, LINK.mit, LINK.anniversary, LINK.paper]} />
      </Section>

      <Section n={4} title="What TESS found">
        <Figure
          file="tess-all-sky-2026-2400.jpg"
          alt="An oval map of the whole sky in dark blue-grey with a glowing white arc, the plane of the Milky Way, curving across it, covered in small blue dots for confirmed planets and orange dots for candidates, with a black rectangle inside the oval and a few thin black lines."
          width={2400}
          height={1209}
          origWidth={7740}
          origHeight={3900}
          credit={r.allSky.credit}
          pageHref={LINK.skyPage.href}
          pageLabel="NASA’s “TESS Reveals Dazzling Night Sky”"
        >
          <br />
          <strong>
            This view of the whole sky was constructed from {r.allSky.sectors} TESS sectors. By the end of {r.allSky.endOfData}, TESS had discovered {r.allSky.confirmedBlue} exoplanets (blue dots) and {withCommas(r.allSky.candidatesOrange)} candidates (orange dots) (NASA’s caption, {r.allSky.published}).
          </strong>
          <CaptionBlock
            title="the all-sky picture"
            intro="The whole sky flattened into an oval, with every confirmed planet and candidate that TESS had found by September 2025 marked on it. It is the same for every reader; nothing has been drawn on it by this page."
            bullets={[
              <>
                <strong>The oval</strong> is the whole sky. <strong>The glowing arc</strong> is the plane of our galaxy, the Milky Way. <strong>The blue dots</strong> are confirmed planets and <strong>the orange dots</strong> candidates, as NASA’s caption says; the dots are drawn larger than the stars and planets themselves.
              </>,
              <>
                <strong>The black areas</strong> inside the oval are regions TESS had not yet imaged (NASA). The picture was assembled from {r.allSky.sectors} sectors observed between April 2018 and September 2025.
              </>,
            ]}
            worked={
              <>
                {withCommas(r.allSky.candidatesOrange)} ÷ {r.allSky.confirmedBlue} = {sig(candidatesPerConfirmed(), 3)}: about {sig(candidatesPerConfirmed(), 2)} candidates for each confirmed planet at that date (this page’s own sum).
              </>
            }
            lookFor={skyLook}
            whereFrom={
              <>
                <em>Measured, by TESS:</em> the picture, credited “{r.allSky.credit}”; its caption is NASA’s. <em>Calculated here:</em> the ratio in the worked moment. <em>Not on the picture:</em> a scale or any distance. <em>Imagined:</em> nothing.
              </>
            }
          />
        </Figure>
        <Figure
          file="tess-artist-concept-1800.jpg"
          alt="An artist's picture of the TESS spacecraft against a starry sky: a large pale cone at the front with four dark camera openings inside it, a cylindrical body behind it with a round dish, and two pairs of dark blue solar panels sticking out on either side."
          width={1800}
          height={1358}
          origWidth={6000}
          origHeight={4529}
          credit="NASA’s Goddard Space Flight Center (an artist’s concept; graphic designer Britt Griswold, Maslow Media Group)"
          pageHref={LINK.craftPage.href}
          pageLabel="NASA’s “TESS Artist Concept Images”"
        >
          <br />
          <strong>Artist concept of the TESS spacecraft (NASA’s caption).</strong> This is an artist’s drawing, not a photograph.
          <CaptionBlock
            title="the artist concept"
            intro="What TESS may look like, as an artist drew it. It is the same for every reader; nothing has been drawn on it by this page."
            bullets={[
              <>
                <strong>The large pale cone</strong> at the front holds <strong>four dark openings</strong>, which this page reads as the four cameras. <strong>The two pairs of dark blue panels</strong> look like solar panels, and <strong>the round dish</strong> on the body like an antenna. This is this page’s reading of the picture; NASA’s caption gives no labels.
              </>,
            ]}
            worked={
              <>
                Four cameras of {t.fieldPerCameraDegrees} degrees each, side by side, make a strip {t.fieldTotalDegrees.long} degrees long: {t.cameras} × {t.fieldPerCameraDegrees} = {t.cameras * t.fieldPerCameraDegrees}.
              </>
            }
            lookFor={craftLook}
            whereFrom={
              <>
                <em>Drawn by an artist for NASA:</em> the whole picture; it is not to scale and is not an image from space. <em>Calculated here:</em> the four times 24 degrees. <em>Imagined:</em> everything about the spacecraft’s look and the background.
              </>
            }
          />
        </Figure>
        <p style={paragraph}>
          <strong>The counts.</strong> NASA’s picture gives {r.allSky.confirmedBlue} confirmed planets and {withCommas(r.allSky.candidatesOrange)} candidates as of {COUNTS.nasa2025.date}. On {COUNTS.archive2026.date} the NASA Exoplanet Archive said that {withCommas(COUNTS.archive2026.confirmed)} planets had been discovered with TESS data, a milestone, with {withCommas(COUNTS.archive2026.candidates)} candidates waiting to be confirmed. They are counts at two dates and they change.
        </p>
        <p style={paragraph}>
          <strong>TOI-700.</strong> NASA announced on {r.toi700.announced} that TESS had found “its first Earth-size planet in its star’s habitable zone”: TOI-700 d, round {r.toi700.starType} just over {r.toi700.lightYears} light-years away in the southern constellation {r.toi700.constellation}. It is “{r.toi700.dLargerThanEarthPercent}% larger than Earth”, goes round every 37 days, and gets “{r.toi700.dEnergyPercent}% of the energy that the Sun provides to Earth” (that is {sig(toi700dEnergyFraction())} of what Earth gets). NASA’s page defines the habitable zone as “{r.habitableZone}” NASA called the system “a prime candidate for precise mass measurements”, because the star is bright, near and shows no sign of flares.
        </p>
        <p style={paragraph}>
          <strong>A planet round two stars.</strong> HEASARC’s two-year page says TESS “also detected {r.toi1338b.kind} in {r.toi1338b.year}”: a planet that goes round a pair of stars, TOI-1338 b.
        </p>
        <Deeper items={[LINK.milestone, LINK.toi700, LINK.hz, LINK.skyPage, LINK.craftPage]} />
      </Section>

      <Section n={5} title="Where TESS stands in December 2026">
        <p style={paragraph}>
          NASA’s mission page of 15 December 2026 says TESS is “currently on extended mission”. HEASARC’s live page puts it in Sector {t.currentSector.number}, with Sector {t.currentSector.nextNumber} beginning on {t.currentSector.nextStart}. On {COUNTS.archive2026.date}, the NASA Exoplanet Archive counted {withCommas(COUNTS.archive2026.confirmed)} planets confirmed with TESS data and {withCommas(COUNTS.archive2026.candidates)} candidates waiting. No page read gives the dates or the status of a third extended mission, so this page does not say.
        </p>
        <p style={{ ...small, color: 'var(--text-muted)' }}>
          <strong>Facts that may change:</strong> the sector TESS is in; the counts of confirmed planets and candidates; the status of the mission’s extensions. This guide was written as of 22 December 2026 from pages read that day through a tool that summarises pages, with the two image pages read raw. A June 2026 NASA story on “puffiest” planets was seen but not read in full, so it is not used.
        </p>
        <Deeper items={[LINK.mission, LINK.milestone]} />
      </Section>

      <Section n={6} title="Next">
        <p style={{ ...paragraph, marginBottom: 0 }}>
          The next chapter looks at the James Webb Space Telescope: how the light of a very distant galaxy is stretched on its way to us, and where in the spectrum it lands when it reaches Webb.
        </p>
      </Section>

      <p style={{ ...small, color: 'var(--text-muted)', marginTop: '1.5rem' }}>
        <strong>Where this guide comes from.</strong> The two pictures and their captions are NASA’s (the artist concept is an artist’s drawing). The page’s own sums, marked on the page, are: every dip (the radii squared, from NASA’s radii and the area rule worded by the NASA Exoplanet Archive and ESA), the sector as two orbits of {TESS_ORBIT_DAYS} days, every count of dips in a sector, and the ratio of candidates to confirmed planets. The comparison of a coin and a lamp and the reading of the artist’s picture are this page’s own. No page read gives TESS’s precision, how many dips make a candidate, how long a dip lasts or the third extended mission, so this page gives none of them.
      </p>
    </div>
  )
}
