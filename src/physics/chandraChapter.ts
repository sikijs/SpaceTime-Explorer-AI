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

