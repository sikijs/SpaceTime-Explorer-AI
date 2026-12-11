// Cosmic Horizons, Experiment 17 in the specification's numbering (the learner's 16), re-audit (2026-12-11): the data for the field guide shown after the tutor's explanation.
// Draft wording: docs/audit/cosmic-horizons/17-reaudit-field-guide-draft.md (owner's "all defaults", 2026-12-11). No new physics: the candidate rows take the N6946-BH1 star's
// mass and years and the Andromeda distance from FAILED_SUPERNOVA_DATA, the survey's count from failedRange(), and the timeline is a sourced list. Sources read on 2026-12-11:
// the Science paper and the Ohio State page as raw text; the other papers and pages as abstracts or summaries through a tool; no paper in full.

import { FAILED_SUPERNOVA_DATA, failedRange } from './failedSupernova'

// The distance to NGC 6946, 22 million light-years (the source re-check's summary of NASA's Hubble page, 2026-12-11; not in FAILED_SUPERNOVA_DATA).
export const NGC6946_DISTANCE_MILLION_LIGHT_YEARS = 22

export interface CandidateRow {
  id: string
  star: string
  where: string
  distanceMillionLightYears: number | null
  what: string
  source: string
  readHow: string
  detailsRead: boolean // false: only the name, or a one-line quotation, was seen
}

// Every row is a candidate. None is "confirmed" (the owner's rule for this guide).
export function candidateRows(): CandidateRow[] {
  const d = FAILED_SUPERNOVA_DATA
  return [
    {
      id: 'n6946-bh1',
      star: 'N6946-BH1',
      where: 'the galaxy NGC 6946',
      distanceMillionLightYears: NGC6946_DISTANCE_MILLION_LIGHT_YEARS,
      what: `a star of about ${d.ngc6946.massSolar} Suns brightened in ${d.ngc6946.brightenedYear} and had vanished by ${d.ngc6946.goneYear}`,
      source: 'NASA Hubble, 2017; Ohio State University news, 25 May 2017',
      readHow: 'page (summary; the Ohio State page as raw text)',
      detailsRead: true,
    },
    {
      id: 'm31-2014-ds1',
      star: 'M31-2014-DS1',
      where: 'the Andromeda galaxy',
      distanceMillionLightYears: d.m31DistanceMillionLightYears,
      what: 'this experiment’s star: it brightened a little in the infrared from 2014, then faded from sight',
      source: 'De and others, Science, 12 February 2026, and the papers on this page',
      readHow: 'the Science paper as raw text; the others as abstracts',
      detailsRead: true,
    },
    {
      id: 'm101-oc1',
      star: 'M101-OC1',
      where: 'the galaxy M101',
      distanceMillionLightYears: null,
      what: 'a blue supergiant that “rapidly disappears in optical wavelengths with no evidence for significant obscuration”; a strong candidate',
      source: 'Neustadt and others, 2021 (as the source re-check quotes it)',
      readHow: 'abstract summary; details not read',
      detailsRead: false,
    },
    {
      id: 'n4736-oc1',
      star: 'N4736-OC1',
      where: 'the galaxy NGC 4736',
      distanceMillionLightYears: null,
      what: 'named as a candidate in the same survey',
      source: 'Neustadt and others, 2021',
      readHow: 'name only; details not read',
      detailsRead: false,
    },
  ]
}

// How long ago we are seeing a galaxy: its distance in million light-years is the number of million years the light has travelled.
export function lightTravelMillionYears(distanceMillionLightYears: number): number {
  if (!Number.isFinite(distanceMillionLightYears) || distanceMillionLightYears <= 0) throw new RangeError('The distance must be positive')
  return distanceMillionLightYears
}

// The survey's count as the guide quotes it: central, low and high out of 100 massive stars (the module's own figures).
export function surveyCountOutOf100(): { low: number; central: number; high: number } {
  return failedRange()
}

export interface FailedTimelineEntry {
  sortKey: string
  when: string
  what: string
  source: string
  readHow: string
}

export const FAILED_SUPERNOVA_TIMELINE: readonly FailedTimelineEntry[] = [
  { sortKey: '2009', when: '2009 to 2015', what: 'N6946-BH1 brightens, then vanishes from Hubble pictures.', source: 'NASA Hubble 2017; Ohio State', readHow: 'page' },
  { sortKey: '2014', when: '2014 to 2023', what: 'M31-2014-DS1 brightens a little in the infrared, then fades from sight.', source: 'De and others, Science', readHow: 'the paper (raw)' },
  { sortKey: '2017-05-25', when: '25 May 2017', what: 'Ohio State announces the first candidate.', source: 'Ohio State University news', readHow: 'page (raw)' },
  { sortKey: '2021', when: '2021', what: 'The Large Binocular Telescope survey counts the candidates and gives 16 in 100 massive stars (4 to 39).', source: 'Neustadt and others, MNRAS 508, 516', readHow: 'abstract' },
  { sortKey: '2026-01-13', when: '13 January 2026', what: 'Beasor and others publish a merger reading.', source: 'MNRAS 546', readHow: 'abstract' },
  { sortKey: '2026-02-12', when: '12 February 2026', what: 'Science publishes the discovery paper; NASA JPL issues its release.', source: 'Science; JPL', readHow: 'paper (raw); JPL (summary)' },
  { sortKey: '2026-03-02', when: '2 March 2026', what: 'The discovery team’s JWST and Chandra paper (ApJ Letters). AAS Nova summarises it on 4 March.', source: 'arXiv:2601.05774; AAS Nova', readHow: 'abstract; summary' },
  { sortKey: '2026-07-24', when: '24 July 2026', what: 'Soker’s paper against the black-hole reading is published.', source: 'Open Journal of Astrophysics', readHow: 'abstract' },
  { sortKey: '2026-09', when: 'September 2026', what: 'Fores-Toribio and Kochanek, a study of how bright each kind of leftover should be.', source: 'arXiv:2604.05019', readHow: 'abstract' },
]
