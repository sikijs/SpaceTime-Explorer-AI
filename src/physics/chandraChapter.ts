// Our Eyes in Space, Chapter 2 (Chandra): the physics model (docs/experiments/our-eyes-in-space/chapter-02-chandra.md). No React, no browser (CLAUDE.md §9).
// Two ideas: hot gas gives off photons of about kT (a rule of thumb, computed here and labelled as this page's own: no official page states it), and X-rays meet Chandra's nested mirrors at a glancing angle
// that follows from each shell's width and the focal length (the usual rule for this kind of mirror, angle about r / 4f: an approximation, cross-checked against the published exit-cone angles).
// Sources, read 2026-12-21 (chapter-02-source-check.md): CXC specifications and "Telescope System"; the Chandra Proposers' Observatory Guide, chapter 4 and chapter 3; CXC pages on clusters, "Another form of
// light" and the Sun's corona; NIST CODATA 2022 for the Boltzmann constant.

import { ARCSEC_PER_RADIAN, compareValues, nearestChoiceId, widthAtDistanceMm, type Comparison } from './hubbleChapter'
import { energyToWavelengthM } from './whyGoToSpace'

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
