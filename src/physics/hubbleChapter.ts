// Our Eyes in Space, Chapter 1: Hubble, how much light and how sharp?
// See docs/experiments/our-eyes-in-space/chapter-01-hubble.md, "Physics Model", and chapter-01-source-check.md (the sources, and two places where NASA's own figures do not match arithmetic).
//
// No new physics. Small calculations on a circular opening of diameter D that gathers light from a distant point:
//  (1) light gathered is proportional to the area of the opening, so the ratio of two openings is the square of the ratio of their diameters;
//  (2) the smallest angle the opening can tell apart is set by the spreading of waves, the diffraction limit, theta = 1.22 x wavelength / D (a university textbook's formula: no NASA, ESA, NOIRLab or ESO page
//      states it); on the ground the blur from moving air ("seeing") is a number the learner chooses, and the effective resolution is the larger of the two (a simplification the owner approved on 2026-12-21);
//  (3) two points are told apart if their separation is at least the effective resolution (the textbook's Rayleigh criterion).
// NASA's own statements are data, not calculations: "40,000 times more light than the human eye" and "0.05 arcsecond" (NASA's Hubble Optics page), and the 2004 ground comparison (seeing about 0.8 arcsecond;
// Hubble's ACS about 0.08). The module shows them beside the calculations and takes no side on why they differ. Two of NASA's figures do not match arithmetic (the 40,000, and the dime comparison); see the source check.
// The module does not model a mirror's shape, focus, detectors, exposure time or adaptive optics. This module imports nothing.

// ---- Constants (SI, written out) ----

export const ARCSEC_PER_RADIAN = 206264.806247 // 180 / pi x 3600
export const HUBBLE_MIRROR_M = 2.4 // NASA, Hubble overview: 94.5 inches (2.4 m)
export const PUPIL_DARK_ADAPTED_M = 0.007 // University of Virginia ASTR 3130 lecture notes: about 7 mm when dark adapted (no NIH or NEI page found)
export const VISIBLE_WAVELENGTH_M = 550e-9 // the wavelength of the OpenStax worked example for Hubble
export const GROUND_SEEING_ARCSEC = 0.8 // NASA, "Comparison of Imaging from the Ground and Space" (2004): Subaru, a seeing of roughly 0.8 arcsecond
export const NASA_LIGHT_TIMES_EYE = 40_000 // NASA, "Hubble Optics": the mirror "collects 40,000 times more light than the human eye"
export const NASA_HUBBLE_RESOLUTION_ARCSEC = 0.05 // NASA, "Hubble Optics": in visible light, "a mere 0.05 arcsecond"
export const NASA_ACS_THEORETICAL_ARCSEC = 0.08 // NASA, 2004 comparison page: Hubble's ACS, a theoretical "seeing" of about 0.08 arcsecond
export const NASA_DIME_DISTANCE_KM = 138 // NASA, "Hubble Optics": the distance of its coin comparison (86 miles); the comparison itself is not used
export const DIFFRACTION_FACTOR = 1.22

// ---- Light gathered ----

/** How many times more light an opening of diameter a gathers than one of diameter b: the ratio of their areas, (a / b)^2. */
export function lightGatheredRatio(diameterA: number, diameterB: number): number {
  return (diameterA / diameterB) ** 2
}

/** The diameter an opening would need for the given diameter's light-gathering ratio to equal `ratio`: diameter / sqrt(ratio). NASA's 40,000 against Hubble's mirror gives 12 mm. */
export function diameterImpliedByRatio(largeDiameterM: number, ratio: number): number {
  return largeDiameterM / Math.sqrt(ratio)
}

/** The effect of making a mirror wider by a factor: its light gathered rises by the factor squared and its diffraction limit shrinks by the factor. */
export function widerMirror(factor: number): { lightFactor: number; finerFactor: number } {
  return { lightFactor: factor * factor, finerFactor: factor }
}

// ---- Sharpness ----

/** The diffraction limit of a circular opening, theta = 1.22 x wavelength / diameter, in arcseconds. */
export function diffractionLimitArcsec(diameterM: number, wavelengthM: number = VISIBLE_WAVELENGTH_M): number {
  return ((DIFFRACTION_FACTOR * wavelengthM) / diameterM) * ARCSEC_PER_RADIAN
}

/** The effective resolution on the ground: the larger of the diffraction limit and the air's blur (seeing). In space the seeing is 0, so this is the diffraction limit. */
export function effectiveResolutionArcsec(diffractionArcsec: number, seeingArcsec: number): number {
  return Math.max(diffractionArcsec, seeingArcsec)
}

/** How many times finer a detail the second resolution can separate than the first, first / second. */
export function sharpnessRatio(coarserArcsec: number, finerArcsec: number): number {
  return coarserArcsec / finerArcsec
}

/** True when two points this far apart (arcseconds) can be told apart by an opening of the given effective resolution. */
export function isResolved(separationArcsec: number, resolutionArcsec: number): boolean {
  return separationArcsec >= resolutionArcsec
}

/** The width in millimetres of something that spans the given angle (arcseconds) at the given distance (km). */
export function widthAtDistanceMm(angleArcsec: number, distanceKm: number): number {
  return (angleArcsec / ARCSEC_PER_RADIAN) * distanceKm * 1e6
}

// ---- Two stars (Part 2's drawing) ----

/** A sum of identical bell-shaped blobs, one at each position (arcseconds), each with the given full width at half height (arcseconds); the brightness at x. */
export function blobProfile(x: number, centresArcsec: number[], fwhmArcsec: number): number {
  const sigma = fwhmArcsec / (2 * Math.sqrt(2 * Math.LN2))
  return centresArcsec.reduce((sum, c) => sum + Math.exp(-((x - c) ** 2) / (2 * sigma * sigma)), 0)
}

/** How deep the dip between two blobs is, as a fraction of the height of the peaks (0 when they have merged into one hump, up to 1). Two blobs of full width `fwhm` separated by `separation`. */
export function dipFraction(separationArcsec: number, fwhmArcsec: number): number {
  const half = separationArcsec / 2
  const peak = Math.max(blobProfile(-half, [-half, half], fwhmArcsec), blobProfile(half, [-half, half], fwhmArcsec))
  const middle = blobProfile(0, [-half, half], fwhmArcsec)
  return Math.max(0, (peak - middle) / peak)
}

/** Half the width, in arcseconds, of the angle window that both panels of the two-star drawing share: the two stars and a margin of one and a half blobs on either side of the wider blob. */
export function windowHalfWidthArcsec(separationArcsec: number, ...blobWidthsArcsec: number[]): number {
  return separationArcsec / 2 + 1.5 * Math.max(...blobWidthsArcsec)
}

export interface TwoStarPanel {
  resolutionArcsec: number
  resolved: boolean
  dip: number
}

export interface TwoStarResult {
  diffractionArcsec: number
  space: TwoStarPanel
  ground: TwoStarPanel
}

/** The two panels of Drawing A: the same two stars through the same mirror, from space (no air) and from the ground (with the chosen seeing). */
export function twoStars(separationArcsec: number, diameterM: number, wavelengthM: number, seeingArcsec: number): TwoStarResult {
  const diffraction = diffractionLimitArcsec(diameterM, wavelengthM)
  const space = effectiveResolutionArcsec(diffraction, 0)
  const ground = effectiveResolutionArcsec(diffraction, seeingArcsec)
  return {
    diffractionArcsec: diffraction,
    space: { resolutionArcsec: space, resolved: isResolved(separationArcsec, space), dip: dipFraction(separationArcsec, space) },
    ground: { resolutionArcsec: ground, resolved: isResolved(separationArcsec, ground), dip: dipFraction(separationArcsec, ground) },
  }
}

// ---- The learner's two guesses ----

export type LightChoiceId = 'x100' | 'x1000' | 'x10000' | 'x100000' | 'x1000000'
export type SharpnessChoiceId = 'same' | 'x2' | 'x10' | 'x100'

export const LIGHT_CHOICES: readonly { id: LightChoiceId; factor: number; label: string }[] = [
  { id: 'x100', factor: 100, label: 'About 100 times' },
  { id: 'x1000', factor: 1_000, label: 'About 1,000 times' },
  { id: 'x10000', factor: 10_000, label: 'About 10,000 times' },
  { id: 'x100000', factor: 100_000, label: 'About 100,000 times' },
  { id: 'x1000000', factor: 1_000_000, label: 'About 1,000,000 times' },
]

export const SHARPNESS_CHOICES: readonly { id: SharpnessChoiceId; factor: number; label: string }[] = [
  { id: 'same', factor: 1, label: 'No finer' },
  { id: 'x2', factor: 2, label: 'About 2 times finer' },
  { id: 'x10', factor: 10, label: 'About 10 times finer' },
  { id: 'x100', factor: 100, label: 'About 100 times finer' },
]

/** The choice whose factor is nearest to `value` on a log scale (each tenfold step counts the same). */
export function nearestChoiceId<T extends { id: string; factor: number }>(choices: readonly T[], value: number): T['id'] {
  let best = choices[0]
  for (const choice of choices) {
    if (Math.abs(Math.log10(choice.factor / value)) < Math.abs(Math.log10(best.factor / value))) best = choice
  }
  return best.id
}

/** Where a light guess is drawn on Picture 1's axis: the factor itself (times an eye). A guess has no size of its own, so this is only a marker. */
export function lightGuessFactor(id: LightChoiceId): number {
  return LIGHT_CHOICES.find((c) => c.id === id)!.factor
}

/** Where a sharpness guess is drawn on Picture 2's axis: the ground's resolution divided by the chosen factor, in arcseconds. */
export function sharpnessGuessArcsec(id: SharpnessChoiceId, groundArcsec: number = GROUND_SEEING_ARCSEC): number {
  return groundArcsec / SHARPNESS_CHOICES.find((c) => c.id === id)!.factor
}

// ---- The real numbers, for Picture 1, Picture 2 and the check-up ----

export interface HubbleNumbers {
  lightRatio: number
  lightRatioNasa: number
  lightCalculatedOverNasa: number
  pupilNasaImpliesM: number
  diffractionArcsec: number
  nasaResolutionArcsec: number
  acsArcsec: number
  groundArcsec: number
  sharpnessCalculated: number
  sharpnessNasa: number
  sharpnessAcs: number
  calculatedOverNasaResolution: number
  calculatedOverAcs: number
  coinWidthAtNasaDistanceMm: number
  lightChoiceCalculated: LightChoiceId
  lightChoiceNasa: LightChoiceId
  sharpnessChoiceCalculated: SharpnessChoiceId
}

export function hubbleNumbers(): HubbleNumbers {
  const lightRatio = lightGatheredRatio(HUBBLE_MIRROR_M, PUPIL_DARK_ADAPTED_M)
  const diffraction = diffractionLimitArcsec(HUBBLE_MIRROR_M)
  const sharpnessCalculated = sharpnessRatio(GROUND_SEEING_ARCSEC, diffraction)
  return {
    lightRatio,
    lightRatioNasa: NASA_LIGHT_TIMES_EYE,
    lightCalculatedOverNasa: lightRatio / NASA_LIGHT_TIMES_EYE,
    pupilNasaImpliesM: diameterImpliedByRatio(HUBBLE_MIRROR_M, NASA_LIGHT_TIMES_EYE),
    diffractionArcsec: diffraction,
    nasaResolutionArcsec: NASA_HUBBLE_RESOLUTION_ARCSEC,
    acsArcsec: NASA_ACS_THEORETICAL_ARCSEC,
    groundArcsec: GROUND_SEEING_ARCSEC,
    sharpnessCalculated,
    sharpnessNasa: sharpnessRatio(GROUND_SEEING_ARCSEC, NASA_HUBBLE_RESOLUTION_ARCSEC),
    sharpnessAcs: sharpnessRatio(GROUND_SEEING_ARCSEC, NASA_ACS_THEORETICAL_ARCSEC),
    calculatedOverNasaResolution: diffraction / NASA_HUBBLE_RESOLUTION_ARCSEC,
    calculatedOverAcs: diffraction / NASA_ACS_THEORETICAL_ARCSEC,
    coinWidthAtNasaDistanceMm: widthAtDistanceMm(NASA_HUBBLE_RESOLUTION_ARCSEC, NASA_DIME_DISTANCE_KM),
    lightChoiceCalculated: nearestChoiceId(LIGHT_CHOICES, lightRatio),
    lightChoiceNasa: nearestChoiceId(LIGHT_CHOICES, NASA_LIGHT_TIMES_EYE),
    sharpnessChoiceCalculated: nearestChoiceId(SHARPNESS_CHOICES, sharpnessCalculated),
  }
}

export type Comparison = 'the same' | 'more' | 'less'

/** "the same", "more" or "less" for the first number against the second, with no cut-off: only an exact match (to rounding) is "the same". */
export function compareValues(a: number, b: number): Comparison {
  if (Math.abs(a - b) <= 1e-9 * Math.max(Math.abs(a), Math.abs(b))) return 'the same'
  return a > b ? 'more' : 'less'
}

// ---- The check-up (Part 3, Table 1) ----

export interface CheckUpRow {
  id: 'light' | 'pupil' | 'sharpVsNasa' | 'sharpVsAcs' | 'groundVsCalculated' | 'groundVsNasa' | 'groundVsAcs'
  /** The number worked out here (or, for the pupil row, the pupil NASA's figure would need). */
  value: number
  /** The number it is set beside. */
  reference: number
  /** The first against the second, in words: "the same", "more" or "less" (no cut-off). */
  comparison: Comparison
  /** value / reference. */
  ratio: number
}

/** The rows of Table 1: each number worked out here set beside a number NASA's pages state (or the pupil used), with "more", "less" or "the same" and the ratio. Every number is this module's. */
export function checkUp(): CheckUpRow[] {
  const n = hubbleNumbers()
  const row = (id: CheckUpRow['id'], value: number, reference: number): CheckUpRow => ({ id, value, reference, comparison: compareValues(value, reference), ratio: value / reference })
  return [
    row('light', n.lightRatio, n.lightRatioNasa),
    row('pupil', n.pupilNasaImpliesM, PUPIL_DARK_ADAPTED_M),
    row('sharpVsNasa', n.diffractionArcsec, n.nasaResolutionArcsec),
    row('sharpVsAcs', n.diffractionArcsec, n.acsArcsec),
    row('groundVsCalculated', n.groundArcsec, n.diffractionArcsec),
    row('groundVsNasa', n.groundArcsec, n.nasaResolutionArcsec),
    row('groundVsAcs', n.groundArcsec, n.acsArcsec),
  ]
}

// ---- Marking the guesses (the tutor's explanation only) ----

export interface GuessMark<T extends string> {
  /** The learner's guess, or null if none. */
  guess: T | null
  /** The choice nearest to the real numbers on the log scale. */
  answer: T
  /** True when the guess is that choice. Used only by the tutor's explanation, never before it (CLAUDE.md §12). */
  matched: boolean
}

/** Each guess marked against the choice nearest to the real numbers. The light guess is marked against the calculation (NASA's 40,000 lands on the same choice); the sharpness guess against the calculated ratio (NASA's 0.05 and the ACS's 0.08 land on the same choice). */
export function markGuesses(lightGuess: LightChoiceId | null, sharpGuess: SharpnessChoiceId | null): { light: GuessMark<LightChoiceId>; sharpness: GuessMark<SharpnessChoiceId> } {
  const n = hubbleNumbers()
  return {
    light: { guess: lightGuess, answer: n.lightChoiceCalculated, matched: lightGuess === n.lightChoiceCalculated },
    sharpness: { guess: sharpGuess, answer: n.sharpnessChoiceCalculated, matched: sharpGuess === n.sharpnessChoiceCalculated },
  }
}

// ---- The telescopes with a sourced mirror size (Table 2, the field guide) ----

export type MirrorId = 'eye' | 'tess' | 'euclid' | 'hubble' | 'roman' | 'webb'

export interface MirrorEntry {
  id: MirrorId
  name: string
  diameterM: number
  source: string
}

export const MIRRORS: readonly MirrorEntry[] = [
  { id: 'eye', name: 'The eye (dark adapted)', diameterM: PUPIL_DARK_ADAPTED_M, source: 'University of Virginia ASTR 3130 lecture notes: about 7 mm' },
  { id: 'tess', name: 'One of TESS’s cameras', diameterM: 0.105, source: 'NASA HEASARC, TESS telescope information: an entrance pupil 10.5 cm across' },
  { id: 'euclid', name: 'Euclid', diameterM: 1.2, source: 'ESA, Euclid’s instruments: a 1.2 m primary mirror' },
  { id: 'hubble', name: 'Hubble', diameterM: HUBBLE_MIRROR_M, source: 'NASA, Hubble overview: 2.4 m' },
  { id: 'roman', name: 'Roman', diameterM: 2.4, source: 'NASA, Roman pages: 2.4 m, the same as Hubble’s' },
  { id: 'webb', name: 'Webb', diameterM: 6.5, source: 'NASA, Webb FAQ: about 6.5 m' },
]

export const TABLE_WAVELENGTH_M = 1e-6 // Table 2 compares every mirror at one wavelength (1 micrometre, inside every telescope's range except the eye's)

export interface MirrorRow {
  id: MirrorId
  name: string
  diameterM: number
  lightVsEye: number
  diffractionAt1MicronArcsec: number
}

export function mirrorTable(): MirrorRow[] {
  return MIRRORS.map((m) => ({
    id: m.id,
    name: m.name,
    diameterM: m.diameterM,
    lightVsEye: lightGatheredRatio(m.diameterM, PUPIL_DARK_ADAPTED_M),
    diffractionAt1MicronArcsec: diffractionLimitArcsec(m.diameterM, TABLE_WAVELENGTH_M),
  }))
}

/** The choices Part 2 offers for the learner's own trial values. These are trial values, not claims about any real telescope. */
export const TRIAL_PUPIL_CHOICES_M: readonly number[] = [0.002, 0.003, 0.004, 0.005, 0.006, 0.007, 0.008]
export const TRIAL_SEEING_CHOICES_ARCSEC: readonly number[] = [0.5, 0.8, 1, 2]
export const TRIAL_WAVELENGTH_CHOICES_M: readonly number[] = [550e-9, 2e-6]

/** The starting values of Part 2's controls: Hubble's mirror, a 7 mm pupil, the ground's 0.8 arcsecond, light of 550 nm, and two stars 0.3 arcsecond apart (a separation that Hubble tells apart and the ground does not). */
export const PART_TWO_DEFAULTS = {
  diameterM: HUBBLE_MIRROR_M,
  pupilM: PUPIL_DARK_ADAPTED_M,
  seeingArcsec: GROUND_SEEING_ARCSEC,
  wavelengthM: VISIBLE_WAVELENGTH_M,
  separationArcsec: 0.3,
} as const

/** The ends of the mirror-width slider (7 mm, an eye's pupil, to 10 m) and the star-separation slider (0.02 to 2 arcseconds). */
export const MIRROR_SLIDER_M = { min: 0.007, max: 10 } as const
export const SEPARATION_SLIDER_ARCSEC = { min: 0.02, max: 2 } as const

// ---- Hubble's story and results (the field guide) ----
// Facts from NASA's own pages, read on 2026-12-21 through a summarising tool (re-check the wording on the pages): "The History of Hubble", "About Hubble", "Hubble Deep Fields", the Hubble overview, the 2022
// expansion-rate release, and the 29 October 2026 request-for-information article. See docs/experiments/our-eyes-in-space/chapter-01-source-check.md. A fact that was not found on a page read is not here: the
// month of Servicing Mission 4 comes from the caption of NASA's photograph of it; the date NASA's pages give for the move to one-gyro mode was a search snippet only and is left out.

export const HUBBLE_STORY = {
  launched: '24 April 1990',
  launchedOn: 'the space shuttle Discovery',
  servicingTrips: 5, // NASA counts the third mission as two trips
  firstRepairFitted: 'December 1993', // COSTAR, on the first servicing mission
  lastServicing: '19 May 2009', // the date of NASA's photograph of Hubble released at the end of the fourth servicing mission
  lastServicingInstruments: ['the Cosmic Origins Spectrograph', 'Wide Field Camera 3'],
  deepField1995: { galaxies: 3000, exposures: 342, when: 'December 18 to 28, 1995', timesFainterThanEye: 4_000_000_000 },
  ultraDeepField: { galaxies: 10_000, year: 2004, exposureSeconds: 1_000_000 },
  expansion: { sh0es: 73, sh0esPlusMinus: 1, early: 67.5, earlyPlusMinus: 0.5, units: 'kilometres per second per megaparsec' },
  totals: { observations: 1_700_000, papers: 23_000, yearsOfWork: 36 },
  status: { altitudeKm: 480, reentryNasa: '2033 to 2034', missionNeededBy: 2032, requestIssued: '29 October 2026' },
} as const

/**
 * Hubble's technical facts for the introduction's "Hubble in more detail" block (owner approved 2026-12-21). From NASA Science, "About Hubble" (updated 11 September 2026) and
 * "Hubble Space Telescope Design" (updated 25 November 2024), read 2026-12-21 through a summarising tool. Nothing here gives either prediction's answer (CLAUDE.md §12).
 */
export const HUBBLE_TECH = {
  lengthM: 13.2,
  massKg: 12_200, // after the last servicing visit; about 27,000 pounds
  speedKmPerHour: 27_000,
  orbitMinutes: 95,
  primaryMirrorM: 2.4,
  secondaryMirrorM: 0.3,
  polishBumpOnEarthCm: 15, // NASA: scaled to the width of Earth, no bump taller than 6 inches (15 cm)
  wavelengthRangeNm: { min: 115, max: 2500 },
  solarPowerWatts: 5500,
  batteries: 6,
  pointingArcsec: 0.007,
  reactionWheels: 4,
  fineGuidanceSensors: 3,
  // ---- added 2026-12-21 for the "Hubble at a glance" table and "How Hubble works" (owner approved), from NASA Science: About Hubble (updated 11 September 2026), Hubble Design, Optics (updated 5 August 2026), Instruments
  // (9 September 2024), Pointing Control (21 January 2025), Electrical Power (21 January 2025), Communications (18 June 2026) and the one-gyro page, read 2026-12-21 through a summarising tool. Where the pages differ the
  // choice is noted. Nothing here gives either prediction's answer: NASA's "40,000 times", "10 billion times fainter" and "0.05 arcsecond" are left out on purpose (CLAUDE.md §12).
  widthM: 4.3, // diameter at the widest point (About Hubble); the Design page says 4.2 m
  massAtLaunchKg: 10_800,
  orbitAltitudeKm: 483, // "about 300 miles (483 km)"
  inclinationDeg: 28.5,
  shadowMinutes: 36, // Electrical Power: "in Earth's shadow for about 36 minutes of each orbit"
  solarWattsLow: 5000, // Electrical Power: "roughly 5,000 watts"; About Hubble says 5,500 (solarPowerWatts)
  averageUseWatts: 2100, // "roughly the same as five refrigerators"
  primaryMassKg: 828,
  mirrorTempC: 21, // "about 70F (21C)"
  gyros: 6,
  gyrosFailed: 3, // About Hubble / one-gyro page
  oneGyroSinceYear: 2021,
  oneGyroLossPercent: 12, // "roughly 12 percent" less efficient
  torquerBars: 4,
  fastestTurnDegrees: 90, // "approximately 90 degrees in 15 minutes"
  fastestTurnMinutes: 15,
  minSunAngleDegrees: 50, // Pointing Control: must point at least 50 degrees from the Sun
  wfc3InfraredPixelsBefore: 65_000,
  wfc3InfraredPixelsAfter: 1_000_000,
  acsInstalledYear: 2002,
  wfc3InstalledYear: 2009,
  servicingVisits: 5,
  lowGainAntennas: 2,
  highGainAntennas: 2,
  downlinkMbps: 1,
  weeklyDataGigabytes: 18,
  relayAltitudeMiles: 22_300,
  exclusiveYears: 1,
} as const

/** How many times Hubble goes round Earth in one day: the minutes in a day divided by the minutes for one orbit (calculated for this page, not from NASA). */
export function orbitsPerDay(orbitMinutes: number = HUBBLE_TECH.orbitMinutes): number {
  return (24 * 60) / orbitMinutes
}

/** The share of each lap that Hubble spends in Earth's shadow: 36 minutes of a 95-minute orbit (calculated here from NASA's two figures). */
export function shadowShare(): number {
  return HUBBLE_TECH.shadowMinutes / HUBBLE_TECH.orbitMinutes
}

/** How fast Hubble can turn at most, in degrees a minute: 90 degrees in 15 minutes (NASA's "minute hand of a clock"). */
export function fastestTurnDegreesPerMinute(): number {
  return HUBBLE_TECH.fastestTurnDegrees / HUBBLE_TECH.fastestTurnMinutes
}

/** Whole years from Hubble's launch (24 April 1990) to a date given as year, month (1 to 12) and day. */
export function hubbleYearsSinceLaunch(year: number, month: number, day: number): number {
  let years = year - 1990
  if (month < 4 || (month === 4 && day < 24)) years -= 1
  return years
}

/** How many times the infrared camera's pixel count grew with WFC3: 1,000,000 against 65,000 (NASA's figures). */
export function infraredPixelGrowth(): number {
  return HUBBLE_TECH.wfc3InfraredPixelsAfter / HUBBLE_TECH.wfc3InfraredPixelsBefore
}

