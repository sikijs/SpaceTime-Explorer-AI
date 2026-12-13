// Evidence and Imagination, Experiment 5: Does the Sun slow light? The extra time a radio signal takes to go from the Earth to a planet on the far side of the Sun and back, because of the Sun's gravity
// (the Shapiro delay), and the published tests of it (Shapiro 1964, Viking 1979, Cassini 2002).
// Physics only: no React or browser code (CLAUDE.md §9). It imports nothing.
// Units: lengths in metres, times in microseconds (us) unless a name says otherwise. One straight path in flat space plus the Sun's logarithmic delay; the corona, the planets' own gravity,
// the motion of the Earth and the target during the trip and the second-order terms are not modelled (the specification's Decision 3).
// THE FORMULA (specification, "Physics Model"): one way, delay = (1 + gamma) (GM / c^3) ln[ (r_e + x_e)(r_t + x_t) / b^2 ], where x = sqrt(r^2 - b^2) is each end's distance along the path from the point of
// closest approach, b is the closest distance to the Sun's centre, and the Earth and the target are on opposite sides of the Sun. This equals (1 + gamma) (GM / c^3) times the integral of ds / r along the straight
// path (checked numerically in the tests). It is the leading logarithmic term only. Shapiro's own 1964 formula (Eq. 2, read in full on 2026-12-13) has a second term that SUBTRACTS about 37 us for Venus; see shapiro1964Eq2 below. The earlier note here, of a fuller term of about 20 us, was recalled from memory and was wrong in size and sign: the 20 is the prefactor 4 GM / c^3 = 19.7 us.
// from a source), which this module does not include. Source: Wikipedia's "Shapiro time delay" (read 2026-11-01); Shapiro 1964 and the Cassini paper were not read (specification, "Sources" and Open items a and b).
// gamma = 1 in general relativity; gamma = 0 is the Newtonian-style value of Gravity 8 (half the delay).

export const SPEED_OF_LIGHT_M_PER_S = 299792458
export const SUN_GM_M3_PER_S2 = 1.32712440018e20 // the standard value; to be checked against an IAU or NASA page (Open item)
export const ASTRONOMICAL_UNIT_M = 1.495978707e11 // exact, by the IAU's definition
export const SUN_RADIUS_M = 6.957e8 // the IAU's nominal solar radius

// GM / c^3 for the Sun, in us (about 4.9255).
export const SUN_GM_OVER_C3_US = (SUN_GM_M3_PER_S2 / SPEED_OF_LIGHT_M_PER_S ** 3) * 1e6

// (The remembered 'fuller term of about 20 us' was removed on 2026-12-13: see shapiro1964Eq2 below.)

// The parameter gamma: 1 in general relativity, 0 in the Newtonian-style picture.
export const GAMMA_GENERAL_RELATIVITY = 1
export const GAMMA_NEWTONIAN_STYLE = 0

function checkGeometry(rEarthM: number, rTargetM: number, closestM: number): void {
  if (![rEarthM, rTargetM, closestM].every((v) => Number.isFinite(v) && v > 0)) throw new RangeError('Every distance must be above zero.')
  if (closestM >= rEarthM || closestM >= rTargetM) throw new RangeError('The closest distance to the Sun must be less than each end\'s distance from the Sun.')
}

// ---- Light's own timing, for the introduction's examples ----
// How long light takes to go a distance, in seconds (Earth to Sun, 1 AU: about 499 s, 8.3 minutes).
export function lightTimeSeconds(distanceM: number): number {
  if (!Number.isFinite(distanceM) || distanceM < 0) throw new RangeError('The distance must not be negative.')
  return distanceM / SPEED_OF_LIGHT_M_PER_S
}
// How far light goes in one microsecond, in metres (about 300 m).
export function lightDistanceInOneMicrosecondM(): number {
  return SPEED_OF_LIGHT_M_PER_S * 1e-6
}

// ---- The trip in flat space ----
// How far an end is from the point of closest approach, along the straight path.
export function legLengthM(rM: number, closestM: number): number {
  return Math.sqrt(rM * rM - closestM * closestM)
}
// The round trip with no Sun's delay: 2 (x_e + x_t) / c, in us.
export function flatRoundTripUs(rEarthM: number, rTargetM: number, closestM: number): number {
  checkGeometry(rEarthM, rTargetM, closestM)
  return ((2 * (legLengthM(rEarthM, closestM) + legLengthM(rTargetM, closestM))) / SPEED_OF_LIGHT_M_PER_S) * 1e6
}
export function flatRoundTripMinutes(rEarthM: number, rTargetM: number, closestM: number): number {
  return flatRoundTripUs(rEarthM, rTargetM, closestM) / 6e7
}

// ---- The Sun's extra delay ----
export function oneWayDelayUs(rEarthM: number, rTargetM: number, closestM: number, gamma: number = GAMMA_GENERAL_RELATIVITY): number {
  checkGeometry(rEarthM, rTargetM, closestM)
  if (!Number.isFinite(gamma) || gamma < 0) throw new RangeError('Gamma must not be negative.')
  const xe = legLengthM(rEarthM, closestM)
  const xt = legLengthM(rTargetM, closestM)
  return (1 + gamma) * SUN_GM_OVER_C3_US * Math.log(((rEarthM + xe) * (rTargetM + xt)) / (closestM * closestM))
}
// The round trip: twice the one way.
export function roundTripDelayUs(rEarthM: number, rTargetM: number, closestM: number, gamma: number = GAMMA_GENERAL_RELATIVITY): number {
  return 2 * oneWayDelayUs(rEarthM, rTargetM, closestM, gamma)
}
// The leading form for a path that passes the Sun much closer than either end is to it: (1 + gamma) (GM / c^3) ln(4 r_e r_t / b^2), one way.
export function oneWayDelayLeadingFormUs(rEarthM: number, rTargetM: number, closestM: number, gamma: number = GAMMA_GENERAL_RELATIVITY): number {
  checkGeometry(rEarthM, rTargetM, closestM)
  return (1 + gamma) * SUN_GM_OVER_C3_US * Math.log((4 * rEarthM * rTargetM) / (closestM * closestM))
}

// Shapiro 1964 (Phys. Rev. Lett. 13, 789; read in full on 2026-12-13 in a copy hosted at Harvard), Eq. (2), for superior conjunction with the closest distance d much less than the two ends'
// distances x_e (Earth) and x_p (target): the round-trip delay is 4 (GM / c^3) { ln(4 x_e x_p / d^2) - (3 x_e + x_p) / (2 x_e) }. The paper says it is the difference between the general-relativistic
// proper-time delay and the flat-space value, in Schwarzschild coordinates with the Earth's motion neglected. The later papers (Reasenberg and others 1979, Bertotti, Iess and Tortora 2003) and Will's review write the delay with the
// logarithm alone (the page's formula); no source read says why. Returns the logarithm, the second term (which is subtracted) and the total, in us, for one target and one closest distance in solar radii.
export function shapiro1964Eq2(targetId: string, closestRadii: number) {
  const re = earthDistanceM()
  const rt = targetDistanceM(targetId)
  const b = closestRadii * SUN_RADIUS_M
  checkGeometry(re, rt, b)
  const xe = legLengthM(re, b)
  const xp = legLengthM(rt, b)
  const logTermUs = 4 * SUN_GM_OVER_C3_US * Math.log((4 * xe * xp) / (b * b))
  const secondTermUs = 4 * SUN_GM_OVER_C3_US * ((3 * xe + xp) / (2 * xe))
  return { logTermUs, secondTermUs, totalUs: logTermUs - secondTermUs }
}

// ---- The learner's choices ----
// The Earth is at 1 AU. The targets' distances are round figures (Venus 0.72, Mercury 0.387, Mars 1.52 AU); the real orbits are not circles (the specification's "Not modelled").
export const EARTH_DISTANCE_AU = 1
export const TARGET_CHOICES = [
  { id: 'mercury', label: 'Mercury', distanceAu: 0.387 },
  { id: 'venus', label: 'Venus', distanceAu: 0.72 },
  { id: 'mars', label: 'Mars', distanceAu: 1.52 },
] as const
export type TargetId = (typeof TARGET_CHOICES)[number]['id']
// The closest distance of the path to the Sun's centre, in solar radii (1 is grazing the Sun's edge).
export const CLOSEST_CHOICES_RADII = [1, 2, 5, 10, 50, 100] as const
// A path that ends at a target cannot pass the Sun's centre farther out than the target is, so a closest distance is offered only if it is less than the target's distance from the Sun
// (100 solar radii is 0.465 AU, which is beyond Mercury at 0.387 AU, so Mercury is offered the first five).
export function closestChoicesFor(targetId: string): readonly number[] {
  const limitM = targetDistanceM(targetId)
  return CLOSEST_CHOICES_RADII.filter((radii) => radii * SUN_RADIUS_M < limitM)
}
export const FARTHEST_CLOSEST_RADII = CLOSEST_CHOICES_RADII[CLOSEST_CHOICES_RADII.length - 1]
export const PRESET_TARGET_ID: TargetId = 'venus'
export const PRESET_CLOSEST_RADII = 1

export function targetDistanceM(id: string): number {
  const t = TARGET_CHOICES.find((c) => c.id === id)
  if (!t) throw new RangeError(`Unknown target: ${id}`)
  return t.distanceAu * ASTRONOMICAL_UNIT_M
}
// How far a target is from the Sun's centre, in solar radii (Mercury about 83, Venus about 155, Mars about 327), the most a path to it can be offered as a closest distance.
export function targetDistanceInSolarRadii(id: string): number {
  return targetDistanceM(id) / SUN_RADIUS_M
}
export function earthDistanceM(): number {
  return EARTH_DISTANCE_AU * ASTRONOMICAL_UNIT_M
}

// Everything Drawing A and the pictures show for one target and one closest distance (in solar radii).
export function trialDelay(targetId: string, closestRadii: number) {
  const rt = targetDistanceM(targetId)
  const re = earthDistanceM()
  const b = closestRadii * SUN_RADIUS_M
  const flatUs = flatRoundTripUs(re, rt, b)
  const delayUs = roundTripDelayUs(re, rt, b, GAMMA_GENERAL_RELATIVITY)
  const newtonianUs = roundTripDelayUs(re, rt, b, GAMMA_NEWTONIAN_STYLE)
  return { targetId, closestRadii, flatUs, flatMinutes: flatUs / 6e7, delayUs, newtonianUs, delayOverFlat: delayUs / flatUs, extraPathM: (delayUs * 1e-6) * SPEED_OF_LIGHT_M_PER_S }
}

// The round trip with no effect from the Sun, the round trip with it, and the difference (the extra time), in us, for Picture 2's Part A.
export function tripWithAndWithoutSun(targetId: string, closestRadii: number) {
  const t = trialDelay(targetId, closestRadii)
  return { withoutSunUs: t.flatUs, withSunUs: t.flatUs + t.delayUs, extraUs: t.delayUs, withoutSunSeconds: t.flatUs / 1e6, withSunSeconds: (t.flatUs + t.delayUs) / 1e6 }
}

// The two parts of the extra time, for the "Why does the Sun add this time?" box: the part the ordinary picture of gravity has (the gamma = 0 value, the slowing of time) and the rest (what the stretching
// of space adds). In this formula the two are equal; the split follows Wikipedia's account ("twice the Newtonian prediction", time dilation plus radial stretching), which was not checked against a paper.
export function delayParts(targetId: string, closestRadii: number) {
  const t = trialDelay(targetId, closestRadii)
  return { timeSlowingUs: t.newtonianUs, spaceStretchingUs: t.delayUs - t.newtonianUs, totalUs: t.delayUs }
}

// The formula's own pieces, for the "Words and formulas" box (shown only after the run): round-trip extra time = 2 (1 + gamma) (GM / c^3) ln[ (r_e + x_e)(r_t + x_t) / b^2 ], the form Will's review
// gives in section 4.1.2 (his Eq. 62 in the arXiv version, 64 in the journal's). Distances here are in solar radii, so the bracket is a plain number.
export function delayFormulaWorked(targetId: string, closestRadii: number, gamma: number = GAMMA_GENERAL_RELATIVITY) {
  const re = earthDistanceM()
  const rt = targetDistanceM(targetId)
  const b = closestRadii * SUN_RADIUS_M
  const xe = legLengthM(re, b)
  const xt = legLengthM(rt, b)
  const bracket = ((re + xe) * (rt + xt)) / (b * b)
  const logOfBracket = Math.log(bracket)
  const prefactor = 2 * (1 + gamma)
  return { earthRadii: re / SUN_RADIUS_M, targetRadii: rt / SUN_RADIUS_M, closestRadii, bracket, logOfBracket, prefactor, gmOverC3Us: SUN_GM_OVER_C3_US, delayUs: prefactor * SUN_GM_OVER_C3_US * logOfBracket }
}

// Will's rounded form for a signal that passes close to the Sun (section 4.1.2: his Eq. 63 in the arXiv version, 65 in the journal's): 1/2 (1 + gamma) [240 - 20 ln(d^2 / r)] us, with d the closest
// distance in solar radii and r the target's distance from the Sun in AU. His 240 and 20 are rounded; the exact numbers are written out below for comparison.
export const WILL_ROUNDED_COEFFICIENTS = { constantUs: 240, logUs: 20 } as const
export function willRoundedFormUs(targetId: string, closestRadii: number, gamma: number = GAMMA_GENERAL_RELATIVITY): number {
  const rAu = targetDistanceM(targetId) / ASTRONOMICAL_UNIT_M
  return 0.5 * (1 + gamma) * (WILL_ROUNDED_COEFFICIENTS.constantUs - WILL_ROUNDED_COEFFICIENTS.logUs * Math.log((closestRadii * closestRadii) / rAu))
}
// The same form with its two numbers worked out from the constants instead of rounded: with 1/2 (1 + gamma) taken out, 2 (1 + gamma) (GM / c^3) ln(4 r_e r_t / d^2) becomes
// 1/2 (1 + gamma) 4 (GM / c^3) [ ln(4 r_e^2) - ln(d^2 / r) ], where r_e is the Earth's distance in solar radii and r the target's in AU. So the constant is 4 (GM / c^3) ln(4 r_e^2) (about 239)
// and the log term's coefficient is 4 (GM / c^3) (about 19.7), against Will's rounded 240 and 20.
export function willRoundedExactCoefficientsUs() {
  const reRadii = earthDistanceM() / SUN_RADIUS_M
  return { constantUs: 4 * SUN_GM_OVER_C3_US * Math.log(4 * reRadii * reRadii), logUs: 4 * SUN_GM_OVER_C3_US }
}

// What a test good to some parts per million would mean for a delay: in microseconds, nanoseconds and metres of light's path.
export function ppmOfDelay(delayUs: number, ppm: number) {
  const us = (delayUs * ppm) / 1e6
  return { us, nanoseconds: us * 1e3, metres: us * 1e-6 * SPEED_OF_LIGHT_M_PER_S }
}

// The road-trip comparison in the same box: a 100 km drive at 100 km/h, then slow traffic (95 km/h), then a road 5 km longer, then both. Times in minutes. An illustration of why two small causes add, not physics.
export const ROAD_EXAMPLE = { lengthKm: 100, speedKmh: 100, slowSpeedKmh: 95, longerLengthKm: 105 } as const
export function roadTripExample() {
  const minutes = (km: number, kmh: number) => (km / kmh) * 60
  const base = minutes(ROAD_EXAMPLE.lengthKm, ROAD_EXAMPLE.speedKmh)
  const slow = minutes(ROAD_EXAMPLE.lengthKm, ROAD_EXAMPLE.slowSpeedKmh)
  const longer = minutes(ROAD_EXAMPLE.longerLengthKm, ROAD_EXAMPLE.speedKmh)
  const both = minutes(ROAD_EXAMPLE.longerLengthKm, ROAD_EXAMPLE.slowSpeedKmh)
  return { base, slow, longer, both, lateSlow: slow - base, lateLonger: longer - base, lateBoth: both - base }
}

// The flat-space trip split into its steps, for the worked moment under Picture 1 (distances in metres, times in seconds).
export function flatTripBreakdown(targetId: string, closestRadii: number) {
  const re = earthDistanceM()
  const rt = targetDistanceM(targetId)
  const b = closestRadii * SUN_RADIUS_M
  const earthLegM = legLengthM(re, b)
  const targetLegM = legLengthM(rt, b)
  const oneWayM = earthLegM + targetLegM
  const oneWaySeconds = lightTimeSeconds(oneWayM)
  return { earthLegM, targetLegM, oneWayM, oneWaySeconds, roundTripSeconds: 2 * oneWaySeconds, roundTripMinutes: (2 * oneWaySeconds) / 60, closestM: b }
}

// ---- Published figures (stored as quoted, not recomputed; specification, "Sources") ----
// Shapiro 1964, as Wikipedia quotes it: delays "increased by almost 2 x 10^-4 s", "equivalent to 60 km", measurable "to within about 5 to 10%". The paper was not read.
export const SHAPIRO_1964_DELAY_US = 200
export const SHAPIRO_1964_EQUIVALENT_PATH_KM = 60
export const SHAPIRO_1964_PRECISION_PERCENT_LOW = 5
export const SHAPIRO_1964_PRECISION_PERCENT_HIGH = 10
// Viking, 1979: JPL's release says past tests reached "one part per thousand".
export const VIKING_PRECISION = 1e-3
// Cassini, 2002 (Bertotti, Iess and Tortora, Nature 2003): (gamma - 1) = (2.1 +/- 2.3) x 10^-5, from the paper's abstract (Nature page opened in Chrome, 2026-11-01; the rest of the paper is behind a subscription and was not read); JPL's release says "20 parts per million" and "50 times greater" than before.
export const CASSINI_GAMMA_MINUS_ONE = 2.1e-5
export const CASSINI_GAMMA_MINUS_ONE_GIVE_OR_TAKE = 2.3e-5
export const CASSINI_PRECISION_PPM_JPL = 20
export const CASSINI_IMPROVEMENT_FACTOR_JPL = 50

// The three tests' precisions in parts per million, as quoted (Shapiro's is his estimate of what a radar test could do, not a result).
export function testPrecisionsPpm() {
  return {
    shapiroEstimateLow: precisionPartsPerMillion(SHAPIRO_1964_PRECISION_PERCENT_LOW / 100),
    shapiroEstimateHigh: precisionPartsPerMillion(SHAPIRO_1964_PRECISION_PERCENT_HIGH / 100),
    viking: precisionPartsPerMillion(VIKING_PRECISION),
    cassini: CASSINI_PRECISION_PPM_JPL,
    vikingOverCassini: precisionPartsPerMillion(VIKING_PRECISION) / CASSINI_PRECISION_PPM_JPL,
  }
}
// How many parts per million of the delay each test could pin down (precision as a fraction of the delay).
export function precisionPartsPerMillion(fraction: number): number {
  return fraction * 1e6
}

// ---- Comparison helpers for the results ----
export const COMPARE_RELATIVE_TOLERANCE = 1e-9
export type Comparison = 'the same' | 'more' | 'less'
export function compare(value: number, reference: number): Comparison {
  const scale = Math.max(Math.abs(value), Math.abs(reference), Number.MIN_VALUE)
  if (Math.abs(value - reference) <= COMPARE_RELATIVE_TOLERANCE * scale) return 'the same'
  return value > reference ? 'more' : 'less'
}
export function withinGiveOrTake(measured: number, reference: number, giveOrTake: number): boolean {
  return Math.abs(measured - reference) <= giveOrTake
}

// ---- Answers to the predictions ----
export function nearestChoice<T>(choices: readonly T[], value: number, valueOf: (c: T) => number): T {
  let best = choices[0]
  for (const c of choices) if (Math.abs(valueOf(c) - value) < Math.abs(valueOf(best) - value)) best = c
  return best
}

// Prediction 1: Earth to Venus and back, grazing the Sun's edge: about how much longer does the round trip take? Five buttons, in us, far apart, so the nearest is found on a log scale.
export const DELAY_ANSWER_CHOICES = [
  { id: 'about-0-2', label: 'About 0.2 µs', valueUs: 0.2 },
  { id: 'about-2', label: 'About 2 µs', valueUs: 2 },
  { id: 'about-20', label: 'About 20 µs', valueUs: 20 },
  { id: 'about-200', label: 'About 200 µs', valueUs: 200 },
  { id: 'about-2000', label: 'About 2,000 µs', valueUs: 2000 },
] as const
export type DelayAnswerId = (typeof DELAY_ANSWER_CHOICES)[number]['id']
export function predictionOneDelayUs(): number {
  return trialDelay('venus', 1).delayUs
}
// The button nearest a delay in us, found on a log scale (700 us is nearer 2,000 than 200 on that scale, and nearer 200 on a straight one).
export function delayAnswerIdFor(delayUs: number): DelayAnswerId {
  return nearestChoice(DELAY_ANSWER_CHOICES, Math.log(delayUs), (c) => Math.log(c.valueUs)).id
}
export function predictionOneAnswerId(): DelayAnswerId {
  return delayAnswerIdFor(predictionOneDelayUs())
}
export function delayGuessValueUs(id: string): number {
  const choice = DELAY_ANSWER_CHOICES.find((c) => c.id === id)
  if (!choice) throw new RangeError(`Unknown delay guess: ${id}`)
  return choice.valueUs
}

// Prediction 2: the signal passes the Sun 10 times farther out (10 solar radii instead of 1): how does the extra delay change? Five buttons, each a "times smaller" figure
// (the delay at 1 solar radius divided by the delay at 10). The button values 100, 10, 2, 1.2 and 1 are the author's round figures for the five wordings.
export const PREDICTION_TWO_FAR_RADII = 10
export const DISTANCE_ANSWER_CHOICES = [
  { id: 'about-100-times', label: 'About 100 times smaller', timesSmaller: 100 },
  { id: 'about-10-times', label: 'About 10 times smaller', timesSmaller: 10 },
  { id: 'about-2-times', label: 'About 2 times smaller', timesSmaller: 2 },
  { id: 'a-little', label: 'Only a little smaller', timesSmaller: 1.2 },
  { id: 'the-same', label: 'About the same', timesSmaller: 1 },
] as const
export type DistanceAnswerId = (typeof DISTANCE_ANSWER_CHOICES)[number]['id']
export function predictionTwoTimesSmaller(): number {
  return trialDelay('venus', 1).delayUs / trialDelay('venus', PREDICTION_TWO_FAR_RADII).delayUs
}
export function predictionTwoAnswerId(): DistanceAnswerId {
  return nearestChoice(DISTANCE_ANSWER_CHOICES, Math.log(predictionTwoTimesSmaller()), (c) => Math.log(c.timesSmaller)).id
}
// Where Prediction 2's guess is drawn on Picture 3: the extra time at 10 solar radii if the real extra time at 1 solar radius became "this many times smaller" (a marker for the guess, not a calculation of it).
export function guessedFarDelayUs(id: string): number {
  return trialDelay('venus', 1).delayUs / distanceGuessTimesSmaller(id)
}
export function distanceGuessTimesSmaller(id: string): number {
  const choice = DISTANCE_ANSWER_CHOICES.find((c) => c.id === id)
  if (!choice) throw new RangeError(`Unknown distance guess: ${id}`)
  return choice.timesSmaller
}

// ---- The results (Part 3): every number the check-up, the steps table and the list of tests show (CLAUDE.md §9, §14 "Reading the Results") ----
// The comparisons are "the same", "more" or "less" (compare) and "inside the give-or-take" (withinGiveOrTake); no other cut-off is made up, and no verdict is given where the model is simpler than the source.
// NASA's Deep Space Network chapter gives routine ranging precision as "about one metre" (read through a summary, 2026-11-01): used only for scale.
export const NASA_RANGING_PRECISION_M = 1
export function resultsCheckUp() {
  const grazing = trialDelay('venus', 1)
  const far = trialDelay('venus', PREDICTION_TWO_FAR_RADII)
  const p = testPrecisionsPpm()
  const shapiroPathM = SHAPIRO_1964_EQUIVALENT_PATH_KM * 1000
  const cassiniOfGrazingUs = (grazing.delayUs * CASSINI_PRECISION_PPM_JPL) / 1e6
  return {
    grazing: {
      delayUs: grazing.delayUs,
      shapiroUs: SHAPIRO_1964_DELAY_US,
      versusShapiro: compare(grazing.delayUs, SHAPIRO_1964_DELAY_US),
      differenceUs: grazing.delayUs - SHAPIRO_1964_DELAY_US,
      differencePercentOfShapiro: ((grazing.delayUs - SHAPIRO_1964_DELAY_US) / SHAPIRO_1964_DELAY_US) * 100,
      pathKm: grazing.extraPathM / 1000,
      shapiroPathKm: SHAPIRO_1964_EQUIVALENT_PATH_KM,
      pathVersusShapiro: compare(grazing.extraPathM, shapiroPathM),
      pathDifferenceKm: (grazing.extraPathM - shapiroPathM) / 1000,
      flatUs: grazing.flatUs,
      flatMinutes: grazing.flatMinutes,
      partsPerTenMillion: grazing.delayOverFlat * 1e7,
      oneInMillions: grazing.flatUs / grazing.delayUs / 1e6,
    },
    ordinary: { halfUs: grazing.newtonianUs, fullUs: grazing.delayUs, versusFull: compare(grazing.newtonianUs, grazing.delayUs), fractionOfFull: grazing.newtonianUs / grazing.delayUs },
    far: { delayUs: far.delayUs, radii: PREDICTION_TWO_FAR_RADII, versusGrazing: compare(far.delayUs, grazing.delayUs), timesSmaller: grazing.delayUs / far.delayUs },
    tests: { vikingPpm: p.viking, cassiniPpm: p.cassini, versusViking: compare(p.cassini, p.viking), vikingOverCassini: p.vikingOverCassini, jplFactor: CASSINI_IMPROVEMENT_FACTOR_JPL },
    forScale: {
      cassiniFractionOfGrazingNs: cassiniOfGrazingUs * 1000,
      cassiniFractionOfGrazingM: cassiniOfGrazingUs * 1e-6 * SPEED_OF_LIGHT_M_PER_S,
      nasaRangingM: NASA_RANGING_PRECISION_M,
    },
    gamma: {
      gammaMinusOne: CASSINI_GAMMA_MINUS_ONE,
      giveOrTake: CASSINI_GAMMA_MINUS_ONE_GIVE_OR_TAKE,
      exactAgreement: 0,
      zeroInside: withinGiveOrTake(0, CASSINI_GAMMA_MINUS_ONE, CASSINI_GAMMA_MINUS_ONE_GIVE_OR_TAKE),
      zeroDifference: Math.abs(CASSINI_GAMMA_MINUS_ONE),
    },
    cassiniFractionOfGrazingUs: cassiniOfGrazingUs,
    shapiroEstimatePercent: [SHAPIRO_1964_PRECISION_PERCENT_LOW, SHAPIRO_1964_PRECISION_PERCENT_HIGH] as const,
  }
}

// Table 2: Venus, every closest distance the learner can choose, from the surface outwards.
export function stepsTable() {
  const at1 = trialDelay('venus', 1).delayUs
  return closestChoicesFor('venus').map((radii) => {
    const t = trialDelay('venus', radii)
    const parts = delayParts('venus', radii)
    return {
      radii,
      distanceMillionKm: (radii * SUN_RADIUS_M) / 1e9,
      delayUs: t.delayUs,
      timeSlowingUs: parts.timeSlowingUs,
      spaceStretchingUs: parts.spaceStretchingUs,
      timesSmallerThanAt1: at1 / t.delayUs,
      pathKm: t.extraPathM / 1000,
    }
  })
}

// Table 3: what has been tested, and what has not (a list of what this page found, not of every study).
export const TESTED: readonly { idea: string; what: string; status: string }[] = [
  {
    idea: 'A radar signal that passes close to the Sun takes longer than it would in empty space',
    what: `Shapiro's 1964 paper says the delay is "increased by almost 2×10⁻⁴ sec" when radar pulses pass near the Sun (read in full; it names no planet or distance), about ${SHAPIRO_1964_DELAY_US} µs. Radar tests with the MIT Haystack antenna in 1966 and 1967 were described as successful and as matching the predicted amount (MIT's and Wikipedia's accounts; the 1968 and 1971 papers were not read).`,
    status: 'Measured (old; the 1964 paper read, the radar papers not read)',
  },
  {
    idea: 'How closely the delay was checked by the Viking landers on Mars, in 1979',
    what: `About 1 part in 1,000 (NASA's release about the Cassini test gives this as the accuracy of earlier tests).`,
    status: 'Measured (old; second-hand, through NASA)',
  },
  {
    idea: 'How closely the delay was checked by the Cassini spacecraft, in 2002',
    what: `${CASSINI_PRECISION_PPM_JPL} parts per million, ${CASSINI_IMPROVEMENT_FACTOR_JPL} times closer than before (NASA's release). In the paper's own terms, (γ − 1) = (${CASSINI_GAMMA_MINUS_ONE * 1e5} ± ${CASSINI_GAMMA_MINUS_ONE_GIVE_OR_TAKE * 1e5}) × 10⁻⁵, from the paper's abstract. The abstract says the team measured the frequency shift of the radio waves (the change in how many wave crests arrive each second) to and from Cassini; NASA's release describes this as measuring the change in the round-trip light time.`,
    status: 'Measured (the closest test; only the abstract read)',
  },
  {
    idea: 'The extra time at other closest distances (Picture 3), and its two equal parts',
    what: 'Worked out on this page from the main part of a formula. The split into two equal parts follows Wikipedia’s account, and no paper or textbook was read for it. No test result of this shape was read.',
    status: 'Calculated here',
  },
  {
    idea: 'Anything newer than Cassini',
    what: 'A search on 1 November 2026 found no new solar-conjunction test since Cassini. It named the BepiColombo mission as planned, and a 2026 proposal for a laboratory test. Neither was read. The search was limited.',
    status: 'Not covered here',
  },
  {
    idea: 'The Sun’s hot outer atmosphere, the planets’ own gravity and the motion of the Earth and the target',
    what: 'The page’s model leaves these out. The real tests had to deal with them, and the Sun’s outer atmosphere also slows radio waves.',
    status: 'Not covered here',
  },
]

// ---- The tutor (Part 4): the predictions are marked only in its explanation (CLAUDE.md §12, §13) ----
// "matched" means the learner's button is the one nearest the module's answer.
export function delayGuessResult(id: string): 'matched' | 'not matched' {
  delayGuessValueUs(id)
  return id === predictionOneAnswerId() ? 'matched' : 'not matched'
}
export function distanceGuessResult(id: string): 'matched' | 'not matched' {
  distanceGuessTimesSmaller(id)
  return id === predictionTwoAnswerId() ? 'matched' : 'not matched'
}

export function tutorFigures() {
  const grazing = trialDelay('venus', 1)
  const at10 = trialDelay('venus', PREDICTION_TWO_FAR_RADII)
  const at100 = trialDelay('venus', FARTHEST_CLOSEST_RADII)
  const parts = delayParts('venus', 1)
  const check = resultsCheckUp()
  return {
    grazing: {
      delayUs: grazing.delayUs,
      flatMinutes: grazing.flatMinutes,
      flatUs: grazing.flatUs,
      pathKm: grazing.extraPathM / 1000,
      oneInMillions: check.grazing.oneInMillions,
      partsPerTenMillion: grazing.delayOverFlat * 1e7,
    },
    parts,
    ordinaryUs: grazing.newtonianUs,
    at10Us: at10.delayUs,
    at100Us: at100.delayUs,
    timesSmaller10: grazing.delayUs / at10.delayUs,
    timesSmaller100: grazing.delayUs / at100.delayUs,
    dropFrom1To10Us: grazing.delayUs - at10.delayUs,
    dropFrom10To100Us: at10.delayUs - at100.delayUs,
    // For a path that passes much closer than either end: each tenfold in the closest distance takes 8 (GM / c^3) ln 10 off the round trip.
    tenfoldStepUs: 8 * SUN_GM_OVER_C3_US * Math.log(10),
    shapiroUs: SHAPIRO_1964_DELAY_US,
    shapiroDifferenceUs: grazing.delayUs - SHAPIRO_1964_DELAY_US,
    shapiroEq2: shapiro1964Eq2('venus', 1),
    tests: check.tests,
    gamma: {
      giveOrTake: CASSINI_GAMMA_MINUS_ONE_GIVE_OR_TAKE,
      gammaMinusOne: CASSINI_GAMMA_MINUS_ONE,
      ordinaryGammaMinusOne: GAMMA_NEWTONIAN_STYLE - GAMMA_GENERAL_RELATIVITY,
      gapOverGiveOrTake: Math.abs(GAMMA_NEWTONIAN_STYLE - GAMMA_GENERAL_RELATIVITY) / CASSINI_GAMMA_MINUS_ONE_GIVE_OR_TAKE,
    },
  }
}

// ---- The field guide (audit, Gravity 7 pass, Stage 3) ----
// Figures quoted from sources read on 2026-12-05 (not calculated here): the 1970 JPL release (Mariner VI's best measurement about 204 us against an expected 200 us; a rival theory "perhaps about 186 us"; Einstein's
// predictions "right, to within 2 to 4 per cent"); NASA's 1977 Viking abstract (the delay "up to approximately 250 microsec"; a very preliminary analysis agreeing "to within the estimated uncertainty of 0.5%");
// Will's review, section 4.1.2 (Viking "a 0.1 percent measurement"; Cassini at 8.43 AU from the Sun with the signals passing 1.6 solar radii from its centre).
export const MARINER_1970 = { measuredUs: 204, expectedUs: 200, rivalTheoryUs: 186, agreementPercentLow: 2, agreementPercentHigh: 4 } as const
export const VIKING_1977_ABSTRACT = { upToUs: 250, preliminaryAgreementPercent: 0.5 } as const
export const CASSINI_GEOMETRY_WILL = { distanceAu: 8.43, closestRadii: 1.6 } as const

// The page's own model against the Viking abstract's "up to approximately 250 us" for Viking at Mars (the model's Mars at 1.52 AU, the path just touching the Sun).
export function marsAgainstVikingAbstract() {
  const modelUs = trialDelay('mars', 1).delayUs
  return { modelUs, quotedUs: VIKING_1977_ABSTRACT.upToUs, differenceUs: VIKING_1977_ABSTRACT.upToUs - modelUs, differencePercentOfQuoted: ((VIKING_1977_ABSTRACT.upToUs - modelUs) / VIKING_1977_ABSTRACT.upToUs) * 100 }
}
// The model's round trip for Will's Cassini geometry (the Earth taken at 1 AU, a round figure): a trial value, not what Cassini measured.
export function cassiniGeometryModelDelayUs(): number {
  return roundTripDelayUs(earthDistanceM(), CASSINI_GEOMETRY_WILL.distanceAu * ASTRONOMICAL_UNIT_M, CASSINI_GEOMETRY_WILL.closestRadii * SUN_RADIUS_M)
}
// The Mariner VI figures against each other: the rival theory is this much below Einstein's expected value, and the measurement this much above it.
export function mariner1970Gaps() {
  return {
    rivalBelowExpectedPercent: ((MARINER_1970.expectedUs - MARINER_1970.rivalTheoryUs) / MARINER_1970.expectedUs) * 100,
    measuredAboveExpectedPercent: ((MARINER_1970.measuredUs - MARINER_1970.expectedUs) / MARINER_1970.expectedUs) * 100,
  }
}

// The three tests the guide's "Try it" offers, each as a fraction of the extra time (Shapiro's 10 percent is the top of his quoted 5 to 10 percent range).
export const GUIDE_TESTS = [
  { id: 'shapiro-1964', label: 'Shapiro’s 1964 estimate (5 to 10 percent; the top, 10 percent, is used)', fraction: SHAPIRO_1964_PRECISION_PERCENT_HIGH / 100 },
  { id: 'viking', label: 'Viking (0.1 percent)', fraction: VIKING_PRECISION },
  { id: 'cassini', label: 'Cassini (20 parts per million)', fraction: CASSINI_PRECISION_PPM_JPL / 1e6 },
] as const
export type GuideTestId = (typeof GUIDE_TESTS)[number]['id']
// What a test of a given precision could tell apart: the full extra time, half of it (the ordinary picture), the give-or-take of that test on the full value, and how many times bigger the gap between full and half is.
export function guideTrial(targetId: string, closestRadii: number, testId: string) {
  const test = GUIDE_TESTS.find((t) => t.id === testId)
  if (!test) throw new RangeError(`Unknown test: ${testId}`)
  const t = trialDelay(targetId, closestRadii)
  const giveOrTakeUs = t.delayUs * test.fraction
  const gapUs = t.delayUs - t.newtonianUs
  return { fullUs: t.delayUs, halfUs: t.newtonianUs, giveOrTakeUs, giveOrTakeNanoseconds: giveOrTakeUs * 1e3, giveOrTakeMetres: giveOrTakeUs * 1e-6 * SPEED_OF_LIGHT_M_PER_S, gapUs, gapOverGiveOrTake: gapUs / giveOrTakeUs, extraPathM: t.extraPathM }
}
// The slider's limits: 1 solar radius to just below the target's own distance from the Sun (a path to a planet cannot pass the Sun farther out than the planet is).
export function guideSliderMaxRadii(targetId: string): number {
  return Math.min(FARTHEST_CLOSEST_RADII, Math.floor(targetDistanceInSolarRadii(targetId)))
}
