// Models the orbital energy an inspiraling pair loses as it radiates a gravitational wave —
// the cause behind the chirp gravitationalWaveChirpExperiment.ts shows as an observed effect.
// Reuses that experiment's chirpRunFor (mergerTime, cutoffTime) and progress fraction `s`
// unchanged; the only new physics is a simple, explicitly-labeled toy formula for how orbital
// energy decreases over the same run, not the real post-Newtonian energy-flux equations (see
// this experiment's specification, "Physics Model").
import { chirpRunFor, PART1_MASS } from './gravitationalWaveChirpExperiment'

const BASE_ORBITAL_ENERGY = 1
const REFERENCE_MASS = 1 // matches gravitationalWaveChirpExperiment.ts's own REFERENCE_MASS

export interface OrbitalEnergyState {
  time: number
  totalOrbitalEnergy: number
  remainingOrbitalEnergy: number
  radiatedEnergy: number
}

function validateMass(mass: number): void {
  if (!(mass > 0)) {
    throw new RangeError('Mass must be greater than 0')
  }
}

export function orbitalEnergyStateAt(time: number, mass: number): OrbitalEnergyState {
  validateMass(mass)
  if (time < 0) {
    throw new RangeError('Time must be non-negative')
  }

  // mergerTime/cutoffTime depend only on mass; baseFrequency/baseAmplitude are chirpRunFor's
  // own inputs and are irrelevant here, so dummy positive values are passed to satisfy validation.
  const { mergerTime, cutoffTime } = chirpRunFor(mass, 1, 1)
  if (time > cutoffTime) {
    throw new RangeError('Time must not exceed the run\'s cutoffTime')
  }

  const totalOrbitalEnergy = BASE_ORBITAL_ENERGY * (mass / REFERENCE_MASS)
  const s = time / mergerTime
  const remainingOrbitalEnergy = totalOrbitalEnergy * (1 - s)
  const radiatedEnergy = totalOrbitalEnergy - remainingOrbitalEnergy

  return { time, totalOrbitalEnergy, remainingOrbitalEnergy, radiatedEnergy }
}

// ---------------------------------------------------------------------------------------------
// Audit update (docs/audit/gravitational-waves/03-draft-wording.md, Step 3): every number the new
// pictures, Table 1 and the tutor show comes from here (CLAUDE.md §9). The physics above is
// unchanged; these functions only read it.
// ---------------------------------------------------------------------------------------------

// Part 1 runs the same made-up mass as "The Chirp", so the learner sees the chirp they already know.
export const ENERGY_PART1_MASS = PART1_MASS

// The energy graph's side axis runs from 0 to this multiple of the run's own starting energy, so a
// line that goes up from the start has room above it. Each run is still drawn to its own start.
export const ENERGY_GRAPH_HEADROOM = 1.25

export type EnergyChoice = 'increases' | 'decreases' | 'stays-the-same'

export interface EnergyRunSummary {
  mass: number
  startEnergy: number
  // The time to the merger (1 ÷ mass) and the run's final moment (0.9 of it).
  mergerTime: number
  cutoffTime: number
  finalRemainingEnergy: number
  finalRadiatedEnergy: number
  // The share of the starting energy still left at the final moment (the same for every mass).
  shareLeft: number
  // The top of the graph's side axis, in energy units.
  graphTop: number
}

export function energyRunSummary(mass: number): EnergyRunSummary {
  validateMass(mass)
  const { mergerTime, cutoffTime } = chirpRunFor(mass, 1, 1)
  const end = orbitalEnergyStateAt(cutoffTime, mass)
  return {
    mass,
    startEnergy: end.totalOrbitalEnergy,
    mergerTime,
    cutoffTime,
    finalRemainingEnergy: end.remainingOrbitalEnergy,
    finalRadiatedEnergy: end.radiatedEnergy,
    shareLeft: end.remainingOrbitalEnergy / end.totalOrbitalEnergy,
    graphTop: ENERGY_GRAPH_HEADROOM * end.totalOrbitalEnergy,
  }
}

// The white guess mark's end height, as a multiple of the starting energy. It is a marker for the
// direction of the choice, not a size: fixed steps of 20 percent, not the real fall and not how
// much the learner expects.
export function energyGuessEndFraction(choice: EnergyChoice): number {
  return choice === 'increases' ? 1.2 : choice === 'decreases' ? 0.8 : 1
}

// The real answer, computed from the model (not typed in), for the results and the tutor only.
export function energyOutcome(mass: number = ENERGY_PART1_MASS): EnergyChoice {
  const { startEnergy, finalRemainingEnergy } = energyRunSummary(mass)
  return finalRemainingEnergy > startEnergy ? 'increases' : finalRemainingEnergy < startEnergy ? 'decreases' : 'stays-the-same'
}

export const energyGuessMatches = (choice: EnergyChoice): boolean => choice === energyOutcome()

// GW150914, from the discovery paper's abstract (arXiv 1602.03837, read 2026-11-07): initial masses
// 36 and 29 solar masses, final mass 62, "3.0 (+0.5/-0.5) solar masses c²" radiated (90 percent
// credible intervals). The same figures are in the LIGO Scientific Collaboration's science summary.
export const REAL_GW150914_ENERGY = {
  initialSolarMasses: [36, 29],
  finalSolarMasses: 62,
  radiatedSolarMasses: 3.0,
} as const

// ---------------------------------------------------------------------------------------------
// The added-detail pass (docs/audit/gravitational-waves/03-enrichment-draft-wording.md, approved 2026-11-29).
// From the discovery paper (arXiv 1602.03837, body read 2026-11-29 through a decoded copy): "The estimated total energy radiated in
// gravitational waves is 3.0 M⊙c²" and "a peak gravitational-wave luminosity of 3.6 × 10⁵⁶ erg/s, equivalent to 200 M⊙c²/s". LIGO's
// science summary: three Suns is "nearly six million trillion trillion kilograms". The discovery of the binary pulsar by Hulse and
// Taylor in 1974 is from LIGO Lab's "What are Gravitational Waves?"; the detection year is 2015. The joule figure and the time at the
// peak rate are this page's own arithmetic, not stated in the paper.
// ---------------------------------------------------------------------------------------------
export const SPEED_OF_LIGHT = 299_792_458
const ERG_IN_JOULES = 1e-7

export interface RadiatedEnergyFacts {
  radiatedSolarMasses: number
  radiatedMassKg: number
  sunMassKg: number
  speedOfLight: number
  energyJoules: number
  peakErgPerSecond: number
  peakWatts: number
  peakSolarMassesPerSecond: number
  // The peak rate in watts, recomputed from 200 Suns' worth of mass per second, as a check on the paper's two ways of giving it.
  peakWattsFromSuns: number
  secondsAtPeakRate: number
  hulseTaylorYear: number
  detectionYear: number
  yearsBetween: number
}

export function radiatedEnergyFacts(): RadiatedEnergyFacts {
  const radiatedSolarMasses = REAL_GW150914_ENERGY.radiatedSolarMasses
  const radiatedMassKg = 5.97e30
  const sunMassKg = radiatedMassKg / radiatedSolarMasses
  const peakErgPerSecond = 3.6e56
  const peakSolarMassesPerSecond = 200
  const hulseTaylorYear = 1974
  const detectionYear = 2015
  return {
    radiatedSolarMasses,
    radiatedMassKg,
    sunMassKg,
    speedOfLight: SPEED_OF_LIGHT,
    energyJoules: radiatedMassKg * SPEED_OF_LIGHT ** 2,
    peakErgPerSecond,
    peakWatts: peakErgPerSecond * ERG_IN_JOULES,
    peakSolarMassesPerSecond,
    peakWattsFromSuns: peakSolarMassesPerSecond * sunMassKg * SPEED_OF_LIGHT ** 2,
    secondsAtPeakRate: radiatedSolarMasses / peakSolarMassesPerSecond,
    hulseTaylorYear,
    detectionYear,
    yearsBetween: detectionYear - hulseTaylorYear,
  }
}

// ---------------------------------------------------------------------------------------------
// The field guide (Step 10, 14 December 2026; docs/audit/gravitational-waves/03-fieldguide-draft-wording.md, owner's "all defaults").
// Published numbers are as the pages print them (read 14 December 2026): NASA Goddard, Cosmic Times 1993 (online edition and educator
// guide) and Weisberg and Huang 2016 (arXiv 1606.02744, abstract). Everything computed from them is this page's own arithmetic and
// no energy-flux equation is used (the specification's "Not introduced" list).
// ---------------------------------------------------------------------------------------------
export const PULSAR_PAIR_FACTS = {
  name: 'PSR B1913+16',
  discoveredYear: 1974,
  periodHours: 7.75, // NASA educator guide; the online edition rounds to "every eight hours"
  semiMajorAxisKm: 500_000, // NASA educator guide; the online edition says "about a million miles apart"
  shrinkMillimetresPerOrbit: 3.1, // NASA educator guide ("3.1 mm each orbit"); the online edition says "about three millimeters"
  periodShrinkMicrosecondsPerYear: 75, // NASA online edition
  agreementIn1993Percent: 0.3, // "within 0.3 percent", after 18 years
  yearsOfTimingIn1993: 18,
  millionYearsToMerge: 300, // NASA, 1993: an old figure
  nobelYear: 1993,
  // Weisberg and Huang 2016, abstract
  pulsarSolarMasses: 1.438,
  companionSolarMasses: 1.39,
  measurements2016: 9257,
  yearsOfTiming2016: 35,
  decayRatio: 0.9983,
  decayRatioUncertainty: 0.0016,
} as const

export interface PulsarShrinkNumbers {
  periodSeconds: number
  orbitsPerYear: number
  metresShrunkPerYear: number
  // 3.1 mm as a fraction of the orbit's 500,000 km.
  fractionOfOrbitPerOrbit: number
  // 75 microseconds as a fraction of one orbit's period.
  periodFractionPerYear: number
  totalSolarMasses: number
  // How far the 2016 ratio is from 1, and its stated uncertainty, both in percent.
  ratioOffsetPercent: number
  ratioUncertaintyPercent: number
}

export function pulsarShrinkNumbers(): PulsarShrinkNumbers {
  const f = PULSAR_PAIR_FACTS
  const periodSeconds = f.periodHours * 3600
  const orbitsPerYear = (365.25 * 24) / f.periodHours
  return {
    periodSeconds,
    orbitsPerYear,
    metresShrunkPerYear: (f.shrinkMillimetresPerOrbit / 1000) * orbitsPerYear,
    fractionOfOrbitPerOrbit: f.shrinkMillimetresPerOrbit / 1000 / (f.semiMajorAxisKm * 1000),
    periodFractionPerYear: (f.periodShrinkMicrosecondsPerYear * 1e-6) / periodSeconds,
    totalSolarMasses: f.pulsarSolarMasses + f.companionSolarMasses,
    ratioOffsetPercent: Math.abs(1 - f.decayRatio) * 100,
    ratioUncertaintyPercent: f.decayRatioUncertainty * 100,
  }
}

export interface Gw150914Bookkeeping {
  beforeSolarMasses: number
  afterSolarMasses: number
  missingSolarMasses: number
  radiatedSolarMasses: number
  // The share of the "before" total that left as waves, in percent, and the same as "one part in N".
  sharePercent: number
  onePartIn: number
}

export function gw150914Bookkeeping(): Gw150914Bookkeeping {
  const r = REAL_GW150914_ENERGY
  const beforeSolarMasses = r.initialSolarMasses[0] + r.initialSolarMasses[1]
  const missingSolarMasses = beforeSolarMasses - r.finalSolarMasses
  return {
    beforeSolarMasses,
    afterSolarMasses: r.finalSolarMasses,
    missingSolarMasses,
    radiatedSolarMasses: r.radiatedSolarMasses,
    sharePercent: (r.radiatedSolarMasses / beforeSolarMasses) * 100,
    onePartIn: beforeSolarMasses / r.radiatedSolarMasses,
  }
}

// The two bars of the guide's picture, as fractions of its axis (0 to ENERGY_BAR_AXIS_MAX Suns), left edge to right edge.
export const ENERGY_BAR_AXIS_MAX = 70

export interface EnergyBarSegment {
  label: string
  solarMasses: number
  start: number
  end: number
}

export function energyBars(): { before: EnergyBarSegment[]; after: EnergyBarSegment[] } {
  const g = gw150914Bookkeeping()
  const [m1, m2] = REAL_GW150914_ENERGY.initialSolarMasses
  const seg = (label: string, solarMasses: number, from: number): EnergyBarSegment => ({
    label,
    solarMasses,
    start: from / ENERGY_BAR_AXIS_MAX,
    end: (from + solarMasses) / ENERGY_BAR_AXIS_MAX,
  })
  return {
    before: [seg('first black hole', m1, 0), seg('second black hole', m2, m1)],
    after: [seg('final black hole', g.afterSolarMasses, 0), seg('left as gravitational waves', g.radiatedSolarMasses, g.afterSolarMasses)],
  }
}
