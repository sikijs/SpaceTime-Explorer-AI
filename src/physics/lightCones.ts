import { SPEED_OF_LIGHT } from './movingClockExperiment'
import { lorentzTransform } from './lorentzTransform'
import { MOON_DISTANCE_KM, intervalSquared } from './spacetimeInterval'
import type { WorldlinePoint } from './spacetimeDiagramView'

// Units: velocity is a fraction of c (c = 1); time in seconds, distance in light-seconds.

// Names for the three cases (the plain-language names are the approved defaults, Decision 3).
//   reachable:   time² − distance² > 0, something slower than light could get from one event to the other
//   light-only:  time² − distance² = 0, only light itself could
//   unreachable: time² − distance² < 0, not even light could
export type EventRelation = 'reachable' | 'light-only' | 'unreachable'

// A transformed light-only pair is zero only up to floating-point rounding, so "zero" means within this.
export const INTERVAL_ZERO_TOLERANCE = 1e-9

export function classifyEventPair(a: WorldlinePoint, b: WorldlinePoint): EventRelation {
  const interval = intervalSquared(a, b)
  if (Math.abs(interval) <= INTERVAL_ZERO_TOLERANCE) return 'light-only'
  return interval > 0 ? 'reachable' : 'unreachable'
}

// The speed (as a fraction of c) something would need to cover the distance in the time:
// |Δposition| ÷ |Δtime|. Infinity if there is distance but no time.
export function speedNeeded(a: WorldlinePoint, b: WorldlinePoint): number {
  const timeBetween = Math.abs(b.time - a.time)
  const distanceBetween = Math.abs(b.position - a.position)
  if (timeBetween === 0) return distanceBetween === 0 ? 0 : Infinity
  return distanceBetween / timeBetween
}

export interface PairReading {
  timeBetween: number
  distanceBetween: number
  intervalSquared: number
  relation: EventRelation
  speedNeeded: number
}

export interface LightConeExperimentResult {
  event: WorldlinePoint
  passingObserverSpeed: number
  lab: PairReading
  passing: PairReading
  // How far the flash from event O has spread, on the side where event B is, at the lab time of B.
  lightFrontPositionAtEventTime: number
}

// The five preset events B (Decision 4); event O is at position 0, time 0 in the lab.
export const PRESET_EVENTS: WorldlinePoint[] = [
  { time: 5, position: 3 },
  { time: 5, position: -4 },
  { time: 3, position: 3 },
  { time: 3, position: 5 },
  { time: 4, position: -5 },
]

export const EVENT_O: WorldlinePoint = { time: 0, position: 0 }

function readingFor(a: WorldlinePoint, b: WorldlinePoint): PairReading {
  return {
    timeBetween: b.time - a.time,
    distanceBetween: b.position - a.position,
    intervalSquared: intervalSquared(a, b),
    relation: classifyEventPair(a, b),
    speedNeeded: speedNeeded(a, b),
  }
}

// Event O is "here, now" in the lab. The passing observer's numbers come from the Lorentz transformation
// (first chapter, Experiment 11), not from any new formula.
export function runLightConeExperiment(event: WorldlinePoint, passingObserverSpeed: number): LightConeExperimentResult {
  if (!(event.time > 0)) {
    throw new RangeError('Event B must happen after event O (time > 0)')
  }
  if (!(Math.abs(passingObserverSpeed) < SPEED_OF_LIGHT)) {
    throw new RangeError('Passing observer speed must satisfy |u| < c')
  }

  const side = event.position < 0 ? -1 : 1

  return {
    event,
    passingObserverSpeed,
    lab: readingFor(EVENT_O, event),
    passing: readingFor(
      lorentzTransform(EVENT_O, passingObserverSpeed),
      lorentzTransform(event, passingObserverSpeed),
    ),
    lightFrontPositionAtEventTime: side * SPEED_OF_LIGHT * event.time,
  }
}

// ---- Audit update (2026-11-19): the fixed Part 1 run, the answers and their guess marks, and the check-up ----

// Part 1 is fixed on the first preset event (5 s, 3 ls) and a passing observer at +0.3c; Part 2 offers every preset.
export const PART1_EVENT_INDEX = 0
export const PART1_PASSING_SPEED = 0.3

// The three answers of the prediction. Each names one of the three cases.
export type LightConeGuess = 'slower' | 'light-only' | 'no'

const GUESS_REGIONS: Record<LightConeGuess, EventRelation> = {
  slower: 'reachable',
  'light-only': 'light-only',
  no: 'unreachable',
}

export function answerRegion(guess: LightConeGuess): EventRelation {
  const region = GUESS_REGIONS[guess]
  if (region === undefined) throw new RangeError(`Unknown answer: ${String(guess)}`)
  return region
}

// Where the white YOUR GUESS ring sits for each answer, in the lab's units (time in seconds, position in light-seconds):
// inside the cone, on its left edge and outside it. The ring marks the answer only; it is never placed at event B.
const GUESS_MARKERS: Record<LightConeGuess, WorldlinePoint> = {
  slower: { time: 4, position: -1 },
  'light-only': { time: 2.5, position: -2.5 },
  no: { time: 2, position: -4 },
}

export function guessMarkerPosition(guess: LightConeGuess): WorldlinePoint {
  const marker = GUESS_MARKERS[guess]
  if (marker === undefined) throw new RangeError(`Unknown answer: ${String(guess)}`)
  return { ...marker }
}

export type CheckUpReading = 'the same' | 'different'

export interface CheckUpRow {
  what: string
  expected: string
  found: string
  reading: CheckUpReading | 'the same side of 1' | 'different sides of 1'
}

const SIDE_OF_ONE_TOLERANCE = 1e-9

function sideOfOne(speed: number): 'below' | 'at' | 'above' {
  if (Math.abs(speed - 1) <= SIDE_OF_ONE_TOLERANCE) return 'at'
  return speed < 1 ? 'below' : 'above'
}

// The passing observer against the lab: the interval squared, the case and the side of 1 of the speed needed must all agree.
// The reference is the lab's own reading, from the same model, so no outside value is needed and no cut-off is invented.
export function checkUpRows(result: LightConeExperimentResult): CheckUpRow[] {
  const { lab, passing } = result
  const intervalAgrees = Math.abs(lab.intervalSquared - passing.intervalSquared) <= 1e-9
  const sameSide = sideOfOne(lab.speedNeeded) === sideOfOne(passing.speedNeeded)
  const fixed = (value: number) => value.toFixed(2).replace('-', '−')
  return [
    {
      what: 'time² − distance² for the passing observer',
      expected: fixed(lab.intervalSquared),
      found: fixed(passing.intervalSquared),
      reading: intervalAgrees ? 'the same' : 'different',
    },
    {
      what: 'The case for the passing observer',
      expected: lab.relation,
      found: passing.relation,
      reading: lab.relation === passing.relation ? 'the same' : 'different',
    },
    {
      what: 'Speed needed, passing observer',
      expected: `${sideOfOne(lab.speedNeeded)} 1, as for the lab (${lab.speedNeeded.toFixed(2)})`,
      found: passing.speedNeeded.toFixed(2),
      reading: sameSide ? 'the same side of 1' : 'different sides of 1',
    },
  ]
}

// ---------------------------------------------------------------------------------------------------------------------------------
// Numbers for tutor points 8 and 9 (added 2 December 2026; docs/audit/spacetime-geometry/02-enrichment-draft-wording.md). Real units
// here, unlike the rest of this file (where c = 1). Each published figure is a constant with its source; every source was read on
// 2 December 2026 through a summarising tool, not word for word. Nothing here changes the run.
// ---------------------------------------------------------------------------------------------------------------------------------
export const SPEED_OF_LIGHT_KM_PER_SECOND = 299_792.458
const KM_PER_MILE = 1.609344

// OPERA, arXiv 1109.4897 version 1 (22 September 2011): neutrinos arrived (60.7 ± 6.9 stat ± 7.4 sys) ns earlier than light would have, a
// velocity difference of (2.48 ± 0.28 stat ± 0.30 sys) × 10⁻⁵, over 730 km (CERN's release of 23 September 2011). CERN's release says
// "20 parts per million"; the page quotes the paper. The un-versioned arXiv page shows a later version's different figure, so version 1 is used.
export const OPERA_BASELINE_KM = 730
export const OPERA_2011 = { earlyNanoseconds: 60.7, stat: 6.9, sys: 7.4, velocityDifference: 2.48e-5 } as const

// OPERA, arXiv 1212.1276 (December 2012), a dedicated beam: δt = 0.6 ± 0.4 stat ± 3.0 syst ns; −1.8 × 10⁻⁶ < (v − c)/c < 2.3 × 10⁻⁶ at 90% C.L.
export const OPERA_2012 = { delayNanoseconds: 0.6, stat: 0.4, sys: 3.0, lowerBound: -1.8e-6, upperBound: 2.3e-6 } as const

// ICARUS, arXiv 1208.2629: tof_c − tof_ν = 0.10 ± 0.67 stat ± 2.39 syst ns.
export const ICARUS_2012 = { delayNanoseconds: 0.1, stat: 0.67, sys: 2.39 } as const

// NASA, "Space Communications: 7 Things You Need to Know" (6 October 2020): Mars about 35 million miles away at its closest and about
// 250 million at its farthest. NASA, "Speaking Percy's Language" (14 September 2021): commands take between 3 and 22 minutes.
export const MARS_CLOSEST_MILES = 35e6
export const MARS_FARTHEST_MILES = 250e6
export const NASA_PERSEVERANCE_DELAY_MINUTES = { min: 3, max: 22 } as const

// Time light takes to cover a distance, in seconds.
export function lightTravelSeconds(kilometres: number): number {
  return kilometres / SPEED_OF_LIGHT_KM_PER_SECOND
}

// The same for a distance given in miles, in minutes (NASA gives its Mars distances in miles).
export function lightTimeMinutes(miles: number): number {
  return lightTravelSeconds(miles * KM_PER_MILE) / 60
}

// An early arrival as a fraction of the light-travel time over the same distance: 60.7 ns over 730 km is about 2.49 × 10⁻⁵.
export function earlyArrivalFraction(nanoseconds: number, kilometres: number): number {
  return (nanoseconds * 1e-9) / lightTravelSeconds(kilometres)
}

// Whether a measured delay is consistent with zero: within the statistical and systematic uncertainties added in quadrature.
export function consistentWithLightSpeed(delayNanoseconds: number, stat: number, sys: number): boolean {
  return Math.abs(delayNanoseconds) <= Math.hypot(stat, sys)
}

// How many times larger the 2011 velocity difference was than the 2012 upper bound (about 11). This page's arithmetic.
export function claimToBoundRatio(): number {
  return OPERA_2011.velocityDifference / OPERA_2012.upperBound
}

// ---------------------------------------------------------------------------------------------------------------------------------
// Step 10 (2026-12-19): the field guide ("The light cone field guide"). Draft wording: docs/audit/spacetime-geometry/02-fieldguide-draft-wording.md.
// Real places set on the cone. Nothing here changes the run; the verdicts reuse classifyEventPair (c = 1, seconds and light-seconds).
// ---------------------------------------------------------------------------------------------------------------------------------

// A distance in kilometres, in light-seconds (the distance light covers in one second).
export function kilometresToLightSeconds(kilometres: number): number {
  return kilometres / SPEED_OF_LIGHT_KM_PER_SECOND
}

// NASA, "NASA's Voyager 1 Makes History Reaching One Light-Day From Earth" (19 November 2026): Voyager 1 reached one light-day, "the distance light travels in 24
// hours", at 2:16 a.m. PST on 18 November 2026; "signals now take 24 hours to reach the spacecraft and 24 hours to reach us".
export const VOYAGER_1_LIGHT_DAY_SECONDS = 86_400
// NASA's "What Is a Light-Day?" (updated 24 November 2026): the Sun is "about eight minutes and 20 seconds" of light-travel from Earth, 93 million miles or about
// 150 million km. NASA's Sun Fact Sheet (updated 9 May 2024) gives the mean distance as 149.6 × 10⁶ km.
export const SUN_MEAN_DISTANCE_KM = 149.6e6
const KM_PER_MILE_FOR_PLACES = 1.609344

export interface Place {
  id: 'moon' | 'mars-closest' | 'sun' | 'mars-farthest' | 'voyager-1'
  label: string
  // The distance from Earth, in light-seconds.
  distanceLightSeconds: number
}

// Five places, from the nearest to the farthest (Mars at its closest is nearer than the Sun). The Moon's is the mean distance (NASA's Moon Fact Sheet); Mars's two are NASA's 35 and 250 million miles.
export const PLACES: readonly Place[] = [
  { id: 'moon', label: 'The Moon', distanceLightSeconds: kilometresToLightSeconds(MOON_DISTANCE_KM) },
  { id: 'mars-closest', label: 'Mars, at its closest', distanceLightSeconds: kilometresToLightSeconds(MARS_CLOSEST_MILES * KM_PER_MILE_FOR_PLACES) },
  { id: 'sun', label: 'The Sun', distanceLightSeconds: kilometresToLightSeconds(SUN_MEAN_DISTANCE_KM) },
  { id: 'mars-farthest', label: 'Mars, at its farthest', distanceLightSeconds: kilometresToLightSeconds(MARS_FARTHEST_MILES * KM_PER_MILE_FOR_PLACES) },
  { id: 'voyager-1', label: 'Voyager 1', distanceLightSeconds: VOYAGER_1_LIGHT_DAY_SECONDS },
]

export interface PlaceReach {
  place: Place
  timeSeconds: number
  relation: EventRelation
  // How many times the speed of light a signal would need, to cover the distance in the time: distance ÷ time.
  speedNeeded: number
}

// Whether a signal sent from here, now, could reach the place in the given time: the event "that place, timeSeconds from now" against event O.
export function placeReach(place: Place, timeSeconds: number): PlaceReach {
  if (!(timeSeconds > 0) || !Number.isFinite(timeSeconds)) throw new RangeError('The time must be a positive number of seconds.')
  const event: WorldlinePoint = { time: timeSeconds, position: place.distanceLightSeconds }
  return { place, timeSeconds, relation: classifyEventPair(EVENT_O, event), speedNeeded: speedNeeded(EVENT_O, event) }
}

export function reachForAllPlaces(timeSeconds: number): PlaceReach[] {
  return PLACES.map((place) => placeReach(place, timeSeconds))
}

// The five times offered on the buttons, and the slider (the time is 10 to the power of the slider's value, in seconds).
export const REACH_TIME_BUTTONS = [
  { id: 'second', label: '1 second', seconds: 1 },
  { id: 'minute', label: '1 minute', seconds: 60 },
  { id: 'hour', label: '1 hour', seconds: 3_600 },
  { id: 'day', label: '1 day', seconds: 86_400 },
  { id: 'two-days', label: '2 days', seconds: 172_800 },
] as const
export const REACH_SLIDER = { minExponent: 0, maxExponent: 6, step: 0.05, startExponent: 2 } as const
export function reachSliderSeconds(exponent: number): number {
  return 10 ** exponent
}

// The soonest a signal from here, now, could reach the place: light's own time, equal to the distance in light-seconds.
export function earliestArrivalSeconds(place: Place): number {
  return place.distanceLightSeconds
}

// How many places a signal could reach in the given time (a slower-than-light signal for "reachable"; light itself for "light-only").
export function countReachable(timeSeconds: number): number {
  return reachForAllPlaces(timeSeconds).filter((r) => r.relation !== 'unreachable').length
}

// NASA's Voyager 1 release (19 November 2026): "Traveling about 38,000 mph (61,155 kph)". The fraction of the speed of light that is: about 5.7 × 10⁻⁵.
export const VOYAGER_1_SPEED_KM_PER_HOUR = 61_155
export function speedAsFractionOfLight(kilometresPerHour: number): number {
  if (!(kilometresPerHour >= 0) || !Number.isFinite(kilometresPerHour)) throw new RangeError('The speed must be a non-negative number of km per hour.')
  return kilometresPerHour / 3_600 / SPEED_OF_LIGHT_KM_PER_SECOND
}
