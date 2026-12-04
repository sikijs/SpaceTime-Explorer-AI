// Evidence and Imagination, Experiment 3: Can speeds simply be added? The rule for combining two speeds along one line (special relativity), the everyday sum beside it, light in moving
// water (Fizeau 1851, von Laue 1907) and the CERN test of 1964 (gamma rays from pions moving at 0.99975 c). Physics only: no React or browser code (CLAUDE.md §9). It imports nothing.
// Units: speeds as a fraction of c (c = 1) unless a name says otherwise. One dimension, one direction (the specification's Decision 4); no derivation and no rapidity.
// Sources and what is unchecked (specification, "Sources"): the 1964 figures were checked against the page images of the scan on 2026-12-04 (audit, Stage 2); the water figures are from
// Michelson and Morley's 1886 paper, read as a typed copy (Wikisource) whose figures and typeset equations were not seen, and Fizeau's own 1851 printed shifts (read as page images, 2026-12-04, pages 1, 5, 6 and 7 of 8);
// the rule itself is checked only against a summary, to be checked at a textbook.

function checkSpeed(x: number, what: string): void {
  if (!Number.isFinite(x) || x < 0 || x > 1) throw new RangeError(`${what} must satisfy 0 <= speed <= c.`)
}

// ---- The rule and the everyday sum ----
// A ship moves at a (a fraction of c) relative to the lab and fires a probe forward at b relative to the ship: the lab sees (a + b) / (1 + a b).
export function combineSpeeds(a: number, b: number): number {
  checkSpeed(a, 'The ship speed')
  checkSpeed(b, 'The probe speed')
  return (a + b) / (1 + a * b)
}
// The everyday sum, which can pass 1 (the page draws it as a bar beyond the wall at c).
export function everydaySum(a: number, b: number): number {
  checkSpeed(a, 'The ship speed')
  checkSpeed(b, 'The probe speed')
  return a + b
}
// How much the everyday sum overshoots the rule's result.
export function gapFromEveryday(a: number, b: number): number {
  return everydaySum(a, b) - combineSpeeds(a, b)
}
// The speed of the probe relative to the ship, from the lab's speed for the ship (a) and for the probe (u): (u - a) / (1 - u a). It undoes `combineSpeeds`.
export function relativeSpeed(u: number, a: number): number {
  checkSpeed(u, 'The probe speed in the lab')
  checkSpeed(a, 'The ship speed')
  if (u === 1 && a === 1) throw new RangeError('The relative speed of two things both at c is not defined here.')
  return (u - a) / (1 - u * a)
}

// ---- The scenario of Prediction 1 (the controls change these as trial values) ----
export const PRESET_SHIP_SPEED = 0.5
export const PRESET_PROBE_SPEED = 0.5
export const SHIP_SPEED_CHOICES: readonly number[] = [0.1, 0.5, 0.9, 0.99]
export const PROBE_SPEED_CHOICES: readonly number[] = [0.1, 0.5, 0.9, 1]

// ---- Light in moving water (Fizeau 1851; von Laue 1907) ----
// Light travels at 1 / n (in units of c) in still water of refractive index n. In water moving at v (a fraction of c) in the same direction as the light, the rule gives (1/n + v) / (1 + v/n).
export function lightSpeedInMovingMedium(n: number, v: number): number {
  if (!Number.isFinite(n) || n < 1) throw new RangeError('The refractive index must be at least 1.')
  checkSpeed(v, 'The medium speed')
  return combineSpeeds(1 / n, v)
}
// The drag coefficient for small v: 1 - 1/n^2 (Fresnel's coefficient, which the rule reproduces). The everyday sum would give 1.
export function fresnelDragCoefficient(n: number): number {
  if (!Number.isFinite(n) || n < 1) throw new RangeError('The refractive index must be at least 1.')
  return 1 - 1 / (n * n)
}
// The coefficient the exact rule gives at a given v: (speed in moving water - speed in still water) / v. It approaches the Fresnel coefficient as v shrinks.
export function exactDragCoefficient(n: number, v: number): number {
  if (!Number.isFinite(v) || v <= 0) throw new RangeError('The medium speed must be above zero.')
  return (lightSpeedInMovingMedium(n, v) - 1 / n) / v
}
// Michelson and Morley (1886) use n^2 = 1.78 for water (so n is about 1.334) and measure the drag coefficient as 0.434 "with a possible error of +/- 0.02" (their words; not a statistical error bar).
// They print Fresnel's value (n^2 - 1) / n^2 as 0.437; worked from 1.78 it is 0.438 (the paper's own rounding differs by 0.001).
export const WATER_INDEX_SQUARED = 1.78
export const WATER_REFRACTIVE_INDEX = Math.sqrt(WATER_INDEX_SQUARED)
export const MEASURED_WATER_DRAG = 0.434
export const MEASURED_WATER_DRAG_GIVE_OR_TAKE = 0.02

// ---- The CERN test of 1964 (Alväger, Farley, Kjellman and Wallin) ----
// Neutral pions of energy above 6 GeV, moving at 0.99975 c "according to special relativity", decayed into gamma rays; the gamma rays' speed was timed over 31.450 m.
// Figures checked against the page images of the scan on 2026-12-04 (the pions' speed is the authors' own value "according to special relativity", worked out from their energy, not timed separately).
export const PION_SOURCE_SPEED = 0.99975
export const LIGHT_SPEED_CM_PER_S = 2.9979e10
export const MEASURED_GAMMA_SPEED_CM_PER_S = 2.9977e10
export const MEASURED_GAMMA_SPEED_GIVE_OR_TAKE_CM_PER_S = 0.0004e10
// The paper's own k in c' = c + k v: (-3 +/- 13) x 10^-5. Quoted as the paper gives it (a value worked out from the rounded speeds differs: specification, Open item c).
export const PAPER_K = -3e-5
export const PAPER_K_GIVE_OR_TAKE = 13e-5

// What the everyday sum would give for a flash fired forward from the pions (1.99975 c) and what the rule gives (exactly c).
export function pionFlashEveryday(): number {
  return everydaySum(PION_SOURCE_SPEED, 1)
}
export function pionFlashRule(): number {
  return combineSpeeds(PION_SOURCE_SPEED, 1)
}
// The measured speed as a share of c, and its give-or-take as a share of c.
export function measuredShareOfLightSpeed(): number {
  return MEASURED_GAMMA_SPEED_CM_PER_S / LIGHT_SPEED_CM_PER_S
}
export function measuredGiveOrTakeShare(): number {
  return MEASURED_GAMMA_SPEED_GIVE_OR_TAKE_CM_PER_S / LIGHT_SPEED_CM_PER_S
}
// True when the measured speed differs from c by no more than its quoted give-or-take.
export function measuredAgreesWithLightSpeed(): boolean {
  return Math.abs(MEASURED_GAMMA_SPEED_CM_PER_S - LIGHT_SPEED_CM_PER_S) <= MEASURED_GAMMA_SPEED_GIVE_OR_TAKE_CM_PER_S
}
// How far the everyday sum is from what was measured, in multiples of the measurement's give-or-take.
export function everydayMissInGiveOrTakes(): number {
  return (pionFlashEveryday() - measuredShareOfLightSpeed()) / measuredGiveOrTakeShare()
}

// How the 1964 paper times the gamma rays (read from its page images, 2026-12-04): the detectors A and B are S = 31.450 +/- 0.0015 m apart, chosen close to c / f where f = 9.53220 +/- 0.00005 MHz
// is the radio frequency of the proton synchrotron; the speed is c' = S / (1/f + delta), where delta = (time at B) - (time at A) was found to be 0.005 +/- 0.013 ns.
export const PAPER_DETECTOR_SEPARATION_M = 31.45
export const PAPER_RADIO_FREQUENCY_HZ = 9.5322e6
export const PAPER_TIMING_SHIFT_NS = 0.005
export const PAPER_TIMING_SHIFT_GIVE_OR_TAKE_NS = 0.013
export function paperTiming() {
  const periodNs = 1e9 / PAPER_RADIO_FREQUENCY_HZ
  const totalNs = periodNs + PAPER_TIMING_SHIFT_NS
  const cmPerS = (ns: number) => (PAPER_DETECTOR_SEPARATION_M * 100) / (ns * 1e-9)
  return {
    separationM: PAPER_DETECTOR_SEPARATION_M,
    frequencyMHz: PAPER_RADIO_FREQUENCY_HZ / 1e6,
    periodNs,
    shiftNs: PAPER_TIMING_SHIFT_NS,
    shiftGiveOrTakeNs: PAPER_TIMING_SHIFT_GIVE_OR_TAKE_NS,
    totalNs,
    speedCmPerS: cmPerS(totalNs),
    speedIfNoShiftCmPerS: cmPerS(periodNs),
    giveOrTakeCmPerS: (cmPerS(totalNs) * PAPER_TIMING_SHIFT_GIVE_OR_TAKE_NS) / totalNs,
  }
}

// Fizeau's own printed shifts (Comptes Rendus 33, 349, 1851, p. 353; read as page images 2026-12-04), in fringe widths, for the "double shift" (the water's direction reversed): observed 0.46
// (the mean of 19 observations; one way, 0.23); 0.92 if the ether were carried completely; 0.40 by Fresnel's partial drag. He does not print the fractions: they are these numbers divided by 0.92.
export const FIZEAU_OBSERVED_DOUBLE_SHIFT = 0.46
export const FIZEAU_FULL_DRAG_DOUBLE_SHIFT = 0.92
export const FIZEAU_FRESNEL_DOUBLE_SHIFT = 0.4
// Also printed on pp. 352 to 354 of the same paper: glass tubes 1.487 m long and 5.3 mm across; a water speed of 7.069 m/s for the numbers above; the mean of 19 observations gave 0.23 for the one-way
// ("simple") shift; and a similar test with moving air at 25 m/s showed no noticeable shift, where complete carrying would give 0.82 and Fresnel's rule 0.000465.
export const FIZEAU_TUBE_LENGTH_M = 1.487
export const FIZEAU_TUBE_DIAMETER_MM = 5.3
export const FIZEAU_WATER_SPEED_M_PER_S = 7.069
export const FIZEAU_OBSERVATIONS = 19
export const FIZEAU_ONE_WAY_SHIFT = 0.23
export function fizeauAir1851() {
  return { airSpeedMPerS: 25, fullDragShift: 0.82, fresnelShift: 0.000465, observed: 'no noticeable shift' as const }
}
export function fizeau1851() {
  return {
    tubeLengthM: FIZEAU_TUBE_LENGTH_M,
    tubeDiameterMm: FIZEAU_TUBE_DIAMETER_MM,
    waterSpeedMPerS: FIZEAU_WATER_SPEED_M_PER_S,
    observations: FIZEAU_OBSERVATIONS,
    oneWayShift: FIZEAU_ONE_WAY_SHIFT,
    observedShift: FIZEAU_OBSERVED_DOUBLE_SHIFT,
    fullDragShift: FIZEAU_FULL_DRAG_DOUBLE_SHIFT,
    fresnelShift: FIZEAU_FRESNEL_DOUBLE_SHIFT,
    observedFraction: FIZEAU_OBSERVED_DOUBLE_SHIFT / FIZEAU_FULL_DRAG_DOUBLE_SHIFT,
    fresnelFraction: FIZEAU_FRESNEL_DOUBLE_SHIFT / FIZEAU_FULL_DRAG_DOUBLE_SHIFT,
  }
}

// More figures from the 1964 paper's page images (2026-12-04): the earlier limits on k that the authors quote (about 0.1 for tests on Earth; below 10^-6 from the orbits of close double stars, which they
// say were open to "different theoretical doubts"); and the material the gamma rays crossed before they were timed (about 60 m of air, besides a little beryllium and a thin window) against the 5 km of air
// beyond which the authors say re-radiation could matter. The figure of the layout shows detector positions A' and B' placed 4.5 m from A and B, for which the shift of +/-15 ns "is well verified".
export const PAPER_EARLIER_EARTH_K_LIMIT = 0.1
export const PAPER_EARLIER_DOUBLE_STAR_K_LIMIT = 1e-6
export const PAPER_AIR_PATH_M = 60
export const PAPER_AIR_LIMIT_KM = 5
export const PAPER_CHECK_POSITION_OFFSET_M = 4.5
export function paperExtras() {
  return {
    earthKLimit: PAPER_EARLIER_EARTH_K_LIMIT,
    doubleStarKLimit: PAPER_EARLIER_DOUBLE_STAR_K_LIMIT,
    // Rounded to 6 places because 13e-5 x 1e5 is 12.999999999999998 in floating point, which a page must not print.
    kInHundredThousandths: Math.round(PAPER_K * 1e5 * 1e6) / 1e6,
    kGiveOrTakeInHundredThousandths: Math.round(PAPER_K_GIVE_OR_TAKE * 1e5 * 1e6) / 1e6,
    airPathM: PAPER_AIR_PATH_M,
    airLimitKm: PAPER_AIR_LIMIT_KM,
    airShareOfLimit: PAPER_AIR_PATH_M / (PAPER_AIR_LIMIT_KM * 1000),
    checkOffsetM: PAPER_CHECK_POSITION_OFFSET_M,
    checkShiftNs: lightTimeNs(PAPER_CHECK_POSITION_OFFSET_M),
  }
}

// How long light takes to cross a distance in metres, in billionths of a second (nanoseconds), at the exact speed of light of the SI.
export function lightTimeNs(metres: number): number {
  return (metres / SPEED_OF_LIGHT_M_PER_S) * 1e9
}

// NASA's figure for the speed that accelerators "like the Large Hadron Collider and Fermilab" give particles: 99.99999896 percent of c (nasa.gov, "Three Ways to Travel at (Nearly) the Speed of Light",
// read by a helper 2026-12-04; one figure for both machines, not for the LHC alone). For two particles approaching head-on, each at that speed in the lab, the rule gives each the other's speed as
// 2b / (1 + b^2), which falls short of c by (1 - b)^2 / (1 + b^2). That form is used for the shortfall because subtracting two numbers this close to 1 loses it in rounding.
export const ACCELERATOR_FRACTION_OF_C = 0.9999999896
export function acceleratorHeadOn() {
  const b = ACCELERATOR_FRACTION_OF_C
  const shortfall = ((1 - b) * (1 - b)) / (1 + b * b)
  return { beta: b, percentOfC: b * 100, oneMinusBeta: 1 - b, oneMinusBetaSquared: (1 - b) * (1 - b), onePlusBetaSquared: 1 + b * b, everyday: everydaySum(b, b), relative: 1 - shortfall, shortfall }
}

// NASA's account of the Fermi test of 2009 (nasa.gov, "Fermi Telescope Caps First Year With Glimpse of Space-Time", read by a helper 2026-12-04): a gamma-ray burst in a galaxy 7.3 billion light-years
// away; two photons whose energies differ by a million times arrived about nine-tenths of a second apart, after about seven billion years. Figures as NASA prints them, not computed here.
export function fermiGrb090510() {
  return { distanceBillionLightYears: 7.3, energyFactor: 1e6, arrivalGapSeconds: 0.9, travelBillionYears: 7 }
}

// The field guide's two sliders (the learner's own trial values; they never change the real pictures). The ship stops short of c; the probe may reach it (a flash of light).
export const SPEED_SLIDERS = {
  ship: { min: 0, max: 0.99, step: 0.01 },
  probe: { min: 0, max: 1, step: 0.01 },
} as const

// ---- Answers to the predictions ----
export function nearestChoice<T>(choices: readonly T[], value: number, valueOf: (c: T) => number): T {
  let best = choices[0]
  for (const c of choices) if (Math.abs(valueOf(c) - value) < Math.abs(valueOf(best) - value)) best = c
  return best
}

// Prediction 1: how fast does the lab see the probe? Five buttons, in units of c.
export const SPEED_ANSWER_CHOICES = [
  { id: 'one', label: '1.0 c', value: 1.0 },
  { id: 'point9', label: '0.9 c', value: 0.9 },
  { id: 'point8', label: '0.8 c', value: 0.8 },
  { id: 'point7', label: '0.7 c', value: 0.7 },
  { id: 'point5', label: '0.5 c', value: 0.5 },
] as const
export type SpeedAnswerId = (typeof SPEED_ANSWER_CHOICES)[number]['id']
export function predictionOneAnswerId(): SpeedAnswerId {
  return nearestChoice(SPEED_ANSWER_CHOICES, combineSpeeds(PRESET_SHIP_SPEED, PRESET_PROBE_SPEED), (c) => c.value).id
}

// Prediction 2: how fast does the lab measure a flash sent forward from a source at 0.99975 c? Four buttons. "Less than c" has no value of its own, so the page draws a marker (the value is for the marker only).
export const FLASH_ANSWER_CHOICES = [
  { id: 'about-2c', label: 'About 2 c', value: 2 },
  { id: 'about-1.5c', label: 'About 1.5 c', value: 1.5 },
  { id: 'about-c', label: 'About c', value: 1 },
  { id: 'less-than-c', label: 'Less than c', value: 0.5 },
] as const
export type FlashAnswerId = (typeof FLASH_ANSWER_CHOICES)[number]['id']
export function predictionTwoAnswerId(): FlashAnswerId {
  return nearestChoice(FLASH_ANSWER_CHOICES, pionFlashRule(), (c) => c.value).id
}

// ---- Marks for the learner's guesses (specification: "Predictions and the Real Results") ----
// Prediction 1: the speed the guess names, in units of c, for the white mark on the lab's speed ruler.
export function speedGuessValue(id: string): number {
  const choice = SPEED_ANSWER_CHOICES.find((c) => c.id === id)
  if (!choice) throw new RangeError(`Unknown speed guess: ${id}`)
  return choice.value
}
// Prediction 2: the speed the guess names, in units of c. "Less than c" has no size of its own, so `markerOnly` is true and the page says its position is only a marker.
export function flashGuess(id: string): { value: number; markerOnly: boolean } {
  const choice = FLASH_ANSWER_CHOICES.find((c) => c.id === id)
  if (!choice) throw new RangeError(`Unknown flash guess: ${id}`)
  return { value: choice.value, markerOnly: id === 'less-than-c' }
}

// ---- The run's pictures ----
export const SPEED_OF_LIGHT_M_PER_S = 299792458
export const TRAIN_WALKER_M_PER_S = 1
export const TRAIN_SPEED_M_PER_S = 20

// Stage 1, the train: the everyday sum, and the amount by which the rule's denominator exceeds 1 (v w / c^2, worked directly so that it is not lost in rounding).
export function trainExample(): { walker: number; train: number; everyday: number; excess: number } {
  return {
    walker: TRAIN_WALKER_M_PER_S,
    train: TRAIN_SPEED_M_PER_S,
    everyday: TRAIN_WALKER_M_PER_S + TRAIN_SPEED_M_PER_S,
    excess: (TRAIN_WALKER_M_PER_S * TRAIN_SPEED_M_PER_S) / (SPEED_OF_LIGHT_M_PER_S * SPEED_OF_LIGHT_M_PER_S),
  }
}

// Picture 1: the train, and the same two speeds near light (the preset ship and probe).
export function pictureOne() {
  const ship = PRESET_SHIP_SPEED
  const probe = PRESET_PROBE_SPEED
  return {
    train: trainExample(),
    ship,
    probe,
    everyday: everydaySum(ship, probe),
    rule: combineSpeeds(ship, probe),
    gap: gapFromEveryday(ship, probe),
  }
}

// Picture 2: light in moving water. Fractions are of the water's speed v: the everyday sum adds all of it, the rule adds the Fresnel fraction; Michelson and Morley measured 0.434 +/- 0.02.
export function pictureTwo() {
  const n = WATER_REFRACTIVE_INDEX
  return {
    n,
    stillWaterSpeed: 1 / n,
    everydayShare: 1,
    ruleShare: fresnelDragCoefficient(n),
    measured: MEASURED_WATER_DRAG,
    measuredGiveOrTake: MEASURED_WATER_DRAG_GIVE_OR_TAKE,
  }
}

// Picture 3: the 1964 flash, and (stage 5) a flash sent from ships of different speeds.
export function pictureThree() {
  return {
    source: PION_SOURCE_SPEED,
    everyday: pionFlashEveryday(),
    rule: pionFlashRule(),
    measured: measuredShareOfLightSpeed(),
    giveOrTake: measuredGiveOrTakeShare(),
    flashFromShips: SHIP_SPEED_CHOICES.map((ship) => ({ ship, everyday: everydaySum(ship, 1), rule: combineSpeeds(ship, 1) })),
  }
}

// The worked moment of Picture 2: the rule applied to light in still water (1/n, relative to the water) and water moving at v (relative to the lab), step by step. The example water speed
// (10 m/s) is the page's own choice for the example, not Fizeau's or Michelson and Morley's.
export const EXAMPLE_WATER_M_PER_S = 10
export function fizeauWorked() {
  const n = WATER_REFRACTIVE_INDEX
  const vShare = EXAMPLE_WATER_M_PER_S / SPEED_OF_LIGHT_M_PER_S
  return {
    n,
    nSquared: n * n,
    oneOverNSquared: 1 / (n * n),
    stillWaterSpeed: 1 / n,
    share: fresnelDragCoefficient(n),
    exampleWaterMPerS: EXAMPLE_WATER_M_PER_S,
    exampleWaterShareOfC: vShare,
    exampleDenominatorExcess: vShare / n, // the "v / n" that the denominator 1 + v/n adds to 1
    exampleExactShare: exactDragCoefficient(n, vShare),
  }
}

// The worked moment of Picture 3: the rule with a = the pions' speed and b = 1 (light), and the 1964 figures in kilometres per second. The paper's figures are in centimetres per second
// (checked against the page images, 2026-12-04); 1 km = 100 000 cm.
export function pionWorked() {
  const a = PION_SOURCE_SPEED
  const top = a + 1
  const bottom = 1 + a * 1
  const cKmS = LIGHT_SPEED_CM_PER_S / 1e5
  return {
    a,
    top,
    bottom,
    result: top / bottom,
    lightKmPerS: cKmS,
    everydayKmPerS: pionFlashEveryday() * cKmS,
    measuredKmPerS: MEASURED_GAMMA_SPEED_CM_PER_S / 1e5,
    giveOrTakeKmPerS: MEASURED_GAMMA_SPEED_GIVE_OR_TAKE_CM_PER_S / 1e5,
    differenceFromLightKmPerS: Math.abs(MEASURED_GAMMA_SPEED_CM_PER_S - LIGHT_SPEED_CM_PER_S) / 1e5,
    giveOrTakePercentOfLight: (MEASURED_GAMMA_SPEED_GIVE_OR_TAKE_CM_PER_S / LIGHT_SPEED_CM_PER_S) * 100,
  }
}

// ---- "Now try it yourself": the trial drawing (Drawing A). Trial values only: the real pictures never change with them. ----
export const TRIAL_DEFAULT_SHIP_SPEED = PRESET_SHIP_SPEED
export const TRIAL_DEFAULT_PROBE_SPEED = PRESET_PROBE_SPEED
export interface TrialPicture {
  ship: number
  probe: number
  top: number // a + b, the everyday sum
  bottom: number // 1 + a b, the correction
  everyday: number
  rule: number
  gap: number // everyday - rule
  rulePercentOfC: number
  everydayPassesC: boolean // the everyday sum is above c
  belowC: number // 1 - rule (0 when the probe is light)
  probeIsLight: boolean
}
export function trialPicture(ship: number, probe: number): TrialPicture {
  const top = everydaySum(ship, probe)
  const bottom = 1 + ship * probe
  const rule = combineSpeeds(ship, probe)
  return {
    ship,
    probe,
    top,
    bottom,
    everyday: top,
    rule,
    gap: top - rule,
    rulePercentOfC: rule * 100,
    everydayPassesC: top > 1,
    belowC: 1 - rule,
    probeIsLight: probe === 1,
  }
}

// ---- The results (Step 6): the check-up, the steps and the table of what has been tested. The interface only sets these out (CLAUDE.md §9). ----
export type Comparison = 'the same' | 'more' | 'less'
// "The same" means within 1 percent of the reference; otherwise more or less. This is a reading aid, not a scientific cut-off.
export function compare(value: number, reference: number, tolerance: number = 0.01): Comparison {
  if (!Number.isFinite(value) || value <= 0) throw new RangeError('The value must be above zero.')
  if (!Number.isFinite(reference) || reference <= 0) throw new RangeError('The reference must be above zero.')
  const ratio = value / reference
  if (Math.abs(ratio - 1) <= tolerance) return 'the same'
  return ratio > 1 ? 'more' : 'less'
}

// Table 1, the check-up. Each calculated number is set beside a reference that is not simply a copy of it: the probe's speed worked back from the rule's result, the rule beside the everyday sum,
// the water's drag beside the everyday full drag (Fizeau's measured number was not read, so it is not compared), the 1964 measurement beside c (with its own give-or-take) and beside the everyday sum.
export function resultsCheckUp() {
  const one = pictureOne()
  const two = pictureTwo()
  const three = pictureThree()
  const workedBack = relativeSpeed(one.rule, one.ship)
  return {
    ship: one.ship,
    probe: one.probe,
    rule: one.rule,
    everyday: one.everyday,
    ruleOverEveryday: one.rule / one.everyday,
    ruleVersusEveryday: compare(one.rule, one.everyday),
    probeWorkedBack: workedBack,
    probeWorkedBackVersusProbe: compare(workedBack, one.probe),
    waterRuleShare: two.ruleShare,
    waterEverydayShare: two.everydayShare,
    waterRuleOverEveryday: two.ruleShare / two.everydayShare,
    waterRuleVersusEveryday: compare(two.ruleShare, two.everydayShare),
    waterMeasured: two.measured,
    waterMeasuredGiveOrTake: two.measuredGiveOrTake,
    waterRuleMinusMeasured: two.ruleShare - two.measured,
    waterMeasuredAgreesWithRule: Math.abs(two.ruleShare - two.measured) <= two.measuredGiveOrTake,
    waterMeasuredOverEveryday: two.measured / two.everydayShare,
    waterMeasuredVersusEveryday: compare(two.measured, two.everydayShare),
    pionMeasured: three.measured,
    pionGiveOrTake: three.giveOrTake,
    pionMeasuredVersusLight: compare(three.measured, 1),
    pionMeasuredAgreesWithLight: measuredAgreesWithLightSpeed(),
    pionEveryday: three.everyday,
    pionMeasuredOverEveryday: three.measured / three.everyday,
    pionMeasuredVersusEveryday: compare(three.measured, three.everyday),
    shipsAllGiveLight: three.flashFromShips.every((r) => compare(r.rule, 1) === 'the same'),
    shipsCount: three.flashFromShips.length,
  }
}

// Table 2, the steps from the two speeds to what the lab measures, for Prediction 1's numbers and for Prediction 2's (the pions and the flash).
export function stepsTable() {
  const row = (a: number, b: number) => {
    const t = trialPicture(a, b)
    return { a, b, top: t.top, bottom: t.bottom, result: t.rule, everyday: t.everyday, gap: t.gap, percentOfC: t.rulePercentOfC }
  }
  return { one: row(PRESET_SHIP_SPEED, PRESET_PROBE_SPEED), two: row(PION_SOURCE_SPEED, 1) }
}

// Table 3, what has been tested. Data, not computed. Both tests were read only through secondary sources or a machine-read scan, and the page says so.
export interface TestedRow {
  idea: string
  what: string
  status: string
}
export const TESTED: readonly TestedRow[] = [
  {
    idea: 'Light in moving water',
    what: `In 1851 Hippolyte Fizeau found that light is dragged along by only a fraction of the water’s speed, not all of it. Michelson and Morley repeated it in 1886 and measured the fraction as ${MEASURED_WATER_DRAG} with a possible error of ±${MEASURED_WATER_DRAG_GIVE_OR_TAKE}; the rule gives ${fresnelDragCoefficient(WATER_REFRACTIVE_INDEX).toFixed(3)} for the water they used. Max von Laue showed in 1907 that the rule gives that fraction.`,
    status: 'Measured (an old test)',
  },
  {
    idea: 'Light from a source moving at 0.99975 c',
    what: 'In 1964, gamma rays from pions moving at that speed were timed at CERN. The speed came out at (2.9977 ± 0.0004) × 10¹⁰ cm/s, against 2.9979 × 10¹⁰ cm/s for c, so it agrees with c within the give-or-take.',
    status: 'Measured (one old test)',
  },
  {
    idea: 'Other tests of the rule',
    what: 'This page looked at two tests only. Whether the rule has been tested in other ways, for example in particle accelerators, was not checked at a source.',
    status: 'Not checked here',
  },
  {
    idea: 'Speeds that are not along one line',
    what: 'Not covered on this page. Experiment 7 of the Spacetime Geometry group is about how directions change for a fast observer.',
    status: 'Not covered here',
  },
]

// ---- The tutor (Part 4) ----
// The tutor marks each prediction in its explanation only (CLAUDE.md §12, §13). A guess matches when it is the button the real result points to.
export type GuessResult = 'matched' | 'did not match'
export function speedGuessResult(id: string): GuessResult {
  speedGuessValue(id)
  return id === predictionOneAnswerId() ? 'matched' : 'did not match'
}
export function flashGuessResult(id: string): GuessResult {
  flashGuess(id)
  return id === predictionTwoAnswerId() ? 'matched' : 'did not match'
}

// The numbers the tutor's last question and its explanation use: the train's tiny correction, two fast speeds (0.9 and 0.9) worked through, and the biggest pair of the controls (0.99 and 0.99).
export function tutorFigures() {
  const train = trainExample()
  const fast = trialPicture(0.9, 0.9)
  const fastest = trialPicture(0.99, 0.99)
  return {
    trainWalker: train.walker,
    trainSpeed: train.train,
    trainEveryday: train.everyday,
    trainExcess: train.excess,
    trainChangeMPerS: train.everyday * train.excess,
    fast,
    fastest,
    // 1 + a b - (a + b) = (1 - a)(1 - b): the bottom minus the top, positive whenever both speeds are below c.
    fastBottomMinusTop: fast.bottom - fast.top,
    fastOneMinusAOneMinusB: (1 - fast.ship) * (1 - fast.probe),
    fastestBelowC: fastest.belowC,
    water: pictureTwo(),
  }
}
