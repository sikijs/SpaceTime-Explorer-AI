// Spacetime Geometry, Experiment 4: what you see is the past.
// A ship flies straight toward the lab's eye (at position 0) or straight away from it, at a steady speed.
// Everything here is straight-line motion plus the travel time of light: no relativistic formula is used.
// Units: speed is a fraction of c (c = 1); time in seconds, distance in light-seconds.

export type Direction = 'approaching' | 'receding'

export interface ShipSample {
  lookingTime: number // T, on the lab's clock
  measuredPosition: number // where the lab works out the ship is at lab time T
  seenPosition: number // where the ship looks to be at looking time T
  emissionTime: number // the earlier lab time at which the light now arriving left the ship
}

export interface SeeingExperimentResult {
  measuredSpeed: number
  imageSpeed: number
  distanceCovered: number
  measuredDuration: number // lab time the ship takes to cover the distance
  imageDuration: number // looking time over which the image covers the same distance
  firstLooking: number
  lastLooking: number
  samples: ShipSample[]
}

// The two fixed runs (Decision 4): the ship covers 4 light-seconds, and never crosses the eye.
export const RUN_DISTANCE = 4
const APPROACHING_START = 5
const RECEDING_START = 1
export const SAMPLE_COUNT = 41

function checkSpeed(speed: number): void {
  if (!(speed > 0 && speed < 1)) throw new RangeError(`speed must be above 0 and below c, got ${speed}`)
}

function startPosition(direction: Direction): number {
  return direction === 'approaching' ? APPROACHING_START : RECEDING_START
}

function sign(direction: Direction): number {
  return direction === 'approaching' ? -1 : 1
}

// The ship's measured position at lab time t: x(t) = x0 + s × v × t.
export function measuredPositionAt(direction: Direction, speed: number, labTime: number): number {
  return startPosition(direction) + sign(direction) * speed * labTime
}

// Light from the ship at (t, x(t)) reaches the eye at T(t) = t + |x(t)|. The ship stays on the right of the eye in
// both runs, so |x(t)| = x(t) and T(t) is a straight line in t.
function lookingTimeFor(direction: Direction, speed: number, emissionTime: number): number {
  return emissionTime + Math.abs(measuredPositionAt(direction, speed, emissionTime))
}

export function lookingRange(direction: Direction, speed: number): { first: number; last: number } {
  checkSpeed(speed)
  const duration = RUN_DISTANCE / speed
  return { first: lookingTimeFor(direction, speed, 0), last: lookingTimeFor(direction, speed, duration) }
}

// Solves  t + |x(t)| = T  for the emission time t (a linear equation), then reads off x(t).
export function seenAt(direction: Direction, speed: number, lookingTime: number): ShipSample {
  const { first, last } = lookingRange(direction, speed)
  if (!(lookingTime >= first && lookingTime <= last)) {
    throw new RangeError(`lookingTime must be between ${first} and ${last}, got ${lookingTime}`)
  }
  // t + x0 + s v t = T  →  t = (T − x0) ÷ (1 + s v)
  const emissionTime = (lookingTime - startPosition(direction)) / (1 + sign(direction) * speed)
  return {
    lookingTime,
    measuredPosition: measuredPositionAt(direction, speed, lookingTime),
    seenPosition: measuredPositionAt(direction, speed, emissionTime),
    emissionTime,
  }
}

export function runSeeingExperiment(direction: Direction, speed: number): SeeingExperimentResult {
  const { first, last } = lookingRange(direction, speed)
  const samples: ShipSample[] = []
  for (let i = 0; i < SAMPLE_COUNT; i++) {
    samples.push(seenAt(direction, speed, first + ((last - first) * i) / (SAMPLE_COUNT - 1)))
  }
  const start = samples[0]
  const end = samples[samples.length - 1]
  const distanceCovered = Math.abs(end.seenPosition - start.seenPosition)
  const imageDuration = end.lookingTime - start.lookingTime
  return {
    measuredSpeed: speed,
    imageSpeed: distanceCovered / imageDuration,
    distanceCovered,
    measuredDuration: end.emissionTime - start.emissionTime,
    imageDuration,
    firstLooking: first,
    lastLooking: last,
    samples,
  }
}

// ---- The audit update (2026-11-21): Part 1's fixed case, the strip of image speeds, the check-up ----

// Part 1 is fixed on a spaceship coming toward the lab at 0.6c (the specification's headline case: the image looks to move at 1.5c).
export const PART_ONE_DIRECTION: Direction = 'approaching'
export const PART_ONE_SPEED = 0.6

// The image's speed from the two arrival times is v / (1 - v) approaching and v / (1 + v) receding (the same straight-line motion plus the light's travel
// time, no relativity). The run measures it from its samples; this closed form is the shortcut used by the check-up.
export function closedFormImageSpeed(direction: Direction, speed: number): number {
  checkSpeed(speed)
  return direction === 'approaching' ? speed / (1 - speed) : speed / (1 + speed)
}

export type SpeedGuess = 'slower' | 'same' | 'faster'

// What the tutor marks the guess against: how the image's speed compares with the spaceship's real speed. 'same' is never the result for a speed
// above 0 and below c, because v / (1 - v) is more than v and v / (1 + v) is less.
export function imageComparedWithShip(direction: Direction, speed: number): SpeedGuess {
  const image = closedFormImageSpeed(direction, speed)
  if (Math.abs(image - speed) < 1e-9) return 'same'
  return image > speed ? 'faster' : 'slower'
}

// The strip of image speeds in Panel B: a linear scale from 0 to 2c (so Part 1's 1.5c fits), 0 at the left end and 1 at the right.
export const STRIP_MAX_C = 2

export function stripPosition(speedInC: number): number {
  if (!(speedInC >= 0)) throw new RangeError(`speed must be 0 or more, got ${speedInC}`)
  return Math.min(1, speedInC / STRIP_MAX_C)
}

// The stretch of the strip a guess names, in c: 'slower' from 0 up to the real speed, 'same' the tick at the real speed, 'faster' from the real speed
// to the end of the strip. It is only a marker for an answer that has no size of its own.
export function guessStretch(guess: SpeedGuess, speed: number): { from: number; to: number } {
  checkSpeed(speed)
  if (guess === 'slower') return { from: 0, to: speed }
  if (guess === 'same') return { from: speed, to: speed }
  return { from: speed, to: STRIP_MAX_C }
}

export type CheckUpReading = 'the same' | 'more' | 'less'

export interface CheckUpRow {
  id: 'image-speed' | 'image-distance' | 'image-time'
  page: number
  expected: number
  reading: CheckUpReading
  gap: number
}

// The page's numbers set beside what the same physics gives. "The same" means the same at the two decimals the page shows.
function reading(page: number, expected: number): CheckUpReading {
  if (Math.abs(page - expected) < 0.005) return 'the same'
  return page > expected ? 'more' : 'less'
}

export function checkUpRows(direction: Direction, speed: number): CheckUpRow[] {
  const run = runSeeingExperiment(direction, speed)
  const shipDistance = Math.abs(measuredPositionAt(direction, speed, run.measuredDuration) - measuredPositionAt(direction, speed, 0))
  const row = (id: CheckUpRow['id'], page: number, expected: number): CheckUpRow => ({
    id,
    page,
    expected,
    reading: reading(page, expected),
    gap: Math.abs(page - expected),
  })
  return [
    row('image-speed', run.imageSpeed, closedFormImageSpeed(direction, speed)),
    row('image-distance', run.distanceCovered, shipDistance),
    row('image-time', run.imageDuration, run.measuredDuration),
  ]
}

// ---------------------------------------------------------------------------------------------------------------------------------
// Numbers for tutor points 7 to 9 (added 2 December 2026; docs/audit/spacetime-geometry/04-enrichment-draft-wording.md). Real jets move at an
// angle to our line of sight, and what is measured on the sky is the sideways motion. Its formula, from Marshall Cohen's essay on the NASA/IPAC
// Extragalactic Database ("the apparent transverse velocity ... a maximum value ... when cos θ = β"; the essay's Greek letters are pictures,
// so its structure was read and the formula checked here), is v/c = β sin θ ÷ (1 − β cos θ). The pages were read on 2 December 2026 in their own
// text. Nothing here changes the run, and none of the functions above is used or changed.
// ---------------------------------------------------------------------------------------------------------------------------------

// NRAO press release, 31 August 1994 (GRS 1915+105): the approaching blob "apparently moving at 125 percent of the speed of light"; the material
// "actually is moving at 92 percent of light speed". The release gives no angle.
export const NRAO_1994 = { apparentC: 1.25, realBeta: 0.92 } as const

// NASA, "Hubble Spots Ultra-Speedy Jet Blasting from Star Crash" (updated 31 March 2025): an apparent velocity of seven times the speed of light
// (Hubble), later four times (radio); the jet "at least at 99.97% the speed of light".
export const GW170817_JET = { hubbleApparentC: 7, radioApparentC: 4, leastBeta: 0.9997 } as const

// Apparent speeds of knots in the M87 jet (the same knot, HST-1, appears in several): the sources disagree and the page does not choose.
//   Biretta, Sparks and Macchetto 1999 (ApJ 520, 621): eight features at 4c to 6c; new features from HST-1 East at 6c.
//   arXiv 1905.04330 (2019, X-ray): HST-1 at 6.3 ± 0.4c, Knot D at 2.4 ± 0.6c.   arXiv 2404.19272 (2024, Chandra): HST-1 at 6.6 ± 0.9c.
//   arXiv 2601.18893 (2026, Hubble): HST-1 at 1.04 ± 0.04c in 2002 to 2005 and about 2.1 ± 0.05c in 2005 to 2022.
export const M87_HST1_MEASUREMENTS = [
  { source: 'Biretta, Sparks and Macchetto 1999', apparentC: 6, plusMinus: null, note: 'new features from HST-1 East' },
  { source: 'arXiv 1905.04330 (2019, X-ray)', apparentC: 6.3, plusMinus: 0.4, note: 'HST-1' },
  { source: 'arXiv 2404.19272 (2024, Chandra)', apparentC: 6.6, plusMinus: 0.9, note: 'HST-1' },
  { source: 'arXiv 2601.18893 (2026, Hubble), 2002 to 2005', apparentC: 1.04, plusMinus: 0.04, note: 'HST-1' },
  { source: 'arXiv 2601.18893 (2026, Hubble), 2005 to 2022', apparentC: 2.1, plusMinus: 0.05, note: 'HST-1' },
] as const

// NASA Glenn, "Seeing the Earth, Moon, and Sun to Scale" (no date shown): the Moon "about 1.3 light-seconds away (240,000 miles)", the Sun
// "8.3 light-minutes away (93,000,000 miles)". NASA's Hubble pages: Andromeda 2.5 million light-years away.
export const MOON_MILES = 240_000
export const SUN_MILES = 93_000_000
export const ANDROMEDA_LIGHT_YEARS = 2.5e6

// The sideways apparent speed of a blob moving at β (a fraction of c) at an angle θ (degrees) to the line of sight, as a fraction of c. For a
// blob coming toward us (θ below 90 degrees) it is β sin θ ÷ (1 − β cos θ); for one going away (θ above 90 degrees) the same formula gives the
// smaller receding value, because cos θ is negative.
export function sidewaysApparentSpeed(beta: number, thetaDegrees: number): number {
  const theta = (thetaDegrees * Math.PI) / 180
  return (beta * Math.sin(theta)) / (1 - beta * Math.cos(theta))
}

// The greatest sideways apparent speed any angle can give: βγ, reached where cos θ = β.
export function greatestApparentSpeed(beta: number): number {
  return beta / Math.sqrt(1 - beta * beta)
}

// The real speed (a fraction of c) below which no angle can make the sideways apparent speed exceed 1: βγ = 1 gives β = 1 ÷ √2.
export function leastSpeedForSuperluminal(): number {
  return 1 / Math.sqrt(2)
}

// The two angles (degrees) at which a blob moving at β gives the stated apparent speed, one below and one above the angle of the greatest value
// (cos θ = β), or null when the apparent speed is above the greatest value or not positive.
export function anglesForApparentSpeed(beta: number, apparent: number): { small: number; large: number } | null {
  if (apparent <= 0 || apparent > greatestApparentSpeed(beta)) return null
  const peak = Math.acos(beta)
  const solve = (low: number, high: number, rising: boolean) => {
    for (let i = 0; i < 100; i++) {
      const mid = (low + high) / 2
      const value = sidewaysApparentSpeed(beta, (mid * 180) / Math.PI)
      if (value < apparent === rising) low = mid
      else high = mid
    }
    return ((low + high) / 2 * 180) / Math.PI
  }
  return { small: solve(0, peak, true), large: solve(peak, Math.PI, false) }
}

// ---------------------------------------------------------------------------------------------------------------------------------
// Step 10 (2026-12-19): the field guide ("The seeing the past field guide"). Draft wording: docs/audit/spacetime-geometry/04-fieldguide-draft-wording.md.
// Nothing above changes. The curves reuse `closedFormImageSpeed`; the echo's numbers are NASA's.
// ---------------------------------------------------------------------------------------------------------------------------------

// The real speeds the guide's picture offers on its buttons and slider (a fraction of c). The slider stops at 0.9 so that the approaching image (9c) fits the chart.
export const GUIDE_SPEED_BUTTONS = [0.3, 0.5, 0.6, 0.9] as const
export const GUIDE_SPEED_SLIDER = { min: 0, max: 0.9, step: 0.01, start: 0.6 } as const

export interface ImageSpeedRow {
  speed: number
  approaching: number
  receding: number
  // How many times faster than the real speed the approaching image looks, and how many times slower (as a fraction) the receding image looks.
  approachingTimes: number
  recedingTimes: number
}

export function imageSpeedRow(speed: number): ImageSpeedRow {
  // At rest the image does not move either (the page's formulas are for a moving spaceship, so 0 is handled here).
  if (speed === 0) return { speed, approaching: 0, receding: 0, approachingTimes: 1, recedingTimes: 1 }
  const approaching = closedFormImageSpeed('approaching', speed)
  const receding = closedFormImageSpeed('receding', speed)
  return { speed, approaching, receding, approachingTimes: speed === 0 ? 1 : approaching / speed, recedingTimes: speed === 0 ? 1 : receding / speed }
}

// The real speed (a fraction of c) that gives a stated image speed (a fraction of c), by inverting the two formulas: approaching i = v ÷ (1 − v) gives
// v = i ÷ (1 + i); receding i = v ÷ (1 + v) gives v = i ÷ (1 − i), which exists only for an image speed below 1 (a receding image never looks as fast as light).
export function realSpeedForImageSpeed(direction: Direction, imageSpeed: number): number | null {
  if (!(imageSpeed >= 0) || !Number.isFinite(imageSpeed)) throw new RangeError('The image speed must be a non-negative number.')
  if (direction === 'approaching') return imageSpeed / (1 + imageSpeed)
  return imageSpeed < 1 ? imageSpeed / (1 - imageSpeed) : null
}

// NASA, "Light Echo from Star V838 Monocerotis" (Hubble image page, release date 26 March 2003; credit "NASA, ESA and H.E. Bond (STScI)"): the star is "about 20,000
// light-years" away; "From the first to last image the apparent diameter of the nebula appears to balloon from 4 to 7 light-years. This gives the illusion that the dust is
// expanding into space faster than the speed of light. In reality the dust shells are not expanding at all". The four frames are dated 20 May, 2 September, 28 October and
// 17 December 2002 in the picture itself.
export const V838_MON = {
  distanceLightYears: 20_000,
  firstDiameterLightYears: 4,
  lastDiameterLightYears: 7,
  firstFrame: '2002-05-20',
  lastFrame: '2002-12-17',
} as const

export function daysBetweenDates(first: string, last: string): number {
  const a = Date.parse(`${first}T00:00:00Z`)
  const b = Date.parse(`${last}T00:00:00Z`)
  if (!Number.isFinite(a) || !Number.isFinite(b) || b <= a) throw new RangeError('The last date must be after the first, as YYYY-MM-DD.')
  return (b - a) / 86_400_000
}

// How fast the edge of a ring seems to move outward, as a fraction of c, when its diameter grows from one size to another (in light-years) over some years:
// half the growth in diameter, divided by the time. A light-year a year is the speed of light.
export function apparentEdgeSpeed(diameterStartLightYears: number, diameterEndLightYears: number, years: number): number {
  if (!(years > 0) || !Number.isFinite(years)) throw new RangeError('The time must be a positive number of years.')
  if (!(diameterStartLightYears >= 0) || !(diameterEndLightYears >= diameterStartLightYears)) throw new RangeError('The ring must be growing, from a diameter of at least 0.')
  return (diameterEndLightYears - diameterStartLightYears) / 2 / years
}

export function v838ApparentEdgeSpeed(): number {
  return apparentEdgeSpeed(V838_MON.firstDiameterLightYears, V838_MON.lastDiameterLightYears, daysBetweenDates(V838_MON.firstFrame, V838_MON.lastFrame) / 365.25)
}
