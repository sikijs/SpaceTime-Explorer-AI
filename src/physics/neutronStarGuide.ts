// Cosmic Horizons, Experiment 15, re-audit (2026-12-11): the data for the field guide shown after the tutor's explanation. Draft wording:
// docs/audit/cosmic-horizons/15-reaudit-field-guide-draft.md (owner's "approved", 2026-12-11). No new physics: the J0437 (2024) figures and the black-hole ratio come from
// neutronStarSize.ts; the other radii are published figures written down here, and the interval common to four ranges is computed. Sources read on 2026-12-11: arXiv abstracts
// through a summarising tool (Stammler and others 2610.41846; Kini and others 2602.23743; Miller and others 2609.00965), NASA's 2019 and 2021 announcements and mission page.
// NASA gave the 2021 pulsar's size as widths ("across"); they are halved here to radii and flagged.

import { NEUTRON_STAR_DATA } from './neutronStarSize'

export type RadiusKind = 'range' | 'two values' | 'single'
export interface RadiusRow {
  id: string
  label: string
  kind: RadiusKind
  centralKm: number | null // null where the source gives only a range
  lowKm: number // the bottom of the range, or the smaller value
  highKm: number // the top of the range, or the larger value
  source: string
  readHow: string
  halvedFromWidth: boolean
  note?: string
}

// Published figures (abstracts, 2026-12-11).
export const STAMMLER_2026 = { radiusKm: 11.35, minusKm: 0.39, plusKm: 0.4, massSolar: 1.377 } // arXiv:2610.41846, 30 October 2026
export const KINI_2026 = { radiusKm: 12.68, plusKm: 1.31, minusKm: 1.04 } // arXiv:2602.23743, 27 February 2026
export const J0740_2021_WIDTHS_KM = [24.8, 27.4] as const // NASA, 17 April 2021: "across"
export const NASA_ROUND_WIDTH_KM = NEUTRON_STAR_DATA.nasaDiameterKm // "about 20 kilometers across"

export function radiusPickerRows(): RadiusRow[] {
  const j = NEUTRON_STAR_DATA.j0437
  const [lo614, hi614] = NEUTRON_STAR_DATA.j0614RadiusRangeKm
  return [
    {
      id: 'j0437-2024',
      label: 'J0437, 2024',
      kind: 'range',
      centralKm: j.radiusKm,
      lowKm: j.radiusKm - j.radiusMinusKm,
      highKm: j.radiusKm + j.radiusPlusKm,
      source: 'Choudhury and others, Astrophysical Journal Letters (arXiv:2407.06789)',
      readHow: 'abstract',
      halvedFromWidth: false,
    },
    {
      id: 'j0437-2026',
      label: 'J0437, October 2026',
      kind: 'range',
      centralKm: STAMMLER_2026.radiusKm,
      lowKm: STAMMLER_2026.radiusKm - STAMMLER_2026.minusKm,
      highKm: STAMMLER_2026.radiusKm + STAMMLER_2026.plusKm,
      source: 'Stammler and others (arXiv:2610.41846)',
      readHow: 'abstract; not shown to be refereed',
      halvedFromWidth: false,
      note: 'It uses a mass of 1.377 Suns, against 1.418 in the 2024 paper.',
    },
    {
      id: 'j0030-2026',
      label: 'J0030, 2026',
      kind: 'range',
      centralKm: KINI_2026.radiusKm,
      lowKm: KINI_2026.radiusKm - KINI_2026.minusKm,
      highKm: KINI_2026.radiusKm + KINI_2026.plusKm,
      source: 'Kini and others (arXiv:2602.23743)',
      readHow: 'abstract',
      halvedFromWidth: false,
    },
    {
      id: 'j0614-2026',
      label: 'J0614, 2026',
      kind: 'range',
      centralKm: null,
      lowKm: lo614,
      highKm: hi614,
      source: 'Miller and others (arXiv:2609.00965)',
      readHow: 'abstract; a preprint, and its joint fit underpredicts the XMM-Newton data',
      halvedFromWidth: false,
      note: 'A 68 percent range, as the abstract summary gives it.',
    },
    {
      id: 'j0740-2021',
      label: 'J0740, 2021 (two teams)',
      kind: 'two values',
      centralKm: null,
      lowKm: J0740_2021_WIDTHS_KM[0] / 2,
      highKm: J0740_2021_WIDTHS_KM[1] / 2,
      source: 'NASA, 17 April 2021 (24.8 and 27.4 km across)',
      readHow: 'NASA’s page',
      halvedFromWidth: true,
      note: 'The pulsar weighs about 2.1 Suns. We halved NASA’s widths.',
    },
    {
      id: 'nasa-round',
      label: 'NASA’s round figure',
      kind: 'single',
      centralKm: NASA_ROUND_WIDTH_KM / 2,
      lowKm: NASA_ROUND_WIDTH_KM / 2,
      highKm: NASA_ROUND_WIDTH_KM / 2,
      source: 'NASA Imagine the Universe (“about 20 kilometers across”)',
      readHow: 'NASA’s page',
      halvedFromWidth: true,
      note: 'A round figure for neutron stars in general. We halved NASA’s width.',
    },
  ]
}

// The interval common to the ranges (kind 'range') of the rows given, or null if they share no point.
export function commonInterval(rows: RadiusRow[]): [number, number] | null {
  const ranges = rows.filter((r) => r.kind === 'range')
  if (ranges.length === 0) return null
  const lo = Math.max(...ranges.map((r) => r.lowKm))
  const hi = Math.min(...ranges.map((r) => r.highKm))
  return lo <= hi ? [lo, hi] : null
}

export interface NeutronTimelineEntry {
  sortKey: string
  when: string
  what: string
  source: string
  readHow: string
}

export const NEUTRON_STAR_TIMELINE: readonly NeutronTimelineEntry[] = [
  { sortKey: '2017-06-03', when: '3 June 2017', what: 'NICER is launched and installed on the International Space Station.', source: 'NASA NICER mission page', readHow: 'page' },
  { sortKey: '2019-12-12', when: '12 December 2019', what: 'NASA announces the first NICER measurement of a pulsar’s size, PSR J0030+0451: two teams, about 25.4 and 26 km across.', source: 'NASA SVS 13240', readHow: 'page' },
  { sortKey: '2021-04-17', when: '17 April 2021', what: 'NASA announces PSR J0740+6620: about 24.8 and 27.4 km across, and a mass of about 2.1 Suns.', source: 'NASA article; SVS 13832', readHow: 'page' },
  { sortKey: '2023-05-29', when: '29 May 2023', what: 'The gravitational-wave event GW230529 is recorded (the paper was posted on 5 April 2024).', source: 'LIGO summary; arXiv:2404.04248', readHow: 'page; abstract' },
  { sortKey: '2024-07-09', when: '9 July 2024', what: 'Choudhury and others measure PSR J0437−4715: 11.36 km, 1.418 Suns.', source: 'arXiv:2407.06789', readHow: 'abstract' },
  { sortKey: '2026-02-27', when: '27 February 2026', what: 'A new analysis of J0030: 12.68 km, “reducing previously reported tensions”.', source: 'arXiv:2602.23743', readHow: 'abstract' },
  { sortKey: '2026-05-01', when: '1 May 2026, published later in 2026', what: 'Kasza and Wolf: the most a neutron star can weigh, 2.2 to 2.3 Suns, under assumptions.', source: 'arXiv:2605.00437; Journal of Subatomic Particles and Cosmology 5', readHow: 'abstract' },
  { sortKey: '2026-09-01', when: '1 September 2026', what: 'Miller and others: J0614, 9.88 to 12.77 km (a preprint).', source: 'arXiv:2609.00965', readHow: 'abstract' },
  { sortKey: '2026-09-28', when: '28 September 2026', what: 'Miller’s review of what NICER has taught about neutron star radii.', source: 'arXiv:2609.36169', readHow: 'abstract' },
  { sortKey: '2026-10-30', when: '30 October 2026', what: 'Stammler and others: a fuller look at J0437, 11.35 km with a smaller give-or-take.', source: 'arXiv:2610.41846', readHow: 'abstract' },
]
