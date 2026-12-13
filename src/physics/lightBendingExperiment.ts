// Light passing near a mass, but not aimed at it, still has its path bent by ordinary gravity —
// this experiment integrates that flyby with the same inverse-square law and fixed-step
// symplectic (velocity Verlet) integration as orbitExperiment.ts, starting far to one side and
// offset by aimDistance (the "impact parameter"), moving at exactly SPEED_OF_LIGHT. Unlike every
// other experiment in this chapter, it also states — by formula, not derivation — the real,
// general-relativistic deflection angle, which is exactly double the simulated one, because real
// gravity also curves space itself, an effect this ordinary-gravity engine does not model.
import { evaluateBlackHole, SPEED_OF_LIGHT } from './blackHoleExperiment'

export interface LightBendingPoint {
  t: number
  x: number
  y: number
}

export type LightBendingOutcome = 'deflects' | 'falls-in'

export interface LightBendingResult {
  gravitationalParameter: number
  aimDistance: number
  newtonianDeflectionAngle: number
  generalRelativisticDeflectionAngle: number
  outcome: LightBendingOutcome
  trajectory: LightBendingPoint[]
  simulatedDeflectionAngle: number | null
}

const START_X = -15
const FAR_FIELD_X = 15
const TIME_STEP = 0.01
// Safety margin over the straight-line light-crossing time, since a bent path is longer than a
// straight one.
const MAX_TIME_FACTOR = 3

function accelerationAt(
  x: number,
  y: number,
  gravitationalParameter: number
): { ax: number; ay: number } {
  const r = Math.hypot(x, y)
  const factor = -gravitationalParameter / (r * r * r)
  return { ax: factor * x, ay: factor * y }
}

// The standard weak-field (small-angle) deflection formula for a fast particle under ordinary
// gravity — a known, textbook result, not derived here. Valid when aimDistance is large compared
// to the event-horizon scale.
export function runLightBendingExperiment(
  gravitationalParameter: number,
  aimDistance: number
): LightBendingResult {
  if (!(gravitationalParameter > 0)) {
    throw new RangeError('Gravitational parameter must be greater than 0')
  }
  if (!(aimDistance > 0)) {
    throw new RangeError('Aim distance must be greater than 0')
  }

  const newtonianDeflectionAngle = (2 * gravitationalParameter) / (SPEED_OF_LIGHT ** 2 * aimDistance)
  const generalRelativisticDeflectionAngle = 2 * newtonianDeflectionAngle

  const collisionRadius = evaluateBlackHole(gravitationalParameter, aimDistance).eventHorizonRadius
  const maxTime = (MAX_TIME_FACTOR * (2 * Math.abs(START_X))) / SPEED_OF_LIGHT

  let x = START_X
  let y = aimDistance
  let vx = SPEED_OF_LIGHT
  let vy = 0
  let t = 0

  const trajectory: LightBendingPoint[] = [{ t, x, y }]
  let outcome: LightBendingOutcome = 'falls-in'
  let simulatedDeflectionAngle: number | null = null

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
      simulatedDeflectionAngle = null
      break
    }

    if (x >= FAR_FIELD_X && vx > 0) {
      outcome = 'deflects'
      simulatedDeflectionAngle = Math.abs(Math.atan2(vy, vx))
      break
    }
  }

  return {
    gravitationalParameter,
    aimDistance,
    newtonianDeflectionAngle,
    generalRelativisticDeflectionAngle,
    outcome,
    trajectory,
    simulatedDeflectionAngle,
  }
}

// ---------------------------------------------------------------------------------------------
// Audit update, 2026-11-13: what the page's pictures, tables and guess marks need. Nothing above
// this line changes; every number below comes from runLightBendingExperiment.
// ---------------------------------------------------------------------------------------------

export const LIGHT_MASS = 1
export const AIM_MIN = 0.3
export const AIM_MAX = 4
export const AIM_STEP = 0.1
// Part 1's three launches: a far pass, a close pass, and a slow sweep from far to close. The sweep
// stops at 0.8, the first aim on the slider that passes by rather than falling in.
export const PART_ONE_AIMS = { far: 3, close: 1, sweepStart: 4, sweepEnd: 0.8 } as const

export type BendChoice = 'yes' | 'no'
export type MoreLessSameChoice = 'more' | 'less' | 'same'

export function radiansToDegrees(radians: number): number {
  return (radians * 180) / Math.PI
}

// Aims are stepped in tenths, so round to one decimal to keep 0.8 from becoming 0.7999999.
function roundAim(aim: number): number {
  return Math.round(aim * 10) / 10
}

export interface FlybySummary {
  aim: number
  outcome: LightBendingOutcome
  // null when the light falls in: there is no far-field angle to measure.
  simulatedDegrees: number | null
  ordinaryFormulaRadians: number
  ordinaryFormulaDegrees: number
  realFormulaDegrees: number
}

export function flybySummary(aim: number, gravitationalParameter: number = LIGHT_MASS): FlybySummary {
  const r = runLightBendingExperiment(gravitationalParameter, aim)
  return {
    aim,
    outcome: r.outcome,
    simulatedDegrees: r.simulatedDeflectionAngle === null ? null : radiansToDegrees(r.simulatedDeflectionAngle),
    ordinaryFormulaRadians: r.newtonianDeflectionAngle,
    ordinaryFormulaDegrees: radiansToDegrees(r.newtonianDeflectionAngle),
    realFormulaDegrees: radiansToDegrees(r.generalRelativisticDeflectionAngle),
  }
}

// The angle for every aim from `from` down to `to` (far to close), one run per step.
export function aimSweep(
  from: number = PART_ONE_AIMS.sweepStart,
  to: number = PART_ONE_AIMS.sweepEnd,
  step: number = AIM_STEP
): FlybySummary[] {
  const out: FlybySummary[] = []
  const count = Math.round((from - to) / step)
  for (let i = 0; i <= count; i += 1) {
    out.push(flybySummary(roundAim(from - i * step)))
  }
  return out
}

// The edge between "falls in" and "passes by" on the slider's own steps.
export function fallsInEdge(): { lastFallsIn: number; firstPassesBy: number } {
  let lastFallsIn = AIM_MIN
  let firstPassesBy = AIM_MAX
  for (let a = AIM_MIN; a <= AIM_MAX + 1e-9; a = roundAim(a + AIM_STEP)) {
    if (runLightBendingExperiment(LIGHT_MASS, a).outcome === 'falls-in') lastFallsIn = a
    else {
      firstPassesBy = a
      break
    }
  }
  return { lastFallsIn, firstPassesBy }
}

// Real formula divided by the ordinary one: exactly 2 at every aim (the page's own statement).
export function realToOrdinaryRatio(aim: number): number {
  const r = runLightBendingExperiment(LIGHT_MASS, aim)
  return r.generalRelativisticDeflectionAngle / r.newtonianDeflectionAngle
}

// ---- the three white guess marks ------------------------------------------------------------
// None of these follows a real value. A "yes" or "no", or a direction, has no size of its own, so
// the mark's size is fixed and means nothing; the caption says so. The anchors sit on the real
// picture so the marks land where the answers live.
export const GUESS_LINE_AIMS = { from: 3, to: 1 } as const
export const GUESS_LINE_RISE_DEGREES = 10
export const GUESS_RING_AIM = 2
export const GUESS_RING_OFFSET_DEGREES = 6

export interface GuessMarkers {
  // Guess 1: a ring at the bend of the far pass.
  bends: { choice: BendChoice; aim: number; degrees: number }
  // Guess 2: a straight line whose direction (not its size) follows the guess. Aim goes from
  // `from` (far) to `to` (close); `degreesFrom` and `degreesTo` are fixed heights on the graph.
  closer: {
    choice: MoreLessSameChoice
    aimFrom: number
    aimTo: number
    degreesFrom: number
    degreesTo: number
  }
  // Guess 3: a ring above, on or below the amber curve at one aim; its height means nothing.
  realVsOrdinary: { choice: MoreLessSameChoice; aim: number; degrees: number }
}

export function guessMarkers(
  bentGuess: BendChoice,
  closerGuess: MoreLessSameChoice,
  realGuess: MoreLessSameChoice
): GuessMarkers {
  const far = flybySummary(PART_ONE_AIMS.far)
  const ringBase = flybySummary(GUESS_RING_AIM).simulatedDegrees!
  const mid = ringBase
  const rise = closerGuess === 'more' ? GUESS_LINE_RISE_DEGREES : closerGuess === 'less' ? -GUESS_LINE_RISE_DEGREES : 0
  const ringOffset =
    realGuess === 'more' ? GUESS_RING_OFFSET_DEGREES : realGuess === 'less' ? -GUESS_RING_OFFSET_DEGREES : 0
  return {
    bends: { choice: bentGuess, aim: PART_ONE_AIMS.far, degrees: far.simulatedDegrees! },
    closer: {
      choice: closerGuess,
      aimFrom: GUESS_LINE_AIMS.from,
      aimTo: GUESS_LINE_AIMS.to,
      degreesFrom: mid - rise / 2,
      degreesTo: mid + rise / 2,
    },
    realVsOrdinary: { choice: realGuess, aim: GUESS_RING_AIM, degrees: ringBase + ringOffset },
  }
}

// ---- the tutor's marking (for the tutor only, after the learner has reasoned) ---------------
export interface TutorMarking {
  bends: { guess: BendChoice; actual: BendChoice; matches: boolean; degreesAtFarPass: number }
  closer: {
    guess: MoreLessSameChoice
    actual: MoreLessSameChoice
    matches: boolean
    farDegrees: number
    closeDegrees: number
  }
  realVsOrdinary: {
    guess: MoreLessSameChoice
    actual: MoreLessSameChoice
    matches: boolean
    ratio: number
    ordinaryDegreesAtAim2: number
    realDegreesAtAim2: number
  }
}

function compare(a: number, b: number): MoreLessSameChoice {
  if (Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(a), Math.abs(b))) return 'same'
  return a > b ? 'more' : 'less'
}

export function tutorMarking(
  bentGuess: BendChoice,
  closerGuess: MoreLessSameChoice,
  realGuess: MoreLessSameChoice
): TutorMarking {
  const far = flybySummary(PART_ONE_AIMS.far)
  const close = flybySummary(PART_ONE_AIMS.close)
  const two = flybySummary(GUESS_RING_AIM)
  const bendsActual: BendChoice = (far.simulatedDegrees ?? 0) > 0 ? 'yes' : 'no'
  const closerActual = compare(close.simulatedDegrees!, far.simulatedDegrees!)
  const realActual = compare(two.realFormulaDegrees, two.ordinaryFormulaDegrees)
  return {
    bends: { guess: bentGuess, actual: bendsActual, matches: bentGuess === bendsActual, degreesAtFarPass: far.simulatedDegrees! },
    closer: {
      guess: closerGuess,
      actual: closerActual,
      matches: closerGuess === closerActual,
      farDegrees: far.simulatedDegrees!,
      closeDegrees: close.simulatedDegrees!,
    },
    realVsOrdinary: {
      guess: realGuess,
      actual: realActual,
      matches: realGuess === realActual,
      ratio: realToOrdinaryRatio(GUESS_RING_AIM),
      ordinaryDegreesAtAim2: two.ordinaryFormulaDegrees,
      realDegreesAtAim2: two.realFormulaDegrees,
    },
  }
}

// ---- the check-up table (Part 3, Table 2) ---------------------------------------------------
// Published for light grazing the Sun's edge: about 0.87 arcseconds under ordinary gravity and
// about 1.75 under general relativity, "twice as great" (Kennefick, Physics Today, 1 March 2009,
// read 2026-11-13 through a helper's summary; to be re-checked against the live page). The ratio
// is the only part of this that is compared: the page's units are made up, so its angles are not
// arcseconds.
export const SUN_PUBLISHED = { ordinaryArcseconds: 0.87, realArcseconds: 1.75 } as const

export function publishedSunRatio(): number {
  return SUN_PUBLISHED.realArcseconds / SUN_PUBLISHED.ordinaryArcseconds
}

export interface StepCheckRow {
  aim: number
  expectedDegrees: number // the textbook formula
  foundDegrees: number // the stepped path
  percentUnder: number // how far the stepped path is below the formula, in percent
}

export const CHECK_UP_AIMS = [3, 1, 4] as const

export function stepCheckRows(): StepCheckRow[] {
  return CHECK_UP_AIMS.map((aim) => {
    const s = flybySummary(aim)
    const found = s.simulatedDegrees!
    return {
      aim,
      expectedDegrees: s.ordinaryFormulaDegrees,
      foundDegrees: found,
      percentUnder: ((s.ordinaryFormulaDegrees - found) / s.ordinaryFormulaDegrees) * 100,
    }
  })
}

export interface RatioCheckRow {
  expected: number
  found: number
  percentDifference: number
}

// Row 4: the page's two formulas against each other (a check on the page itself, not a reference).
export function pageRatioCheck(): RatioCheckRow {
  const found = realToOrdinaryRatio(GUESS_RING_AIM)
  return { expected: 2, found, percentDifference: (Math.abs(found - 2) / 2) * 100 }
}

// Row 5: the page's ratio against the published ratio for the Sun.
export function sunRatioCheck(): RatioCheckRow {
  const expected = publishedSunRatio()
  const found = realToOrdinaryRatio(GUESS_RING_AIM)
  return { expected, found, percentDifference: (Math.abs(found - expected) / expected) * 100 }
}

// ---- worked numbers for the captions and the tutor ------------------------------------------
export interface WorkedNumbers {
  aim: number
  ordinaryFormulaRadians: number
  ordinaryFormulaDegrees: number
  simulatedDegrees: number | null
  realFormulaDegrees: number
}

export function workedNumbers(aim: number): WorkedNumbers {
  const s = flybySummary(aim)
  return {
    aim,
    ordinaryFormulaRadians: s.ordinaryFormulaRadians,
    ordinaryFormulaDegrees: s.ordinaryFormulaDegrees,
    simulatedDegrees: s.simulatedDegrees,
    realFormulaDegrees: s.realFormulaDegrees,
  }
}

export interface LightBendingTestNumbers {
  // On the scale the tutor uses: 1 means exactly twice the ordinary-gravity bend, 0.5 means only the ordinary bend. (Will's factor is
  // (1 + gamma) ÷ 2: 1 in general relativity; the ordinary part is the "1/2" half of it.)
  exactlyTwiceMark: number
  ordinaryOnlyMark: number
  // Radio telescopes, a 2004 analysis: 0.99992 ± 0.00023, from almost 2 million observations of 541 radio sources (Will, Living Reviews in
  // Relativity 17, 2014, Section 4.1.1).
  radioFactor: number
  radioGiveOrTake: number
  radioSources: number
  // The give-or-take as a percent of the factor. Calculated here.
  radioPercent: number
  // Cassini radio tracking, 2003: the factor is "within at most 0.0012 percent of unity" (Section 4.1.2; a time-delay test of the same factor).
  cassiniPercent: number
  // Will's Eq. (60): a ray grazing the Sun is bent by (1 + gamma) ÷ 2 × 1.7505 arcseconds. The ordinary value is half of it. Calculated here.
  grazingRealArcseconds: number
  grazingOrdinaryArcseconds: number
}

// The numbers behind the tutor's "How well has the factor of two been tested?". Only the sources' figures are typed in; the percent and the
// ordinary value are calculated here from them (CLAUDE.md §9).
export function lightBendingTestNumbers(): LightBendingTestNumbers {
  const radioFactor = 0.99992
  const radioGiveOrTake = 0.00023
  const grazing = 1.7505
  return {
    exactlyTwiceMark: 1,
    ordinaryOnlyMark: 0.5,
    radioFactor,
    radioGiveOrTake,
    radioSources: 541,
    radioPercent: (radioGiveOrTake / radioFactor) * 100,
    cassiniPercent: 0.0012,
    grazingRealArcseconds: grazing,
    grazingOrdinaryArcseconds: grazing / 2,
  }
}

export interface LightSpeedFacts {
  speedKmPerSecond: number
  earthCircumferenceKm: number
  // How many times light could go round the Earth in one second. Calculated here.
  lapsPerSecond: number
}

// Standard figures for the introduction's "How fast, for scale" (no source read): light goes about 300,000 km every second and the Earth is
// about 40,075 km round.
export function lightSpeedFacts(): LightSpeedFacts {
  const speedKmPerSecond = 300_000
  const earthCircumferenceKm = 40_075
  return { speedKmPerSecond, earthCircumferenceKm, lapsPerSecond: speedKmPerSecond / earthCircumferenceKm }
}

export interface SetupDrawingNumbers {
  // The page's own mass and the two example aims of the introduction's set-up drawing (the Part 1 far and close passes).
  farAim: number
  closeAim: number
  // Event-horizon radius of the page's mass: 2 × mass ÷ (speed of light squared). Experiment 7's formula.
  eventHorizonRadius: number
}

export function setupDrawingNumbers(): SetupDrawingNumbers {
  return {
    farAim: PART_ONE_AIMS.far,
    closeAim: PART_ONE_AIMS.close,
    eventHorizonRadius: evaluateBlackHole(LIGHT_MASS, 1).eventHorizonRadius,
  }
}

// Field guide (added 13 December 2026, Step 10; draft wording: docs/audit/gravity-and-curved-spacetime/08-fieldguide-draft-wording.md).
// The bend of a light ray passing a body of gravitational parameter GM at a distance b from its centre, in the exact theory of general relativity, is 4 GM / (c^2 b) radians.
// This is the standard result of the theory; no plain official page states it, so the guide calls it a calculation made here and checks it against two published Sun values
// (Kennefick, Physics Today, 2009: 1.75 arcseconds; Will, Living Reviews in Relativity 17, 2014: 1.7505). Constants as NASA's fact sheets print them (read and re-checked on
// 13 December 2026): Sun GM 132,712 x 10^6 km^3/s^2 and volumetric mean radius 695,700 km (Sun Fact Sheet, updated 9 May 2024); Earth GM 0.39860 x 10^6 km^3/s^2 and
// volumetric mean radius 6371.000 km (Earth Fact Sheet, updated 15 November 2024). The speed of light is exact.
export const LIGHT_SPEED_KM_PER_S = 299792.458
export const SUN_GM_KM3_PER_S2 = 132712e6
export const SUN_RADIUS_KM = 695700
export const EARTH_GM_KM3_PER_S2 = 0.3986e6
export const EARTH_RADIUS_KM = 6371
const ARCSECONDS_PER_RADIAN = (180 / Math.PI) * 3600

export function lightBendArcseconds(gmKm3PerS2: number, distanceKm: number): number {
  return ((4 * gmKm3PerS2) / (LIGHT_SPEED_KM_PER_S ** 2 * distanceKm)) * ARCSECONDS_PER_RADIAN
}

export const PUBLISHED_SUN_BEND = { kennefickArcseconds: 1.75, willArcseconds: 1.7505 } as const

export interface SunBendCheck {
  edgeArcseconds: number
  atTwoRadiiArcseconds: number
  atTenRadiiArcseconds: number
  kennefickDifferencePercent: number
  willDifferencePercent: number
}

export function sunBendCheck(): SunBendCheck {
  const edge = lightBendArcseconds(SUN_GM_KM3_PER_S2, SUN_RADIUS_KM)
  return {
    edgeArcseconds: edge,
    atTwoRadiiArcseconds: lightBendArcseconds(SUN_GM_KM3_PER_S2, 2 * SUN_RADIUS_KM),
    atTenRadiiArcseconds: lightBendArcseconds(SUN_GM_KM3_PER_S2, 10 * SUN_RADIUS_KM),
    kennefickDifferencePercent: ((edge - PUBLISHED_SUN_BEND.kennefickArcseconds) / PUBLISHED_SUN_BEND.kennefickArcseconds) * 100,
    willDifferencePercent: ((edge - PUBLISHED_SUN_BEND.willArcseconds) / PUBLISHED_SUN_BEND.willArcseconds) * 100,
  }
}

export interface EarthBendCheck {
  surfaceArcseconds: number
  sunEdgeOverEarthSurface: number
  gmRatio: number
  radiusRatio: number
}

export function earthBendCheck(): EarthBendCheck {
  const earth = lightBendArcseconds(EARTH_GM_KM3_PER_S2, EARTH_RADIUS_KM)
  const sun = lightBendArcseconds(SUN_GM_KM3_PER_S2, SUN_RADIUS_KM)
  return {
    surfaceArcseconds: earth,
    sunEdgeOverEarthSurface: sun / earth,
    gmRatio: SUN_GM_KM3_PER_S2 / EARTH_GM_KM3_PER_S2,
    radiusRatio: SUN_RADIUS_KM / EARTH_RADIUS_KM,
  }
}

// How far away a coin of a given width must be to look as wide as an angle: width / distance = angle in radians. Calculated here, to give the Sun's bend a size.
export function coinDistanceMetres(arcseconds: number, coinWidthMetres = 0.01): number {
  return coinWidthMetres / (arcseconds / ARCSECONDS_PER_RADIAN)
}

// The guide's bar diagram uses a logarithmic axis: each step of one decade (a factor of ten) is the same length. Returns where a value falls from 0 (axisMin) to 1 (axisMax).
export function logAxisFraction(value: number, axisMin: number, axisMax: number): number {
  return (Math.log10(value) - Math.log10(axisMin)) / (Math.log10(axisMax) - Math.log10(axisMin))
}

export function bendDiagramBars() {
  const sun = sunBendCheck()
  return [
    { key: 'earth', arcseconds: earthBendCheck().surfaceArcseconds },
    { key: 'sunTen', arcseconds: sun.atTenRadiiArcseconds },
    { key: 'sunTwo', arcseconds: sun.atTwoRadiiArcseconds },
    { key: 'sunEdge', arcseconds: sun.edgeArcseconds },
  ] as const
}

export const BEND_AXIS = { min: 1e-4, max: 10 } as const

// Other facts the field guide quotes, as the pages print them (read, then re-checked against the live pages, 13 December 2026).
export const LIGHT_GUIDE_FACTS = {
  sunMassInEarths: 332900,
  sunRadiusInEarthRadii: 109.2,
  einstein: { generalRelativity: 1915 },
  dyson: 1917,
  refsdal: { proposedYear: 1964, foundMonth: 'November 2014', images: 4, reappeared: '11 December 2015', clusterModels: 7 },
  webbDeepField: { released: '12 July 2022', cluster: 'SMACS 0723', clusterLightYearsAgoBillions: 4.6, galaxyLightYearsBillions: 13.1, exposureHours: 12.5 },
  microlensing: { signalLasts: 'between a few hours and a couple of days', shareOfKnownExoplanetsPercent: 2, starsRomanWillMonitorMillions: 200 },
}
