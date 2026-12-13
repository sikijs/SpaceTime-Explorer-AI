// Two travelers walk "as straight as possible" (a geodesic) starting a fixed small
// distance apart. On a flat plane, separation never changes. On a sphere, separation
// shrinks with distance traveled, per the standard geodesic-deviation result for a
// surface of constant positive curvature 1/R^2: separation(d) = initialSeparation * cos(d / R).
// This is ordinary, well-established spherical geometry, used only as an analogy for
// spacetime curvature (see the specification) — it is not itself a model of spacetime.
//
// curvatureStrength is a dimensionless, exaggerated stand-in for 1/R (same abstracted-control
// pattern as Experiment 2's `strength` and Experiment 3's `convergenceStrength`), scaled by a
// fixed reference radius so the sphere stays a visualizable size in the animation.
export const REFERENCE_RADIUS_METERS = 10

export type CurvedSpacetimeScene = 'flat' | 'sphere'

export interface CurvedSpacetimeExperimentResult {
  initialSeparationMeters: number
  curvatureStrength: number
  radiusMeters: number
  maxDistanceMeters: number
}

export function runCurvedSpacetimeExperiment(
  initialSeparationMeters: number,
  curvatureStrength: number
): CurvedSpacetimeExperimentResult {
  if (!(initialSeparationMeters > 0)) {
    throw new RangeError('Initial separation must be greater than 0')
  }
  if (!(curvatureStrength > 0 && curvatureStrength < 1)) {
    throw new RangeError('Curvature strength must be strictly between 0 and 1')
  }

  const radiusMeters = REFERENCE_RADIUS_METERS / curvatureStrength

  return {
    initialSeparationMeters,
    curvatureStrength,
    radiusMeters,
    // The two travelers meet at the "pole", a quarter of the way around the sphere.
    maxDistanceMeters: radiusMeters * (Math.PI / 2),
  }
}

// Separation between the two travelers after each has traveled distanceMeters.
// Flat: constant. Sphere: initialSeparation * cos(distance / radius) — using
// radius * thetaZero = initialSeparation to fold the angular separation into meters directly.
export function separationAt(
  experiment: CurvedSpacetimeExperimentResult,
  distanceMeters: number,
  scene: CurvedSpacetimeScene
): number {
  if (!(distanceMeters >= 0 && distanceMeters <= experiment.maxDistanceMeters)) {
    throw new RangeError('Distance traveled must be between 0 and the distance at which the travelers meet')
  }

  if (scene === 'flat') {
    return experiment.initialSeparationMeters
  }

  return experiment.initialSeparationMeters * Math.cos(distanceMeters / experiment.radiusMeters)
}

// ---- Audit update (2026-11-12): the outcome, the guess markers, the tutor's marking, the axes and the worked numbers ----
// Nothing above changes. The real outcome never depends on a guess.

// Mean Earth radius, 6,371 km (the same value Experiment 3's tutor uses). Used only for a comparison in the introduction.
export const EARTH_RADIUS_METERS = 6371000

// The smallest curvature strength the page's "Other" box accepts (a sphere 1,000 m in radius).
export const SMALLEST_CHOOSABLE_STRENGTH = 0.01

export type PredictionChoice = 'converge' | 'same' | 'apart'

// Both scenes call the same separationAt formula: the flat separation never changes, and the sphere separation shrinks for any valid
// curvature strength.
export function actualOutcomeFor(scene: CurvedSpacetimeScene): PredictionChoice {
  return scene === 'sphere' ? 'converge' : 'same'
}

// The distance between the two travelers when they reach the end of the walk (the pole, on the sphere).
export function finalSeparationMeters(experiment: CurvedSpacetimeExperimentResult, scene: CurvedSpacetimeScene): number {
  return separationAt(experiment, experiment.maxDistanceMeters, scene)
}

const SCENE_NAME: Record<CurvedSpacetimeScene, string> = { flat: 'flat surface', sphere: 'curved surface' }
const CHOICE_PHRASE: Record<PredictionChoice, string> = {
  converge: 'the travelers drift closer together',
  same: 'the travelers stay the same distance apart',
  apart: 'the travelers drift farther apart',
}
const CHOICE_PHRASE_PLAIN: Record<PredictionChoice, string> = {
  converge: 'drift closer together',
  same: 'stay the same distance apart',
  apart: 'drift farther apart',
}

// The vertical axis of the separation graph runs from 0 to this value, so that a guess of "drift farther apart" has room above the
// 1 m start (a change of scale only).
export const SEPARATION_AXIS_TOP_METERS = 1.2

// Part 2's Drawing A uses one distance axis for every strength, so that a different strength gives a visibly different curve. It runs
// to 80 m (the pole is 78.5 m away at strength 0.2) and grows in steps of 20 m for a smaller "Other" strength.
export const FIXED_DISTANCE_AXIS_METERS = 80
export function distanceAxisEndMeters(experiment: CurvedSpacetimeExperimentResult): number {
  return Math.max(FIXED_DISTANCE_AXIS_METERS, Math.ceil(experiment.maxDistanceMeters / 20) * 20)
}

export type GuessArrow = 'down' | 'none' | 'up'

export interface GuessMarker {
  // Where the white ring sits on the graph: the end of the scene's line.
  distanceMeters: number
  separationMeters: number
  // The direction the learner guessed. It has no length: the guess has no size of its own.
  arrow: GuessArrow
  boxText: string
}

// A three-way guess has a direction but no size, so the ring sits at the end of the line whichever choice was made, and the arrow shows
// only the direction guessed. It is only a marker.
export function guessMarkerFor(
  experiment: CurvedSpacetimeExperimentResult,
  scene: CurvedSpacetimeScene,
  choice: PredictionChoice
): GuessMarker {
  return {
    distanceMeters: experiment.maxDistanceMeters,
    separationMeters: finalSeparationMeters(experiment, scene),
    arrow: choice === 'converge' ? 'down' : choice === 'apart' ? 'up' : 'none',
    boxText: `YOUR GUESS, ${SCENE_NAME[scene]} (a marker only): ${CHOICE_PHRASE[choice]}`,
  }
}

export interface GuessMarking {
  matched: boolean
  // The tutor's opening sentence for this surface: what the guess was and what the graph showed.
  text: string
}

export function markGuess(
  experiment: CurvedSpacetimeExperimentResult,
  scene: CurvedSpacetimeScene,
  choice: PredictionChoice
): GuessMarking {
  const matched = choice === actualOutcomeFor(scene)
  const end = finalSeparationMeters(experiment, scene)
  const start = experiment.initialSeparationMeters
  const shown =
    scene === 'sphere'
      ? `The curved line falls from ${start.toFixed(3)} m to ${end.toFixed(3)} m: the travelers had met at the pole.`
      : `The flat line stays at ${end.toFixed(3)} m: the travelers were exactly as far apart at the end as at the start.`
  return {
    matched,
    text:
      `You guessed that the ${SCENE_NAME[scene]}'s travelers would ${CHOICE_PHRASE_PLAIN[choice]}. ${shown} ` +
      (matched ? 'So your guess matched what the graph shows.' : 'So the graph shows something different from your guess.'),
  }
}

export interface WorkedNumbers {
  // Strength 0.5 (Part 1): the radius, the distance to the pole, and the sphere's separation after 10 m and halfway to the pole.
  radiusAt0p5: number
  poleDistanceAt0p5: number
  separationAfter10mAt0p5: number
  halfwayDistanceAt0p5: number
  halfwaySeparationAt0p5: number
  endSeparationAt0p5: number
  flatEndSeparation: number
  // The three preset strengths: the radius, the distance to the pole and the separation after 10 m.
  radiusAt0p2: number
  radiusAt0p8: number
  poleDistanceAt0p2: number
  poleDistanceAt0p8: number
  separationAfter10mAt0p2: number
  separationAfter10mAt0p8: number
  // The Earth's mean radius (6,371 km) and how many times bigger it is than Part 1's 20 m sphere, for the introduction's comparison.
  earthRadiusMeters: number
  earthRadiusOverPart1Radius: number
  // The curvature strength the Earth would have on this page's scale (10 m ÷ radius), and the smallest strength the page accepts.
  earthStrengthOnThisScale: number
  smallestChoosableStrength: number
}

// The numbers the words box, the captions and the tutor use, for two travelers starting 1 m apart.
export function workedNumbers(): WorkedNumbers {
  const run = (strength: number) => runCurvedSpacetimeExperiment(1, strength)
  const r02 = run(0.2)
  const r05 = run(0.5)
  const r08 = run(0.8)
  return {
    radiusAt0p5: r05.radiusMeters,
    poleDistanceAt0p5: r05.maxDistanceMeters,
    separationAfter10mAt0p5: separationAt(r05, 10, 'sphere'),
    halfwayDistanceAt0p5: r05.maxDistanceMeters / 2,
    halfwaySeparationAt0p5: separationAt(r05, r05.maxDistanceMeters / 2, 'sphere'),
    endSeparationAt0p5: finalSeparationMeters(r05, 'sphere'),
    flatEndSeparation: finalSeparationMeters(r05, 'flat'),
    radiusAt0p2: r02.radiusMeters,
    radiusAt0p8: r08.radiusMeters,
    poleDistanceAt0p2: r02.maxDistanceMeters,
    poleDistanceAt0p8: r08.maxDistanceMeters,
    separationAfter10mAt0p2: separationAt(r02, 10, 'sphere'),
    separationAfter10mAt0p8: separationAt(r08, 10, 'sphere'),
    earthRadiusMeters: EARTH_RADIUS_METERS,
    earthRadiusOverPart1Radius: EARTH_RADIUS_METERS / r05.radiusMeters,
    earthStrengthOnThisScale: REFERENCE_RADIUS_METERS / EARTH_RADIUS_METERS,
    smallestChoosableStrength: SMALLEST_CHOOSABLE_STRENGTH,
  }
}

// ---- Gravity Probe B (the tutor's real-world point, audit "added detail" 2026-11-26) ----
// The numbers are Stanford's and the team's paper's: Everitt and 26 others, Physical Review Letters 106, 221101 (2011), arXiv:1105.3456
// (geodetic drift rate -6,601.8 ± 18.3 mas/yr measured, -6,606.1 mas/yr predicted by general relativity; data 28 August 2004 to
// 14 August 2005), and Stanford's mission overview (orbit 642 km; 0.0018 degrees). The minus signs in the paper only give the
// direction of the turn, so magnitudes are used. The paper states no percent: the percent, the difference and the degree conversion
// are calculated here. The drawn angle is a picture size chosen only so that the turn can be seen; it is not a measurement.
export const MILLIARCSECONDS_PER_DEGREE = 3600 * 1000
export const GRAVITY_PROBE_B_DRAWN_ANGLE_DEGREES = 25

export interface GravityProbeBNumbers {
  measuredMasPerYear: number
  uncertaintyMasPerYear: number
  predictedMasPerYear: number
  differenceMasPerYear: number
  uncertaintyPercent: number
  predictedDegreesPerYear: number
  orbitAltitudeKm: number
  orbitOverEarthRadius: number
  drawnAngleDegrees: number
  drawnAngleOverRealAngle: number
}

export function gravityProbeBNumbers(): GravityProbeBNumbers {
  const measured = 6601.8
  const uncertainty = 18.3
  const predicted = 6606.1
  const orbitAltitudeKm = 642
  const predictedDegrees = predicted / MILLIARCSECONDS_PER_DEGREE
  return {
    measuredMasPerYear: measured,
    uncertaintyMasPerYear: uncertainty,
    predictedMasPerYear: predicted,
    differenceMasPerYear: Math.abs(predicted - measured),
    uncertaintyPercent: (uncertainty / measured) * 100,
    predictedDegreesPerYear: predictedDegrees,
    orbitAltitudeKm,
    orbitOverEarthRadius: orbitAltitudeKm / (EARTH_RADIUS_METERS / 1000),
    drawnAngleDegrees: GRAVITY_PROBE_B_DRAWN_ANGLE_DEGREES,
    drawnAngleOverRealAngle: GRAVITY_PROBE_B_DRAWN_ANGLE_DEGREES / predictedDegrees,
  }
}

// Field guide (added 13 December 2026, Step 10; draft wording: docs/audit/gravity-and-curved-spacetime/04-fieldguide-draft-wording.md).
// The great-circle example: two IMAGINED cities, A and B, at the same latitude and a stated number of degrees of longitude apart, on a sphere of the Earth's mean
// radius (6,371 km, NASA's Earth Fact Sheet). Path 1 follows the circle of latitude (it never turns north or south); path 2 is the great circle through A and B, the
// straightest path on a sphere (USGS, NASA). The picture looks down on the north pole: the pole is at the centre and the cities are at the bottom. Points are on a unit
// sphere, projected straight down onto the plane through the equator (x = cos(lat) sin(lon), y = -cos(lat) cos(lon)).
export interface PlanePoint {
  x: number
  y: number
}

export interface GreatCircleExample {
  latitudeDegrees: number
  longitudeSeparationDegrees: number
  radiusKm: number
  parallelKm: number
  greatCircleKm: number
  savingKm: number
  savingPercent: number
  maxLatitudeDegrees: number
  cityA: PlanePoint
  cityB: PlanePoint
  parallelPoints: PlanePoint[]
  greatCirclePoints: PlanePoint[]
}

export function greatCircleExample(
  latitudeDegrees: number = 45,
  longitudeSeparationDegrees: number = 90,
  radiusKm: number = EARTH_RADIUS_METERS / 1000,
  steps: number = 48
): GreatCircleExample {
  const lat = (latitudeDegrees * Math.PI) / 180
  const dLon = (longitudeSeparationDegrees * Math.PI) / 180
  const half = dLon / 2
  const project = (latRad: number, lonRad: number): PlanePoint => ({ x: Math.cos(latRad) * Math.sin(lonRad), y: -Math.cos(latRad) * Math.cos(lonRad) })
  const vec = (lonRad: number): [number, number, number] => [Math.cos(lat) * Math.sin(lonRad), -Math.cos(lat) * Math.cos(lonRad), Math.sin(lat)]
  const a = vec(-half)
  const b = vec(half)
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))
  const angle = Math.acos(dot)
  const parallelKm = radiusKm * Math.cos(lat) * dLon
  const greatCircleKm = radiusKm * angle
  const parallelPoints: PlanePoint[] = []
  const greatCirclePoints: PlanePoint[] = []
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    parallelPoints.push(project(lat, -half + t * dLon))
    if (angle === 0) {
      greatCirclePoints.push({ x: a[0], y: a[1] })
    } else {
      const wa = Math.sin((1 - t) * angle) / Math.sin(angle)
      const wb = Math.sin(t * angle) / Math.sin(angle)
      greatCirclePoints.push({ x: wa * a[0] + wb * b[0], y: wa * a[1] + wb * b[1] })
    }
  }
  return {
    latitudeDegrees,
    longitudeSeparationDegrees,
    radiusKm,
    parallelKm,
    greatCircleKm,
    savingKm: parallelKm - greatCircleKm,
    savingPercent: parallelKm === 0 ? 0 : ((parallelKm - greatCircleKm) / parallelKm) * 100,
    maxLatitudeDegrees: (Math.atan(Math.tan(lat) / Math.cos(half)) * 180) / Math.PI,
    cityA: project(lat, -half),
    cityB: project(lat, half),
    parallelPoints,
    greatCirclePoints,
  }
}

// Gravity Probe B's second result, frame dragging, as Stanford's results page (4 May 2011) and Everitt and others (Physical Review Letters 106, 221101, 2011,
// arXiv:1105.3456) print it: measured -37.2 +/- 7.2 against -39.2 predicted, in milliarcseconds a year (the page's "statistical uncertainties"). The first result,
// the geodetic effect, is in gravityProbeBNumbers() above. The uncertainty as a share of the value is calculated here, not printed by the sources.
export interface FrameDraggingNumbers {
  measuredMasPerYear: number
  uncertaintyMasPerYear: number
  predictedMasPerYear: number
  uncertaintyPercent: number
}

export function gravityProbeBFrameDragging(): FrameDraggingNumbers {
  const measured = 37.2
  const uncertainty = 7.2
  return { measuredMasPerYear: measured, uncertaintyMasPerYear: uncertainty, predictedMasPerYear: 39.2, uncertaintyPercent: (uncertainty / measured) * 100 }
}

// Other facts the field guide quotes, as the pages print them (all read on 12 and 13 December 2026, then re-checked sentence by sentence).
export const KILOMETRES_PER_MILE = 1.609344
export const ASTRONOMICAL_UNIT_KM = 1.495978707e8
export const CURVED_SPACETIME_GUIDE_FACTS = {
  // NASA, "What is Microgravity?" (updated 25 July 2023)
  station: { milesPerHour: 17500, kilometresPerHourNasa: 28000, gravityAt250MilesPercent: 88.8 },
  // ESO, release eso2006 (16 April 2020): the star S2 around Sagittarius A*
  s2: { orbitYears: 16, closestApproachBelowKm: 20e9, closestApproachInEarthSunDistances: 120, speedPercentOfLightAlmost: 3, distanceLightYears: 26000 },
  // GRAVITY collaboration, arXiv:2004.07187 (15 April 2020): 12 arcminutes per orbit, f_SP = 1.10 +/- 0.19 (0 is Newton, 1 is general relativity)
  s2Precession2020: { arcminutesPerOrbit: 12, fSP: 1.1, fSPUncertainty: 0.19 },
  // GRAVITY collaboration, arXiv:2409.12261 (18 September 2024), A&A 692, A242: "approximately 10 sigma"
  s2Detection2024Sigma: 10,
  // USGS and NASA Goddard (archived eclipse page): a great circle's circumference is the equator's, 40,000 km
  greatCircleCircumferenceKm: 40000,
}

