// Evidence and Imagination, Experiment 7: Is the microwave sky equally warm in every direction? (the microwave dipole)
// See docs/experiments/evidence-and-imagination/07-the-microwave-dipole.md, "Physics Model".
// Physics only: no React or browser code (CLAUDE.md §9). It imports Spacetime Geometry 8's tested Doppler factor (Decision 3, default) and Frontier 11's Earth constants (Decision 8).
// Units: speeds in km/s (a fraction of c is written beta), temperatures in kelvin, angles in degrees measured from the direction of travel (0 ahead, 90 sideways, 180 behind).
// THE MODEL (specification): an observer moving at speed v through a sea of microwave light that is the same in every direction, at T0, in its own frame, measures
//   T(theta) = T0 * D / (1 - beta cos theta),   D = sqrt(1 - beta^2)        (Colloquium paper, Eq. 13; the same as T0 times Experiment 8's frequency factor)
//   dipole amplitude (first order) A = beta * T0,   so   v = c * A / T0.
// The quasar half is QUOTED, not calculated: the page does not compute the expected count dipole, because the count slope x is not in the text that was read (Decision 5).

import { frequencyFactorFromTravelerAngle } from './dopplerShift'
import { EARTH } from './fastestSpacecraft'

// ---- Constants ----
export const SPEED_OF_LIGHT_KM_S = 299_792.458 // exact, by the definition of the metre
// Colloquium paper (Secrest and others, arXiv:2505.23526 v2), read verbatim: T0 = 2.72548 +/- 0.00057 K and Planck's 369.82 +/- 0.11 km/s.
export const MICROWAVE_TEMPERATURE_K = 2.72548
export const MICROWAVE_TEMPERATURE_GIVE_OR_TAKE_K = 0.00057
export interface Measurement {
  value: number
  giveOrTake: number
}
export const PUBLISHED_SPEED_KM_S: Measurement = { value: 369.82, giveOrTake: 0.11 }
// NASA LAMBDA, "CMB Solar Dipole Amplitude and Direction" (read 2026-11-02, no date shown): Planck HFI 2020, 3362.08 +/- 0.64 uK toward l = 264.02, b = 48.253 (Galactic). The page's later row
// (SRoll2.2 HFI 2021) gives 3361.90 +/- 0.36 uK. b = 48.253 also in Secrest and others 2021; the Colloquium text gives 48.243 (a typo in one; 48.253 is used, specification Open item c).
export const PLANCK_DIPOLE_AMPLITUDE_UK: Measurement = { value: 3362.08, giveOrTake: 0.64 }
export const SROLL_DIPOLE_AMPLITUDE_UK: Measurement = { value: 3361.9, giveOrTake: 0.36 }
export const DIPOLE_DIRECTION_GALACTIC = { l: 264.02, b: 48.253 }
// Earth's mean orbital speed round the Sun, from Frontier 11's module (no source read for this page, Decision 8).
export const EARTH_ORBITAL_SPEED_KM_S = EARTH.orbitalSpeed / 1000

// The Celsius scale starts 273.15 degrees below the kelvin scale's zero (the definition of the two scales); used only to say what 2.725 K is in everyday terms.
export const ABSOLUTE_ZERO_CELSIUS = -273.15
export function celsiusOfKelvin(kelvin: number): number {
  return kelvin + ABSOLUTE_ZERO_CELSIUS
}

// ---- Controls (trial values) ----
export const SPEED_CHOICES_KM_S = [30, 370, 1000, 3000, 30000] as const
export type SpeedChoice = (typeof SPEED_CHOICES_KM_S)[number]
// The measured motion is the published 369.82 km/s; the button reads "370 km/s".
export const MEASURED_SPEED_CHOICE: SpeedChoice = 370
export const ANGLE_CHOICES_DEGREES = [0, 45, 90, 135, 180] as const
export type AngleChoice = (typeof ANGLE_CHOICES_DEGREES)[number]
// The real settings: the measured speed (369.82 km/s, not the rounded button) looking straight ahead.
export function speedForChoice(choice: number): number {
  return choice === MEASURED_SPEED_CHOICE ? PUBLISHED_SPEED_KM_S.value : choice
}

// ---- The model ----
function assertSpeed(speedKmS: number): void {
  if (!(Number.isFinite(speedKmS) && speedKmS >= 0 && speedKmS < SPEED_OF_LIGHT_KM_S)) {
    throw new RangeError(`the observer's speed must be from 0 up to, but not including, c, got ${speedKmS} km/s`)
  }
}

export function betaOf(speedKmS: number): number {
  assertSpeed(speedKmS)
  return speedKmS / SPEED_OF_LIGHT_KM_S
}

// T(theta) = T0 * D / (1 - beta cos theta): T0 times Experiment 8's factor written with the observer's own angle.
export function temperatureAtAngle(angleDegrees: number, speedKmS: number, averageK: number = MICROWAVE_TEMPERATURE_K): number {
  return averageK * frequencyFactorFromTravelerAngle(angleDegrees, betaOf(speedKmS))
}

export interface Dipole {
  speedKmS: number
  beta: number
  averageK: number
  aheadK: number
  behindK: number
  sidewaysK: number
  aheadMinusBehindK: number
  aheadWarmerThanAverageK: number
  behindCoolerThanAverageK: number
  firstOrderAmplitudeK: number
}

export function dipole(speedKmS: number): Dipole {
  const beta = betaOf(speedKmS)
  const ahead = temperatureAtAngle(0, speedKmS)
  const behind = temperatureAtAngle(180, speedKmS)
  return {
    speedKmS,
    beta,
    averageK: MICROWAVE_TEMPERATURE_K,
    aheadK: ahead,
    behindK: behind,
    sidewaysK: temperatureAtAngle(90, speedKmS),
    aheadMinusBehindK: ahead - behind,
    aheadWarmerThanAverageK: ahead - MICROWAVE_TEMPERATURE_K,
    behindCoolerThanAverageK: MICROWAVE_TEMPERATURE_K - behind,
    firstOrderAmplitudeK: firstOrderAmplitudeK(speedKmS),
  }
}

// The published amplitude is the first-order term, beta * T0 (Colloquium Eq. 14).
export function firstOrderAmplitudeK(speedKmS: number): number {
  return betaOf(speedKmS) * MICROWAVE_TEMPERATURE_K
}

// v = c * A / T0, with the amplitude in microkelvin.
export function speedFromAmplitudeKmS(amplitudeMicrokelvin: number): number {
  return (SPEED_OF_LIGHT_KM_S * (amplitudeMicrokelvin * 1e-6)) / MICROWAVE_TEMPERATURE_K
}

// ---- Figures for the pictures (Step 4) ----
// The real motion: the published speed (not the rounded 370 button).
export const MEASURED_SPEED_KM_S = PUBLISHED_SPEED_KM_S.value
// beta from a dipole amplitude in microkelvin: beta = A / T0 (first order).
export function betaFromAmplitude(amplitudeMicrokelvin: number): number {
  return (amplitudeMicrokelvin * 1e-6) / MICROWAVE_TEMPERATURE_K
}
// Where a value sits on a log ruler from min to max: 0 at min, 1 at max (the picture clamps nothing: a value off the ruler gives a number outside 0 to 1).
export function logFraction(value: number, min: number, max: number): number {
  if (!(value > 0 && min > 0 && max > min)) throw new RangeError(`a log ruler needs 0 < min < max and a positive value, got ${value} on ${min} to ${max}`)
  return (Math.log(value) - Math.log(min)) / (Math.log(max) - Math.log(min))
}
export const DIFFERENCE_RULER_K = { min: 0.00001, max: 1 } as const // Picture 2, Part A
export const SPEED_RULER_KM_S = { min: 1, max: 100_000 } as const // Picture 2, Part B
// The sky map's colour: how far the temperature in a direction is from the average, as a fraction of how far straight ahead is (+1 straight ahead, about 0 sideways, about -1 straight behind). The colours
// are STRETCHED by this: the real differences are tiny (see oneInParts), so the picture says so.
export function skyColourFraction(angleDegrees: number, speedKmS: number = MEASURED_SPEED_KM_S): number {
  const ahead = temperatureAtAngle(0, speedKmS) - MICROWAVE_TEMPERATURE_K
  if (ahead === 0) return 0
  return (temperatureAtAngle(angleDegrees, speedKmS) - MICROWAVE_TEMPERATURE_K) / ahead
}
// "1 part in N": N = 1 / (the fraction by which a temperature differs from the average).
export function oneInParts(fraction: number): number {
  if (fraction === 0) throw new RangeError('no difference has no "1 part in N"')
  return 1 / Math.abs(fraction)
}
export interface PictureOneFigures {
  dipole: Dipole
  aheadOneInParts: number // how many times larger than the ahead excess the average is
  differenceOneInParts: number // the same for the ahead minus behind difference
}
export function pictureOneFigures(): PictureOneFigures {
  const d = dipole(MEASURED_SPEED_KM_S)
  return {
    dipole: d,
    aheadOneInParts: oneInParts(d.aheadWarmerThanAverageK / MICROWAVE_TEMPERATURE_K),
    differenceOneInParts: oneInParts(d.aheadMinusBehindK / MICROWAVE_TEMPERATURE_K),
  }
}
// The angle between two directions given in Galactic longitude and latitude (degrees), along the sky.
export function angularSeparationDegrees(l1: number, b1: number, l2: number, b2: number): number {
  const rad = Math.PI / 180
  const unit = (l: number, b: number) => [Math.cos(b * rad) * Math.cos(l * rad), Math.cos(b * rad) * Math.sin(l * rad), Math.sin(b * rad)]
  const u = unit(l1, b1)
  const v = unit(l2, b2)
  const dot = Math.min(1, Math.max(-1, u[0] * v[0] + u[1] * v[1] + u[2] * v[2]))
  return Math.acos(dot) / rad
}

// ---- Drawing A: the trial settings (Step 5) ----
// The colour scale of Picture 1 is fixed at the measured motion's warm excess; Drawing A uses the SAME scale for every trial speed, cut off at full colour, so a faster trial looks different from the real one.
export const COLOUR_FULL_SCALE_K = dipole(MEASURED_SPEED_KM_S).aheadWarmerThanAverageK
export function trialSkyColourFraction(angleDegrees: number, speedKmS: number): number {
  const fraction = (temperatureAtAngle(angleDegrees, speedKmS) - MICROWAVE_TEMPERATURE_K) / COLOUR_FULL_SCALE_K
  return Math.min(1, Math.max(-1, fraction))
}
// The real settings of Part 1: the measured speed, looking straight ahead.
export const REAL_TRIAL_ANGLE_DEGREES = 0
export interface TrialFigures {
  speedKmS: number
  angleDegrees: number
  trial: Dipole
  real: Dipole
  temperatureAtAngleK: number // in the chosen direction, at the trial speed
  atAngleMinusAverageK: number // positive means warmer than the average
  speedOverReal: number
  differenceOverReal: number // the trial's ahead-minus-behind divided by the real one
  isMeasuredSpeed: boolean
}
export function trialFigures(speedKmS: number, angleDegrees: number): TrialFigures {
  const trial = dipole(speedKmS)
  const real = dipole(MEASURED_SPEED_KM_S)
  const atAngle = temperatureAtAngle(angleDegrees, speedKmS)
  return {
    speedKmS,
    angleDegrees,
    trial,
    real,
    temperatureAtAngleK: atAngle,
    atAngleMinusAverageK: atAngle - MICROWAVE_TEMPERATURE_K,
    speedOverReal: speedKmS / MEASURED_SPEED_KM_S,
    differenceOverReal: trial.aheadMinusBehindK / real.aheadMinusBehindK,
    isMeasuredSpeed: compare(speedKmS, MEASURED_SPEED_KM_S) === 'the same',
  }
}

// ---- Quasar figures, QUOTED (specification Sources) ----
// Secrest and others 2021 (arXiv:2009.14826, ApJ Letters 908, L51): abstract verbatim; the amplitudes read through a converted web copy (ar5iv), which may not be the final version.
export const QUASAR_COUNT = 1_355_352
export const QUASAR_OBSERVED_AMPLITUDE = 0.01554 // no give-or-take is given in the text read
export const QUASAR_EXPECTED_AMPLITUDE = 0.007 // "~0.007", rounded by the paper (depends on x and the spectral index, which the page does not compute)
export const QUASAR_DIRECTION_GALACTIC = { l: 238.2, b: 28.8 }
export const QUASAR_OFFSET_DEGREES = 27.8 // from the microwave dipole's direction, as the paper states
// The significance, as each source states it: sigma.
export const QUASAR_SIGNIFICANCE = {
  secrest2021: 4.9, // abstract: p = 5e-7, "one-sided"
  bashir2026: [3.63, 3.44, 3.27], // abstract of arXiv:2511.00822 v2 (26 Apr 2026): no clustering dipole, a random one, an aligned one
  secrest2025AtLeast: 5, // the review's abstract: "now exceeds 5 sigma"
} as const

// The same angle worked out from the two directions' Galactic longitude and latitude (the paper states 27.8).
export function quasarCmbSeparationDegrees(): number {
  return angularSeparationDegrees(DIPOLE_DIRECTION_GALACTIC.l, DIPOLE_DIRECTION_GALACTIC.b, QUASAR_DIRECTION_GALACTIC.l, QUASAR_DIRECTION_GALACTIC.b)
}
// How many times larger the observed quasar dipole is than the quoted expectation (not rounded; the paper says "over twice").
export function quasarObservedOverExpected(): number {
  return QUASAR_OBSERVED_AMPLITUDE / QUASAR_EXPECTED_AMPLITUDE
}

// ---- Comparing ----
export type Comparison = 'the same' | 'more' | 'less'
export const COMPARE_RELATIVE_TOLERANCE = 1e-9
export function compare(value: number, reference: number): Comparison {
  const scale = Math.max(Math.abs(value), Math.abs(reference), Number.MIN_VALUE)
  if (Math.abs(value - reference) <= COMPARE_RELATIVE_TOLERANCE * scale) return 'the same'
  return value > reference ? 'more' : 'less'
}
// Is a value inside a published give-or-take of a reference (the reference's own give-or-take, taken alone)?
export function insideGiveOrTake(value: number, reference: Measurement): boolean {
  return Math.abs(value - reference.value) <= reference.giveOrTake
}

// ---- The results (Step 6) ----
// A found value beside a reference, each with its give-or-take: "the same" only when the two ranges reach each other (the sum of the give-or-takes is at least the difference); otherwise "more" or "less".
export interface PairReading {
  found: Measurement
  reference: Measurement
  difference: number
  combinedGiveOrTake: number
  overlap: boolean
  reading: Comparison
}
export function pairReading(found: Measurement, reference: Measurement): PairReading {
  const difference = Math.abs(found.value - reference.value)
  const combinedGiveOrTake = found.giveOrTake + reference.giveOrTake
  const overlap = difference <= combinedGiveOrTake
  return { found, reference, difference, combinedGiveOrTake, overlap, reading: overlap ? 'the same' : found.value > reference.value ? 'more' : 'less' }
}
// A chance of 1 in N, as a run of fair coin flips that all land heads: log2(N). Used only for the 2021 paper's own p-value.
export function coinFlipsInARow(chance: number): number {
  if (!(chance > 0 && chance < 1)) throw new RangeError(`a chance must be between 0 and 1, got ${chance}`)
  return Math.log2(1 / chance)
}
export const QUASAR_2021_CHANCE = 5e-7 // the 2021 paper's p-value, "one-sided" (abstract, read verbatim)

export interface ResultsCheckUp {
  speedFromAmplitude: PairReading // the speed worked out here from Planck's amplitude, beside the published speed
  twoAnalyses: PairReading // Planck HFI 2020 beside SRoll2.2, two analyses of the same satellite's data
  pageAmplitude: PairReading // the first-order amplitude from the measured speed, beside Planck's measured amplitude
  quasarSize: { found: number; expected: number; reading: Comparison; timesExpected: number }
  direction: { separationDegrees: number; paperStatesDegrees: number }
}
export function resultsCheckUp(): ResultsCheckUp {
  const amplitudeFromSpeed = firstOrderAmplitudeK(MEASURED_SPEED_KM_S) * 1e6
  return {
    speedFromAmplitude: pairReading(
      { value: speedFromAmplitudeKmS(PLANCK_DIPOLE_AMPLITUDE_UK.value), giveOrTake: speedFromAmplitudeKmS(PLANCK_DIPOLE_AMPLITUDE_UK.giveOrTake) },
      PUBLISHED_SPEED_KM_S,
    ),
    twoAnalyses: pairReading(PLANCK_DIPOLE_AMPLITUDE_UK, SROLL_DIPOLE_AMPLITUDE_UK),
    pageAmplitude: pairReading({ value: amplitudeFromSpeed, giveOrTake: 0 }, PLANCK_DIPOLE_AMPLITUDE_UK),
    quasarSize: {
      found: QUASAR_OBSERVED_AMPLITUDE,
      expected: QUASAR_EXPECTED_AMPLITUDE,
      reading: compare(QUASAR_OBSERVED_AMPLITUDE, QUASAR_EXPECTED_AMPLITUDE),
      timesExpected: quasarObservedOverExpected(),
    },
    direction: { separationDegrees: quasarCmbSeparationDegrees(), paperStatesDegrees: QUASAR_OFFSET_DEGREES },
  }
}

export interface StepsTable {
  averageK: number
  speedKmS: number
  beta: number
  betaOneInParts: number
  aheadK: number
  behindK: number
  sidewaysK: number
  aheadMinusBehindK: number
  amplitudeFirstOrderMicrokelvin: number
  speedFromPublishedAmplitudeKmS: number
}
export function stepsTable(): StepsTable {
  const d = dipole(MEASURED_SPEED_KM_S)
  return {
    averageK: MICROWAVE_TEMPERATURE_K,
    speedKmS: MEASURED_SPEED_KM_S,
    beta: d.beta,
    betaOneInParts: 1 / d.beta,
    aheadK: d.aheadK,
    behindK: d.behindK,
    sidewaysK: d.sidewaysK,
    aheadMinusBehindK: d.aheadMinusBehindK,
    amplitudeFirstOrderMicrokelvin: firstOrderAmplitudeK(MEASURED_SPEED_KM_S) * 1e6,
    speedFromPublishedAmplitudeKmS: speedFromAmplitudeKmS(PLANCK_DIPOLE_AMPLITUDE_UK.value),
  }
}

// ---- The predictions' answers and buttons ----
// Prediction 1: how much cooler the sky straight behind is than straight ahead, in kelvin, on a log ruler.
export const DIFFERENCE_ANSWER_CHOICES = [
  { id: 'about-0.00007', label: 'About 0.00007 K', kelvin: 0.00007 },
  { id: 'about-0.0007', label: 'About 0.0007 K', kelvin: 0.0007 },
  { id: 'about-0.007', label: 'About 0.007 K', kelvin: 0.007 },
  { id: 'about-0.07', label: 'About 0.07 K', kelvin: 0.07 },
  { id: 'about-0.7', label: 'About 0.7 K', kelvin: 0.7 },
] as const
export type DifferenceAnswerId = (typeof DIFFERENCE_ANSWER_CHOICES)[number]['id']
// Prediction 2: how fast the Solar System moves relative to the microwave glow, in km/s, on a log ruler.
export const SPEED_ANSWER_CHOICES = [
  { id: 'about-3', label: 'About 3 km/s', kmS: 3 },
  { id: 'about-30', label: 'About 30 km/s', kmS: 30 },
  { id: 'about-300', label: 'About 300 km/s', kmS: 300 },
  { id: 'about-3000', label: 'About 3,000 km/s', kmS: 3000 },
  { id: 'about-30000', label: 'About 30,000 km/s', kmS: 30000 },
] as const
export type SpeedAnswerId = (typeof SPEED_ANSWER_CHOICES)[number]['id']

function nearest<T extends { id: string }>(choices: readonly T[], target: number, position: (c: T) => number): T {
  let best = choices[0]
  for (const c of choices) if (Math.abs(position(c) - target) < Math.abs(position(best) - target)) best = c
  return best
}

// Both predictions span several powers of ten, so the nearest button is found on a log scale.
export function differenceAnswerIdFor(kelvin: number): DifferenceAnswerId {
  return nearest(DIFFERENCE_ANSWER_CHOICES, Math.log(kelvin), (c) => Math.log(c.kelvin)).id
}
export function speedAnswerIdFor(kmS: number): SpeedAnswerId {
  return nearest(SPEED_ANSWER_CHOICES, Math.log(kmS), (c) => Math.log(c.kmS)).id
}

// The answers come from the real (measured) motion, never from a trial value or a guess.
export function predictionOneAnswerId(): DifferenceAnswerId {
  return differenceAnswerIdFor(dipole(PUBLISHED_SPEED_KM_S.value).aheadMinusBehindK)
}
export function predictionTwoAnswerId(): SpeedAnswerId {
  return speedAnswerIdFor(PUBLISHED_SPEED_KM_S.value)
}

// The value a guess stands for (to draw its white mark on the real ruler).
export function differenceGuessKelvin(id: string): number {
  const choice = DIFFERENCE_ANSWER_CHOICES.find((c) => c.id === id)
  if (!choice) throw new RangeError(`unknown answer for the temperature difference: ${id}`)
  return choice.kelvin
}
export function speedGuessKmS(id: string): number {
  const choice = SPEED_ANSWER_CHOICES.find((c) => c.id === id)
  if (!choice) throw new RangeError(`unknown answer for the speed: ${id}`)
  return choice.kmS
}

// ---- The tutor (Step 7) ----
// The tutor marks each prediction in its explanation only (CLAUDE.md §12, §13): matched when the learner's button is the button nearest the real value.
export type GuessResult = 'matched' | 'did not match'
export function differenceGuessResult(id: string): GuessResult {
  differenceGuessKelvin(id) // throws on an unknown answer
  return id === predictionOneAnswerId() ? 'matched' : 'did not match'
}
export function speedGuessResult(id: string): GuessResult {
  speedGuessKmS(id)
  return id === predictionTwoAnswerId() ? 'matched' : 'did not match'
}

export interface TutorFigures {
  real: Dipole
  beta: number
  betaOneInParts: number
  differenceOneInParts: number
  simpleAheadK: number // T0 (1 + beta): the simple rule used in the worked count
  simpleBehindK: number // T0 (1 - beta)
  exactMinusSimpleAheadK: number
  planckSpeedKmS: number
  timesEarthSpeed: number
  percentOfLightSpeed: number
  doubleSpeedKmS: number
  doubleSpeedDifferenceOverReal: number // the question the tutor asks: twice the speed, how many times the difference
  check: ResultsCheckUp
}
export function tutorFigures(): TutorFigures {
  const real = dipole(MEASURED_SPEED_KM_S)
  const beta = real.beta
  const doubleSpeedKmS = 2 * MEASURED_SPEED_KM_S
  return {
    real,
    beta,
    betaOneInParts: 1 / beta,
    differenceOneInParts: oneInParts(real.aheadMinusBehindK / MICROWAVE_TEMPERATURE_K),
    simpleAheadK: MICROWAVE_TEMPERATURE_K * (1 + beta),
    simpleBehindK: MICROWAVE_TEMPERATURE_K * (1 - beta),
    exactMinusSimpleAheadK: real.aheadK - MICROWAVE_TEMPERATURE_K * (1 + beta),
    planckSpeedKmS: speedFromAmplitudeKmS(PLANCK_DIPOLE_AMPLITUDE_UK.value),
    timesEarthSpeed: MEASURED_SPEED_KM_S / EARTH_ORBITAL_SPEED_KM_S,
    percentOfLightSpeed: (MEASURED_SPEED_KM_S / SPEED_OF_LIGHT_KM_S) * 100,
    doubleSpeedKmS,
    doubleSpeedDifferenceOverReal: dipole(doubleSpeedKmS).aheadMinusBehindK / real.aheadMinusBehindK,
    check: resultsCheckUp(),
  }
}

// ---- Stage 1 (Gravity 7 pass): NASA's own figures for the COBE maps (LAMBDA, "DMR Images", read in full 2026-12-06) ----
// "The signals attributed to this variation are very small, only one thousandth the brightness of the sky." and "The cosmic microwave background fluctuations are extremely faint, only one part in 100,000".
// Stored as quoted; the page does not use them anywhere else. The ratio shown in the COBE picture's caption is computed here, not typed in the interface.
export const NASA_DIPOLE_SHARE_OF_SKY = 1 / 1000
export const NASA_RIPPLE_SHARE_OF_SKY = 1 / 100000
export function dipoleOverRippleRatio(): number {
  return NASA_DIPOLE_SHARE_OF_SKY / NASA_RIPPLE_SHARE_OF_SKY
}

// ---- Stage 2 (Gravity 7 pass): the Planck overview and the Colloquium's formula for the quasar pattern (both read 2026-12-06) ----
// Planck 2018 results. I. Overview (arXiv:1807.06205), Table 2, "HFI 2018" and "Planck 2018": 3362.08 +- 0.99 microkelvin ("The uncertainties are dominated by systematic effects"). NASA's table (above) gives +- 0.64 for the same central value.
// Nothing above uses this number; the page keeps NASA's +- 0.64 and says the overview's is wider.
export const PLANCK_OVERVIEW_AMPLITUDE_GIVE_OR_TAKE_UK = 0.99
// A give-or-take as a percent of the value it belongs to.
export function doubtPercent(giveOrTake: number, value: number): number {
  if (!Number.isFinite(giveOrTake) || giveOrTake < 0) throw new RangeError('The give-or-take must not be negative.')
  if (!Number.isFinite(value) || value <= 0) throw new RangeError('The value must be above zero.')
  return (giveOrTake / value) * 100
}
// Ellis and Baldwin (1984), as the Colloquium gives it (Eq. 21): the matter dipole that our own motion should cause is D = [2 + x (1 + alpha)] beta,
// x the slope of the source counts and alpha the sources' spectral index. The review's figure shades the expectation for 1 < x < 2 and 0.5 < alpha < 1.5. No single x and alpha for the CatWISE quasars was found in the text read.
export const KINEMATIC_X_RANGE = { low: 1, high: 2 } as const
export const KINEMATIC_ALPHA_RANGE = { low: 0.5, high: 1.5 } as const
export function kinematicDipole(x: number, alpha: number, beta: number): number {
  if (!Number.isFinite(x) || !Number.isFinite(alpha) || !Number.isFinite(beta) || beta < 0) throw new RangeError('x, alpha and beta must be finite, with beta not negative.')
  return (2 + x * (1 + alpha)) * beta
}
export function kinematicDipoleRange(beta: number): { low: number; high: number } {
  return {
    low: kinematicDipole(KINEMATIC_X_RANGE.low, KINEMATIC_ALPHA_RANGE.low, beta),
    high: kinematicDipole(KINEMATIC_X_RANGE.high, KINEMATIC_ALPHA_RANGE.high, beta),
  }
}

// ---- Stage 3 (Gravity 7 pass): the Planck overview's tables, the FIRAS colour test, and the field guide's two sliders ----
// Planck 2018 results. I. Overview (arXiv:1807.06205), read 2026-12-06 through arXiv's web copy (each row read twice, not against the PDF). Table 2: the Solar dipole as measured by five experiments, amplitude in microkelvin
// and the direction in Galactic coordinates. Table 3: relative velocities involving the CMB frame, the Galactic centre and the Local Group, "using non-relativistic velocity addition and assuming uncorrelated errors".
export interface DipoleMeasurement {
  id: string
  label: string
  amplitudeUk: Measurement
  longitudeDegrees: number
  latitudeDegrees: number
}
export const DIPOLE_MEASUREMENTS: readonly DipoleMeasurement[] = [
  { id: 'cobe', label: 'COBE', amplitudeUk: { value: 3358, giveOrTake: 24 }, longitudeDegrees: 264.31, latitudeDegrees: 48.05 },
  { id: 'wmap', label: 'WMAP', amplitudeUk: { value: 3355, giveOrTake: 8 }, longitudeDegrees: 263.99, latitudeDegrees: 48.26 },
  { id: 'planck-2015', label: 'Planck 2015 (nominal)', amplitudeUk: { value: 3364.5, giveOrTake: 2.0 }, longitudeDegrees: 264.0, latitudeDegrees: 48.24 },
  { id: 'lfi-2018', label: 'Planck LFI (2018)', amplitudeUk: { value: 3364.4, giveOrTake: 3.1 }, longitudeDegrees: 263.998, latitudeDegrees: 48.265 },
  { id: 'hfi-2018', label: 'Planck HFI (2018)', amplitudeUk: { value: 3362.08, giveOrTake: 0.99 }, longitudeDegrees: 264.021, latitudeDegrees: 48.253 },
]
// Two ranges reach each other when the gap between the values is no bigger than their give-or-takes added.
export function rangesReach(a: Measurement, b: Measurement): boolean {
  return Math.abs(a.value - b.value) <= a.giveOrTake + b.giveOrTake
}
// Does each experiment's range reach the HFI 2018 range, and how far apart are the five (the largest minus the smallest value, and that as a percent of the HFI value)?
export function dipoleMeasurementsAgreement() {
  const hfi = DIPOLE_MEASUREMENTS[DIPOLE_MEASUREMENTS.length - 1].amplitudeUk
  const values = DIPOLE_MEASUREMENTS.map((m) => m.amplitudeUk.value)
  const spreadUk = Math.max(...values) - Math.min(...values)
  return {
    reachesHfi: DIPOLE_MEASUREMENTS.map((m) => ({ id: m.id, reaches: rangesReach(m.amplitudeUk, hfi) })),
    spreadUk,
    spreadPercentOfHfi: (spreadUk / hfi.value) * 100,
  }
}
export interface RelativeVelocity {
  id: string
  label: string
  speedKmS: Measurement
  longitudeDegrees: number | null
  latitudeDegrees: number | null
}
export const RELATIVE_VELOCITIES: readonly RelativeVelocity[] = [
  { id: 'sun-cmb', label: 'Sun relative to the glow', speedKmS: { value: 369.82, giveOrTake: 0.11 }, longitudeDegrees: 264.021, latitudeDegrees: 48.253 },
  { id: 'sun-lsr', label: 'Sun relative to its local standard of rest', speedKmS: { value: 17.9, giveOrTake: 2.0 }, longitudeDegrees: 48, latitudeDegrees: 23 },
  { id: 'lsr-gc', label: 'The Galaxy’s turning speed here', speedKmS: { value: 239, giveOrTake: 5 }, longitudeDegrees: 90, latitudeDegrees: 0 },
  { id: 'gc-cmb', label: 'Galactic centre relative to the glow', speedKmS: { value: 565, giveOrTake: 5 }, longitudeDegrees: 265.76, latitudeDegrees: 28.38 },
  { id: 'sun-lg', label: 'Sun relative to the Local Group', speedKmS: { value: 299, giveOrTake: 15 }, longitudeDegrees: 98.4, latitudeDegrees: -5.9 },
  { id: 'lg-cmb', label: 'Local Group relative to the glow', speedKmS: { value: 620, giveOrTake: 15 }, longitudeDegrees: 271.9, latitudeDegrees: 29.6 },
]
// COBE FIRAS: the dipole's own colours match a Doppler-shifted glow. Fixsen and others 1994 (ApJ 420, 445), abstract viewed as an image on 2026-12-13: "amplitude of 3.343 +/- 0.016 mK (95% confidence level), a temperature of 2.714 +/- 0.022 K (95% confidence level)". The 2025 Colloquium prints "2.714 + 0.022 K", a typo.
export const FIRAS_DIPOLE_AMPLITUDE_MK: Measurement = { value: 3.343, giveOrTake: 0.016 } // 95% confidence
export const FIRAS_DIPOLE_TEMPERATURE_K = { value: 2.714, giveOrTake: 0.022 } as const // 2.714 +/- 0.022 K (95% c.l.): range 2.692 to 2.736 K (corrected on 2026-12-13; the page had only the plus side)
export const MONOPOLE_TEMPERATURE: Measurement = { value: 2.72548, giveOrTake: 0.00057 } // Fixsen 2009 abstract and the Colloquium
export function firasTemperatureReachesMonopole(monopoleK: number = MONOPOLE_TEMPERATURE.value): boolean {
  // The quoted range, 2.714 +/- 0.022 = 2.692 to 2.736 K, includes the monopole's 2.72548 K. A monopole outside that range would not be reached.
  return Math.abs(monopoleK - FIRAS_DIPOLE_TEMPERATURE_K.value) <= FIRAS_DIPOLE_TEMPERATURE_K.giveOrTake
}

// Field guide, "Try it" 1: the temperatures for any trial speed from 1 to 30,000 km/s.
export const GUIDE_SPEED_MIN_KM_S = 1
export const GUIDE_SPEED_MAX_KM_S = 30000
export function guideSpeedFigures(speedKmS: number) {
  if (!Number.isFinite(speedKmS) || speedKmS < GUIDE_SPEED_MIN_KM_S || speedKmS > GUIDE_SPEED_MAX_KM_S) throw new RangeError(`The speed must be from ${GUIDE_SPEED_MIN_KM_S} to ${GUIDE_SPEED_MAX_KM_S} km/s.`)
  const d = dipole(speedKmS)
  return { speedKmS, beta: d.beta, aheadK: d.aheadK, behindK: d.behindK, sidewaysK: d.sidewaysK, differenceMk: d.aheadMinusBehindK * 1000, overMeasured: speedKmS / MEASURED_SPEED_KM_S }
}
// Field guide, "Try it" 2: the expected quasar dipole for a chosen x and alpha at the measured speed, and how many times the observed 0.01554 is that.
export const GUIDE_X_PRESET = 1.5
export const GUIDE_ALPHA_PRESET = 1.0
export function guideQuasarExpectation(x: number, alpha: number) {
  if (!(x >= KINEMATIC_X_RANGE.low && x <= KINEMATIC_X_RANGE.high)) throw new RangeError('x must be inside the review\'s shaded range.')
  if (!(alpha >= KINEMATIC_ALPHA_RANGE.low && alpha <= KINEMATIC_ALPHA_RANGE.high)) throw new RangeError('alpha must be inside the review\'s shaded range.')
  const expected = kinematicDipole(x, alpha, betaOf(MEASURED_SPEED_KM_S))
  return { x, alpha, expected, observed: QUASAR_OBSERVED_AMPLITUDE, observedOverExpected: QUASAR_OBSERVED_AMPLITUDE / expected, factorOverCmbDipole: 2 + x * (1 + alpha) }
}

// The Colloquium's own figures for the radio galaxies (text read 2026-12-06): Wagenveld and others, about 0.8 million radio galaxies, "a 4.8 sigma disagreement with the kinematic expectation", and the review's combination of that with
// Secrest 2022 by the sample size-weighted Z-scores method, "~6.4 sigma". Stored as quoted. The review is written by five of the six authors of the 2021 quasar paper (said on the page).
export const RADIO_GALAXY_SIGMA_WAGENVELD = 4.8
export const COMBINED_RADIO_QUASAR_SIGMA_COLLOQUIUM = 6.4

// ---- Introduction additions (owner's "all defaults", 2026-12-06): a ladder of speeds, a ladder of temperatures and the cooling factor ----
// The car (110 km/h) and the jet (900 km/h) are the introduction's own examples (unit arithmetic). The Earth's turning at the equator (rotation x equatorial radius) and its mean orbital speed are Frontier 11's figures
// (src/physics/fastestSpacecraft.ts); no source was read for them on this page. The ladder places no rung for the Solar System relative to the glow: that is Prediction 2.
export const KM_PER_HOUR_IN_KM_S = 1 / 3600
export interface SpeedRung {
  id: string
  label: string
  speedKmS: number
}
export const SPEED_LADDER: readonly SpeedRung[] = [
  { id: 'car', label: 'A car on a motorway, 110 km/h', speedKmS: 110 * KM_PER_HOUR_IN_KM_S },
  { id: 'jet', label: 'A jet airliner, 900 km/h', speedKmS: 900 * KM_PER_HOUR_IN_KM_S },
  { id: 'spin', label: 'The Earth turning, at the equator', speedKmS: (EARTH.rotation * EARTH.equatorialRadius) / 1000 },
  { id: 'orbit', label: 'The Earth round the Sun', speedKmS: EARTH.orbitalSpeed / 1000 },
]
export const SPEED_LADDER_MIN_KM_S = 0.01
export const SPEED_LADDER_MAX_KM_S = 100
// Position of a speed on the squeezed ruler, from 0 at 0.01 km/s to 1 at 100 km/s.
export function speedLadderPosition(speedKmS: number): number {
  if (!Number.isFinite(speedKmS) || speedKmS < SPEED_LADDER_MIN_KM_S || speedKmS > SPEED_LADDER_MAX_KM_S) throw new RangeError('The speed is off the ladder.')
  return (Math.log10(speedKmS) - Math.log10(SPEED_LADDER_MIN_KM_S)) / (Math.log10(SPEED_LADDER_MAX_KM_S) - Math.log10(SPEED_LADDER_MIN_KM_S))
}
function rung(id: string): number {
  const r = SPEED_LADDER.find((x) => x.id === id)
  if (!r) throw new Error(`Unknown rung: ${id}`)
  return r.speedKmS
}
// How many times one rung is another (not rounded here): the orbit over the jet (about 119), the spin over the jet (about 1.9) and the orbit over the spin (about 64).
export function ladderRatios() {
  return { orbitOverJet: rung('orbit') / rung('jet'), spinOverJet: rung('spin') / rung('jet'), orbitOverSpin: rung('orbit') / rung('spin') }
}

export interface TemperatureRung {
  id: string
  label: string
  kelvin: number
  source: string
  glow: boolean
}
// Quoted: NIST, "Kelvin: Introduction" (mercury 4.2 K, room about 294 K, an old-fashioned bulb's colour temperature about 3,000 K, the Sun's surface about 5,800 K) and ESA, "Planck and the cosmic microwave background"
// (the glow was set free at "around 3000 Kelvin"). The glow today is this page's own average (Fixsen 2009). All read 2026-12-06.
export const GLOW_RELEASE_TEMPERATURE_K = 3000
export const TEMPERATURE_LADDER: readonly TemperatureRung[] = [
  { id: 'glow-today', label: 'The glow today', kelvin: MICROWAVE_TEMPERATURE_K, source: 'this page (Fixsen 2009)', glow: true },
  { id: 'mercury', label: 'Mercury loses all electrical resistance', kelvin: 4.2, source: 'NIST', glow: false },
  { id: 'room', label: 'Room temperature', kelvin: 294, source: 'NIST', glow: false },
  { id: 'glow-released', label: 'The glow when it was set free', kelvin: GLOW_RELEASE_TEMPERATURE_K, source: 'ESA', glow: true },
  { id: 'bulb', label: 'An old-fashioned light bulb (colour temperature)', kelvin: 3000, source: 'NIST', glow: false },
  { id: 'sun', label: 'The Sun’s surface', kelvin: 5800, source: 'NIST', glow: false },
]
export const TEMPERATURE_LADDER_MIN_K = 1
export const TEMPERATURE_LADDER_MAX_K = 10000
// Position on the squeezed ruler, 0 at 1 K and 1 at 10,000 K. Zero kelvin cannot be placed on a squeezed scale.
export function temperatureLadderPosition(kelvin: number): number {
  if (!Number.isFinite(kelvin) || kelvin < TEMPERATURE_LADDER_MIN_K || kelvin > TEMPERATURE_LADDER_MAX_K) throw new RangeError('The temperature is off the ladder.')
  return (Math.log10(kelvin) - Math.log10(TEMPERATURE_LADDER_MIN_K)) / (Math.log10(TEMPERATURE_LADDER_MAX_K) - Math.log10(TEMPERATURE_LADDER_MIN_K))
}
// How many times colder the glow is now than when it was set free (3,000 / 2.72548 = about 1,100).
export function coolingFactor(releaseK: number = GLOW_RELEASE_TEMPERATURE_K, todayK: number = MICROWAVE_TEMPERATURE_K): number {
  if (!(releaseK > 0) || !(todayK > 0)) throw new RangeError('Temperatures must be above zero.')
  return releaseK / todayK
}

