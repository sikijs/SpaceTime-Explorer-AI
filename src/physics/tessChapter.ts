// Our Eyes in Space, Chapter 5 (TESS): the physics model (docs/experiments/our-eyes-in-space/chapter-05-tess.md). No React, no browser (CLAUDE.md §9).
// Two ideas: a planet crossing its star's face blocks the fraction of the star's light that its disc covers, so the dip is the ratio of the two areas, the ratio of the radii squared; and a telescope that stares at one
// patch of sky for a sector sees only the dips that fall inside it, so a planet whose orbit takes longer shows fewer. The depth rule is stated by the NASA Exoplanet Archive ("the ratio of the projected area of the
// planet to that of the star") and ESA's Hack an Exoplanet, not by a plain NASA page; every percentage below is CALCULATED HERE from NASA's radii, since no official page read gives "Jupiter 1 percent, Earth 0.01
// percent". The sector length of 27.4 days is this page's own sum (two orbits of 13.7 days; NASA says "at least 27 days").
// Sources, read 2026-12-22 (chapter-05-source-check.md): NASA's planetary fact sheets (the Sun, Jupiter, Earth), the NASA Exoplanet Archive, ESA's Hack an Exoplanet, HEASARC's TESS pages, MIT's TESS pages, NASA's
// TOI-700 release (7 Jan 2020) and the Exoplanet Archive's news item of 8 October 2026.

import { compareValues, nearestChoiceId, type Comparison } from './hubbleChapter'

export { compareValues, nearestChoiceId }
export type { Comparison }

// ---- Constants (each with its source) ----

/** The Sun's radius, NASA planetary fact sheet (sunfact, updated 9 May 2024): 695,700 km, the volumetric mean radius and the only radius listed. */
export const SUN_RADIUS_KM = 695_700
/** Jupiter's equatorial radius (1 bar), NASA planetary fact sheet (updated 2 Oct 2024): 71,492 km. */
export const JUPITER_RADIUS_KM = 71_492
/** Jupiter's volumetric mean radius, the same fact sheet: 69,911 km. */
export const JUPITER_VOLUMETRIC_RADIUS_KM = 69_911
/** Earth's equatorial radius, NASA planetary fact sheet (updated 15 Nov 2024): 6,378.137 km. */
export const EARTH_RADIUS_KM = 6378.137
/** Earth's volumetric mean radius, the same fact sheet: 6,371.000 km. */
export const EARTH_VOLUMETRIC_RADIUS_KM = 6371
/** NASA's planet ratio table: Jupiter's diameter is 11.21 times Earth's. */
export const NASA_JUPITER_OVER_EARTH_DIAMETER = 11.21
/** TESS's orbit round Earth takes about 13.7 days (HEASARC, MIT); it is locked 2 to 1 with the Moon's orbit. */
export const TESS_ORBIT_DAYS = 13.7
/** Two orbits to a sector (MIT's "Two 13.7 day orbits per observation sector"): 27.4 days. This page's own sum; NASA says "at least 27 days". */
export const SECTOR_DAYS = 2 * TESS_ORBIT_DAYS
export const NASA_SECTOR_AT_LEAST_DAYS = 27
/** TOI-700's planets (NASA, 7 Jan 2020): b "almost exactly Earth-size" every 10 days; c "2.6 times larger than Earth" every 16 days; d "20% larger than Earth" every 37 days. */
export const TOI700_PLANETS: readonly { id: 'b' | 'c' | 'd'; earthRadii: number; periodDays: number }[] = [
  { id: 'b', earthRadii: 1.0, periodDays: 10 },
  { id: 'c', earthRadii: 2.6, periodDays: 16 },
  { id: 'd', earthRadii: 1.2, periodDays: 37 },
]
/** The counts, each with its date: NASA's image story (13 May 2026) as of 9 September 2025, and the NASA Exoplanet Archive's news item of 8 October 2026. */
export const COUNTS = {
  nasa2025: { date: '9 September 2025', confirmed: 679, candidates: 5165 },
  archive2026: { date: '8 October 2026', confirmed: 1000, candidates: 4823 },
} as const

// ---- The dip ----

/** The area of a disc of the given radius, pi r squared (any unit; the ratio is what matters). */
export function discArea(radius: number): number {
  return Math.PI * radius * radius
}

/** The fraction of a star's light that a planet blocks when it crosses the star's face: (Rp / Rs) squared. The radii must be in the same unit. */
export function transitDepth(planetRadius: number, starRadius: number): number {
  const ratio = planetRadius / starRadius
  return ratio * ratio
}

/** The same fraction worked from the two discs' areas, the way the Exoplanet Archive and ESA word it: the planet's disc over the star's disc. */
export function transitDepthFromAreas(planetRadius: number, starRadius: number): number {
  return discArea(planetRadius) / discArea(starRadius)
}

export function depthPercent(depth: number): number {
  return depth * 100
}

/** Parts per million: a depth of 0.000084 is 84 parts per million. */
export function depthPpm(depth: number): number {
  return depth * 1_000_000
}

/** The planet's radius, in the star's unit, whose dip would have the given depth (the inverse): Rp = Rs times the square root of the depth. */
export function radiusFromDepth(depth: number, starRadius: number): number {
  return starRadius * Math.sqrt(depth)
}

/** The dip of a planet of the given radius in kilometres in front of a star of the given radius in kilometres. */
export function dipKm(planetRadiusKm: number, starRadiusKm: number): number {
  return transitDepth(planetRadiusKm, starRadiusKm)
}

/** A planet's radius in kilometres from its size in Earth radii (the equatorial radius of NASA's fact sheet). */
export function earthRadiiToKm(earthRadii: number): number {
  return earthRadii * EARTH_RADIUS_KM
}

/** How many times Jupiter's radius is Earth's: 11.21 (calculated; NASA gives the diameters' ratio as 11.21). */
export function jupiterOverEarthRadius(): number {
  return JUPITER_RADIUS_KM / EARTH_RADIUS_KM
}

/** The dip of a planet of `earthRadii` Earth radii in front of a star of `sunRadii` Sun radii: the page's trial case for Part 2. */
export function trialDepth(earthRadii: number, sunRadii: number): number {
  return transitDepth(earthRadiiToKm(earthRadii), sunRadii * SUN_RADIUS_KM)
}

// ---- Dips in a sector ----

/** How many dips fall inside one sector for a planet whose orbit takes `periodDays`, if its first dip of the sector comes `firstDipDay` days after the sector begins (0 up to the period). A dip exactly at the end of the sector is not counted. */
export function dipsInSector(periodDays: number, firstDipDay: number, sectorDays: number = SECTOR_DAYS): number {
  if (firstDipDay >= sectorDays) return 0
  return Math.ceil((sectorDays - firstDipDay) / periodDays)
}

/** The fewest and the most dips that one sector can hold for a planet of this orbit time, depending on when its first dip falls: floor and ceiling of the sector over the period. */
export function dipRange(periodDays: number, sectorDays: number = SECTOR_DAYS): { fewest: number; most: number } {
  const ratio = sectorDays / periodDays
  return { fewest: Math.floor(ratio), most: Math.ceil(ratio) }
}

// ---- The two guesses ----

export type DepthChoiceId = 'd0_0001' | 'd0_001' | 'd0_01' | 'd0_1' | 'd1' | 'd10'

/** Both predictions use the same six choices: the dip as a percent of the star's light. `factor` is the value itself; the shared nearest-choice rule works on it. */
export const DEPTH_CHOICES: readonly { id: DepthChoiceId; factor: number; label: string }[] = [
  { id: 'd0_0001', factor: 0.0001, label: 'About 0.0001 percent' },
  { id: 'd0_001', factor: 0.001, label: 'About 0.001 percent' },
  { id: 'd0_01', factor: 0.01, label: 'About 0.01 percent' },
  { id: 'd0_1', factor: 0.1, label: 'About 0.1 percent' },
  { id: 'd1', factor: 1, label: 'About 1 percent' },
  { id: 'd10', factor: 10, label: 'About 10 percent' },
]

/** Where a depth guess is drawn on a picture's axis: the percent itself. A guess has no size of its own, so this is only a marker. */
export function depthGuessPercent(id: DepthChoiceId): number {
  return DEPTH_CHOICES.find((c) => c.id === id)!.factor
}

// ---- The real numbers, for Picture 1, Picture 2 and (later) the check-up ----

export interface TessNumbers {
  jupiterDepth: number
  jupiterPercent: number
  jupiterPpm: number
  earthDepth: number
  earthPercent: number
  earthPpm: number
  /** Jupiter's dip over Earth's: about 125.7. */
  jupiterOverEarth: number
  jupiterChoice: DepthChoiceId
  earthChoice: DepthChoiceId
}

export function tessNumbers(): TessNumbers {
  const j = transitDepth(JUPITER_RADIUS_KM, SUN_RADIUS_KM)
  const e = transitDepth(EARTH_RADIUS_KM, SUN_RADIUS_KM)
  return {
    jupiterDepth: j,
    jupiterPercent: depthPercent(j),
    jupiterPpm: depthPpm(j),
    earthDepth: e,
    earthPercent: depthPercent(e),
    earthPpm: depthPpm(e),
    jupiterOverEarth: j / e,
    jupiterChoice: nearestChoiceId(DEPTH_CHOICES, depthPercent(j)),
    earthChoice: nearestChoiceId(DEPTH_CHOICES, depthPercent(e)),
  }
}

export interface GuessMark<T extends string> {
  guess: T | null
  answer: T
  /** True when the guess is the choice nearest the real value. Used only by the tutor's explanation, never before it (CLAUDE.md §12). */
  matched: boolean
}

/** Each guess marked against the choice nearest to the real numbers. */
export function markGuesses(jupiterGuess: DepthChoiceId | null, earthGuess: DepthChoiceId | null): { jupiter: GuessMark<DepthChoiceId>; earth: GuessMark<DepthChoiceId> } {
  const n = tessNumbers()
  return {
    jupiter: { guess: jupiterGuess, answer: n.jupiterChoice, matched: jupiterGuess === n.jupiterChoice },
    earth: { guess: earthGuess, answer: n.earthChoice, matched: earthGuess === n.earthChoice },
  }
}

// ---- TESS's technical facts, for the introduction's "TESS at a glance" table and "How TESS works" (build step 2) ----
// From HEASARC's "What is TESS?" and "telescope_information" pages (© 2026), MIT's "TESS spacecraft", "mission-overview" and "science" pages (undated), NASA's reference page (7 Mar 2023), NASA Goddard's overview
// (asd.gsfc.nasa.gov, undated, written before launch) and NASA's mission page (15 Dec 2026), read 2026-12-22 through summarising tools (chapter-05-source-check.md). The pages differ in places; the page says so.
export const TESS_TECH = {
  launchDate: '18 April 2018',
  launchDateMit: '20 April 2018',
  rocket: 'SpaceX Falcon 9',
  launchSite: 'Cape Canaveral Air Force Station',
  perigeeEarthRadii: 17,
  apogeeEarthRadii: 59,
  cameras: 4,
  pupilCm: 10.5,
  focalRatio: 1.4,
  lenses: 7,
  barrels: 2,
  fieldPerCameraDegrees: 24,
  fieldTotalDegrees: { long: 96, short: 24 },
  fieldTotalMitDegrees: { long: 90, short: 24 },
  ccdsPerCamera: 4,
  ccdPixels: 2048,
  ccdTemperatureC: -75,
  bandNm: { from: 600, to: 1000 },
  sectors: 26,
  sectorsPerHemisphere: 13,
  skyPercent: 85,
  skyPercent2020: 75,
  postageStampMinutes: 2,
  fullFrameSeconds: 200,
  fastSeconds: 20,
  primaryMissionEnd: 'July 2020',
  firstExtensionEnd: 'September 2022',
  secondExtensionYears: 3,
  currentSector: { number: 109, nextNumber: 110, nextStart: '31 October 2026' },
  dataCentre: 'the Science Processing Operations Center (SPOC) at NASA Ames Research Center',
  archive: 'MAST',
} as const

/** The four cameras' fields side by side: 4 times 24 degrees, 96 degrees (MIT's page rounds the strip to 90). */
export function totalFieldLongDegrees(): number {
  return TESS_TECH.cameras * TESS_TECH.fieldPerCameraDegrees
}

/** The CCDs in all four cameras: 4 per camera times 4 cameras (arithmetic; no page read states the total). */
export function totalCcds(): number {
  return TESS_TECH.cameras * TESS_TECH.ccdsPerCamera
}

// ---- Picture 2's light curves, drawn to one scale ----

/** How much of a drawing's vertical scale a dip of the given percent fills, from 0 to 1: a dip taller than the scale fills it all (and is drawn running off the bottom, with a note). */
export function dipFractionOfScale(dipPercent: number, scalePercent: number): number {
  return Math.min(dipPercent / scalePercent, 1)
}

/** True when a dip is taller than the drawing's scale, so that it can only be drawn running off the bottom. */
export function dipExceedsScale(dipPercent: number, scalePercent: number): boolean {
  return dipPercent > scalePercent
}

// ---- Part 2: the learner's trial values (the settings change the two drawings and nothing else) ----

/** The planet-size slider's range in Earth radii, on a log scale. Every value is the learner's own trial value, imagined for the question. */
export const PLANET_SLIDER_EARTH_RADII = { min: 0.5, max: 20 } as const
/** The star-size slider's range in Sun radii, on a log scale. */
export const STAR_SLIDER_SUN_RADII = { min: 0.2, max: 3 } as const
/** The orbit-time slider's range in days, on a log scale. */
export const PERIOD_SLIDER_DAYS = { min: 1, max: 400 } as const
/** The starting values of Part 2: the Jupiter-size planet of Picture 1 in front of a Sun-size star, with an orbit time of 10 days (TOI-700 b's). */
export const PART_TWO_DEFAULTS = { planetEarthRadii: JUPITER_RADIUS_KM / EARTH_RADIUS_KM, starSunRadii: 1, periodDays: 10 } as const

/** The jump buttons for the planet's size, in Earth radii: Earth, Jupiter (NASA's radii) and TOI-700's three planets as NASA states them (b "almost exactly Earth-size", c "2.6 times larger than Earth", d "20% larger than Earth"). */
export const PLANET_JUMPS: readonly { id: string; label: string; earthRadii: number }[] = [
  { id: 'earth', label: 'Earth', earthRadii: 1 },
  { id: 'jupiter', label: 'Jupiter', earthRadii: JUPITER_RADIUS_KM / EARTH_RADIUS_KM },
  { id: 'toi700b', label: 'TOI-700 b', earthRadii: TOI700_PLANETS[0].earthRadii },
  { id: 'toi700d', label: 'TOI-700 d', earthRadii: TOI700_PLANETS[2].earthRadii },
  { id: 'toi700c', label: 'TOI-700 c', earthRadii: TOI700_PLANETS[1].earthRadii },
]
/** The only star with a real jump button: the Sun (no page read gives another star's radius). */
export const STAR_JUMPS: readonly { id: string; label: string; sunRadii: number }[] = [{ id: 'sun', label: 'The Sun', sunRadii: 1 }]
/** The jump buttons for the orbit time: TOI-700's three planets (NASA). Earth's year is not a button until a page is read. */
export const PERIOD_JUMPS: readonly { id: string; label: string; days: number }[] = TOI700_PLANETS.map((p) => ({ id: `toi700${p.id}`, label: `TOI-700 ${p.id}`, days: p.periodDays }))

export interface DipReadout {
  depth: number
  percent: number
  ppm: number
}

/** What a trial planet and star give: the depth of the dip as a fraction, in percent and in parts per million. */
export function dipReadout(planetEarthRadii: number, starSunRadii: number): DipReadout {
  const depth = trialDepth(planetEarthRadii, starSunRadii)
  return { depth, percent: depthPercent(depth), ppm: depthPpm(depth) }
}

export interface PeriodReadout {
  fewest: number
  most: number
  /** True when the orbit takes longer than a sector, so that a sector cannot hold two dips. */
  longerThanSector: boolean
}

/** What a trial orbit time gives: the fewest and the most dips that one sector can hold, and whether the orbit is longer than the sector. */
export function periodReadout(periodDays: number): PeriodReadout {
  const r = dipRange(periodDays)
  return { fewest: r.fewest, most: r.most, longerThanSector: periodDays > SECTOR_DAYS }
}

/** The days at which a planet's dips fall inside one sector, when its first dip of the sector is `firstDipDay` days in (a day exactly at the end is not counted). */
export function dipDays(periodDays: number, firstDipDay: number, sectorDays: number = SECTOR_DAYS): number[] {
  const days: number[] = []
  for (let t = firstDipDay; t < sectorDays; t += periodDays) days.push(t)
  return days
}

/** The first-dip day that gives the fewest dips (just before the end of the first orbit) and the one that gives the most (the very start of the sector): the two phases Drawing B shows. */
export function extremePhases(periodDays: number): { most: number; fewest: number } {
  return { most: 0, fewest: periodDays * 0.999 }
}

/** The vertical scale, in percent of the star's light, that a drawing of one dip uses: the next 1, 2 or 5 times a power of ten above the dip and a quarter more, so that the dip fills most of the picture (never more than 100, the whole of the star's light). */
export function niceScalePercent(dipPercent: number): number {
  const target = dipPercent * 1.25
  const exp = Math.floor(Math.log10(target))
  const base = Math.pow(10, exp)
  for (const m of [1, 2, 5, 10]) if (m * base >= target) return Math.min(m * base, 100)
  return Math.min(10 * base, 100)
}

// ---- Part 3: the check-up, the dips of real and chosen planets, and the table that follows the settings ----

export interface CheckUpRow {
  id: 'areasVsRadii' | 'diameterRatio' | 'dipRatio' | 'sectorVsNasa' | 'confirmedCounts' | 'jupiterMean' | 'earthMean'
  /** The number worked out here. */
  value: number
  /** The number it is set beside. */
  reference: number
  /** The first against the second, in words: "the same", "more" or "less" (no cut-off). */
  comparison: Comparison
  /** value / reference. */
  ratio: number
}

/** Table 1's rows: each number worked out here beside a number that a page states, or beside the same number worked a second way. Every number is this module's. */
export function checkUp(): CheckUpRow[] {
  const row = (id: CheckUpRow['id'], value: number, reference: number): CheckUpRow => ({ id, value, reference, comparison: compareValues(value, reference), ratio: value / reference })
  const n = tessNumbers()
  return [
    row('areasVsRadii', transitDepthFromAreas(JUPITER_RADIUS_KM, SUN_RADIUS_KM), n.jupiterDepth),
    row('diameterRatio', jupiterOverEarthRadius(), NASA_JUPITER_OVER_EARTH_DIAMETER),
    row('dipRatio', n.jupiterOverEarth, NASA_JUPITER_OVER_EARTH_DIAMETER ** 2),
    row('sectorVsNasa', SECTOR_DAYS, NASA_SECTOR_AT_LEAST_DAYS),
    row('confirmedCounts', COUNTS.archive2026.confirmed, COUNTS.nasa2025.confirmed),
    row('jupiterMean', transitDepth(JUPITER_VOLUMETRIC_RADIUS_KM, SUN_RADIUS_KM), n.jupiterDepth),
    row('earthMean', transitDepth(EARTH_VOLUMETRIC_RADIUS_KM, SUN_RADIUS_KM), n.earthDepth),
  ]
}

export interface PlanetRow {
  id: 'earth' | 'toi700b' | 'toi700d' | 'toi700c' | 'jupiter'
  earthRadii: number
  percent: number
  ppm: number
  /** This planet's dip divided by Earth's, in front of the same Sun-size star. */
  timesEarth: number
  /** The orbit time NASA gives, for TOI-700's three planets; null for the others (no page read is the source of an orbit time for them). */
  periodDays: number | null
}

/** Table 2's rows: the dip of Earth, TOI-700's three planets and Jupiter in front of a Sun-size star, all calculated here. */
export function planetRows(): PlanetRow[] {
  const earthDepth = tessNumbers().earthDepth
  const make = (id: PlanetRow['id'], earthRadii: number, periodDays: number | null): PlanetRow => {
    const depth = trialDepth(earthRadii, 1)
    return { id, earthRadii, percent: depthPercent(depth), ppm: depthPpm(depth), timesEarth: depth / earthDepth, periodDays }
  }
  const toi = (id: 'b' | 'c' | 'd') => TOI700_PLANETS.find((p) => p.id === id)!
  return [
    make('earth', 1, null),
    make('toi700b', toi('b').earthRadii, toi('b').periodDays),
    make('toi700d', toi('d').earthRadii, toi('d').periodDays),
    make('toi700c', toi('c').earthRadii, toi('c').periodDays),
    make('jupiter', jupiterOverEarthRadius(), null),
  ]
}

export interface TrialValue {
  value: number
  start: number
  comparison: Comparison
  ratio: number
}

export interface TrialComparison {
  planetEarthRadii: TrialValue
  starSunRadii: TrialValue
  dipPercent: TrialValue
  periodDays: TrialValue
  mostDips: TrialValue
  /** True when all three settings are on their starting values, so that every row reads "the same". */
  allStart: boolean
}

/** Table 3 (it follows the learner's trial values): each trial number beside its starting value, with "more", "less" or "the same". At the starting values every row reads "the same". */
export function trialComparison(planetEarthRadii: number, starSunRadii: number, periodDays: number): TrialComparison {
  const d = dipReadout(planetEarthRadii, starSunRadii)
  const d0 = dipReadout(PART_TWO_DEFAULTS.planetEarthRadii, PART_TWO_DEFAULTS.starSunRadii)
  const p = periodReadout(periodDays)
  const p0 = periodReadout(PART_TWO_DEFAULTS.periodDays)
  const v = (value: number, start: number): TrialValue => ({ value, start, comparison: compareValues(value, start), ratio: value / start })
  const planet = v(planetEarthRadii, PART_TWO_DEFAULTS.planetEarthRadii)
  const star = v(starSunRadii, PART_TWO_DEFAULTS.starSunRadii)
  const period = v(periodDays, PART_TWO_DEFAULTS.periodDays)
  return {
    planetEarthRadii: planet,
    starSunRadii: star,
    dipPercent: v(d.percent, d0.percent),
    periodDays: period,
    mostDips: v(p.most, p0.most),
    allStart: planet.comparison === 'the same' && star.comparison === 'the same' && period.comparison === 'the same',
  }
}

// ---- The field guide's facts (build step 7), shown after the tutor's explanation ----
// From NASA's TOI-700 release (7 Jan 2020), HEASARC's anniversary page (16 Apr 2020), NASA's "TESS Reveals Dazzling Night Sky" (13 May 2026), NASA's habitable-zone page (3 Sep 2025), HEASARC's "TESS reaches 1000 confirmed
// exoplanets" (8 Oct 2026), the NASA mission page (15 Dec 2026) and the live sector page, read 2026-12-22 (chapter-05-source-check.md). Nothing here is used before the tutor's explanation.
export const TESS_RESULTS = {
  toi700: { lightYears: 100, constellation: 'Dorado', starType: 'an M dwarf', dEnergyPercent: 86, dLargerThanEarthPercent: 20, announced: '7 January 2020' },
  toi1338b: { year: 2019, kind: 'its first circumbinary planetary system' },
  allSky: { sectors: 96, endOfData: 'September 2025', published: '13 May 2026', confirmedBlue: 679, candidatesOrange: 5165, credit: 'NASA/MIT/TESS and Veselin Kostov (University of Maryland College Park)' },
  habitableZone: 'The distance from a star at which liquid water could exist on orbiting planets’ surfaces.',
} as const

/** How many times more candidates than confirmed planets there were as of 9 September 2025 (this page's own sum): about 7.6. */
export function candidatesPerConfirmed(): number {
  return COUNTS.nasa2025.candidates / COUNTS.nasa2025.confirmed
}

/** The share of the energy that Earth gets from the Sun that TOI-700 d gets from its star, as a fraction: 0.86 (NASA: "86% of the energy that the Sun provides to Earth"). */
export function toi700dEnergyFraction(): number {
  return TESS_RESULTS.toi700.dEnergyPercent / 100
}
