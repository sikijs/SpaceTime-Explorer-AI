// Ordinary Newtonian gravity in two dimensions, numerically integrated (not a shortcut
// formula), so falling-in, escaping, and orbiting all fall out of the same single
// calculation, exactly as they do for a real body under real gravity. gravitationalParameter
// (GM) and distances are dimensionless, relative quantities, as in Experiment 5 — not real
// kilograms, meters, or seconds.
//
// The body starts at (initialDistance, 0) moving in the +y direction at initialSpeed, and its
// position and velocity are advanced with velocity Verlet (a symplectic integrator), which
// conserves orbital energy far better than plain Euler over many steps. Plain Euler would make
// a circular orbit visibly spiral due to integration error alone — not a real physical effect.
//
// The outcome is decided by the body's conserved specific orbital energy
// (E = 1/2 v^2 - GM/r), which is what actually determines a trajectory's fate in real
// two-body gravity, together with the collision radius: negative energy means a bound orbit
// (which still falls in if its path ever reaches the collision radius); non-negative energy
// once past periapsis (moving outward) means it never returns.
export interface OrbitPoint {
  t: number
  x: number
  y: number
}

export type OrbitOutcome = 'falls-in' | 'escapes' | 'orbits'

export interface OrbitExperimentResult {
  gravitationalParameter: number
  initialDistance: number
  initialSpeed: number
  circularSpeed: number
  escapeSpeed: number
  outcome: OrbitOutcome
  trajectory: OrbitPoint[]
}

export const COLLISION_RADIUS_FACTOR = 0.1
const MAX_ORBIT_PERIODS = 8
const TIME_STEP = 0.01
// Specific orbital energy above this (in units of GM / initialDistance) counts as "unbound",
// allowing for the integrator's small energy drift over many steps.
const ENERGY_TOLERANCE_FACTOR = 1e-6
// An unbound trajectory launched at periapsis has positive radial velocity from essentially
// the very next integration step onward (radial velocity is exactly zero only at that starting
// instant), so the energy/radial-velocity escape check alone can be satisfied after just one
// step, well before the object has traveled far enough to visibly show it flying away. Requiring
// it to also have reached this multiple of its starting distance keeps the escape classification
// (based on the same physical criterion) but gives the trajectory enough length to animate —
// chosen generously (not just past the minimum needed to confirm escape) so the display, which
// zooms out to fit the whole computed trajectory, shows a fuller sweep of the escape curve.
const ESCAPE_CONFIRMATION_DISTANCE_FACTOR = 8

function accelerationAt(
  x: number,
  y: number,
  gravitationalParameter: number
): { ax: number; ay: number } {
  const r = Math.hypot(x, y)
  const factor = -gravitationalParameter / (r * r * r)
  return { ax: factor * x, ay: factor * y }
}

function specificEnergy(
  x: number,
  y: number,
  vx: number,
  vy: number,
  gravitationalParameter: number
): number {
  const r = Math.hypot(x, y)
  return 0.5 * (vx * vx + vy * vy) - gravitationalParameter / r
}

export function runOrbitExperiment(
  gravitationalParameter: number,
  initialDistance: number,
  initialSpeed: number
): OrbitExperimentResult {
  if (!(gravitationalParameter > 0)) {
    throw new RangeError('Gravitational parameter must be greater than 0')
  }
  if (!(initialDistance > 0)) {
    throw new RangeError('Initial distance must be greater than 0')
  }
  if (!(initialSpeed >= 0)) {
    throw new RangeError('Initial speed must be greater than or equal to 0')
  }

  const circularSpeed = Math.sqrt(gravitationalParameter / initialDistance)
  const escapeSpeed = Math.sqrt((2 * gravitationalParameter) / initialDistance)
  const circularPeriod = (2 * Math.PI * initialDistance) / circularSpeed
  const maxTime = MAX_ORBIT_PERIODS * circularPeriod
  const collisionRadius = COLLISION_RADIUS_FACTOR * initialDistance
  const energyTolerance = (ENERGY_TOLERANCE_FACTOR * gravitationalParameter) / initialDistance

  let x = initialDistance
  let y = 0
  let vx = 0
  let vy = initialSpeed
  let t = 0

  const trajectory: OrbitPoint[] = [{ t, x, y }]
  let outcome: OrbitOutcome = 'orbits'

  while (t < maxTime) {
    const { ax, ay } = accelerationAt(x, y, gravitationalParameter)
    const vxHalf = vx + (ax * TIME_STEP) / 2
    const vyHalf = vy + (ay * TIME_STEP) / 2
    x += vxHalf * TIME_STEP
    y += vyHalf * TIME_STEP
    const { ax: ax2, ay: ay2 } = accelerationAt(x, y, gravitationalParameter)
    vx = vxHalf + (ax2 * TIME_STEP) / 2
    vy = vyHalf + (ay2 * TIME_STEP) / 2
    t += TIME_STEP
    trajectory.push({ t, x, y })

    const r = Math.hypot(x, y)
    if (r <= collisionRadius) {
      outcome = 'falls-in'
      break
    }

    const radialVelocity = (x * vx + y * vy) / r
    const energy = specificEnergy(x, y, vx, vy, gravitationalParameter)
    if (
      energy > energyTolerance &&
      radialVelocity > 0 &&
      r >= ESCAPE_CONFIRMATION_DISTANCE_FACTOR * initialDistance
    ) {
      outcome = 'escapes'
      break
    }
  }

  return {
    gravitationalParameter,
    initialDistance,
    initialSpeed,
    circularSpeed,
    escapeSpeed,
    outcome,
    trajectory,
  }
}

// ---------------------------------------------------------------------------------------------
// Audit update (Gravity 6): numbers for the outcome graph, its guess marks, the results and the
// tutor's marking. Everything here is the same model as runOrbitExperiment above (mass 1, start
// distance 1), never a second model; the closed forms are for comparison and for labelling.
// ---------------------------------------------------------------------------------------------

export const ORBIT_GRAVITATIONAL_PARAMETER = 1
export const ORBIT_INITIAL_DISTANCE = 1

// The three pushes of Part 1, as fractions of the circular-orbit speed.
export const PART_ONE_PUSHES = { weak: 0.2, strong: 2, inBetween: 1 } as const

export type YesNo = 'yes' | 'no'

export function circularSpeedFor(gravitationalParameter: number, distance: number): number {
  if (!(gravitationalParameter > 0)) {
    throw new RangeError('Gravitational parameter must be greater than 0')
  }
  if (!(distance > 0)) {
    throw new RangeError('Distance must be greater than 0')
  }
  return Math.sqrt(gravitationalParameter / distance)
}

function assertFraction(fraction: number): void {
  if (!(fraction >= 0) || !Number.isFinite(fraction)) {
    throw new RangeError('Push fraction must be a finite number greater than or equal to 0')
  }
}

// Outcome of one push (a fraction of the circular-orbit speed) at the page's fixed mass and
// start distance, from the same simulation the Run button uses.
export function outcomeForPush(fraction: number): OrbitOutcome {
  assertFraction(fraction)
  const circular = circularSpeedFor(ORBIT_GRAVITATIONAL_PARAMETER, ORBIT_INITIAL_DISTANCE)
  return runOrbitExperiment(
    ORBIT_GRAVITATIONAL_PARAMETER,
    ORBIT_INITIAL_DISTANCE,
    fraction * circular
  ).outcome
}

export interface PushOutcome {
  fraction: number
  outcome: OrbitOutcome
}

// Outcomes from 0 up to maxFraction in equal steps (inclusive), for the graph's step line.
export function outcomeSweep(step = 0.05, maxFraction = 2): PushOutcome[] {
  if (!(step > 0)) throw new RangeError('Step must be greater than 0')
  if (!(maxFraction >= 0)) throw new RangeError('Maximum fraction must be at least 0')
  const count = Math.round(maxFraction / step)
  const rows: PushOutcome[] = []
  for (let i = 0; i <= count; i++) {
    const fraction = Math.round(i * step * 1e9) / 1e9
    rows.push({ fraction, outcome: outcomeForPush(fraction) })
  }
  return rows
}

// Closest approach, as a fraction of the start distance, of an object launched at `fraction`
// times the circular speed straight across the line to the mass (point-mass gravity). Below
// the circular speed the start is the farthest point and the closest point is f^2 / (2 - f^2);
// at or above it the start is the closest point.
export function closestApproachFraction(fraction: number): number {
  assertFraction(fraction)
  if (fraction >= 1) return 1
  return (fraction * fraction) / (2 - fraction * fraction)
}

// Farthest point, as a fraction of the start distance: the start itself below the circular
// speed; f^2 / (2 - f^2) from the circular speed up to the escape speed; unbounded from the
// escape speed up.
export function farthestPointFraction(fraction: number): number {
  assertFraction(fraction)
  if (fraction <= 1) return 1
  if (fraction >= Math.SQRT2) return Infinity
  return (fraction * fraction) / (2 - fraction * fraction)
}

// The push strength below which closest approach is inside the collision size: the solution of
// f^2 / (2 - f^2) = collisionSizeFactor.
export function pushEdgeForCollisionSize(collisionSizeFactor: number): number {
  if (!(collisionSizeFactor > 0 && collisionSizeFactor < 1)) {
    throw new RangeError('Collision size factor must be between 0 and 1')
  }
  return Math.sqrt((2 * collisionSizeFactor) / (1 + collisionSizeFactor))
}

// The two edges between the three outcomes, from closed forms: below fallsInBelow the object
// falls in (for the page's collision size), at or above escapesFrom (the escape speed, sqrt 2
// times the circular speed) it flies away; in between it orbits.
export function pushEdges(): { fallsInBelow: number; escapesFrom: number } {
  return {
    fallsInBelow: pushEdgeForCollisionSize(COLLISION_RADIUS_FACTOR),
    escapesFrom: Math.SQRT2,
  }
}

export interface EdgeBracket {
  formula: number
  lastBefore: number
  firstAfter: number
  formulaInside: boolean
}

export interface EdgeCheck {
  fallsIn: EdgeBracket & { lastBeforeOutcome: OrbitOutcome; firstAfterOutcome: OrbitOutcome }
  escape: EdgeBracket & { lastBeforeOutcome: OrbitOutcome; firstAfterOutcome: OrbitOutcome }
  circle: { closest: number; farthest: number }
}

// Check-up for the Results: the closed-form edges next to the whole-number pushes either side
// of them found by running the simulation, and the distance range of a push of exactly 1.
export function edgeCheck(): EdgeCheck {
  const edges = pushEdges()
  const wholeNumber = (percent: number) => percent / 100
  const percentOf = (value: number) => Math.round(value * 100)

  const fallsInLast = percentOf(edges.fallsInBelow) // 0.4264 -> 43, so step back to find it
  let lastFall = fallsInLast
  while (outcomeForPush(wholeNumber(lastFall)) !== 'falls-in') lastFall -= 1
  while (outcomeForPush(wholeNumber(lastFall + 1)) === 'falls-in') lastFall += 1

  let lastOrbit = percentOf(edges.escapesFrom)
  while (outcomeForPush(wholeNumber(lastOrbit)) !== 'orbits') lastOrbit -= 1
  while (outcomeForPush(wholeNumber(lastOrbit + 1)) === 'orbits') lastOrbit += 1

  const circular = runOrbitExperiment(
    ORBIT_GRAVITATIONAL_PARAMETER,
    ORBIT_INITIAL_DISTANCE,
    circularSpeedFor(ORBIT_GRAVITATIONAL_PARAMETER, ORBIT_INITIAL_DISTANCE)
  )
  const distances = circular.trajectory.map((point) => Math.hypot(point.x, point.y))

  const fallsIn = {
    formula: edges.fallsInBelow,
    lastBefore: wholeNumber(lastFall),
    firstAfter: wholeNumber(lastFall + 1),
    lastBeforeOutcome: outcomeForPush(wholeNumber(lastFall)),
    firstAfterOutcome: outcomeForPush(wholeNumber(lastFall + 1)),
    formulaInside: false,
  }
  fallsIn.formulaInside = fallsIn.lastBefore <= fallsIn.formula && fallsIn.formula <= fallsIn.firstAfter
  const escape = {
    formula: edges.escapesFrom,
    lastBefore: wholeNumber(lastOrbit),
    firstAfter: wholeNumber(lastOrbit + 1),
    lastBeforeOutcome: outcomeForPush(wholeNumber(lastOrbit)),
    firstAfterOutcome: outcomeForPush(wholeNumber(lastOrbit + 1)),
    formulaInside: false,
  }
  escape.formulaInside = escape.lastBefore <= escape.formula && escape.formula <= escape.firstAfter

  return {
    fallsIn,
    escape,
    circle: { closest: Math.min(...distances), farthest: Math.max(...distances) },
  }
}

export interface PartOneOutcomes {
  weak: OrbitOutcome
  strong: OrbitOutcome
  inBetween: OrbitOutcome
  // Whether a push strength in between gives an outcome different from both the weakest and the
  // strongest push (the answer to the third question).
  somethingDifferentInBetween: boolean
}

export function partOneOutcomes(): PartOneOutcomes {
  const weak = outcomeForPush(PART_ONE_PUSHES.weak)
  const strong = outcomeForPush(PART_ONE_PUSHES.strong)
  const inBetween = outcomeForPush(PART_ONE_PUSHES.inBetween)
  return {
    weak,
    strong,
    inBetween,
    somethingDifferentInBetween: inBetween !== weak && inBetween !== strong,
  }
}

export interface GuessMarkers {
  weak: { pushFraction: number; row: OrbitOutcome }
  strong: { pushFraction: number; row: OrbitOutcome }
  // A yes or no has no size or position of its own: only a marker, placed at the middle push.
  inBetween: { pushFraction: number; choice: YesNo }
}

// Where each white guess mark sits on the outcome graph. Nothing here depends on the real
// results: a guess never changes the pictures.
export function guessMarkers(
  weakGuess: OrbitOutcome,
  strongGuess: OrbitOutcome,
  inBetweenGuess: YesNo
): GuessMarkers {
  return {
    weak: { pushFraction: PART_ONE_PUSHES.weak, row: weakGuess },
    strong: { pushFraction: PART_ONE_PUSHES.strong, row: strongGuess },
    inBetween: { pushFraction: PART_ONE_PUSHES.inBetween, choice: inBetweenGuess },
  }
}

export interface TutorMarking {
  weak: { guess: OrbitOutcome; actual: OrbitOutcome; matches: boolean }
  strong: { guess: OrbitOutcome; actual: OrbitOutcome; matches: boolean }
  inBetween: { guess: YesNo; actual: YesNo; matches: boolean }
}

// For the tutor only: each guess against the real result.
export function tutorMarking(
  weakGuess: OrbitOutcome,
  strongGuess: OrbitOutcome,
  inBetweenGuess: YesNo
): TutorMarking {
  const real = partOneOutcomes()
  const actualInBetween: YesNo = real.somethingDifferentInBetween ? 'yes' : 'no'
  return {
    weak: { guess: weakGuess, actual: real.weak, matches: weakGuess === real.weak },
    strong: { guess: strongGuess, actual: real.strong, matches: strongGuess === real.strong },
    inBetween: {
      guess: inBetweenGuess,
      actual: actualInBetween,
      matches: inBetweenGuess === actualInBetween,
    },
  }
}

export interface PushSummary {
  fraction: number
  outcome: OrbitOutcome
  closestApproach: number
  farthestPoint: number
}

// One push in a single record, for the results table and the captions.
export function pushSummary(fraction: number): PushSummary {
  return {
    fraction,
    outcome: outcomeForPush(fraction),
    closestApproach: closestApproachFraction(fraction),
    farthestPoint: farthestPointFraction(fraction),
  }
}

export interface RealOrbitNumbers {
  // The International Space Station (NASA "Station Facts"): five miles a second, an orbit about every 90 minutes, 16 orbits in 24 hours.
  stationNasaMilesPerSecond: number
  stationNasaKmPerSecond: number
  stationPeriodMinutes: number
  stationOrbitsPerDay: number
  minutesInTheOrbits: number
  // ESA "Types of orbits": about 7.8 km/s in low orbits (and the two other heights it gives), here also as km/h.
  lowOrbitKmPerSecond: number
  lowOrbitKmPerHour: number
  at800KmPerSecond: number
  geostationaryKmPerSecond: number
  geostationaryAltitudeKm: number
  // The page's own escape ratio (point 4: the square root of 2) applied to the low-orbit speed. Calculated here; no page states it.
  escapeRatio: number
  escapeKmPerSecond: number
  // NASA Science "ʻOumuamua": 87.3 km/s at its closest to the Sun (September 2017) and 38.3 km/s relative to the Sun on the way out.
  oumuamuaClosestKmPerSecond: number
  oumuamuaOutboundKmPerSecond: number
}

const KM_PER_MILE = 1.609344

// The real figures behind the tutor's point 8. Only the source figures are typed in; the conversions and the escape speed are calculated
// from them and from this page's own escape ratio (CLAUDE.md §9).
export function realOrbitNumbers(): RealOrbitNumbers {
  const nasaMilesPerSecond = 5
  const period = 90
  const orbits = 16
  const low = 7.8
  const ratio = pushEdges().escapesFrom
  return {
    stationNasaMilesPerSecond: nasaMilesPerSecond,
    stationNasaKmPerSecond: nasaMilesPerSecond * KM_PER_MILE,
    stationPeriodMinutes: period,
    stationOrbitsPerDay: orbits,
    minutesInTheOrbits: period * orbits,
    lowOrbitKmPerSecond: low,
    lowOrbitKmPerHour: low * 3600,
    at800KmPerSecond: 7.5,
    geostationaryKmPerSecond: 3,
    geostationaryAltitudeKm: 35786,
    escapeRatio: ratio,
    escapeKmPerSecond: low * ratio,
    oumuamuaClosestKmPerSecond: 87.3,
    oumuamuaOutboundKmPerSecond: 38.3,
  }
}

// Field guide (added 13 December 2026, Step 10; draft wording: docs/audit/gravity-and-curved-spacetime/06-fieldguide-draft-wording.md).
// Every source figure below is typed as the NASA page prints it (read, then re-checked against the live page, 13 December 2026); everything else is calculated.

// Kepler's third law in years and astronomical units (NASA, "Orbits and Kepler's Laws": the period squared goes with the semi-major axis cubed). For a body going
// round the Sun, period^2 = size^3 with the period in years and the size (half the long width of the oval) in AU.
export function keplerPeriodYears(semiMajorAxisAu: number): number {
  return semiMajorAxisAu ** 1.5
}

// Halley's comet, NASA Comet Fact Sheet (updated 4 January 2016): period 76.1 yrs, perihelion 0.587 AU, semi-major axis 17.94 AU, eccentricity 0.967,
// last perihelion 1986-02-09. The sheet prints no aphelion, so the far point is calculated here: the long width is 2a, the near point is q, so the far point is 2a - q.
export interface HalleyCheck {
  semiMajorAxisAu: number
  nasaPeriodYears: number
  periodFromRuleYears: number
  differencePercent: number
  nearPointAu: number
  farPointAu: number
  farOverNear: number
  neptuneAu: number
}

export function halleyCheck(): HalleyCheck {
  const a = 17.94
  const q = 0.587
  const nasaPeriodYears = 76.1
  const periodFromRuleYears = keplerPeriodYears(a)
  const far = 2 * a - q
  // NASA Planetary Fact Sheet (updated 13 November 2026): Neptune 4515.0 million km from the Sun; the Earth 149.6.
  const neptuneAu = 4515.0 / 149.6
  return {
    semiMajorAxisAu: a,
    nasaPeriodYears,
    periodFromRuleYears,
    differencePercent: ((periodFromRuleYears - nasaPeriodYears) / nasaPeriodYears) * 100,
    nearPointAu: q,
    farPointAu: far,
    farOverNear: far / q,
    neptuneAu,
  }
}

// The shape of an ellipse from its eccentricity e, in units of the semi-major axis a = 1: the Sun sits at a focus, a distance e from the centre; the near point is
// 1 - e and the far point 1 + e from the Sun; the half-width across is sqrt(1 - e^2). (Geometry; NASA, "Chapter 3: Gravity & Mechanics" defines eccentricity.)
export interface EllipseShape {
  eccentricity: number
  focusOffset: number
  nearPoint: number
  farPoint: number
  semiMinor: number
  farOverNear: number
}

export function ellipseShape(eccentricity: number): EllipseShape {
  return {
    eccentricity,
    focusOffset: eccentricity,
    nearPoint: 1 - eccentricity,
    farPoint: 1 + eccentricity,
    semiMinor: Math.sqrt(1 - eccentricity * eccentricity),
    farOverNear: (1 + eccentricity) / (1 - eccentricity),
  }
}

// The three ovals drawn in the guide: Mercury (NASA Planetary Fact Sheet: 0.206), an imagined middle case (0.5, not a real body) and Halley's comet (0.967).
export const DIAGRAM_ECCENTRICITIES = { mercury: 0.206, imagined: 0.5, halley: 0.967 } as const

// Kepler's second law checked on the Moon (NASA Moon Fact Sheet, updated 11 January 2024): perigee 0.3633 and apogee 0.4055 million km; maximum speed 1.082 and minimum
// 0.970 km/s. Equal areas in equal times means speed x distance is the same at the near and far points, so the speeds' ratio should equal the distances' ratio.
// NASA's maximum and minimum speeds were themselves calculated from the mean perigee and apogee (the sheet's footnote), so this shows the table is consistent.
export interface AreaRuleCheck {
  perigeeMillionKm: number
  apogeeMillionKm: number
  maxSpeedKmPerS: number
  minSpeedKmPerS: number
  distanceRatio: number
  speedRatio: number
  differencePercent: number
}

export function moonAreaRuleCheck(): AreaRuleCheck {
  const perigee = 0.3633
  const apogee = 0.4055
  const max = 1.082
  const min = 0.97
  const distanceRatio = apogee / perigee
  const speedRatio = max / min
  return {
    perigeeMillionKm: perigee,
    apogeeMillionKm: apogee,
    maxSpeedKmPerS: max,
    minSpeedKmPerS: min,
    distanceRatio,
    speedRatio,
    differencePercent: ((speedRatio - distanceRatio) / distanceRatio) * 100,
  }
}

// Earth's escape velocity (NASA Earth Fact Sheet, updated 15 November 2024: 11.186 km/s) beside the low-orbit speed ESA gives (about 7.8 km/s; see RealOrbitNumbers).
// The two are for slightly different heights, so their ratio need not equal this page's square root of 2 exactly.
export function earthEscapeCheck() {
  const escape = 11.186
  const lowOrbit = 7.8
  return { escapeKmPerS: escape, lowOrbitKmPerS: lowOrbit, ratio: escape / lowOrbit, pageRatio: Math.SQRT2 }
}

// The gravity-assist cartoon on NASA's "A Gravity Assist Primer": a ball thrown at 30 mph at a train moving 50 mph. In the train's frame the ball arrives at 50 + 30 = 80
// mph and rebounds at about the same 80; added to the train's 50 that is about 130 mph on the ground (the page: "approaches a total of 130 MPH").
export function gravityAssistCartoon() {
  const train = 50
  const ball = 30
  const closing = train + ball
  return { trainMph: train, ballMph: ball, closingMph: closing, reboundMph: closing + train }
}

// Other facts the field guide quotes, as the pages print them.
export const ORBIT_GUIDE_FACTS = {
  eccentricity: { earth: 0.0167, earthRounded: 0.017, mars: 0.094, moon: 0.0549, mercury: 0.206, halley: 0.967 },
  mercury: { perihelionMillionKm: 46.0, aphelionMillionKm: 69.8 },
  earthSpeedKmPerS: { max: 30.29, min: 29.29 },
  yearsInDays: { mercury: 88, earth: 365, saturn: 10759 },
  kepler: { born: 1571, firstTwoLaws: 1609, thirdLaw: 1619, died: 1630 },
  halley: { lastPerihelion: '9 February 1986' },
  voyager1: { launch: '5 September 1977', jupiterFlyby: '5 March 1979', saturnFlyby: '12 November 1980', heliosphereExit: '25 August 2012', speedKmPerS: 17.0, speedDate: '21 August 2024' },
  voyager2JupiterLimitAu: 5,
}
