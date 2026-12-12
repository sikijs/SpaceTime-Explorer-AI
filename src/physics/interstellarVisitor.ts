// Cosmic Horizons Experiment 24: A visitor from another star (3I/ATLAS). The Sun's pull alone, on a body that comes from far away: its speed at any distance, the escape speed, the
// eccentricity of its path and the total bend. Physics only: no React or browser code (CLAUDE.md §9). The model is the two-body problem (a point body in the Sun's gravity); it leaves out
// the planets, the comet's own gas and relativity. Every formula is a standard two-body result, worked by hand and by a separate script on 2026-10-28 (to be checked at a source).
import { ASTRONOMICAL_UNIT, SUN } from './fastestSpacecraft'

export const GM_SUN = SUN.gm // m^3/s^2
export const AU = ASTRONOMICAL_UNIT // m
const RAD_TO_DEG = 180 / Math.PI

function checkPositive(x: number, what: string): void {
  if (!Number.isFinite(x) || x <= 0) throw new RangeError(`${what} must be above zero.`)
}

// ---- The real object and its comparison objects ----

// 3I/ATLAS: the orbit fitted by Spada, Krolikowska and Dones (arXiv:2603.00782, Astronomy & Astrophysics 2026, read as full text 2026-12-12), their fit "ng1" with the push of the
// comet's own gas: e = 6.141359 +/- 0.000011 and q = 1.3564917 +/- 0.0000015 AU, from observations up to 2026 Feb 19, before the passage near Jupiter on 2026 Mar 16. The discovery paper
// (Seligman and others, arXiv:2507.02757, read 2026-12-12) gives e ~ 6.1, q ~ 1.36 AU, V-infinity ~ 58 km/s, inclination ~ 175 degrees (an early fit: 6.13 +/- 0.02, 1.356 +/- 0.002 AU).
// NASA JPL's later fit (soln of 2026-10-21, after the Jupiter passage) is e = 6.1235, q = 1.3520 AU. The speed far away is derived from the held values (below), not held.
export const ATLAS_3I = {
  name: '3I/ATLAS',
  eccentricity: 6.14136,
  closestApproachAu: 1.35649,
  inclinationDegrees: 175.12,
  publishedSpeedFarAwayKmS: 58,
  discoveryDate: '2025-07-01',
  closestApproachDate: '2025-10-29',
} as const

// The two earlier interstellar objects: eccentricity from NASA JPL's Small-Body Database (read 2026-12-12: 1I e = 1.2011, 2I e = 3.3565) and speed far away from the discovery paper of 3I/ATLAS
// ("V-infinity ~ 26 km/s" and "~ 32 km/s"; JPL's orbits give 26.4 and 32.3).
export const OUMUAMUA_1I = { name: '1I/ʻOumuamua', eccentricity: 1.2011, publishedSpeedFarAwayKmS: 26 } as const
export const BORISOV_2I = { name: '2I/Borisov', eccentricity: 3.3565, publishedSpeedFarAwayKmS: 32 } as const

// ---- The two-body formulas (SI units; speeds in m/s, distances in m) ----

// Speed far from the Sun, from the eccentricity and the closest approach: v_inf = sqrt((e - 1) GM / q).
export function speedFarAway(eccentricity: number, closestApproachM: number): number {
  if (!Number.isFinite(eccentricity) || eccentricity <= 1) throw new RangeError('An open path needs an eccentricity above 1.')
  checkPositive(closestApproachM, 'The closest approach')
  return Math.sqrt(((eccentricity - 1) * GM_SUN) / closestApproachM)
}

// Eccentricity from the speed far away and the closest approach: e = 1 + q v_inf^2 / GM.
export function eccentricityFrom(speedFarAwayMs: number, closestApproachM: number): number {
  checkPositive(speedFarAwayMs, 'The speed far away')
  checkPositive(closestApproachM, 'The closest approach')
  return 1 + (closestApproachM * speedFarAwayMs ** 2) / GM_SUN
}

// Speed at distance r (energy conservation): v = sqrt(v_inf^2 + 2 GM / r).
export function speedAt(speedFarAwayMs: number, distanceM: number): number {
  if (!Number.isFinite(speedFarAwayMs) || speedFarAwayMs < 0) throw new RangeError('The speed far away must be zero or more.')
  checkPositive(distanceM, 'The distance')
  return Math.sqrt(speedFarAwayMs ** 2 + (2 * GM_SUN) / distanceM)
}

// Escape speed at distance r: sqrt(2 GM / r).
export function escapeSpeed(distanceM: number): number {
  checkPositive(distanceM, 'The distance')
  return Math.sqrt((2 * GM_SUN) / distanceM)
}

// Total bend of the path, in degrees, from the direction it comes in from to the direction it leaves in: 2 arcsin(1 / e).
export function bendDegrees(eccentricity: number): number {
  if (!Number.isFinite(eccentricity) || eccentricity <= 1) throw new RangeError('An open path needs an eccentricity above 1.')
  return 2 * Math.asin(1 / eccentricity) * RAD_TO_DEG
}

// The hyperbola, from the Sun at one focus: r(theta) = q (1 + e) / (1 + e cos theta), theta measured from the closest approach.
export function pathDistance(eccentricity: number, closestApproachM: number, thetaRadians: number): number {
  if (!Number.isFinite(eccentricity) || eccentricity <= 1) throw new RangeError('An open path needs an eccentricity above 1.')
  checkPositive(closestApproachM, 'The closest approach')
  return (closestApproachM * (1 + eccentricity)) / (1 + eccentricity * Math.cos(thetaRadians))
}

// The angle (degrees, either side of the closest approach) at which the path goes to infinity: arccos(-1 / e). The path sweeps twice this, 180 degrees plus the bend.
export function asymptoteAngleDegrees(eccentricity: number): number {
  if (!Number.isFinite(eccentricity) || eccentricity <= 1) throw new RangeError('An open path needs an eccentricity above 1.')
  return Math.acos(-1 / eccentricity) * RAD_TO_DEG
}

// ---- 3I/ATLAS, in SI units ----

export function atlasClosestApproachM(): number {
  return ATLAS_3I.closestApproachAu * AU
}
export function atlasSpeedFarAway(): number {
  return speedFarAway(ATLAS_3I.eccentricity, atlasClosestApproachM())
}
export function atlasSpeedAtClosestApproach(): number {
  return speedAt(atlasSpeedFarAway(), atlasClosestApproachM())
}
export function atlasEscapeSpeedAtClosestApproach(): number {
  return escapeSpeed(atlasClosestApproachM())
}
// How many times the escape speed the object is going at its closest approach.
export function atlasSpeedOverEscape(): number {
  return atlasSpeedAtClosestApproach() / atlasEscapeSpeedAtClosestApproach()
}
export function atlasBendDegrees(): number {
  return bendDegrees(ATLAS_3I.eccentricity)
}

// ---- Trial values (the controls, Step 5): a speed far away and a closest approach chosen by the learner ----

export const TRIAL_SPEEDS_KM_S = [5, 26, 58, 100] as const
export const TRIAL_CLOSEST_AU = [0.3, 1.356, 3] as const

export interface TrialOrbit {
  speedFarAwayKmS: number
  closestApproachAu: number
  eccentricity: number
  bendDegrees: number
  speedAtClosestKmS: number
  escapeSpeedAtClosestKmS: number
  speedOverEscape: number
}

export function trialOrbit(speedFarAwayKmS: number, closestApproachAu: number): TrialOrbit {
  const v = speedFarAwayKmS * 1e3
  const q = closestApproachAu * AU
  const e = eccentricityFrom(v, q)
  return {
    speedFarAwayKmS,
    closestApproachAu,
    eccentricity: e,
    bendDegrees: bendDegrees(e),
    speedAtClosestKmS: speedAt(v, q) / 1e3,
    escapeSpeedAtClosestKmS: escapeSpeed(q) / 1e3,
    speedOverEscape: speedAt(v, q) / escapeSpeed(q),
  }
}

// ---- The predictions ----

export function nearestOnLogScale<T>(choices: readonly T[], value: number, valueOf: (c: T) => number): T {
  let best = choices[0]
  for (const c of choices) {
    if (Math.abs(Math.log(valueOf(c)) - Math.log(value)) < Math.abs(Math.log(valueOf(best)) - Math.log(value))) best = c
  }
  return best
}

// Prediction 1: the total bend of 3I/ATLAS's path. Buttons on a log scale, in degrees.
export const BEND_CHOICES = [
  { id: 'b2', label: 'about 2 degrees', degrees: 2 },
  { id: 'b6', label: 'about 6 degrees', degrees: 6 },
  { id: 'b20', label: 'about 20 degrees', degrees: 20 },
  { id: 'b60', label: 'about 60 degrees', degrees: 60 },
  { id: 'b150', label: 'about 150 degrees', degrees: 150 },
] as const
export type BendChoiceId = (typeof BEND_CHOICES)[number]['id']

export function bendAnswer(): BendChoiceId {
  return nearestOnLogScale(BEND_CHOICES, atlasBendDegrees(), (c) => c.degrees).id
}
export function bendChoiceDegrees(id: BendChoiceId): number {
  return BEND_CHOICES.find((c) => c.id === id)!.degrees
}
// The tutor's mark (§12, §13): used in the explanation only.
export function bendGuessResult(id: BendChoiceId): 'matched' | 'not matched' {
  return id === bendAnswer() ? 'matched' : 'not matched'
}
// The marker for Picture 1: the guessed bend, in degrees (the white line leaves at this angle from the straight-on direction).
export function bendGuessMarker(id: BendChoiceId): { degrees: number } {
  return { degrees: bendChoiceDegrees(id) }
}

// Prediction 2: the speed at closest approach. Buttons in km/s: slower, the same as far away, a little faster, about twice and about four times as fast.
export const SPEED_CHOICES = [
  { id: 'v40', label: 'slower, about 40 km/s', kmS: 40 },
  { id: 'v58', label: 'the same, about 58 km/s', kmS: 58 },
  { id: 'v70', label: 'a little faster, about 70 km/s', kmS: 70 },
  { id: 'v115', label: 'about twice as fast, about 115 km/s', kmS: 115 },
  { id: 'v230', label: 'about four times as fast, about 230 km/s', kmS: 230 },
] as const
export type SpeedChoiceId = (typeof SPEED_CHOICES)[number]['id']

export function speedAnswer(): SpeedChoiceId {
  return nearestOnLogScale(SPEED_CHOICES, atlasSpeedAtClosestApproach() / 1e3, (c) => c.kmS).id
}
export function speedChoiceKmS(id: SpeedChoiceId): number {
  return SPEED_CHOICES.find((c) => c.id === id)!.kmS
}
export function speedGuessResult(id: SpeedChoiceId): 'matched' | 'not matched' {
  return id === speedAnswer() ? 'matched' : 'not matched'
}
export function speedGuessMarker(id: SpeedChoiceId): { kmS: number } {
  return { kmS: speedChoiceKmS(id) }
}

// ---- Pictures (Step 4): everything drawn is computed here, and the interface only draws it (CLAUDE.md §9) ----

// The mean distances of the planets drawn for scale in Picture 1, in AU (standard values; no source was read for the page).
export const PLANET_ORBITS_AU = [
  { name: 'Earth', au: 1 },
  { name: 'Mars', au: 1.524 },
  { name: 'Jupiter', au: 5.203 },
] as const

// Picture 1 shows the path out to this distance from the Sun, in AU.
export const PICTURE_VIEW_RADIUS_AU = 5.5

export interface PictureOne {
  eccentricity: number
  closestApproachAu: number
  bendDegrees: number
  asymptoteAngleDegrees: number
  viewRadiusAu: number
  // The path, in AU, with the Sun at the origin and the closest approach on the +x axis; it runs from the incoming end to the outgoing end, through the closest approach.
  path: { x: number; y: number }[]
  closestIndex: number
  // The direction of travel far away on the way in and on the way out, in degrees from the +x axis (anticlockwise). The bend is the angle from the first to the second.
  headingInDegrees: number
  headingOutDegrees: number
  planets: { name: string; au: number }[]
}

const PATH_SAMPLES_EACH_SIDE = 60

export function pictureOne(): PictureOne {
  const e = ATLAS_3I.eccentricity
  const q = ATLAS_3I.closestApproachAu
  const R = PICTURE_VIEW_RADIUS_AU
  // The angle at which the path reaches the view radius: q (1 + e) / (1 + e cos t) = R.
  const tView = Math.acos((q * (1 + e) / R - 1) / e)
  const path: { x: number; y: number }[] = []
  for (let i = -PATH_SAMPLES_EACH_SIDE; i <= PATH_SAMPLES_EACH_SIDE; i++) {
    const t = (i / PATH_SAMPLES_EACH_SIDE) * tView
    const r = (q * (1 + e)) / (1 + e * Math.cos(t))
    path.push({ x: r * Math.cos(t), y: r * Math.sin(t) })
  }
  const a = asymptoteAngleDegrees(e)
  return {
    eccentricity: e,
    closestApproachAu: q,
    bendDegrees: bendDegrees(e),
    asymptoteAngleDegrees: a,
    viewRadiusAu: R,
    path,
    closestIndex: PATH_SAMPLES_EACH_SIDE,
    headingInDegrees: 180 - a,
    headingOutDegrees: a,
    planets: PLANET_ORBITS_AU.map((p) => ({ name: p.name, au: p.au })),
  }
}

// Prediction 1's white line: it leaves the same point as the real path, turned from the way the object was heading by the guessed bend (anticlockwise, the same way as the real bend).
export function bendGuessHeadingDegrees(id: BendChoiceId): number {
  return pictureOne().headingInDegrees + bendChoiceDegrees(id)
}

// Picture 2: speed against distance from the Sun. Distances on a log ruler, speeds on a straight ruler.
export const DISTANCE_RULER_MIN_AU = 0.3
export const DISTANCE_RULER_MAX_AU = 100
export const DISTANCE_TICKS_AU = [0.3, 1, 3, 10, 30, 100] as const
export const SPEED_RULER_MAX_KM_S = 250
export const SPEED_TICKS_KM_S = [0, 50, 100, 150, 200, 250] as const

export function distanceRulerPosition(au: number): number {
  checkPositive(au, 'The distance')
  const pos = (Math.log10(au) - Math.log10(DISTANCE_RULER_MIN_AU)) / (Math.log10(DISTANCE_RULER_MAX_AU) - Math.log10(DISTANCE_RULER_MIN_AU))
  return Math.min(1, Math.max(0, pos))
}
export function speedRulerPosition(kmS: number): number {
  if (!Number.isFinite(kmS) || kmS < 0) throw new RangeError('The speed must be zero or more.')
  return Math.min(1, kmS / SPEED_RULER_MAX_KM_S)
}

export interface PictureTwo {
  speedFarAwayKmS: number
  closestApproachAu: number
  speedAtClosestKmS: number
  escapeSpeedAtClosestKmS: number
  speedOverEscape: number
  // The speed of 3I/ATLAS and the escape speed at distances from the ruler's two ends, in km/s.
  curve: { au: number; position: number; speedKmS: number; speedPosition: number; escapeKmS: number; escapePosition: number }[]
  closestPosition: number
  speedAtClosestPosition: number
  escapeAtClosestPosition: number
  speedFarAwayPosition: number
  // How much faster than its speed far away it is at closest approach, as a share (0.18 is 18 percent).
  gainShare: number
}

const CURVE_SAMPLES = 60

export function pictureTwo(): PictureTwo {
  const vFar = atlasSpeedFarAway()
  const q = atlasClosestApproachM()
  const curve: PictureTwo['curve'] = []
  for (let i = 0; i <= CURVE_SAMPLES; i++) {
    const au = 10 ** (Math.log10(DISTANCE_RULER_MIN_AU) + (i / CURVE_SAMPLES) * (Math.log10(DISTANCE_RULER_MAX_AU) - Math.log10(DISTANCE_RULER_MIN_AU)))
    const v = speedAt(vFar, au * AU) / 1e3
    const esc = escapeSpeed(au * AU) / 1e3
    curve.push({ au, position: distanceRulerPosition(au), speedKmS: v, speedPosition: speedRulerPosition(v), escapeKmS: esc, escapePosition: speedRulerPosition(esc) })
  }
  const vq = atlasSpeedAtClosestApproach() / 1e3
  const eq = atlasEscapeSpeedAtClosestApproach() / 1e3
  return {
    speedFarAwayKmS: vFar / 1e3,
    closestApproachAu: ATLAS_3I.closestApproachAu,
    speedAtClosestKmS: vq,
    escapeSpeedAtClosestKmS: eq,
    speedOverEscape: vq / eq,
    curve,
    closestPosition: distanceRulerPosition(q / AU),
    speedAtClosestPosition: speedRulerPosition(vq),
    escapeAtClosestPosition: speedRulerPosition(eq),
    speedFarAwayPosition: speedRulerPosition(vFar / 1e3),
    gainShare: vq / (vFar / 1e3) - 1,
  }
}

// NASA's page on 3I/ATLAS (read 2026-10-28) gives its speed at closest approach as "about 153,000 miles per hour"; ESA's gives "roughly 250 000 km/h". Held to compare with the model after the run.
export const NASA_SPEED_AT_CLOSEST_MPH = 153000
export const ESA_SPEED_AT_CLOSEST_KM_H = 250000
const METRES_PER_MILE = 1609.344
export function nasaSpeedAtClosestKmS(): number {
  return (NASA_SPEED_AT_CLOSEST_MPH * METRES_PER_MILE) / 1e3 / 3600
}
export function esaSpeedAtClosestKmS(): number {
  return ESA_SPEED_AT_CLOSEST_KM_H / 3600
}

// ---- Drawing A (Step 5): the path of a trial visitor, from the learner's two settings ----

export type BendVersusAtlas = 'more' | 'less' | 'the same'

export interface TrialPicture extends TrialOrbit {
  // The trial path in AU with the Sun at the origin and the closest approach on the +x axis, from the entry to the exit at the picture's view radius.
  path: { x: number; y: number }[]
  closestIndex: number
  // The direction of travel at the two ends of the drawn path, in degrees anticlockwise from the +x axis. Their difference is at most the bend (the path is drawn only out to the view radius).
  entryHeadingDegrees: number
  exitHeadingDegrees: number
  bendVersusAtlas: BendVersusAtlas
  atlasBendDegrees: number
  // The trial's escape speed at closest approach as a share of the speed there (always below 1 for an open path).
  escapeOverSpeed: number
}

// The direction of travel at angle t on r(t) = p / (1 + e cos t): the derivative of (r cos t, r sin t).
function headingAt(e: number, p: number, t: number): number {
  const d = 1 + e * Math.cos(t)
  const r = p / d
  const dr = (p * e * Math.sin(t)) / (d * d)
  const dx = dr * Math.cos(t) - r * Math.sin(t)
  const dy = dr * Math.sin(t) + r * Math.cos(t)
  return Math.atan2(dy, dx) * RAD_TO_DEG
}

// A bend is "the same" as 3I/ATLAS's when the two agree to within 0.05 degrees (the default trial reproduces it to that precision, given the rounding of 58 km/s).
const SAME_BEND_DEGREES = 0.05

export function trialPicture(speedFarAwayKmS: number, closestApproachAu: number): TrialPicture {
  const orbit = trialOrbit(speedFarAwayKmS, closestApproachAu)
  const e = orbit.eccentricity
  const q = closestApproachAu
  const p = q * (1 + e)
  const R = PICTURE_VIEW_RADIUS_AU
  const c = Math.min(1, Math.max(-1, (p / R - 1) / e))
  const tView = Math.acos(c)
  const path: { x: number; y: number }[] = []
  for (let i = -PATH_SAMPLES_EACH_SIDE; i <= PATH_SAMPLES_EACH_SIDE; i++) {
    const t = (i / PATH_SAMPLES_EACH_SIDE) * tView
    const r = p / (1 + e * Math.cos(t))
    path.push({ x: r * Math.cos(t), y: r * Math.sin(t) })
  }
  const atlas = atlasBendDegrees()
  const diff = orbit.bendDegrees - atlas
  return {
    ...orbit,
    path,
    closestIndex: PATH_SAMPLES_EACH_SIDE,
    entryHeadingDegrees: headingAt(e, p, -tView),
    exitHeadingDegrees: headingAt(e, p, tView),
    bendVersusAtlas: Math.abs(diff) < SAME_BEND_DEGREES ? 'the same' : diff > 0 ? 'more' : 'less',
    atlasBendDegrees: atlas,
    escapeOverSpeed: orbit.escapeSpeedAtClosestKmS / orbit.speedAtClosestKmS,
  }
}

export const TRIAL_DEFAULT_SPEED_KM_S = 58
export const TRIAL_DEFAULT_CLOSEST_AU = 1.356

// ---- Results (Step 6): the check-up, the steps from two numbers to the bend, and the three known interstellar objects ----

export type Comparison = 'the same' | 'more' | 'less'

// A value against a reference stated to a given precision (a step, in the unit of both): "the same" if both round to the same multiple of the step.
// No cut-off is invented (CLAUDE.md §14): the step is the precision of the reference itself.
export function compareToReference(value: number, reference: number, step: number): Comparison {
  checkPositive(step, 'The step')
  const rounded = Math.round(value / step) * step
  const ref = Math.round(reference / step) * step
  if (rounded === ref) return 'the same'
  return rounded > ref ? 'more' : 'less'
}

const SECONDS_PER_HOUR = 3600

export interface ResultsCheckUp {
  // Speed far from the Sun, derived from e and q, against the published 58 km/s (to the nearest km/s).
  speedFarAwayKmS: number
  speedFarAwayPublishedKmS: number
  speedFarAwayComparison: Comparison
  // The eccentricity worked out from the rounded 58 km/s and the closest approach, against the held 6.14136 (to two decimal places).
  eccentricityFromRounded: number
  eccentricityPublished: number
  eccentricityComparison: Comparison
  // Speed at closest approach against NASA's (miles an hour, to the nearest thousand) and ESA's (km/h, to the nearest ten thousand).
  speedAtClosestKmS: number
  speedAtClosestMph: number
  nasaMph: number
  nasaKmS: number
  nasaComparison: Comparison
  speedAtClosestKmH: number
  esaKmH: number
  esaKmS: number
  esaComparison: Comparison
  // The escape speed at closest approach, and how many times the object's speed is that.
  escapeSpeedAtClosestKmS: number
  speedOverEscape: number
  // The total bend against the bends of the two earlier interstellar objects, calculated the same way.
  bendDegrees: number
  oumuamuaBendDegrees: number
  borisovBendDegrees: number
  bendVersusOumuamua: Comparison
  bendVersusBorisov: Comparison
}

export function resultsCheckUp(): ResultsCheckUp {
  const q = atlasClosestApproachM()
  const vq = atlasSpeedAtClosestApproach()
  const bend = atlasBendDegrees()
  const mph = (vq * SECONDS_PER_HOUR) / 1609.344
  const kmh = (vq * SECONDS_PER_HOUR) / 1e3
  return {
    speedFarAwayKmS: atlasSpeedFarAway() / 1e3,
    speedFarAwayPublishedKmS: ATLAS_3I.publishedSpeedFarAwayKmS,
    speedFarAwayComparison: compareToReference(atlasSpeedFarAway() / 1e3, ATLAS_3I.publishedSpeedFarAwayKmS, 1),
    eccentricityFromRounded: eccentricityFrom(ATLAS_3I.publishedSpeedFarAwayKmS * 1e3, q),
    eccentricityPublished: ATLAS_3I.eccentricity,
    eccentricityComparison: compareToReference(eccentricityFrom(ATLAS_3I.publishedSpeedFarAwayKmS * 1e3, q), ATLAS_3I.eccentricity, 0.01),
    speedAtClosestKmS: vq / 1e3,
    speedAtClosestMph: mph,
    nasaMph: NASA_SPEED_AT_CLOSEST_MPH,
    nasaKmS: nasaSpeedAtClosestKmS(),
    nasaComparison: compareToReference(mph, NASA_SPEED_AT_CLOSEST_MPH, 1000),
    speedAtClosestKmH: kmh,
    esaKmH: ESA_SPEED_AT_CLOSEST_KM_H,
    esaKmS: esaSpeedAtClosestKmS(),
    esaComparison: compareToReference(kmh, ESA_SPEED_AT_CLOSEST_KM_H, 10000),
    escapeSpeedAtClosestKmS: atlasEscapeSpeedAtClosestApproach() / 1e3,
    speedOverEscape: atlasSpeedOverEscape(),
    bendDegrees: bend,
    oumuamuaBendDegrees: bendDegrees(OUMUAMUA_1I.eccentricity),
    borisovBendDegrees: bendDegrees(BORISOV_2I.eccentricity),
    bendVersusOumuamua: bend > bendDegrees(OUMUAMUA_1I.eccentricity) ? 'more' : 'less',
    bendVersusBorisov: bend > bendDegrees(BORISOV_2I.eccentricity) ? 'more' : 'less',
  }
}

export interface ExampleSteps {
  gm: number
  closestApproachAu: number
  closestApproachMillionKm: number
  eccentricity: number
  speedFarAwayKmS: number
  escapeSpeedKmS: number
  speedAtClosestKmS: number
  // The squares used in "the speed at closest approach is the square root of (speed far away squared plus escape speed squared)", in (km/s) squared.
  speedFarAwaySquared: number
  escapeSpeedSquared: number
  sumOfSquares: number
  oneOverEccentricity: number
  halfBendDegrees: number
  bendDegrees: number
  headingInDegrees: number
  headingOutDegrees: number
  asymptoteAngleDegrees: number
}

export function exampleSteps(): ExampleSteps {
  const e = ATLAS_3I.eccentricity
  const vFar = atlasSpeedFarAway() / 1e3
  const vEsc = atlasEscapeSpeedAtClosestApproach() / 1e3
  const pic = pictureOne()
  return {
    gm: GM_SUN,
    closestApproachAu: ATLAS_3I.closestApproachAu,
    closestApproachMillionKm: atlasClosestApproachM() / 1e9,
    eccentricity: e,
    speedFarAwayKmS: vFar,
    escapeSpeedKmS: vEsc,
    speedAtClosestKmS: atlasSpeedAtClosestApproach() / 1e3,
    speedFarAwaySquared: vFar ** 2,
    escapeSpeedSquared: vEsc ** 2,
    sumOfSquares: vFar ** 2 + vEsc ** 2,
    oneOverEccentricity: 1 / e,
    halfBendDegrees: Math.asin(1 / e) * RAD_TO_DEG,
    bendDegrees: bendDegrees(e),
    headingInDegrees: pic.headingInDegrees,
    headingOutDegrees: pic.headingOutDegrees,
    asymptoteAngleDegrees: asymptoteAngleDegrees(e),
  }
}

export interface KnownObject {
  name: string
  year: number
  eccentricity: number
  speedFarAwayKmS: number
  bendDegrees: number
}

// The three known interstellar objects in order of discovery. The eccentricities of the first two are JPL's; 3I/ATLAS's is Spada and others' fit.
export function knownObjects(): KnownObject[] {
  return [
    { name: OUMUAMUA_1I.name, year: 2017, eccentricity: OUMUAMUA_1I.eccentricity, speedFarAwayKmS: OUMUAMUA_1I.publishedSpeedFarAwayKmS, bendDegrees: bendDegrees(OUMUAMUA_1I.eccentricity) },
    { name: BORISOV_2I.name, year: 2019, eccentricity: BORISOV_2I.eccentricity, speedFarAwayKmS: BORISOV_2I.publishedSpeedFarAwayKmS, bendDegrees: bendDegrees(BORISOV_2I.eccentricity) },
    { name: ATLAS_3I.name, year: 2025, eccentricity: ATLAS_3I.eccentricity, speedFarAwayKmS: ATLAS_3I.publishedSpeedFarAwayKmS, bendDegrees: atlasBendDegrees() },
  ]
}
