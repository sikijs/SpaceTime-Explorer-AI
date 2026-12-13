import { timeDilationFactorFor } from './movingClockExperiment'

// Real Earth/physical constants, in SI units — unlike every experiment before this one in this
// project, which uses abstracted or exaggerated dimensionless controls (see this experiment's
// specification, "Decisions Confirmed" item 1).
export const EARTH_GM = 3.986004418e14 // m^3 / s^2 (standard gravitational parameter, GM)
export const EARTH_RADIUS_METERS = 6.371e6 // m (mean Earth radius)
export const REAL_SPEED_OF_LIGHT = 299_792_458 // m / s

// The altitude at which the speed effect and the gravity effect exactly cancel, for a circular
// orbit under this experiment's first-order approximation. Solving
// gravityEffectFraction(r) = -speedEffectFraction(r) with a circular orbit's v^2 = EARTH_GM / r
// reduces to 1/EARTH_RADIUS_METERS = 3 / (2r), i.e. r = 1.5 * EARTH_RADIUS_METERS exactly.
export const CROSSOVER_ORBITAL_RADIUS_METERS = 1.5 * EARTH_RADIUS_METERS

export interface GpsTimeDilationResult {
  orbitalRadiusMeters: number
  orbitalSpeedMetersPerSecond: number
  speedEffectFraction: number
  gravityEffectFraction: number
  netEffectFraction: number
  netMicrosecondsPerDay: number
}

const SECONDS_PER_DAY = 86400
const MICROSECONDS_PER_SECOND = 1_000_000

export function runGpsTimeDilationExperiment(orbitalRadiusMeters: number): GpsTimeDilationResult {
  if (!(orbitalRadiusMeters > EARTH_RADIUS_METERS)) {
    throw new RangeError('Orbital radius must be greater than Earth\'s radius')
  }

  const orbitalSpeedMetersPerSecond = Math.sqrt(EARTH_GM / orbitalRadiusMeters)

  // Reuses Experiment 3's exact time-dilation formula directly (Decisions Confirmed item 2),
  // evaluated at the real, tiny v/c ratio rather than an exaggerated one.
  const speedEffectFraction =
    timeDilationFactorFor(orbitalSpeedMetersPerSecond / REAL_SPEED_OF_LIGHT) - 1

  // First-order (weak-field) Newtonian-potential difference between the satellite and the
  // ground: the real-unit counterpart to Experiment 2's abstracted `strength` control.
  const gravityEffectFraction =
    (EARTH_GM * (1 / EARTH_RADIUS_METERS - 1 / orbitalRadiusMeters)) /
    (REAL_SPEED_OF_LIGHT * REAL_SPEED_OF_LIGHT)

  const netEffectFraction = gravityEffectFraction + speedEffectFraction
  const netMicrosecondsPerDay = netEffectFraction * SECONDS_PER_DAY * MICROSECONDS_PER_SECOND

  return {
    orbitalRadiusMeters,
    orbitalSpeedMetersPerSecond,
    speedEffectFraction,
    gravityEffectFraction,
    netEffectFraction,
    netMicrosecondsPerDay,
  }
}

// ---------------------------------------------------------------------------------------------
// Audit update, 2026-11-13: what the page's pictures, tables and guess marks need. Nothing above
// this line changes; every number below comes from runGpsTimeDilationExperiment.
// ---------------------------------------------------------------------------------------------

export const ALTITUDE_MIN_KM = 300
export const ALTITUDE_MAX_KM = 36_000
export const ALTITUDE_STEP_KM = 10
export const DEFAULT_ALTITUDE_KM = 20_200
// Part 1's three orbits, and Part 2's preset buttons.
export const ORBIT_PRESETS_KM = { iss: 400, gps: 20_200, geostationary: 35_786 } as const

export type MoreLessSameChoice = 'more' | 'less' | 'same'
export type YesNoChoice = 'yes' | 'no'

export function altitudeToRadiusMeters(altitudeKm: number): number {
  return EARTH_RADIUS_METERS + altitudeKm * 1000
}

export function microsecondsPerDay(fraction: number): number {
  return fraction * SECONDS_PER_DAY * MICROSECONDS_PER_SECOND
}

// The altitude (km above the surface) where the two effects cancel: 1.5 Earth radii from the
// centre, so half an Earth radius up.
export function balanceAltitudeKm(): number {
  return (CROSSOVER_ORBITAL_RADIUS_METERS - EARTH_RADIUS_METERS) / 1000
}

export interface OrbitSummary {
  altitudeKm: number
  radiusKm: number
  speedKmPerSecond: number
  speedKmPerHour: number
  speedEffectMicrosecondsPerDay: number // negative: the speed slows the clock
  gravityEffectMicrosecondsPerDay: number // positive: height speeds the clock up
  netMicrosecondsPerDay: number
  netFraction: number
}

export function orbitSummary(altitudeKm: number): OrbitSummary {
  const r = runGpsTimeDilationExperiment(altitudeToRadiusMeters(altitudeKm))
  return {
    altitudeKm,
    radiusKm: r.orbitalRadiusMeters / 1000,
    speedKmPerSecond: r.orbitalSpeedMetersPerSecond / 1000,
    speedKmPerHour: (r.orbitalSpeedMetersPerSecond / 1000) * 3600,
    speedEffectMicrosecondsPerDay: microsecondsPerDay(r.speedEffectFraction),
    gravityEffectMicrosecondsPerDay: microsecondsPerDay(r.gravityEffectFraction),
    netMicrosecondsPerDay: r.netMicrosecondsPerDay,
    netFraction: r.netEffectFraction,
  }
}

// The three effects at every altitude from `from` up to `to`, for the graph's curves.
export function effectSweep(
  from: number = ALTITUDE_MIN_KM,
  to: number = ALTITUDE_MAX_KM,
  step: number = 100
): OrbitSummary[] {
  const out: OrbitSummary[] = []
  const count = Math.round((to - from) / step)
  for (let i = 0; i <= count; i += 1) out.push(orbitSummary(from + i * step))
  return out
}

// ---- the three white guess marks ------------------------------------------------------------
// None of these follows a real value. A direction, a yes or no, or faster/slower, has no size of
// its own, so each mark's size and position are fixed and mean nothing; the caption says so.
export const GUESS_LINE_ALTITUDES_KM = { from: 6_000, to: 16_000 } as const
export const GUESS_LINE_TILT_MICROSECONDS = 6
export const GUESS_FLAG_ALTITUDE_KM = 26_500
// The trend line sits this far below the speed curve (beside it, not on it); the distance means nothing.
export const GUESS_LINE_OFFSET_MICROSECONDS = -10
export const GUESS_RING_ALTITUDE_KM = ORBIT_PRESETS_KM.gps
export const GUESS_RING_HEIGHT_MICROSECONDS = 20

export interface GuessMarkers {
  // Guess 1: a short straight line beside the speed curve; 'more' = a bigger slowing (down to the
  // right), 'less' = a smaller slowing (up to the right), 'same' = flat. Only its direction counts.
  speedTrend: {
    choice: MoreLessSameChoice
    altitudeFromKm: number
    altitudeToKm: number
    microsecondsFrom: number
    microsecondsTo: number
  }
  // Guess 2: a flag on the zero line, only a marker.
  balance: { choice: YesNoChoice; altitudeKm: number; microseconds: number }
  // Guess 3: a ring above ('more' = faster), below ('less' = slower) or on the zero line, at the
  // GPS altitude. Its height means nothing.
  gpsClock: { choice: MoreLessSameChoice; altitudeKm: number; microseconds: number }
}

export function guessMarkers(
  speedGuess: MoreLessSameChoice,
  balanceGuess: YesNoChoice,
  gpsGuess: MoreLessSameChoice
): GuessMarkers {
  // Centre the trend line just below the speed curve at the midpoint altitude, so it lands beside it.
  const midAltitude = (GUESS_LINE_ALTITUDES_KM.from + GUESS_LINE_ALTITUDES_KM.to) / 2
  const mid = orbitSummary(midAltitude).speedEffectMicrosecondsPerDay + GUESS_LINE_OFFSET_MICROSECONDS
  const drop =
    speedGuess === 'more'
      ? -GUESS_LINE_TILT_MICROSECONDS
      : speedGuess === 'less'
        ? GUESS_LINE_TILT_MICROSECONDS
        : 0
  const ring =
    gpsGuess === 'more'
      ? GUESS_RING_HEIGHT_MICROSECONDS
      : gpsGuess === 'less'
        ? -GUESS_RING_HEIGHT_MICROSECONDS
        : 0
  return {
    speedTrend: {
      choice: speedGuess,
      altitudeFromKm: GUESS_LINE_ALTITUDES_KM.from,
      altitudeToKm: GUESS_LINE_ALTITUDES_KM.to,
      microsecondsFrom: mid - drop / 2,
      microsecondsTo: mid + drop / 2,
    },
    balance: { choice: balanceGuess, altitudeKm: GUESS_FLAG_ALTITUDE_KM, microseconds: 0 },
    gpsClock: { choice: gpsGuess, altitudeKm: GUESS_RING_ALTITUDE_KM, microseconds: ring },
  }
}

// ---- the tutor's marking (for the tutor only, after the learner has reasoned) ---------------
export interface TutorMarking {
  speedTrend: {
    guess: MoreLessSameChoice
    actual: MoreLessSameChoice // 'less' = a smaller slowing as the orbit rises
    matches: boolean
    issMicroseconds: number
    geostationaryMicroseconds: number
  }
  balance: { guess: YesNoChoice; actual: YesNoChoice; matches: boolean; altitudeKm: number }
  gpsClock: {
    guess: MoreLessSameChoice
    actual: MoreLessSameChoice // 'more' = faster
    matches: boolean
    speedMicroseconds: number
    gravityMicroseconds: number
    netMicroseconds: number
  }
}

function compare(a: number, b: number): MoreLessSameChoice {
  if (Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(a), Math.abs(b))) return 'same'
  return a > b ? 'more' : 'less'
}

// Whether the net effect changes sign somewhere on the slider's range.
export function hasBalanceAltitude(): boolean {
  const low = orbitSummary(ALTITUDE_MIN_KM).netMicrosecondsPerDay
  const high = orbitSummary(ALTITUDE_MAX_KM).netMicrosecondsPerDay
  return low < 0 && high > 0
}

export function tutorMarking(
  speedGuess: MoreLessSameChoice,
  balanceGuess: YesNoChoice,
  gpsGuess: MoreLessSameChoice
): TutorMarking {
  const iss = orbitSummary(ORBIT_PRESETS_KM.iss)
  const gps = orbitSummary(ORBIT_PRESETS_KM.gps)
  const geo = orbitSummary(ORBIT_PRESETS_KM.geostationary)
  // Compare the SIZE of the slowing (a bigger slowing is a more negative number).
  const speedActual = compare(
    Math.abs(geo.speedEffectMicrosecondsPerDay),
    Math.abs(iss.speedEffectMicrosecondsPerDay)
  )
  const balanceActual: YesNoChoice = hasBalanceAltitude() ? 'yes' : 'no'
  const gpsActual = compare(gps.netMicrosecondsPerDay, 0)
  return {
    speedTrend: {
      guess: speedGuess,
      actual: speedActual,
      matches: speedGuess === speedActual,
      issMicroseconds: iss.speedEffectMicrosecondsPerDay,
      geostationaryMicroseconds: geo.speedEffectMicrosecondsPerDay,
    },
    balance: {
      guess: balanceGuess,
      actual: balanceActual,
      matches: balanceGuess === balanceActual,
      altitudeKm: balanceAltitudeKm(),
    },
    gpsClock: {
      guess: gpsGuess,
      actual: gpsActual,
      matches: gpsGuess === gpsActual,
      speedMicroseconds: gps.speedEffectMicrosecondsPerDay,
      gravityMicroseconds: gps.gravityEffectMicrosecondsPerDay,
      netMicroseconds: gps.netMicrosecondsPerDay,
    },
  }
}

// ---- the check-up table (Part 3, Table 2) ---------------------------------------------------
// Published, from N. Ashby, "Relativity in the Global Positioning System", Living Reviews in
// Relativity 6 (2003), 1 (doi 10.12942/lrr-2003-1), Section 5, read 2026-11-13 through a helper's
// short quotes (to be re-checked against the live page): the net fractional rate of a GPS clock
// against a clock on the rotating geoid is -4.4647e-10 ("the standard clock in orbit is beating
// too fast"), and "the effects cancel at a ~ 9545 km" from Earth's centre. Ashby's ground clock
// is on the spinning Earth; this page's is on a non-spinning ball of mean radius, so the numbers
// are expected to be close, not equal.
export const ASHBY_PUBLISHED = { netFractionFaster: 4.4647e-10, balanceRadiusKm: 9545 } as const

export interface NumberCheckRow {
  expected: number
  found: number
  percentApart: number
}

export function netFractionCheck(): NumberCheckRow {
  const found = orbitSummary(ORBIT_PRESETS_KM.gps).netFraction
  const expected = ASHBY_PUBLISHED.netFractionFaster
  return { expected, found, percentApart: (Math.abs(found - expected) / expected) * 100 }
}

export function balanceRadiusCheck(): NumberCheckRow {
  const found = CROSSOVER_ORBITAL_RADIUS_METERS / 1000
  const expected = ASHBY_PUBLISHED.balanceRadiusKm
  return { expected, found, percentApart: (Math.abs(found - expected) / expected) * 100 }
}

export interface DirectionCheckRow {
  expected: 'faster' | 'slower'
  found: 'faster' | 'slower'
  same: boolean
}

// Row 3: a GPS satellite's clock runs faster than a ground clock (Ashby 2003; NASA Space Place).
export function gpsDirectionCheck(): DirectionCheckRow {
  const found = orbitSummary(ORBIT_PRESETS_KM.gps).netMicrosecondsPerDay > 0 ? 'faster' : 'slower'
  return { expected: 'faster', found, same: found === 'faster' }
}

// Row 4: for a low orbit the speed effect wins, so the clock runs slower (Ashby 2003, a Space
// Shuttle orbit). The ISS orbit is the page's low orbit.
export function lowOrbitDirectionCheck(): DirectionCheckRow {
  const found = orbitSummary(ORBIT_PRESETS_KM.iss).netMicrosecondsPerDay < 0 ? 'slower' : 'faster'
  return { expected: 'slower', found, same: found === 'slower' }
}

// ---- a clock error as a distance, and the worked numbers ------------------------------------
// Light travels about 300 m in a microsecond.
export function distanceEquivalentKm(microseconds: number): number {
  return (microseconds * 1e-6 * REAL_SPEED_OF_LIGHT) / 1000
}

// Ashby (2003), Section 1: "Timing errors of one ns will lead to positioning errors of the order
// of 30 cm" (a short quote read through a helper; to be re-checked).
export const ASHBY_METRES_PER_NANOSECOND = 0.3

export function ashbyDistanceKm(microseconds: number): number {
  return (microseconds * 1000 * ASHBY_METRES_PER_NANOSECOND) / 1000
}

export interface WorkedNumbers {
  altitudeKm: number
  radiusMeters: number
  speedMetersPerSecond: number
  // The page's worked formulas, step by step.
  speedFractionApprox: number // -v^2 / (2 c^2)
  gmOverCSquaredMeters: number // GM / c^2
  inverseRadiusDifferencePerMeter: number // 1/R - 1/r
  gravityFractionApprox: number // GM (1/R - 1/r) / c^2
  speedMicroseconds: number
  gravityMicroseconds: number
  netMicroseconds: number
}

export function workedNumbers(altitudeKm: number = ORBIT_PRESETS_KM.gps): WorkedNumbers {
  const radius = altitudeToRadiusMeters(altitudeKm)
  const s = runGpsTimeDilationExperiment(radius)
  const v = s.orbitalSpeedMetersPerSecond
  const c2 = REAL_SPEED_OF_LIGHT * REAL_SPEED_OF_LIGHT
  const gmOverC2 = EARTH_GM / c2
  const inv = 1 / EARTH_RADIUS_METERS - 1 / radius
  return {
    altitudeKm,
    radiusMeters: radius,
    speedMetersPerSecond: v,
    speedFractionApprox: -(v * v) / (2 * c2),
    gmOverCSquaredMeters: gmOverC2,
    inverseRadiusDifferencePerMeter: inv,
    gravityFractionApprox: gmOverC2 * inv,
    speedMicroseconds: microsecondsPerDay(s.speedEffectFraction),
    gravityMicroseconds: microsecondsPerDay(s.gravityEffectFraction),
    netMicroseconds: s.netMicrosecondsPerDay,
  }
}

// ---------------------------------------------------------------------------------------------
// Added detail, 2026-11-28 (docs/audit/gravity-and-curved-spacetime/09-enrichment-draft-wording.md, approved by the owner on
// 2026-11-28 with "all defaults"). These functions only hold published figures and do arithmetic on them; no existing function or
// number above changes. Sources are in the draft's source table.

export interface SignalTravelNumbers {
  speedOfLightMetersPerSecond: number
  overheadAltitudeKm: number
  overheadTravelSeconds: number // altitude / c, for a satellite straight overhead
  metersPerNanosecond: number // distance light goes in one nanosecond
  metersPerMicrosecond: number
}

// How GPS turns a signal's travel time into a distance (the introduction's worked example). Calculated here from c.
export function signalTravelNumbers(): SignalTravelNumbers {
  const c = REAL_SPEED_OF_LIGHT
  return {
    speedOfLightMetersPerSecond: c,
    overheadAltitudeKm: ORBIT_PRESETS_KM.gps,
    overheadTravelSeconds: (ORBIT_PRESETS_KM.gps * 1000) / c,
    metersPerNanosecond: c * 1e-9,
    metersPerMicrosecond: c * 1e-6,
  }
}

export interface RealTestNumbers {
  nts2: {
    measuredPartsIn1e12: number // Ashby 2003, Section 5
    predictedPartsIn1e12: number
    gapPartsIn1e12: number
    gapPercent: number
    predictedFraction: number
    predictedMicrosecondsPerDay: number
    earthRadiiFromCentre: number // Ashby: 4.2
    gpsEarthRadiiFromCentre: number // this page's GPS orbit
  }
  galileo: {
    days: number // Delva et al. 2018
    deviation: number
    uncertainty: number
    uncertaintyPercent: number
    improvementFactor: number
    scaleKg: number
    scaleErrorGrams: number
    herrmannValue: number // Herrmann et al. 2018, redshift only
    herrmannUncertainty: number
    swingKm: number // ESA: climbs and falls about 8,500 km twice a day
  }
  gravityProbeA: { uncertainty: number; uncertaintyPercent: number }
  // Percent apart / uncertainty for the comparison drawing, in the order NTS-2, Gravity Probe A, Galileo (shortest bar last).
  barPercents: [number, number, number]
  galileoOverNts2: number // how many times closer 2018 is than 1977
  nist: { speedMicroseconds: number; heightMicroseconds: number; netMicroseconds: number } // NIST, "Putting Einstein to the Test"
}

export function realTestNumbers(): RealTestNumbers {
  const measured = 442.5
  const predicted = 446.5
  const gap = predicted - measured
  const gapPercent = (gap / predicted) * 100
  const predictedFraction = predicted * 1e-12
  const galileoUncertainty = 2.48e-5
  const galileoPercent = galileoUncertainty * 100
  const gpaUncertainty = 1.4e-4
  return {
    nts2: {
      measuredPartsIn1e12: measured,
      predictedPartsIn1e12: predicted,
      gapPartsIn1e12: gap,
      gapPercent,
      predictedFraction,
      predictedMicrosecondsPerDay: microsecondsPerDay(predictedFraction),
      earthRadiiFromCentre: 4.2,
      gpsEarthRadiiFromCentre: altitudeToRadiusMeters(ORBIT_PRESETS_KM.gps) / EARTH_RADIUS_METERS,
    },
    galileo: {
      days: 1008,
      deviation: 0.19e-5,
      uncertainty: galileoUncertainty,
      uncertaintyPercent: galileoPercent,
      improvementFactor: 5.6,
      scaleKg: 70,
      scaleErrorGrams: 70 * galileoUncertainty * 1000,
      herrmannValue: 4.5e-5,
      herrmannUncertainty: 3.1e-5,
      swingKm: 8500,
    },
    gravityProbeA: { uncertainty: gpaUncertainty, uncertaintyPercent: gpaUncertainty * 100 },
    barPercents: [gapPercent, gpaUncertainty * 100, galileoPercent],
    galileoOverNts2: gapPercent / galileoPercent,
    nist: { speedMicroseconds: 7, heightMicroseconds: 45, netMicroseconds: 38 },
  }
}

// ---------------------------------------------------------------------------------------------
// Added detail, 2026-11-28 (docs/audit/gravity-and-curved-spacetime/09-synthesis-go-deeper-draft-wording.md, approved by the owner on
// 2026-11-28 with "all defaults"): the worked numbers of the synthesis's collapsed "Go deeper" box. Plain arithmetic on the standard
// special-relativity formulas, with no new physics; the figures come from the owner's file "einstein-relativity-illustrated .md".

const lorentzGamma = (beta: number) => 1 / Math.sqrt(1 - beta * beta)
export const NEAR_EARTH_G = 9.81 // m/s^2, the owner's file

export interface DeeperNumbers {
  // The "conflict" paragraph: a train at 0.6c following a light pulse.
  oldRuleClosingSpeedFractionOfC: number // c - v, in units of c (0.4)
  // The Lorentz example: two flashes simultaneous in S, at rest in S, seen from S' moving at 0.6c (the picture's A and B).
  simultaneity: {
    beta: number
    gamma: number
    separationLightSeconds: number // the picture: A at -2, B at +2
    timeOfAInSPrime: number
    timeOfBInSPrime: number
    differenceSeconds: number // t'B - t'A
    oneLightSecondDifferenceSeconds: number // the same arithmetic for flashes 1 light-second apart
  }
  lengthContraction: { beta: number; properLengthMetres: number; measuredLengthMetres: number }
  twins: { beta: number; earthYears: number; travellerYears: number; turnaroundLightYears: number }
  energy: {
    oneGramJoules: number
    gammaAt06: number
    gammaAt08: number
    gammaAt098: number
  }
  accelerometer: { shelfMetresPerSecondSquared: number; freeFallMetresPerSecondSquared: number }
  height: { nanosecondsPerDayAt100m: number; nanosecondsPerDayAt200m: number; nanosecondsPerDayAt1000m: number }
  exercises: { movingClockSeconds: number; twoSpeedsFractionOfC: number; twoFastSpeedsFractionOfC: number }
}

const velocityAddition = (a: number, b: number) => (a + b) / (1 + a * b)

export function deeperNumbers(): DeeperNumbers {
  const c = REAL_SPEED_OF_LIGHT
  const gammaA = lorentzGamma(0.6)
  const separation = 4
  const tPrime = (x: number) => gammaA * (0 - 0.6 * x) // t' of an event at t = 0, x in light-seconds (v x / c^2 = beta x in seconds)
  const nsPerDay = (h: number) => ((NEAR_EARTH_G * h) / (c * c)) * 86_400 * 1e9
  return {
    oldRuleClosingSpeedFractionOfC: 1 - 0.6,
    simultaneity: {
      beta: 0.6,
      gamma: gammaA,
      separationLightSeconds: separation,
      timeOfAInSPrime: tPrime(-separation / 2),
      timeOfBInSPrime: tPrime(separation / 2),
      differenceSeconds: tPrime(separation / 2) - tPrime(-separation / 2),
      oneLightSecondDifferenceSeconds: tPrime(1) - tPrime(0),
    },
    lengthContraction: { beta: 0.8, properLengthMetres: 10, measuredLengthMetres: 10 / lorentzGamma(0.8) },
    twins: { beta: 0.8, earthYears: 10, travellerYears: 2 * 5 * Math.sqrt(1 - 0.64), turnaroundLightYears: 0.8 * 5 },
    energy: {
      oneGramJoules: 0.001 * 3e8 * 3e8,
      gammaAt06: gammaA,
      gammaAt08: lorentzGamma(0.8),
      gammaAt098: lorentzGamma(0.98),
    },
    accelerometer: { shelfMetresPerSecondSquared: NEAR_EARTH_G, freeFallMetresPerSecondSquared: 0 },
    height: { nanosecondsPerDayAt100m: nsPerDay(100), nanosecondsPerDayAt200m: nsPerDay(200), nanosecondsPerDayAt1000m: nsPerDay(1000) },
    exercises: {
      movingClockSeconds: 20 * Math.sqrt(1 - 0.36),
      twoSpeedsFractionOfC: velocityAddition(0.5, 0.5),
      twoFastSpeedsFractionOfC: velocityAddition(0.8, 0.8),
    },
  }
}

// The worked figures in the owner's Introduction A and B (lines 21 to 757 of "einstein-relativity-illustrated .md"), which the box shows word for
// word. They are the owner's text, converted by a script; these functions hold the same figures, computed, so that tests can show each one is
// right (CLAUDE.md §9, §10).
export interface FileWorkedNumbers {
  lightSpeedMeasurement: { armLengthMetres: number; roundTripSeconds: number; synchronizationReflectionMicroseconds: number }
  lightClock: { beta: number; factor: number; tenSecondsBecomesSeconds: number }
  interval: { elapsedSeconds: number; lightSeconds: number; intervalSquared: number; intervalLightSeconds: number; properTimeSeconds: number }
  staticClockFactors: { factorA: number; factorB: number; coordinateSeconds: number; aRecordsSeconds: number; bRecordsSeconds: number }
}

export function fileWorkedNumbers(): FileWorkedNumbers {
  const c = 3e8
  const arm = 150
  const factor = Math.sqrt(1 - 0.6 * 0.6)
  const interval2 = 5 * 5 - 3 * 3
  return {
    lightSpeedMeasurement: { armLengthMetres: arm, roundTripSeconds: (2 * arm) / c, synchronizationReflectionMicroseconds: (0 + 1) / 2 },
    lightClock: { beta: 0.6, factor, tenSecondsBecomesSeconds: 10 * factor },
    interval: { elapsedSeconds: 5, lightSeconds: 3, intervalSquared: interval2, intervalLightSeconds: Math.sqrt(interval2), properTimeSeconds: Math.sqrt(interval2) },
    staticClockFactors: { factorA: 0.8, factorB: 0.9, coordinateSeconds: 10, aRecordsSeconds: 10 * 0.8, bRecordsSeconds: 10 * 0.9 },
  }
}

// Field guide (added 13 December 2026, Step 10; draft wording: docs/audit/gravity-and-curved-spacetime/09-fieldguide-draft-wording.md).
// Every source figure is typed as the page prints it (read, then re-checked against the live page, 13 December 2026); everything else is calculated from this module.

// A timing error turns into a distance error because light goes 299,792,458 m every second.
export function lightDistanceMetres(seconds: number): number {
  return REAL_SPEED_OF_LIGHT * seconds
}

// GPS.gov, "GPS Accuracy": "GPS-enabled smartphones are typically accurate to within a 4.9 m (16 ft.) radius under open sky" (no confidence level printed).
export const SMARTPHONE_TYPICAL_ERROR_METRES = 4.9

export interface UncorrectedClockCheck {
  smartphoneMetres: number
  equivalentNanoseconds: number
  netFraction: number
  secondsToReach: number
}

// How long a satellite clock gaining this page's net at GPS height (orbitSummary(20,200 km): about 4.46 x 10^-10 of a second each second) would take to be wrong by the time that light
// covers in 4.9 m. This shows how fast the one effect adds up; the 4.9 m also contains errors from other causes, so it is not a precise error budget.
export function uncorrectedClockCheck(): UncorrectedClockCheck {
  const netFraction = orbitSummary(ORBIT_PRESETS_KM.gps).netFraction
  const equivalentSeconds = SMARTPHONE_TYPICAL_ERROR_METRES / REAL_SPEED_OF_LIGHT
  return {
    smartphoneMetres: SMARTPHONE_TYPICAL_ERROR_METRES,
    equivalentNanoseconds: equivalentSeconds * 1e9,
    netFraction,
    secondsToReach: equivalentSeconds / netFraction,
  }
}

// ESA, "What is Galileo?": satellites at 23 222 km altitude. This page's own formula for a circular orbit gives that height's net; a calculation made here, not a published figure.
export const GALILEO_ALTITUDE_KM = 23_222

export function galileoHeightNet(): { altitudeKm: number; netMicrosecondsPerDay: number; gpsNetMicrosecondsPerDay: number; balanceAltitudeKm: number } {
  return {
    altitudeKm: GALILEO_ALTITUDE_KM,
    netMicrosecondsPerDay: orbitSummary(GALILEO_ALTITUDE_KM).netMicrosecondsPerDay,
    gpsNetMicrosecondsPerDay: orbitSummary(ORBIT_PRESETS_KM.gps).netMicrosecondsPerDay,
    balanceAltitudeKm: balanceAltitudeKm(),
  }
}

// ESA, "Galileo satellites and constellation": the passive hydrogen maser measures time "to within 0.45 nanoseconds over 12 hours" and the rubidium clocks "to within 1.8 nanoseconds over 12 hours".
// Over the same 12 hours this page's net at GPS height adds up to half a day's gain.
export const GALILEO_MASER_NANOSECONDS_OVER_12H = 0.45
export const GALILEO_RUBIDIUM_NANOSECONDS_OVER_12H = 1.8

export function clockSteadinessRatios(): { shiftOver12HoursNanoseconds: number; overMaser: number; overRubidium: number } {
  const shift = orbitSummary(ORBIT_PRESETS_KM.gps).netFraction * 12 * 3600 * 1e9
  return { shiftOver12HoursNanoseconds: shift, overMaser: shift / GALILEO_MASER_NANOSECONDS_OVER_12H, overRubidium: shift / GALILEO_RUBIDIUM_NANOSECONDS_OVER_12H }
}

// The guide's bar diagram: how far light travels in four times, on a logarithmic axis (each decade the same length).
export const CLOCK_COST_AXIS = { minMetres: 1, maxMetres: 100_000 } as const

export function logFraction(value: number, axisMin: number, axisMax: number): number {
  return (Math.log10(value) - Math.log10(axisMin)) / (Math.log10(axisMax) - Math.log10(axisMin))
}

export function clockCostBars() {
  const phone = uncorrectedClockCheck()
  const dayGainSeconds = orbitSummary(ORBIT_PRESETS_KM.gps).netMicrosecondsPerDay / 1e6
  return [
    { key: 'phone', seconds: phone.equivalentNanoseconds / 1e9, metres: lightDistanceMetres(phone.equivalentNanoseconds / 1e9) },
    { key: 'hundredNs', seconds: 100e-9, metres: lightDistanceMetres(100e-9) },
    { key: 'microsecond', seconds: 1e-6, metres: lightDistanceMetres(1e-6) },
    { key: 'oneDay', seconds: dayGainSeconds, metres: lightDistanceMetres(dayGainSeconds) },
  ] as const
}

// Other facts the field guide quotes, as the pages print them.
export const GPS_GUIDE_FACTS = {
  gpsGov: { satellitesOn3July2023: 31, altitudeKm: 20_200, timeWithinNanoseconds: 100, timeTransferNanoseconds: 30, signalInSpaceErrorMetres: 2.0 },
  nasa: { firstNavstarLaunch: 1978, fullyOperational24Satellites: 1993, pageUpdated: '25 September 2023' },
  galileo: { planes: 3, operational: 24, spares: 6, inclinationDegrees: 56 },
  esa: { uncorrectedErrorKmPerDay: 10 },
}
