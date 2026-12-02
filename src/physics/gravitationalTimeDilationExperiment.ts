// strength is a dimensionless stand-in for the real quantity acceleration * height / c^2,
// exaggerated far beyond any real rocket or building so the effect is visible; time is in
// the floor clock's own seconds (the reference clock for this experiment).
export interface GravitationalTimeDilationExperimentResult {
  strength: number
  frequencyRatio: number
}

// The floor and ceiling clocks share this single calculation: there is exactly one formula,
// not two, which is itself the physics being demonstrated (same pattern as Experiment 1).
export function runGravitationalTimeDilationExperiment(
  strength: number
): GravitationalTimeDilationExperimentResult {
  if (!(strength > 0 && strength < 1)) {
    throw new RangeError('Strength must be strictly between 0 and 1')
  }

  return {
    strength,
    frequencyRatio: 1 - strength,
  }
}

// Tick count registered by a given clock at a given elapsed time, as measured by the
// floor clock (elapsedFloorSeconds >= 0). The floor clock is the reference: its tick
// count equals elapsed time exactly. The ceiling clock runs faster by 1 / frequencyRatio,
// per the first-order light-transit/redshift argument in the specification.
export function tickCountAt(
  experiment: GravitationalTimeDilationExperimentResult,
  elapsedFloorSeconds: number,
  clock: 'floor' | 'ceiling'
): number {
  if (!(elapsedFloorSeconds >= 0)) {
    throw new RangeError('Elapsed time must be greater than or equal to 0')
  }

  return clock === 'floor' ? elapsedFloorSeconds : elapsedFloorSeconds / experiment.frequencyRatio
}

// ---- Audit update (2026-11-12): the guess, its marker, the tutor's marking, the axis and the worked numbers ----
// Nothing above changes. The real outcome never depends on a guess.

// How much floor-clock time a run covers (a presentation choice, not physics: the model has no
// natural stopping point). The component re-exports it so Gravity 5 keeps working.
export const RUN_DURATION_FLOOR_SECONDS = 10

export type PredictionChoice = 'sameRate' | 'differentRates'

// Both clocks share one formula, so the ceiling clock always ticks faster for any valid
// strength. The gap is built into the model; it is not a measurement.
export function actualOutcome(): PredictionChoice {
  return 'differentRates'
}

const CHOICE_PHRASE: Record<PredictionChoice, string> = {
  sameRate: 'the same rate',
  differentRates: 'different rates',
}

// Ceiling ticks counted for every one floor tick (1 / frequencyRatio).
export function ceilingTicksPerFloorTick(experiment: GravitationalTimeDilationExperimentResult): number {
  return 1 / experiment.frequencyRatio
}

export interface GuessMarker {
  // Where the white ring sits on the graph: the two line ends at the end of the run.
  timeSeconds: number
  floorTicks: number
  ceilingTicks: number
  boxText: string
}

// A yes or no guess has no size or position of its own, so its marker is placed at the line
// ends whichever choice was made. It is only a marker.
export function guessMarkerFor(
  experiment: GravitationalTimeDilationExperimentResult,
  choice: PredictionChoice
): GuessMarker {
  return {
    timeSeconds: RUN_DURATION_FLOOR_SECONDS,
    floorTicks: tickCountAt(experiment, RUN_DURATION_FLOOR_SECONDS, 'floor'),
    ceilingTicks: tickCountAt(experiment, RUN_DURATION_FLOOR_SECONDS, 'ceiling'),
    boxText: `YOUR GUESS (a marker only): the clocks tick at ${CHOICE_PHRASE[choice]}`,
  }
}

export interface GuessMarking {
  matched: boolean
  // The tutor's opening block in the explanation: what the guess was and what the graph showed.
  text: string
}

export function markGuess(
  experiment: GravitationalTimeDilationExperimentResult,
  choice: PredictionChoice
): GuessMarking {
  const matched = choice === actualOutcome()
  const floor = tickCountAt(experiment, RUN_DURATION_FLOOR_SECONDS, 'floor').toFixed(2)
  const ceiling = tickCountAt(experiment, RUN_DURATION_FLOOR_SECONDS, 'ceiling').toFixed(2)
  return {
    matched,
    text:
      `You guessed that the clocks would tick at ${CHOICE_PHRASE[choice]}. ` +
      `The two lines pull apart: after ${RUN_DURATION_FLOOR_SECONDS} seconds the floor clock had counted ${floor} ticks and the ceiling clock ${ceiling}. ` +
      (matched
        ? 'So your guess matched what the graph shows.'
        : 'So the graph shows something different from your guess, and that is just what we are here to understand.'),
  }
}

// Drawing A's tick axis: 0 to 25 for the three presets (0.1, 0.3, 0.6; the largest total is 25),
// and for any larger strength the next multiple of 25 that holds the ceiling total.
export const PRESET_TICK_AXIS_TOP = 25

export function tickAxisTop(strength: number): number {
  const total = tickCountAt(runGravitationalTimeDilationExperiment(strength), RUN_DURATION_FLOOR_SECONDS, 'ceiling')
  // 1e-9 guards against floating-point noise just above a multiple of 25 (e.g. 25.000000000000004).
  return Math.max(PRESET_TICK_AXIS_TOP, Math.ceil(total / 25 - 1e-9) * 25)
}

const SPEED_OF_LIGHT_METRES_PER_SECOND = 299_792_458
const GRAVITY_AT_GROUND_METRES_PER_SECOND_SQUARED = 9.8

// The real-world strength of a rocket accelerating at 1g with the clocks 10 m apart:
// g * h / c^2 (the tutor's worked example).
export function worked1g10mStrength(): number {
  return (GRAVITY_AT_GROUND_METRES_PER_SECOND_SQUARED * 10) / SPEED_OF_LIGHT_METRES_PER_SECOND ** 2
}

export interface WorkedNumbers {
  // The 5-second moment at strength 0.3 (caption).
  momentSeconds: number
  momentFloorTicks: number
  momentCeilingTicks: number
  // Ceiling total after 10 s at the three presets (Drawing A caption, words box).
  ceilingTotalAt0p1: number
  ceilingTotalAt0p3: number
  ceilingTotalAt0p6: number
  floorTotal: number
  ceilingPerFloorAt0p3: number
  realStrength1g10m: number
}

export function workedNumbers(): WorkedNumbers {
  const at = (s: number) => runGravitationalTimeDilationExperiment(s)
  return {
    momentSeconds: 5,
    momentFloorTicks: tickCountAt(at(0.3), 5, 'floor'),
    momentCeilingTicks: tickCountAt(at(0.3), 5, 'ceiling'),
    ceilingTotalAt0p1: tickCountAt(at(0.1), RUN_DURATION_FLOOR_SECONDS, 'ceiling'),
    ceilingTotalAt0p3: tickCountAt(at(0.3), RUN_DURATION_FLOOR_SECONDS, 'ceiling'),
    ceilingTotalAt0p6: tickCountAt(at(0.6), RUN_DURATION_FLOOR_SECONDS, 'ceiling'),
    floorTotal: RUN_DURATION_FLOOR_SECONDS,
    ceilingPerFloorAt0p3: ceilingTicksPerFloorTick(at(0.3)),
    realStrength1g10m: worked1g10mStrength(),
  }
}

// ---------------------------------------------------------------------------------------------------------------------------------
// Numbers for the tutor's "Going deeper" box (added 27 November 2026, from the owner's file time-at-different-heights.md). They use
// the file's own inputs: g = 9.81 m/s², a 100 m tower, Earth's mean radius 6,371 km and the exact c. Nothing here changes the run.
// ---------------------------------------------------------------------------------------------------------------------------------
const GRAVITY_FOR_TOWER_METRES_PER_SECOND_SQUARED = 9.81
const EARTH_RADIUS_METRES = 6_371_000
const SECONDS_PER_DAY = 24 * 60 * 60

// The weak-gravity clock-rate difference, g × h ÷ c², for a pair of stationary clocks h metres apart.
export function towerFractionalGain(heightMetres: number): number {
  return (GRAVITY_FOR_TOWER_METRES_PER_SECOND_SQUARED * heightMetres) / SPEED_OF_LIGHT_METRES_PER_SECOND ** 2
}

// Extra time (in seconds) the upper clock records over one day.
export function towerGainPerDaySeconds(heightMetres: number): number {
  return towerFractionalGain(heightMetres) * SECONDS_PER_DAY
}

export interface TowerNumbers {
  parkEdgesMetres: number
  parkStraightMetres: number
  g: number
  heightMetres: number
  cSquared: number
  gh: number
  fractionalGain: number
  secondsPerDay: number
  gainPerDaySeconds: number
  table: { heightMetres: number; gainPerDaySeconds: number }[]
  // How much smaller g is at the top of the 100 m tower than at its foot, in percent (g ∝ 1/r²).
  gDropPercent: number
  // The stronger-gravity illustration: factors 0.80 and 0.90 over 10 s of shared coordinate time.
  illustration: { lowerFactor: number; higherFactor: number; coordinateSeconds: number; lowerSeconds: number; higherSeconds: number }
}

export function towerNumbers(): TowerNumbers {
  const heightMetres = 100
  const lowerFactor = 0.8
  const higherFactor = 0.9
  const coordinateSeconds = 10
  return {
    parkEdgesMetres: 300 + 400,
    parkStraightMetres: Math.sqrt(300 ** 2 + 400 ** 2),
    g: GRAVITY_FOR_TOWER_METRES_PER_SECOND_SQUARED,
    heightMetres,
    cSquared: SPEED_OF_LIGHT_METRES_PER_SECOND ** 2,
    gh: GRAVITY_FOR_TOWER_METRES_PER_SECOND_SQUARED * heightMetres,
    fractionalGain: towerFractionalGain(heightMetres),
    secondsPerDay: SECONDS_PER_DAY,
    gainPerDaySeconds: towerGainPerDaySeconds(heightMetres),
    table: [1, 10, 100, 1000].map((h) => ({ heightMetres: h, gainPerDaySeconds: towerGainPerDaySeconds(h) })),
    gDropPercent: (1 - (EARTH_RADIUS_METRES / (EARTH_RADIUS_METRES + heightMetres)) ** 2) * 100,
    illustration: {
      lowerFactor,
      higherFactor,
      coordinateSeconds,
      lowerSeconds: coordinateSeconds * lowerFactor,
      higherSeconds: coordinateSeconds * higherFactor,
    },
  }
}

// ---------------------------------------------------------------------------------------------------------------------------------
// Numbers for the field guide and tutor points 5 and 6 (added 2 December 2026, the Gravity 7 pass; draft wording in
// docs/audit/gravity-and-curved-spacetime/02-gravity7-draft-wording.md). Each published figure is a constant with its source, and
// the functions beside it recompute what can be recomputed, so the page's arithmetic is tested against the published value. All the
// sources were read on 2 December 2026 through a summarising tool, not word for word. Nothing here changes the run.
// ---------------------------------------------------------------------------------------------------------------------------------
const SECONDS_PER_YEAR = 365.25 * SECONDS_PER_DAY

// Pound and Rebka, Harvard tower, 1959-60. Physics Today obituary of Pound (AIP, 2010): "2.5 × 10⁻¹⁵ fractional shift over the 23-meter
// height" and "1.09 × 10⁻¹⁶ per vertical meter". No percent precision was read, so none is given.
export const POUND_REBKA_TOWER_METRES = 23
export const POUND_REBKA_FRACTIONAL_SHIFT = 2.5e-15
export const POUND_REBKA_PER_METRE = 1.09e-16

// NIST aluminium-ion clocks, Science 329 (2010) and the NIST release of 23 September 2010: one clock one-third of a metre higher, about
// 90 billionths of a second over a 79-year lifetime; one clock keeps time to within 1 second in about 3.7 billion years.
export const NIST_2010_HEIGHT_METRES = 0.33
export const NIST_2010_GAIN_NANOSECONDS = 90
export const NIST_2010_LIFETIME_YEARS = 79
export const NIST_ALUMINIUM_CLOCK_YEARS_TO_LOSE_ONE_SECOND = 3.7e9

// JILA strontium clock, Bothwell and others, Nature 602 (2022), abstract on arXiv 2109.12238: fractional frequency uncertainty 7.6 × 10⁻²¹.
export const JILA_2022_FRACTIONAL_UNCERTAINTY = 7.6e-21

// Hafele and Keating, as given by the US Naval Observatory (22 October 2021): predicted and measured clock differences in nanoseconds
// (value, uncertainty). The flights test speed and height together, not height alone.
export const HAFELE_KEATING = {
  east: { predicted: { value: -40, plusMinus: 23 }, measured: { value: -59, plusMinus: 10 } },
  west: { predicted: { value: 275, plusMinus: 21 }, measured: { value: 273, plusMinus: 7 } },
} as const

// Gravity Probe A, 1976. ESA (4 December 2018): "to within 140 parts per million". The NASA NTRS abstract summary reads
// "70 × 10⁻⁶ level". The two disagree and are not resolved; the page quotes ESA's and says NASA's reads 70.
export const GRAVITY_PROBE_A_PPM_ESA = 140
export const GRAVITY_PROBE_A_PPM_NASA_ABSTRACT = 70

// Galileo satellites 5 and 6, Delva and others, PRL (7 December 2018), arXiv 1812.03711: deviation from the prediction (+0.19 ± 2.48) × 10⁻⁵.
export const GALILEO_DEVIATION = 0.19e-5
export const GALILEO_UNCERTAINTY = 2.48e-5

// GPS satellite clocks, NIST "Putting Einstein to the Test" (updated 17 April 2025), in microseconds a day.
export const GPS_MOTION_LOSS_MICROSECONDS_PER_DAY = 7
export const GPS_GRAVITY_GAIN_MICROSECONDS_PER_DAY = 45
export const GPS_NET_MICROSECONDS_PER_DAY = 38

// Seconds the upper clock gains over a given number of years.
export function gainOverYearsSeconds(heightMetres: number, years: number): number {
  return towerFractionalGain(heightMetres) * years * SECONDS_PER_YEAR
}

// Years for the upper clock to be one second ahead.
export function yearsToGainOneSecond(heightMetres: number): number {
  return 1 / (towerFractionalGain(heightMetres) * SECONDS_PER_YEAR)
}

// A clock's fractional uncertainty f is as good as a height difference of f × c² ÷ g. This page's arithmetic, not a claim of any paper.
export function heightForFractionalShift(fractionalShift: number): number {
  return (fractionalShift * SPEED_OF_LIGHT_METRES_PER_SECOND ** 2) / GRAVITY_FOR_TOWER_METRES_PER_SECOND_SQUARED
}

// The aluminium clock's "1 second in 3.7 billion years" as a fractional uncertainty.
export function nistAluminiumClockFractionalUncertainty(): number {
  return 1 / (NIST_ALUMINIUM_CLOCK_YEARS_TO_LOSE_ONE_SECOND * SECONDS_PER_YEAR)
}

// Whether a measured value agrees with the prediction within the two uncertainties added in quadrature.
export function agreesWithinUncertainty(
  predicted: { value: number; plusMinus: number },
  measured: { value: number; plusMinus: number },
): boolean {
  return Math.abs(measured.value - predicted.value) <= Math.hypot(predicted.plusMinus, measured.plusMinus)
}

// Galileo's uncertainty as a percent (about 0.0025).
export function galileoUncertaintyPercent(): number {
  return GALILEO_UNCERTAINTY * 100
}

// How many times closer Galileo is than Gravity Probe A, using ESA's 140 parts per million (Delva and others state 5.6).
export function gravityProbeToGalileoRatio(): number {
  return (GRAVITY_PROBE_A_PPM_ESA * 1e-6) / GALILEO_UNCERTAINTY
}

// The net GPS effect: gravity's gain minus motion's loss.
export function gpsNetMicrosecondsPerDay(): number {
  return GPS_GRAVITY_GAIN_MICROSECONDS_PER_DAY - GPS_MOTION_LOSS_MICROSECONDS_PER_DAY
}
