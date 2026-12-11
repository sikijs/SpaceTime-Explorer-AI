// Cosmic Horizons, Experiment 19 in the specification's numbering (the learner's 18), re-audit (2026-12-11): the data for the field guide shown after the tutor's explanation.
// Draft wording: docs/audit/cosmic-horizons/19-reaudit-draft-wording.md (owner's "all defaults", 2026-12-11). No new physics: the picker's rows are blackHoleRingdown.ts's own
// ringing() for three masses at GW250114's spin; the published figures and the timeline are written down here with the source and how it was read. Sources read on 2026-12-11 (the PRL abstract page in a browser, the same day):
// arXiv:2509.08099 and arXiv:2605.03576 (both versions) as raw HTML; Berti, Cardoso and Will's Table 8 as raw HTML; LIGO Caltech's news release as raw page text; the later
// 2026 papers as abstracts only (see docs/audit/cosmic-horizons/19-reaudit-source-recheck.md).

import { GW250114_RINGDOWN, SECOND_TONE_SIGNIFICANCE, detectedDampingTimeMs, detectedFrequencyHz, dimensionlessPitch, gw250114Ringing, lightCrossingTimeS, ringing } from './blackHoleRingdown'
import type { Ringing } from './blackHoleRingdown'

// Published figures (raw text, 2026-12-11).
export const RINGDOWN_CONFIDENCE = {
  // Berti, Cardoso and Will (gr-qc/0512160), Table 8, row (2, 2, 0): the largest error of the fit over spin 0 to 0.99.
  fitMaxErrorPitchPercent: 1.85,
  fitMaxErrorQualityPercent: 0.88,
  // The LIGO, Virgo and KAGRA paper (arXiv:2509.08099): the second tone is non-zero at 3.5 sigma at 6 tM, and above 3 sigma until 9 tM.
  secondToneSigma: 3.5,
  secondToneStartTM: 6,
  secondToneAboveThreeSigmaUntilTM: 9,
  // The paper's own redshifted time scale G Mf (1 + z) / c^3, in ms.
  paperTMfMs: 0.337,
  // The re-analysis, both versions (arXiv:2605.03576).
  secondToneEarlierVersion1Percent: 82.5,
  secondToneEarlierPercent: SECOND_TONE_SIGNIFICANCE.earlierPercent,
  secondToneLaterPercent: SECOND_TONE_SIGNIFICANCE.laterPercent,
}

export interface RingdownPickerRow {
  id: 'gw250114' | 'lighter' | 'heavier'
  label: string
  ringing: Ringing
  lightCrossingTimeMs: number
  dimensionlessPitch: number
  detectedFrequencyHz: number
  detectedDampingTimeMs: number
}

// GW250114's remnant, and a lighter and a heavier black hole of the same spin (the page's own formula).
export function ringdownPickerRows(): RingdownPickerRow[] {
  const spin = GW250114_RINGDOWN.finalSpin
  const make = (id: RingdownPickerRow['id'], label: string, mass: number): RingdownPickerRow => {
    const r = ringing(mass, spin)
    return {
      id,
      label,
      ringing: r,
      lightCrossingTimeMs: lightCrossingTimeS(mass) * 1000,
      dimensionlessPitch: dimensionlessPitch(spin),
      detectedFrequencyHz: detectedFrequencyHz(r.frequencyHz),
      detectedDampingTimeMs: detectedDampingTimeMs(r.dampingTimeMs),
    }
  }
  return [
    make('gw250114', 'The black hole GW250114 made', GW250114_RINGDOWN.finalMassSolar),
    make('lighter', 'A lighter one, 10 Suns', 10),
    make('heavier', 'A heavier one, 100 Suns', 100),
  ]
}

// The same ringing in the black hole's own frame and at the detectors, and the two second-tone figures of the two versions.
export function ringdownSourcesDiffer(): { ownFrameHz: number; detectorHz: number; ratio: number; earlierV1: number; earlierV2: number } {
  const g = gw250114Ringing()
  return {
    ownFrameHz: g.frequencyHz,
    detectorHz: g.detectedFrequencyHz,
    ratio: g.frequencyHz / g.detectedFrequencyHz,
    earlierV1: RINGDOWN_CONFIDENCE.secondToneEarlierVersion1Percent,
    earlierV2: RINGDOWN_CONFIDENCE.secondToneEarlierPercent,
  }
}

export interface RingdownTimelineEntry {
  sortKey: string
  when: string
  what: string
  source: string
  readHow: string
}

export const RINGDOWN_TIMELINE: readonly RingdownTimelineEntry[] = [
  { sortKey: '1972', when: '1972', what: 'Teukolsky’s equations give the ringing of a spinning black hole, the “math models” LIGO’s release says the ringdown was checked against.', source: 'LIGO Caltech news, 10 September 2025', readHow: 'page (raw)' },
  { sortKey: '2006', when: '2006', what: 'Berti, Cardoso and Will publish the fit this page uses for the pitch and the fade (Table 8).', source: 'gr-qc/0512160', readHow: 'table (raw)' },
  { sortKey: '2025-01-14', when: '14 January 2025', what: 'GW250114 is recorded.', source: 'the LIGO, Virgo and KAGRA papers; LIGO', readHow: 'paper (raw)' },
  { sortKey: '2025-09-09', when: '9 and 10 September 2025', what: 'The spectroscopy paper is posted, and LIGO, Caltech and others announce that two distinct tones were picked out of the ringdown.', source: 'arXiv:2509.08099; LIGO Caltech news', readHow: 'paper (raw); page (raw)' },
  { sortKey: '2026-01-29', when: '29 January 2026', what: 'The spectroscopy paper is published in Physical Review Letters 136, 041403 (open access, an Editors’ Suggestion, featured in Physics). Only its abstract page was read; the full published text was not read.', source: 'the journal’s abstract page', readHow: 'page (raw, in a browser)' },
  { sortKey: '2026-05-05', when: '5 May 2026', what: 'An independent re-analysis of the ringing (orthonormal modes) is posted; revised on 28 August 2026, when the earlier figure changes from 82.5 to 86.2 percent, and published in Physical Review D.', source: 'arXiv:2605.03576, both versions', readHow: 'full text (raw)' },
  { sortKey: '2026-10-07', when: '7 October 2026', what: 'A second independent analysis (RingCWB) finds the main tone consistent with the prediction.', source: 'arXiv:2610.09503', readHow: 'abstract' },
  { sortKey: '2026-11-19', when: '19 November 2026', what: 'A paper argues that a second tone fitted very near the peak may not be a free ringing at all, because the falling-in matter drives the space outside.', source: 'arXiv:2611.26591', readHow: 'abstract' },
]
