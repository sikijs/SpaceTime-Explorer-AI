// Cosmic Horizons, Experiment 25 in the specification's numbering (the learner's 24): the data behind the field guide shown after the tutor's explanation.
// Wording: docs/audit/cosmic-horizons/25-reaudit-draft-wording.md (owner's "approved", 2026-12-12). Sources: docs/audit/cosmic-horizons/25-reaudit-source-recheck.md.
// Read as full text on 2026-12-12 (by research agents): Sawala and others 2025 (Nature Astronomy 9, 1206; the Nature text and the arXiv version) and Wu and others 2026 (arXiv:2603.22863).
// Read as abstracts: the two Gaia Data Release 4 papers (Wu, Huang and Zhang, arXiv:2612.10982, which I also read myself; Sawala, Hakkinen and Kivekas, arXiv:2612.07969, also read by me).
// Read as page text: ESA Cosmos (Gaia DR4) and NASA's 2012 release. No physics is added: every orbit number is the existing module's.
import { TOTAL_MASS, orbit, straightFallGyr, constantSpeedGyr, unboundSidewaysKmS } from './localGroupCollision'

// Sawala and others 2025. The 54 percent is in the paper's Fig. 2 (the prose says "just over 50%"); the other fractions are the same figure and Methods.
export const SAWALA_2025 = {
  fourBodyPercent: 54,
  twoBodyPercent: 44,
  withM33Percent: 63,
  withLmcPercent: 37,
  hstGaiaDr2FourBodyPercent: 48,
  fiducialSamples: 50000,
  otherVariantSamples: 2500,
  sampledVariables: 20,
  mergerKpc: 20,
  smallerMergerKpc: 10,
  medianMergerGyr: 7.6,
  medianMergerGyrSmallerThreshold: 8.0,
  nonMergingStayBeyondKpc: 200,
} as const

// Wu and others 2026: the merger probability over the 1, 2 and 3 sigma regions of M31's proper motion (other inputs held fixed), the median time of the first pass and of the Large Magellanic Cloud's merger.
export const WU_2026 = {
  mergerPercent: 90,
  rangePercent: { oneSigma: [73.3, 100], twoSigma: [64.7, 100], threeSigma: [21.4, 100] },
  medianMergerGyr: 6.5,
  firstPericentreGyr: 0.8,
} as const

// The first two papers that use Gaia Data Release 4, from their abstracts (not peer reviewed).
export const GAIA_DR4 = { releaseDate: '2026-12-02', months: 66, previousMonths: 34, nextRelease: 'not before the end of 2030' } as const
export const WU_DR4 = {
  proper: { raMicroarcsec: 36.57, raPlusMinus: 2.15, decMicroarcsec: -24.93, decPlusMinus: 2.29 },
  transverseKmS: 19.4,
  transversePlusMinus: 7.8,
  mergerPercent: 94.3,
  rangePercent: [88.6, 98.1],
  medianMergerGyr: 5.1,
  medianPlusGyr: 1.8,
  medianMinusGyr: 0.6,
} as const
export const SAWALA_DR4 = { transverseKmS: 181, totalKmS: 214, localGroupMassTimingArgument: 1.1e13, minimumBoundMass: 5.4e12 } as const
// NASA's 2012 release: an encounter "four billion years from now" and a merger "around 6 billion years from now".
export const NASA_2012 = { encounterGyr: 4, mergeGyr: 6, illustrativeSecondTimeGyr: 3.75 } as const

export interface SidewaysRow {
  label: string
  sidewaysKmS: number
  bound: boolean
  firstPassKpc: number
}
// The page's own two-body model for five trial sideways speeds, with the total mass of both studies. It is not the papers' result: they use richer models, and the two Data Release 4 speeds are given in different frames.
export function sidewaysTable(): SidewaysRow[] {
  const speeds: Array<[string, number]> = [
    ['Wu and others’ Data Release 4 value', WU_DR4.transverseKmS],
    ['about the speed for a first pass of 20 kpc', 26],
    ['the 2026 study', 46.7],
    ['the 2025 study', 76],
    ['Sawala and others’ Data Release 4 value', SAWALA_DR4.transverseKmS],
  ]
  return speeds.map(([label, v]) => {
    const o = orbit(TOTAL_MASS, v)
    return { label, sidewaysKmS: v, bound: o.bound, firstPassKpc: o.firstPassKpc }
  })
}

export interface FallSum {
  straightFallGyr: number
  constantSpeedGyr: number
  unboundAboveKmS: number
  firstPass2026Kpc: number
}
export function fallSum(): FallSum {
  return { straightFallGyr: straightFallGyr(), constantSpeedGyr: constantSpeedGyr(), unboundAboveKmS: unboundSidewaysKmS(), firstPass2026Kpc: orbit(TOTAL_MASS, 46.7).firstPassKpc }
}

export interface TimelineRow {
  when: string
  what: string
  how: string
}
export const GUIDE_TIMELINE: readonly TimelineRow[] = [
  { when: '31 May 2012', what: 'NASA announces a forecast of a collision "four billion years from now" and a merger around six billion.', how: 'NASA’s page, read' },
  { when: '7 February 2019', what: 'ESA reports Gaia’s measurement of Andromeda’s speed (now an archive page).', how: 'ESA’s page, read' },
  { when: '2 June 2025', what: 'Sawala and others’ study and ESA/Hubble’s release: close to even odds of a merger within 10 billion years.', how: 'paper read in full; release read' },
  { when: '24 March 2026', what: 'Wu and others’ study: about 90 percent (arXiv; accepted by ApJL, not yet in print).', how: 'paper read in full' },
  { when: '27 May 2026', what: 'NASA’s pages carry a note that later Hubble and Gaia results cast doubt on the 2012 certainty.', how: 'NASA’s pages, read' },
  { when: '2 December 2026', what: 'Gaia Data Release 4: 66 months of observations, against 34 before.', how: 'ESA Cosmos, read' },
  { when: '4 and 7 December 2026', what: 'The first two papers that use it for Andromeda’s sideways motion, which disagree (arXiv; not peer reviewed).', how: 'abstracts only' },
]
