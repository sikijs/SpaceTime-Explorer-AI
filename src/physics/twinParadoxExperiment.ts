import { runMovingClockExperiment } from './movingClockExperiment'
import { LIGHT_YEAR_SECONDS, LEAN_EXAMPLES } from './spacetimeDiagramView'
import { SPEED_OF_LIGHT_METRES_PER_SECOND } from './relativityOfSimultaneityExperiment'

// Simulation layer only (AGENTS.md, "Separation of Responsibilities"): this sets up a round
// trip and hands the resulting lab duration to Experiment 3's own, unmodified physics function.
// No relativistic quantity is computed here — only distance / velocity arithmetic to find how
// long the round trip takes in the lab frame.
export interface TwinParadoxResult {
  distance: number // light-seconds, one-way
  velocity: number // fraction of c
  labElapsedTime: number // total round-trip time for the Earthbound twin
  travelerElapsedTime: number // total elapsed time for the traveling twin
  ageDifference: number // labElapsedTime - travelerElapsedTime
  timeDilationFactor: number // reused from Experiment 3's runMovingClockExperiment
}

export function runTwinParadoxExperiment(distance: number, velocity: number): TwinParadoxResult {
  if (!(distance > 0)) {
    throw new RangeError('Distance must be greater than 0')
  }
  if (!(velocity > 0 && velocity < 1)) {
    throw new RangeError('Velocity must satisfy 0 < v < c (v = 0 would never complete the trip)')
  }

  const oneWayLabTime = distance / velocity
  const labElapsedTime = 2 * oneWayLabTime
  const movingClock = runMovingClockExperiment(labElapsedTime, velocity)

  return {
    distance,
    velocity,
    labElapsedTime,
    travelerElapsedTime: movingClock.movingClockElapsedTime,
    ageDifference: labElapsedTime - movingClock.movingClockElapsedTime,
    timeDilationFactor: movingClock.timeDilationFactor,
  }
}

export type TwinOutcome = 'sameAge' | 'earthOlder' | 'travelerOlder'

// Which twin is older when they meet again, from the run itself (not a fixed answer).
export function olderTwin(result: TwinParadoxResult): TwinOutcome {
  if (result.ageDifference > 0) return 'earthOlder'
  if (result.ageDifference < 0) return 'travelerOlder'
  return 'sameAge'
}

export interface TwinClocksState {
  earthClockReading: number
  travelerClockReading: number
  gap: number // earth reading minus traveler reading at this point of the trip
}

// Both clocks at a point of the trip, as a fraction of it (0 = departure, 1 = reunion). Each leg is at
// the same constant speed, so each clock grows in a straight line and the fraction is all the picture
// needs. Playback speed only decides how fast the fraction advances; it never changes the totals.
export function twinClocksAt(result: TwinParadoxResult, fraction: number): TwinClocksState {
  if (!(fraction >= 0 && fraction <= 1)) {
    throw new RangeError('The fraction of the trip must be between 0 and 1')
  }
  const earthClockReading = fraction * result.labElapsedTime
  const travelerClockReading = fraction * result.travelerElapsedTime
  return { earthClockReading, travelerClockReading, gap: earthClockReading - travelerClockReading }
}

// The two bars share one scale that ends at the Earth twin's total, the longer bar.
export function twinBarScaleEnd(result: TwinParadoxResult): number {
  return result.labElapsedTime
}

export type TwinGuessMarker = 'level' | 'toEarthBar' | 'toTravelerBar'

// The white marker for a guess. A guess has no size, so this only says which way the marker points;
// it never changes the result.
export function guessMarkerFor(guess: TwinOutcome): TwinGuessMarker {
  if (guess === 'earthOlder') return 'toEarthBar'
  if (guess === 'travelerOlder') return 'toTravelerBar'
  return 'level'
}

export interface TwinGuessMarking {
  guessed: TwinOutcome
  actual: TwinOutcome
  guessedActual: boolean
}

// The tutor's marking of the guess in its explanation. Not a score.
export function markTwinGuess(guess: TwinOutcome, result: TwinParadoxResult): TwinGuessMarking {
  const actual = olderTwin(result)
  return { guessed: guess, actual, guessedActual: guess === actual }
}

export interface TwinWorkedNumbers {
  oneWayLabTime: number
  roundTripLabTime: number
  vSquared: number
  oneMinusVSquared: number
  factor: number
  travelerElapsedTime: number
  gap: number
}

// The steps for the worked moment, from the same run, so the page quotes no number of its own.
export function twinWorkedNumbers(distance: number, velocity: number): TwinWorkedNumbers {
  const result = runTwinParadoxExperiment(distance, velocity)
  const vSquared = velocity * velocity
  return {
    oneWayLabTime: distance / velocity,
    roundTripLabTime: result.labElapsedTime,
    vSquared,
    oneMinusVSquared: 1 - vSquared,
    factor: result.timeDilationFactor,
    travelerElapsedTime: result.travelerElapsedTime,
    gap: result.ageDifference,
  }
}

// ---- Added detail (docs/audit/relativity-of-time-and-motion/10-enrichment-draft-wording.md) ----
// Everything below reads or reuses the model above (and Experiment 3's own function); no relativistic quantity is recomputed here.

// The one-way distance of the page's trip, in light-seconds. It used to be a constant in the component; the physics belongs here.
export const TWIN_ONE_WAY_LIGHT_SECONDS = 2

export interface TwinPathPoint {
  position: number // light-seconds from Earth
  time: number // seconds on the Earth twin's clock (lab time)
}

export interface TwinPaths {
  earthPath: [TwinPathPoint, TwinPathPoint]
  // Out to the far point (position = the one-way distance, at half the lab time) and back. The turn is drawn as a sharp corner, the page's
  // simplification (the specification: the turnaround is treated as instantaneous).
  travelerPath: [TwinPathPoint, TwinPathPoint, TwinPathPoint]
  // One tick for every `tickSeconds` of each twin's OWN clock, placed on that twin's path.
  earthTicks: TwinPathPoint[]
  travelerTicks: TwinPathPoint[]
  earthReading: number
  travelerReading: number
}

export function twinPathsFor(result: TwinParadoxResult, tickSeconds: number): TwinPaths {
  if (!(tickSeconds > 0) || !isFinite(tickSeconds)) {
    throw new RangeError('The tick spacing must be a positive, finite number of seconds')
  }
  const total = result.labElapsedTime
  const half = total / 2
  const epsilon = 1e-9
  const earthTicks: TwinPathPoint[] = []
  for (let k = 1; k * tickSeconds <= total + epsilon; k++) earthTicks.push({ position: 0, time: Math.min(k * tickSeconds, total) })
  // The traveling twin's clock runs at a constant fraction of the lab's on both legs, so its k-th tick falls at lab time k * tick / factor.
  const travelerTicks: TwinPathPoint[] = []
  for (let k = 1; k * tickSeconds <= result.travelerElapsedTime + epsilon; k++) {
    const time = Math.min((k * tickSeconds) / result.timeDilationFactor, total)
    const position = time <= half ? result.velocity * time : result.distance - result.velocity * (time - half)
    travelerTicks.push({ position, time })
  }
  return {
    earthPath: [
      { position: 0, time: 0 },
      { position: 0, time: total },
    ],
    travelerPath: [
      { position: 0, time: 0 },
      { position: result.distance, time: half },
      { position: 0, time: total },
    ],
    earthTicks,
    travelerTicks,
    earthReading: total,
    travelerReading: result.travelerElapsedTime,
  }
}

// Einstein's own estimate (1905, end of section 4): a clock taken round a closed path at constant speed v for t seconds comes back about
// (1/2) t v^2 / c^2 seconds slow, with v as a fraction of c (c = 1). Good for slow trips; the exact rule is Experiment 3's.
export function einsteinSmallSpeedGap(labTime: number, velocity: number): number {
  if (!(labTime >= 0) || !isFinite(labTime)) {
    throw new RangeError('The trip time must be a finite number of seconds >= 0')
  }
  if (!(velocity >= 0 && velocity < 1)) {
    throw new RangeError('Velocity must satisfy 0 <= v < c')
  }
  return 0.5 * labTime * velocity * velocity
}

export interface TwinTrip {
  lightYears: number
  velocity: number
  earthYears: number
  travelerYears: number
  gapYears: number
}

// A there-and-back trip of any length in light-years, in years on each twin's clock (a 365.25-day year, our choice, said on the page).
export function twinTripFor(lightYears: number, velocity: number): TwinTrip {
  if (!(lightYears > 0) || !isFinite(lightYears)) {
    throw new RangeError('The one-way distance must be a positive, finite number of light-years')
  }
  const run = runTwinParadoxExperiment(lightYears * LIGHT_YEAR_SECONDS, velocity)
  return {
    lightYears,
    velocity,
    earthYears: run.labElapsedTime / LIGHT_YEAR_SECONDS,
    travelerYears: run.travelerElapsedTime / LIGHT_YEAR_SECONDS,
    gapYears: run.ageDifference / LIGHT_YEAR_SECONDS,
  }
}

export interface TwinTripPlace {
  id: 'proxima' | 'andromeda' | 'langevin'
  label: string
  lightYears: number
  // Where the distance comes from.
  source: string
}

export const TWIN_TRIPS: TwinTripPlace[] = [
  { id: 'proxima', label: 'Proxima Centauri (4.25 light-years)', lightYears: 4.25, source: 'NASA Goddard, "The Nearest Neighbor Star": "Proxima Centauri is slightly closer at 4.25 light years."' },
  { id: 'andromeda', label: 'The Andromeda galaxy (2.5 million light-years)', lightYears: 2.5e6, source: 'NASA Science, "Messier 31 (The Andromeda Galaxy)": 2.5 million light-years' },
  { id: 'langevin', label: "Langevin's star (about 100 light-years)", lightYears: 100, source: "our own derivation from Langevin's 1911 story: one year aboard at a time dilation factor of about 100 is about 100 light-years" },
]

export interface TwinTripSpeed {
  velocity: number
  label: string
  source: string
}

export const TWIN_TRIP_SPEEDS: TwinTripSpeed[] = [
  { velocity: 0.5, label: '0.5c', source: 'this experiment\'s Part 1' },
  { velocity: 0.8, label: '0.8c', source: 'a preset of Part 2' },
  { velocity: 0.9, label: '0.9c', source: 'the top of Part 2' },
  { velocity: 0.99, label: '0.99c', source: 'our own example' },
  { velocity: 0.99995, label: "0.99995c (Langevin's)", source: 'Langevin, 1911 (Wikisource translation): "only one twenty-thousandth less than the velocity of light"' },
]

// Scott Kelly's 340 days aboard the space station (NASA, Twins Study FAQ), at the station's speed (NASA, 28,000 km/h, as in LEAN_EXAMPLES): how
// much slower his clock ran by special relativity ALONE. Gravity makes a clock higher up tick a little faster, which pushes the other way and is
// not counted here. NASA's pages do not mention this; it is our calculation.
export const KELLY_DAYS_IN_SPACE = 340

export function spaceStationYearGapSeconds(): number {
  const station = LEAN_EXAMPLES.find((e) => e.id === 'iss')!
  const velocity = station.metresPerSecond / SPEED_OF_LIGHT_METRES_PER_SECOND
  return runMovingClockExperiment(KELLY_DAYS_IN_SPACE * 86400, velocity).timeDifferential
}
