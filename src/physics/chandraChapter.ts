// Our Eyes in Space, Chapter 2 (Chandra): the physics model (docs/experiments/our-eyes-in-space/chapter-02-chandra.md). No React, no browser (CLAUDE.md §9).
// Two ideas: hot gas gives off photons of about kT (a rule of thumb, computed here and labelled as this page's own: no official page states it), and X-rays meet Chandra's nested mirrors at a glancing angle
// that follows from each shell's width and the focal length (the usual rule for this kind of mirror, angle about r / 4f: an approximation, cross-checked against the published exit-cone angles).
// Sources, read 2026-12-21 (chapter-02-source-check.md): CXC specifications and "Telescope System"; the Chandra Proposers' Observatory Guide, chapter 4 and chapter 3; CXC pages on clusters, "Another form of
// light" and the Sun's corona; NIST CODATA 2022 for the Boltzmann constant.

import { ARCSEC_PER_RADIAN, compareValues, nearestChoiceId, widthAtDistanceMm, type Comparison } from './hubbleChapter'
import { energyToWavelengthM, wavelengthToEnergyEV } from './whyGoToSpace'

export { compareValues, nearestChoiceId, widthAtDistanceMm }
export type { Comparison }

// ---- Constants (each with its source) ----

/** Boltzmann constant in eV per kelvin: NIST, CODATA 2022, "8.617 333 262... x 10^-5 eV/K (exact)". */
export const BOLTZMANN_EV_PER_K = 8.617333262e-5
/** Chandra's focal length: POG Table 4.1, "10.070 +/- 0.003 m" (the specifications page rounds it to 10 m). */
export const FOCAL_LENGTH_M = 10.07
/** Chandra's sharpness: CXC specifications, 0.5 arcsecond. */
export const CHANDRA_RESOLUTION_ARCSEC = 0.5
/** ACIS imaging range, CXC specifications: 0.2 to 10 keV. */
export const BAND_KEV = { min: 0.2, max: 10 } as const
/** Half a mile in kilometres (1 mile = 1.609344 km). Harvard's comparison: "read the text of a newspaper from half a mile away". */
export const HALF_MILE_KM = 0.804672
/** The prediction's gas: CXC, galaxy clusters page, "a relatively cool 50 million degree Celsius" cloud; the range 30 to 100 million. */
export const CLUSTER_GAS_K = 50e6
export const CLUSTER_RANGE_K = { min: 30e6, max: 100e6 } as const
/** The Sun's corona, CXC: "about 2 million degrees Celsius". Celsius and kelvin are treated as the same at these temperatures (273 out of millions). */
export const CORONA_K = 2e6

/** The four paraboloid-hyperboloid pairs, outer to inner, as the POG numbers them (pairs 2 and 5 of the original design were dropped). Outer diameters from POG Table 4.1; the exit-cone angles of
 * the hyperboloids (theta_c and theta_d, in degrees) are from the same table and are used only to cross-check the grazing angle. */
export const SHELLS = [
  { id: 1, diameterM: 1.23, coneCDeg: 3.42, coneDDeg: 3.5 },
  { id: 3, diameterM: 0.99, coneCDeg: 2.75, coneDDeg: 2.82 },
  { id: 4, diameterM: 0.87, coneCDeg: 2.42, coneDDeg: 2.49 },
  { id: 6, diameterM: 0.65, coneCDeg: 1.8, coneDDeg: 1.9 },
] as const
export type ShellId = (typeof SHELLS)[number]['id']

// ---- Temperature and photon energy ----

/** The typical photon energy in keV of gas at the given temperature in kelvin: E = kT. A rule of thumb for one number to compare, not a prediction of the whole spectrum. */
export function thermalEnergyKeV(kelvin: number): number {
  return (BOLTZMANN_EV_PER_K * kelvin) / 1000
}

/** The temperature in kelvin whose kT is the given energy in keV (the inverse). */
export function temperatureFromKeV(energyKeV: number): number {
  return (energyKeV * 1000) / BOLTZMANN_EV_PER_K
}

/** Chandra's imaging band expressed as gas temperatures, in kelvin. */
export function bandKelvin(): { min: number; max: number } {
  return { min: temperatureFromKeV(BAND_KEV.min), max: temperatureFromKeV(BAND_KEV.max) }
}

export type BandPlace = 'below' | 'inside' | 'above'

/** Where a photon energy falls against Chandra's 0.2 to 10 keV band; the edges count as inside. */
export function bandPlace(energyKeV: number): BandPlace {
  if (energyKeV < BAND_KEV.min) return 'below'
  if (energyKeV > BAND_KEV.max) return 'above'
  return 'inside'
}

/** The wavelength in nanometres of a photon of the given energy in keV, lambda = hc / E (the same conversion as Chapter 0). */
export function wavelengthNmFromKeV(energyKeV: number): number {
  return energyToWavelengthM(energyKeV) * 1e9
}

/** Green light of 550 nm, the page's picture of visible light: its photon energy in keV (2.25 eV, by the same conversion as Chapter 0). A reference for scale. */
export const VISIBLE_LIGHT_WAVELENGTH_M = 550e-9
export function visibleLightEnergyKeV(): number {
  return wavelengthToEnergyEV(VISIBLE_LIGHT_WAVELENGTH_M) / 1000
}

// ---- Grazing angle ----

/** The glancing angle, in degrees, at which an X-ray meets a shell of the given radius when the focal length is f: r / 4f radians. The usual rule for a paraboloid-hyperboloid pair; an approximation. */
export function grazingAngleDeg(radiusM: number, focalLengthM: number = FOCAL_LENGTH_M): number {
  return ((radiusM / (4 * focalLengthM)) * 180) / Math.PI
}

export function shellById(id: ShellId): (typeof SHELLS)[number] {
  return SHELLS.find((s) => s.id === id)!
}

/** The grazing angle of one of Chandra's four real shells, from its published width and the published focal length. */
export function shellGrazingAngleDeg(id: ShellId): number {
  return grazingAngleDeg(shellById(id).diameterM / 2)
}

/** A cross-check, not a published grazing angle: the shell's published exit-cone angles divided by four (the two reflections turn a ray by about four times the grazing angle). The division is this page's own inference; the
 * POG gives the cone angles and does not call anything a grazing angle. Returns the pair [from theta_c, from theta_d]. */
export function coneCheckDeg(id: ShellId): [number, number] {
  const s = shellById(id)
  return [s.coneCDeg / 4, s.coneDDeg / 4]
}

/** How many times shallower than a head-on beam (90 degrees) the given angle is. */
export function shallowerThanHeadOn(angleDeg: number): number {
  return 90 / angleDeg
}

/** The width in millimetres of what Chandra's 0.5 arcsecond spans at half a mile: set beside "a newspaper from half a mile away" (no verdict). */
export function halfMileWidthMm(): number {
  return widthAtDistanceMm(CHANDRA_RESOLUTION_ARCSEC, HALF_MILE_KM)
}

export { ARCSEC_PER_RADIAN }

// ---- The two guesses ----

export type EnergyChoiceId = 'k0_1' | 'k0_3' | 'k1' | 'k3' | 'k10' | 'k30' | 'k100'
export type AngleChoiceId = 'a0_1' | 'a1' | 'a10' | 'a45' | 'a90'

/** `factor` is the value itself (keV, or degrees); the shared nearest-choice rule works on it. */
export const ENERGY_CHOICES: readonly { id: EnergyChoiceId; factor: number; label: string }[] = [
  { id: 'k0_1', factor: 0.1, label: 'About 0.1 keV' },
  { id: 'k0_3', factor: 0.3, label: 'About 0.3 keV' },
  { id: 'k1', factor: 1, label: 'About 1 keV' },
  { id: 'k3', factor: 3, label: 'About 3 keV' },
  { id: 'k10', factor: 10, label: 'About 10 keV' },
  { id: 'k30', factor: 30, label: 'About 30 keV' },
  { id: 'k100', factor: 100, label: 'About 100 keV' },
]

export const ANGLE_CHOICES: readonly { id: AngleChoiceId; factor: number; label: string }[] = [
  { id: 'a0_1', factor: 0.1, label: 'About 0.1 degree' },
  { id: 'a1', factor: 1, label: 'About 1 degree' },
  { id: 'a10', factor: 10, label: 'About 10 degrees' },
  { id: 'a45', factor: 45, label: 'About 45 degrees' },
  { id: 'a90', factor: 90, label: 'Head-on, 90 degrees' },
]

/** Where an energy guess is drawn on Picture 1's axis: the energy itself, in keV. A guess has no size of its own, so this is only a marker. */
export function energyGuessKeV(id: EnergyChoiceId): number {
  return ENERGY_CHOICES.find((c) => c.id === id)!.factor
}

/** Where an angle guess is drawn on Picture 2's axis: the angle itself, in degrees (only a marker). */
export function angleGuessDeg(id: AngleChoiceId): number {
  return ANGLE_CHOICES.find((c) => c.id === id)!.factor
}

// ---- The real numbers, for Picture 1, Picture 2 and (later) the check-up ----

export interface ChandraNumbers {
  clusterEnergyKeV: number
  clusterEnergyLowKeV: number
  clusterEnergyHighKeV: number
  coronaEnergyKeV: number
  clusterWavelengthNm: number
  outerShellAngleDeg: number
  headOnRatio: number
  energyChoice: EnergyChoiceId
  angleChoice: AngleChoiceId
}

export function chandraNumbers(): ChandraNumbers {
  const clusterEnergyKeV = thermalEnergyKeV(CLUSTER_GAS_K)
  const outerShellAngleDeg = shellGrazingAngleDeg(1)
  return {
    clusterEnergyKeV,
    clusterEnergyLowKeV: thermalEnergyKeV(CLUSTER_RANGE_K.min),
    clusterEnergyHighKeV: thermalEnergyKeV(CLUSTER_RANGE_K.max),
    coronaEnergyKeV: thermalEnergyKeV(CORONA_K),
    clusterWavelengthNm: wavelengthNmFromKeV(clusterEnergyKeV),
    outerShellAngleDeg,
    headOnRatio: shallowerThanHeadOn(outerShellAngleDeg),
    energyChoice: nearestChoiceId(ENERGY_CHOICES, clusterEnergyKeV),
    angleChoice: nearestChoiceId(ANGLE_CHOICES, outerShellAngleDeg),
  }
}

export interface GuessMark<T extends string> {
  guess: T | null
  answer: T
  /** True when the guess is the choice nearest the real value. Used only by the tutor's explanation, never before it (CLAUDE.md §12). */
  matched: boolean
}

/** Each guess marked against the choice nearest to the real numbers. */
export function markGuesses(energyGuess: EnergyChoiceId | null, angleGuess: AngleChoiceId | null): { energy: GuessMark<EnergyChoiceId>; angle: GuessMark<AngleChoiceId> } {
  const n = chandraNumbers()
  return {
    energy: { guess: energyGuess, answer: n.energyChoice, matched: energyGuess === n.energyChoice },
    angle: { guess: angleGuess, answer: n.angleChoice, matched: angleGuess === n.angleChoice },
  }
}

// ---- Chandra's technical facts, for the introduction's "Chandra at a glance" table (owner approved 2026-12-21) ----
// From the Chandra Proposers' Observatory Guide (chapters 2, 3, 6 and 7), the Chandra X-ray Center's "Chandra Specifications" (revised 2008), "Chandra Spacecraft" (revised 3 December 2026) and "The Facts Behind the
// Top 10 Facts", and NASA's Chandra page (updated 14 April 2026), read 2026-12-21 through a summarising tool. The pages disagree in places; the choice made is noted beside each figure. None of these numbers gives
// either prediction's answer: the instruments' energy ranges and the mirror shells' angles are left out on purpose (CLAUDE.md §12).
export const CHANDRA_TECH = {
  launchDate: '23 July 1999',
  opticalBenchM: 10, // POG Table 2.1: "~10 meters"
  widthWithArraysM: 19.5, // specifications and spacecraft pages
  massKg: 4800, // specifications page (2008); the guide's "dry" mass is 4,790 kg
  mirrorAssemblyKg: 956, // specifications page: 956.4 kg
  perigeeKm: 10_000,
  apogeeKm: 140_000, // specifications page 140,161 km; the "Top 10 facts" page says 140,000 km
  inclinationDeg: 28.5,
  periodHours: 63.5, // POG chapter 3, section 3.3.1
  powerKilowatts: 2, // the 2026 spacecraft page, "approximately two kilowatts"; the 2008 specifications page says 2,350 W for the arrays
  batteries: 3, // POG chapter 2: three NiH2 batteries
  reactionWheels: 6, // specifications page
  bullseyeMm: 3, // the spacecraft page: a bull's-eye one kilometre away to the precision of three millimetres
  bullseyeKm: 1,
  contactEveryHours: 8,
  contactMinutes: { min: 45, max: 75 },
  recorderHours: 16, // POG chapter 2: 1.8 Gbit, "equivalent to 16 hours of operation"
  mirrorAssemblyTempF: 71,
  focalPlaneC: -120, // ACIS focal plane, "regulated at -120 C"
  effectiveAreaCm2At1keV: 400, // specifications page (2008), the mirrors alone
  acisChips: 10,
  acisChipPixels: 1024,
  acisPixelArcsec: 0.492, // POG Table 6.2
  hrcTimeMicroseconds: 16,
  hrcImagingFieldArcmin: 30,
  designYearsMinimum: 5, // specifications page, "Life: minimum 5 years"
  fuelYears: 50, // POG chapter 2: fuel for "~ 50 further years of operation" at current usage
} as const

/** The angle in arcseconds that a width (mm) spans at a distance (km): the inverse of `widthAtDistanceMm`. */
export function angleOfWidthArcsec(widthMm: number, distanceKm: number): number {
  return (widthMm / 1e6 / distanceKm) * ARCSEC_PER_RADIAN
}

/** NASA's bull's-eye comparison as an angle: 3 mm at 1 km, about 0.62 arcsecond (worked out for this page; NASA does not state it). */
export function bullseyeArcsec(): number {
  return angleOfWidthArcsec(CHANDRA_TECH.bullseyeMm, CHANDRA_TECH.bullseyeKm)
}

/** A sheet of A4 paper in square centimetres (21.0 cm by 29.7 cm), a comparison for the effective area (this page's own). */
export const A4_AREA_CM2 = 21 * 29.7

/** The effective area as a fraction of one A4 sheet. */
export function effectiveAreaInSheets(): number {
  return CHANDRA_TECH.effectiveAreaCm2At1keV / A4_AREA_CM2
}

/** Degrees Fahrenheit to degrees Celsius. */
export function fahrenheitToCelsius(f: number): number {
  return ((f - 32) * 5) / 9
}

/** Whole years from launch (23 July 1999) to a date given as year, month (1 to 12) and day. */
export function yearsSinceLaunch(year: number, month: number, day: number): number {
  let years = year - 1999
  if (month < 7 || (month === 7 && day < 23)) years -= 1
  return years
}

/** How many times the minimum design life the years in service are. */
export function timesDesignLife(years: number): number {
  return years / CHANDRA_TECH.designYearsMinimum
}

// ---- Part 2: the learner's trial values (the settings change the two drawings and nothing else) ----

/** The temperature slider's range, in kelvin (100,000 to a thousand million), on a log scale. */
export const TEMPERATURE_SLIDER_K = { min: 1e5, max: 1e9 } as const
/** The shell-width slider's range in metres: from 0.2 m up to the real outermost shell's 1.23 m. Only the four real widths (0.65 to 1.23 m) are sourced; the rest are imagined for the question. */
export const SHELL_SLIDER_M = { min: 0.2, max: 1.23 } as const
/** The starting values of Part 2: the same gas and the same shell as in the two pictures above it. */
export const PART_TWO_DEFAULTS = { temperatureK: CLUSTER_GAS_K, shellWidthM: SHELLS[0].diameterM } as const

/** The jump buttons for the temperature: real cases from the Chandra X-ray Center's pages. */
export const TEMPERATURE_JUMPS: readonly { id: string; label: string; kelvin: number }[] = [
  { id: 'corona', label: 'The Sun’s corona', kelvin: CORONA_K },
  { id: 'clusterLow', label: 'Cluster gas, low end', kelvin: CLUSTER_RANGE_K.min },
  { id: 'cluster', label: 'Cluster gas', kelvin: CLUSTER_GAS_K },
  { id: 'clusterHigh', label: 'Cluster gas, high end', kelvin: CLUSTER_RANGE_K.max },
]

export interface TemperatureReadout {
  energyKeV: number
  wavelengthNm: number
  place: BandPlace
  /** The temperature at which kT equals the band's lower and upper edge. */
  bandLowK: number
  bandHighK: number
}

/** What a trial gas temperature gives: the typical photon energy, its wavelength, and where it falls against Chandra's band. */
export function temperatureReadout(kelvin: number): TemperatureReadout {
  const energyKeV = thermalEnergyKeV(kelvin)
  const band = bandKelvin()
  return { energyKeV, wavelengthNm: wavelengthNmFromKeV(energyKeV), place: bandPlace(energyKeV), bandLowK: band.min, bandHighK: band.max }
}

export interface ShellReadout {
  radiusM: number
  angleDeg: number
  headOnRatio: number
  /** The id of the real shell whose width this is (to within half a centimetre), or null for an imagined width. */
  realShellId: ShellId | null
}

/** What a trial shell width gives: its radius, its grazing angle and how many times shallower than head-on that is. */
export function shellReadout(widthM: number): ShellReadout {
  const radiusM = widthM / 2
  const angleDeg = grazingAngleDeg(radiusM)
  const real = SHELLS.find((s) => Math.abs(s.diameterM - widthM) < 0.005)
  return { radiusM, angleDeg, headOnRatio: shallowerThanHeadOn(angleDeg), realShellId: real ? real.id : null }
}

/** The angle, in degrees, between the optical axis and the ray that leaves a shell of the given radius for the focus: r / f radians, which is four times the grazing angle. Used to draw Drawing B's rays. */
export function exitAngleDeg(radiusM: number, focalLengthM: number = FOCAL_LENGTH_M): number {
  return ((radiusM / focalLengthM) * 180) / Math.PI
}

// ---- Part 3: the check-up and the trial-values comparison ----

/** The Chandra X-ray Center's pages: "twenty-five times sharper than the best previous X-ray telescope". Stated, not worked out; the page does not say which telescope it compares with. */
export const HARVARD_SHARPER_TIMES = 25
/** NASA's Chandra page: "eight-times greater resolution" than any previous X-ray telescope. Stated, not worked out; the page does not say which telescope it compares with. */
export const NASA_SHARPER_TIMES = 8

export interface BandRow {
  id: 'cluster' | 'clusterLow' | 'clusterHigh' | 'corona'
  kelvin: number
  energyKeV: number
  place: BandPlace
  /** The energy as a multiple of the band's lower edge, and of its upper edge. */
  ratioToLow: number
  ratioToHigh: number
}

/** Table 1's first rows: each real gas temperature, its typical photon energy and where it falls against Chandra's band. */
export function bandRows(): BandRow[] {
  const row = (id: BandRow['id'], kelvin: number): BandRow => {
    const energyKeV = thermalEnergyKeV(kelvin)
    return { id, kelvin, energyKeV, place: bandPlace(energyKeV), ratioToLow: energyKeV / BAND_KEV.min, ratioToHigh: energyKeV / BAND_KEV.max }
  }
  return [row('cluster', CLUSTER_GAS_K), row('clusterLow', CLUSTER_RANGE_K.min), row('clusterHigh', CLUSTER_RANGE_K.max), row('corona', CORONA_K)]
}

export interface CheckUpRow {
  id: 'vsVisible' | 'angleVsHeadOn' | 'angleVsConeLow' | 'angleVsConeHigh' | 'sharpComparisons'
  value: number
  reference: number
  /** The first against the second, in words: "the same", "more" or "less" (no cut-off). */
  comparison: Comparison
  /** value / reference. */
  ratio: number
}

/** The rest of Table 1: each number worked out here (or stated) set beside the number it is compared with, with "more", "less" or "the same" and the ratio. Every number is this module's. */
export function checkUp(): CheckUpRow[] {
  const n = chandraNumbers()
  const [coneLow, coneHigh] = coneCheckDeg(1)
  const row = (id: CheckUpRow['id'], value: number, reference: number): CheckUpRow => ({ id, value, reference, comparison: compareValues(value, reference), ratio: value / reference })
  return [
    row('vsVisible', n.clusterEnergyKeV, visibleLightEnergyKeV()),
    row('angleVsHeadOn', n.outerShellAngleDeg, 90),
    row('angleVsConeLow', n.outerShellAngleDeg, coneLow),
    row('angleVsConeHigh', n.outerShellAngleDeg, coneHigh),
    row('sharpComparisons', HARVARD_SHARPER_TIMES, NASA_SHARPER_TIMES),
  ]
}

export interface TrialValue {
  value: number
  /** The starting value, the one the pictures above use. */
  start: number
  comparison: Comparison
  ratio: number
}

export interface TrialComparison {
  energy: TrialValue
  wavelength: TrialValue
  angle: TrialValue
  headOnRatio: TrialValue
  place: BandPlace
  startPlace: BandPlace
  /** True when both settings are on their starting values, so that every row reads "the same". */
  allStart: boolean
}

/** Table 2 (it follows the learner's trial values): each trial number beside its starting value, with "more", "less" or "the same". At the starting values every row reads "the same". */
export function trialComparison(temperatureK: number, widthM: number): TrialComparison {
  const t = temperatureReadout(temperatureK)
  const t0 = temperatureReadout(PART_TWO_DEFAULTS.temperatureK)
  const s = shellReadout(widthM)
  const s0 = shellReadout(PART_TWO_DEFAULTS.shellWidthM)
  const v = (value: number, start: number): TrialValue => ({ value, start, comparison: compareValues(value, start), ratio: value / start })
  const energy = v(t.energyKeV, t0.energyKeV)
  const wavelength = v(t.wavelengthNm, t0.wavelengthNm)
  const angle = v(s.angleDeg, s0.angleDeg)
  const headOnRatio = v(s.headOnRatio, s0.headOnRatio)
  return { energy, wavelength, angle, headOnRatio, place: t.place, startPlace: t0.place, allStart: energy.comparison === 'the same' && angle.comparison === 'the same' }
}

// ---- "How Chandra works": the numbers in the introduction's step-by-step block (owner approved 2026-12-21) ----
// From the Chandra X-ray Center's "Chandra Spacecraft" (revised 3 December 2026), "Science Instruments" (revised 4 October 2025) and "The Chandra X-ray Center" pages, and NASA's Chandra Proposers' Observatory
// Guide, chapters 5 and 6, read 2026-12-21 through a summarising tool. Nothing here gives either prediction's answer: the cameras' and gratings' energy ranges are left out on purpose (CLAUDE.md §12).
export const CHANDRA_WORKS = {
  sunshadeDegreesFromSun: 45, // the sunshade door lets Chandra "point as close as 45 degrees to the Sun"
  focalSpotNote: 'about half as wide as a human hair', // Science Instruments page
  hrcTubes: 69_000_000, // "69 million tiny lead-oxide glass tubes" in each of two plates
  hrcElectronCloud: 30_000_000, // "a cloud of thirty million electrons"
  electronVoltsPerElectron: 3.7, // POG chapter 6: "one electron-hole pair for each 3.7 eV of energy absorbed"
  ditherAcisArcsec: 16, // POG chapter 5: default dither amplitude 16 arcsec for ACIS (20 for HRC)
  downlinkEveryHours: 8,
  archiveAfterYears: 1, // "After one year following observation, all processed data are placed in a public archive"
  exampleXrayKeV: 1, // the page's own example: a neutral 1 keV X-ray, not the gas in Prediction 1
} as const

/** How many electrons an X-ray of the given energy (keV) frees in an ACIS chip: its energy in eV divided by 3.7. */
export function electronsFreed(energyKeV: number): number {
  return (energyKeV * 1000) / CHANDRA_WORKS.electronVoltsPerElectron
}

// ---- The field guide's numbers (step 7, owner approved 2026-12-21) ----
// Cassiopeia A (the Chandra X-ray Center's 2006 page, read 2026-12-21): the picture's colour code, "Energy (Red: 0.5-1.5 keV; Green: 1.5-2.5; Blue 4.0-6.0)". The gap from 2.5 to 4.0 keV has no colour in the picture.
export const CASA_COLOUR_BANDS = [
  { colour: 'red', minKeV: 0.5, maxKeV: 1.5 },
  { colour: 'green', minKeV: 1.5, maxKeV: 2.5 },
  { colour: 'blue', minKeV: 4.0, maxKeV: 6.0 },
] as const

export type CasaColour = 'red' | 'green' | 'blue' | 'gap' | 'outside'

/** Which colour of the Cassiopeia A picture a photon of the given energy would be drawn in: red, green or blue, "gap" between green and blue (2.5 to 4.0 keV, which the picture leaves out) or "outside" the picture's range. A band's edges count as inside; where red and green meet (1.5) it is red. */
export function casaColour(energyKeV: number): CasaColour {
  for (const b of CASA_COLOUR_BANDS) if (energyKeV >= b.minKeV && energyKeV <= b.maxKeV) return b.colour
  if (energyKeV > 2.5 && energyKeV < 4.0) return 'gap'
  return 'outside'
}

/** Facts from the Chandra X-ray Center's and NASA's pages that the guide quotes, with the date or page each is as of. Read 2026-12-21 through a summarising tool. */
export const CHANDRA_GUIDE = {
  casa: { distanceLightYears: 11_000, exposureText: '11 days and 14 hours', observations: 9, year: 2004, ageYearsAsOfJan2024: 340 },
  perseus: { exposureHours: 53, distanceMillionLightYears: 250, cavityWidthThousandLightYears: 50, octavesBelowMiddleC: 57 },
  abell2142: { acrossMillionLightYears: 6, temperaturesMillionDegrees: [50, 70, 100] as const, observationDate: '20 August 1999' },
  story: { proposedYear: 1976, observationsAsOfJul2024: 25_000, papersAsOfJul2024: 10_000, phdsAsOfJul2024: 700, approvedShareOfRequests: 0.2 },
  blackHolePair: { separationLightYears: 570, universeAgeBillionYears: 2, minMassSuns: 10_000_000, releaseDate: '9 December 2026' },
  youngSun: { star: 'HD 61005, the “Moth”', distanceLightYears: 120, ageMillionYears: 100, bubbleWidthAu: 200, releaseDate: '23 February 2026' },
} as const

