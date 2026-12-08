// Cosmic Horizons, Experiment 2: does dark energy change?
// See docs/experiments/cosmic-horizons/02-does-dark-energy-change.md, "Physics Model".
//
// No new physical law: a flat universe of matter and dark energy (Cosmology Experiment 5), with the
// dark energy's strength allowed to change through the two-number description
// w(a) = w0 + wa (1 - a), where a = 1 / (1 + z). With w0 = -1 and wa = 0 it is exactly Cosmology
// Experiment 5's constant dark energy. Radiation is left out (stated to the learner); the module
// refuses redshifts above 2, where that is accurate and where the two-number formula has data.
import { HUBBLE_CONSTANT_KM_PER_S_PER_MPC, REAL_SPEED_OF_LIGHT_KM_PER_S } from './hubblesLawExperiment'

export interface DarkEnergyFit {
  name: string
  w0: number
  wa: number
  omegaMatter: number
  sigma: number // the published preference over a constant dark energy; quoted, never computed
  source: string
}

// Best-fit values for DESI BAO + CMB + a supernova collection, in the w0 wa CDM model: DESI
// Collaboration, arXiv:2503.14738, Table 5, checked on 2026-10-19.
export const FITS: DarkEnergyFit[] = [
  { name: 'Pantheon+', w0: -0.838, wa: -0.62, omegaMatter: 0.3114, sigma: 2.8, source: 'DESI Collaboration, arXiv:2503.14738' },
  { name: 'Union3', w0: -0.667, wa: -1.09, omegaMatter: 0.3275, sigma: 3.8, source: 'DESI Collaboration, arXiv:2503.14738' },
  { name: 'DES Y5', w0: -0.752, wa: -0.86, omegaMatter: 0.3191, sigma: 4.2, source: 'DESI Collaboration, arXiv:2503.14738' },
]

// Every published preference shown in Picture 3 (the sigma values are quoted, not computed). The
// last two are not offered as a learner's choice: DESI BAO + CMB alone, and the recalibrated DES
// supernovae (DES-Dovekie, arXiv:2511.07517), whose own w0 and wa were not read (Decision 3).
export interface PublishedSigma {
  name: string
  sigma: number
  source: string
}
const DOVEKIE_SIGMA = 3.2
// DESI's July 2026 paper (arXiv:2607.27410, abstract): w0 wa dark energy "preferred over LCDM at 2.7 sigma for the combination of DESI and CMB
// data, and at 3.2 sigma when also including supernovae". The 2.7 is the same combination as 'DESI + CMB alone' with the new Lyman-alpha
// analysis added, so it is drawn as a bar. The 3.2 is not: the abstract does not say which supernova collection it uses, so no honest bar
// name exists (it stays a table row and a sentence).
export const NEWER_RESULT_NAME = 'DESI + CMB, with the July 2026 Lyman-alpha analysis'
export const PUBLISHED_SIGMAS: PublishedSigma[] = [
  { name: 'DESI + CMB alone', sigma: 3.1, source: 'DESI Collaboration, arXiv:2503.14738' },
  ...FITS.map((f) => ({ name: f.name, sigma: f.sigma, source: f.source })),
  { name: 'DES Y5 recalibrated (Dovekie)', sigma: DOVEKIE_SIGMA, source: 'DES Collaboration, arXiv:2511.07517' },
  { name: NEWER_RESULT_NAME, sigma: 2.7, source: 'DESI Collaboration, arXiv:2607.27410' },
]

export const MAX_REDSHIFT = 2
export const RESULT_REDSHIFTS = [0.3, 0.5, 1, 2]
export const ANCHOR_REDSHIFT = 0.05

// Simpson's rule steps (must be even), as in Cosmology Experiment 5.
const INTEGRATION_STEPS = 2000

function requireRedshift(redshift: number): void {
  if (!(redshift >= 0 && redshift <= MAX_REDSHIFT)) {
    throw new RangeError(`Redshift must be between 0 and ${MAX_REDSHIFT}`)
  }
}

function requireOmegaMatter(omegaMatter: number): void {
  if (!(omegaMatter > 0 && omegaMatter < 1)) {
    throw new RangeError('The matter fraction must be between 0 and 1')
  }
}

// Dark energy's density at redshift z compared with today's: (1 + z)^(3 (1 + w0 + wa)) x
// exp(-3 wa z / (1 + z)). Exactly 1 for a constant dark energy (w0 = -1, wa = 0).
export function darkEnergyDensityRatio(redshift: number, w0: number, wa: number): number {
  requireRedshift(redshift)
  return (1 + redshift) ** (3 * (1 + w0 + wa)) * Math.exp((-3 * wa * redshift) / (1 + redshift))
}

// w at redshift z: w0 + wa z / (1 + z), because 1 - a = z / (1 + z).
export function equationOfState(redshift: number, w0: number, wa: number): number {
  requireRedshift(redshift)
  return w0 + (wa * redshift) / (1 + redshift)
}

// Expansion rate at redshift z compared with today's (a flat universe of matter and dark energy).
export function expansionRate(redshift: number, omegaMatter: number, w0: number, wa: number): number {
  requireOmegaMatter(omegaMatter)
  return Math.sqrt(
    omegaMatter * (1 + redshift) ** 3 + (1 - omegaMatter) * darkEnergyDensityRatio(redshift, w0, wa),
  )
}

// The integral of dz' / E(z') from 0 to z, by Simpson's rule (dimensionless).
function inverseExpansionIntegral(
  redshift: number,
  omegaMatter: number,
  w0: number,
  wa: number,
  steps: number,
): number {
  requireRedshift(redshift)
  requireOmegaMatter(omegaMatter)
  if (redshift === 0) return 0
  const h = redshift / steps
  let sum = 1 / expansionRate(0, omegaMatter, w0, wa) + 1 / expansionRate(redshift, omegaMatter, w0, wa)
  for (let i = 1; i < steps; i++) {
    sum += (i % 2 === 1 ? 4 : 2) / expansionRate(i * h, omegaMatter, w0, wa)
  }
  return (sum * h) / 3
}

// Comoving distance, (c / H0) x the integral, with Cosmology Experiment 1's c and H0 unchanged.
export function comovingDistanceMpc(
  redshift: number,
  omegaMatter: number,
  w0: number,
  wa: number,
  steps = INTEGRATION_STEPS,
): number {
  const hubbleDistanceMpc = REAL_SPEED_OF_LIGHT_KM_PER_S / HUBBLE_CONSTANT_KM_PER_S_PER_MPC
  return hubbleDistanceMpc * inverseExpansionIntegral(redshift, omegaMatter, w0, wa, steps)
}

// Evolving dark energy's comoving distance divided by a constant dark energy's, with the same
// matter fraction. It does not depend on H0.
export function comovingDistanceRatio(redshift: number, fit: DarkEnergyFit): number {
  if (redshift === 0) return 1
  return (
    inverseExpansionIntegral(redshift, fit.omegaMatter, fit.w0, fit.wa, INTEGRATION_STEPS) /
    inverseExpansionIntegral(redshift, fit.omegaMatter, -1, 0, INTEGRATION_STEPS)
  )
}

// The distance difference as a percentage: (ratio - 1) x 100. Negative = nearer than a constant
// dark energy would put it.
export function distanceDifferencePercent(redshift: number, fit: DarkEnergyFit): number {
  return (comovingDistanceRatio(redshift, fit) - 1) * 100
}

// The distance modulus 5 log10(luminosity distance), up to a constant that cancels in differences.
function distanceModulus(redshift: number, omegaMatter: number, w0: number, wa: number): number {
  return 5 * Math.log10((1 + redshift) * inverseExpansionIntegral(redshift, omegaMatter, w0, wa, INTEGRATION_STEPS))
}

// The brightness-based difference between evolving and constant dark energy (same matter fraction)
// with the nearby supernovae lined up, so it does not depend on H0. Negative = brighter than the
// constant case. Exactly 0 at the anchor redshift.
export function anchoredMagnitudeDifference(redshift: number, fit: DarkEnergyFit, anchorRedshift = ANCHOR_REDSHIFT): number {
  requireRedshift(redshift)
  // At z = 0 both distances are 0 and their logarithm is undefined; the two models agree for nearby objects, so the difference there is 0.
  const difference = (z: number) =>
    z === 0 ? 0 : distanceModulus(z, fit.omegaMatter, fit.w0, fit.wa) - distanceModulus(z, fit.omegaMatter, -1, 0)
  return difference(redshift) - difference(anchorRedshift)
}

// A magnitude difference as a percentage change in brightness: 10^(-0.4 x difference) - 1, times 100. Astronomers' magnitude scale is
// backwards: a smaller number is brighter, so a negative difference is a positive (brighter) percentage. 2.5 magnitudes is a factor of 10.
export function brightnessPercentChange(magnitudeDifference: number): number {
  return (10 ** (-0.4 * magnitudeDifference) - 1) * 100
}

// The steps of the brightness conversion, so a worked example can show them: the exponent -0.4 x difference, the factor 10^exponent, and
// the percentage change (factor - 1) x 100. A factor above 1 means brighter.
export function brightnessSteps(magnitudeDifference: number): { exponent: number; factor: number; percent: number } {
  const exponent = -0.4 * magnitudeDifference
  const factor = 10 ** exponent
  return { exponent, factor, percent: (factor - 1) * 100 }
}

// The steps of the density ratio, so a worked example can show them: the exponent 3 (1 + w0 + wa), the power (1 + z)^exponent, the
// exponential factor exp(-3 wa z / (1 + z)), and their product (the density ratio itself).
export function densityRatioSteps(
  redshift: number,
  w0: number,
  wa: number,
): { exponent: number; powerFactor: number; exponentialFactor: number; ratio: number } {
  requireRedshift(redshift)
  const exponent = 3 * (1 + w0 + wa)
  const powerFactor = (1 + redshift) ** exponent
  const exponentialFactor = Math.exp((-3 * wa * redshift) / (1 + redshift))
  return { exponent, powerFactor, exponentialFactor, ratio: powerFactor * exponentialFactor }
}

export type SigmaLabel = 'hint' | 'evidence' | 'discovery'

// Decision 6: only two reference lines, 3 ("often called evidence") and 5 ("the usual bar for a
// discovery"). Below 3 is a hint. The 3 sigma label has not been source-checked.
export function sigmaLabel(sigma: number): SigmaLabel {
  if (!(sigma >= 0)) throw new RangeError('Sigma must not be negative')
  if (sigma >= 5) return 'discovery'
  if (sigma >= 3) return 'evidence'
  return 'hint'
}

export interface RedshiftResult {
  redshift: number
  densityRatio: number
  equationOfState: number
  distanceDifferencePercent: number
  magnitudeDifference: number
}

export interface EvolvingDarkEnergyResult {
  fit: DarkEnergyFit
  redshift: number // the chosen "How far back?" redshift
  equationOfStateToday: number
  atChosenRedshift: RedshiftResult
  atEachRedshift: RedshiftResult[] // 0.3, 0.5, 1 and 2, so the results can show them all
  sigmaLabel: SigmaLabel
  curve: RedshiftResult[] // 0 to 2 in steps of 0.1, for Pictures 1 and 2
}

function resultAt(fit: DarkEnergyFit, redshift: number): RedshiftResult {
  return {
    redshift,
    densityRatio: darkEnergyDensityRatio(redshift, fit.w0, fit.wa),
    equationOfState: equationOfState(redshift, fit.w0, fit.wa),
    distanceDifferencePercent: distanceDifferencePercent(redshift, fit),
    magnitudeDifference: anchoredMagnitudeDifference(redshift, fit),
  }
}

const CURVE_REDSHIFTS = Array.from({ length: 21 }, (_, i) => Math.round(i) / 10)

export function runEvolvingDarkEnergy(fit: DarkEnergyFit, redshift: number): EvolvingDarkEnergyResult {
  requireRedshift(redshift)
  requireOmegaMatter(fit.omegaMatter)
  return {
    fit,
    redshift,
    equationOfStateToday: fit.w0,
    atChosenRedshift: resultAt(fit, redshift),
    atEachRedshift: RESULT_REDSHIFTS.map((z) => resultAt(fit, z)),
    sigmaLabel: sigmaLabel(fit.sigma),
    curve: CURVE_REDSHIFTS.map((z) => resultAt(fit, z)),
  }
}

// --- Answers to the predictions (used by the tutor, shown only in its explanation) ---

// Prediction 1: how different the distance looks at the chosen redshift, in the four ranges the buttons offer. The size of the difference
// is what counts, not its sign. Boundaries: below 0.5 percent; up to and including 2; up to and including 5; above 5.
export type DistanceRange = 'under05' | 'between05and2' | 'between2and5' | 'over5'
export function distanceRange(differencePercent: number): DistanceRange {
  const size = Math.abs(differencePercent)
  if (!Number.isFinite(size)) throw new RangeError('The distance difference must be a finite number')
  if (size < 0.5) return 'under05'
  if (size <= 2) return 'between05and2'
  if (size <= 5) return 'between2and5'
  return 'over5'
}

// Prediction 2: what the 2025 recalibration of the DES supernovae did to the preference. Published values: 4.2 sigma for DES Y5
// (DESI Collaboration, arXiv:2503.14738) and 3.2 sigma for the recalibrated DES-Dovekie (DES Collaboration, arXiv:2511.07517, "reduced from
// 4.2 sigma"). Two quoted values that differ by less than their one-decimal precision (0.1 sigma) count as "the same".
export type RecalibrationEffect = 'weaker' | 'same' | 'stronger'
export const DES_RECALIBRATION = {
  beforeSigma: FITS.find((f) => f.name === 'DES Y5')!.sigma,
  afterSigma: DOVEKIE_SIGMA,
  source: 'DES Collaboration, arXiv:2511.07517',
}
export function recalibrationEffect(): RecalibrationEffect {
  const change = DES_RECALIBRATION.afterSigma - DES_RECALIBRATION.beforeSigma
  if (Math.abs(change) < 0.1) return 'same'
  return change < 0 ? 'weaker' : 'stronger'
}

// --- Chance, for the tutor's everyday example (standard statistics, computed here from the normal distribution) ---

// The chance, counting only one direction, that pure chance gives a result at least this many sigma from the expected value: the area of
// the normal curve beyond sigma, by Simpson's rule out to 12 sigma (the rest is negligible).
export function oneSidedChance(sigma: number): number {
  if (!(sigma >= 0 && sigma <= 10)) throw new RangeError('Sigma must be between 0 and 10')
  const upper = 12
  const steps = 20000
  const h = (upper - sigma) / steps
  const density = (x: number) => Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI)
  let sum = density(sigma) + density(upper)
  for (let i = 1; i < steps; i++) sum += (i % 2 === 1 ? 4 : 2) * density(sigma + i * h)
  return (sum * h) / 3
}

// The chance that at least one of several independent tries gives an event of the given chance: 1 - (1 - chance)^tries.
export function chanceOfAtLeastOne(chance: number, tries: number): number {
  if (!(chance >= 0 && chance <= 1)) throw new RangeError('A chance must be between 0 and 1')
  if (!(Number.isInteger(tries) && tries >= 1)) throw new RangeError('The number of tries must be a whole number of at least 1')
  return 1 - (1 - chance) ** tries
}

// ---- Audit update (docs/audit/cosmic-horizons/02-draft-wording.md): numbers for the guess marks, the check-up and Part 2's drawing ----

// Prediction 1's band: the size range (in percent) that each answer covers. Sizes only, because the question asks how big the difference is, not its
// direction. The boundaries match distanceRange: below 0.5, up to 2, up to 5, above 5 (hi is null for "over5").
export interface SizeBand {
  lo: number
  hi: number | null
}
export function distanceGuessBand(range: DistanceRange): SizeBand {
  switch (range) {
    case 'under05':
      return { lo: 0, hi: 0.5 }
    case 'between05and2':
      return { lo: 0.5, hi: 2 }
    case 'between2and5':
      return { lo: 2, hi: 5 }
    case 'over5':
      return { lo: 5, hi: null }
  }
}

// Prediction 2's marker: only a direction (weaker -1, about the same 0, stronger +1). It has no size of its own.
export function recalibrationGuessDirection(choice: RecalibrationEffect): -1 | 0 | 1 {
  return choice === 'weaker' ? -1 : choice === 'stronger' ? 1 : 0
}

// The values at the time the learner chose, for Part 2's drawing: dark energy's density compared with today, the distance difference (%) and the
// brightness difference (%). A constant dark energy sits at 1, 0 and 0.
export function trialTimeValues(fit: DarkEnergyFit, redshift: number): { densityRatio: number; distanceDifferencePercent: number; brightnessPercent: number } {
  const r = resultAt(fit, redshift)
  return {
    densityRatio: r.densityRatio,
    distanceDifferencePercent: r.distanceDifferencePercent,
    brightnessPercent: brightnessPercentChange(r.magnitudeDifference),
  }
}

// Where the distance difference is deepest (most negative) along the 0 to 2 curve, on the curve's own 0.1 steps, and how deep.
export function deepestDistanceDip(fit: DarkEnergyFit): { redshift: number; percent: number } {
  const curve = runEvolvingDarkEnergy(fit, 0.5).curve
  const deepest = curve.reduce((a, b) => (b.distanceDifferencePercent < a.distanceDifferencePercent ? b : a))
  return { redshift: deepest.redshift, percent: deepest.distanceDifferencePercent }
}

// The redshift where the fit's density ratio crosses 1 (the grey line), by straight-line steps between the curve's 0.1 points; null if it never does.
export function densityCrossingRedshift(fit: DarkEnergyFit): number | null {
  const curve = runEvolvingDarkEnergy(fit, 0.5).curve
  for (let i = 1; i < curve.length - 1; i++) {
    const a = curve[i].densityRatio - 1
    const b = curve[i + 1].densityRatio - 1
    if (a * b < 0) return curve[i].redshift + (a / (a - b)) * (curve[i + 1].redshift - curve[i].redshift)
  }
  return null
}

export type CheckUpReading = 'the same' | 'more' | 'less'
export interface DarkEnergyCheckUpRow {
  label: string
  expected: number
  found: number
  reading: CheckUpReading
}
function compareValues(found: number, expected: number): CheckUpReading {
  if (found === expected) return 'the same'
  return found > expected ? 'more' : 'less'
}
export const FIVE_SIGMA = 5

// The check-up: what a constant dark energy would give (w = -1, density 1x, distance difference 0 %) and the usual 5 sigma bar, beside what the
// chosen description gives. No cut-off is invented: only "the same", "more" or "less".
export function darkEnergyCheckUp(fit: DarkEnergyFit, redshift: number): DarkEnergyCheckUpRow[] {
  const r = resultAt(fit, redshift)
  return [
    { label: 'w today', expected: -1, found: fit.w0, reading: compareValues(fit.w0, -1) },
    { label: 'Dark energy density at the time you chose', expected: 1, found: r.densityRatio, reading: compareValues(r.densityRatio, 1) },
    { label: 'Distance difference at the time you chose (%)', expected: 0, found: r.distanceDifferencePercent, reading: compareValues(r.distanceDifferencePercent, 0) },
    { label: 'Sigma of the collection you chose', expected: FIVE_SIGMA, found: fit.sigma, reading: compareValues(fit.sigma, FIVE_SIGMA) },
  ]
}

// ---- Re-audit (docs/audit/cosmic-horizons/02-reaudit-draft-wording.md, section E4): the field guide's timeline, oldest first ----
// `year` and `month` order it. `sigmaName` names the entry of PUBLISHED_SIGMAS whose figure the event reports, so the guide reads its sigma from
// this module and does not type it. Dates are those on the pages named (all read 2026-12-08). The Dark Energy Survey's Year-6 event carries no sigma:
// its press release gives none, and the figures seen for it came from a search summary only.
export interface DarkEnergyTimelineEvent {
  year: number
  month: number
  label: string
  what: string
  sigmaName?: string
  source: string
}
export const DARK_ENERGY_TIMELINE: readonly DarkEnergyTimelineEvent[] = [
  { year: 1998, month: 12, label: 'December 1998', what: 'The Supernova Cosmology Project reports that distant supernovae are too far for their redshifts, so the expansion is speeding up.', source: 'Berkeley Lab news item, 17 December 1998; NASA, "Dark Energy"' },
  { year: 2024, month: 1, label: 'January 2024', what: 'The Dark Energy Survey publishes its final supernova results.', source: 'Fermilab, 8 January 2024' },
  { year: 2024, month: 4, label: 'April 2024', what: 'DESI publishes its first-year results.', source: 'DESI guide, 4 April 2024' },
  { year: 2025, month: 3, label: 'March 2025', what: 'DESI’s second data release.', sigmaName: 'DESI + CMB alone', source: 'arXiv:2503.14738; DESI guide, 19 March 2025' },
  { year: 2025, month: 11, label: 'November 2025', what: 'The Dark Energy Survey recalibrates its supernovae (DES-Dovekie).', sigmaName: 'DES Y5 recalibrated (Dovekie)', source: 'arXiv:2511.07517, 10 November 2025' },
  { year: 2026, month: 1, label: 'January 2026', what: 'The Dark Energy Survey publishes its Year-6 analysis.', source: 'Fermilab, 22 January 2026 (the release gives no sigma, so none is quoted)' },
  { year: 2026, month: 7, label: 'July 2026', what: 'DESI’s analysis of the Lyman-alpha forest, with the microwave background.', sigmaName: NEWER_RESULT_NAME, source: 'DESI release, 30 July 2026; arXiv:2607.27410' },
]
