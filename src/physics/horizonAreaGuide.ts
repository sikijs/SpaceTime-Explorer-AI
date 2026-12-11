// Cosmic Horizons, Experiment 18 in the specification's numbering (the learner's 17), re-audit (2026-12-11): the data for the field guide shown after the tutor's explanation.
// Draft wording: docs/audit/cosmic-horizons/18-reaudit-field-guide-draft.md (owner's "all defaults", 2026-12-11). No new physics: the picker's rows are horizonAreaLaw.ts's own
// areaSteps for the published masses and spins; the sigma figures and the boson-star figure are published numbers written down here; the timeline is a sourced list. Sources read on
// 2026-12-11: the area-law paper as raw arXiv HTML; LIGO Caltech's news release as raw page text; the 2026 papers as abstracts or search summaries.

import { areaPicture, areaSteps, GW250114, pressAreaChange } from './horizonAreaLaw'
import type { AreaSteps } from './horizonAreaLaw'

// Published confidence figures (the paper, raw HTML, 2026-12-11; Prasad and Vangstein and Moore: abstracts).
export const AREA_LAW_CONFIDENCE = {
  mainSigma: 4.4, // A_f > A_i at the reference cut
  everyCutAtLeastSigma: 3.4, // for all cuts later than -250 tM
  independentSigma: 4.61, // Prasad, arXiv:2603.05835
  pressPercent: 99.999, // LIGO's press pages
  bosonStarPercent: 92, // Vangstein and Moore, arXiv:2610.36162
  tailWarningSigma: 4, // the paper warns that tails beyond about 4 sigma are unreliable
}

export interface PickerRow {
  id: 'first' | 'second' | 'merged'
  label: string
  steps: AreaSteps
}

// The three black holes of GW250114: the two before (no initial spin, the page's own simplification) and the one after.
export function areaPickerRows(): PickerRow[] {
  return [
    { id: 'first', label: 'The first black hole, before', steps: areaSteps(GW250114.massesSolar[0], 0) },
    { id: 'second', label: 'The second black hole, before', steps: areaSteps(GW250114.massesSolar[1], 0) },
    { id: 'merged', label: 'The merged black hole, after', steps: areaSteps(GW250114.finalMassSolar, GW250114.finalSpin) },
  ]
}

export function pickerTotals(): { beforeKm2: number; afterKm2: number; ratio: number; spinsLowerBeforeByPercent: number } {
  const rows = areaPickerRows()
  const beforeKm2 = rows[0].steps.areaKm2 + rows[1].steps.areaKm2
  const afterKm2 = rows[2].steps.areaKm2
  return { beforeKm2, afterKm2, ratio: afterKm2 / beforeKm2, spinsLowerBeforeByPercent: areaPicture().spinsLowerBeforeByPercent }
}

// 400,000 / 240,000, the press figures' ratio.
export function roundedPressRatio(): number {
  return pressAreaChange().ratio
}

export interface FieldTimelineEntry {
  sortKey: string
  when: string
  what: string
  source: string
  readHow: string
}

export const AREA_LAW_TIMELINE: readonly FieldTimelineEntry[] = [
  { sortKey: '1971', when: '1971', what: 'Stephen Hawking proves that, in general relativity and under three conditions, the total horizon area of black holes can never decrease.', source: 'this page’s account; the paper’s statement of the conditions', readHow: 'paper (raw)' },
  { sortKey: '2015-09', when: 'September 2015', what: 'LIGO’s first-ever detection of gravitational waves, GW150914.', source: 'LIGO Caltech news, 10 September 2025', readHow: 'page (raw)' },
  { sortKey: '2021', when: '2021', what: 'The first area-law test, on GW150914: about 95 percent confidence.', source: 'the LIGO release (it compares 95 with 99.999 percent)', readHow: 'page (raw)' },
  { sortKey: '2025-01-14', when: '14 January 2025', what: 'GW250114 is recorded.', source: 'the paper; LIGO', readHow: 'paper (raw)' },
  { sortKey: '2025-09-09', when: '9 and 10 September 2025', what: 'The paper is posted (9 September) and published in Physical Review Letters (10 September); LIGO, Caltech, MIT and Cornell announce it.', source: 'arXiv:2509.08054; the news pages', readHow: 'paper and page (raw)' },
  { sortKey: '2026-03', when: 'March 2026', what: 'An independent re-analysis gets 4.61 sigma.', source: 'Prasad, arXiv:2603.05835', readHow: 'abstract' },
  { sortKey: '2026-05-26', when: '26 May 2026', what: 'The GWTC-5.0 catalogue is released; GW250114 is still its clearest event.', source: 'the source re-check', readHow: 'search summary; not read' },
  { sortKey: '2026-10-26', when: '26 October 2026', what: 'Boson stars can pass an area-law test to about 92 percent, so the test depends on a model.', source: 'Vangstein and Moore, arXiv:2610.36162', readHow: 'abstract (raw)' },
]
