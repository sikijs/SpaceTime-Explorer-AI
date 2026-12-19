import { PROTON_REST_ENERGY_MEV, makeReading, readingFor } from './energyMomentum'
import { timeDilationFactorFor } from './movingClockExperiment'

// Spacetime Geometry, Experiment 7: aberration (docs/experiments/spacetime-geometry/07-aberration.md).
// Units: c = 1, so a speed is a fraction of the speed of light (written β in the specification).
// Angles are in degrees, measured from the direction of travel: 0 is straight ahead, 90 is sideways, 180 is straight behind. A
// star below the line of travel has an angle in (180, 360), the mirror image of the one above it.
// The stars are very far away and at rest in the lab. Only the direction of each star's light is tracked, not its brightness or color.

const TOLERANCE = 1e-9
const TWO_PI_DEGREES = 360

function assertTravelerSpeed(speed: number): void {
  if (!(Number.isFinite(speed) && speed >= 0 && speed < 1)) throw new RangeError(`the traveler's speed must be from 0 up to, but not including, c, got ${speed}`)
}

function assertAngle(angle: number): void {
  if (!Number.isFinite(angle)) throw new RangeError(`an angle must be a finite number of degrees, got ${angle}`)
}

function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180
}

function toDegrees(radians: number): number {
  return (radians * 180) / Math.PI
}

// Puts an angle in the range 0 up to (but not including) 360.
function normalized(angle: number): number {
  const wrapped = angle % TWO_PI_DEGREES
  return wrapped < 0 ? wrapped + TWO_PI_DEGREES : wrapped
}

// The sine and cosine of a direction, with exact values on the line of travel (so that straight ahead and straight behind stay exact).
function directionOf(angle: number): { cos: number; sin: number } {
  const a = normalized(angle)
  if (a === 0) return { cos: 1, sin: 0 }
  if (a === 180) return { cos: -1, sin: 0 }
  return { cos: Math.cos(toRadians(a)), sin: Math.sin(toRadians(a)) }
}

// The direction of a star for an observer moving at `speed` along the line of travel, given its direction for the observer at rest:
//   cos θ' = (cos θ + β) ÷ (1 + β cos θ)    sin θ' = D sin θ ÷ (1 + β cos θ),   D = √(1 − β²).
// Both have the same positive denominator, so the angle is atan2(D sin θ, cos θ + β). That also keeps the star on the same side of the
// line of travel (above or below) and is accurate near 0 and 180 degrees. A negative `speed` gives the inverse (see labAngleOf).
function aberrated(angle: number, speed: number): number {
  const factor = timeDilationFactorFor(speed)
  const { cos, sin } = directionOf(angle)
  return normalized(toDegrees(Math.atan2(factor * sin, cos + speed)))
}

// θ': where the traveler sees a star that the lab sees at θ.
export function travelerAngleOf(labAngleDegrees: number, speed: number): number {
  assertAngle(labAngleDegrees)
  assertTravelerSpeed(speed)
  return aberrated(labAngleDegrees, speed)
}

// The inverse: where the lab sees a star that the traveler sees at θ'. The lab moves at −speed as the traveler measures it.
export function labAngleOf(travelerAngleDegrees: number, speed: number): number {
  assertAngle(travelerAngleDegrees)
  assertTravelerSpeed(speed)
  return aberrated(travelerAngleDegrees, -speed)
}

export interface RayAsMeasured {
  energy: number // E'
  momentumAlongTravelTimesC: number // p_x' c
  momentumAcrossTravelTimesC: number // p_y' c, unchanged by the traveler's motion
  starAngle: number // the direction toward the star, in degrees, from this ray's momentum
}

// The second route to the same angle, from energy and momentum (Experiment 5), as the specification's "Physics Model" derives it.
// The ray from a star at lab angle θ has energy 1 and momentum (−cos θ, −sin θ), because it travels from the star toward the observer.
// Its energy and its momentum along the line of travel change by the transformation of Experiment 5 (`readingFor`); its momentum
// across the line of travel does not change. The direction toward the star is opposite to the ray's momentum.
export function rayAsMeasuredByTraveler(labAngleDegrees: number, speed: number): RayAsMeasured {
  assertAngle(labAngleDegrees)
  assertTravelerSpeed(speed)
  const { cos, sin } = directionOf(labAngleDegrees)
  const along = readingFor(speed, makeReading(1, -cos))
  const across = -sin
  const starAngle = normalized(toDegrees(Math.atan2(-across, -along.momentumTimesC)))
  return { energy: along.energy, momentumAlongTravelTimesC: along.momentumTimesC, momentumAcrossTravelTimesC: across, starAngle }
}

// ---- The ring of stars

export interface SkyStar {
  labAngle: number // θ, in degrees, from 0 up to (but not including) 360
  travelerAngle: number // θ'
}

export type WedgeCounts = {
  aheadOfSideways: number // stars strictly less than 90 degrees from straight ahead
  within30OfAhead: number // stars within 30 degrees of straight ahead
  within30OfBehind: number // stars within 30 degrees of straight behind
}

// The angle between a direction and straight ahead, from 0 to 180, whichever side of the line of travel it is on.
export function angleFromAhead(angle: number): number {
  const a = normalized(angle)
  return a > 180 ? TWO_PI_DEGREES - a : a
}

export function wedgeCounts(angles: number[]): WedgeCounts {
  let aheadOfSideways = 0
  let within30OfAhead = 0
  let within30OfBehind = 0
  for (const angle of angles) {
    const fromAhead = angleFromAhead(angle)
    if (fromAhead < 90 - TOLERANCE) aheadOfSideways += 1
    if (fromAhead <= 30 + TOLERANCE) within30OfAhead += 1
    if (fromAhead >= 150 - TOLERANCE) within30OfBehind += 1
  }
  return { aheadOfSideways, within30OfAhead, within30OfBehind }
}

export interface SkyResult {
  speed: number
  timeDilationFactor: number // D = √(1 − speed²), as in Experiment 3
  stars: SkyStar[]
  countsLab: WedgeCounts
  countsTraveler: WedgeCounts
  sidewaysStarTravelerAngle: number // the traveler's angle for the star the lab sees at 90 degrees: arccos(speed)
  labAngleSeenAsSideways: number // the lab angle that the traveler sees at 90 degrees: arccos(−speed)
}

// The ring of `starCount` stars, evenly spaced in the lab's sky starting straight ahead, as the lab and as the traveler see it.
export function runSky(speed: number, starCount = 24): SkyResult {
  assertTravelerSpeed(speed)
  if (!(Number.isInteger(starCount) && starCount >= 1)) throw new RangeError(`the number of stars must be a whole number from 1 up, got ${starCount}`)
  const stars: SkyStar[] = []
  for (let i = 0; i < starCount; i += 1) {
    const labAngle = (TWO_PI_DEGREES * i) / starCount
    stars.push({ labAngle, travelerAngle: travelerAngleOf(labAngle, speed) })
  }
  return {
    speed,
    timeDilationFactor: timeDilationFactorFor(speed),
    stars,
    countsLab: wedgeCounts(stars.map((star) => star.labAngle)),
    countsTraveler: wedgeCounts(stars.map((star) => star.travelerAngle)),
    sidewaysStarTravelerAngle: travelerAngleOf(90, speed),
    labAngleSeenAsSideways: labAngleOf(90, speed),
  }
}

// The everyday comparison used by the tutor: if starlight were rain falling at speed 1 past a vehicle moving at `speed`, a star that
// the lab sees sideways would be seen at 90° − arctan(speed) from straight ahead.
export function rainRuleSidewaysAngle(speed: number): number {
  assertTravelerSpeed(speed)
  return 90 - toDegrees(Math.atan(speed))
}

// ---- The prediction, its white mark and the check-up (audit of 2026-11-23; docs/audit/spacetime-geometry/07-draft-wording.md, sections 2, 5 and 8)
// None of this changes a function above; Experiments 8 and 9 import from this module.

// The learner's guess about the star the lab sees exactly sideways: seen sideways again, ahead of sideways (nearer the direction of travel) or behind.
export type SidewaysGuess = 'same' | 'ahead' | 'behind'

export const SIDEWAYS_ANGLE = 90
// How far a guess arrow is drawn from the sideways position. It is a fixed illustration of a direction: the guess has no angle of its own.
export const GUESS_ARROW_DEGREES = 30

export interface GuessMark {
  startAngle: number // where the white mark starts on the ring: the sideways position, as the lab sees the star
  endAngle: number // where the arrow ends; equal to startAngle for "same", which has no arrow
  hasArrow: boolean
}

// The white mark for a guess. It depends on the guess only, never on the speed.
export function guessMarkFor(guess: SidewaysGuess): GuessMark {
  if (guess === 'ahead') return { startAngle: SIDEWAYS_ANGLE, endAngle: SIDEWAYS_ANGLE - GUESS_ARROW_DEGREES, hasArrow: true }
  if (guess === 'behind') return { startAngle: SIDEWAYS_ANGLE, endAngle: SIDEWAYS_ANGLE + GUESS_ARROW_DEGREES, hasArrow: true }
  return { startAngle: SIDEWAYS_ANGLE, endAngle: SIDEWAYS_ANGLE, hasArrow: false }
}

// Which side of sideways the traveler really sees the star the lab sees sideways, from the traveler's angle for it.
export function realSidewaysSide(speed: number): SidewaysGuess {
  const angle = travelerAngleOf(SIDEWAYS_ANGLE, speed)
  if (Math.abs(angle - SIDEWAYS_ANGLE) <= TOLERANCE) return 'same'
  return angle < SIDEWAYS_ANGLE ? 'ahead' : 'behind'
}

// Used only by the tutor, after the learner has predicted and watched.
export function predictionMatches(guess: SidewaysGuess, speed: number): boolean {
  return guess === realSidewaysSide(speed)
}

export const CHECK_UP_LAB_ANGLES = [0, 30, 60, 90, 120, 150, 180]

export interface AberrationCheckUp {
  largestRouteDifference: number // degrees; the formula against the energy-and-momentum route, over CHECK_UP_LAB_ANGLES
  aheadStarTravelerAngle: number // the traveler's angle for the star the lab sees at 0
  behindStarTravelerAngle: number // the traveler's angle for the star the lab sees at 180
  labStarCount: number
  travelerStarCount: number
  orderUnchanged: boolean // going round the ring, the traveler's angles still increase from star to star
}

// The check-up of Part 3: the page's numbers checked against its own physics. No published range exists for any row, so each is read as "the same".
export function aberrationCheckUp(speed: number, starCount = 24): AberrationCheckUp {
  assertTravelerSpeed(speed)
  const sky = runSky(speed, starCount)
  let largest = 0
  for (const labAngle of CHECK_UP_LAB_ANGLES) {
    const formula = travelerAngleOf(labAngle, speed)
    const route = rayAsMeasuredByTraveler(labAngle, speed).starAngle
    const gap = Math.abs(formula - route)
    largest = Math.max(largest, Math.min(gap, TWO_PI_DEGREES - gap))
  }
  const angles = sky.stars.map((star) => star.travelerAngle)
  let orderUnchanged = true
  for (let i = 1; i < angles.length; i += 1) if (!(angles[i] > angles[i - 1])) orderUnchanged = false
  return {
    largestRouteDifference: largest,
    aheadStarTravelerAngle: travelerAngleOf(0, speed),
    behindStarTravelerAngle: travelerAngleOf(180, speed),
    labStarCount: sky.stars.length,
    travelerStarCount: sky.stars.length,
    orderUnchanged,
  }
}

// The tutor's real example: for a speed far below c, the shift of a star seen at right angles to the motion is about speed ÷ c, as an angle in radians.
// Computed here, not a published value (the published constant of aberration is not used until its source has been read).
export const SPEED_OF_LIGHT_KM_PER_S = 299792.458
export function smallSpeedShiftArcseconds(speedKmPerS: number): number {
  if (!(Number.isFinite(speedKmPerS) && speedKmPerS >= 0 && speedKmPerS < SPEED_OF_LIGHT_KM_PER_S)) {
    throw new RangeError(`the speed must be from 0 up to, but not including, c, got ${speedKmPerS} km/s`)
  }
  return toDegrees(Math.atan(speedKmPerS / SPEED_OF_LIGHT_KM_PER_S)) * 3600
}

// ---- The cause, for the tutor's explanation and its drawing (audit of 2026-11-23; docs/audit/spacetime-geometry/07-draft-wording-cause.md)
// The ray from the star the lab sees exactly sideways, as the traveler measures it, in the units of the specification's "Physics Model" (the ray's energy for the lab is 1).
// It uses the energy-and-momentum route that already exists (`rayAsMeasuredByTraveler`); no new physics.
export interface SidewaysRayPush {
  labPushAcross: number // the lab's push across the line of travel: 1
  labPushAlong: number // the lab's push along the line of travel: 0
  travelerPushAcross: number // unchanged by the traveler's motion: 1
  travelerPushBackward: number // the new push toward the back of the traveler: speed ÷ D
  travelerEnergy: number // 1 ÷ D
  travelerPushSize: number // √(across² + backward²), equal to the energy for light
  starAngle: number // the angle from straight ahead at which the traveler sees the star, from the direction opposite to the push
  rainRulePushBackward: number // what the rain rule would give for the push toward the back: the speed itself
  rainRuleAngle: number // the rain rule's angle for the sideways star
}

export function sidewaysRayPush(speed: number): SidewaysRayPush {
  assertTravelerSpeed(speed)
  const ray = rayAsMeasuredByTraveler(SIDEWAYS_ANGLE, speed)
  const across = Math.abs(ray.momentumAcrossTravelTimesC)
  const backward = -ray.momentumAlongTravelTimesC
  return {
    labPushAcross: 1,
    labPushAlong: 0,
    travelerPushAcross: across,
    travelerPushBackward: backward,
    travelerEnergy: ray.energy,
    travelerPushSize: Math.hypot(across, backward),
    starAngle: ray.starAngle,
    rainRulePushBackward: speed,
    rainRuleAngle: rainRuleSidewaysAngle(speed),
  }
}

// ---- Added detail (2 December 2026, docs/audit/spacetime-geometry/07-enrichment-draft-wording.md, approved by the owner the same day).
// Sources read the same day (the papers as abstracts only):
// Planck Collaboration, "Planck 2013 results. XXVII. Doppler boosting of the CMB: Eppur si muove" (arXiv 1303.5087, A&A 571, A27, 2014): an accepted
// amplitude v/c = 0.00123, or v = 369 km/s; measured 384 ± 78 (stat.) ± 115 (syst.) km/s; "an order 0.1% effect".
export const PLANCK_CMB_SPEED_FRACTION = 0.00123
export const PLANCK_CMB_SPEED_KM_PER_S = 369
export const PLANCK_MEASURED_SPEED_KM_PER_S = 384
export const PLANCK_MEASURED_SPEED_STAT_ERROR_KM_PER_S = 78
export const PLANCK_MEASURED_SPEED_SYST_ERROR_KM_PER_S = 115
// Gaia Collaboration, Klioner and others, "Gaia EDR3: Acceleration of the Solar System from Gaia astrometry" (arXiv 2012.02036, A&A 649, A9, 2021):
// (2.32 ± 0.16) × 10⁻¹⁰ m/s², or 7.33 ± 0.51 km/s per million years; a proper-motion amplitude of 5.05 ± 0.35 microarcseconds a year.
export const GAIA_SOLAR_ACCELERATION_M_PER_S2 = 2.32e-10
export const GAIA_SOLAR_ACCELERATION_KM_PER_S_PER_MYR = 7.33
export const GAIA_SOLAR_ACCELERATION_PROPER_MOTION_MICROARCSEC_PER_YEAR = 5.05
// A year in seconds (365.25 days).
export const SECONDS_PER_YEAR = 31_557_600

// An acceleration in metres per second each second, as a change of speed in kilometres per second in a million years (× seconds in a year × 10⁶ ÷ 1,000).
export function accelerationKmPerSPerMillionYears(metresPerSecondSquared: number): number {
  if (!(Number.isFinite(metresPerSecondSquared) && metresPerSecondSquared >= 0)) {
    throw new RangeError(`the acceleration must be 0 or more, got ${metresPerSecondSquared}`)
  }
  return (metresPerSecondSquared * SECONDS_PER_YEAR * 1e6) / 1000
}

// Light that a source moving at `speed` (a fraction of c) emits at right angles to its motion, as the source itself measures, leaves at
// cos θ = speed from the line of motion, as the lab measures it. Computed here with this experiment's rule, not a published value.
export function sidewaysLightFromFastSourceDegrees(speed: number): number {
  assertTravelerSpeed(speed)
  return toDegrees(Math.acos(speed))
}


// ---- Field guide (Step 10, 19 December 2026; docs/audit/spacetime-geometry/07-fieldguide-draft-wording.md) ----
// "How big is the shift?": the shift of the star the lab sees exactly sideways, for real speeds. Sources read on 19 December 2026 (through helpers): NASA, "NASA's Parker Solar Probe Makes
// History With Closest Pass to Sun" (27 December 2024: "430,000 miles per hour"; the page does not say what the speed is relative to and gives no km/s figure); MacTutor's biography of James Bradley
// (University of St Andrews: Bradley invited to Kew in December 1725; sunlight takes "8 minutes 12 seconds" by his figure, "8 minutes 20 seconds" today; the star's change over six months "about a one
// hundredth of a degree"); CERN's "Large Hadron Collider" page (6.8 TeV per proton, read on 19 December 2026 for Experiment 5); NASA's Earth Fact Sheet (29.78 km/s); Planck (369 km/s).
export const EARTH_ORBITAL_SPEED_KM_PER_S = 29.78
export const PARKER_SPEED_MILES_PER_HOUR = 430_000
export const KILOMETRES_PER_MILE = 1.609344 // the exact international mile
export const LHC_BEAM_PROTON_KINETIC_ENERGY_GEV = 6800
export const BRADLEY_SUNLIGHT_TRAVEL_SECONDS = 8 * 60 + 12
export const MODERN_SUNLIGHT_TRAVEL_SECONDS = 8 * 60 + 20
export const BRADLEY_SIX_MONTH_CHANGE_DEGREES = 0.01

export function parkerSpeedKmPerS(): number {
  return (PARKER_SPEED_MILES_PER_HOUR * KILOMETRES_PER_MILE) / 3600
}

export function speedFractionOfKmPerS(speedKmPerS: number): number {
  if (!(Number.isFinite(speedKmPerS) && speedKmPerS >= 0 && speedKmPerS < SPEED_OF_LIGHT_KM_PER_S)) {
    throw new RangeError(`the speed must be from 0 up to, but not including, c, got ${speedKmPerS} km/s`)
  }
  return speedKmPerS / SPEED_OF_LIGHT_KM_PER_S
}

// A proton's speed (a fraction of c) from its energy of motion in GeV: γ = 1 + K ÷ (its rest energy), β = √(1 − 1/γ²).
export function protonSpeedFractionFromKineticGeV(kineticGeV: number): number {
  if (!(Number.isFinite(kineticGeV) && kineticGeV >= 0)) throw new RangeError(`the energy must be zero or more, got ${kineticGeV}`)
  const gamma = 1 + (kineticGeV * 1000) / PROTON_REST_ENERGY_MEV
  return Math.sqrt(1 - 1 / (gamma * gamma))
}

// How far the star the lab sees exactly sideways is pulled toward straight ahead, in arcseconds: 90° − θ' where cos θ' = β, which is arcsin β. It never reaches more than 90°.
export function sidewaysShiftArcseconds(speed: number): number {
  if (!(Number.isFinite(speed) && speed >= 0 && speed < 1)) throw new RangeError(`the speed must be from 0 up to, but not including, 1, got ${speed}`)
  return toDegrees(Math.asin(speed)) * 3600
}

export interface GuideSpeedMark {
  id: 'earth' | 'parker' | 'cmb' | 'lhc' | 'sixty'
  label: string
  speed: number
  source: string
}
export function guideSpeedMarks(): GuideSpeedMark[] {
  return [
    { id: 'earth', label: 'Earth around the Sun', speed: speedFractionOfKmPerS(EARTH_ORBITAL_SPEED_KM_PER_S), source: 'NASA Earth Fact Sheet' },
    { id: 'parker', label: 'Parker Solar Probe, December 2024', speed: speedFractionOfKmPerS(parkerSpeedKmPerS()), source: 'NASA, converted here' },
    { id: 'cmb', label: 'The Sun through the microwave background', speed: PLANCK_CMB_SPEED_FRACTION, source: 'Planck Collaboration' },
    { id: 'sixty', label: 'The page’s traveler (0.6c)', speed: 0.6, source: 'this page' },
    { id: 'lhc', label: 'A proton in an LHC beam', speed: protonSpeedFractionFromKineticGeV(LHC_BEAM_PROTON_KINETIC_ENERGY_GEV), source: 'CERN’s 6.8 TeV, converted here' },
  ]
}

// The guide's slider: a speed from 1 km/s up to c, each step multiplying it by the same amount.
export const GUIDE_SPEED_SLIDER = { minExponent: 0, maxExponent: Math.log10(SPEED_OF_LIGHT_KM_PER_S), step: 0.01, startExponent: Math.log10(EARTH_ORBITAL_SPEED_KM_PER_S) }
export function guideSpeedFraction(exponent: number): number {
  return Math.min(10 ** exponent / SPEED_OF_LIGHT_KM_PER_S, 1 - 1e-12)
}

// Bradley's figure for the time sunlight takes, as MacTutor gives it, against today's: how far below, as a fraction.
export function bradleySunlightTimeShortfall(): number {
  return (MODERN_SUNLIGHT_TRAVEL_SECONDS - BRADLEY_SUNLIGHT_TRAVEL_SECONDS) / MODERN_SUNLIGHT_TRAVEL_SECONDS
}
