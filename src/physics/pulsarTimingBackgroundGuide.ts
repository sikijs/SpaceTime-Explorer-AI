// Cosmic Horizons, Experiment 22 in the specification's numbering (the learner's 21): the data behind the field guide shown after the tutor.
// Wording: docs/audit/cosmic-horizons/22-reaudit-draft-wording.md (owner's "all defaults", 2026-12-11). The papers below were read as full text by a research agent on
// 2026-12-11 (NANOGrav 15-year, EPTA DR2, PPTA DR3, CPTA DR1, the MeerKAT first search and the five-array search, version 4); the later items were read through page summaries only.

import { EXAMPLE_PAIR, METRES_PER_PARSEC, NANOGRAV_15_YEAR, exampleTimingShiftSeconds, lowestFrequencyHz, orbitalPeriodSeconds } from './pulsarTimingBackground'

export const SECONDS_PER_YEAR = 365.25 * 24 * 3600

// The worked sum of section 3: our own rough estimate, delta t = h / (2 pi f), for the published strength at 1 per year. Not from any paper.
export interface ShiftSum {
  strain: number
  frequencyHz: number
  twoPiF: number
  shiftSeconds: number
  shiftNanoseconds: number
  epta: { lessThanNanoseconds: number } // the EPTA press release: "less than 100 nanoseconds" (a different quantity: the total scatter)
}
export function shiftWorkedSum(): ShiftSum {
  const shiftSeconds = exampleTimingShiftSeconds()
  const frequencyHz = NANOGRAV_15_YEAR.referenceFrequencyHz
  return { strain: NANOGRAV_15_YEAR.strain, frequencyHz, twoPiF: 2 * Math.PI * frequencyHz, shiftSeconds, shiftNanoseconds: shiftSeconds * 1e9, epta: { lessThanNanoseconds: 100 } }
}

export interface StrengthRow {
  array: string
  value: string // as the paper states it, at 1 per year, in units of 10^-15 unless said otherwise
  how: string
}
// The strength of the background as each paper states it, at a reference frequency of 1 per year.
export const STRENGTH_ROWS: StrengthRow[] = [
  { array: 'NANOGrav', value: '2.4 (+0.7, −0.6) (90 percent), index 13/3; 6.4 (+4.2, −2.7) if the index is free', how: 'NANOGrav 15-year paper, read in full' },
  { array: 'EPTA', value: '2.5 ± 0.7, index 13/3', how: 'EPTA DR2 paper, read in full' },
  { array: 'PPTA', value: '2.04 (+0.25, −0.22) at index −2/3; 3.1 (+1.3, −0.9) if free', how: 'PPTA DR3 paper, read in full' },
  { array: 'MeerKAT', value: '4.8 (+0.8, −0.9) at index −2/3; 7.5 at index −0.26', how: 'MeerKAT first-search paper, read in full' },
  { array: 'Fermi gamma-ray array', value: 'an upper limit: below 3.72', how: 'arXiv:2611.35404, page summary only' },
]

export interface PulsarCountRow {
  array: string
  pulsars: string
  span: string
}
export const PULSAR_COUNTS: PulsarCountRow[] = [
  { array: 'NANOGrav', pulsars: '67 used (68 observed)', span: '16.03 years, called “15-year” because no single pulsar exceeds 16' },
  { array: 'EPTA with InPTA', pulsars: '25', span: '24.7 years (the 10.3-year subset gives the 3 sigma)' },
  { array: 'PPTA', pulsars: '30 (of 32)', span: '18 years' },
  { array: 'CPTA', pulsars: '57', span: '3.4 years' },
  { array: 'MeerKAT', pulsars: '83', span: '4.5 years' },
  { array: 'Five arrays combined', pulsars: '121', span: 'the arrays’ own spans, 3 to 25 years' },
]

export interface TimelineRow {
  when: string
  what: string
  how: string
}
export const GUIDE_TIMELINE: TimelineRow[] = [
  { when: 'June 2023', what: 'NANOGrav, the EPTA with the InPTA, the PPTA and the CPTA each report signs of a background (2 to 4.6 sigma).', how: 'The four papers, read in full; the LIGO Caltech and NANOGrav press pages, read in full.' },
  { when: 'December 2024', what: 'The MeerKAT array reports a first search: about 3.2 to 3.4 sigma in 4.5 years, with a higher strength.', how: 'The MeerKAT paper, read in full.' },
  { when: 'December 2025', what: 'A search merging the data of five arrays (121 pulsars) finds more evidence but “remains below the conventional 5σ threshold”.', how: 'The five-array paper, read in full.' },
  { when: 'October 2026', what: 'One team argues that the usual statistical settings inflate the strength by more than 2 sigma.', how: 'Abstract through a page summary only; one paper.' },
  { when: '6 December 2026', what: 'Version 4 of the five-array paper: 4.8 sigma for one method, 4.0 and 3.9 for two others, a Bayes factor of about 28,000.', how: 'The paper, read in full. It is not yet in a journal as far as its arXiv page shows.' },
]

// Section 7 (added 2026-12-12, owner-approved wording in 22-reaudit-draft-wording.md, section 10): a real pair that is too wide to hum. NASA's release of 9 Dec 2026
// (read as page text 2026-12-12): MG B2016+112, "only 570 light-years apart", "each have at least ten million times the mass of the Sun", "not bound to each other by gravity yet",
// bound only "much less than 100 light-years" apart, and the inward spiral "may take about two billion years". The orbit below is for a pair that is NOT yet orbiting (NASA's words), so it
// is a "suppose they were" sum with this page's own formula, T = 2 pi sqrt(a^3 / (G M)).
export const LIGHT_YEAR_IN_METRES = 9.4607304725808e15
export const WIDE_PAIR = { separationLightYears: 570, massEachSolar: 1e7, universeAgeBillionYears: 2, spiralInwardBillionYears: 2, boundBelowLightYears: 100 } as const

export interface WidePairSum {
  separationLightYears: number
  separationPc: number
  massEachSolar: number
  orbitYears: number
  waveCycleYears: number
  waveFrequencyHz: number
  lowestArrayFrequencyHz: number
  belowLowestByFactor: number
  heavierMassEachSolar: number
  heavierWaveFrequencyHz: number
  heavierBelowLowestByFactor: number
  exampleSeparationPc: number
  separationOverExample: number
  exampleOrbitYears: number
  exampleWaveCycleYears: number
}

export function widePairSum(massEachSolar: number = WIDE_PAIR.massEachSolar): WidePairSum {
  const separationPc = (WIDE_PAIR.separationLightYears * LIGHT_YEAR_IN_METRES) / METRES_PER_PARSEC
  const orbit = (m: number) => orbitalPeriodSeconds(m, m, separationPc)
  const lowest = lowestFrequencyHz()
  const period = orbit(massEachSolar)
  const heavier = EXAMPLE_PAIR.massSolar
  const heavierPeriod = orbit(heavier)
  const examplePeriod = orbitalPeriodSeconds(EXAMPLE_PAIR.massSolar, EXAMPLE_PAIR.massSolar, EXAMPLE_PAIR.separationPc)
  // The gravitational wave goes through one cycle in half an orbit, so its frequency is twice the orbital one.
  const waveHz = 2 / period
  const heavierHz = 2 / heavierPeriod
  return {
    separationLightYears: WIDE_PAIR.separationLightYears,
    separationPc,
    massEachSolar,
    orbitYears: period / SECONDS_PER_YEAR,
    waveCycleYears: period / 2 / SECONDS_PER_YEAR,
    waveFrequencyHz: waveHz,
    lowestArrayFrequencyHz: lowest,
    belowLowestByFactor: lowest / waveHz,
    heavierMassEachSolar: heavier,
    heavierWaveFrequencyHz: heavierHz,
    heavierBelowLowestByFactor: lowest / heavierHz,
    exampleSeparationPc: EXAMPLE_PAIR.separationPc,
    separationOverExample: separationPc / EXAMPLE_PAIR.separationPc,
    exampleOrbitYears: examplePeriod / SECONDS_PER_YEAR,
    exampleWaveCycleYears: examplePeriod / 2 / SECONDS_PER_YEAR,
  }
}
