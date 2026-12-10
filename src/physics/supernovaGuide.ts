// Cosmic Horizons, Experiment 13, re-audit (2026-12-10): the data for the field guide shown after the tutor's explanation. Draft wording:
// docs/audit/cosmic-horizons/13-reaudit-draft-wording.md, section 5 (owner's "all defaults" approved the outline). No new physics: this file lists the progenitor-mass
// claims (from catchingASupernova.ts) with how each was read, and a sourced timeline. Pages were read on 2026-12-10 (arXiv abstracts as text; other pages through a
// summarising tool or in a browser).

import { massEstimates, MASS_2026 } from './catchingASupernova'

export type HowRead = 'abstract read' | 'seen in a summary only'
export interface MassPickerRow {
  id: string
  who: string
  year: number
  lowSolar: number
  highSolar: number
  method: string
  howRead: HowRead
  note?: string
}

// The estimates the page draws in Picture 1 were read as follows (catchingASupernova.ts comments): Pledger and Shara, Niu and Soraisam as abstracts; Kilpatrick as an abstract
// (about 11); Van Dyk, Jencson and Qin only in a summary of a third paper.
const READ_AS_ABSTRACT = ['Pledger and Shara', 'Kilpatrick and others', 'Niu and others', 'Soraisam and others']

export function massPickerRows(): MassPickerRow[] {
  const rows: MassPickerRow[] = massEstimates().map((e) => ({
    id: e.who,
    who: e.who,
    year: e.year,
    lowSolar: e.lowSolar,
    highSolar: e.highSolar,
    method: e.method,
    howRead: READ_AS_ABSTRACT.includes(e.who) ? 'abstract read' : 'seen in a summary only',
  }))
  rows.push(
    {
      id: 'dust2026light',
      who: 'The 2026 dust study (A&A): modelling the explosion’s light',
      year: 2026,
      lowSolar: MASS_2026.lightCurveRangeSolar[0],
      highSolar: MASS_2026.lightCurveRangeSolar[1],
      method: 'modelling how the explosion’s brightness rose and fell',
      howRead: 'seen in a summary only',
      note: `It also says dust round the star could make masses worked out from the star’s brightness too low by about ${MASS_2026.dustBiasSolar} Suns.`,
    },
    {
      id: 'dust2026spectra',
      who: 'The 2026 dust study (A&A): the later spectra',
      year: 2026,
      lowSolar: MASS_2026.spectraRangeSolar[0],
      highSolar: MASS_2026.spectraRangeSolar[1],
      method: 'the light of the gas, months after the explosion',
      howRead: 'seen in a summary only',
      note: 'The same study; the two methods disagree with each other.',
    },
  )
  return rows
}

export function massPickerExtent(): { lowSolar: number; highSolar: number } {
  const rows = massPickerRows()
  return { lowSolar: Math.min(...rows.map((r) => r.lowSolar)), highSolar: Math.max(...rows.map((r) => r.highSolar)) }
}

export type TimelineStatus = 'happened' | 'not yet'
export interface SupernovaTimelineEntry {
  date: string
  what: string
  source: string
  status: TimelineStatus
}

// The field guide's timeline, oldest first. Every entry names its source.
export const SUPERNOVA_TIMELINE: SupernovaTimelineEntry[] = [
  { date: '18 May 2023', what: 'The star explodes in Messier 101, the Pinwheel Galaxy.', source: 'Jacobson-Galán 2025, arXiv:2507.08078 (abstract)', status: 'happened' },
  { date: '19 May 2023', what: 'The Japanese amateur astronomer Kōichi Itagaki finds the supernova. It is the closest in about ten years.', source: 'this page’s specification; the review above', status: 'happened' },
  { date: '23 May to 9 August 2023', what: 'Four teams publish what the star weighed: about 8 to 10 Suns (Pledger and Shara), about 11 (Kilpatrick and others), 16.2 to 17.4 (Niu and others) and 20 ± 4 (Soraisam and others).', source: 'arXiv abstracts', status: 'happened' },
  { date: '9 to 10 July 2025', what: 'The IceCube team reports that it found no neutrinos from the supernova, and a review of more than 80 studies appears.', source: 'arXiv:2507.07097; arXiv:2507.08078', status: 'happened' },
  { date: 'February 2026', what: 'A study in Astronomy & Astrophysics says dust round the star could have made the lower masses too low.', source: 'A&A 706 (from a search result; not re-read)', status: 'happened' },
  { date: '4 August 2026', what: 'An analysis finds no gravitational-wave signal and reads that as no black hole forming, consistent with a neutron star.', source: 'arXiv:2608.27468 (abstract read, 2026-12-10)', status: 'happened' },
  { date: 'Not yet', what: 'A picture of the place where the star used to be that shows whether it is gone. None was found.', source: 'none found in the sources read', status: 'not yet' },
  { date: 'Not yet', what: 'Neutrinos detected from this supernova. None has been reported.', source: 'arXiv:2507.07097', status: 'not yet' },
]
