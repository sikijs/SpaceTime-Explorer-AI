// Cosmic Horizons, Experiment 23 in the specification's numbering (the learner's 22): the data behind the field guide shown after the tutor's explanation.
// Wording: docs/audit/cosmic-horizons/23-reaudit-draft-wording.md (owner's "all defaults", 2026-12-12). Sources: docs/audit/cosmic-horizons/23-reaudit-source-recheck.md.
// Read as full text on 2026-12-12: Taylor and others (arXiv:2505.04609, version 4), Rusakov and others (arXiv:2503.16595), Pacucci and others (arXiv:2601.14368), Whalen and others
// (arXiv:2609.12049) and parts of Inayoshi, Visbal and Haiman (arXiv:1911.05791). Read as page text: NASA's Chandra release of 18 Sep 2025 and ESA's Euclid release of 24 Nov 2026.
// Read as an abstract only: Wolf and others (arXiv:2611.31385). No physics is added here: every number is the existing module's, or a published figure held as data.
import {
  CAPERS_LRD_Z9,
  DUN_AONGHASA,
  PREDICTION_SEED_SOLAR,
  STANDARD_EFFICIENCY,
  growthTimeYears,
  nonSpinningEfficiency,
  objectAgeYears,
  objectMassSolar,
  pictureOne,
  pictureTwo,
  yearsToGrow,
} from './blackHoleGrowth'

// Wolf and others (abstract, read 2026-12-12): log10(M / Sun) = 8.56 ± 0.43 for the reference estimate. The spread of 0.43 in the logarithm is a factor of 10^0.43 either way.
export const DUN_AONGHASA_LOG_MASS_PLUS_MINUS = 0.43
// The same abstract: log10(M / Sun) = 8.33 to 8.89 across its calibrations (2.1 to 7.8 hundred million Suns), and Eddington ratios of 0.12 to 0.44.
export const DUN_AONGHASA_RANGE_SOLAR = { low: 10 ** 8.33, high: 10 ** 8.89 } as const
export const DUN_AONGHASA_EDDINGTON_RATIO = { low: 0.12, high: 0.44 } as const
export function dunAonghasaFactor(): number {
  return 10 ** DUN_AONGHASA_LOG_MASS_PLUS_MINUS
}

// Taylor and others (read in full): the method "may be as high as 0.5-0.7 dex" uncertain at these redshifts, a factor of 3 to 5.
export const SYSTEMATIC_DEX_LOW = 0.5
export const SYSTEMATIC_DEX_HIGH = 0.7
export function systematicFactors(): { low: number; high: number } {
  return { low: 10 ** SYSTEMATIC_DEX_LOW, high: 10 ** SYSTEMATIC_DEX_HIGH }
}

// The Chandra object (NASA release, 18 Sep 2025, read): about a billion Suns, seen 920 million years after the Big Bang, "estimated at 2.4 times the Eddington limit".
export const RACS_J0320_35 = { massSolar: 1e9, ageYears: 920e6, eddingtonRatio: 2.4 } as const

// The worked sum of the guide's section 3, from the module.
export interface GuideWorkedSum {
  efficiency: number
  lowEfficiency: number
  growthTimeYears: number
  lowGrowthTimeYears: number
  seedSolar: number
  targetSolar: number
  growthTimesNeeded: number
  neededYears: number
  lowNeededYears: number
  availableYears: number
  smallestSeedSolar: number
  smallestGrowthTimes: number
  smallestYears: number
}
export function guideWorkedSum(): GuideWorkedSum {
  const p1 = pictureOne()
  const p2 = pictureTwo()
  const low = nonSpinningEfficiency()
  return {
    efficiency: STANDARD_EFFICIENCY,
    lowEfficiency: low,
    growthTimeYears: growthTimeYears(STANDARD_EFFICIENCY),
    lowGrowthTimeYears: growthTimeYears(low),
    seedSolar: PREDICTION_SEED_SOLAR,
    targetSolar: objectMassSolar(),
    growthTimesNeeded: p1.growthTimesNeeded,
    neededYears: p1.neededYears,
    lowNeededYears: yearsToGrow(PREDICTION_SEED_SOLAR, objectMassSolar(), low),
    availableYears: p1.availableYears,
    smallestSeedSolar: p2.smallestSeedSolar,
    smallestGrowthTimes: p2.growthTimesFromSmallest,
    smallestYears: p2.yearsFromSmallest,
  }
}

// The review's Eq. 1 (Inayoshi, Visbal and Haiman 2020), t = 0.45 x efficiency / (1 - efficiency) x ln(M / seed) Gyr, for 100 Suns to 10^9 Suns at 10 percent: 0.81 Gyr.
export const REVIEW_EXAMPLE = { seedSolar: 100, finalSolar: 1e9, quotedGyr: 0.81 } as const
export function reviewExampleYears(): number {
  return yearsToGrow(REVIEW_EXAMPLE.seedSolar, REVIEW_EXAMPLE.finalSolar, STANDARD_EFFICIENCY)
}

// The age of the universe at the page's object and at Dun Aonghasa, from Experiment 5's function (the module's, Planck's values).
export function guideAges(): { capersYears: number; dunYears: number; dunEsaYears: number } {
  return { capersYears: objectAgeYears('capers'), dunYears: objectAgeYears('dun-aonghasa'), dunEsaYears: DUN_AONGHASA.esaAgeYears }
}

export interface TimelineRow {
  when: string
  what: string
  how: string
}
// Each date is from a page or paper that was read (see the source re-check); the first row is the page's own earlier statement.
export const GUIDE_TIMELINE: readonly TimelineRow[] = [
  { when: '2022', what: 'Soon after it began observing, the James Webb Space Telescope shows many small, very red objects in the young universe: the “little red dots”.', how: 'the page’s earlier wording; not re-sourced' },
  { when: '14 January 2025', what: 'NASA and ESA/Webb describe the little red dots and say many may be growing black holes.', how: 'both pages read' },
  { when: 'March 2025', what: 'Rusakov and others propose a dense gas cocoon, which would make the black hole masses of 30 little red dots (at redshifts 2.3 to 6.8) about a hundred times lower.', how: 'paper read in full (arXiv:2503.16595)' },
  { when: 'May 2025', what: `Taylor and others report CAPERS-LRD-z9, at a redshift of ${CAPERS_LRD_Z9.redshift}, with a black hole of about 38 million Suns.`, how: 'paper read in full (arXiv:2505.04609)' },
  { when: '18 September 2025', what: 'NASA reports a black hole (RACS J0320-35) that may be feeding at about 2.4 times the Eddington limit.', how: 'page read' },
  { when: '20 January 2026', what: 'Pacucci and others propose that little red dots are black holes that began heavy (direct collapse).', how: 'paper read in full (arXiv:2601.14368)' },
  { when: '10 June 2026', what: 'NASA and ESA/Webb report the strongest evidence yet for “black hole stars”.', how: 'both pages read' },
  { when: 'October 2026', what: 'Whalen and others model CAPERS-LRD-z9 as a heavy-seed black hole forming in a galaxy.', how: 'paper read in full (arXiv:2609.12049)' },
  { when: '24 November 2026', what: 'ESA reports Dún Aonghasa, a quasar 630 million years after the Big Bang, with a black hole of about 360 million Suns.', how: 'page read; paper’s abstract only' },
]
