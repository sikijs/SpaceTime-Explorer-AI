// Cosmic Horizons, Experiment 20 in the specification's numbering (the learner's 19), re-audit (2026-12-11): the data for the field guide shown after the tutor's explanation.
// Draft wording: docs/audit/cosmic-horizons/20-reaudit-draft-wording.md (owner's "all defaults", 2026-12-11). No new physics: the climb picker's rows are heaviestMerger.ts's own
// trial() for the page's four starting masses; the figures are published numbers written down here with their sources; the timeline is a sourced list. Read on 2026-12-11:
// arXiv:2507.08219 (all three versions), arXiv:2508.18083 and arXiv:2510.14363 as raw HTML; Tong, Fishbach and Thrane's Nature abstract; the 2026 lensing and origin papers as abstracts and
// conclusions (see docs/audit/cosmic-horizons/20-reaudit-source-recheck.md). LIGO's summary and detection pages (ligo.org) refuse script fetches and were read through a summarising tool only.

import { GAP_MEASURED_LOW_SOLAR, GAP_THEORY_SOLAR, GW231123, MASS_CHOICES_SOLAR, ORIGIN_FIGURES, trial } from './heaviestMerger'
import type { Trial } from './heaviestMerger'

// The discovery paper's version 1 and version 3 (published, ApJL 993, L25): the numbers the page used before the re-audit and the ones it uses now.
export const VERSION_ROWS: ReadonlyArray<{ what: string; v1: string; v3: string }> = [
  { what: 'The lighter black hole (Suns)', v1: '103 (+20, −52)', v3: `${GW231123.masses[1].value} (+${GW231123.masses[1].plus}, −${GW231123.masses[1].minus})` },
  { what: 'The black hole they made (Suns)', v1: '225 (+26, −43)', v3: `${GW231123.finalBestFitSolar} (+28, −42)` },
  { what: 'Chance that the heavier one lies in the gap', v1: '26 percent', v3: `${GW231123.heavierInGapPercent} percent` },
  { what: 'Redshift', v1: '0.39', v3: `${GW231123.redshift.value.toFixed(2)}` },
  { what: 'Signal-to-noise ratio', v1: '22.5', v3: `${GW231123.signalToNoise}` },
]

// Three different statements of the gap's lower edge, from three different kinds of source.
export function gapEdgeRows(): Array<{ source: string; kind: string; lowSolar: string }> {
  return [
    { source: 'Theory, as the discovery paper and LIGO’s summary state it', kind: 'a prediction from how stars explode', lowSolar: `about ${GAP_THEORY_SOLAR.low} (to ${GAP_THEORY_SOLAR.high})` },
    { source: 'LIGO’s own catalogue (population) paper', kind: 'a prediction quoted from earlier work', lowSolar: 'about 45 to 50' },
    { source: 'Tong, Fishbach and Thrane, Nature, 1 April 2026', kind: 'a measurement from the fourth catalogue’s black holes, one model', lowSolar: `${GAP_MEASURED_LOW_SOLAR.value} (+${GAP_MEASURED_LOW_SOLAR.plus}, −${GAP_MEASURED_LOW_SOLAR.minus})` },
  ]
}

export const GUIDE_FIGURES = {
  heavierInGapPercent: GW231123.heavierInGapPercent,
  heavierAboveGapPercent: 72, // paper, version 3
  lighterInGapPercent: GW231123.lighterInGapPercent,
  hierarchicalPercentOneModel: ORIGIN_FIGURES.hierarchicalClusterChancePercent,
  hierarchicalBelowPercentOtherModel: ORIGIN_FIGURES.hierarchicalOtherModelBelowPercent,
  lensingLaterSigma: ORIGIN_FIGURES.lensingLaterSigma,
  lensingDingoBelowSigma: ORIGIN_FIGURES.lensingDingoBelowSigma,
  spinCalibratedUpTo: 0.8, // the paper: no waveform model is calibrated to precessing binaries with spins above 0.8
}

export interface ClimbPickerRow {
  startSolar: number
  trial: Trial
}

// The page's own climb (merge, lose a share, merge again) for each of the four starting masses, four rounds, read from trial().
export function climbPickerRows(rounds = 4): ClimbPickerRow[] {
  return MASS_CHOICES_SOLAR.map((startSolar) => ({ startSolar, trial: trial(startSolar, rounds) }))
}

export interface GuideTimelineEntry {
  sortKey: string
  when: string
  what: string
  source: string
  readHow: string
}

export const GUIDE_TIMELINE: readonly GuideTimelineEntry[] = [
  { sortKey: '2023-11-23', when: '23 November 2023', what: 'GW231123 is recorded by the two LIGO detectors; it lasts about a tenth of a second.', source: 'arXiv:2507.08219', readHow: 'paper (raw)' },
  { sortKey: '2025-07-14', when: '14 to 15 July 2025', what: 'LIGO, Virgo and KAGRA announce the merger, with a plain news release; the paper is posted on 10 July.', source: 'LIGO and Caltech news; arXiv', readHow: 'page (raw); paper (raw)' },
  { sortKey: '2025-10-27', when: '27 October 2025', what: 'The discovery paper is published in the Astrophysical Journal Letters (993, L25). Its version of 10 November 2025 moves some numbers slightly (101 rather than 103 Suns for the lighter black hole).', source: 'arXiv:2507.08219, the journal page', readHow: 'paper, all three versions (raw)' },
  { sortKey: '2026-04-01', when: '1 April 2026', what: 'Tong, Fishbach and Thrane publish in Nature a measurement of the gap’s lower edge near 44 Suns in the fourth catalogue’s black holes.', source: 'Nature; arXiv:2509.04151', readHow: 'abstract (raw)' },
  { sortKey: '2026-08-25', when: '25 August 2026', what: 'The paper arguing that GW231123 may be a lensed merger is published in the Astrophysical Journal Letters (1008, L12).', source: 'the journal page', readHow: 'page and abstract (raw)' },
  { sortKey: '2026-11-23', when: '23 November 2026', what: 'A re-analysis puts the case for lensing at 3.96 sigma and calls it insufficient for a claim (not yet published).', source: 'arXiv:2611.31389', readHow: 'abstract and conclusion (raw)' },
]
