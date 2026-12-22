// Our Eyes in Space, Chapter 4 (Gaia): the physics model (docs/experiments/our-eyes-in-space/chapter-04-gaia.md). No React, no browser (CLAUDE.md §9).
// Two ideas: a star seen from two places six months apart on Earth's orbit shifts against the far background, by a smaller angle the farther the star is (parallax); and a telescope can measure a distance only
// if its precision is small compared with that shift. The formula p = 1 / d is NOT stated on any ESA page read: it follows from ESA's definition of the parsec ("the distance at which the parallax angle is
// one arcsecond"), so it is this page's own and is labelled so. The precision comparison is an illustration, NOT Gaia's error model.
// Sources, read 2026-12-22 (chapter-04-source-check.md): ESA's "Parallax", "Cosmic distances" and "How does Gaia study the Milky Way", the Gaia fact sheet, the DR4 pages (2 December 2026), ESA's science-performance
// table (predictions, last updated 2022); NASA's "Cosmic Distances".

import { compareValues, nearestChoiceId, type Comparison } from './hubbleChapter'
import { SPEED_OF_LIGHT_M_S } from './whyGoToSpace'

export { compareValues, nearestChoiceId }
export type { Comparison }

// ---- Constants (each with its source) ----

/** ESA, "Cosmic distances" (15 Aug 2025) and NASA, "Cosmic Distances" (6 Nov 2024): "One parsec is 3.26 light years" (a rounded figure). */
export const LIGHT_YEARS_PER_PARSEC = 3.26
/** ESA, "Cosmic distances": a parsec is "nearly 31 trillion kilometres". */
export const ESA_PARSEC_KM = 31e12
/** ESA, "Cosmic distances": "One light year ... about 9.5 million million kilometres". */
export const ESA_LIGHT_YEAR_KM = 9.5e12
/** The astronomical unit, the Earth-Sun distance: sci.esa.int, "Measuring stellar distances by parallax": "149 597 870 700 m". */
export const AU_METRES = 149_597_870_700
/** An arcsecond is 1/3,600 of a degree. No official page read defines it: this page's own plain definition. */
export const ARCSEC_PER_DEGREE = 3600
export const MILLI_ARCSEC_PER_ARCSEC = 1000
export const MICRO_ARCSEC_PER_ARCSEC = 1_000_000
/** Proxima Centauri's distance in light-years, ESA's Gaia DR4 page (2 Dec 2026): "4.24 light-years". No official page read gives its parallax: it is calculated here. */
export const PROXIMA_LIGHT_YEARS = 4.24
/** ESA's Gaia factsheet: "24 microarcseconds for objects 4000x fainter than the naked eye limit" (the planned figure for faint stars). */
export const FACTSHEET_PRECISION_MICRO_ARCSEC = 24
/** ESA's Gaia factsheet and "Cosmic distances": "comparable to measuring the diameter of a human hair at a distance of 1000 km". */
export const ESA_HAIR_DISTANCE_KM = 1000
/** ESA, "How does Gaia study the Milky Way": the eyes' 6 cm "expanded to some 300 million kilometres". */
export const ESA_BASELINE_KM = 300e6
/** ESA, "Parallax": the finger trick uses two eyes, about 6 cm apart (the 6 cm text is from a search snippet of the page; shown only with that note). */
export const EYE_GAP_CM = 6

/** ESA's science-performance table (cosmos.esa.int/web/gaia/science-performance, "last updated 2022"): PREDICTED parallax errors in micro-arcseconds by brightness (G magnitude) for DR4 and DR5. Predictions made before
 * the releases, not measured values. */
export const PREDICTED_PARALLAX_ERRORS_MICRO_ARCSEC: readonly { g: number; dr4: number; dr5: number }[] = [
  { g: 13, dr4: 10, dr5: 7 },
  { g: 14, dr4: 14, dr5: 10 },
  { g: 15, dr4: 22, dr5: 16 },
  { g: 16, dr4: 35, dr5: 25 },
  { g: 17, dr4: 59, dr5: 42 },
  { g: 18, dr4: 107, dr5: 75 },
  { g: 19, dr4: 211, dr5: 149 },
  { g: 20, dr4: 462, dr5: 325 },
  { g: 20.7, dr4: 835, dr5: 588 },
]

/** Gaia's facts that the tests and later steps use (chapter-04-source-check.md; where pages disagree, the factsheet is preferred and both figures are kept in the table). */
export const GAIA_FACTS = {
  /** cosmos.esa.int/web/gaia/payload-module */
  basicAngleDegrees: 106.5,
  /** The factsheet: "10 m across, with solar array deployed". */
  spanMetres: 10,
  /** sci.esa.int, "Gaia: scanning the sky": spin period 6 hours; the spin axis precesses about every 63 DAYS (not degrees). */
  spinPeriodHours: 6,
  precessionDays: 63,
  /** cosmos.esa.int FAQ and payload-module page: "around 70" looks per object over the nominal five years. */
  looksPerStar: 70,
  /** cosmos.esa.int/web/gaia/focal-plane: 106 CCDs in five groups. */
  ccds: { wavefront: 4, skyMapper: 14, astrometric: 62, photometer: 14, radialVelocity: 12 },
  /** The factsheet: launch 19 Dec 2013; observing to 15 Jan 2025; retirement 27 Mar 2025. */
  launch: '19 December 2013',
  observingEnded: '15 January 2025',
  retired: '27 March 2025',
  /** DR3, 13 Jun 2022: cosmos.esa.int/web/gaia/dr3. */
  dr3: { sources: 1_811_709_771, fullAstrometry: 1_467_744_818, radialVelocities: 33_812_183 },
  /** DR4, 2 Dec 2026: the pages use three counts, so each is kept with its wording. */
  dr4Date: '2 December 2026',
} as const

/** The total of Gaia's CCDs by group: the page says 106. */
export function totalCcds(): number {
  const c = GAIA_FACTS.ccds
  return c.wavefront + c.skyMapper + c.astrometric + c.photometer + c.radialVelocity
}

// ---- Shift and distance ----

/** The yearly shift (the parallax) of a star at the given distance in parsecs, in arcseconds: p = 1 / d. This page's own formula, from ESA's definition of the parsec. */
export function parallaxArcsec(distanceParsec: number): number {
  return 1 / distanceParsec
}

/** The distance in parsecs of a star whose shift is the given arcseconds (the inverse). */
export function distanceParsecFromArcsec(arcsec: number): number {
  return 1 / arcsec
}

export function parsecToLightYears(parsec: number): number {
  return parsec * LIGHT_YEARS_PER_PARSEC
}

export function lightYearsToParsec(lightYears: number): number {
  return lightYears / LIGHT_YEARS_PER_PARSEC
}

export function arcsecToMilli(arcsec: number): number {
  return arcsec * MILLI_ARCSEC_PER_ARCSEC
}

export function arcsecToMicro(arcsec: number): number {
  return arcsec * MICRO_ARCSEC_PER_ARCSEC
}

export function microToArcsec(micro: number): number {
  return micro / MICRO_ARCSEC_PER_ARCSEC
}

export function degreesToArcsec(degrees: number): number {
  return degrees * ARCSEC_PER_DEGREE
}

// ---- The geometry, worked a second way ----

/** One arcsecond as an angle in radians. */
export function arcsecToRadians(arcsec: number): number {
  return (arcsec / ARCSEC_PER_DEGREE) * (Math.PI / 180)
}

/** The parsec worked out from its definition: the distance at which one astronomical unit (the Earth-Sun distance) spans one arcsecond, AU / tan(1 arcsecond), in astronomical units. */
export function auPerParsec(): number {
  return 1 / Math.tan(arcsecToRadians(1))
}

/** The shift in arcseconds worked from the geometry: a star at the given distance in astronomical units, seen from a point one astronomical unit to the side of the Sun-star line (Earth at one end of the
 * baseline; the other view is on the other side, six months later). */
export function parallaxArcsecFromGeometry(distanceAu: number): number {
  return Math.atan(1 / distanceAu) * (ARCSEC_PER_DEGREE * 180 / Math.PI)
}

/** The same shift for a distance given in parsecs, through the geometry (a consistency check against `parallaxArcsec`). */
export function parallaxArcsecGeometryParsec(distanceParsec: number): number {
  return parallaxArcsecFromGeometry(distanceParsec * auPerParsec())
}

// ---- Proxima Centauri ----

/** Proxima Centauri's distance in parsecs: 4.24 ly / 3.26 = 1.30 pc (calculated here). */
export function proximaParsec(): number {
  return lightYearsToParsec(PROXIMA_LIGHT_YEARS)
}

/** Proxima's shift in arcseconds: about 0.77 (calculated here; no official page read gives it). */
export function proximaParallaxArcsec(): number {
  return parallaxArcsec(proximaParsec())
}

// ---- Precision and reach ----

/** The distance in parsecs at which a star's shift equals the given error in micro-arcseconds: 1,000,000 / error. At this distance the error is as big as the shift, so no useful distance results (a maths edge). */
export function reachParsec(errorMicroArcsec: number): number {
  return MICRO_ARCSEC_PER_ARCSEC / errorMicroArcsec
}

export function reachLightYears(errorMicroArcsec: number): number {
  return parsecToLightYears(reachParsec(errorMicroArcsec))
}

/** The error as a fraction of the shift for a star at the given distance: error / shift. Small is good; 1 means the error is as big as the shift. Not a cut-off: this page names none. */
export function errorFraction(errorMicroArcsec: number, distanceParsec: number): number {
  return errorMicroArcsec / arcsecToMicro(parallaxArcsec(distanceParsec))
}

/** The distance in parsecs at which the error is the given fraction of the shift. At fraction 1 it is the reach. */
export function distanceForFraction(errorMicroArcsec: number, fraction: number): number {
  return reachParsec(errorMicroArcsec) * fraction
}

/** ESA's predicted DR4 error for a brightness, by table row; null when the brightness is not a row of the table. A prediction, not a measured value. */
export function predictedDr4Error(g: number): number | null {
  return PREDICTED_PARALLAX_ERRORS_MICRO_ARCSEC.find((r) => r.g === g)?.dr4 ?? null
}

/** The size of something of the given width seen from the given distance, in arcseconds (small angle): the hair comparison, ESA's "diameter of a human hair at a distance of 1000 km". A hair 0.07 mm wide would be an
 * assumption; the function takes the width, so nothing is invented here. */
export function angleArcsec(widthKm: number, distanceKm: number): number {
  return (widthKm / distanceKm) * (180 / Math.PI) * ARCSEC_PER_DEGREE
}

/** The width in kilometres that spans the given arcseconds at the given distance in kilometres. */
export function widthForAngleKm(arcsec: number, distanceKm: number): number {
  return arcsec * arcsecToRadians(1) * distanceKm
}

/** The yearly shift in micro-arcseconds of a star at the given distance in light-years (this page's own sum: light-years to parsecs, then 1 / d). Used to draw the learner's Prediction 2 guess on Picture 2's ruler of shifts. */
export function shiftMicroArcsecAtLightYears(lightYears: number): number {
  return arcsecToMicro(parallaxArcsec(lightYearsToParsec(lightYears)))
}

// ---- The two guesses ----

export type ShiftChoiceId = 'p0_0001' | 'p0_001' | 'p0_01' | 'p0_1' | 'p1' | 'p10'
export type ReachChoiceId = 'r100' | 'r1k' | 'r10k' | 'r100k' | 'r1m' | 'r10m'

/** Prediction 1: the yearly shift, in arcseconds, of a star 10 parsecs away. `factor` is the value itself; the shared nearest-choice rule works on it. */
export const SHIFT_CHOICES: readonly { id: ShiftChoiceId; factor: number; label: string }[] = [
  { id: 'p0_0001', factor: 0.0001, label: 'About 0.0001 arcseconds' },
  { id: 'p0_001', factor: 0.001, label: 'About 0.001 arcseconds' },
  { id: 'p0_01', factor: 0.01, label: 'About 0.01 arcseconds' },
  { id: 'p0_1', factor: 0.1, label: 'About 0.1 arcseconds' },
  { id: 'p1', factor: 1, label: 'About 1 arcsecond' },
  { id: 'p10', factor: 10, label: 'About 10 arcseconds' },
]

/** Prediction 2: the distance, in light-years, of a star whose shift is 24 micro-arcseconds. */
export const REACH_CHOICES: readonly { id: ReachChoiceId; factor: number; label: string }[] = [
  { id: 'r100', factor: 100, label: 'About 100 light-years' },
  { id: 'r1k', factor: 1_000, label: 'About 1,000 light-years' },
  { id: 'r10k', factor: 10_000, label: 'About 10,000 light-years' },
  { id: 'r100k', factor: 100_000, label: 'About 100,000 light-years' },
  { id: 'r1m', factor: 1_000_000, label: 'About 1 million light-years' },
  { id: 'r10m', factor: 10_000_000, label: 'About 10 million light-years' },
]

/** The distance asked about in Prediction 1, in parsecs (about 33 light-years). */
export const GUESS_STAR_PARSEC = 10

/** Where a shift guess is drawn on Picture 1's axis: the shift itself, in arcseconds. A guess has no size of its own, so this is only a marker. */
export function shiftGuessArcsec(id: ShiftChoiceId): number {
  return SHIFT_CHOICES.find((c) => c.id === id)!.factor
}

/** Where a reach guess is drawn on Picture 2's axis: the distance itself, in light-years (only a marker). */
export function reachGuessLightYears(id: ReachChoiceId): number {
  return REACH_CHOICES.find((c) => c.id === id)!.factor
}

// ---- The real numbers, for Picture 1, Picture 2 and (later) the check-up ----

export interface GaiaNumbers {
  guessStarParsec: number
  guessStarLightYears: number
  shiftArcsec: number
  shiftMilliArcsec: number
  shiftMicroArcsec: number
  proximaParsec: number
  proximaShiftArcsec: number
  factsheetErrorMicroArcsec: number
  reachParsec: number
  reachLightYears: number
  shiftChoice: ShiftChoiceId
  reachChoice: ReachChoiceId
}

export function gaiaNumbers(): GaiaNumbers {
  const shift = parallaxArcsec(GUESS_STAR_PARSEC)
  const reachLy = reachLightYears(FACTSHEET_PRECISION_MICRO_ARCSEC)
  return {
    guessStarParsec: GUESS_STAR_PARSEC,
    guessStarLightYears: parsecToLightYears(GUESS_STAR_PARSEC),
    shiftArcsec: shift,
    shiftMilliArcsec: arcsecToMilli(shift),
    shiftMicroArcsec: arcsecToMicro(shift),
    proximaParsec: proximaParsec(),
    proximaShiftArcsec: proximaParallaxArcsec(),
    factsheetErrorMicroArcsec: FACTSHEET_PRECISION_MICRO_ARCSEC,
    reachParsec: reachParsec(FACTSHEET_PRECISION_MICRO_ARCSEC),
    reachLightYears: reachLy,
    shiftChoice: nearestChoiceId(SHIFT_CHOICES, shift),
    reachChoice: nearestChoiceId(REACH_CHOICES, reachLy),
  }
}

export interface GuessMark<T extends string> {
  guess: T | null
  answer: T
  /** True when the guess is the choice nearest the real value. Used only by the tutor's explanation, never before it (CLAUDE.md §12). */
  matched: boolean
}

/** Each guess marked against the choice nearest to the real numbers. */
export function markGuesses(shiftGuess: ShiftChoiceId | null, reachGuess: ReachChoiceId | null): { shift: GuessMark<ShiftChoiceId>; reach: GuessMark<ReachChoiceId> } {
  const n = gaiaNumbers()
  return {
    shift: { guess: shiftGuess, answer: n.shiftChoice, matched: shiftGuess === n.shiftChoice },
    reach: { guess: reachGuess, answer: n.reachChoice, matched: reachGuess === n.reachChoice },
  }
}

// ---- Gaia's technical facts, for the introduction's "Gaia at a glance" table and "How Gaia works" (build step 2) ----
// From ESA's Gaia factsheet (esa.int, 15 Aug 2025), cosmos.esa.int ("Payload module", "Focal plane", "Astrometric instrument", "DR3", the DR4 pages), sci.esa.int ("Gaia: scanning the sky", the optical-bench and
// exploded-diagram pages, updated 1 Sep 2019) and ESA's "Farewell Gaia" page, read 2026-12-22 through summarising tools (chapter-04-source-check.md). Where pages differ, both figures are kept and the page says so.
export const GAIA_TECH = {
  launchDate: '19 December 2013',
  rocket: 'Soyuz-Fregat',
  launchedFrom: null, // no page read gives the launch site: a gap, so the page says nothing
  spanM: 10, // factsheet: "10 m across, with solar array deployed"
  sunshieldM: 10.2, // the exploded-diagram caption
  launchMassKg: 2030, // factsheet: 710 payload + 920 service module + 400 propellant
  payloadMassKg: 710,
  serviceMassKg: 920,
  propellantKg: 400,
  massKgSciEsa: 2029, // sci.esa.int's spacecraft page (which also prints 1934 kg and says it is "under review")
  telescopes: 2,
  basicAngleDegrees: 106.5,
  focalLengthM: 35,
  mirrorM: { long: 1.45, short: 0.5 },
  benchM: 3,
  ccds: 106,
  ccdGroups: { wavefront: 4, skyMapper: 14, astrometric: 62, photometer: 14, radialVelocity: 12 },
  pixelsApprox: 'nearly one billion',
  focalPlaneCooledK: 170, // sci.esa.int 39993: "passively cooled to 170 K" (cosmos focal-plane page differs on size only)
  spinHours: 6,
  precessionDays: 63,
  looksPerStar: 70,
  observingStart: '25 or 27 July 2014 (the pages differ)',
  observingEnd: '15 January 2025',
  retired: '27 March 2025',
  observations: 'more than three trillion',
  starsObserved: 'about two billion',
  retirementMinKm: 10_000_000,
  dr3: { date: '13 June 2022', sources: 1_811_709_771, fullAstrometry: 1_467_744_818, radialVelocities: 33_812_183 },
  dr4: { date: '2 December 2026', months: 66, parallaxStars: 'more than 2 billion', objects: '2.8 billion' },
  dr5: 'not before the end of 2030',
  bp: { fromNm: 330, toNm: 680 },
  rp: { fromNm: 640, toNm: 1050 },
} as const

// ---- Part 2: the learner's trial values (the settings change the two drawings and nothing else) ----

/** The distance slider's range in parsecs, on a log scale: from closer than the nearest star to far across the Milky Way. Every value is the learner's own trial value, imagined for the question. */
export const DISTANCE_SLIDER_PC = { min: 0.5, max: 100_000 } as const
/** The precision slider's range in micro-arcseconds, on a log scale. */
export const ERROR_SLIDER_MICRO_ARCSEC = { min: 1, max: 1000 } as const
/** The starting values of Part 2: the same star as Picture 1 and the same precision as Picture 2. */
export const PART_TWO_DEFAULTS = { distanceParsec: GUESS_STAR_PARSEC, errorMicroArcsec: FACTSHEET_PRECISION_MICRO_ARCSEC } as const

/** The jump buttons for the distance: Proxima Centauri (4.24 light-years, ESA's DR4 page, converted here) and three round distances. */
export const DISTANCE_JUMPS: readonly { id: string; label: string; parsec: number }[] = [
  { id: 'proxima', label: 'Proxima Centauri, the nearest star', parsec: lightYearsToParsec(PROXIMA_LIGHT_YEARS) },
  { id: 'pc10', label: 'The star of Picture 1', parsec: GUESS_STAR_PARSEC },
  { id: 'pc100', label: 'A star 100 parsecs away', parsec: 100 },
  { id: 'pc1000', label: 'A star 1,000 parsecs away', parsec: 1000 },
]

/** The jump buttons for the precision: the factsheet's 24 µas, and ESA's PREDICTED Release 4 errors for four brightnesses (predictions, not measured values). */
export const ERROR_JUMPS: readonly { id: string; label: string; micro: number; prediction: boolean }[] = [
  { id: 'factsheet', label: 'Gaia’s smallest (ESA factsheet)', micro: FACTSHEET_PRECISION_MICRO_ARCSEC, prediction: false },
  { id: 'g13', label: 'ESA’s prediction, brightness 13', micro: predictedDr4Error(13)!, prediction: true },
  { id: 'g15', label: 'ESA’s prediction, brightness 15', micro: predictedDr4Error(15)!, prediction: true },
  { id: 'g17', label: 'ESA’s prediction, brightness 17', micro: predictedDr4Error(17)!, prediction: true },
  { id: 'g20', label: 'ESA’s prediction, brightness 20', micro: predictedDr4Error(20)!, prediction: true },
]

/** The swing in arcseconds between the star's two apparent positions, seen six months apart from opposite sides of Earth's orbit: twice the shift p, because the two views are one astronomical unit on either side of the Sun. */
export function sixMonthSwingArcsec(distanceParsec: number): number {
  return 2 * parallaxArcsec(distanceParsec)
}

export interface DistanceReadout {
  shiftArcsec: number
  shiftMilliArcsec: number
  shiftMicroArcsec: number
  swingArcsec: number
  lightYears: number
}

/** What a trial distance gives: the star's shift in three units, the swing between the two views, and the distance in light-years. */
export function distanceReadout(distanceParsec: number): DistanceReadout {
  const p = parallaxArcsec(distanceParsec)
  return { shiftArcsec: p, shiftMilliArcsec: arcsecToMilli(p), shiftMicroArcsec: arcsecToMicro(p), swingArcsec: sixMonthSwingArcsec(distanceParsec), lightYears: parsecToLightYears(distanceParsec) }
}

export interface PrecisionReadout {
  /** The trial error divided by the trial star's shift: 1 means the error is as big as the shift. */
  fraction: number
  /** The same as a percent. */
  percent: number
  /** The shift divided by the error: how many times the shift is the error. */
  shiftOverError: number
}

/** What a trial precision gives for a trial distance. No cut-off is named: the page says only how big the error is beside the shift. */
export function precisionReadout(errorMicroArcsec: number, distanceParsec: number): PrecisionReadout {
  const fraction = errorFraction(errorMicroArcsec, distanceParsec)
  return { fraction, percent: fraction * 100, shiftOverError: 1 / fraction }
}

// ---- Part 3: the check-up, the table of real shifts and the table that follows the settings ----

/** The light-year worked out from the speed of light and a Julian year of 365.25 days (the astronomers' convention): this page's own sum, 9.46 million million km. ESA says "about 9.5 million million kilometres". */
export const LIGHT_YEAR_KM = (SPEED_OF_LIGHT_M_S / 1000) * 365.25 * 86400
export const AU_KM = AU_METRES / 1000
/** The parsec in kilometres, worked out from its definition (the astronomical unit over the tangent of one arcsecond): 30.9 trillion km. ESA says "nearly 31 trillion kilometres". */
export function parsecKm(): number {
  return auPerParsec() * AU_KM
}
/** The width of Earth's orbit in kilometres, twice the astronomical unit: 299.2 million km. ESA says "some 300 million kilometres". */
export function orbitWidthKm(): number {
  return 2 * AU_KM
}
/** ESA, "Parallax": even for the nearest stars the shift is "less than one arcsecond". */
export const ESA_NEAREST_SHIFT_LESS_THAN_ARCSEC = 1

export interface CheckUpRow {
  id: 'formulaVsGeometry' | 'proximaVsOne' | 'baselineVsEsa' | 'parsecKmVsEsa' | 'lightYearKmVsEsa' | 'parsecLyVsEsa'
  /** The number worked out here. */
  value: number
  /** The number it is set beside. */
  reference: number
  /** The first against the second, in words: "the same", "more" or "less" (no cut-off). */
  comparison: Comparison
  /** value / reference. */
  ratio: number
}

/** Table 1's rows: each number worked out here beside a number that a page states, or that the same physics gives by a second route. Every number is this module's. */
export function checkUp(): CheckUpRow[] {
  const row = (id: CheckUpRow['id'], value: number, reference: number): CheckUpRow => ({ id, value, reference, comparison: compareValues(value, reference), ratio: value / reference })
  return [
    row('formulaVsGeometry', parallaxArcsec(GUESS_STAR_PARSEC), parallaxArcsecGeometryParsec(GUESS_STAR_PARSEC)),
    row('proximaVsOne', proximaParallaxArcsec(), ESA_NEAREST_SHIFT_LESS_THAN_ARCSEC),
    row('baselineVsEsa', orbitWidthKm(), ESA_BASELINE_KM),
    row('parsecKmVsEsa', parsecKm(), ESA_PARSEC_KM),
    row('lightYearKmVsEsa', LIGHT_YEAR_KM, ESA_LIGHT_YEAR_KM),
    row('parsecLyVsEsa', parsecKm() / LIGHT_YEAR_KM, LIGHT_YEARS_PER_PARSEC),
  ]
}

export interface RealStarRow {
  id: 'proxima' | 'pc10' | 'pc100' | 'pc1000' | 'reach'
  parsec: number
  lightYears: number
  shiftArcsec: number
  shiftMilliArcsec: number
  shiftMicroArcsec: number
  swingArcsec: number
}

/** Table 2's rows: the shift of Proxima Centauri, of stars at 10, 100 and 1,000 parsecs, and of a star at the reach of 24 microarcseconds, all calculated here (the reach row is where the shift equals the factsheet's error). */
export function realStarRows(): RealStarRow[] {
  const make = (id: RealStarRow['id'], parsec: number): RealStarRow => {
    const r = distanceReadout(parsec)
    return { id, parsec, lightYears: r.lightYears, shiftArcsec: r.shiftArcsec, shiftMilliArcsec: r.shiftMilliArcsec, shiftMicroArcsec: r.shiftMicroArcsec, swingArcsec: r.swingArcsec }
  }
  return [make('proxima', proximaParsec()), make('pc10', 10), make('pc100', 100), make('pc1000', 1000), make('reach', reachParsec(FACTSHEET_PRECISION_MICRO_ARCSEC))]
}

export interface TrialValue {
  value: number
  start: number
  comparison: Comparison
  ratio: number
}

export interface TrialComparison {
  distanceParsec: TrialValue
  shiftMicroArcsec: TrialValue
  errorMicroArcsec: TrialValue
  fraction: TrialValue
  shiftOverError: TrialValue
  /** True when both settings are on their starting values, so that every row reads "the same". */
  allStart: boolean
}

/** Table 3 (it follows the learner's trial values): each trial number beside its starting value, with "more", "less" or "the same". At the starting values every row reads "the same". */
export function trialComparison(distanceParsec: number, errorMicroArcsec: number): TrialComparison {
  const d = distanceReadout(distanceParsec)
  const d0 = distanceReadout(PART_TWO_DEFAULTS.distanceParsec)
  const p = precisionReadout(errorMicroArcsec, distanceParsec)
  const p0 = precisionReadout(PART_TWO_DEFAULTS.errorMicroArcsec, PART_TWO_DEFAULTS.distanceParsec)
  const v = (value: number, start: number): TrialValue => ({ value, start, comparison: compareValues(value, start), ratio: value / start })
  const distance = v(distanceParsec, PART_TWO_DEFAULTS.distanceParsec)
  const error = v(errorMicroArcsec, PART_TWO_DEFAULTS.errorMicroArcsec)
  return {
    distanceParsec: distance,
    shiftMicroArcsec: v(d.shiftMicroArcsec, d0.shiftMicroArcsec),
    errorMicroArcsec: error,
    fraction: v(p.fraction, p0.fraction),
    shiftOverError: v(p.shiftOverError, p0.shiftOverError),
    allStart: distance.comparison === 'the same' && error.comparison === 'the same',
  }
}

export interface PredictedErrorRow {
  g: number
  dr4: number
  dr5: number
  /** ESA's predicted error divided by the trial star's shift, for each release. */
  fractionDr4: number
  fractionDr5: number
}

/** Table 3's second part: ESA's predicted errors by brightness set against the trial star's shift (predictions, not measured values), as a fraction of the shift. */
export function predictedErrorRows(distanceParsec: number): PredictedErrorRow[] {
  return PREDICTED_PARALLAX_ERRORS_MICRO_ARCSEC.map((r) => ({ g: r.g, dr4: r.dr4, dr5: r.dr5, fractionDr4: errorFraction(r.dr4, distanceParsec), fractionDr5: errorFraction(r.dr5, distanceParsec) }))
}

// ---- The tutor's conceptual question: why wait six months, and not take two photographs a day apart? ----

/** How far Earth travels along its orbit in one day, as the straight-line distance in astronomical units between its two places: the orbit is treated as a circle of radius one astronomical unit (this page's own simplification), so a day is 2 pi / 365.25 of the circle. */
export const ONE_DAY_BASELINE_AU = (2 * Math.PI) / 365.25
/** The width of the orbit, two astronomical units: the baseline between the two views six months apart. */
export const SIX_MONTH_BASELINE_AU = 2

/** How many times longer the six-month baseline is than the one-day baseline: about 116 (this page's own sum, for a circular orbit). */
export function baselineRatioSixMonthsToOneDay(): number {
  return SIX_MONTH_BASELINE_AU / ONE_DAY_BASELINE_AU
}

/** The jump in arcseconds between a star's two positions seen a day apart: the six-month jump divided by the baseline ratio (a small-angle sum, this page's own). */
export function oneDayJumpArcsec(distanceParsec: number): number {
  return sixMonthSwingArcsec(distanceParsec) / baselineRatioSixMonthsToOneDay()
}

// ---- The field guide's facts (build step 7), shown after the tutor's explanation ----
// From ESA's "Gaia unveils two-billion-star map of our Galaxy and beyond" (2 December 2026), ESA's DR4 black-holes and stars pages, "Gaia discovers a new family of black holes" (30 March 2023), "Sleeping giant
// surprises Gaia scientists" (16 April 2024), "Gaia's decade of discoveries" (19 December 2023), "Farewell Gaia!", the Gaia fact sheet, the "Fundamental physics" page and the two image pages, read 2026-12-22
// (chapter-04-source-check.md). The pages differ in places; each figure says which page it is from. Nothing here is used before the tutor's explanation.

export const GAIA_RESULTS = {
  bh1: { lightYears: 1560, suns: 10, constellation: 'Ophiuchus', release: 'Data Release 3' },
  bh2: { lightYears: 3800, suns: 10, constellation: 'Centaurus', release: 'Data Release 3' },
  bh3: { suns: 33, announced: '16 April 2024', previousMilkyWayRecordSuns: 20 },
  dr4BlackHoles: { newOnes: 23, total: 26, heaviestSuns: 37, nearestLightYears: 650, moreThanSuns: 5, progenitorMinSuns: 20 },
  dr4Exoplanets: 'several thousand possible exoplanets, hundreds of which are as good as confirmed',
  proximaVelocityCmPerSecond: 33,
  dr3Binaries: 800_000,
  dr3Asteroids: 156_000,
  dr3VariableStars: 10_000_000,
  dr4VariableStars: 400_000_000,
  dr4Terabytes: 400,
  dr3Terabytes: 10,
  gseMergerBillionYearsAgo: 10,
  gseStars: 30_000,
  sagittariusDiscPasses: 3,
  fundamentalPhysics: { gamma: 1, aimedPrecision: 5e-7, page: 'sci.esa.int, "Fundamental physics", last updated 1 September 2019' },
} as const

/** The distance in parsecs at which a star's shift would equal ESA's PREDICTED Release 4 error for a brightness, or null for a brightness that is not a row of ESA's table. A maths edge, not a usable limit; the page says so. */
export function edgeDistanceParsecForBrightness(g: number): number | null {
  const error = predictedDr4Error(g)
  return error === null ? null : reachParsec(error)
}
