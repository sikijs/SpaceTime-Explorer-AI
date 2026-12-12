// Cosmic Horizons, Experiment 23: how fast can a black hole grow? (the "little red dots")
// See docs/experiments/cosmic-horizons/23-how-fast-can-a-black-hole-grow.md, "Physics Model".
//
// The Eddington growth time, exponential growth M(t) = M0 exp[(1 - e) / e x t / t_Edd] at efficiency e, the time to grow from a seed to a
// given mass, the smallest seed that fits in a given time, and the published object CAPERS-LRD-z9 as data. The age of the universe is
// Experiment 5's function; the efficiency of a non-spinning black hole is Black Holes Experiment 8's. The module does NOT model the gas
// or its cocoon, feeding faster than the limit, how seeds form, mergers, or the change of spin (and so of efficiency) as a black hole grows.

import { ageAfterBigBangYears } from './earliestGalaxies'
import { energyReleasedFraction } from './spinningBlackHoleExperiment'

// ---- Constants (SI) ----
export const G = 6.6743e-11 // m^3 kg^-1 s^-2
export const SPEED_OF_LIGHT = 299792458 // m/s
export const THOMSON_CROSS_SECTION = 6.6524587e-29 // m^2
export const PROTON_MASS_KG = 1.67262192e-27
export const SECONDS_PER_YEAR = 365.25 * 86400 // a Julian year

function checkPositive(x: number, what: string) {
  if (!Number.isFinite(x) || !(x > 0)) throw new RangeError(`${what} must be a positive, finite number.`)
}

function checkEfficiency(e: number) {
  if (!Number.isFinite(e) || !(e > 0) || !(e < 1)) throw new RangeError('The efficiency must be between 0 and 1.')
}

// ---- The Eddington growth time ----

// t_Edd = sigma_T c / (4 pi G m_p): about 0.45 billion years (a textbook value, to be checked at a source).
export function eddingtonTimeYears(): number {
  return (THOMSON_CROSS_SECTION * SPEED_OF_LIGHT) / (4 * Math.PI * G * PROTON_MASS_KG) / SECONDS_PER_YEAR
}

// The efficiency of a non-spinning black hole: Black Holes Experiment 8's energy released at the last safe orbit (about 5.7 percent).
export function nonSpinningEfficiency(): number {
  return energyReleasedFraction(0, 'with')
}

// The efficiencies of the control: a non-spinning black hole's, a standard 10 percent, and 40 percent (a trial value near the upper end,
// about 42 percent, of Black Holes Experiment 8's range for a black hole spinning as fast as possible).
export const STANDARD_EFFICIENCY = 0.1
export const HIGH_EFFICIENCY_TRIAL = 0.4
export const MAX_SPIN_EFFICIENCY = 1 - 1 / Math.sqrt(3) // 0.4226, the limit as the spin approaches its largest value (hand value, to be checked)

export function efficiencyChoices(): number[] {
  return [nonSpinningEfficiency(), STANDARD_EFFICIENCY, HIGH_EFFICIENCY_TRIAL]
}

// One e-folding time at efficiency e: e / (1 - e) x t_Edd (50 million years at 10 percent; some texts drop the (1 - e) and quote 45).
export function growthTimeYears(efficiency: number = STANDARD_EFFICIENCY): number {
  checkEfficiency(efficiency)
  return (efficiency / (1 - efficiency)) * eddingtonTimeYears()
}

// ---- Growing at the limit ----

// M(t) = M0 exp(t / growth time).
export function massAfterYears(seedSolar: number, years: number, efficiency: number = STANDARD_EFFICIENCY): number {
  checkPositive(seedSolar, 'The seed mass')
  if (!Number.isFinite(years) || years < 0) throw new RangeError('The time must be zero or more.')
  return seedSolar * Math.exp(years / growthTimeYears(efficiency))
}

// The number of growth times (e-foldings) from a seed to a final mass: ln(final / seed).
export function growthTimesNeeded(seedSolar: number, finalSolar: number): number {
  checkPositive(seedSolar, 'The seed mass')
  checkPositive(finalSolar, 'The final mass')
  return Math.log(finalSolar / seedSolar)
}

// t = growth time x ln(final / seed).
export function yearsToGrow(seedSolar: number, finalSolar: number, efficiency: number = STANDARD_EFFICIENCY): number {
  return growthTimesNeeded(seedSolar, finalSolar) * growthTimeYears(efficiency)
}

// The smallest seed that reaches the final mass in the given time: the inverse of massAfterYears.
export function smallestSeedSolar(finalSolar: number, years: number, efficiency: number = STANDARD_EFFICIENCY): number {
  checkPositive(finalSolar, 'The final mass')
  if (!Number.isFinite(years) || years < 0) throw new RangeError('The time must be zero or more.')
  return finalSolar / Math.exp(years / growthTimeYears(efficiency))
}

// ---- The real object: CAPERS-LRD-z9 (arXiv:2505.04609; read in full 2026-12-12) ----
export const CAPERS_LRD_Z9 = {
  name: 'CAPERS-LRD-z9',
  redshift: 9.288,
  logMass: 7.58,
  logMassPlusMinus: 0.15,
  minMassSolar: 4.5e6,
  maxMassSolar: 3.16e8,
} as const

// ---- The second published object: J1504+6252, "Dun Aonghasa" (Addendum of 2026-11-24) ----
// ESA, "Euclid breaks own quasar record by 40 million years" (24 Nov 2026, read 2026-11-24): the most distant QUASAR found so far (CAPERS-LRD-z9
// is farther), redshift 8.13, "just 630 million years after the Big Bang", a black hole of "approximately 360 million Suns" (from Webb). ESA gives
// no range for the mass; the paper (Wolf et al., A&A, DOI 10.1051/0004-6361/202662243, arXiv:2611.31385) was read as an abstract only on 2026-12-12; its spread is held in blackHoleGrowthGuide.ts.
export const DUN_AONGHASA = {
  name: 'J1504+6252',
  nickname: 'Dún Aonghasa',
  redshift: 8.13,
  massSolar: 360e6,
  esaAgeYears: 630e6,
} as const

// Which published object a function is about. The default everywhere is CAPERS-LRD-z9, so every earlier call and result is unchanged.
export type ObjectId = 'capers' | 'dun-aonghasa'
export const OBJECT_IDS: readonly ObjectId[] = ['capers', 'dun-aonghasa']

export function objectMassSolar(object: ObjectId = 'capers'): number {
  return object === 'capers' ? 10 ** CAPERS_LRD_Z9.logMass : DUN_AONGHASA.massSolar
}

// The universe's age when the light left the object, in years (Experiment 5's function, Planck's values).
export function objectAgeYears(object: ObjectId = 'capers'): number {
  return ageAfterBigBangYears(object === 'capers' ? CAPERS_LRD_Z9.redshift : DUN_AONGHASA.redshift)
}

// The age at which a trial seed begins to feed: a choice for the page, not a measurement (Decision 8).
export const SEED_START_AGE_YEARS = 100e6

// The time available to a seed that starts feeding at the start age.
export function timeAvailableYears(startAgeYears: number = SEED_START_AGE_YEARS, object: ObjectId = 'capers'): number {
  if (!Number.isFinite(startAgeYears) || startAgeYears < 0 || startAgeYears >= objectAgeYears(object)) {
    throw new RangeError('The start age must be between zero and the age of the universe at the object.')
  }
  return objectAgeYears(object) - startAgeYears
}

// ---- Rulers (log scales, each position from 0 to 1) ----

function logPosition(x: number, min: number, max: number): number {
  checkPositive(x, 'The value')
  const pos = (Math.log10(x) - Math.log10(min)) / (Math.log10(max) - Math.log10(min))
  return Math.min(1, Math.max(0, pos))
}

// Picture 1: times from a million years to ten billion years.
export const TIME_RULER_MIN_YEARS = 1e6
export const TIME_RULER_MAX_YEARS = 1e10
export function timeRulerPosition(years: number): number {
  return logPosition(years, TIME_RULER_MIN_YEARS, TIME_RULER_MAX_YEARS)
}

// Picture 2 and Drawing A: masses from 1 Sun to a billion Suns.
export const MASS_RULER_MIN_SOLAR = 1
export const MASS_RULER_MAX_SOLAR = 1e9
export function massRulerPosition(solar: number): number {
  return logPosition(solar, MASS_RULER_MIN_SOLAR, MASS_RULER_MAX_SOLAR)
}

// ---- The predictions ----

// Prediction 1: how long a 10-Sun black hole feeding at the limit at 10 percent efficiency takes to reach the object's mass.
export const PREDICTION_SEED_SOLAR = 10
export const TIME_CHOICES = [
  { id: 't3m', label: 'about 3 million years', years: 3e6 },
  { id: 't30m', label: 'about 30 million years', years: 3e7 },
  { id: 't300m', label: 'about 300 million years', years: 3e8 },
  { id: 't800m', label: 'about 800 million years', years: 8e8 },
  { id: 't8b', label: 'about 8 billion years', years: 8e9 },
] as const
export type TimeChoiceId = (typeof TIME_CHOICES)[number]['id']

export function predictionTimeYears(): number {
  return yearsToGrow(PREDICTION_SEED_SOLAR, objectMassSolar(), STANDARD_EFFICIENCY)
}

export function nearestOnLogScale<T>(choices: readonly T[], value: number, valueOf: (c: T) => number): T {
  let best = choices[0]
  for (const c of choices) {
    if (Math.abs(Math.log(valueOf(c)) - Math.log(value)) < Math.abs(Math.log(valueOf(best)) - Math.log(value))) best = c
  }
  return best
}

export function timeAnswer(): TimeChoiceId {
  return nearestOnLogScale(TIME_CHOICES, predictionTimeYears(), (c) => c.years).id
}

export function timeChoiceYears(id: TimeChoiceId): number {
  return TIME_CHOICES.find((c) => c.id === id)!.years
}

// The tutor's mark (§12, §13): used in the explanation only.
export function timeGuessResult(id: TimeChoiceId): 'matched' | 'not matched' {
  return id === timeAnswer() ? 'matched' : 'not matched'
}

export function timeGuessMarker(id: TimeChoiceId): { years: number; position: number } {
  const years = timeChoiceYears(id)
  return { years, position: timeRulerPosition(years) }
}

// Prediction 2: the smallest seed that reaches the object's mass in the time available from the start age, at 10 percent efficiency.
// The buttons are spaced 1.5 decades apart (about a factor of 30) and balanced about the answer (about 8,600 Suns), which the first
// draft of the specification had put at about 40,000 (a hand estimate corrected in this module).
export const SEED_CHOICES = [
  { id: 's10', label: 'about 10 Suns', solar: 10 },
  { id: 's300', label: 'about 300 Suns', solar: 300 },
  { id: 's10k', label: 'about 10,000 Suns', solar: 1e4 },
  { id: 's300k', label: 'about 300,000 Suns', solar: 3e5 },
  { id: 's10m', label: 'about 10 million Suns', solar: 1e7 },
] as const
export type SeedChoiceId = (typeof SEED_CHOICES)[number]['id']

export function predictionSeedSolar(): number {
  return smallestSeedSolar(objectMassSolar(), timeAvailableYears(), STANDARD_EFFICIENCY)
}

export function seedAnswer(): SeedChoiceId {
  return nearestOnLogScale(SEED_CHOICES, predictionSeedSolar(), (c) => c.solar).id
}

export function seedChoiceSolar(id: SeedChoiceId): number {
  return SEED_CHOICES.find((c) => c.id === id)!.solar
}

export function seedGuessResult(id: SeedChoiceId): 'matched' | 'not matched' {
  return id === seedAnswer() ? 'matched' : 'not matched'
}

export function seedGuessMarker(id: SeedChoiceId): { solar: number; position: number } {
  const solar = seedChoiceSolar(id)
  return { solar, position: massRulerPosition(solar) }
}

// ---- Part 2: "Now try it yourself" (trial values, not claims about real seeds) ----

export const TRIAL_SEED_CHOICES_SOLAR = [10, 1e3, 1e5, 1e6] as const

export interface TrialPicture {
  object: ObjectId
  seedSolar: number
  efficiency: number
  targetSolar: number
  growthTimeYears: number
  growthTimes: number // e-foldings from the seed to the object's mass
  doublings: number // the same count, in doublings
  yearsNeeded: number
  yearsAvailable: number
  fits: boolean
  // Time needed divided by time available (above 1 means it does not fit).
  needOverAvailable: number
  seedPosition: number
  objectPosition: number
  // Drawing A's ruler is the age of the universe: the trial seed starts to feed at the start age and reaches the object's mass at the age below.
  startAgeYears: number
  reachesAtAgeYears: number
  reachesAtAgePosition: number
  startAgePosition: number
  // The age of the universe at the object, the fixed mark of the drawing, and Picture 1's black hole (10 Suns at 10 percent) for comparison.
  objectAgeYears: number
  objectAgePosition: number
  pictureOneReachesAtAgeYears: number
  pictureOneReachesAtAgePosition: number
  // How much later (positive) or earlier (negative) than the object's age the trial seed reaches the mass.
  lateByYears: number
}

export function trialPicture(seedSolar: number, efficiency: number, object: ObjectId = 'capers'): TrialPicture {
  const target = objectMassSolar(object)
  const needed = yearsToGrow(seedSolar, target, efficiency)
  const available = timeAvailableYears(SEED_START_AGE_YEARS, object)
  const times = growthTimesNeeded(seedSolar, target)
  return {
    object,
    seedSolar,
    efficiency,
    targetSolar: target,
    growthTimeYears: growthTimeYears(efficiency),
    growthTimes: times,
    doublings: times / Math.LN2,
    yearsNeeded: needed,
    yearsAvailable: available,
    fits: needed <= available,
    needOverAvailable: needed / available,
    seedPosition: massRulerPosition(seedSolar),
    objectPosition: massRulerPosition(target),
    startAgeYears: SEED_START_AGE_YEARS,
    reachesAtAgeYears: SEED_START_AGE_YEARS + needed,
    reachesAtAgePosition: timeRulerPosition(SEED_START_AGE_YEARS + needed),
    startAgePosition: timeRulerPosition(SEED_START_AGE_YEARS),
    objectAgeYears: objectAgeYears(object),
    objectAgePosition: timeRulerPosition(objectAgeYears(object)),
    pictureOneReachesAtAgeYears: SEED_START_AGE_YEARS + predictionTimeYears(),
    pictureOneReachesAtAgePosition: timeRulerPosition(SEED_START_AGE_YEARS + predictionTimeYears()),
    lateByYears: SEED_START_AGE_YEARS + needed - objectAgeYears(object),
  }
}

// The efficiency of each button of the control, labelled for the page (the module holds the numbers, CLAUDE.md §9).
export const TRIAL_DEFAULT_SEED_SOLAR = PREDICTION_SEED_SOLAR
export const TRIAL_DEFAULT_EFFICIENCY = STANDARD_EFFICIENCY

// ---- Picture 1 (Step 4): the clock for growth ----

// The decades that the rulers label: 1 million years to 10 billion years, and 1 Sun to a billion Suns.
export const TIME_TICKS_YEARS = [1e6, 1e7, 1e8, 1e9, 1e10] as const
export const MASS_TICKS_SOLAR = [1, 1e1, 1e2, 1e3, 1e4, 1e5, 1e6, 1e7, 1e8, 1e9] as const

// How many growth times of the mass staircase are drawn (0 to 5: the mass at the start and after one to five growth times).
export const STAIRCASE_STEPS = 5

export interface GrowthStep {
  growthTimes: number
  years: number
  massSolar: number
  // log10 of the mass, for the length of a bar: a constant factor each step is a constant step on a log scale.
  log10Mass: number
}

export interface PictureOne {
  seedSolar: number
  efficiency: number
  targetSolar: number
  growthTimeYears: number
  growthTimePosition: number
  // Each step multiplies the mass by e (about 2.718).
  steps: GrowthStep[]
  growthTimesNeeded: number
  doublingsNeeded: number
  neededYears: number
  neededPosition: number
  ageYears: number
  agePosition: number
  startAgeYears: number
  startPosition: number
  availableYears: number
  // Time needed divided by time available, and the shortfall in years (negative if there is spare time).
  neededOverAvailable: number
  shortfallYears: number
}

export function pictureOne(): PictureOne {
  const seed = PREDICTION_SEED_SOLAR
  const e = STANDARD_EFFICIENCY
  const target = objectMassSolar()
  const tg = growthTimeYears(e)
  const needed = yearsToGrow(seed, target, e)
  const available = timeAvailableYears()
  const steps: GrowthStep[] = []
  for (let i = 0; i <= STAIRCASE_STEPS; i++) {
    const mass = massAfterYears(seed, i * tg, e)
    steps.push({ growthTimes: i, years: i * tg, massSolar: mass, log10Mass: Math.log10(mass) })
  }
  return {
    seedSolar: seed,
    efficiency: e,
    targetSolar: target,
    growthTimeYears: tg,
    growthTimePosition: timeRulerPosition(tg),
    steps,
    growthTimesNeeded: growthTimesNeeded(seed, target),
    doublingsNeeded: growthTimesNeeded(seed, target) / Math.LN2,
    neededYears: needed,
    neededPosition: timeRulerPosition(needed),
    ageYears: objectAgeYears(),
    agePosition: timeRulerPosition(objectAgeYears()),
    startAgeYears: SEED_START_AGE_YEARS,
    startPosition: timeRulerPosition(SEED_START_AGE_YEARS),
    availableYears: available,
    neededOverAvailable: needed / available,
    shortfallYears: needed - available,
  }
}

// ---- Picture 2 (Step 4): the object's mass and the smallest seed ----

export interface PictureTwo {
  targetSolar: number
  targetPosition: number
  lowSolar: number
  highSolar: number
  lowPosition: number
  highPosition: number
  // The 10-Sun seed of Prediction 1, for comparison.
  stellarSeedSolar: number
  stellarSeedPosition: number
  // The smallest seed that reaches the object's mass in the time available (Prediction 2's answer).
  smallestSeedSolar: number
  smallestSeedPosition: number
  growthTimesFromSmallest: number
  yearsFromSmallest: number
  availableYears: number
  // How many times heavier the smallest seed is than a 10-Sun seed.
  smallestOverStellar: number
  // How many times lighter the smallest seed is than the object.
  objectOverSmallest: number
}

export function pictureTwo(): PictureTwo {
  const target = objectMassSolar()
  const available = timeAvailableYears()
  const smallest = smallestSeedSolar(target, available, STANDARD_EFFICIENCY)
  return {
    targetSolar: target,
    targetPosition: massRulerPosition(target),
    lowSolar: CAPERS_LRD_Z9.minMassSolar,
    highSolar: CAPERS_LRD_Z9.maxMassSolar,
    lowPosition: massRulerPosition(CAPERS_LRD_Z9.minMassSolar),
    highPosition: massRulerPosition(CAPERS_LRD_Z9.maxMassSolar),
    stellarSeedSolar: PREDICTION_SEED_SOLAR,
    stellarSeedPosition: massRulerPosition(PREDICTION_SEED_SOLAR),
    smallestSeedSolar: smallest,
    smallestSeedPosition: massRulerPosition(smallest),
    growthTimesFromSmallest: growthTimesNeeded(smallest, target),
    yearsFromSmallest: yearsToGrow(smallest, target, STANDARD_EFFICIENCY),
    availableYears: available,
    smallestOverStellar: smallest / PREDICTION_SEED_SOLAR,
    objectOverSmallest: target / smallest,
  }
}

// ---- Results (Step 6): the check-up, the steps from the limit to the time, and the other settings ----

// References for the check-up. Both were checked against papers read on 2026-12-12 (see docs/audit/cosmic-horizons/23-reaudit-source-recheck.md).
export const EDDINGTON_TIME_REFERENCE_YEARS = 450e6 // 0.45 Gyr, the constant in Eq. 1 of Inayoshi, Visbal and Haiman (arXiv:1911.05791, read 2026-12-12)
export const OBJECT_AGE_REFERENCE_YEARS = 500e6 // the discovery paper says "≲ 500 Myr" (read in full 2026-12-12); its own cosmology gives about 515 Myr at z = 9.288

export type Comparison = 'the same' | 'more' | 'less'

// A value against a reference stated to a given precision (a step, in the value's unit): "the same" if the value rounds to the reference at that precision.
// No cut-off is invented (CLAUDE.md §14): the step is the precision of the reference itself.
export function compareToReference(value: number, reference: number, step: number): Comparison {
  checkPositive(step, 'The step')
  const rounded = Math.round(value / step) * step
  const ref = Math.round(reference / step) * step
  if (rounded === ref) return 'the same'
  return rounded > ref ? 'more' : 'less'
}

export type RangePlace = 'inside' | 'below' | 'above'
export function placeInRange(value: number, low: number, high: number): RangePlace {
  return value < low ? 'below' : value > high ? 'above' : 'inside'
}

export interface ResultsCheckUp {
  // Row: time needed against the time available.
  neededYears: number
  availableYears: number
  neededOverAvailable: number
  neededComparison: Comparison
  // Row: the age of the universe at the object, against "about half a billion years".
  ageYears: number
  ageReferenceYears: number
  ageComparison: Comparison
  // Row: the smallest seed, against the 10-Sun seed of Prediction 1.
  smallestSeedSolar: number
  stellarSeedSolar: number
  smallestOverStellar: number
  // Row: the Eddington time, against "about 450 million years".
  eddingtonYears: number
  eddingtonReferenceYears: number
  eddingtonComparison: Comparison
  growthTimeYears: number
  // Row: the mass of the object. The estimate, its give-or-take in the logarithm, and the authors' wider range.
  objectSolar: number
  objectGiveOrTakeLowSolar: number
  objectGiveOrTakeHighSolar: number
  publishedLowSolar: number
  publishedHighSolar: number
  publishedRangeFactor: number
  objectPlace: RangePlace
  // Row: the time for a 10-Sun seed to reach the two ends of the published range of the object's mass.
  neededForLowYears: number
  neededForHighYears: number
  neededForLowOverAvailable: number
  neededForHighOverAvailable: number
}

export function resultsCheckUp(): ResultsCheckUp {
  const target = objectMassSolar()
  const available = timeAvailableYears()
  const needed = yearsToGrow(PREDICTION_SEED_SOLAR, target, STANDARD_EFFICIENCY)
  const smallest = smallestSeedSolar(target, available, STANDARD_EFFICIENCY)
  const low = yearsToGrow(PREDICTION_SEED_SOLAR, CAPERS_LRD_Z9.minMassSolar, STANDARD_EFFICIENCY)
  const high = yearsToGrow(PREDICTION_SEED_SOLAR, CAPERS_LRD_Z9.maxMassSolar, STANDARD_EFFICIENCY)
  return {
    neededYears: needed,
    availableYears: available,
    neededOverAvailable: needed / available,
    neededComparison: needed > available ? 'more' : needed < available ? 'less' : 'the same',
    ageYears: objectAgeYears(),
    ageReferenceYears: OBJECT_AGE_REFERENCE_YEARS,
    ageComparison: compareToReference(objectAgeYears(), OBJECT_AGE_REFERENCE_YEARS, 100e6),
    smallestSeedSolar: smallest,
    stellarSeedSolar: PREDICTION_SEED_SOLAR,
    smallestOverStellar: smallest / PREDICTION_SEED_SOLAR,
    eddingtonYears: eddingtonTimeYears(),
    eddingtonReferenceYears: EDDINGTON_TIME_REFERENCE_YEARS,
    eddingtonComparison: compareToReference(eddingtonTimeYears(), EDDINGTON_TIME_REFERENCE_YEARS, 10e6),
    growthTimeYears: growthTimeYears(STANDARD_EFFICIENCY),
    objectSolar: target,
    objectGiveOrTakeLowSolar: 10 ** (CAPERS_LRD_Z9.logMass - CAPERS_LRD_Z9.logMassPlusMinus),
    objectGiveOrTakeHighSolar: 10 ** (CAPERS_LRD_Z9.logMass + CAPERS_LRD_Z9.logMassPlusMinus),
    publishedLowSolar: CAPERS_LRD_Z9.minMassSolar,
    publishedHighSolar: CAPERS_LRD_Z9.maxMassSolar,
    publishedRangeFactor: CAPERS_LRD_Z9.maxMassSolar / CAPERS_LRD_Z9.minMassSolar,
    objectPlace: placeInRange(target, CAPERS_LRD_Z9.minMassSolar, CAPERS_LRD_Z9.maxMassSolar),
    neededForLowYears: low,
    neededForHighYears: high,
    neededForLowOverAvailable: low / available,
    neededForHighOverAvailable: high / available,
  }
}

export interface ExampleSteps {
  eddingtonYears: number
  efficiency: number
  growthTimeYears: number
  seedSolar: number
  targetSolar: number
  massFactor: number
  growthTimes: number
  doublings: number
  neededYears: number
  startAgeYears: number
  reachesAtAgeYears: number
  objectAgeYears: number
  availableYears: number
}

// The steps from the Eddington time to the time needed, for Picture 1's black hole (10 Suns, 10 percent), from the same functions as the pictures.
export function exampleSteps(): ExampleSteps {
  const pic = pictureOne()
  return {
    eddingtonYears: eddingtonTimeYears(),
    efficiency: pic.efficiency,
    growthTimeYears: pic.growthTimeYears,
    seedSolar: pic.seedSolar,
    targetSolar: pic.targetSolar,
    massFactor: pic.targetSolar / pic.seedSolar,
    growthTimes: pic.growthTimesNeeded,
    doublings: pic.doublingsNeeded,
    neededYears: pic.neededYears,
    startAgeYears: pic.startAgeYears,
    reachesAtAgeYears: pic.startAgeYears + pic.neededYears,
    objectAgeYears: pic.ageYears,
    availableYears: pic.availableYears,
  }
}

export interface SettingsCell {
  seedSolar: number
  efficiency: number
  growthTimeYears: number
  yearsNeeded: number
  reachesAtAgeYears: number
  fits: boolean
}

// Every seed of the control against every efficiency of the control, as fixed numbers (the learner's settings do not move this table).
export function settingsGrid(): SettingsCell[][] {
  return TRIAL_SEED_CHOICES_SOLAR.map((seed) =>
    efficiencyChoices().map((e) => {
      const t = trialPicture(seed, e)
      return { seedSolar: seed, efficiency: e, growthTimeYears: t.growthTimeYears, yearsNeeded: t.yearsNeeded, reachesAtAgeYears: t.reachesAtAgeYears, fits: t.fits }
    }),
  )
}
