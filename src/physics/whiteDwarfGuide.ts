// Cosmic Horizons, Experiment 14, re-audit (2026-12-11): the data for the field guide shown after the tutor's explanation. Draft wording:
// docs/audit/cosmic-horizons/14-reaudit-field-guide-draft.md (owner's "build the guide", 2026-12-11). No new physics: the mass picker's radii come from the Black Holes 9
// formula already in whiteDwarfExplosion.ts, the shells' distances in light-years and the average speed come from that module's functions, and the timeline is a sourced
// list. Sources read on 2026-12-11: the 2025 Nature Astronomy paper (full text through a summarising tool, except its last 330 characters), the arXiv papers as abstracts,
// NASA's and ESO's pages through a summarising tool.

import {
  CHANDRASEKHAR_LIMIT_SOLAR_MASSES,
  LIGHT_YEARS_PER_PARSEC,
  WHITE_DWARF_EXPLOSION,
  doubleDetonationMass,
  earthRadii,
  gapBelowLimit,
  shellGap,
  shellSpeedKmS,
  whiteDwarfRadiusKm,
} from './whiteDwarfExplosion'

export type PickerKind = 'typical' | 'analysis' | 'model' | 'for scale' | 'limit'
export interface PickerRow {
  id: string
  label: string
  massSolar: number
  kind: PickerKind
  source: string
  radiusKm: number | null // null at the limit: the formula gives no radius there
  radiusEarths: number | null
  gapBelowLimitSolar: number | null
}

const d = WHITE_DWARF_EXPLOSION

// The seven bars. Weights are those of the draft: a typical white dwarf (NASA: about half the Sun), the 2026 analysis's core, the 2025 simulation's total, the 2026
// analysis's lower bound (a core of 1 plus a shell above 0.05), a heavier one for scale, a near-limit one (NASA, Chandra: 1.4), and the limit this page's formula uses.
// No row is "the answer" and none is the learner's guess.
const ROW_SPECS: Array<Omit<PickerRow, 'radiusKm' | 'radiusEarths' | 'gapBelowLimitSolar'>> = [
  { id: 'typical', label: 'A typical white dwarf', massSolar: 0.6, kind: 'typical', source: 'NASA Imagine the Universe: “about half the Sun”' },
  { id: 'analysis-core', label: 'About 1 Sun', massSolar: d.analysis2026CoreSolar, kind: 'analysis', source: 'the 2026 analysis’s core (Mandal and others)' },
  {
    id: 'simulation',
    label: 'The 2025 simulation',
    massSolar: doubleDetonationMass(d.simulationCoreSolar, d.simulationShellSolar),
    kind: 'model',
    source: 'Das and others, model M10_03: a core of 1.028 plus a helium layer of 0.027',
  },
  {
    id: 'analysis-2026',
    label: 'The 2026 analysis, at least',
    massSolar: doubleDetonationMass(d.analysis2026CoreSolar, d.analysis2026ShellAboveSolar),
    kind: 'analysis',
    source: 'Mandal and others: a core of about 1 plus a layer above 0.05',
  },
  { id: 'heavier', label: 'Heavier', massSolar: 1.2, kind: 'for scale', source: 'for scale' },
  { id: 'near-limit', label: 'Near the limit', massSolar: 1.4, kind: 'for scale', source: 'NASA and Chandra give the limit as 1.4 Suns' },
  { id: 'limit', label: 'The limit in this page’s formula', massSolar: CHANDRASEKHAR_LIMIT_SOLAR_MASSES, kind: 'limit', source: 'Black Holes Experiment 9' },
]

export function pickerRows(): PickerRow[] {
  return ROW_SPECS.map((r) => {
    if (r.massSolar >= CHANDRASEKHAR_LIMIT_SOLAR_MASSES) return { ...r, radiusKm: null, radiusEarths: null, gapBelowLimitSolar: null }
    const radiusKm = whiteDwarfRadiusKm(r.massSolar)
    return { ...r, radiusKm, radiusEarths: earthRadii(radiusKm), gapBelowLimitSolar: gapBelowLimit(r.massSolar) }
  })
}

export function lightYears(parsecs: number): number {
  return parsecs * LIGHT_YEARS_PER_PARSEC
}

// The worked moment under the two ESO pictures: the shells' radii in light-years, their gap, and the inner shell's average speed over the youngest age.
export function shellWorkedMoment() {
  const gap = shellGap(d.innerShellPc, d.outerShellPc)
  const youngest = d.ageRangeYears[0]
  const speedKmS = shellSpeedKmS(d.innerShellPc, youngest)
  return {
    innerLightYears: lightYears(d.innerShellPc),
    outerLightYears: lightYears(d.outerShellPc),
    gapPc: gap.pc,
    gapLightYears: gap.lightYears,
    ageYears: youngest,
    fractionOfLightSpeed: lightYears(d.innerShellPc) / youngest,
    speedKmS,
  }
}

export interface TimelineEntry {
  sortKey: string // yyyy-mm-dd, for ordering only
  when: string
  what: string
  source: string
  readHow: string
}

export const WHITE_DWARF_TIMELINE: readonly TimelineEntry[] = [
  {
    sortKey: '2010-12-14',
    when: '14 December 2010',
    what: 'NASA releases Hubble’s picture of SNR 0509-67.5. Its text says no surviving companion star was found and favours two white dwarfs colliding; it gives the remnant’s size as 23 light-years across. This is a reading from before the 2025 result.',
    source: 'NASA Hubble picture page',
    readHow: 'page text, through a summarising tool',
  },
  {
    sortKey: '2025-03',
    when: 'March 2025',
    what: 'Soker posts a paper reading the two shells as caused by instabilities (arXiv 2503.04709; the arXiv number gives the month).',
    source: 'arXiv',
    readHow: 'abstract',
  },
  {
    sortKey: '2025-07-02',
    when: '2 July 2025',
    what: 'Das, Seitenzahl and others publish the two calcium shells and the matching double-detonation simulation; ESO issues its release the same day.',
    source: 'Nature Astronomy; ESO release eso2511',
    readHow: 'the paper in full except its last 330 characters, through a summarising tool; the ESO page',
  },
  {
    sortKey: '2025-09-02',
    when: '2 September 2025, revised May 2026',
    what: 'Mandal and others: the small-scale structure gives a core of about 1 Sun and a helium layer above 0.05 Suns.',
    source: 'arXiv 2509.02422',
    readHow: 'abstract',
  },
  {
    sortKey: '2026-08-12',
    when: '12 August 2026',
    what: 'Das and others: deep MUSE data read as a companion white dwarf of about 0.6 Suns, so a merger of two white dwarfs.',
    source: 'arXiv 2608.11978',
    readHow: 'abstract',
  },
  {
    sortKey: '2026-08-18',
    when: '18 August 2026',
    what: 'Das and others on lumps in the gas, and Soker’s second reply (an explosion inside an old planetary nebula).',
    source: 'arXiv 2608.17465 and 2608.18196',
    readHow: 'abstracts',
  },
]
