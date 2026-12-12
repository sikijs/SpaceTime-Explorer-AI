// Units: acceleration in meters per second squared; height in meters; time in seconds.
// Earth's surface gravity, used both as the "1g" preset and to express any chosen
// acceleration in g-multiples for the learner.
export const EARTH_GRAVITY = 9.8

export interface EquivalencePrincipleExperimentResult {
  accelerationMetersPerSecondSquared: number
  accelerationInG: number
  initialHeightMeters: number
  timeToFloorSeconds: number
}

// Scene A (gravity) and Scene B (accelerating cabin) share this single calculation:
// there is exactly one formula, not two, which is itself the physics being demonstrated.
export function runEquivalencePrincipleExperiment(
  accelerationMetersPerSecondSquared: number,
  initialHeightMeters: number
): EquivalencePrincipleExperimentResult {
  if (!(accelerationMetersPerSecondSquared > 0)) {
    throw new RangeError('Acceleration must be greater than 0')
  }
  if (!(initialHeightMeters > 0)) {
    throw new RangeError('Initial height must be greater than 0')
  }

  return {
    accelerationMetersPerSecondSquared,
    accelerationInG: accelerationMetersPerSecondSquared / EARTH_GRAVITY,
    initialHeightMeters,
    timeToFloorSeconds: Math.sqrt((2 * initialHeightMeters) / accelerationMetersPerSecondSquared),
  }
}

// Ball's height above the cabin floor at a given elapsed time during the run
// (0 <= elapsedSeconds <= timeToFloorSeconds), identical for both scenes.
export function ballHeightAboveFloorAt(
  experiment: EquivalencePrincipleExperimentResult,
  elapsedSeconds: number
): number {
  if (!(elapsedSeconds >= 0 && elapsedSeconds <= experiment.timeToFloorSeconds)) {
    throw new RangeError('Elapsed time must be between 0 and the time the ball reaches the floor')
  }

  return (
    experiment.initialHeightMeters -
    0.5 * experiment.accelerationMetersPerSecondSquared * elapsedSeconds * elapsedSeconds
  )
}

// ---- Audit update (2026-11-11): the guess, its marker, the tutor's marking and the fixed scale ----
// Nothing below changes the model above. The real outcome never depends on a guess.

export type PredictionChoice = 'differently' | 'sameWay'

// Scene A and Scene B share one formula, so the ball moves the same way in both, for any
// acceleration. The agreement is built into the model; it is not a measurement.
export function actualOutcome(): PredictionChoice {
  return 'sameWay'
}

const CHOICE_PHRASE: Record<PredictionChoice, string> = {
  differently: 'differently in the two cabins',
  sameWay: 'the same way in the two cabins',
}

export interface GuessMarker {
  // Where the white ring sits on the graph: the end of the two curves (the ball on the floor).
  timeSeconds: number
  heightMeters: number
  // The same place as fractions of the graph's time axis and of its height axis (0 = start, 1 = end).
  fractionAlongTime: number
  fractionDown: number
  boxText: string
}

// A yes or no guess has no size or position of its own, so its marker is placed at the end of
// the curves whichever choice was made. It is only a marker.
export function guessMarkerFor(
  result: EquivalencePrincipleExperimentResult,
  choice: PredictionChoice
): GuessMarker {
  return {
    timeSeconds: result.timeToFloorSeconds,
    heightMeters: 0,
    fractionAlongTime: 1,
    fractionDown: 1,
    boxText: `YOUR GUESS (a marker only): the ball moves ${CHOICE_PHRASE[choice]}`,
  }
}

export interface GuessMarking {
  matched: boolean
  // The tutor's opening block in the explanation: what the guess was and what the graph showed.
  text: string
}

export function markGuess(
  result: EquivalencePrincipleExperimentResult,
  choice: PredictionChoice
): GuessMarking {
  return {
    matched: choice === actualOutcome(),
    text:
      `You guessed that the ball would move ${CHOICE_PHRASE[choice]}. ` +
      'The two lines lie on top of each other: at every moment the ball was at the same height in ' +
      `Cabin A and in Cabin B, and it reached the floor after the same ${result.timeToFloorSeconds.toFixed(2)} seconds in both.`,
  }
}

// Part 2's drawing uses one time scale for every acceleration, so that a different acceleration
// gives a visibly different curve. It must cover the longest fall the control allows
// (0.1g from 2 m: about 2.02 s).
export const FIXED_TIME_SCALE_END_SECONDS = 2.1

export function fixedTimeScaleEndSeconds(): number {
  return FIXED_TIME_SCALE_END_SECONDS
}

// Height at a time on the fixed scale: the same curve as ballHeightAboveFloorAt, and 0 (the ball
// resting on the floor) once the ball has landed.
export function heightOnFixedScaleAt(
  experiment: EquivalencePrincipleExperimentResult,
  elapsedSeconds: number
): number {
  if (!(elapsedSeconds >= 0 && elapsedSeconds <= FIXED_TIME_SCALE_END_SECONDS)) {
    throw new RangeError('Elapsed time must be between 0 and the end of the fixed time scale')
  }
  if (elapsedSeconds >= experiment.timeToFloorSeconds) return 0
  return ballHeightAboveFloorAt(experiment, elapsedSeconds)
}

export interface FallTimeWorkedNumbers {
  oneGFallSeconds: number
  twoGFallSeconds: number
  halfwayTimeSeconds: number
  halfwayHeightMeters: number
}

// The numbers the words box and the caption use, to two decimals, for a 2 m drop.
export function fallTimeWorkedNumbers(startHeightMeters = 2): FallTimeWorkedNumbers {
  const round2 = (x: number) => Math.round(x * 100) / 100
  const oneG = runEquivalencePrincipleExperiment(EARTH_GRAVITY, startHeightMeters)
  const twoG = runEquivalencePrincipleExperiment(2 * EARTH_GRAVITY, startHeightMeters)
  const halfwayTime = round2(oneG.timeToFloorSeconds / 2)
  return {
    oneGFallSeconds: round2(oneG.timeToFloorSeconds),
    twoGFallSeconds: round2(twoG.timeToFloorSeconds),
    halfwayTimeSeconds: halfwayTime,
    halfwayHeightMeters: round2(ballHeightAboveFloorAt(oneG, halfwayTime)),
  }
}

// ---- Re-audit, 2026-12-12 (docs/audit/gravity-and-curved-spacetime/01-reaudit-draft-wording.md, section 7): the field guide's numbers ----
// Everything the field guide and the tutor's new points say in numbers comes from here (CLAUDE.md §9). Each published figure names its source;
// figures the page calculates are separate functions. The calculations are the ones Gravity 2 and Gravity 9 use (the same Earth radius, GM and the
// same station, GPS and geostationary heights), so the pages agree.

export const EARTH_RADIUS_METERS = 6_371_000 // mean Earth radius, as in gravitationalTimeDilationExperiment.ts and gpsTimeDilationExperiment.ts
export const EARTH_GM = 3.986004418e14 // m^3 / s^2, Earth's standard gravitational parameter, as in gpsTimeDilationExperiment.ts
const METERS_PER_MILE = 1609.344

export function metersPerSecondToMilesPerHour(metersPerSecond: number): number {
  return (metersPerSecond * 3600) / METERS_PER_MILE
}

// How strong Earth's pull is at a height above the ground, as a fraction of its strength at the ground: (R / (R + h))^2.
export function gravityShareAtHeight(heightMeters: number): number {
  if (!(heightMeters >= 0)) throw new RangeError('The height above the ground must be zero or more')
  return (EARTH_RADIUS_METERS / (EARTH_RADIUS_METERS + heightMeters)) ** 2
}

// The speed of a circular orbit at a height above the ground: sqrt(GM / (R + h)).
export function circularOrbitSpeedAtHeight(heightMeters: number): number {
  if (!(heightMeters >= 0)) throw new RangeError('The height above the ground must be zero or more')
  return Math.sqrt(EARTH_GM / (EARTH_RADIUS_METERS + heightMeters))
}

export interface GravityShareStop {
  key: 'ground' | 'airliner' | 'station' | 'gps' | 'geostationary' | 'moon'
  label: string
  heightMeters: number
  source: string
}

// The six stops of the field guide's slider. Station, GPS and geostationary heights are Gravity 9's ORBIT_PRESETS_KM; the Moon's is its
// centre-to-centre distance (384,400 km, a standard figure) less the Earth's radius; "an airliner, about 10 km" is a round figure, not a measurement.
export const GRAVITY_SHARE_STOPS: GravityShareStop[] = [
  { key: 'ground', label: 'On the ground', heightMeters: 0, source: 'by definition' },
  { key: 'airliner', label: 'An airliner (about 10 km up)', heightMeters: 10_000, source: 'a round figure' },
  { key: 'station', label: 'The space station (about 400 km up)', heightMeters: 400_000, source: 'Gravity 9, ORBIT_PRESETS_KM.iss' },
  { key: 'gps', label: 'GPS satellites (about 20,200 km up)', heightMeters: 20_200_000, source: 'Gravity 9, ORBIT_PRESETS_KM.gps' },
  { key: 'geostationary', label: 'Geostationary satellites (about 35,786 km up)', heightMeters: 35_786_000, source: 'Gravity 9, ORBIT_PRESETS_KM.geostationary' },
  { key: 'moon', label: "The Moon's distance (384,400 km from Earth's centre)", heightMeters: 384_400_000 - EARTH_RADIUS_METERS, source: 'the Moon’s centre-to-centre distance' },
]

// NASA's own rounded figures, kept so the page can set them beside the calculation (re-check, 2026-12-12, rows 2 and 3).
export const NASA_STATION_GRAVITY_PERCENT = 90 // NASA STEM Team, "What Is Microgravity?": "about 90 percent"
export const NASA_GLENN_GRAVITY_PERCENT = 88.8 // NASA Glenn, "What is Microgravity?": 88.8 percent at about 250 miles up
export const NASA_GLENN_HEIGHT_MILES = 250
export const NASA_STATION_SPEED_MPH = 17_500 // NASA STEM Team: "17,500 miles per hour"

// MICROSCOPE: Touboul and others, Physical Review Letters 129, 121102 (2022); arXiv:2209.15487, abstract and body (read through ar5iv).
// The Eotvos parameter eta measures any difference in how two materials fall: zero means exactly alike.
export const MICROSCOPE_RESULT = {
  eta: -1.5e-15,
  statistical: 2.3e-15, // at 1 sigma
  systematic: 1.5e-15,
  referenceEta: 0.0, // the same-metal check (platinum against platinum)
  referenceStatistical: 1.1e-15,
  referenceSystematic: 2.3e-15,
  missionYears: 2.5,
  scienceMonths: 5, // "five-months-worth of science free-fall data"
  twoMetalShare: 2 / 3, // two thirds with the two different alloys, the last third with the same alloy twice
  cnesPrecision: 2.7e-15, // CNES: "precision of 2.7 x 10^-15" (cnes.fr/projets/microscope/en-details, a summary)
}

// The two give-or-takes added in quadrature (this page's arithmetic; it comes to about CNES's 2.7e-15).
export function microscopeTotalUncertainty(): number {
  return Math.hypot(MICROSCOPE_RESULT.statistical, MICROSCOPE_RESULT.systematic)
}

export interface EquivalenceTest {
  key: string
  label: string
  year: string
  precision: number // an upper limit on a difference in how materials fall, as a fraction
  note: string
  source: string
}

// The ladder of tests (tutor point 6 and the field guide). Eotvos's own precision is given differently by three sources, so the ladder
// carries the middle one and EOTVOS_PRECISION_SOURCES lists all three. The two 2026 tests were read through summaries only.
export const EOTVOS_PRECISION_SOURCES = [
  { precision: 5e-8, when: '1890', source: 'arXiv:1709.02768 (read in full through ar5iv)' },
  { precision: 1e-8, when: '1909', source: 'arXiv:1709.02768 (read in full through ar5iv)' },
  { precision: 5e-9, when: '1890s', source: 'MacTutor biography of Eotvos (a summary)' },
]
export const EQUIVALENCE_TEST_LADDER: EquivalenceTest[] = [
  { key: 'eotvos', label: 'Eotvos, torsion balance', year: '1890 to 1909', precision: 1e-8, note: 'sources give 5 x 10^-8, 10^-8 and 5 x 10^-9', source: 'arXiv:1709.02768; MacTutor' },
  { key: 'torsion', label: 'Torsion balances, 2000s', year: '2000s', precision: 2e-13, note: '"in the first decade of the 21st century"', source: 'arXiv:2209.15487, introduction' },
  { key: 'llr', label: 'Lunar laser ranging', year: '48 years of data', precision: 7.1e-14, note: 'lasers fired at mirrors on the Moon', source: 'arXiv:2209.15487, introduction' },
  { key: 'microscope2017', label: 'MICROSCOPE, first results', year: '2017', precision: 2e-14, note: 'improved 4.6 times by the final results', source: 'arXiv:2209.15487, introduction' },
  { key: 'microscope2022', label: 'MICROSCOPE, final results', year: '2022', precision: 2.7e-15, note: '-1.5 +/- 2.3 +/- 1.5 parts in 10^15', source: 'arXiv:2209.15487; CNES' },
  { key: 'eotwash2026', label: 'Eot-Wash torsion balance, towards the Sun', year: 'February 2026', precision: 2.1e-13, note: '95 percent confidence; read through a summary', source: 'arXiv:2602.02815' },
  { key: 'css2026', label: 'Atoms on the China Space Station', year: 'September 2026', precision: 5e-8, note: 'about 5 parts in 10^8; a search snippet gave a different figure and the paper was not read', source: 'phys.org, 2 September 2026 (Science Advances)' },
]

// How many times tighter MICROSCOPE's precision is than another test's (this page's arithmetic).
export function timesTighterThan(precision: number, thanPrecision: number): number {
  return thanPrecision / precision
}

export interface EquivalenceTimelineEvent {
  sortKey: number // a year, only for ordering; Galileo has no year in the source, so "nearly 400 years ago" is placed in the 1600s
  when: string
  what: string
  source: string
}

export const EQUIVALENCE_TIMELINE: EquivalenceTimelineEvent[] = [
  { sortKey: 1600, when: '"Nearly 400 years ago"', what: 'Galileo’s work on falling objects (NASA Glenn gives no date)', source: 'NASA Glenn, "Free Fall without Air Resistance"' },
  { sortKey: 1890, when: '1890 and 1909', what: 'Eotvos’s torsion-balance tests, to roughly one part in 10^8 (his sources differ)', source: 'arXiv:1709.02768; MacTutor' },
  { sortKey: 1971, when: '2 August 1971', what: 'Apollo 15: a hammer and a feather dropped together on the Moon', source: 'NASA Image and Video Library, S71-43788 (the NSSDCA page itself gives no date)' },
  { sortKey: 2016, when: '25 April 2016', what: 'MICROSCOPE launched', source: 'CNES' },
  { sortKey: 2018, when: 'October 2018', what: 'MICROSCOPE ended (the paper says 18 October; CNES’s English page, 17 October)', source: 'arXiv:2209.15487; CNES' },
  { sortKey: 2022, when: 'September 2022', what: 'MICROSCOPE’s final results (arXiv 30 September; Physical Review Letters 129, 121102)', source: 'arXiv:2209.15487' },
  { sortKey: 2026.1, when: 'February 2026', what: 'An improved torsion-balance test towards the Sun, at 2.1 x 10^-13 (95 percent confidence)', source: 'arXiv:2602.02815 (a summary)' },
  { sortKey: 2026.7, when: 'September 2026', what: 'Atoms on the China Space Station: two kinds of rubidium fall alike to about 5 parts in 10^8', source: 'phys.org, 2 September 2026 (the paper was not read)' },
]
