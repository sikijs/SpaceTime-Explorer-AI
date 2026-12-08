// Cosmic Horizons, Experiment 3: how lumpy is the universe? (S8, KiDS and DES).
// See docs/experiments/cosmic-horizons/03-how-lumpy-is-the-universe.md, "Physics Model".
//
// No new physics: S8 is a definition, S8 = sigma8 x sqrt(Omega_m / 0.3), and the tension is Experiment 1's sigma (the gap divided by the
// combined uncertainty), with the one stated simplification that each published up/down uncertainty is replaced by the one on the side
// facing the other value. The papers' own comparisons use fuller statistics and are quoted alongside, never computed.
import { combinedUncertainty } from './hubbleTension'

export interface S8Measurement {
  name: string
  side: 'early' | 'late'
  year: number // the year the paper was posted on arXiv (Decision 10)
  value: number
  up: number // upward uncertainty
  down: number // downward uncertainty
  paperSigma: string // the paper's own comparison with the microwave background, as quoted (not computed)
  source: string
}

// Published values, checked against the abstracts (and, for Planck's S8, the KiDS-Legacy text) on 2026-10-19: the specification's "Real-World
// Facts Used, and Source Status".
export const MEASUREMENTS: S8Measurement[] = [
  { name: 'Planck Legacy', side: 'early', year: 2018, value: 0.834, up: 0.016, down: 0.016, paperSigma: '', source: 'as quoted by Wright et al., arXiv:2503.19441' },
  { name: 'KiDS-1000', side: 'late', year: 2020, value: 0.759, up: 0.024, down: 0.021, paperSigma: 'about 3', source: 'Asgari et al., arXiv:2007.15633' },
  { name: 'KiDS-Legacy', side: 'late', year: 2025, value: 0.815, up: 0.016, down: 0.021, paperSigma: '0.73', source: 'Wright et al., arXiv:2503.19441' },
  { name: 'DES Y6 (NLA)', side: 'late', year: 2026, value: 0.798, up: 0.014, down: 0.015, paperSigma: '2.0 (against Planck + ACT + SPT)', source: 'DES Collaboration, arXiv:2602.10065' },
  { name: 'DES Y6 (TATT)', side: 'late', year: 2026, value: 0.783, up: 0.019, down: 0.015, paperSigma: '2.3 (against Planck + ACT + SPT)', source: 'DES Collaboration, arXiv:2602.10065' },
]

export const EARLY_MEASUREMENT: S8Measurement = MEASUREMENTS.find((m) => m.side === 'early')!
export const LATE_MEASUREMENTS: S8Measurement[] = MEASUREMENTS.filter((m) => m.side === 'late')

// Planck's own abstract (arXiv:1807.06209): Omega_m = 0.315 +/- 0.007 and sigma8 = 0.811 +/- 0.006.
export const PLANCK_OWN = { omegaMatter: 0.315, sigma8: 0.811, source: 'Planck Collaboration, arXiv:1807.06209' }

export const CURVE_OMEGA_MIN = 0.2
export const CURVE_OMEGA_MAX = 0.4

function requireOmegaMatter(omegaMatter: number): void {
  if (!(omegaMatter > 0 && omegaMatter <= 1)) {
    throw new RangeError('The matter fraction must be greater than 0 and at most 1')
  }
}

function requirePositiveS8(value: number): void {
  if (!(value > 0)) {
    throw new RangeError('S8 must be greater than zero')
  }
}

// S8 from its two ingredients: sigma8 x sqrt(Omega_m / 0.3).
export function s8(sigma8: number, omegaMatter: number): number {
  if (!(sigma8 >= 0)) throw new RangeError('sigma8 must not be negative')
  requireOmegaMatter(omegaMatter)
  return sigma8 * Math.sqrt(omegaMatter / 0.3)
}

// The curve of equal S8: the sigma8 that goes with each Omega_m for one value of S8. Lensing fixes this curve, not a point on it.
export function sigma8OnCurve(s8Value: number, omegaMatter: number): number {
  requirePositiveS8(s8Value)
  requireOmegaMatter(omegaMatter)
  return s8Value / Math.sqrt(omegaMatter / 0.3)
}

// Sigma: the gap divided by the combined uncertainty, using for each value the uncertainty on the side facing the other (the lower value uses
// its upward uncertainty, the higher its downward one). Symmetric in its arguments.
export function tensionSigma(a: S8Measurement, b: S8Measurement): number {
  const [low, high] = a.value <= b.value ? [a, b] : [b, a]
  return (high.value - low.value) / combinedUncertainty(low.up, high.down)
}

// The two uncertainties that tensionSigma uses for a pair: for each value, the one on the side facing the other value. Returned as
// { first, second } for the arguments in the order given, so a worked example can show them.
export function uncertaintiesFacing(a: S8Measurement, b: S8Measurement): { first: number; second: number } {
  const aIsLow = a.value <= b.value
  return aIsLow ? { first: a.up, second: b.down } : { first: a.down, second: b.up }
}

// The change in S8 from one measurement to another (positive = the second is higher).
export function shift(from: S8Measurement, to: S8Measurement): number {
  return to.value - from.value
}

// The answer to Prediction 2, in the three ranges the buttons offer. Below 1 sigma; up to and including 2.5; above 2.5.
export type TensionRange = 'under1' | 'oneToTwoAndAHalf' | 'over2AndAHalf'
export function tensionRange(sigma: number): TensionRange {
  if (!(sigma >= 0)) throw new RangeError('Tension must not be negative')
  if (sigma < 1) return 'under1'
  if (sigma <= 2.5) return 'oneToTwoAndAHalf'
  return 'over2AndAHalf'
}

// The answer to Prediction 1: did S8 come out lower, about the same or higher when KiDS was re-analysed (KiDS-1000 to KiDS-Legacy)?
// "Same" only if the two quoted values (three decimals) differ by less than 0.001.
export type ShiftDirection = 'lower' | 'same' | 'higher'
export function kidsShift(): ShiftDirection {
  const change = shift(MEASUREMENTS.find((m) => m.name === 'KiDS-1000')!, MEASUREMENTS.find((m) => m.name === 'KiDS-Legacy')!)
  if (Math.abs(change) < 0.001) return 'same'
  return change > 0 ? 'higher' : 'lower'
}

export interface CurvePoint {
  omegaMatter: number
  sigma8: number
}

// The equal-S8 curve for one measurement, at Omega_m from 0.20 to 0.40 in steps of 0.01.
const CURVE_OMEGAS = Array.from({ length: 21 }, (_, i) => Math.round(20 + i) / 100)
export function curveFor(measurement: S8Measurement): CurvePoint[] {
  return CURVE_OMEGAS.map((omegaMatter) => ({ omegaMatter, sigma8: sigma8OnCurve(measurement.value, omegaMatter) }))
}

export interface OtherTension {
  measurement: S8Measurement
  tension: number
}

export interface LumpinessResult {
  early: S8Measurement
  focus: S8Measurement
  gap: number
  surveyUncertaintyUsed: number // the survey's uncertainty on the side facing the early value
  earlyUncertaintyUsed: number // the early value's uncertainty on the side facing the survey
  combinedUncertainty: number
  tension: number
  paperSigma: string
  otherTensions: OtherTension[] // every late measurement except the focus, against the early one
  kidsShift: number // KiDS-1000 to KiDS-Legacy
  kidsShiftDirection: ShiftDirection
  curves: Array<{ measurement: S8Measurement; points: CurvePoint[] }> // the early value's curve and every late one's
  planckOwnPoint: { omegaMatter: number; sigma8: number; s8: number } // Planck's own sigma8 and Omega_m, and the S8 they make
}

export function runLumpiness(focus: S8Measurement): LumpinessResult {
  if (focus.side !== 'late') throw new RangeError('The measurement to look closer at must be a survey (a late measurement)')
  const early = EARLY_MEASUREMENT
  const facing = uncertaintiesFacing(focus, early)
  return {
    early,
    focus,
    gap: Math.abs(early.value - focus.value),
    surveyUncertaintyUsed: facing.first,
    earlyUncertaintyUsed: facing.second,
    combinedUncertainty: combinedUncertainty(facing.first, facing.second),
    tension: tensionSigma(focus, early),
    paperSigma: focus.paperSigma,
    otherTensions: LATE_MEASUREMENTS.filter((m) => m !== focus).map((m) => ({ measurement: m, tension: tensionSigma(m, early) })),
    kidsShift: shift(MEASUREMENTS.find((m) => m.name === 'KiDS-1000')!, MEASUREMENTS.find((m) => m.name === 'KiDS-Legacy')!),
    kidsShiftDirection: kidsShift(),
    curves: [early, ...LATE_MEASUREMENTS].map((m) => ({ measurement: m, points: curveFor(m) })),
    planckOwnPoint: { omegaMatter: PLANCK_OWN.omegaMatter, sigma8: PLANCK_OWN.sigma8, s8: s8(PLANCK_OWN.sigma8, PLANCK_OWN.omegaMatter) },
  }
}

// ---- Audit update (docs/audit/cosmic-horizons/03-draft-wording.md): numbers for the guess marks, the check-up and the captions ----

// Prediction 2's band, in sigma. The ranges match tensionRange: below 1, up to and including 2.5, above 2.5 (hi is null for the last).
export interface SigmaBand {
  lo: number
  hi: number | null
}
export function sigmaGuessBand(range: TensionRange): SigmaBand {
  switch (range) {
    case 'under1':
      return { lo: 0, hi: 1 }
    case 'oneToTwoAndAHalf':
      return { lo: 1, hi: 2.5 }
    case 'over2AndAHalf':
      return { lo: 2.5, hi: null }
  }
}

// Prediction 1's marker: only a direction (lower -1, about the same 0, higher +1). It has no size of its own.
export function shiftGuessDirection(choice: ShiftDirection): -1 | 0 | 1 {
  return choice === 'lower' ? -1 : choice === 'higher' ? 1 : 0
}

// Where a survey's dot sits against the microwave-background band (best value minus its downward uncertainty to plus its upward one), and whether the
// survey's own error bar reaches into the band. A bar that reaches the band overlaps the microwave background's bar.
export function bandRelation(survey: S8Measurement): { dot: 'below' | 'inside' | 'above'; barReachesBand: boolean } {
  const low = EARLY_MEASUREMENT.value - EARLY_MEASUREMENT.down
  const high = EARLY_MEASUREMENT.value + EARLY_MEASUREMENT.up
  const dot = survey.value < low ? 'below' : survey.value > high ? 'above' : 'inside'
  const barReachesBand = survey.value - survey.down <= high && survey.value + survey.up >= low
  return { dot, barReachesBand }
}

// The paper's own comparison with the microwave background, as a number. KiDS-1000's is "about 3" (approximate). DES's two compare with Planck
// + ACT + SPT, not Planck alone, so they are not like-for-like with the sigma worked out here.
export interface PaperSigma {
  value: number
  approximate: boolean
  baseline: 'Planck alone' | 'Planck + ACT + SPT'
}
const PAPER_SIGMAS: Record<string, PaperSigma> = {
  'KiDS-1000': { value: 3, approximate: true, baseline: 'Planck alone' },
  'KiDS-Legacy': { value: 0.73, approximate: false, baseline: 'Planck alone' },
  'DES Y6 (NLA)': { value: 2.0, approximate: false, baseline: 'Planck + ACT + SPT' },
  'DES Y6 (TATT)': { value: 2.3, approximate: false, baseline: 'Planck + ACT + SPT' },
}
export function paperSigma(survey: S8Measurement): PaperSigma {
  const entry = PAPER_SIGMAS[survey.name]
  if (!entry) throw new RangeError('No paper sigma is recorded for this measurement')
  return entry
}

export type CheckUpReading = 'the same' | 'more' | 'less' | 'a different comparison'
export interface LumpinessCheckUpRow {
  label: string
  expected: number
  found: number
  reading: CheckUpReading
}
function compareValues(found: number, expected: number): 'the same' | 'more' | 'less' {
  if (found === expected) return 'the same'
  return found > expected ? 'more' : 'less'
}

// The check-up: Planck's S8 worked out from its own two numbers against the quoted value, and each survey's sigma worked out here against the paper's own.
// For DES the paper compares with a different baseline, so the reading says so and gives no more or less. Only "the same", "more" or "less" are used for
// a like-for-like pair: no cut-off is invented. It does not depend on the survey the learner looks closer at.
export function lumpinessCheckUp(): LumpinessCheckUpRow[] {
  const early = EARLY_MEASUREMENT
  const rows: LumpinessCheckUpRow[] = [
    {
      label: "Planck's S₈, from its own σ₈ and Ωm",
      expected: s8(PLANCK_OWN.sigma8, PLANCK_OWN.omegaMatter),
      found: early.value,
      reading: compareValues(early.value, s8(PLANCK_OWN.sigma8, PLANCK_OWN.omegaMatter)),
    },
  ]
  for (const survey of LATE_MEASUREMENTS) {
    const paper = paperSigma(survey)
    const found = tensionSigma(survey, early)
    rows.push({
      label: `${survey.name}, sigma`,
      expected: paper.value,
      found,
      reading: paper.baseline === 'Planck alone' ? compareValues(found, paper.value) : 'a different comparison',
    })
  }
  return rows
}

// ---- Re-audit (docs/audit/cosmic-horizons/03-reaudit-draft-wording.md, sections E3, E4 and E6): numbers for the field guide ----
// These are kept apart from MEASUREMENTS on purpose: Part 3's tables and every existing result read MEASUREMENTS, and the owner's draft leaves them
// unchanged.

// Two surveys that reported after the page was written, read from their arXiv abstracts on 2026-12-08 through a summarising tool (not the full papers):
// the Subaru Hyper Suprime-Cam Year-3 reanalysis with DESI redshift calibration (arXiv:2511.18134, final version September 2026) and UNIONS
// (arXiv:2605.13547, May 2026, with large uncertainties). They are drawn only in the field guide, with their sigma by this page's rule.
export const OTHER_SURVEYS: S8Measurement[] = [
  { name: 'HSC Y3 (reanalysis)', side: 'late', year: 2025, value: 0.804, up: 0.019, down: 0.018, paperSigma: '', source: 'arXiv:2511.18134' },
  { name: 'UNIONS-3500', side: 'late', year: 2026, value: 0.831, up: 0.067, down: 0.078, paperSigma: '', source: 'arXiv:2605.13547' },
]

// The Subaru value before the reanalysis, as the same paper's abstract gives it (S8 = 0.769 +0.031 -0.034).
export const HSC_Y3_BEFORE = { value: 0.769, up: 0.031, down: 0.034, source: 'arXiv:2511.18134' }

// Which published measurements have an error bar that covers a given S8: the value lies from (value - down) to (value + up), ends included.
// `measurements` defaults to the page's own five (Planck, KiDS-1000, KiDS-Legacy, DES Y6 NLA and TATT).
export function measurementsCovering(s8Value: number, measurements: S8Measurement[] = MEASUREMENTS): string[] {
  requirePositiveS8(s8Value)
  return measurements.filter((m) => s8Value >= m.value - m.down && s8Value <= m.value + m.up).map((m) => m.name)
}

// The field guide's timeline, oldest first (`year` and `month` order it; all dates are those on the pages named, read 2026-12-08). `measurements`
// names the entries of MEASUREMENTS or OTHER_SURVEYS whose S8 the event reports, so the guide reads each value from this module.
export interface LumpinessTimelineEvent {
  year: number
  month: number
  label: string
  what: string
  measurements?: string[]
  source: string
}
export const LUMPINESS_TIMELINE: readonly LumpinessTimelineEvent[] = [
  { year: 2018, month: 7, label: 'July 2018', what: 'Planck’s final results, with the lumpiness the microwave background predicts.', measurements: ['Planck Legacy'], source: 'arXiv:1807.06209; the S₈ as quoted by arXiv:2503.19441' },
  { year: 2020, month: 7, label: 'July 2020', what: 'KiDS-1000 finds the universe a little smoother than that prediction, in “3σ tension”.', measurements: ['KiDS-1000'], source: 'arXiv:2007.15633' },
  { year: 2025, month: 3, label: 'March 2025', what: 'The KiDS team re-analyses its complete data (KiDS-Legacy).', measurements: ['KiDS-Legacy'], source: 'arXiv:2503.19441; Leiden University, 28 March 2025' },
  { year: 2025, month: 11, label: 'November 2025', what: 'A reanalysis of Subaru’s Hyper Suprime-Cam data is posted (final version September 2026).', measurements: ['HSC Y3 (reanalysis)'], source: 'arXiv:2511.18134' },
  { year: 2026, month: 1, label: 'January 2026', what: 'The Dark Energy Survey publishes its Year-6 analysis.', source: 'Fermilab, 22 January 2026 (the release gives no S₈, so none is quoted)' },
  { year: 2026, month: 2, label: 'February 2026', what: 'The Dark Energy Survey’s Year-6 cosmic shear paper (second version 23 November 2026) and a review of the S₈ tension.', measurements: ['DES Y6 (NLA)', 'DES Y6 (TATT)'], source: 'arXiv:2602.10065; arXiv:2602.12238' },
  { year: 2026, month: 5, label: 'May 2026', what: 'UNIONS reports its cosmic shear result, with large uncertainties.', measurements: ['UNIONS-3500'], source: 'arXiv:2605.13547' },
]
