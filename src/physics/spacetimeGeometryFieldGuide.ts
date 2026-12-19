import { EARTH_ORBITAL_SPEED_KM_PER_S, sidewaysShiftArcseconds, speedFractionOfKmPerS, travelerAngleOf } from './aberration'
import { ORDER_PLACES, flipVerdict, runCauseBeforeEffectExperiment } from './causeBeforeEffect'
import { PEGASI_51_VELOCITY_MODULATION_M_PER_S, frequencyFactorOf, headOnWavelengthChangeNm } from './dopplerShift'
import { CERN_STEP_ANTIPROTONS, particleReading, protonPairAnnihilationJoules, systemMassOf } from './energyMomentum'
import { EVENT_O, VOYAGER_1_LIGHT_DAY_SECONDS, classifyEventPair } from './lightCones'
import type { EventRelation } from './lightCones'
import { lorentzTransform } from './lorentzTransform'
import { ownObserverSystemMassOf, priceInGeV, runSetup } from './makingNewParticles'
import { LBL_RHIC_ENERGY_PER_NUCLEON_GEV, frontFaceWidth, lorentzFactorFromKineticGeVPerNucleon, photographWidth, runRotatedCube } from './rotatedObject'
import { runSeeingExperiment, v838ApparentEdgeSpeed } from './seeingThePast'
import { LIGO_GW170817, gapOverTravelTime, intervalSquared, lightSecondsToKm } from './spacetimeInterval'
import { SUN_SPEED_THROUGH_CMB_KM_PER_S, brightnessFactorOf, dipoleAmplitudeMilliKelvin } from './travelerSky'
import { EXAMPLE_EVENT } from './synthesisFigures'

// Spacetime Geometry, the group's field guide after the closing synthesis (Step 10, 19 December 2026; docs/audit/spacetime-geometry/closing-fieldguide-draft-wording.md).
// This file defines no physics and no constant of its own, apart from the two example event pairs below (the interval's example and the cause-and-effect example, which is the
// synthesis's own): every number is read from an earlier experiment's module (CLAUDE.md §9), as `synthesisFigures.ts` does. The only arithmetic is the square root that turns an
// interval squared into an interval. A test checks each row against the earlier function it comes from.

// A pair of events that could be cause and effect: 5 seconds after O and 3 light-seconds away, so the interval is 4 seconds.
export const CAUSAL_EVENT = { time: 5, position: 3 }
// The synthesis's own example of a pair that could not be: 3 seconds after O and 5 light-seconds away.
export const SPACELIKE_EVENT = EXAMPLE_EVENT
// The speeds of the group guide's buttons and slider: a fraction of c.
export const GROUP_SPEED_BUTTONS = [0.3, 0.6, 0.9, 0.99] as const
export const GROUP_SLIDER = { min: 0.01, max: 0.99, step: 0.01, start: 0.6 } as const

export type AnswerKind = 'agree' | 'differ' | 'seen'
export interface GroupRow {
  id: string
  chapter: number
  kind: AnswerKind
  // What the lab (or the object at rest) gives, and what the other observer (or the moving object) gives.
  lab: number
  other: number
}

export function groupRows(speed: number): GroupRow[] {
  const causal = { lab: lorentzTransform(CAUSAL_EVENT, 0), other: lorentzTransform(CAUSAL_EVENT, speed) }
  const light = lorentzTransform({ time: 1, position: 1 }, speed)
  const spacelike = runCauseBeforeEffectExperiment(SPACELIKE_EVENT, speed)
  const rest = particleReading(0)
  const moving = particleReading(speed)
  const K = moving.energy - 1
  const collision = ownObserverSystemMassOf(runSetup('stationary-target', K))
  const cube = runRotatedCube(speed)
  const interval = (p: { time: number; position: number }) => Math.sqrt(intervalSquared(EVENT_O, p))
  return [
    { id: 'interval-time', chapter: 1, kind: 'differ', lab: causal.lab.time, other: causal.other.time },
    { id: 'interval-distance', chapter: 1, kind: 'differ', lab: causal.lab.position, other: causal.other.position },
    { id: 'interval', chapter: 1, kind: 'agree', lab: interval(causal.lab), other: interval(causal.other) },
    { id: 'light-speed', chapter: 2, kind: 'agree', lab: 1, other: light.position / light.time },
    { id: 'order-causal', chapter: 3, kind: 'agree', lab: causal.lab.time, other: causal.other.time },
    { id: 'order-spacelike', chapter: 3, kind: 'differ', lab: spacelike.lab.timeBetween, other: spacelike.passing.timeBetween },
    { id: 'image-speed', chapter: 4, kind: 'seen', lab: speed, other: runSeeingExperiment('approaching', speed).imageSpeed },
    { id: 'energy', chapter: 5, kind: 'differ', lab: moving.energy, other: rest.energy },
    { id: 'momentum', chapter: 5, kind: 'differ', lab: moving.momentumTimesC, other: rest.momentumTimesC },
    { id: 'mass', chapter: 5, kind: 'agree', lab: systemMassOf([moving]), other: systemMassOf([rest]) },
    { id: 'system-mass', chapter: 6, kind: 'agree', lab: collision.lab, other: collision.own },
    { id: 'star-direction', chapter: 7, kind: 'differ', lab: 90, other: travelerAngleOf(90, speed) },
    { id: 'frequency-ahead', chapter: 8, kind: 'differ', lab: 1, other: frequencyFactorOf(0, speed) },
    { id: 'frequency-sideways', chapter: 8, kind: 'differ', lab: 1, other: frequencyFactorOf(90, speed) },
    { id: 'brightness-ahead', chapter: 9, kind: 'differ', lab: 1, other: brightnessFactorOf(0, speed) },
    { id: 'brightness-behind', chapter: 9, kind: 'differ', lab: 1, other: brightnessFactorOf(180, speed) },
    { id: 'cube-measured', chapter: 10, kind: 'differ', lab: 1, other: frontFaceWidth(speed) },
    { id: 'cube-photographed', chapter: 10, kind: 'seen', lab: 1, other: photographWidth(speed) },
    { id: 'cube-turn', chapter: 10, kind: 'seen', lab: 0, other: cube.turnDegrees },
  ]
}

// The kind of pair the causal example is for each observer, from Experiment 2's own classifier.
export function pairTypeFor(speed: number): { lab: EventRelation; other: EventRelation } {
  return { lab: classifyEventPair(EVENT_O, CAUSAL_EVENT), other: classifyEventPair(EVENT_O, lorentzTransform(CAUSAL_EVENT, speed)) }
}

// Ratios of what the other observer finds to what the lab finds, for the chart: a quantity everyone agrees on stays at 1; the others leave it.
export interface GroupCurvePoint {
  speed: number
  agree: number
  frequencyAhead: number
  brightnessAhead: number
  frontFace: number
  photograph: number
  imageSpeedOverShipSpeed: number
}
export function groupCurve(speed: number): GroupCurvePoint {
  return {
    speed,
    agree: 1,
    frequencyAhead: frequencyFactorOf(0, speed),
    brightnessAhead: brightnessFactorOf(0, speed),
    frontFace: frontFaceWidth(speed),
    photograph: photographWidth(speed),
    imageSpeedOverShipSpeed: runSeeingExperiment('approaching', speed).imageSpeed / speed,
  }
}

// One real number for each chapter, each read from the chapter's own module. The units are in the comments.
export interface ChapterAnchor {
  chapter: number
  value: number
}
export function chapterAnchors(): ChapterAnchor[] {
  const andromeda = ORDER_PLACES.find((p) => p.id === 'andromeda')!
  return [
    { chapter: 1, value: gapOverTravelTime(LIGO_GW170817.gapSeconds, LIGO_GW170817.distanceLightYears) }, // a fraction of the travel time
    { chapter: 2, value: lightSecondsToKm(VOYAGER_1_LIGHT_DAY_SECONDS) / 1e9 }, // billions of kilometres
    { chapter: 3, value: flipVerdict(andromeda, 86_400).slowestMetresPerSecond as number }, // metres a second
    { chapter: 4, value: v838ApparentEdgeSpeed() }, // times the speed of light
    { chapter: 5, value: protonPairAnnihilationJoules(CERN_STEP_ANTIPROTONS.max) }, // joules
    { chapter: 6, value: priceInGeV('stationary-target', 2) }, // GeV of energy of motion
    { chapter: 7, value: sidewaysShiftArcseconds(speedFractionOfKmPerS(EARTH_ORBITAL_SPEED_KM_PER_S)) }, // arcseconds
    { chapter: 8, value: Math.abs(headOnWavelengthChangeNm(PEGASI_51_VELOCITY_MODULATION_M_PER_S / 1000)) }, // nanometres
    { chapter: 9, value: dipoleAmplitudeMilliKelvin(SUN_SPEED_THROUGH_CMB_KM_PER_S) }, // millikelvin
    { chapter: 10, value: 1 / lorentzFactorFromKineticGeVPerNucleon(LBL_RHIC_ENERGY_PER_NUCLEON_GEV) }, // a fraction of the diameter
  ]
}
