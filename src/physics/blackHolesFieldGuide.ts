// The numbers for the Black Holes group's own field guide ("The Black Holes field guide: one mass, eleven chapters", Step 10, 2026-12-18), shown after the
// closing synthesis. No new physics and no new constants of the group's own: every figure is read from an earlier experiment's export (as the closing synthesis's
// figures are), here for a black hole of any chosen mass, so that one slider shows what each chapter says for it. A test checks the scaling laws (how each quantity
// changes with the mass) against the modules' own functions.

import { horizonRadiusKm } from './blackHoleSizeExperiment'
import { exactSlowingFactor } from './timeNearBlackHoleExperiment'
import { LAST_SAFE_ORBIT_IN_HORIZON_RADII } from './orbitsNearBlackHoleExperiment'
import { CRITICAL_AIM_IN_HORIZON_RADII } from './lightNearBlackHoleExperiment'
import { stretchInG, travelerClockSteps } from './fallingInExperiment'
import { PART_ONE_SPIN, energyReleasedFraction } from './spinningBlackHoleExperiment'
import { coreOutcome } from './blackHoleFormationExperiment'
import type { CoreOutcome } from './blackHoleFormationExperiment'
import { SUN_MASS_KG, hawkingTemperatureKelvin, lifetimeYears, massDirection } from './hawkingRadiationExperiment'
import type { MassDirection } from './hawkingRadiationExperiment'
import { THREE_C_273_LUMINOSITY_SOLAR, infallMassPerYearSolar } from './quasarBrightness'
import { REAL_SPEED_OF_LIGHT_KM_PER_S } from './hubblesLawExperiment'

// The fall of Black Holes 5's Part 1 starts at 10 horizon radii; the clock comparison of Black Holes 2 is at 2.
export const FALL_START_IN_HORIZON_RADII = 10
export const CLOCK_COMPARISON_IN_HORIZON_RADII = 2

// The slider: the mass as a power of ten of a Sun, from the lowest mass on Black Holes 9's ladder where a black hole is sure (3 Suns) to above M87*.
export const GUIDE_SLIDER = { minExponent: Math.log10(3), maxExponent: 10, step: 0.05, startExponent: 1 }
// The reference black hole for the scaling chart: the stellar black hole of Black Holes 1 to 8.
export const REFERENCE_MASS_SOLAR = 10

export interface MassSnapshot {
  massSolarMasses: number
  // These change with the mass:
  horizonRadiusKm: number // Black Holes 1
  lastSafeOrbitKm: number // Black Holes 3
  captureCircleKm: number // Black Holes 4: the critical aim distance
  stretchAtHorizonInG: number // Black Holes 5: across the traveler's 2 meters
  fallSecondsFrom10Radii: number // Black Holes 5: the traveler's own clock, from rest at 10 horizon radii
  formation: CoreOutcome // Black Holes 9
  temperatureKelvin: number // Black Holes 10
  lifetimeYears: number // Black Holes 10
  direction: MassDirection // Black Holes 10: gains or loses mass in today's background
  // These do not (distances counted in horizon radii):
  clockFactorAt2Radii: number // Black Holes 2 (also the factor behind Black Holes 6 and 7)
  lastSafeOrbitRadii: number // Black Holes 3
  captureCircleRadii: number // Black Holes 4
  energyNoSpin: number // Black Holes 8
  energyAtSpin: number // Black Holes 8, at Black Holes 8's Part 1 spin
  spin: number
  quasarFuelSolarPerYear: number // Black Holes 11: for 3C 273's light, no spin
}

export function massSnapshot(massSolarMasses: number): MassSnapshot {
  if (!Number.isFinite(massSolarMasses) || !(massSolarMasses > 0)) throw new RangeError('The mass must be a positive, finite number of Suns.')
  const horizonKm = horizonRadiusKm(massSolarMasses)
  const lightTimeSeconds = horizonKm / REAL_SPEED_OF_LIGHT_KM_PER_S
  const massKg = massSolarMasses * SUN_MASS_KG
  return {
    massSolarMasses,
    horizonRadiusKm: horizonKm,
    lastSafeOrbitKm: LAST_SAFE_ORBIT_IN_HORIZON_RADII * horizonKm,
    captureCircleKm: CRITICAL_AIM_IN_HORIZON_RADII * horizonKm,
    stretchAtHorizonInG: stretchInG(massSolarMasses, 1),
    fallSecondsFrom10Radii: travelerClockSteps(FALL_START_IN_HORIZON_RADII).clockAtHorizon * lightTimeSeconds,
    formation: coreOutcome(massSolarMasses),
    temperatureKelvin: hawkingTemperatureKelvin(massKg),
    lifetimeYears: lifetimeYears(massKg),
    direction: massDirection(massKg),
    clockFactorAt2Radii: exactSlowingFactor(CLOCK_COMPARISON_IN_HORIZON_RADII),
    lastSafeOrbitRadii: LAST_SAFE_ORBIT_IN_HORIZON_RADII,
    captureCircleRadii: CRITICAL_AIM_IN_HORIZON_RADII,
    energyNoSpin: energyReleasedFraction(0, 'with'),
    energyAtSpin: energyReleasedFraction(PART_ONE_SPIN, 'with'),
    spin: PART_ONE_SPIN,
    quasarFuelSolarPerYear: infallMassPerYearSolar(THREE_C_273_LUMINOSITY_SOLAR, 0),
  }
}

// How each quantity that changes with the mass compares with its value for the reference black hole (10 Suns): the chart's four lines. The things that do not change
// with the mass are the same on every line of the chart's flat bar.
export interface RelativeToReference {
  horizonRadius: number
  stretchAtHorizon: number
  temperature: number
  lifetime: number
}
export function relativeToReference(massSolarMasses: number): RelativeToReference {
  const a = massSnapshot(massSolarMasses)
  const r = massSnapshot(REFERENCE_MASS_SOLAR)
  return {
    horizonRadius: a.horizonRadiusKm / r.horizonRadiusKm,
    stretchAtHorizon: a.stretchAtHorizonInG / r.stretchAtHorizonInG,
    temperature: a.temperatureKelvin / r.temperatureKelvin,
    lifetime: a.lifetimeYears / r.lifetimeYears,
  }
}
// The exponent n in "changes as mass^n", read from the modules by comparing a black hole of 10 Suns with one of 100 Suns.
export function scalingExponents(): RelativeToReference {
  const r = relativeToReference(10 * REFERENCE_MASS_SOLAR)
  return {
    horizonRadius: Math.log10(r.horizonRadius),
    stretchAtHorizon: Math.log10(r.stretchAtHorizon),
    temperature: Math.log10(r.temperature),
    lifetime: Math.log10(r.lifetime),
  }
}

// Real black holes and the page's three, for the table and the chart's markers. Masses as the earlier chapters use them.
export interface GuideObject {
  id: 'stellar' | 'gaia-bh3' | 'gw231123' | 'sgr-a-star' | 'm87'
  label: string
  massSolarMasses: number
  source: string
}
export const GUIDE_OBJECTS: GuideObject[] = [
  { id: 'stellar', label: 'A 10-Sun black hole', massSolarMasses: 10, source: 'Black Holes 1' },
  { id: 'gaia-bh3', label: 'Gaia BH3', massSolarMasses: 33, source: 'ESO eso2408 (Black Holes 4, 9)' },
  { id: 'gw231123', label: 'GW231123, the heavier of the pair', massSolarMasses: 137, source: 'the GW231123 paper (Black Holes 8)' },
  { id: 'sgr-a-star', label: 'Sagittarius A*', massSolarMasses: 4.3e6, source: 'Black Holes 1' },
  { id: 'm87', label: 'M87*', massSolarMasses: 6.5e9, source: 'Black Holes 1' },
]
export function objectSnapshots() {
  return GUIDE_OBJECTS.map((object) => ({ object, snapshot: massSnapshot(object.massSolarMasses) }))
}

export function trialSnapshot(massExponent: number): MassSnapshot {
  const s = GUIDE_SLIDER
  if (!(massExponent >= s.minExponent - 1e-9 && massExponent <= s.maxExponent + 1e-9)) throw new RangeError('The mass slider is outside its range.')
  return massSnapshot(10 ** massExponent)
}
