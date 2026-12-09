// Cosmic Horizons, Experiment 9: can a clock tell how high it is? Optical lattice clocks.
// See docs/experiments/cosmic-horizons/09-can-a-clock-tell-its-height.md, "Physics Model".
//
// No new physics beyond the weak-field clock-rate formula of Gravity Experiments 2 and 9: a clock higher by h ticks faster by the fraction g h / c^2, with one
// constant g (a good approximation for heights of a few kilometres; exactRateDifference is here only to check that). The module does not model an optical
// lattice clock and does not analyse any data: the published numbers are the JILA (2022) precision and the Wisconsin (2022 to 2023) measured gradient,
// quoted as their papers state them. The Wisconsin result's two uncertainties are combined in quadrature, as if independent, which is this experiment's own
// simplification (the same as in Experiment 8).

// Constants, in SI units.
export const G_EARTH = 9.81 // m/s^2, one constant value near the Earth's surface
export const SPEED_OF_LIGHT = 299_792_458 // m/s (exact, by the definition of the metre)
export const SECONDS_PER_YEAR = 31_557_600 // s, a year of 365.25 days
// Only for exactRateDifference, the check of the approximation (the same values as the GPS experiment's module, copied so that this module imports nothing).
const EARTH_GM = 3.986004418e14 // m^3/s^2
const EARTH_RADIUS_M = 6.371e6 // m, the mean radius

// JILA, 2022 (Bothwell et al., Nature 602, 420-424; arXiv:2109.12238): the fractional frequency measurement uncertainty of a strontium lattice clock whose
// atom cloud is about a millimetre tall. Only the abstract was read.
export const JILA_2022 = {
  precision: 7.6e-21,
  millimetres: 1,
  source: 'Bothwell et al., Nature 602, 420-424 (2022)',
}

// Wisconsin, 2022 to 2023 (Zheng et al., Nature Communications 14 (2023); arXiv:2207.07145): a fractional frequency gradient across 1 cm, in units of 1e-19
// per cm (the paper's sign only says which way the height is counted).
export const WISCONSIN_2023 = {
  measured: 12.4,
  statistical: 0.7,
  systematic: 2.5,
  expected: 10.9,
  source: 'Zheng et al., Nature Communications 14 (2023)',
}

function requireNonNegative(value: number, what: string): void {
  if (!Number.isFinite(value) || value < 0) throw new RangeError(`${what} must not be negative`)
}
function requirePositive(value: number, what: string): void {
  if (!Number.isFinite(value) || value <= 0) throw new RangeError(`${what} must be positive`)
}

// The fraction by which a clock higher by heightM ticks faster: g h / c^2.
export function rateDifference(heightM: number): number {
  requireNonNegative(heightM, 'The height')
  return (G_EARTH * heightM) / (SPEED_OF_LIGHT * SPEED_OF_LIGHT)
}

// The gap that builds up between the two clocks after `seconds`: the fraction times the time.
export function timeGap(heightM: number, seconds: number): number {
  requireNonNegative(seconds, 'The time')
  return rateDifference(heightM) * seconds
}

// The smallest height difference that a clock of this precision can see: the precision divided by g / c^2.
export function smallestHeight(precision: number): number {
  requirePositive(precision, 'The precision')
  return (precision * SPEED_OF_LIGHT * SPEED_OF_LIGHT) / G_EARTH
}

// How many times the effect is larger than the clock's precision (the signal against the precision).
export function signalToPrecision(heightM: number, precision: number): number {
  requirePositive(precision, 'The precision')
  return rateDifference(heightM) / precision
}

// How many sigma a measured value is from the expected one, with the two uncertainties combined in quadrature.
export function sigmasFromExpected(measured: number, statistical: number, systematic: number, expected: number): number {
  if (!Number.isFinite(measured) || !Number.isFinite(expected)) throw new RangeError('The values must be numbers')
  requireNonNegative(statistical, 'An uncertainty')
  requireNonNegative(systematic, 'An uncertainty')
  const combined = Math.sqrt(statistical * statistical + systematic * systematic)
  requirePositive(combined, 'The combined uncertainty')
  return Math.abs(measured - expected) / combined
}

// The exact weak-field value for a clock at height h above the Earth's surface: GM / c^2 x (1 / R - 1 / (R + h)). Used only to check that the
// constant-g formula is a good approximation up to a few kilometres.
export function exactRateDifference(heightM: number): number {
  requireNonNegative(heightM, 'The height')
  return (EARTH_GM / (SPEED_OF_LIGHT * SPEED_OF_LIGHT)) * (1 / EARTH_RADIUS_M - 1 / (EARTH_RADIUS_M + heightM))
}

// How many years it takes for a clock that is wrong by this fraction to be wrong by one second (an everyday way to picture a tiny fraction).
export function yearsToDrift(fraction: number): number {
  requirePositive(fraction, 'The fraction')
  return 1 / (fraction * SECONDS_PER_YEAR)
}

// The nearest of three sizes, by the ratio (on a logarithmic scale), for the predictions' answers.
function nearestOf<T extends string>(value: number, choices: ReadonlyArray<readonly [T, number]>): T {
  requirePositive(value, 'The value')
  let best = choices[0]
  for (const choice of choices) {
    if (Math.abs(Math.log10(value / choice[1])) < Math.abs(Math.log10(value / best[1]))) best = choice
  }
  return best[0]
}
export type LengthScale = 'metre' | 'centimetre' | 'millimetre'
export function lengthScale(heightM: number): LengthScale {
  return nearestOf<LengthScale>(heightM, [['metre', 1], ['centimetre', 0.01], ['millimetre', 0.001]])
}
export type TimeScale = 'microsecond' | 'nanosecond' | 'picosecond'
export function timeScale(seconds: number): TimeScale {
  return nearestOf<TimeScale>(seconds, [['microsecond', 1e-6], ['nanosecond', 1e-9], ['picosecond', 1e-12]])
}

// The answers to the two predictions (the specification's "Prediction Activity"), from the module's own numbers.
// Prediction 1: how far apart are two clocks 1 metre apart after a year? Prediction 2: what height is a rate difference of one part in 10^19?
export function gapAnswer(): TimeScale {
  return timeScale(timeGap(1, SECONDS_PER_YEAR))
}
export function heightAnswer(): LengthScale {
  return lengthScale(smallestHeight(1e-19))
}

// The numbers of the learner's own height, time and clock precision.
export interface ClockHeightResult {
  heightM: number
  seconds: number
  precision: number
  rateDifference: number // the fraction by which the upper clock ticks faster
  timeGap: number // s, after `seconds`
  smallestHeight: number // m, that a clock of this precision can see
  signalToPrecision: number // how many times the effect is larger than the precision
  canResolve: boolean // whether the clock can see this height difference at all (the effect is at least the precision)
}

export function runClockHeight(heightM: number, seconds: number, precision: number): ClockHeightResult {
  const rate = rateDifference(heightM)
  const ratio = signalToPrecision(heightM, precision)
  return {
    heightM,
    seconds,
    precision,
    rateDifference: rate,
    timeGap: timeGap(heightM, seconds),
    smallestHeight: smallestHeight(precision),
    signalToPrecision: ratio,
    canResolve: ratio >= 1,
  }
}

// ---- Audit update (2026-11-03): numbers for the guess marks, the check-up and Part 2's drawing ----

// Prediction 1's case: two clocks 1 metre apart, after a year. Prediction 2's case: a clock good to 1 part in 10^19.
export const PREDICTION_HEIGHT_M = 1
export const PREDICTION_PRECISION = 1e-19

// The value each answer names, for the white marker: the gap in seconds (3 microseconds, 3 nanoseconds or 3 picoseconds) and the height in metres
// (1 metre, 1 centimetre or 1 millimetre).
export const GAP_GUESS_SECONDS: Record<TimeScale, number> = { microsecond: 3e-6, nanosecond: 3e-9, picosecond: 3e-12 }
export const HEIGHT_GUESS_METRES: Record<LengthScale, number> = { metre: 1, centimetre: 0.01, millimetre: 0.001 }
export function gapGuessSeconds(scale: TimeScale): number {
  return GAP_GUESS_SECONDS[scale]
}
export function heightGuessMetres(scale: LengthScale): number {
  return HEIGHT_GUESS_METRES[scale]
}
// The real numbers the two guesses are about.
export function predictionGapSeconds(): number {
  return timeGap(PREDICTION_HEIGHT_M, SECONDS_PER_YEAR)
}
export function predictionHeightMetres(): number {
  return smallestHeight(PREDICTION_PRECISION)
}

export type CheckUpReading = 'the same' | 'more' | 'less'
export interface ClockHeightCheckUpRow {
  label: string
  expected: number
  found: number
  unit: string
  sigmas: number | null // for the Wisconsin row
  reading: CheckUpReading // the found value against the expected one; no cut-off is invented
}
function compareValues(found: number, expected: number): CheckUpReading {
  if (found === expected) return 'the same'
  return found > expected ? 'more' : 'less'
}
// NIST's 2010 release (33 centimetres higher, over a lifetime of 79 years): "about 90 billionths of a second" (Table 3's source).
export const NIST_2010 = { heightM: 0.33, years: 79, effectSeconds: 90e-9 }
// The check-up: three published numbers beside what the same physics gives. It does not depend on the learner's controls or guesses.
export function clockHeightCheckUp(): ClockHeightCheckUpRow[] {
  const sigmas = sigmasFromExpected(WISCONSIN_2023.measured, WISCONSIN_2023.statistical, WISCONSIN_2023.systematic, WISCONSIN_2023.expected)
  const nistFound = timeGap(NIST_2010.heightM, NIST_2010.years * SECONDS_PER_YEAR)
  return [
    {
      label: 'Wisconsin 2023: the measured gradient against the expected one (units of 10⁻¹⁹ per centimetre)',
      expected: WISCONSIN_2023.expected,
      found: WISCONSIN_2023.measured,
      unit: '10⁻¹⁹ per cm',
      sigmas,
      reading: compareValues(WISCONSIN_2023.measured, WISCONSIN_2023.expected),
    },
    {
      label: 'JILA 2022: the effect across a millimetre against the clock’s precision (the effect must be at least the precision to be seen)',
      expected: JILA_2022.precision,
      found: rateDifference(JILA_2022.millimetres / 1000),
      unit: 'fraction',
      sigmas: null,
      reading: compareValues(rateDifference(JILA_2022.millimetres / 1000), JILA_2022.precision),
    },
    {
      label: 'NIST 2010: the effect of 33 centimetres over 79 years, this experiment’s arithmetic against NIST’s “about 90 billionths of a second”',
      expected: NIST_2010.effectSeconds,
      found: nistFound,
      unit: 's',
      sigmas: null,
      reading: compareValues(nistFound, NIST_2010.effectSeconds),
    },
  ]
}

// Part 2's drawing: the learner's three choices beside a reference value, each on its own logarithmic scale.
export const DRAWING_SCALES = {
  rate: { min: 1e-20, max: 1e-11 },
  gapSeconds: { min: 1e-16, max: 1e-3 }, // from 1 hour at 1 mm to 1 year at 10 km
  smallestM: { min: 1e-6, max: 1e5 },
}
export interface ClockHeightDrawingValues {
  rate: number
  gapSeconds: number
  smallestM: number
}
export function clockHeightDrawingValues(heightM: number, seconds: number, precision: number): ClockHeightDrawingValues {
  return { rate: rateDifference(heightM), gapSeconds: timeGap(heightM, seconds), smallestM: smallestHeight(precision) }
}
// The reference marks: a metre (the rate and the gap after a year) and the JILA clock's smallest height.
export function clockHeightDrawingReference(): ClockHeightDrawingValues {
  return { rate: rateDifference(1), gapSeconds: timeGap(1, SECONDS_PER_YEAR), smallestM: smallestHeight(JILA_2022.precision) }
}

// ---- Re-audit (2026-12-09): the field guide's numbers. Draft wording: docs/audit/cosmic-horizons/09-reaudit-draft-wording.md, E and G. ----

// The age of the universe the page already uses in its own sentence ("13.8 billion years").
export const AGE_OF_UNIVERSE_YEARS = 13.8e9

// The guide's "How long until a clock is wrong by a second?": four clock precisions. 1e-16, 1e-18 and 1e-19 are the page's own trial values (Table 4);
// the last is JILA's 2022 precision. Every row's years come from `yearsToDrift`.
export const GUIDE_CLOCK_PRECISIONS: readonly { precision: number; label: string }[] = [
  { precision: 1e-16, label: 'a good clock of 10⁻¹⁶' },
  { precision: 1e-18, label: 'a clock of 10⁻¹⁸' },
  { precision: PREDICTION_PRECISION, label: 'the page’s clock of 10⁻¹⁹' },
  { precision: JILA_2022.precision, label: 'JILA’s 2022 precision, 7.6 × 10⁻²¹' },
]
export interface ClockDriftRow {
  precision: number
  label: string
  years: number
  timesAgeOfUniverse: number
}
export function clockDriftRows(): ClockDriftRow[] {
  return GUIDE_CLOCK_PRECISIONS.map((c) => {
    const years = yearsToDrift(c.precision)
    return { precision: c.precision, label: c.label, years, timesAgeOfUniverse: years / AGE_OF_UNIVERSE_YEARS }
  })
}

// The guide's timeline, oldest first (read on 2026-12-09 on the pages named, through a summarising tool). `planned` marks something that has not happened
// yet; `month` is 0 when only the year is known. The arXiv dates are those of the first version.
export interface ClockTimelineEvent {
  year: number
  month: number
  label: string
  what: string
  planned?: boolean
  source: string
}
export const CLOCK_TIMELINE: readonly ClockTimelineEvent[] = [
  { year: 2010, month: 9, label: '28 September 2010', what: 'NIST compares two aluminium-ion clocks one foot (about 33 centimetres) apart in height: the higher clock runs faster.', source: 'NIST news, 28 September 2010' },
  { year: 2018, month: 10, label: '16 October 2018', what: 'A transportable strontium clock (PTB) is compared with a clock in Turin across a height difference of about 1,000 metres.', source: 'Euramet news, 16 October 2018' },
  { year: 2020, month: 4, label: '9 April 2020', what: 'Two transportable clocks, at the foot and the 450-metre observatory floor of Tokyo Skytree, confirm the effect.', source: 'RIKEN release, 9 April 2020' },
  { year: 2022, month: 2, label: '16 February 2022', what: 'NIST and JILA report the effect across about a millimetre, at a precision of 7.6 × 10⁻²¹ (the paper was posted on 24 September 2021).', source: 'NIST release, 16 February 2022; Nature 602, 420' },
  { year: 2023, month: 0, label: '2023', what: 'A Wisconsin–Madison team measures the effect across 1 centimetre with a miniature network of five atom clouds.', source: 'Nature Communications 14 (2023); arXiv:2207.07145' },
  { year: 2025, month: 5, label: '10 May 2025', what: 'Ten optical clocks in six countries are compared, linked by optical fibre and satellite.', source: 'Optica 12, 843 (2025); arXiv:2505.06763' },
  { year: 2026, month: 10, label: '13 to 15 October 2026', what: 'The 28th CGPM does not adopt a new definition of the second. Its Resolution 4 asks for a proposal for 2030.', source: 'BIPM, Resolution 4 of the 28th CGPM' },
  { year: 2026, month: 11, label: '20 November 2026', what: 'A preprint reports a test of the gravitational redshift between optical clocks at different latitudes, at twice the precision of earlier ground-based tests. It has not been confirmed by a journal as far as we found.', source: 'arXiv:2611.27588 (preprint)' },
  { year: 2030, month: 0, label: '2030 (planned)', what: 'A proposal for a new definition of the second is to be presented to the 29th CGPM.', planned: true, source: 'BIPM, Resolution 4 and its FAQ' },
]
