// No new physical formula. Maps two real, named gravitational-wave detections onto
// gravitationalWaveChirpExperiment.ts's and gravitationalWaveEnergyExperiment.ts's existing
// dimensionless mass scale (0.2-6, from blackHoleExperiment.ts), as a presentation choice, not a
// physical calculation. See this experiment's specification, "Physics Model" and "Decisions
// Confirmed" items 5-7.
//
// Audit update (2026-11-07, docs/audit/gravitational-waves/04-draft-wording.md, section 11): the
// functions below the presets table compute every number the comparison picture, Table 1, the
// guess mark and the tutor show, from the existing chirp and energy modules. They add no physics.

import { chirpRunSummary, realInspiralFacts } from './gravitationalWaveChirpExperiment'
import { energyRunSummary } from './gravitationalWaveEnergyExperiment'

export interface RealEventPreset {
  id: 'gw150914' | 'gw170817'
  label: string
  realDescription: string
  toyMass: number
  hadLightCounterpart: boolean
}

export const REAL_EVENT_PRESETS: RealEventPreset[] = [
  {
    id: 'gw150914',
    label: 'GW150914 (two black holes)',
    realDescription:
      'Detected 14 September 2015 — the first gravitational wave ever observed. Two black holes of about 36 and 29 times the mass of our Sun merged into one of about 62 Suns, about 1.3 billion light-years away.',
    toyMass: 5.5,
    // A confirmed light counterpart. Fermi reported a weak flash 0.4 s after GW150914 that was never
    // confirmed (see FERMI_GW150914_REPORT), so this stays false.
    hadLightCounterpart: false,
  },
  {
    id: 'gw170817',
    label: 'GW170817 (two neutron stars)',
    realDescription:
      'Detected 17 August 2017 — also seen in light. Two neutron stars with a combined mass of about 2.7 Suns, each between about 1.2 and 1.6 Suns, merged about 130 million light-years away. A burst of gamma rays reached telescopes about 1.7 seconds after the gravitational wave.',
    toyMass: 0.3,
    hadLightCounterpart: true,
  },
]

// ---- Numbers for the comparison picture, Table 1, the guess mark and the tutor ----

export interface EventRunSummary {
  mass: number
  // The time to the final moment: the length of the run.
  runTime: number
  startPitch: number
  finalPitch: number
  // The wave's loudness (amplitude) at the start and at the final moment.
  startLoudness: number
  finalLoudness: number
  swings: number
  finalStrain: number
  finalArmXLength: number
  finalArmYLength: number
  startEnergy: number
  finalEnergyLeft: number
  finalEnergyRadiated: number
  shareLeft: number
}

// One run's numbers at any toy mass: the two events' masses (Part 1) or the learner's own (Part 2).
export function eventRunSummary(mass: number): EventRunSummary {
  const chirp = chirpRunSummary(mass)
  const energy = energyRunSummary(mass)
  return {
    mass,
    runTime: chirp.cutoffTime,
    startPitch: chirp.startFrequency,
    finalPitch: chirp.endFrequency,
    startLoudness: chirp.startAmplitude,
    finalLoudness: chirp.endAmplitude,
    swings: chirp.swings,
    finalStrain: chirp.finalStrain,
    finalArmXLength: chirp.finalArmXLength,
    finalArmYLength: chirp.finalArmYLength,
    startEnergy: energy.startEnergy,
    finalEnergyLeft: energy.finalRemainingEnergy,
    finalEnergyRadiated: energy.finalRadiatedEnergy,
    shareLeft: energy.shareLeft,
  }
}

export function eventPresetSummary(id: RealEventPreset['id']): EventRunSummary {
  const preset = REAL_EVENT_PRESETS.find((candidate) => candidate.id === id)
  if (!preset) {
    throw new Error(`Unknown event preset ${id}`)
  }
  return eventRunSummary(preset.toyMass)
}

export interface EventComparison {
  blackHoles: EventRunSummary
  neutronStars: EventRunSummary
  // Each ratio is the larger number divided by the smaller; "blackHoles larger" for all but
  // runTime, where the neutron stars' run is the longer one.
  ratios: {
    mass: number
    finalLoudness: number
    runTime: number
    startEnergy: number
    finalEnergyLeft: number
    finalEnergyRadiated: number
  }
}

export function eventComparison(): EventComparison {
  const blackHoles = eventPresetSummary('gw150914')
  const neutronStars = eventPresetSummary('gw170817')
  return {
    blackHoles,
    neutronStars,
    ratios: {
      mass: blackHoles.mass / neutronStars.mass,
      finalLoudness: blackHoles.finalLoudness / neutronStars.finalLoudness,
      runTime: neutronStars.runTime / blackHoles.runTime,
      startEnergy: blackHoles.startEnergy / neutronStars.startEnergy,
      finalEnergyLeft: blackHoles.finalEnergyLeft / neutronStars.finalEnergyLeft,
      finalEnergyRadiated: blackHoles.finalEnergyRadiated / neutronStars.finalEnergyRadiated,
    },
  }
}

// ---- The learner's guess: "which event produced the louder, faster-rising chirp?" ----
export type LouderChoice = 'black-holes' | 'neutron-stars' | 'same'

// Which row of the comparison picture the white mark sits against: an event's row, or both rows
// joined (for "the same", where the mark is only a marker and has no size of its own).
export type LouderMarker = 'gw150914' | 'gw170817' | 'both'

export function louderGuessMarker(choice: LouderChoice): LouderMarker {
  if (choice === 'black-holes') return 'gw150914'
  if (choice === 'neutron-stars') return 'gw170817'
  return 'both'
}

const SAME_TOLERANCE = 1e-9

// The real answer, computed from the model (it replaces the component's ACTUAL_LOUDER constant): an
// event "produced the louder, faster-rising chirp" if its final loudness is larger and its run is
// shorter. If neither event wins on both, or they are equal, the answer is "the same".
export function louderOutcome(): LouderChoice {
  const { blackHoles, neutronStars } = eventComparison()
  const louderBlackHoles = blackHoles.finalLoudness > neutronStars.finalLoudness * (1 + SAME_TOLERANCE)
  const fasterBlackHoles = blackHoles.runTime < neutronStars.runTime * (1 - SAME_TOLERANCE)
  const louderNeutronStars = neutronStars.finalLoudness > blackHoles.finalLoudness * (1 + SAME_TOLERANCE)
  const fasterNeutronStars = neutronStars.runTime < blackHoles.runTime * (1 - SAME_TOLERANCE)
  if (louderBlackHoles && fasterBlackHoles) return 'black-holes'
  if (louderNeutronStars && fasterNeutronStars) return 'neutron-stars'
  return 'same'
}

export const louderGuessMatches = (choice: LouderChoice): boolean => choice === louderOutcome()

// ---- Facts about the real events (Table 2). Not results of this page's calculation. ----
// Each figure is from the source named beside it, read on 2026-11-07 (abstracts of the papers; LIGO and
// NASA pages through a summariser). The light-year figures are LIGO's and NASA's own roundings of
// the papers' distances in megaparsecs.
export const REAL_EVENT_FACTS = {
  gw150914: {
    date: '14 September 2015',
    blackHoleSolarMasses: [36, 29],
    finalSolarMass: 62,
    radiatedSolarMasses: 3.0,
    distanceMegaparsecs: 410,
    distanceLightYearsText: 'about 1.3 billion',
    source: 'arXiv 1602.03837 (masses, energy, distance in megaparsecs); LIGO Caltech, "What are gravitational waves?" (1.3 billion light-years)',
  },
  gw170817: {
    date: '17 August 2017',
    totalSolarMass: 2.74,
    // The paper's range when the stars' spins are restricted to those seen in known neutron stars.
    eachSolarMassRange: [1.17, 1.6],
    distanceMegaparsecs: 40,
    distanceLightYearsText: 'about 130 million',
    gammaRayDelaySeconds: 1.7,
    hostGalaxy: 'NGC 4993',
    source: 'arXiv 1710.05832 and 1710.05833 (masses, distance in megaparsecs, 1.7 s, NGC 4993); NASA and LIGO pages (130 million light-years)',
  },
} as const

// What Fermi's team reported about GW150914 (Connaughton et al., ApJL 826, L6, arXiv 1602.03920, abstract
// read): a weak flash, never confirmed. INTEGRAL saw nothing (arXiv 1602.04180); a re-analysis calls it
// background (arXiv 1606.00314); Fermi's team replied (arXiv 1801.02305).
export const FERMI_GW150914_REPORT = {
  delaySeconds: 0.4,
  falseAlarmProbability: 0.0022,
  confirmed: false,
} as const

// ---------------------------------------------------------------------------------------------
// The added-detail pass (docs/audit/gravitational-waves/04-enrichment-draft-wording.md, approved 2026-11-29).
// GW170817, from the discovery paper (arXiv 1710.05832, body read 2026-11-29 through a decoded copy): "100 s (calculated starting from
// 24 Hz) in the detectors' sensitive band"; "≈3000 cycles in the frequency range considered"; a detector-frame chirp mass of
// 1.1977 solar masses; "E_rad > 0.025 M⊙c²" (a lower limit only). GW150914's 0.2 s, 8 cycles and chirp mass of about 30 Suns (detector
// frame) are Experiment 2's realInspiralFacts() and the paper's own "M ≈ 30 M⊙". The two durations are counted from different pitches
// (24 and 35 Hz), so the ratios are rough. The catalogue figures are from LIGO Lab's news release of 26 May 2026.
// ---------------------------------------------------------------------------------------------
export interface RealSignalFacts {
  gw150914: { seconds: number; cycles: number; chirpMassSuns: number }
  gw170817: { seconds: number; startHz: number; cycles: number; chirpMassSuns: number; radiatedEnergyAtLeastSuns: number }
  durationRatio: number
  cycleRatio: number
  chirpMassRatio: number
  toyRunTimeRatio: number
  toyMassRatio: number
}

export function realSignalFacts(): RealSignalFacts {
  const inspiral = realInspiralFacts()
  const gw150914 = { seconds: inspiral.seconds, cycles: inspiral.cycles, chirpMassSuns: inspiral.chirpMassSuns }
  const gw170817 = { seconds: 100, startHz: 24, cycles: 3000, chirpMassSuns: 1.1977, radiatedEnergyAtLeastSuns: 0.025 }
  const toy = eventComparison().ratios
  return {
    gw150914,
    gw170817,
    durationRatio: gw170817.seconds / gw150914.seconds,
    cycleRatio: gw170817.cycles / gw150914.cycles,
    chirpMassRatio: gw150914.chirpMassSuns / gw170817.chirpMassSuns,
    toyRunTimeRatio: toy.runTime,
    toyMassRatio: toy.mass,
  }
}

export function catalogueFacts(): { catalogue: string; date: string; totalEvents: number } {
  return { catalogue: 'GWTC-5.0', date: '2026-05-26', totalEvents: 390 }
}

// ---------------------------------------------------------------------------------------------
// The field guide (Step 10, 14 December 2026; docs/audit/gravitational-waves/04-fieldguide-draft-wording.md, owner's "all defaults").
// Published times are as the pages print them (read 14 December 2026): arXiv 1710.05833 (merger time, ~1.7 s, 31 deg², 40 Mpc, less than 11 hours,
// ~9 and ~16 days), arXiv 1710.05834 (+1.74 ± 0.05 s and the speed limit), LIGO's multi-messenger science summary (Swope image at 10.9 hours, Chandra
// at 9 days, the VLA at 16 days), NASA (Swift's ultraviolet look "about 15 hours" after) and ESO (about 130 million light-years, about 35 deg², about 70
// observatories). Everything computed from them is this page's own arithmetic; the published limit's derivation is not reproduced.
// ---------------------------------------------------------------------------------------------
export const SECONDS_PER_HOUR = 3600
export const SECONDS_PER_DAY = 86_400
export const SECONDS_PER_YEAR = 365.25 * SECONDS_PER_DAY

export const MULTI_MESSENGER_FACTS = {
  mergerTimeUtc: '12:41:04 UTC',
  gammaDelaySeconds: 1.74,
  gammaDelayUncertaintySeconds: 0.05,
  gammaDelayRoughSeconds: 1.7,
  // Published limit on (speed of gravity − speed of light) ÷ c, arXiv 1710.05834 abstract.
  speedLimitLower: -3e-15,
  speedLimitUpper: 7e-16,
  tripYears: 130e6, // ESO and NASA: "about 130 million light-years"
  localisationSquareDegrees: 31, // arXiv 1710.05833 (initial); ESO says about 35
  localisationEsoSquareDegrees: 35,
  distanceMegaparsecs: 40,
  distanceUncertaintyMegaparsecs: 8,
  observatoriesEso: 70,
  automatedAnalysisMinutes: 6, // LIGO science summary
  hubbleStartDate: '22 August 2017', // NASA
  chandraFirstDetectionDate: '26 August 2017', // NASA SVS
} as const

export interface LightArrival {
  id: 'gamma' | 'optical' | 'ultraviolet' | 'xray' | 'radio'
  kind: string
  instrument: string
  // Time after the merger, in seconds, as published (rounded).
  seconds: number
  // The time in the units the page prints.
  text: string
}

export const LIGHT_ARRIVALS: LightArrival[] = [
  { id: 'gamma', kind: 'Gamma rays', instrument: 'Fermi GBM', seconds: 1.7, text: '1.7 seconds' },
  { id: 'optical', kind: 'Visible light', instrument: 'Swope telescope', seconds: 10.9 * SECONDS_PER_HOUR, text: '10.9 hours' },
  { id: 'ultraviolet', kind: 'Ultraviolet', instrument: 'Swift', seconds: 15 * SECONDS_PER_HOUR, text: 'about 15 hours' },
  { id: 'xray', kind: 'X-rays', instrument: 'Chandra', seconds: 9 * SECONDS_PER_DAY, text: '9 days' },
  { id: 'radio', kind: 'Radio waves', instrument: 'the VLA', seconds: 16 * SECONDS_PER_DAY, text: '16 days' },
]

// The ruler's two ends, in seconds after the merger (logarithmic).
export const ARRIVAL_AXIS = { minSeconds: 1, maxSeconds: 2e6 } as const

// Where a time falls along the ruler, from 0 (left end) to 1 (right end).
export function arrivalLogFraction(seconds: number): number {
  if (!(seconds > 0)) throw new RangeError('Seconds must be greater than 0')
  const { minSeconds, maxSeconds } = ARRIVAL_AXIS
  return (Math.log10(seconds) - Math.log10(minSeconds)) / (Math.log10(maxSeconds) - Math.log10(minSeconds))
}

export interface SpeedGapEstimate {
  tripSeconds: number
  delaySeconds: number
  // The delay as a fraction of the whole trip.
  fractionOfTrip: number
  // How many times the published upper and lower limits are of that fraction (in size).
  upperLimitOverFraction: number
  lowerLimitOverFraction: number
}

// Calculated here: a delay of 1.74 s over a trip of about 130 million years. Not the paper's derivation (which also allows for the two signals
// leaving the merger at slightly different moments).
export function speedGapEstimate(): SpeedGapEstimate {
  const f = MULTI_MESSENGER_FACTS
  const tripSeconds = f.tripYears * SECONDS_PER_YEAR
  const fractionOfTrip = f.gammaDelaySeconds / tripSeconds
  return {
    tripSeconds,
    delaySeconds: f.gammaDelaySeconds,
    fractionOfTrip,
    upperLimitOverFraction: f.speedLimitUpper / fractionOfTrip,
    lowerLimitOverFraction: Math.abs(f.speedLimitLower) / fractionOfTrip,
  }
}

// How many times longer than the gamma rays' delay a later arrival is (the guide's worked moment: the optical light).
export function arrivalMultipleOfGamma(id: LightArrival['id']): number {
  const arrival = LIGHT_ARRIVALS.find((a) => a.id === id)
  if (!arrival) throw new RangeError('Unknown arrival')
  return arrival.seconds / LIGHT_ARRIVALS[0].seconds
}
