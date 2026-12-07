// Units: velocity is a fraction of the speed of light (c = 1); distances are in light-seconds.
export const SPEED_OF_LIGHT = 1

// Extracted so Experiment 11's Lorentz transformation can reuse this exact factor (by division)
// instead of duplicating the formula. Behavior of runMovingClockExperiment is unchanged.
export function timeDilationFactorFor(velocity: number): number {
  return Math.sqrt(1 - (velocity * velocity) / (SPEED_OF_LIGHT * SPEED_OF_LIGHT))
}

export interface MovingClockExperimentResult {
  labTimeDuration: number
  velocity: number
  observerElapsedTime: number
  movingClockElapsedTime: number
  timeDilationFactor: number
  timeDifferential: number
  distanceTravelled: number
}

export function runMovingClockExperiment(
  labDurationSeconds: number,
  velocity: number
): MovingClockExperimentResult {
  if (!(labDurationSeconds > 0)) {
    throw new RangeError('Lab duration must be greater than 0')
  }
  if (!(velocity >= 0 && velocity < SPEED_OF_LIGHT)) {
    throw new RangeError('Velocity must satisfy 0 <= v < c')
  }

  const timeDilationFactor = timeDilationFactorFor(velocity)
  const observerElapsedTime = labDurationSeconds
  const movingClockElapsedTime = labDurationSeconds * timeDilationFactor

  return {
    labTimeDuration: labDurationSeconds,
    velocity,
    observerElapsedTime,
    movingClockElapsedTime,
    timeDilationFactor,
    timeDifferential: observerElapsedTime - movingClockElapsedTime,
    distanceTravelled: velocity * SPEED_OF_LIGHT * labDurationSeconds,
  }
}

export interface MovingClockState {
  labClockReading: number
  movingClockReading: number
  distanceTravelled: number
}

// State of both clocks at a lab time during the run (0 <= labTime <= the run's lab duration).
export function movingClockStateAt(
  experiment: MovingClockExperimentResult,
  labTime: number
): MovingClockState {
  if (!(labTime >= 0 && labTime <= experiment.labTimeDuration)) {
    throw new RangeError('Lab time must be between 0 and the run duration')
  }

  return {
    labClockReading: labTime,
    movingClockReading: labTime * experiment.timeDilationFactor,
    distanceTravelled: experiment.velocity * SPEED_OF_LIGHT * labTime,
  }
}

// The bars picture runs from 0 to twice the lab duration, so the lab clock's bar ends halfway and there is room beyond it.
export function movingClockStripScaleEnd(experiment: MovingClockExperimentResult): number {
  return 2 * experiment.labTimeDuration
}

export interface GuessOnBars {
  scaleEnd: number
  fraction: number
  offEdge: 'left' | 'right' | null
  differenceFromMoving: number
  differenceFromLab: number
}

// Where the learner's guess sits on the bars, and how far it is from each clock's real elapsed time. Never changes the result.
export function guessPositionOnBars(experiment: MovingClockExperimentResult, guess: number): GuessOnBars {
  if (!isFinite(guess)) {
    throw new Error('The guess must be a finite number of seconds')
  }
  const scaleEnd = movingClockStripScaleEnd(experiment)
  const raw = scaleEnd > 0 ? guess / scaleEnd : 0
  return {
    scaleEnd,
    fraction: Math.min(1, Math.max(0, raw)),
    offEdge: raw < 0 ? 'left' : raw > 1 ? 'right' : null,
    differenceFromMoving: guess - experiment.movingClockElapsedTime,
    differenceFromLab: guess - experiment.observerElapsedTime,
  }
}

export type MovingClockGuessKind = 'close-to-actual' | 'close-to-lab' | 'other'

// Margin: half the size of the effect. This margin is still awaiting the project owner's confirmation (spec, Implementation notes (tutor)).
export function classifyMovingClockGuess(
  experiment: MovingClockExperimentResult,
  guess: number
): MovingClockGuessKind {
  if (!isFinite(guess)) {
    throw new Error('The guess must be a finite number of seconds')
  }
  const margin = experiment.timeDifferential / 2
  if (Math.abs(guess - experiment.movingClockElapsedTime) <= margin) return 'close-to-actual'
  if (Math.abs(guess - experiment.observerElapsedTime) <= margin) return 'close-to-lab'
  return 'other'
}

export interface TimeDilationWorkedNumbers {
  vSquared: number
  oneMinusVSquared: number
  factor: number
}

// The three steps of the factor sqrt(1 - v^2), for the tutor's "Your numbers" paragraph.
export function timeDilationWorkedNumbers(velocity: number): TimeDilationWorkedNumbers {
  if (!(velocity >= 0 && velocity < SPEED_OF_LIGHT)) {
    throw new RangeError('Velocity must satisfy 0 <= v < c')
  }
  const vSquared = (velocity * velocity) / (SPEED_OF_LIGHT * SPEED_OF_LIGHT)
  return { vSquared, oneMinusVSquared: 1 - vSquared, factor: timeDilationFactorFor(velocity) }
}

// --- Added detail (2026-12-06): the scale of speeds and the size of the effect at everyday speeds
// (docs/audit/relativity-of-time-and-motion/03-enrichment-draft-wording.md). Every number the ladder, the tutor points and the field guide
// quote comes from here (CLAUDE.md §9). ---
// Sources, fetched 2026-12-06 through a summarising fetch tool: NIST "Meet the Constants" (299,792,458 m/s); NASA Science (Parker Solar Probe,
// "430,000 miles per hour"); NASA (space station, "17,500 mph"); NASA Glenn (larger airliners "roughly 600 mph"); CDC ("Walking briskly (2.5 miles
// per hour or faster)", a threshold and not a typical speed); NASA "Voyager 1: What Is a Light-Day" (the Moon 238,855 miles, 384,400 km);
// NIST news 2010 ("about 20 miles per hour"); arXiv:1409.7951 (about one-third the speed of light, within 2.3 ppb); CERN "History of the Muon"
// (2.2 µs); CERN Courier (0.9994c, 0.1%). NASA gives miles an hour only: the kilometres are our conversion.

export const C_KM_PER_SECOND = 299792.458
export const KM_PER_MILE = 1.609344
export const SECONDS_PER_HOUR = 3600
export const SECONDS_PER_YEAR = 365.25 * 86400
export const MOON_DISTANCE_KM = 384400

export function mphToKmPerSecond(milesPerHour: number): number {
  if (!isFinite(milesPerHour) || milesPerHour < 0) throw new RangeError('The speed must be zero or more miles an hour')
  return (milesPerHour * KM_PER_MILE) / SECONDS_PER_HOUR
}

// A speed in km/s as a fraction of c (0 <= v < c).
export function speedFractionOfC(kmPerSecond: number): number {
  if (!isFinite(kmPerSecond) || kmPerSecond < 0 || kmPerSecond >= C_KM_PER_SECOND) throw new RangeError('The speed must satisfy 0 <= v < c')
  return kmPerSecond / C_KM_PER_SECOND
}

// How many times faster half the speed of light is than the given speed.
export function speedRatioToHalfC(kmPerSecond: number): number {
  if (!isFinite(kmPerSecond) || kmPerSecond <= 0) throw new RangeError('The speed must be greater than 0')
  return (0.5 * C_KM_PER_SECOND) / kmPerSecond
}

// Seconds a moving clock falls behind per second of lab time: 1 - sqrt(1 - v^2). Written as v^2 / (1 + sqrt(1 - v^2)), which is exactly the same
// but keeps its digits for tiny speeds, where 1 - sqrt(1 - v^2) loses them all.
export function timeLostPerSecond(velocityFractionOfC: number): number {
  const v = velocityFractionOfC
  if (!(v >= 0 && v < 1)) throw new RangeError('Velocity must satisfy 0 <= v < c')
  return (v * v) / (1 + Math.sqrt(1 - v * v))
}

// Seconds a clock moving steadily at the given speed counts less than a clock at rest, over the given lab seconds.
export function timeLostOver(speedKmPerSecond: number, labSeconds: number): number {
  if (!isFinite(labSeconds) || labSeconds < 0) throw new RangeError('The time must be zero or more seconds')
  return timeLostPerSecond(speedFractionOfC(speedKmPerSecond)) * labSeconds
}

// Seconds for something moving at the given speed to cover the Earth-Moon distance.
export function moonTravelSeconds(speedKmPerSecond: number): number {
  if (!isFinite(speedKmPerSecond) || speedKmPerSecond <= 0) throw new RangeError('The speed must be greater than 0')
  return MOON_DISTANCE_KM / speedKmPerSecond
}

export interface SpeedRung {
  id: 'walking' | 'airliner' | 'station' | 'parker'
  label: string
  milesPerHour: number
  source: string
  kmPerSecond: number
  velocityFractionOfC: number
  timesSlowerThanHalfC: number
}

const RUNGS = [
  { id: 'walking', label: 'Brisk walking (CDC threshold)', milesPerHour: 2.5, source: 'CDC, "How to Measure Physical Activity Intensity" (a threshold for brisk walking, not a typical speed)' },
  { id: 'airliner', label: 'A large airliner, roughly', milesPerHour: 600, source: 'NASA Glenn, "Is a Mach 4 Passenger Jet Possible?"' },
  { id: 'station', label: 'The International Space Station', milesPerHour: 17500, source: 'NASA, "What Is the International Space Station?"' },
  { id: 'parker', label: "Parker Solar Probe's record pass", milesPerHour: 430000, source: 'NASA Science, "NASA\'s Parker Solar Probe Makes History With Closest Pass to Sun"' },
] as const

// The ladder of real speeds, slowest first, each with its km/s, its fraction of c and how many times slower it is than half the speed of light.
export function speedLadder(): SpeedRung[] {
  return RUNGS.map((r) => {
    const kmPerSecond = mphToKmPerSecond(r.milesPerHour)
    return { ...r, kmPerSecond, velocityFractionOfC: speedFractionOfC(kmPerSecond), timesSlowerThanHalfC: speedRatioToHalfC(kmPerSecond) }
  })
}

// The real tests the tutor names, as their pages state them (never to be ranked by number alone).
export const REAL_TESTS = {
  nistCarMilesPerHour: 20,
  ringFractionOfC: 1 / 3,
  ringPartsPerBillion: 2.3,
  muonLifetimeMicroseconds: 2.2,
  farleyFractionOfC: 0.9994,
  farleyPercent: 0.1,
} as const
