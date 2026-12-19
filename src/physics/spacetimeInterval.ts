import { SPEED_OF_LIGHT, timeDilationFactorFor } from './movingClockExperiment'
import { lorentzTransform } from './lorentzTransform'
import type { WorldlinePoint } from './spacetimeDiagramView'

// Units: velocity is a fraction of c (c = 1); time in seconds, distance in light-seconds.

// time² − distance², in seconds², for two events. It is the same for every observer.
export function intervalSquared(a: WorldlinePoint, b: WorldlinePoint): number {
  const timeBetween = b.time - a.time
  const distanceBetween = b.position - a.position
  return timeBetween * timeBetween - distanceBetween * distanceBetween
}

export interface ObserverReading {
  timeBetween: number
  distanceBetween: number
  intervalSquared: number
}

export interface IntervalExperimentResult {
  clockSpeed: number
  passingObserverSpeed: number
  // The two events: tick 0 and tick 1 of the moving clock, in the lab's coordinates.
  tickZero: WorldlinePoint
  tickOne: WorldlinePoint
  lab: ObserverReading
  clockFrame: ObserverReading
  passing: ObserverReading
}

function readingFor(a: WorldlinePoint, b: WorldlinePoint): ObserverReading {
  return {
    timeBetween: b.time - a.time,
    distanceBetween: b.position - a.position,
    intervalSquared: intervalSquared(a, b),
  }
}

// The clock ticks once per second of its own time. Tick 0 is at the lab's origin at time zero.
// The lab's numbers come from Experiment 3's time dilation factor; the other two observers'
// numbers come from the Lorentz transformation (Experiment 11), not from any new formula.
export function runIntervalExperiment(clockSpeed: number, passingObserverSpeed: number): IntervalExperimentResult {
  if (!(clockSpeed >= 0 && clockSpeed < SPEED_OF_LIGHT)) {
    throw new RangeError('Clock speed must satisfy 0 <= v < c')
  }
  if (!(Math.abs(passingObserverSpeed) < SPEED_OF_LIGHT)) {
    throw new RangeError('Passing observer speed must satisfy |u| < c')
  }

  const labTimeBetween = 1 / timeDilationFactorFor(clockSpeed)
  const tickZero: WorldlinePoint = { position: 0, time: 0 }
  const tickOne: WorldlinePoint = { position: clockSpeed * labTimeBetween, time: labTimeBetween }

  return {
    clockSpeed,
    passingObserverSpeed,
    tickZero,
    tickOne,
    lab: readingFor(tickZero, tickOne),
    clockFrame: readingFor(lorentzTransform(tickZero, clockSpeed), lorentzTransform(tickOne, clockSpeed)),
    passing: readingFor(lorentzTransform(tickZero, passingObserverSpeed), lorentzTransform(tickOne, passingObserverSpeed)),
  }
}

// ---- Audit update (docs/audit/spacetime-geometry/01-draft-wording.md): numbers for the guess mark and the check-up. ----

export type IntervalGuess = 'bigger' | 'same' | 'smaller'

// The side scale on the results picture runs from 0 to this value (time² − distance², in seconds²).
export const INTERVAL_SCALE_END = 2

// The clock ticks once per second of its own face, so its own face time between the two ticks is 1 second.
export const CLOCK_TICK_SECONDS = 1

// A guess of "bigger", "the same" or "smaller" has no size of its own. The marker is drawn at this many times
// the clock-frame row's real value; the position is only a marker, never a number the learner guessed.
const MARKER_MULTIPLIER: Record<IntervalGuess, number> = { bigger: 1.5, same: 1, smaller: 0.5 }

export interface GuessMarker {
  guess: IntervalGuess
  // Where the marker sits, on the 0 to INTERVAL_SCALE_END scale, and as a fraction 0 to 1 of that scale.
  markerValue: number
  markerFraction: number
  // The real values the marker is set beside (the lab row's and the clock-frame row's time² − distance²).
  labValue: number
  clockFrameValue: number
}

export function guessMarkerOnScale(result: IntervalExperimentResult, guess: IntervalGuess): GuessMarker {
  const multiplier = MARKER_MULTIPLIER[guess]
  if (multiplier === undefined) {
    throw new RangeError('Guess must be "bigger", "same" or "smaller"')
  }
  const markerValue = result.clockFrame.intervalSquared * multiplier
  return {
    guess,
    markerValue,
    markerFraction: markerValue / INTERVAL_SCALE_END,
    labValue: result.lab.intervalSquared,
    clockFrameValue: result.clockFrame.intervalSquared,
  }
}

// The real value of a row's time² − distance² as a fraction 0 to 1 of the side scale.
export function intervalFractionOnScale(value: number): number {
  return value / INTERVAL_SCALE_END
}

export interface CheckUpRow {
  observer: 'lab' | 'clockFrame' | 'passing'
  // What the same physics predicts: the clock's own face reads CLOCK_TICK_SECONDS between its ticks, so the squared interval is that squared.
  expected: number
  found: number
  // No cut-off is invented: "the same" only if the two agree to rounding error.
  reading: 'the same' | 'different'
}

const SAME_TOLERANCE = 1e-9

export function checkUpRows(result: IntervalExperimentResult): CheckUpRow[] {
  const expected = CLOCK_TICK_SECONDS * CLOCK_TICK_SECONDS
  const row = (observer: CheckUpRow['observer'], found: number): CheckUpRow => ({
    observer,
    expected,
    found,
    reading: Math.abs(found - expected) <= SAME_TOLERANCE ? 'the same' : 'different',
  })
  return [
    row('lab', result.lab.intervalSquared),
    row('clockFrame', result.clockFrame.intervalSquared),
    row('passing', result.passing.intervalSquared),
  ]
}

// ---- Added detail (2026-12-01): real tests of the speed of light being the same for every observer (tutor point 7) ----
// The interval is the same for every observer because the speed of light is. Published tests, read on 2026-12-01 from the pages named. Nothing here is a
// measurement of the interval itself.
const SECONDS_PER_YEAR = 365.25 * 86_400

// NASA, Imagine the Universe, "Fermi Telescope Caps Its First Year With A Glimpse of Space-Time" (28 October 2009): the short gamma-ray burst GRB 090510,
// "7.3 billion light-years away"; two photons whose energies "differing by a million times" "arrived just nine-tenths of a second apart"; "To one part in 100
// million billion, these two photons traveled at the same speed."
export const FERMI_GRB_090510 = {
  distanceLightYears: 7.3e9,
  energyRatio: 1e6,
  arrivalGapSeconds: 0.9,
  nasaFraction: 1e-17, // one part in 100 million billion
} as const

// LIGO Scientific Collaboration, "Gravitational waves and gamma-rays from a binary neutron star merger: GW170817 and GRB 170817A": "over a hundred million
// light years"; gamma rays "only 1.7 seconds after the gravitational-wave signal"; the fractional difference between the two speeds "between
// -0.000000000000003 and 0.0000000000000007".
export const LIGO_GW170817 = {
  distanceLightYears: 1e8, // "over a hundred million": a lower bound
  gapSeconds: 1.7,
  fractionLow: -3e-15,
  fractionHigh: 7e-16,
} as const

// How big the arrival gap is as a fraction of the whole travel time: gap ÷ (distance in light-years × seconds in a year). Our own arithmetic for the page's
// "about 4 parts in a billion billion" (Fermi) and about 5.4 × 10⁻¹⁶ (LIGO, which uses the distance's lower bound).
export function gapOverTravelTime(gapSeconds: number, distanceLightYears: number): number {
  if (!(gapSeconds >= 0) || !Number.isFinite(gapSeconds)) throw new RangeError('The gap must be a non-negative number of seconds.')
  if (!(distanceLightYears > 0) || !Number.isFinite(distanceLightYears)) throw new RangeError('The distance must be a positive number of light-years.')
  return gapSeconds / (distanceLightYears * SECONDS_PER_YEAR)
}

// ---- Step 10 (2026-12-19): the field guide ("The interval field guide"). Draft wording: docs/audit/spacetime-geometry/01-fieldguide-draft-wording.md ----
// Numbers the guide shows. No new physics: the observers' readings come from runIntervalExperiment above (time dilation, Experiment 3; Lorentz transformation,
// Experiment 11), and the hyperbola is the set of every (distance, time) pair whose time² − distance² equals the clock's own tick squared.

// NIST, "The Meter" (updated 28 May 2026): since 1983 the metre is defined from the speed of light, "locked" at 299,792,458 m/s exactly, so a light-second is exactly this many km.
export const LIGHT_SECOND_KM = 299_792.458
// NASA, Moon Fact Sheet (last updated 11 January 2024): the Moon's orbit has a semimajor axis of 0.3844 × 10⁶ km. The distance really ranges from about 357,000 to 407,000 km.
export const MOON_DISTANCE_KM = 384_400

// ESO, press release eso1733 (16 October 2017): GW170817 was detected on 17 August 2017 and "about two seconds later" two space observatories saw a short gamma-ray
// burst from the same area; the source was "about 130 million light-years from Earth" (the galaxy NGC 4993). ESO gives no more exact gap; LIGO's page says 1.7 s (above).
export const ESO_GW170817 = {
  distanceLightYears: 1.3e8,
  gapSecondsApprox: 2,
} as const

// A distance in light-seconds, in kilometres.
export function lightSecondsToKm(lightSeconds: number): number {
  return lightSeconds * LIGHT_SECOND_KM
}

// How many Moon distances a distance in light-seconds is (the Moon is about 1.28 light-seconds away).
export function moonDistancesForLightSeconds(lightSeconds: number): number {
  return lightSecondsToKm(Math.abs(lightSeconds)) / MOON_DISTANCE_KM
}

// The upper branch of the curve of every reading with the same interval: the time that goes with a given distance between the two events, so that
// time² − distance² = intervalSeconds².
export function intervalCurveTime(distance: number, intervalSeconds: number = CLOCK_TICK_SECONDS): number {
  if (!(intervalSeconds > 0) || !Number.isFinite(distance)) throw new RangeError('The interval must be positive and the distance finite.')
  return Math.sqrt(intervalSeconds * intervalSeconds + distance * distance)
}

export interface ObserverSpeedRow {
  observerSpeed: number
  timeBetween: number
  distanceBetween: number
  intervalSquared: number
  distanceInMoonDistances: number
}

// One row per observer speed, for one clock speed: what that observer reads between the clock's two ticks.
export function readingsForObservers(clockSpeed: number, observerSpeeds: readonly number[]): ObserverSpeedRow[] {
  return observerSpeeds.map((u) => {
    const { passing } = runIntervalExperiment(clockSpeed, u)
    return {
      observerSpeed: u,
      timeBetween: passing.timeBetween,
      distanceBetween: passing.distanceBetween,
      intervalSquared: passing.intervalSquared,
      distanceInMoonDistances: moonDistancesForLightSeconds(passing.distanceBetween),
    }
  })
}

// The five observer speeds the guide's table uses, and the slider (trial values for the guide's picture).
export const GUIDE_OBSERVER_SPEEDS = [-0.9, -0.5, 0, 0.5, 0.9] as const
export const GUIDE_CLOCK_SPEEDS = [0.3, 0.6, 0.9] as const
export const GUIDE_SLIDER = { min: -0.9, max: 0.9, step: 0.05, start: 0.5 } as const

// The biggest gap between any two of the rows' time² − distance² (zero, apart from rounding, if every observer agrees).
export function intervalSpread(rows: readonly { intervalSquared: number }[]): number {
  const values = rows.map((r) => r.intervalSquared)
  return Math.max(...values) - Math.min(...values)
}
