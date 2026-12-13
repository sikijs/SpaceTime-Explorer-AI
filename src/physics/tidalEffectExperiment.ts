// Units: acceleration in meters per second squared; height and separation in meters; time in seconds.
import { EARTH_GRAVITY, fixedTimeScaleEndSeconds } from './equivalencePrincipleExperiment'

export { EARTH_GRAVITY, fixedTimeScaleEndSeconds }

export type TidalEffectScene = 'planet' | 'rocket'

export interface TidalEffectExperimentResult {
  accelerationMetersPerSecondSquared: number
  accelerationInG: number
  initialHeightMeters: number
  initialSeparationMeters: number
  convergenceStrength: number
  timeToFloorSeconds: number
}

export interface TidalEffectBallPositions {
  heightAboveFloor: number
  leftBallOffset: number
  rightBallOffset: number
}

// The vertical fall is identical to Experiment 1 (the equivalence principle) in both
// scenes — the only new physics here is the horizontal separation between two balls.
export function runTidalEffectExperiment(
  accelerationMetersPerSecondSquared: number,
  initialHeightMeters: number,
  initialSeparationMeters: number,
  convergenceStrength: number
): TidalEffectExperimentResult {
  if (!(accelerationMetersPerSecondSquared > 0)) {
    throw new RangeError('Acceleration must be greater than 0')
  }
  if (!(initialHeightMeters > 0)) {
    throw new RangeError('Initial height must be greater than 0')
  }
  if (!(initialSeparationMeters > 0)) {
    throw new RangeError('Initial separation must be greater than 0')
  }
  if (!(convergenceStrength > 0 && convergenceStrength < 1)) {
    throw new RangeError('Convergence strength must be between 0 and 1 (exclusive)')
  }

  return {
    accelerationMetersPerSecondSquared,
    accelerationInG: accelerationMetersPerSecondSquared / EARTH_GRAVITY,
    initialHeightMeters,
    initialSeparationMeters,
    convergenceStrength,
    timeToFloorSeconds: Math.sqrt((2 * initialHeightMeters) / accelerationMetersPerSecondSquared),
  }
}

// Ball separation at a given elapsed time: constant in the rocket scene (uniform
// acceleration has no center to converge toward), shrinking in the planet scene
// (first-order tidal approximation, fixed at each ball's starting offset).
export function separationAt(experiment: TidalEffectExperimentResult, elapsedSeconds: number, scene: TidalEffectScene): number {
  if (scene === 'rocket') {
    return experiment.initialSeparationMeters
  }

  const fractionOfFall = elapsedSeconds / experiment.timeToFloorSeconds
  return experiment.initialSeparationMeters * (1 - experiment.convergenceStrength * fractionOfFall * fractionOfFall)
}

export function ballPositionsAt(
  experiment: TidalEffectExperimentResult,
  elapsedSeconds: number,
  scene: TidalEffectScene
): TidalEffectBallPositions {
  if (!(elapsedSeconds >= 0 && elapsedSeconds <= experiment.timeToFloorSeconds)) {
    throw new RangeError('Elapsed time must be between 0 and the time the balls reach the floor')
  }

  const heightAboveFloor =
    experiment.initialHeightMeters -
    0.5 * experiment.accelerationMetersPerSecondSquared * elapsedSeconds * elapsedSeconds
  const separation = separationAt(experiment, elapsedSeconds, scene)

  return {
    heightAboveFloor,
    leftBallOffset: -separation / 2,
    rightBallOffset: separation / 2,
  }
}

// ---- Audit update (2026-11-12): the outcome, the two guesses, their markers, the tutor's marking, the axis and the worked numbers ----
// Nothing above changes. The real outcome never depends on a guess.

export type PredictionChoice = 'converge' | 'same' | 'apart'

// Both scenes call the same formulas: the planet scene converges for any valid strength, and the rocket scene never does.
export function actualOutcomeFor(scene: TidalEffectScene): PredictionChoice {
  return scene === 'planet' ? 'converge' : 'same'
}

// The distance between the two balls when they reach the floor.
export function finalSeparationMeters(experiment: TidalEffectExperimentResult, scene: TidalEffectScene): number {
  return separationAt(experiment, experiment.timeToFloorSeconds, scene)
}

const SCENE_NAME: Record<TidalEffectScene, string> = { planet: 'planet cabin', rocket: 'rocket cabin' }
const CHOICE_PHRASE: Record<PredictionChoice, string> = {
  converge: 'the balls drift together',
  same: 'the balls stay the same distance apart',
  apart: 'the balls drift apart',
}
const CHOICE_PHRASE_PLAIN: Record<PredictionChoice, string> = {
  converge: 'drift together',
  same: 'stay the same distance apart',
  apart: 'drift apart',
}

// The vertical axis of the separation graph runs from 0 to this value, so that a guess of "drift apart" has room above the 1 m start
// (a change of scale only).
export const SEPARATION_AXIS_TOP_METERS = 1.2

export type GuessArrow = 'down' | 'none' | 'up'

export interface GuessMarker {
  // Where the white ring sits on the graph: the end of the scene's line.
  timeSeconds: number
  separationMeters: number
  // The direction the learner guessed. It has no length: the guess has no size of its own.
  arrow: GuessArrow
  boxText: string
}

// A three-way guess has a direction but no size, so the ring sits at the end of the line whichever choice was made, and the arrow shows
// only the direction guessed. It is only a marker.
export function guessMarkerFor(
  experiment: TidalEffectExperimentResult,
  scene: TidalEffectScene,
  choice: PredictionChoice
): GuessMarker {
  return {
    timeSeconds: experiment.timeToFloorSeconds,
    separationMeters: finalSeparationMeters(experiment, scene),
    arrow: choice === 'converge' ? 'down' : choice === 'apart' ? 'up' : 'none',
    boxText: `YOUR GUESS, ${SCENE_NAME[scene]} (a marker only): ${CHOICE_PHRASE[choice]}`,
  }
}

export interface GuessMarking {
  matched: boolean
  // The tutor's opening sentence for this cabin: what the guess was and what the graph showed.
  text: string
}

export function markGuess(
  experiment: TidalEffectExperimentResult,
  scene: TidalEffectScene,
  choice: PredictionChoice
): GuessMarking {
  const matched = choice === actualOutcomeFor(scene)
  const end = finalSeparationMeters(experiment, scene)
  const start = experiment.initialSeparationMeters
  const shown =
    scene === 'planet'
      ? `The planet line ends at ${end.toFixed(3)} m, below the ${start.toFixed(3)} m start: the balls were ${(start - end).toFixed(3)} m closer together when they landed.`
      : `The rocket line stays at ${end.toFixed(3)} m: the balls were exactly as far apart when they landed as when they started.`
  return {
    matched,
    text:
      `You guessed that the ${SCENE_NAME[scene]}'s balls would ${CHOICE_PHRASE_PLAIN[choice]}. ${shown} ` +
      (matched ? 'So your guess matched what the graph shows.' : 'So the graph shows something different from your guess.'),
  }
}

export interface WorkedNumbers {
  oneGFallSeconds: number
  twoGFallSeconds: number
  halfGFallSeconds: number
  // Planet separation at 1g and strength 0.3: halfway through the fall (fraction 0.5) and at the end.
  halfwayTimeSeconds: number
  halfwaySeparationMeters: number
  endSeparationAt0p3: number
  // Planet end separation at the three preset strengths, and the rocket's.
  endSeparationAt0p1: number
  endSeparationAt0p6: number
  rocketEndSeparation: number
}

// The numbers the words box, the captions and the tutor use, for a 2 m drop of two balls 1 m apart.
export function workedNumbers(): WorkedNumbers {
  const run = (g: number, strength: number) => runTidalEffectExperiment(g * EARTH_GRAVITY, 2, 1, strength)
  const oneG = run(1, 0.3)
  const halfwayTime = oneG.timeToFloorSeconds / 2
  return {
    oneGFallSeconds: oneG.timeToFloorSeconds,
    twoGFallSeconds: run(2, 0.3).timeToFloorSeconds,
    halfGFallSeconds: run(0.5, 0.3).timeToFloorSeconds,
    halfwayTimeSeconds: halfwayTime,
    halfwaySeparationMeters: separationAt(oneG, halfwayTime, 'planet'),
    endSeparationAt0p3: finalSeparationMeters(oneG, 'planet'),
    endSeparationAt0p1: finalSeparationMeters(run(1, 0.1), 'planet'),
    endSeparationAt0p6: finalSeparationMeters(run(1, 0.6), 'planet'),
    rocketEndSeparation: finalSeparationMeters(oneG, 'rocket'),
  }
}

// Real-Moon numbers for the tutor's "real tides" paragraph. The Moon's pull falls with the square of the distance to its center
// (the same inverse-square law as any gravity), so the side of the Earth facing the Moon is pulled harder than the far side.
// Mean Earth radius 6371 km; mean Earth-Moon center distance 384,400 km.
export interface MoonTidalNumbers {
  earthRadiusKm: number
  moonDistanceKm: number
  nearSideDistanceKm: number
  farSideDistanceKm: number
  nearToFarPullRatio: number
}

export function moonTidalNumbers(): MoonTidalNumbers {
  const earthRadiusKm = 6371
  const moonDistanceKm = 384400
  const nearSideDistanceKm = moonDistanceKm - earthRadiusKm
  const farSideDistanceKm = moonDistanceKm + earthRadiusKm
  return {
    earthRadiusKm,
    moonDistanceKm,
    nearSideDistanceKm,
    farSideDistanceKm,
    nearToFarPullRatio: (farSideDistanceKm / nearSideDistanceKm) ** 2,
  }
}

// Field guide (added 13 December 2026, Step 10 pilot; draft wording: docs/audit/gravity-and-curved-spacetime/03-fieldguide-draft-wording.md, section 3).
// How much the Moon's pull differs across the Earth. Constants as printed by NASA: the Moon's GM 0.00490 x 10^6 km^3/s^2 (NASA Moon Fact Sheet, updated
// 11 January 2024; only three digits are printed), the Moon's mean distance 0.3844 x 10^6 km (its semi-major axis; the real distance varies from about
// 357,000 to 407,000 km), the Earth's volumetric mean radius 6371.000 km (Earth Fact Sheet, updated 15 November 2024) and the standard gravity 9.80665 m/s^2
// (exact, CODATA 2018, as the Earth Fact Sheet states). The pull at distance r is GM / r^2. "Near" is the point of the Earth's surface facing the Moon and
// "far" the point facing away, both on the line through the centres. The learner is shown the pulls in millionths of a metre per second squared.
export const MOON_GM_M3_PER_S2 = 0.0049e6 * 1e9
export const MOON_MEAN_DISTANCE_M = 0.3844e6 * 1e3
export const EARTH_MEAN_RADIUS_M = 6371.0 * 1e3
export const STANDARD_GRAVITY_M_PER_S2 = 9.80665

export interface MoonPullAcrossEarth {
  centrePull: number
  nearPull: number
  farPull: number
  nearMinusCentre: number
  centreMinusFar: number
  nearMinusCentrePercent: number
  centreMinusFarPercent: number
  nearMinusCentreOneInG: number
  centreMinusFarOneInG: number
}

export function moonPullAcrossEarth(
  moonDistanceMeters: number = MOON_MEAN_DISTANCE_M,
  earthRadiusMeters: number = EARTH_MEAN_RADIUS_M
): MoonPullAcrossEarth {
  const pull = (r: number) => MOON_GM_M3_PER_S2 / (r * r)
  const centrePull = pull(moonDistanceMeters)
  const nearPull = pull(moonDistanceMeters - earthRadiusMeters)
  const farPull = pull(moonDistanceMeters + earthRadiusMeters)
  const nearMinusCentre = nearPull - centrePull
  const centreMinusFar = centrePull - farPull
  return {
    centrePull,
    nearPull,
    farPull,
    nearMinusCentre,
    centreMinusFar,
    nearMinusCentrePercent: (nearMinusCentre / centrePull) * 100,
    centreMinusFarPercent: (centreMinusFar / centrePull) * 100,
    nearMinusCentreOneInG: STANDARD_GRAVITY_M_PER_S2 / nearMinusCentre,
    centreMinusFarOneInG: STANDARD_GRAVITY_M_PER_S2 / centreMinusFar,
  }
}

// NOAA, "What Causes Tides?": the Sun is 390 times further from the Earth than the Moon, so its tide-generating force is smaller by 390^3
// ("about 59 million times less than the moon"). Tidal force falls as the cube of the distance; the ordinary pull only as the square.
export const SUN_TO_MOON_DISTANCE_RATIO = 390
export function tidalForceReductionFromDistance(distanceRatio: number): number {
  return distanceRatio ** 3
}

// Facts quoted in the field guide, each from a page that was read on 12 and 13 December 2026 (the source numbers S1 to S14 are those of the draft file).
// Nothing here is calculated; the guide shows them as sources state them. The two consistency checks the tests make are 115 Mpc against 375 million
// light-years (S10) and 0.808 kpc against 2,600 light-years (S12).
export const LIGHT_YEARS_PER_PARSEC = 3.26156
export const TIDAL_GUIDE_FACTS = {
  // S6, S7 (ESA, GOCE)
  goce: { armCm: 50, altitudeKm: 260, launched: '17 March 2009', ended: '11 November 2013', geoidCm: [1, 2] as [number, number], geoidResolutionKm: 100, sensitivityFactor: 100 },
  // S8 (NASA, GRACE)
  grace: { launched: '17 March 2002', separationKm: 220, separationPrecisionMicrons: 1 },
  // S5 (NOAA)
  anchorageRangeFeet: 30,
  // S14 (NASA, Juno)
  ioOrbitHours: 42.5,
  // S10, S11, S12: three star-tearing events, as their releases print them
  starTearingEvents: [
    { key: 'ASASSN-19bt', year: 2019, distanceMillionLightYears: 375, blackHoleSolarMasses: 6e6, source: 'S10' },
    { key: 'AT2019qiz', year: 2020, distanceMillionLightYears: 215, blackHoleSolarMasses: null, source: 'S11' },
    { key: 'AT2024tvd', year: 2025, distanceMillionLightYears: 600, blackHoleSolarMasses: 1e6, source: 'S12' },
  ],
  opticalSurveyTidalDisruptionCount: 100,
  offsetEventDistanceLightYears: 2600,
  centralBlackHoleSolarMasses: 1e8,
}

// Comet Shoemaker-Levy 9 (the tutor's real example, added 26 November 2026). NASA's Hubble image of 17 May 1994 shows 21 fragments
// spanning about 114,000 km (NASA, "Comet Shoemaker-Levy 9 Fragments (1994)"). Compared with the width of the Earth (twice the mean
// radius) so the learner has a sense of scale. 114,000 / 12,742 = about 8.9.
export interface CometFragmentNumbers {
  fragmentCount: number
  spanKm: number
  earthWidthKm: number
  spanInEarthWidths: number
}

export function shoemakerLevy9Numbers(): CometFragmentNumbers {
  const earthWidthKm = 2 * moonTidalNumbers().earthRadiusKm
  const spanKm = 114000
  return { fragmentCount: 21, spanKm, earthWidthKm, spanInEarthWidths: spanKm / earthWidthKm }
}
