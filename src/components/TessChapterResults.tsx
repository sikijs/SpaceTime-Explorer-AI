import type { ReactNode } from 'react'
import {
  checkUp,
  COUNTS,
  dipReadout,
  DEPTH_CHOICES,
  EARTH_RADIUS_KM,
  EARTH_VOLUMETRIC_RADIUS_KM,
  JUPITER_RADIUS_KM,
  JUPITER_VOLUMETRIC_RADIUS_KM,
  NASA_JUPITER_OVER_EARTH_DIAMETER,
  NASA_SECTOR_AT_LEAST_DAYS,
  PART_TWO_DEFAULTS,
  periodReadout,
  planetRows,
  SECTOR_DAYS,
  SUN_RADIUS_KM,
  tessNumbers,
  TESS_ORBIT_DAYS,
  TOI700_PLANETS,
  trialComparison,
  type CheckUpRow,
  type DepthChoiceId,
} from '../physics/tessChapter'
import { lowerFirst } from './ChandraChapterPictures'
import { percentText, ppmText } from './TessChapterPictures'
import { ResultsTable } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 5 (TESS): Part 3, the results (CLAUDE.md §14, "Reading the Results" and "Predictions and the Real Results").
// Every number is read from the physics module (CLAUDE.md §9); this file only sets it out. Tables 1 and 2 are the real numbers and never change with the learner's guesses or with Part 2's settings; Table 3 follows
// Part 2's trial values and says so (and reads "the same" while every setting is on its starting value). The wording is Claude's DRAFT of 2026-12-22, for the owner's approval line by line (CLAUDE.md §28.1). The guesses
// are shown as guesses only, never as matched or right (CLAUDE.md §12, §13). The check-up's readings are "more", "less" or "the same", never a cut-off such as "close enough", and no number of dips is called enough.

const noteStyle = { fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.75rem', marginBottom: '1.5rem' } as const
const paragraph = { marginTop: 0, marginBottom: '0.75rem' } as const
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const withCommas = (x: number) => Math.round(x).toLocaleString('en-US')
const sig = (x: number, digits = 3) => Number(x.toPrecision(digits)).toLocaleString('en-US', { maximumFractionDigits: 6 })
/** A ratio of two numbers close to 1 in enough digits to show the difference: 0.9999. */
const nearOne = (r: number) => r.toFixed(4)
const dipsText = (fewest: number, most: number) => (fewest === most ? `${most} dip${most === 1 ? '' : 's'}` : `${fewest} to ${most} dips`)

function Note({ items }: { items: { label: string; text: ReactNode }[] }) {
  return (
    <div style={noteStyle}>
      <p style={{ marginTop: 0, marginBottom: '0.5rem' }}>
        <strong>What this table tells us.</strong>
      </p>
      <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
        {items.map((item) => (
          <li key={item.label}>
            <strong>{item.label}:</strong> {item.text}
          </li>
        ))}
      </ul>
    </div>
  )
}

function SwipeHint() {
  return <p style={{ margin: '0.25rem 0 0', fontSize: '0.75rem', color: 'var(--text-muted)' }}>On a narrow screen, slide the table sideways to see all its columns.</p>
}

const PLANET_LABEL: Record<string, string> = {
  earth: 'An Earth-size planet',
  toi700b: 'TOI-700 b (NASA: “almost exactly Earth-size”)',
  toi700d: 'TOI-700 d (NASA: “20% larger than Earth”)',
  toi700c: 'TOI-700 c (NASA: “2.6 times larger than Earth”)',
  jupiter: 'A Jupiter-size planet',
}

export function TessChapterResults({
  jupiterGuess,
  earthGuess,
  planetEarthRadii,
  starSunRadii,
  periodDays,
}: {
  jupiterGuess: DepthChoiceId | null
  earthGuess: DepthChoiceId | null
  planetEarthRadii: number
  starSunRadii: number
  periodDays: number
}) {
  const n = tessNumbers()
  const rows = checkUp()
  const row = (id: CheckUpRow['id']) => rows.find((r) => r.id === id)!
  const planets = planetRows()
  const jupiterLabel = jupiterGuess !== null ? lowerFirst(DEPTH_CHOICES.find((c) => c.id === jupiterGuess)!.label) : ''
  const earthLabel = earthGuess !== null ? lowerFirst(DEPTH_CHOICES.find((c) => c.id === earthGuess)!.label) : ''
  const tag1 = jupiterGuess !== null ? ` [your guess for Prediction 1: ${jupiterLabel}]` : ''
  const tag2 = earthGuess !== null ? ` [your guess for Prediction 2: ${earthLabel}]` : ''
  const trial = trialComparison(planetEarthRadii, starSunRadii, periodDays)
  const d = dipReadout(planetEarthRadii, starSunRadii)
  const pr = periodReadout(periodDays)
  const pr0 = periodReadout(PART_TWO_DEFAULTS.periodDays)

  const trialParagraph = trial.allStart ? (
    <>
      All three settings are on their starting values (a planet of {sig(PART_TWO_DEFAULTS.planetEarthRadii)} Earth radii, a star of {PART_TWO_DEFAULTS.starSunRadii} Sun radius and an orbit of {PART_TWO_DEFAULTS.periodDays} days), so every row of Table 3 reads “the same”. Change a setting in Part 2 and the rows that depend on it will move.
    </>
  ) : (
    <>
      {(trial.planetEarthRadii.comparison !== 'the same' || trial.starSunRadii.comparison !== 'the same') && (
        <>
          Your planet and star give a dip of {percentText(d.percent)}, which is {sig(trial.dipPercent.ratio)} times the starting {percentText(trial.dipPercent.start)}.{' '}
          {trial.planetEarthRadii.comparison !== 'the same' && <>The planet is {sig(trial.planetEarthRadii.ratio)} times as wide, so its dip is {sig(trial.planetEarthRadii.ratio ** 2)} times as deep for the same star (the radii squared). </>}
          {trial.starSunRadii.comparison !== 'the same' && <>The star is {sig(trial.starSunRadii.ratio)} times as wide, so the same planet covers {sig(1 / trial.starSunRadii.ratio ** 2)} times as much of it. </>}
        </>
      )}
      {trial.periodDays.comparison !== 'the same' && (
        <>
          Your orbit takes {sig(periodDays)} days, {sig(trial.periodDays.ratio)} times the starting {PART_TWO_DEFAULTS.periodDays}, so one {SECTOR_DAYS}-day sector holds {dipsText(pr.fewest, pr.most)} of it (it was {dipsText(pr0.fewest, pr0.most)}).{' '}
          {pr.longerThanSector ? 'Its orbit takes longer than the sector, so the sector can hold at most one dip. ' : ''}
        </>
      )}
      The depth does not depend on the orbit time, and the number of dips does not depend on the planet’s or the star’s size. The check in Table 1 that the depth from the areas equals the depth from the radii squared does not depend on your settings and still holds.{' '}
    </>
  )

  return (
    <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #0f766e' }} data-testid="tess-results">
      <h3 style={{ margin: '0 0 0.5rem', color: '#0f766e' }}>Part 3: The results</h3>
      <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        <strong>What we are about to do.</strong> Here are the numbers behind the pictures, in three tables, each with a short guide. Tables 1 and 2 are the real numbers, so they never change with your guesses or with the settings in Part 2. Table 3 follows the settings you chose in Part 2, and nothing else.
      </p>

      <div className="exp-card" style={{ padding: '1rem', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
        <strong>Where this stands (as of December 2026).</strong>
        <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.25rem' }}>
          <li>
            <strong>Measured or stated:</strong> the radii of the Sun, Jupiter and Earth (NASA’s planetary fact sheets), Jupiter’s diameter as 11.21 times Earth’s (NASA), TESS’s 13.7-day orbit, TOI-700’s three planets and their sizes and orbit times (NASA, 7 January 2020), the two counts of planets (NASA, as of 9 September 2025; the NASA Exoplanet Archive, 8 October 2026), and the rule that the dip is the ratio of the two areas (the NASA Exoplanet Archive and ESA).
          </li>
          <li>
            <strong>Worked out on this page, not stated by any official page:</strong> every dip (the radii squared), including Jupiter’s {percentText(n.jupiterPercent)} and Earth’s {percentText(n.earthPercent)}; every “times”; the sector’s {SECTOR_DAYS} days (two orbits of {TESS_ORBIT_DAYS} days); and every count of dips in a sector. NASA says “at least 27 days” for a sector.
          </li>
          <li>
            <strong>Pages disagree or round:</strong> the launch date (18 or 20 April 2018), the strip TESS sees (24 × 96 or 24 × 90 degrees) and the share of sky covered (85, about 75 or “over 85” percent). NASA’s 11.21 for Jupiter’s diameter over Earth’s is rounded. NASA lists two radii for Jupiter and for Earth (equatorial and volumetric mean), and this page uses the equatorial ones. This page shows the figures and takes no side.
          </li>
          <li>
            <strong>Not found on any page read:</strong> how many dips make a candidate, how long a dip lasts, how precisely TESS measures a star’s brightness, why only some planets are seen to transit, and the third extended mission. This page says nothing about them.
          </li>
          <li>
            <strong>Not checked:</strong> the pages were read through a tool that summarises pages, so exact wording should be checked on the pages.
          </li>
        </ul>
      </div>

      <div style={{ marginBottom: '1.5rem', fontSize: '0.875rem' }}>
        <strong>Your predictions, beside the results.</strong> These are your guesses, shown again so that you can find the real numbers for each. They are not marked here.
        <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.25rem' }}>
          <li>
            <strong>Prediction 1</strong> (how much a Jupiter-size planet dims a Sun-size star): you guessed <strong>{jupiterGuess !== null ? jupiterLabel : '…'}</strong>. The real number is in Table 2, in the row “A Jupiter-size planet”.
          </li>
          <li>
            <strong>Prediction 2</strong> (how much an Earth-size planet dims it): you guessed <strong>{earthGuess !== null ? earthLabel : '…'}</strong>. The real number is in Table 2, in the row “An Earth-size planet”.
          </li>
        </ul>
      </div>

      <p style={paragraph}>
        <strong>How to read these results.</strong> A table of numbers is like a blood test: it means little until someone says what each number is and what it is compared with. So each table has a note under it, called “What this table tells us”. Table 1 sets numbers worked out on this page beside numbers NASA states, or beside the same number worked out a second way, and says in plain words how they compare, with “more”, “less” or “the same”. It does not say “close enough” or “good”, because there is no accepted range for how closely such numbers should agree.
      </p>

      <p style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Table 1. Check-up: the numbers worked out here beside the numbers the pages state</p>
      <ResultsTable
        minWidth={820}
        head={['What we compare', 'Worked out here', 'Set beside', 'How to read it']}
        rows={[
          [
            'The dip of a Jupiter-size planet in front of the Sun, worked from the areas of the two discs',
            `${sig(row('areasVsRadii').value, 5)} (${percentText(n.jupiterPercent)})`,
            'the same dip worked from the radii squared',
            `${cap(row('areasVsRadii').comparison)}: the two routes give the same number, so the “radii squared” rule is a fair way of writing “the ratio of the two areas” (the Exoplanet Archive’s and ESA’s wording).`,
          ],
          [
            'Jupiter’s radius divided by Earth’s',
            `${sig(row('diameterRatio').value, 5)}`,
            `NASA’s planet ratio table: Jupiter’s diameter is ${NASA_JUPITER_OVER_EARTH_DIAMETER} times Earth’s`,
            `${cap(row('diameterRatio').comparison)}: ${nearOne(row('diameterRatio').ratio)} times. NASA’s figure is rounded to two decimals.`,
          ],
          [
            'Jupiter’s dip divided by Earth’s, in front of the same star',
            `${sig(row('dipRatio').value, 5)} times`,
            `NASA’s ${NASA_JUPITER_OVER_EARTH_DIAMETER} squared, which is ${sig(NASA_JUPITER_OVER_EARTH_DIAMETER ** 2, 5)}`,
            `${cap(row('dipRatio').comparison)}: ${nearOne(row('dipRatio').ratio)} times. The ratio of the dips is the ratio of the sizes, squared (this page’s own sum).`,
          ],
          [
            `A sector of two TESS orbits of ${TESS_ORBIT_DAYS} days`,
            `${SECTOR_DAYS} days (this page’s own sum)`,
            `NASA: TESS stares at each sector for “at least ${NASA_SECTOR_AT_LEAST_DAYS} days”`,
            `${cap(row('sectorVsNasa').comparison)}: ${nearOne(row('sectorVsNasa').ratio)} times. NASA gives a lower limit, so this agrees with it; it is not a measurement.`,
          ],
          [
            'Planets confirmed with TESS data, 13 months apart',
            `${withCommas(COUNTS.archive2026.confirmed)} (NASA Exoplanet Archive, ${COUNTS.archive2026.date})`,
            `${COUNTS.nasa2025.confirmed} (NASA, as of ${COUNTS.nasa2025.date})`,
            `${cap(row('confirmedCounts').comparison)}: ${sig(row('confirmedCounts').ratio)} times. Two different dates from two pages, not a conflict: more planets had been confirmed by October 2026.`,
          ],
          [
            'Jupiter’s dip using NASA’s volumetric mean radius instead of the equatorial one',
            `${percentText(row('jupiterMean').value * 100)}`,
            `${percentText(n.jupiterPercent)}, with the equatorial radius ${JUPITER_RADIUS_KM.toLocaleString('en-US')} km (the mean is ${JUPITER_VOLUMETRIC_RADIUS_KM.toLocaleString('en-US')} km)`,
            `${cap(row('jupiterMean').comparison)}: ${nearOne(row('jupiterMean').ratio)} times. The choice of radius changes Jupiter’s dip by about 4 percent of itself.`,
          ],
          [
            'Earth’s dip using NASA’s volumetric mean radius instead of the equatorial one',
            `${percentText(row('earthMean').value * 100)}`,
            `${percentText(n.earthPercent)}, with the equatorial radius ${EARTH_RADIUS_KM} km (the mean is ${EARTH_VOLUMETRIC_RADIUS_KM.toFixed(3)} km)`,
            `${cap(row('earthMean').comparison)}: ${nearOne(row('earthMean').ratio)} times. The choice hardly matters for Earth.`,
          ],
        ]}
      />
      <SwipeHint />
      <Note
        items={[
          {
            label: 'What it is',
            text: 'seven numbers worked out on this page, each set beside a number that NASA states, or beside the same number worked out a second way. The first column says what is being compared. “More”, “less” and “the same” say how the second column stands to the third. No row sets the page’s dip beside a measured transit, because no measured dip depth of a named planet is on a page read; every dip here is worked out from radii.',
          },
          {
            label: 'What it means',
            text: (
              <>
                Working the dip from the two discs’ areas and from the radii squared gives the same {percentText(n.jupiterPercent)} for Jupiter. Jupiter’s dip is {sig(n.jupiterOverEarth, 5)} times Earth’s, which is Jupiter’s radius over Earth’s ({sig(row('diameterRatio').value, 5)}) squared; NASA’s rounded {NASA_JUPITER_OVER_EARTH_DIAMETER} squared gives {sig(NASA_JUPITER_OVER_EARTH_DIAMETER ** 2, 5)}, a hair more. A sector of two orbits is {SECTOR_DAYS} days, just over NASA’s “at least {NASA_SECTOR_AT_LEAST_DAYS}”. The choice between NASA’s two radii moves Jupiter’s dip by about 4 percent and Earth’s by about 0.2 percent.
              </>
            ),
          },
          {
            label: 'Why it matters',
            text: 'the chapter’s sums rest on one rule: the dip is the planet’s disc divided by the star’s disc. These rows show that the rule can be written two ways and gives one number, that the numbers used (11.21, the 27 days) agree with NASA’s, and that the equatorial-or-mean choice does not change the lesson: a Jupiter-size planet dims a Sun-size star by about a hundredth, and an Earth-size one by about a ten-thousandth.',
          },
          {
            label: 'How sure the numbers are',
            text: 'the radii are NASA’s, and the rule is worded by the Exoplanet Archive and ESA, so the dips are as sure as the area rule is, which assumes a star that is equally bright all over and a planet that crosses its middle. A real dip is rounded and depends on where the planet crosses (named in the introduction, not modelled). The count of confirmed planets is a count, which changes as planets are confirmed.',
          },
        ]}
      />

      <p style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Table 2. The dip of real and chosen planets in front of a Sun-size star, worked out here</p>
      <ResultsTable
        minWidth={820}
        head={['The planet', 'Its size (Earth radii)', 'The dip', 'In parts per million', 'Times Earth’s dip', 'Orbit time (NASA)']}
        rows={planets.map((p) => [
          `${PLANET_LABEL[p.id]}${p.id === 'jupiter' ? tag1 : p.id === 'earth' ? tag2 : ''}`,
          sig(p.earthRadii),
          percentText(p.percent),
          ppmText(p.ppm).replace(' parts per million', ''),
          p.timesEarth === 1 ? '1' : sig(p.timesEarth),
          p.periodDays === null ? '—' : `${p.periodDays} days`,
        ])}
      />
      <SwipeHint />
      <Note
        items={[
          {
            label: 'What it is',
            text: 'the dip that the area rule gives for five planets in front of a star as big as the Sun: Earth, the three planets of TOI-700 (with the sizes NASA gives) and Jupiter. Only the sizes and the orbit times of TOI-700’s planets are NASA’s; the dips are worked out here. TOI-700 really orbits a smaller star than the Sun (NASA calls it an M dwarf), so the real dips of its planets would be deeper than the ones here with a Sun-size star.',
          },
          {
            label: 'What it means',
            text: (
              <>
                An Earth-size planet blocks {percentText(planets[0].percent)} ({ppmText(planets[0].ppm)}) and a Jupiter-size one {percentText(planets[4].percent)}, {sig(planets[4].timesEarth, 4)} times as much. A planet {TOI700_PLANETS[2].earthRadii} times Earth’s radius (TOI-700 d) blocks {sig(planets[2].timesEarth)} times as much as Earth does, and one {TOI700_PLANETS[1].earthRadii} times (TOI-700 c) {sig(planets[3].timesEarth)} times: the dip grows as the square of the size. The three planets of TOI-700 go round in 10, 16 and 37 days.
              </>
            ),
          },
          {
            label: 'Why it matters',
            text: 'the dip grows with the square of the size, so a modest difference in size is a bigger difference in the dip, and a small planet is much harder to see than a big one. This is the first reason that finding Earth-size planets is hard. How well TESS can see a dip of this size depends on how precisely it measures a star’s brightness, which no page read gives, so this table does not say whether a planet could be found.',
          },
          {
            label: 'How sure the numbers are',
            text: 'every dip is worked out from the radii, so each is as sure as the radius it starts from. NASA gives TOI-700’s sizes in words (“almost exactly Earth-size”, “20% larger”, “2.6 times larger”), so those are the page’s reading of NASA’s words. The orbit times are NASA’s. The dips for the TOI-700 planets are for a Sun-size star, not their own.',
          },
        ]}
      />

      <p style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Table 3. Your trial values beside the starting values (it follows the settings in Part 2)</p>
      <ResultsTable
        minWidth={820}
        head={['Your setting', 'Your number', 'The starting value (the pictures above)', 'How yours compares']}
        rows={[
          [
            'The planet’s size',
            `${sig(planetEarthRadii)} Earth radii`,
            `${sig(PART_TWO_DEFAULTS.planetEarthRadii)} Earth radii, the Jupiter-size planet of Picture 1`,
            `${cap(trial.planetEarthRadii.comparison)}${trial.planetEarthRadii.comparison === 'the same' ? '.' : `: ${sig(trial.planetEarthRadii.ratio)} times.`}`,
          ],
          [
            'The star’s size',
            `${sig(starSunRadii)} Sun radii`,
            `${PART_TWO_DEFAULTS.starSunRadii} Sun radius, the Sun`,
            `${cap(trial.starSunRadii.comparison)}${trial.starSunRadii.comparison === 'the same' ? '.' : `: ${sig(trial.starSunRadii.ratio)} times.`}`,
          ],
          [
            'The dip',
            percentText(d.percent),
            percentText(trial.dipPercent.start),
            `${cap(trial.dipPercent.comparison)}${trial.dipPercent.comparison === 'the same' ? '.' : `: ${sig(trial.dipPercent.ratio)} times.`}`,
          ],
          [
            'The orbit time',
            `${sig(periodDays)} days`,
            `${PART_TWO_DEFAULTS.periodDays} days, TOI-700 b’s`,
            `${cap(trial.periodDays.comparison)}${trial.periodDays.comparison === 'the same' ? '.' : `: ${sig(trial.periodDays.ratio)} times.`}`,
          ],
          [
            `Dips in one ${SECTOR_DAYS}-day sector (the most)`,
            `${pr.most}`,
            `${pr0.most}`,
            `${cap(trial.mostDips.comparison)}${trial.mostDips.comparison === 'the same' ? '.' : `: ${sig(trial.mostDips.ratio)} times.`}`,
          ],
        ]}
      />
      <SwipeHint />
      <p style={{ marginTop: '1rem', marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.875rem' }}>
        How many dips fall in one {SECTOR_DAYS}-day sector, for TOI-700’s three planets and for your orbit time (this page’s own count)
      </p>
      <ResultsTable
        minWidth={620}
        head={['The planet', 'Orbit time', 'Fewest dips in a sector', 'Most dips in a sector']}
        rows={[
          ...TOI700_PLANETS.map((p) => {
            const r = periodReadout(p.periodDays)
            return [`TOI-700 ${p.id} (NASA)`, `${p.periodDays} days`, String(r.fewest), String(r.most)]
          }),
          ['Your trial planet', `${sig(periodDays)} days`, String(pr.fewest), String(pr.most)],
        ]}
      />
      <SwipeHint />
      <Note
        items={[
          {
            label: 'What it is',
            text: 'your own trial values from Part 2, each set beside the starting value that the pictures above use, and then the number of dips that one sector can hold for TOI-700’s three planets and for your orbit time. It follows your three settings and nothing else: not your guesses, and not Tables 1 and 2. While all three settings are on their starting values, the first table says “the same” in every row, so change a setting to see it move.',
          },
          {
            label: 'What your numbers show',
            text: (
              <>
                {trialParagraph}
                These are trial values: they do not say that any real planet, or any real star, is like this.
              </>
            ),
          },
          {
            label: 'Why it matters',
            text: 'the table shows which quantity follows which. The dip grows with the planet’s size squared and shrinks with the star’s size squared, and it does not depend on the orbit time. The number of dips in a sector depends on the orbit time and not on the sizes. So a planet can be big and still show few dips, if its orbit is long, and a small planet with a short orbit gives several shallow ones. How many dips are enough is not on any page read, so this page names no number.',
          },
          {
            label: 'How sure the numbers are',
            text: 'every number in the first table comes from the same rule as Tables 1 and 2. The counts of dips are exact for a planet whose dips repeat exactly, and a real planet’s dips are not guaranteed to fall where the drawing puts them. The orbit times of TOI-700’s planets are NASA’s; a sector of 27.4 days is this page’s own sum. A size or an orbit time other than a real planet’s is imagined for the question.',
          },
        ]}
      />

      <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        Tables 1 and 2 are the real numbers: they do not change with your guesses or with the settings in Part 2. Table 3 changes with the settings in Part 2 only. (The Sun’s radius used throughout is {SUN_RADIUS_KM.toLocaleString('en-US')} km.)
      </p>
    </div>
  )
}
