import { rayAsMeasuredByTraveler, runSky, travelerAngleOf } from './aberration'
import { dopplerFactorFor } from './gravitationalWaveRedshiftExperiment'
import { timeDilationFactorFor } from './movingClockExperiment'

// Spacetime Geometry, Experiment 8: the Doppler effect (docs/experiments/spacetime-geometry/08-doppler-shift.md).
// Units: c = 1, so a speed is a fraction of the speed of light (written β in the specification). Angles are in degrees, measured from
// the direction of travel, as in aberration.ts: 0 is straight ahead, 90 is sideways, 180 is straight behind.
// The stars are very far away and at rest in the lab, and each sends out one pure color. Only the frequency (color) of each star's light
// is tracked, not its brightness.
//
// The rule (from the transformation of a ray's energy in Experiment 5, applied to the ray of Experiment 7): the traveler measures the
// light's energy, and so its frequency, multiplied by (1 + β cos θ) ÷ D, where θ is the star's angle for the lab and D = √(1 − β²).

export const DEFAULT_SOURCE_NM = 550 // the lab's color for every star, a yellow-green near the middle of the visible range
export const VISIBLE_MIN_NM = 400
export const VISIBLE_MAX_NM = 700
const TOLERANCE = 1e-9

function assertTravelerSpeed(speed: number): void {
  if (!(Number.isFinite(speed) && speed >= 0 && speed < 1)) throw new RangeError(`the traveler's speed must be from 0 up to, but not including, c, got ${speed}`)
}

function assertAngle(angle: number): void {
  if (!Number.isFinite(angle)) throw new RangeError(`an angle must be a finite number of degrees, got ${angle}`)
}

function assertWavelength(wavelength: number): void {
  if (!(Number.isFinite(wavelength) && wavelength > 0)) throw new RangeError(`a wavelength must be a positive number of nanometres, got ${wavelength}`)
}

// cos of an angle in degrees, exact on the line of travel (so that straight ahead and straight behind stay exact).
function cosOf(angle: number): number {
  const a = ((angle % 360) + 360) % 360
  if (a === 0) return 1
  if (a === 180) return -1
  if (a === 90 || a === 270) return 0
  return Math.cos((a * Math.PI) / 180)
}

// f' ÷ f for a star the lab sees at angle θ: (1 + β cos θ) ÷ D. Above 1 is shifted toward blue, below 1 toward red.
export function frequencyFactorOf(labAngleDegrees: number, speed: number): number {
  assertAngle(labAngleDegrees)
  assertTravelerSpeed(speed)
  return (1 + speed * cosOf(labAngleDegrees)) / timeDilationFactorFor(speed)
}

// The same factor written with the traveler's own angle θ' for the same star: D ÷ (1 − β cos θ').
export function frequencyFactorFromTravelerAngle(travelerAngleDegrees: number, speed: number): number {
  assertAngle(travelerAngleDegrees)
  assertTravelerSpeed(speed)
  return timeDilationFactorFor(speed) / (1 - speed * cosOf(travelerAngleDegrees))
}

// The everyday (non-relativistic) factor for an observer moving toward a star: 1 + β cos θ. Used by the tutor's comparison. The
// relativistic factor is this divided by D.
export function everydayFrequencyFactorOf(labAngleDegrees: number, speed: number): number {
  assertAngle(labAngleDegrees)
  assertTravelerSpeed(speed)
  return 1 + speed * cosOf(labAngleDegrees)
}

// A higher frequency means a shorter wavelength: wavelength' = wavelength ÷ (f' ÷ f).
export function wavelengthNm(sourceNm: number, factor: number): number {
  assertWavelength(sourceNm)
  assertWavelength(factor)
  return sourceNm / factor
}

export type LightRange = 'ultraviolet' | 'visible' | 'infrared'

// The visible range is taken as 400 to 700 nanometres, both ends included.
export function rangeOf(wavelength: number): LightRange {
  assertWavelength(wavelength)
  if (wavelength < VISIBLE_MIN_NM) return 'ultraviolet'
  if (wavelength > VISIBLE_MAX_NM) return 'infrared'
  return 'visible'
}

// The lab angle at which the shift is exactly 1 (blue turns to red): cos θ = (D − 1) ÷ β. Null at speed 0, where there is no shift.
export function labCrossingAngle(speed: number): number | null {
  assertTravelerSpeed(speed)
  if (speed === 0) return null
  return (Math.acos((timeDilationFactorFor(speed) - 1) / speed) * 180) / Math.PI
}

// The same line in the traveler's sky: cos θ' = (1 − D) ÷ β. It is always less than 90 degrees, ahead of sideways.
export function travelerCrossingAngle(speed: number): number | null {
  assertTravelerSpeed(speed)
  if (speed === 0) return null
  return (Math.acos((1 - timeDilationFactorFor(speed)) / speed) * 180) / Math.PI
}

export interface DopplerStar {
  labAngle: number
  travelerAngle: number
  factor: number // f' ÷ f
  wavelengthNm: number // the wavelength the traveler measures
  range: LightRange
}

export interface DopplerResult {
  speed: number
  timeDilationFactor: number // D, as in Experiment 3
  sourceNm: number // the lab's wavelength for every star
  stars: DopplerStar[]
  towardBlueCount: number // stars with f' ÷ f above 1
  towardRedCount: number // stars with f' ÷ f below 1
  labCrossingAngle: number | null
  travelerCrossingAngle: number | null
}

// The ring of `starCount` stars (as in Experiment 7), each with the traveler's angle, the shift factor, and the wavelength and range
// of the light the traveler measures.
export function runDoppler(speed: number, sourceNm = DEFAULT_SOURCE_NM, starCount = 24): DopplerResult {
  assertTravelerSpeed(speed)
  assertWavelength(sourceNm)
  const sky = runSky(speed, starCount)
  const stars: DopplerStar[] = sky.stars.map((star) => {
    const factor = frequencyFactorOf(star.labAngle, speed)
    const wavelength = wavelengthNm(sourceNm, factor)
    return { labAngle: star.labAngle, travelerAngle: travelerAngleOf(star.labAngle, speed), factor, wavelengthNm: wavelength, range: rangeOf(wavelength) }
  })
  return {
    speed,
    timeDilationFactor: sky.timeDilationFactor,
    sourceNm,
    stars,
    towardBlueCount: stars.filter((star) => star.factor > 1 + TOLERANCE).length,
    towardRedCount: stars.filter((star) => star.factor < 1 - TOLERANCE).length,
    labCrossingAngle: labCrossingAngle(speed),
    travelerCrossingAngle: travelerCrossingAngle(speed),
  }
}

// ---- Added for the audit (docs/audit/spacetime-geometry/08-draft-wording.md, section 8). Nothing above changes.

export type ColorSide = 'bluer' | 'same' | 'redder'

// Which side of the lab's color a shift factor falls on: above 1 is bluer, within a tiny tolerance of 1 is the same, below 1 is redder.
export function colorSideOf(factor: number): ColorSide {
  assertWavelength(factor)
  if (Math.abs(factor - 1) < TOLERANCE) return 'same'
  return factor > 1 ? 'bluer' : 'redder'
}

// True when the learner's guess is on the same side as the real factor. Used only by the tutor, never by a picture.
export function predictionMatches(prediction: ColorSide, factor: number): boolean {
  return prediction === colorSideOf(factor)
}

export const GUESS_ARROW_NM = 70

// Where the end of the learner's white arrow sits on the spectrum bar. A fixed illustration of a direction (shorter, none, longer),
// not a size: the guess had no number, and the speed does not move it.
export function guessMarkWavelength(prediction: ColorSide, sourceNm = DEFAULT_SOURCE_NM): number {
  assertWavelength(sourceNm)
  if (prediction === 'bluer') return sourceNm - GUESS_ARROW_NM
  if (prediction === 'redder') return sourceNm + GUESS_ARROW_NM
  return sourceNm
}

// Einstein 1905, section 7: an observer moving at speed v (here β) measures a source's frequency as
// ν' = ν (1 − cos φ · β) ÷ √(1 − β²), where φ is the angle between the line source-observer and the observer's velocity.
// For a star at lab angle θ from the direction of travel, φ = 180° − θ. Used only for the check-up.
export function einsteinFrequencyFactor(phiDegrees: number, speed: number): number {
  assertAngle(phiDegrees)
  assertTravelerSpeed(speed)
  return (1 - speed * cosOf(phiDegrees)) / timeDilationFactorFor(speed)
}

export interface DopplerCheckUpRow {
  check: string
  expected: number
  found: number // for a "largest difference" check, expected is 0 and found is the largest difference
  reading: 'the same'
  agrees: boolean
}

const CHECK_UP_ANGLES = [0, 30, 60, 90, 120, 150, 180]
const CHECK_UP_TOLERANCE = 1e-9

// The six checks of the Results panel. Five compare one route with another inside the module; one compares with Einstein's printed
// formula. Every "found" is computed here, never typed in. A row "agrees" when found is within 1e-9 of expected.
export function dopplerCheckUpRows(speed: number): DopplerCheckUpRow[] {
  assertTravelerSpeed(speed)
  const D = timeDilationFactorFor(speed)
  const largest = (other: (labAngle: number) => number) =>
    Math.max(...CHECK_UP_ANGLES.map((angle) => Math.abs(frequencyFactorOf(angle, speed) - other(angle))))
  const crossing = travelerCrossingAngle(speed)
  const row = (check: string, expected: number, found: number): DopplerCheckUpRow => ({
    check,
    expected,
    found,
    reading: 'the same',
    agrees: Math.abs(found - expected) < CHECK_UP_TOLERANCE,
  })
  return [
    row('the two forms of the formula (the lab’s angle and the traveler’s angle): largest difference over the seven stars', 0, largest((a) => frequencyFactorFromTravelerAngle(travelerAngleOf(a, speed), speed))),
    row('the energy route (Experiment 5’s energy of a ray): largest difference over the seven stars', 0, largest((a) => rayAsMeasuredByTraveler(a, speed).energy)),
    row('Einstein’s 1905 formula with φ = 180° − θ: largest difference over the seven stars', 0, largest((a) => einsteinFrequencyFactor(180 - a, speed))),
    row('the star straight behind, against Experiment 5 of Gravitational Waves', dopplerFactorFor(speed), frequencyFactorOf(180, speed)),
    row('the everyday factor ÷ D for the sideways star, against the module’s factor', everydayFrequencyFactorOf(90, speed) / D, frequencyFactorOf(90, speed)),
    row('the factor at the traveler’s crossing angle, against 1', 1, crossing === null ? 1 : frequencyFactorFromTravelerAngle(crossing, speed)),
  ]
}

export interface FactorCurvePoint {
  labAngle: number
  factor: number // the real factor
  everydayFactor: number // the everyday factor, for comparison
}

// Points for the graph of the factor around the ring: lab angle 0 to 180 degrees in `steps` equal steps.
export function factorCurve(speed: number, steps = 90): FactorCurvePoint[] {
  assertTravelerSpeed(speed)
  if (!(Number.isInteger(steps) && steps >= 1)) throw new RangeError(`steps must be a whole number of at least 1, got ${steps}`)
  return Array.from({ length: steps + 1 }, (_, i) => {
    const labAngle = (180 * i) / steps
    return { labAngle, factor: frequencyFactorOf(labAngle, speed), everydayFactor: everydayFrequencyFactorOf(labAngle, speed) }
  })
}

// ---- Added detail (2 December 2026, docs/audit/spacetime-geometry/08-enrichment-draft-wording.md, approved by the owner the same day).
// Sources read the same day (abstracts or single sections only, as the draft says):
// Botermann and others, "Test of Time Dilation Using Stored Li+ Ions as Clocks at Relativistic Speed" (Phys. Rev. Lett. 113, 120405, 2014; arXiv 1409.7951,
// abstract): 7Li+ ions "at a velocity of beta = v/c = 0.338 in the storage ring ESR at Darmstadt", frequencies "measured with an accuracy of < 4 ppb", and
// the relation between the time dilation factor and the velocity verified "to within 2.3 ppb". It is an Ives-Stilwell-type test, with lasers parallel and
// antiparallel to the ions, not a sideways one.
export const BOTERMANN_ION_SPEED_FRACTION = 0.338
export const BOTERMANN_FREQUENCY_ACCURACY_PPB = 4
export const BOTERMANN_TIME_DILATION_PRECISION_PPB = 2.3
// SS 433: beta = 0.2647 ± 0.0008 (Eikenberry and others 2001, as given by Fabrika, "The jets and supercritical accretion disk in SS433", Astrophys. Space
// Phys. Rev. 12, 2004; arXiv astro-ph/0603390, section 2.2); NRAO's release of 26 October 2004: "the actual speed varies between 24 percent to 28 percent
// of light speed".
export const SS433_JET_SPEED_FRACTION = 0.2647
export const SS433_JET_SPEED_RANGE_FRACTION = [0.24, 0.28] as const
const SPEED_OF_LIGHT_KM_PER_S_FOR_DOPPLER = 299792.458

// The product of the factors for a laser straight ahead (angle 0) and one straight behind (angle 180), for an observer moving at `speed`. With time dilation it is
// (1 + β)(1 − β) ÷ D² = 1 for every speed; with the everyday rule alone it is (1 + β)(1 − β) = 1 − β², which falls short of 1.
export function aheadBehindFactorProduct(speed: number, withTimeDilation = true): number {
  assertTravelerSpeed(speed)
  return withTimeDilation
    ? frequencyFactorOf(0, speed) * frequencyFactorOf(180, speed)
    : everydayFrequencyFactorOf(0, speed) * everydayFrequencyFactorOf(180, speed)
}

// The shift left when a source moving at `speed` crosses the line of sight (or, for this page's traveler, the star the lab sees sideways): γ − 1 = 1 ÷ D − 1, as a
// fraction of the source's frequency. Computed here; the published review gives the formula (the jets' radial velocity at the crossovers is γ − 1, in units of c).
export function crossingShiftFraction(speed: number): number {
  assertTravelerSpeed(speed)
  return 1 / timeDilationFactorFor(speed) - 1
}

// The same shift as the speed of a source that would be moving straight away to give it (km/s), for the tutor's comparison.
export function crossingShiftSpeedKmPerS(speed: number): number {
  return crossingShiftFraction(speed) * SPEED_OF_LIGHT_KM_PER_S_FOR_DOPPLER
}

// For a speed far below c, γ − 1 is about (speed ÷ c)² ÷ 2. Computed here, not a published value.
export function smallSpeedSidewaysShift(speedKmPerS: number): number {
  if (!(Number.isFinite(speedKmPerS) && speedKmPerS >= 0 && speedKmPerS < SPEED_OF_LIGHT_KM_PER_S_FOR_DOPPLER)) {
    throw new RangeError(`the speed must be from 0 up to, but not including, c, got ${speedKmPerS} km/s`)
  }
  const ratio = speedKmPerS / SPEED_OF_LIGHT_KM_PER_S_FOR_DOPPLER
  return (ratio * ratio) / 2
}


// ---- Field guide (Step 10, 19 December 2026; docs/audit/spacetime-geometry/08-fieldguide-draft-wording.md) ----
// Sources read on 19 December 2026 (through helpers, not by me): Nolte, "The fall and rise of the Doppler effect" (Physics Today 73(3), March 2020, AIP): Doppler's paper read on 25 May 1842;
// he "was mistaken in his assumption that stellar motion would cause a change in the broad-spectrum color"; Buys Ballot's trumpeters between Utrecht and Maarssen in 1845 ("a half-tone higher"
// approaching, "a half-tone lower" receding); "Radial velocities as small as 3 m/s are resolved if measured over many years"; 51 Pegasi: "The velocity modulation is 60 m/s"; "the motion of Earth,
// 370 km/s relative to the local cosmic microwave background". Becker, "How William Huggins shaped astrophysics" (Astronomy, 2018): Buys Ballot "The speed of light is nearly a million times faster than that of sound".
export const SMALLEST_RESOLVED_VELOCITY_M_PER_S = 3
export const PEGASI_51_VELOCITY_MODULATION_M_PER_S = 60
export const PHYSICS_TODAY_LOCAL_CMB_MOTION_KM_PER_S = 370
// A musical half-tone is a frequency ratio of 2^(1/12) (equal temperament; general knowledge, not from a page read).
export const HALF_TONE_FREQUENCY_RATIO = 2 ** (1 / 12)

export type LightDirection = 'ahead' | 'sideways' | 'behind'
const DIRECTION_ANGLE: Record<LightDirection, number> = { ahead: 0, sideways: 90, behind: 180 }

// Where a star of the given color (nm) lands for a traveler at `speed`, for the three directions of the page's ring.
export function wavelengthsAtSpeed(speed: number, sourceNm = DEFAULT_SOURCE_NM): Record<LightDirection, number> {
  assertTravelerSpeed(speed)
  assertWavelength(sourceNm)
  const at = (d: LightDirection) => wavelengthNm(sourceNm, frequencyFactorOf(DIRECTION_ANGLE[d], speed))
  return { ahead: at('ahead'), sideways: at('sideways'), behind: at('behind') }
}

// The speed (a fraction of c) at which light of `fromNm` in the lab is seen as `toNm`, for a star straight ahead, sideways or straight behind; null where no speed does it.
//   ahead: f = √((1 + β) ÷ (1 − β)), so β = (f² − 1) ÷ (f² + 1), which needs f ≥ 1 (a shorter wavelength);
//   behind: the factor is 1 ÷ that, so it needs f ≤ 1 (a longer wavelength), with the same speed as the mirror-image ahead case;
//   sideways: f = 1 ÷ D, so β = √(1 − 1 ÷ f²), which needs f ≥ 1: the sideways star can only be seen bluer.
export function speedForColourChange(fromNm: number, toNm: number, direction: LightDirection): number | null {
  assertWavelength(fromNm)
  assertWavelength(toNm)
  const f = fromNm / toNm
  if (direction === 'sideways') return f >= 1 ? Math.sqrt(1 - 1 / (f * f)) : null
  const g = direction === 'ahead' ? f : 1 / f
  if (g < 1) return null
  return (g * g - 1) / (g * g + 1)
}

// The change in wavelength (nm) for light of `sourceNm`, for a star straight ahead (negative: shorter) of an observer at `speedKmPerS`.
export function headOnWavelengthChangeNm(speedKmPerS: number, sourceNm = DEFAULT_SOURCE_NM): number {
  if (!(Number.isFinite(speedKmPerS) && speedKmPerS >= 0 && speedKmPerS < SPEED_OF_LIGHT_KM_PER_S_FOR_DOPPLER)) throw new RangeError(`the speed must be from 0 up to, but not including, c, got ${speedKmPerS} km/s`)
  return wavelengthNm(sourceNm, frequencyFactorOf(0, speedKmPerS / SPEED_OF_LIGHT_KM_PER_S_FOR_DOPPLER)) - sourceNm
}

// A half-tone for sound: the fraction of the wave's own speed that a source must move toward a still listener, 1 − 1 ÷ 2^(1/12) (the simple sound rule f' = f ÷ (1 − v ÷ speed of sound)).
export function halfToneFractionOfSoundSpeed(): number {
  return 1 - 1 / HALF_TONE_FREQUENCY_RATIO
}
// The same size of change for light, straight ahead: β from the page's rule.
export function halfToneSpeedForLightKmPerS(): number {
  return (speedForColourChange(HALF_TONE_FREQUENCY_RATIO, 1, 'ahead') as number) * SPEED_OF_LIGHT_KM_PER_S_FOR_DOPPLER
}

export type SpectrumBand = 'gamma rays' | 'X-rays' | 'ultraviolet' | 'visible' | 'infrared' | 'microwaves'
// Rough band edges in nm: general knowledge, not from a page read (the visible range is this page's 400 to 700).
export function bandOfNm(nm: number): SpectrumBand {
  assertWavelength(nm)
  if (nm < 0.01) return 'gamma rays'
  if (nm < 10) return 'X-rays'
  if (nm < VISIBLE_MIN_NM) return 'ultraviolet'
  if (nm <= VISIBLE_MAX_NM) return 'visible'
  if (nm < 1_000_000) return 'infrared'
  return 'microwaves'
}
