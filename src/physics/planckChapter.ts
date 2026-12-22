// Our Eyes in Space, Chapter 3 (Planck): the physics model (docs/experiments/our-eyes-in-space/chapter-03-planck.md). No React, no browser (CLAUDE.md §9).
// Three ideas: a glow's brightest wavelength follows from its temperature (Wien's law: standard physics with NIST's constant, computed here and labelled as this page's own); the afterglow was set free hotter
// and has been stretched (the same sum by a second route); and a detector's own glow, set beside the sky's by Planck's law, shows why a detector must be colder than what it measures (an illustration, NOT a
// model of Planck's detector noise).
// Sources, read 2026-12-21 (chapter-03-source-check.md): ESA's "Planck and the cosmic microwave background", Planck fact sheet, "Planck in a nutshell", Instruments and cooling pages; Fixsen 2009 (arXiv 0911.1955)
// for the temperature; LAMBDA for the redshift at release; NIST CODATA 2022 for Wien's constant, the Planck constant and the Boltzmann constant.

import { compareValues, nearestChoiceId, type Comparison } from './hubbleChapter'
import { SPEED_OF_LIGHT_M_S, wavelengthToFrequencyHz } from './whyGoToSpace'

export { compareValues, nearestChoiceId }
export type { Comparison }

// ---- Constants (each with its source) ----

/** Wien's wavelength displacement constant: NIST, CODATA 2022, "2.897 771 955... x 10^-3 m K (exact)". */
export const WIEN_B_M_K = 2.897771955e-3
/** Wien's frequency displacement constant: NIST, CODATA 2022, "5.878 925 757... x 10^10 Hz K^-1 (exact)". The frequency at which a glow is brightest when brightness is counted per unit frequency (not per unit wavelength). */
export const WIEN_FREQUENCY_HZ_PER_K = 5.878925757e10
/** The Planck constant: NIST, CODATA 2022, "6.626 070 15 x 10^-34 J Hz^-1 (exact)". */
export const PLANCK_H_J_S = 6.62607015e-34
/** The Boltzmann constant: NIST, CODATA 2022, "1.380 649 x 10^-23 J/K (exact)" (read for Chapter 2). */
export const BOLTZMANN_J_K = 1.380649e-23
/** The sky's afterglow temperature used for the page's sums. Fixsen 2009: "2.72548 +/- 0.00057 K" (COBE's FIRAS, not Planck). */
export const AFTERGLOW_K = 2.725
/** What ESA's "Planck and the cosmic microwave background" page (21 Mar 2013) prints: "2.726 Kelvin". */
export const ESA_AFTERGLOW_K = 2.726
/** ESA, same page: "After about 380,000 years, it had cooled to around 3000 Kelvin". */
export const RELEASE_K = 3000
/** NASA LAMBDA: "redshift z ~ 1100". */
export const LAMBDA_REDSHIFT = 1100
/** ESA, same page: "very small temperature fluctuations on the order of 1 part in 100,000". */
export const FLUCTUATION_PARTS = 100_000
/** A person, in kelvin (about 37 C): a reference for scale, as in Chapter 2's introduction. */
export const PERSON_K = 310
/** Water freezes at 273.15 K (the definition of the Celsius scale). */
export const WATER_FREEZES_K = 273.15
/** The two instruments' ranges in millimetres, ESA's Instruments page (8 May 2008): LFI "11.1 to 3.9 mm", HFI "3.6 to 0.3 mm". */
export const LFI_RANGE_MM = { min: 3.9, max: 11.1 } as const
export const HFI_RANGE_MM = { min: 0.3, max: 3.6 } as const
/** HFI's detector temperature, ESA: "operated at 0.1K" (the PLA wiki gives the stage as close to 101 mK). */
export const HFI_DETECTOR_K = 0.1
/** The cooling stages in kelvin, warm to cold, ESA's "Sophisticated spacecraft", "Coolest spacecraft ever in orbit around L2" and the fact sheet. The 50 K figure is the passive stage as ESA gives it ("about -223 C (or 50 K)");
 * the page must say which part of the spacecraft a temperature belongs to (the measured baffle was 42.3 K and the primary mirror 35.9 K, PLA wiki). The 300 K is ESA's warm end. */
export const COOLING_STAGES = [
  { id: 'warm', kelvin: 300, label: 'the warm end of the spacecraft', short: 'The warm end' },
  { id: 'passive', kelvin: 50, label: 'the passively cooled telescope and focal-plane area', short: 'The passive stage' },
  { id: 'lfi', kelvin: 20, label: 'the Low Frequency Instrument', short: 'LFI' },
  { id: 'fourK', kelvin: 4, label: 'the 4 K stage', short: 'The 4 K stage' },
  { id: 'hfi', kelvin: HFI_DETECTOR_K, label: 'the High Frequency Instrument detectors', short: 'HFI’s detectors' },
] as const

// ---- Wien's law: temperature and the brightest wavelength ----

/** The wavelength in millimetres at which a glow of the given temperature is brightest, lambda = b / T. */
export function peakWavelengthMm(kelvin: number): number {
  return (WIEN_B_M_K / kelvin) * 1000
}

/** The temperature in kelvin of a glow whose brightest wavelength is the given millimetres (the inverse). */
export function temperatureFromPeakMm(wavelengthMm: number): number {
  return WIEN_B_M_K / (wavelengthMm / 1000)
}

/** The frequency in GHz of a wave of the given wavelength in millimetres, f = c / lambda. */
export function frequencyGHzFromMm(wavelengthMm: number): number {
  return wavelengthToFrequencyHz(wavelengthMm / 1000) / 1e9
}

/** The frequency in GHz at which a glow is brightest when brightness is counted per unit frequency: 160 GHz for the afterglow. It is not the frequency of the wavelength peak (the same glow's wavelength peak, 1.06 mm, is 282 GHz): the two ways of counting give different peaks. */
export function peakFrequencyPerFrequencyGHz(kelvin: number): number {
  return (WIEN_FREQUENCY_HZ_PER_K * kelvin) / 1e9
}

export type PlanckBandPlace = 'shorter' | 'hfi' | 'between' | 'lfi' | 'longer'

/** Where a wavelength falls against Planck's two instruments (edges count as inside): shorter than HFI's range, inside HFI's, in the gap between the two, inside LFI's, or longer than LFI's. */
export function planckBandPlace(wavelengthMm: number): PlanckBandPlace {
  if (wavelengthMm < HFI_RANGE_MM.min) return 'shorter'
  if (wavelengthMm <= HFI_RANGE_MM.max) return 'hfi'
  if (wavelengthMm < LFI_RANGE_MM.min) return 'between'
  if (wavelengthMm <= LFI_RANGE_MM.max) return 'lfi'
  return 'longer'
}

// ---- The stretching ----

/** How many times hotter the glow was when it was set free than it is now (3,000 K against 2.725 K). The waves have grown by the same factor, so this is 1 + z; LAMBDA's "z ~ 1100". */
export function stretchFactor(releaseK: number = RELEASE_K, nowK: number = AFTERGLOW_K): number {
  return releaseK / nowK
}

// ---- The detector's own glow (this page's own illustration, not a detector-noise model) ----

/** hc / k in metre kelvin, worked out from the two exact constants (0.014388 m K). */
export function hcOverK(): number {
  return (PLANCK_H_J_S * SPEED_OF_LIGHT_M_S) / BOLTZMANN_J_K
}

/** Planck's law, in relative terms: a body at the given temperature, seen at the given wavelength, is brighter by this amount than the unit 1 / (e^(hc / lambda k T) - 1). Only ratios are used. */
function glowAt(kelvin: number, wavelengthMm: number): number {
  const x = hcOverK() / ((wavelengthMm / 1000) * kelvin)
  return 1 / Math.expm1(x)
}

/** How many times brighter a body at `bodyK` glows than the afterglow, at the given wavelength (Planck's law). 1 when the temperatures match; below 1 for a body colder than the sky. An illustration of why a detector
 * must be colder than what it measures; it says nothing about why exactly 0.1 K was needed (ESA: "to minimize sources of noise"). */
export function relativeGlow(bodyK: number, wavelengthMm: number, skyK: number = AFTERGLOW_K): number {
  return glowAt(bodyK, wavelengthMm) / glowAt(skyK, wavelengthMm)
}

/** The same, at the afterglow's own brightest wavelength (1.063 mm). */
export function relativeGlowAtPeak(bodyK: number, skyK: number = AFTERGLOW_K): number {
  return relativeGlow(bodyK, peakWavelengthMm(skyK), skyK)
}

/** The exponent hc / (lambda k T) in Planck's law for a body at `kelvin` seen at `wavelengthMm`: the glow is proportional to 1 / (e^x - 1). Used to show the worked sum. */
export function planckExponent(kelvin: number, wavelengthMm: number): number {
  return hcOverK() / ((wavelengthMm / 1000) * kelvin)
}

export interface StageGlowRow {
  id: string
  short: string
  kelvin: number
  /** The body's glow at the afterglow's brightest wavelength, as a multiple of the sky's (Planck's law). */
  times: number
}

/** The cooling stages, each with its glow at the afterglow's brightest wavelength compared with the sky's. This page's own illustration; it does not model detector noise. */
export function stageGlowRows(): StageGlowRow[] {
  return COOLING_STAGES.map((s) => ({ id: s.id, short: s.short, kelvin: s.kelvin, times: relativeGlowAtPeak(s.kelvin) }))
}

/** How many times colder a detector is than the sky (the sky's temperature divided by the detector's). */
export function timesColderThanSky(detectorK: number, skyK: number = AFTERGLOW_K): number {
  return skyK / detectorK
}

// ---- The tiny differences ----

/** The size in micro-kelvin of a fluctuation of one part in `parts`: the temperature divided by `parts`, times a million. ESA gives "1 part in 100,000"; the micro-kelvin figure is worked out here. */
export function fluctuationMicroK(kelvin: number = AFTERGLOW_K, parts: number = FLUCTUATION_PARTS): number {
  return (kelvin / parts) * 1e6
}

// ---- The two guesses ----

export type SkyChoiceId = 's0_03' | 's0_3' | 's3' | 's30' | 's300' | 's3000'
export type DetectorChoiceId = 'd0_01' | 'd0_1' | 'd1' | 'd10' | 'd100' | 'd300'

/** `factor` is the value itself (kelvin); the shared nearest-choice rule works on it. */
export const SKY_CHOICES: readonly { id: SkyChoiceId; factor: number; label: string }[] = [
  { id: 's0_03', factor: 0.03, label: 'About 0.03 K' },
  { id: 's0_3', factor: 0.3, label: 'About 0.3 K' },
  { id: 's3', factor: 3, label: 'About 3 K' },
  { id: 's30', factor: 30, label: 'About 30 K' },
  { id: 's300', factor: 300, label: 'About 300 K' },
  { id: 's3000', factor: 3000, label: 'About 3,000 K' },
]

export const DETECTOR_CHOICES: readonly { id: DetectorChoiceId; factor: number; label: string }[] = [
  { id: 'd0_01', factor: 0.01, label: 'About 0.01 K' },
  { id: 'd0_1', factor: 0.1, label: 'About 0.1 K' },
  { id: 'd1', factor: 1, label: 'About 1 K' },
  { id: 'd10', factor: 10, label: 'About 10 K' },
  { id: 'd100', factor: 100, label: 'About 100 K' },
  { id: 'd300', factor: 300, label: 'About 300 K' },
]

/** Where a sky guess is drawn on Picture 1's axis: the temperature itself, in kelvin. A guess has no size of its own, so this is only a marker. */
export function skyGuessK(id: SkyChoiceId): number {
  return SKY_CHOICES.find((c) => c.id === id)!.factor
}

/** Where a detector guess is drawn on Picture 2's axis: the temperature itself, in kelvin (only a marker). */
export function detectorGuessK(id: DetectorChoiceId): number {
  return DETECTOR_CHOICES.find((c) => c.id === id)!.factor
}

// ---- The real numbers, for Picture 1, Picture 2 and (later) the check-up ----

export interface PlanckNumbers {
  afterglowK: number
  peakWavelengthMm: number
  peakFrequencyGHz: number
  peakBandPlace: PlanckBandPlace
  releasePeakMicrometres: number
  stretch: number
  detectorK: number
  detectorTimesColder: number
  fluctuationMicroK: number
  skyChoice: SkyChoiceId
  detectorChoice: DetectorChoiceId
}

export function planckNumbers(): PlanckNumbers {
  const peak = peakWavelengthMm(AFTERGLOW_K)
  return {
    afterglowK: AFTERGLOW_K,
    peakWavelengthMm: peak,
    peakFrequencyGHz: frequencyGHzFromMm(peak),
    peakBandPlace: planckBandPlace(peak),
    releasePeakMicrometres: peakWavelengthMm(RELEASE_K) * 1000,
    stretch: stretchFactor(),
    detectorK: HFI_DETECTOR_K,
    detectorTimesColder: timesColderThanSky(HFI_DETECTOR_K),
    fluctuationMicroK: fluctuationMicroK(),
    skyChoice: nearestChoiceId(SKY_CHOICES, AFTERGLOW_K),
    detectorChoice: nearestChoiceId(DETECTOR_CHOICES, HFI_DETECTOR_K),
  }
}

export interface GuessMark<T extends string> {
  guess: T | null
  answer: T
  /** True when the guess is the choice nearest the real value. Used only by the tutor's explanation, never before it (CLAUDE.md §12). */
  matched: boolean
}

/** Each guess marked against the choice nearest to the real numbers. */
export function markGuesses(skyGuess: SkyChoiceId | null, detectorGuess: DetectorChoiceId | null): { sky: GuessMark<SkyChoiceId>; detector: GuessMark<DetectorChoiceId> } {
  const n = planckNumbers()
  return {
    sky: { guess: skyGuess, answer: n.skyChoice, matched: skyGuess === n.skyChoice },
    detector: { guess: detectorGuess, answer: n.detectorChoice, matched: detectorGuess === n.detectorChoice },
  }
}

// ---- Planck's technical facts, for the introduction's "Planck at a glance" table and "How Planck works" (build step 2) ----
// From ESA's Planck fact sheet (updated 1 September 2019), "Planck in a nutshell" (written before launch, in the future tense), the Instruments page (8 May 2008), "Last command sent to ESA's Planck space
// telescope", and the Planck Legacy Archive wiki ("The spacecraft", "The Planck mission", "Frequency Maps"), read 2026-12-21 through summarising tools (chapter-03-source-check.md). The pages differ in places; the
// choice made is noted beside each figure. None of these numbers gives either prediction's answer: the instruments' operating temperatures and the cooling stages are left out on purpose (CLAUDE.md §12).
export const PLANCK_TECH = {
  launchDate: '14 May 2009',
  rocket: 'Ariane 5 ECA',
  launchSite: 'Kourou, French Guiana',
  launchedWith: 'Herschel',
  distanceToL2MillionKm: 1.5, // fact sheet and "Planck in a nutshell"
  orbitAmplitudeKm: 400_000, // fact sheet: "average amplitude of about 400 000 km"
  heightM: 4.2,
  widthM: 4.2,
  massKg: 1900, // fact sheet: "about 1900 kg at launch" (the PLA wiki gives 1,912 kg; the same figure rounded)
  massKgPla: 1912,
  primaryMirrorM: { long: 1.9, short: 1.5 },
  apertureM: 1.5,
  lfi: { fromGHz: 27, toGHz: 77, fromMm: 11.1, toMm: 3.9, receivers: 22, bandsGHz: [30, 44, 70] },
  hfi: { fromGHz: 84, factSheetFromGHz: 83, toGHz: 1000, fromMm: 3.6, toMm: 0.3, bolometers: 52, bandsGHz: [100, 143, 217, 353, 545, 857] },
  threeShields: 3, // "three reflective thermal shields" (V-grooves)
  spinRpm: 1,
  stepArcmin: 2,
  stepEveryMinutes: 50,
  surveysBothInstruments: 5,
  surveysLfi: 8,
  surveysTarget: 2,
  firstSurveyDate: '13 August 2009',
  hfiCoolantOut: 'January 2012',
  lfiLastObservation: '3 October 2013',
  lfiSwitchedOff: '19 October 2013',
  finalCommand: '23 October 2013',
} as const

// ---- Part 2: the learner's trial values (the settings change the two drawings and nothing else) ----

/** The glow-temperature slider's range in kelvin, on a log scale: from a very cold body to a very hot one. Every value is the learner's own trial value, imagined for the question. */
export const GLOW_SLIDER_K = { min: 0.1, max: 10_000 } as const
/** The detector-temperature slider's range in kelvin, on a log scale: from colder than HFI's detectors to the warm end. */
export const DETECTOR_SLIDER_K = { min: 0.05, max: 300 } as const
/** The starting values of Part 2: the same glow and the same detector as in the two pictures above it. */
export const PART_TWO_DEFAULTS = { glowK: AFTERGLOW_K, detectorK: HFI_DETECTOR_K } as const

/** The jump buttons for the glow temperature: real cases from ESA's pages and the references used in Picture 1. */
export const GLOW_JUMPS: readonly { id: string; label: string; kelvin: number }[] = [
  { id: 'afterglow', label: 'The sky’s afterglow', kelvin: AFTERGLOW_K },
  { id: 'release', label: 'The glow when it was set free', kelvin: RELEASE_K },
  { id: 'person', label: 'A person', kelvin: PERSON_K },
]

export interface GlowReadout {
  peakWavelengthMm: number
  peakFrequencyGHz: number
  place: PlanckBandPlace
}

/** What a trial glow temperature gives: its brightest wavelength and frequency, and where that wavelength falls against Planck's two instruments. */
export function glowReadout(kelvin: number): GlowReadout {
  const peak = peakWavelengthMm(kelvin)
  return { peakWavelengthMm: peak, peakFrequencyGHz: frequencyGHzFromMm(peak), place: planckBandPlace(peak) }
}

export interface DetectorReadout {
  /** The trial body's glow at the afterglow's brightest wavelength, as a multiple of the sky's (Planck's law; this page's own illustration). */
  times: number
  /** The sky's temperature divided by the trial temperature: above 1 for a body colder than the sky. */
  timesColderThanSky: number
}

export function detectorReadout(kelvin: number): DetectorReadout {
  return { times: relativeGlowAtPeak(kelvin), timesColderThanSky: timesColderThanSky(kelvin) }
}

/** The brightness per unit wavelength of a body at `kelvin`, at `wavelengthMm`, divided by the sky's brightness at its own brightest wavelength: lambda^-5 / (e^x - 1), by Planck's law, in relative terms. The sky's
 * curve is 1 at its peak. Used only to draw Drawing B's curves; at one wavelength the ratio of two bodies is `relativeGlow`. */
export function relativeSpectrum(kelvin: number, wavelengthMm: number, skyK: number = AFTERGLOW_K): number {
  const brightness = (t: number, mm: number) => {
    const x = planckExponent(t, mm)
    if (x > 700) return 0
    return Math.pow(mm, -5) / Math.expm1(x)
  }
  return brightness(kelvin, wavelengthMm) / brightness(skyK, peakWavelengthMm(skyK))
}

// ---- Part 3: the check-up and the trial-values comparison ----

/** Fixsen 2009 (arXiv 0911.1955), abstract: "2.72548 +/- 0.00057 K" (COBE's FIRAS). Measured. */
export const FIXSEN_K = { value: 2.72548, uncertainty: 0.00057 } as const
/** The Planck Legacy Archive wiki ("HFI cryogenics"): the 0.1 K stage "stabilized ... at a temperature close to 101 mK". */
export const HFI_STAGE_PLA_K = 0.101
/** The same page: the dilution cooler ran 30.5 months, against a nominal 16. */
export const HFI_COOLDOWN_MONTHS = { actual: 30.5, nominal: 16 } as const
/** ESA's page says the waves "have grown ... to roughly 1 millimetre": a rounded figure, not a measurement to compare to the digit. */
export const ESA_ROUGH_PEAK_MM = 1

export interface CheckUpRow {
  id: 'usedVsFixsen' | 'esaVsFixsen' | 'peakVsEsa' | 'detectorVsSky' | 'detectorVsPla' | 'stretchVsLambda' | 'coolantLife'
  /** The number worked out here (or stated by one source). */
  value: number
  /** The number it is set beside. */
  reference: number
  /** The first against the second, in words: "the same", "more" or "less" (no cut-off). */
  comparison: Comparison
  /** value / reference. */
  ratio: number
}

/** Table 1's rows that set a number beside another number: each with "more", "less" or "the same" and the ratio. Every number is this module's. */
export function checkUp(): CheckUpRow[] {
  const n = planckNumbers()
  const row = (id: CheckUpRow['id'], value: number, reference: number): CheckUpRow => ({ id, value, reference, comparison: compareValues(value, reference), ratio: value / reference })
  return [
    row('usedVsFixsen', AFTERGLOW_K, FIXSEN_K.value),
    row('esaVsFixsen', ESA_AFTERGLOW_K, FIXSEN_K.value),
    row('peakVsEsa', n.peakWavelengthMm, ESA_ROUGH_PEAK_MM),
    row('detectorVsSky', HFI_DETECTOR_K, AFTERGLOW_K),
    row('detectorVsPla', HFI_DETECTOR_K, HFI_STAGE_PLA_K),
    row('stretchVsLambda', n.stretch, 1 + LAMBDA_REDSHIFT),
    row('coolantLife', HFI_COOLDOWN_MONTHS.actual, HFI_COOLDOWN_MONTHS.nominal),
  ]
}

/** True when two temperatures differ by less than a quoted uncertainty. A plain statement of how two figures stand to a stated error bar, not a cut-off for "close enough". */
export function differsLessThan(a: number, b: number, uncertainty: number): boolean {
  return Math.abs(a - b) < uncertainty
}

export interface PeakInHfi {
  place: PlanckBandPlace
  /** The afterglow's brightest wavelength as a multiple of the shortest and of the longest wavelength HFI looks at. */
  ratioToShortest: number
  ratioToLongest: number
}

export function peakInHfi(): PeakInHfi {
  const peak = peakWavelengthMm(AFTERGLOW_K)
  return { place: planckBandPlace(peak), ratioToShortest: peak / HFI_RANGE_MM.min, ratioToLongest: peak / HFI_RANGE_MM.max }
}

export interface TrialValue {
  value: number
  /** The starting value, the one the pictures above use. */
  start: number
  comparison: Comparison
  ratio: number
}

export interface TrialComparison {
  glowK: TrialValue
  peakMm: TrialValue
  place: PlanckBandPlace
  startPlace: PlanckBandPlace
  detectorK: TrialValue
  glow: TrialValue
  colder: TrialValue
  /** True when both settings are on their starting values, so that every row reads "the same". */
  allStart: boolean
}

/** Table 2 (it follows the learner's trial values): each trial number beside its starting value, with "more", "less" or "the same". At the starting values every row reads "the same". */
export function trialComparison(glowK: number, detectorK: number): TrialComparison {
  const g = glowReadout(glowK)
  const g0 = glowReadout(PART_TWO_DEFAULTS.glowK)
  const d = detectorReadout(detectorK)
  const d0 = detectorReadout(PART_TWO_DEFAULTS.detectorK)
  const v = (value: number, start: number): TrialValue => ({ value, start, comparison: compareValues(value, start), ratio: value / start })
  const glowKV = v(glowK, PART_TWO_DEFAULTS.glowK)
  const detectorKV = v(detectorK, PART_TWO_DEFAULTS.detectorK)
  return {
    glowK: glowKV,
    peakMm: v(g.peakWavelengthMm, g0.peakWavelengthMm),
    place: g.place,
    startPlace: g0.place,
    detectorK: detectorKV,
    glow: v(d.times, d0.times),
    colder: v(d.timesColderThanSky, d0.timesColderThanSky),
    allStart: glowKV.comparison === 'the same' && detectorKV.comparison === 'the same',
  }
}

// ---- The field guide's facts (build step 7), shown after the tutor's explanation ----
// From ESA Education's "Blackbody radiation" (updated 1 September 2019), NASA GSFC's "Radiation Laws", ESA's "Sophisticated spacecraft", "Coolest spacecraft ever in orbit around L2", the fact sheet, the Planck Legacy Archive
// wiki's "HFI cryogenics", ESA's "Planck reveals an almost perfect Universe" (21 March 2013, read raw 2026-12-21) and the two Planck 2018 papers (arXiv 1807.06209 and 1807.06205), read 2026-12-21. The pages differ in places; each
// figure says which page it is from. Nothing here is used before the tutor's explanation.

/** The jump buttons of the first try-it: real glows whose pages say what kind of light they give off (only where a page does), and the page's own references. */
export const GLOW_EXAMPLES: readonly { id: string; label: string; kelvin: number; says: string | null }[] = [
  { id: 'hottest', label: 'The hottest stars', kelvin: 10_000, says: 'ESA Education: stars of 10,000 K or more give off most of their light at ultraviolet wavelengths.' },
  { id: 'sun', label: 'The Sun', kelvin: 6000, says: 'ESA Education: the Sun, at about 6,000 K, glows mostly at visible wavelengths.' },
  { id: 'release', label: 'The afterglow when it was set free', kelvin: RELEASE_K, says: 'ESA: the glow had cooled to “around 3000 Kelvin” after about 380,000 years. No page read says what kind of light its brightest waves were.' },
  { id: 'person', label: 'A person', kelvin: PERSON_K, says: null },
  { id: 'afterglow', label: 'The sky’s afterglow today', kelvin: AFTERGLOW_K, says: null },
]

/** The cooling chain, warm to cold, for the second try-it: each stage's temperature and what a page says about it. `heatSensor` is false for LFI, whose receivers are radio receivers, so that the glow comparison does not apply to it. */
export const COOLING_CHAIN: readonly { id: string; label: string; kelvin: number; says: string; source: string; heatSensor: boolean }[] = [
  { id: 'warm', label: 'The warm end', kelvin: 300, says: 'ESA gives “an astounding 300 K” as the span between the warm and the cold ends of the spacecraft, so the warm end is about 300 K, rounded.', source: 'ESA, “Sophisticated spacecraft”', heatSensor: false },
  { id: 'passive', label: 'The shields and the shade (passive cooling)', kelvin: 50, says: 'The shields send the base’s heat out to space. ESA gives the telescope and focal-plane area as “about −223 °C (or 50 K)”; another ESA page says about −230 °C; the Planck wiki measured the mirror at 35.9 K and the baffle at 42.3 K.', source: 'ESA, “Sophisticated spacecraft” and “Coolest spacecraft ever in orbit around L2”; Planck Legacy Archive wiki', heatSensor: false },
  { id: 'lfi', label: 'LFI, the Low Frequency Instrument', kelvin: 20, says: 'ESA gives LFI as “operated at 20K”. Its receivers are radio receivers, not heat sensors, and no page read says how they cope with their own glow.', source: 'ESA Planck fact sheet', heatSensor: false },
  { id: 'fourK', label: 'The 4 K stage', kelvin: 4, says: 'It “produces a temperature of 4K for the HFI 4K stage and optics and the precooling of the dilution gases”; the wiki gives the stage as operated at 4.81 K.', source: 'Planck Legacy Archive wiki, “HFI cryogenics”', heatSensor: false },
  { id: 'plate', label: 'The intermediate optical plate', kelvin: 1.4, says: 'The dilution cooler also cools this plate, which is inside HFI, to 1.4 K.', source: 'Planck Legacy Archive wiki, “HFI cryogenics”', heatSensor: false },
  { id: 'hfi', label: 'HFI’s detectors (the bolometers)', kelvin: HFI_DETECTOR_K, says: 'ESA: “operated at 0.1K”. The wiki’s dilution cooler, which dilutes one kind of helium into another, holds the stage close to 101 mK. The Planck US Data Center says they “must be cooled and operated at 0.1 Kelvin in order to minimize sources of noise”.', source: 'ESA fact sheet; Planck Legacy Archive wiki; Planck US Data Center', heatSensor: true },
]

export const PLANCK_RESULTS = {
  // ESA, "Planck reveals an almost perfect Universe", 21 March 2013 (read raw 2026-12-21).
  y2013: { date: '21 March 2013', ageBillionYears: 13.82, hubbleKmSMpc: 67.15, normalMatterPercent: 4.9, darkMatterPercent: 26.8 },
  // Planck 2018 results VI, arXiv 1807.06209 (v4, 9 August 2021), A&A 641, A6 (2020), abstract.
  y2018: { hubbleKmSMpc: 67.4, hubbleError: 0.5, matterDensity: 0.315, matterError: 0.007, sigma8: 0.811, sigma8Error: 0.006 },
} as const
