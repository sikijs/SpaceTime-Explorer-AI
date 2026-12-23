// Our Eyes in Space, Chapter 7 (Euclid): the physics model (docs/experiments/our-eyes-in-space/chapter-07-euclid.md). No React, no browser (CLAUDE.md §9).
// One idea: a survey lays one picture beside another until a share of the whole sky is covered, so an area of sky can be counted three ways: as a share of the whole sky, in full Moons, and in Euclid's own pictures.
// The whole sky's area, 41,253 square degrees, is on no official page read: it is this page's own sum from geometry (a sphere has 4 pi steradians, and one steradian is (180 / pi) squared square degrees). The Moon's area is
// worked from NASA's "about half a degree in width". Every share, Moon count and picture count below is CALCULATED HERE; ESA's own Moon counts and "270 times" are kept beside them. The pictures are counted as if they
// fitted side by side without overlap or gaps, so a count is a plain division and says no more.
// Sources, read 2026-12-23 (chapter-07-source-check.md): ESA's Euclid pages (the mission page, "Euclid's instruments", the FAQ, the Milky Way-centre page, the first-release pages), the Euclid overview paper
// (arXiv:2405.13491), the first-release papers (arXiv:2611.16510 and 2611.17040), the Space Telescope Science Institute's WFC3 and ACS handbooks, and NASA's Night Sky Network.

import { compareValues, nearestChoiceId, type Comparison } from './hubbleChapter'

export { compareValues, nearestChoiceId }
export type { Comparison }

// ---- Constants (each with its source) ----

/** The whole sky in square degrees: 4 pi steradians, each (180 / pi) squared square degrees, which is 129,600 / pi = 41,252.96. This page's own sum; no official page read states it. */
export const SKY_AREA_DEG2 = (4 * 180 * 180) / Math.PI
/** The full Moon is "about half a degree in width" (NASA, Night Sky Network, "Measure the Night Sky", dated "12/01/2025"). */
export const MOON_WIDTH_DEG = 0.5
/** ESA's own Moon comparisons: one VIS picture is "2.5 full moons"; the March 2025 quick release is "more than 300 times the full Moon"; the November 2026 release is "9500 full Moons" (ESA). */
export const ESA_MOONS = { oneVisField: 2.5, quickRelease: 300, firstRelease: 9500 } as const

/** Euclid's picture: ESA's instruments page says VIS images "0.5 square degrees on the night sky at a time, equivalent to the area of 2.5 full moons" (2 Feb 2023). */
export const EUCLID_FIELD_ESA_DEG2 = 0.5
/** The VIS page (18 Oct 2019) gives 0.787 x 0.709 degrees and the NISP page (19 Sep 2019) 0.763 x 0.722; the products are worked out here (no page printed them). No page gives one figure for both together. */
export const EUCLID_FIELD_VIS = { widthDeg: 0.787, heightDeg: 0.709 } as const
export const EUCLID_FIELD_NISP = { widthDeg: 0.763, heightDeg: 0.722 } as const
export const EUCLID_FIELD_VIS_DEG2 = EUCLID_FIELD_VIS.widthDeg * EUCLID_FIELD_VIS.heightDeg
export const EUCLID_FIELD_NISP_DEG2 = EUCLID_FIELD_NISP.widthDeg * EUCLID_FIELD_NISP.heightDeg
/** The field used in the comparison with Hubble beside ESA's 0.5: about 0.55 square degrees, the two instrument pages' products (0.558 and 0.551) rounded. */
export const EUCLID_FIELD_ABOUT_DEG2 = 0.55

/** The six-year survey's area: "about 14,000 deg2" in the overview paper's abstract (Mellier and others, A&A 697, A1, arXiv:2405.13491); ESA's pre-launch summary page says 15,000. */
export const SURVEY_AREA = { paper: 14000, esaPreLaunch: 15000 } as const
export const SURVEY_YEARS = 6
export const FIRST_RELEASE = {
  date: '12 November 2026',
  /** "around 1900 square degrees", the validated area (ESA); the overview paper says 1,975 (Wide Survey) plus 77 (Deep Fields) and the surveys paper 2,100 with 1,900 validated. */
  areaDeg2: 1900,
  paperWideDeg2: 1975,
  paperDeepDeg2: 77,
  paperWideAllDeg2: 2100,
  /** "14% of Euclid's six-year survey target area" (ESA). */
  percentOfTarget: 14,
  galaxiesMillion: 900,
  strongLensCandidates: 15000,
  quasarCandidatesMillion: 60,
  gigabytesMillion: 1.7,
  fullReleaseDate: 'June 2027',
} as const
export const QUICK_RELEASE = { date: '19 March 2025', areaDeg2: 63.1 } as const

/** Hubble's cameras, in arcseconds (STScI WFC3 and ACS handbooks); NASA's own WFC3 page rounds UVIS to 160 x 160. */
export interface HubbleCamera {
  id: 'uvis' | 'ir' | 'acs'
  name: string
  widthArcsec: number
  heightArcsec: number
}
export const HUBBLE_CAMERAS: readonly HubbleCamera[] = [
  { id: 'uvis', name: 'WFC3/UVIS', widthArcsec: 162, heightArcsec: 162 },
  { id: 'ir', name: 'WFC3/IR', widthArcsec: 136, heightArcsec: 123 },
  { id: 'acs', name: 'ACS/WFC', widthArcsec: 202, heightArcsec: 202 },
]
export const NASA_UVIS_ROUNDED_ARCSEC = 160
/** ESA: "each pointing that Euclid captures in a few hours spans an area 270 times larger than Hubble's field of view" (no camera named). */
export const ESA_TIMES_HUBBLE = 270
/** Arcseconds in a degree. */
export const ARCSEC_PER_DEG = 3600

/** Euclid's facts for the introduction's table (ESA, NASA, the papers; chapter-07-source-check.md). The pages differ in places; the page says so. */
export const EUCLID_TECH = {
  launchDate: '1 July 2023',
  rocket: 'Falcon 9',
  launchSite: 'Cape Canaveral, Florida',
  distanceMillionKm: 1.5,
  firstTestImages: '31 July 2023',
  firstColourImages: '7 November 2023',
  surveyStart: '14 February 2024',
  mirrorM: 1.2,
  visBandNm: { from: 550, to: 900 },
  nispBandNm: { from: 900, to: 2000 },
  visCcds: 36,
  visMegapixels: 600,
  visPixelArcsec: 0.1,
  nispDetectors: 16,
  nispPixels: 2040,
  galaxiesBillion: 1.5,
  reachBillionLightYears: 10,
  darkShare: 95,
  nasaShares: { normal: 5, darkMatter: 27, darkEnergy: 68 },
  quickReleaseDate: '19 March 2025',
  secondQuickReleaseDate: '24 June 2026',
  progress: { deg2: 5000, date: '31 March 2026' },
} as const

// ---- Areas, shares, Moons and pictures ----

/** The area of the full Moon's disc in square degrees: pi x (0.5 / 2) squared = 0.19635 (calculated here). */
export function moonAreaDeg2(): number {
  const r = MOON_WIDTH_DEG / 2
  return Math.PI * r * r
}

/** The share of the whole sky that an area is (0 to 1). */
export function skyShare(areaDeg2: number): number {
  return areaDeg2 / SKY_AREA_DEG2
}

export function sharePercent(areaDeg2: number): number {
  return skyShare(areaDeg2) * 100
}

/** The area in square degrees that is a given share (in percent) of the whole sky. */
export function areaFromSharePercent(percent: number): number {
  return (percent / 100) * SKY_AREA_DEG2
}

/** How many full Moons an area holds, side by side. */
export function moonsIn(areaDeg2: number): number {
  return areaDeg2 / moonAreaDeg2()
}

/** The area that a number of full Moons covers. */
export function areaFromMoons(moons: number): number {
  return moons * moonAreaDeg2()
}

/** How many pictures of the given field it takes to cover an area, with no overlap and no gaps (a plain division). */
export function picturesIn(areaDeg2: number, fieldDeg2: number): number {
  return areaDeg2 / fieldDeg2
}

/** A camera's field in square degrees from its width and height in arcseconds. */
export function fieldDeg2(widthArcsec: number, heightArcsec: number): number {
  return (widthArcsec * heightArcsec) / (ARCSEC_PER_DEG * ARCSEC_PER_DEG)
}

export function hubbleFieldDeg2(id: HubbleCamera['id']): number {
  const c = HUBBLE_CAMERAS.find((x) => x.id === id)!
  return fieldDeg2(c.widthArcsec, c.heightArcsec)
}

/** How many times Euclid's field is a Hubble camera's. */
export function fieldRatio(euclidFieldDeg2: number, id: HubbleCamera['id']): number {
  return euclidFieldDeg2 / hubbleFieldDeg2(id)
}

/** The first release's area as a share of the target, in percent: 1,900 / 14,000 = 13.6 (ESA says 14). */
export function releasePercentOfTarget(areaDeg2: number = FIRST_RELEASE.areaDeg2, targetDeg2: number = SURVEY_AREA.paper): number {
  return (areaDeg2 / targetDeg2) * 100
}

/** The target that "14%" implies for the first release's area: 1,900 / 0.14 = 13,571 (this page's own sum, not a stated total). */
export function impliedTargetDeg2(): number {
  return FIRST_RELEASE.areaDeg2 / (FIRST_RELEASE.percentOfTarget / 100)
}

// ---- The two guesses ----

export type ShareChoiceId = 's1' | 's3' | 's10' | 's30' | 's60' | 's100'
export type MoonChoiceId = 'm10' | 'm100' | 'm1k' | 'm10k' | 'm100k' | 'm1m'

/** Prediction 1's six choices: the share of the whole sky, in percent. `factor` is the value itself; the shared nearest-choice rule works on it (on the log). */
export const SHARE_CHOICES: readonly { id: ShareChoiceId; factor: number; label: string }[] = [
  { id: 's1', factor: 1, label: 'About 1 percent' },
  { id: 's3', factor: 3, label: 'About 3 percent' },
  { id: 's10', factor: 10, label: 'About 10 percent' },
  { id: 's30', factor: 30, label: 'About 30 percent' },
  { id: 's60', factor: 60, label: 'About 60 percent' },
  { id: 's100', factor: 100, label: 'About 100 percent (all of it)' },
]

/** Prediction 2's six choices: how many full Moons. */
export const MOON_CHOICES: readonly { id: MoonChoiceId; factor: number; label: string }[] = [
  { id: 'm10', factor: 10, label: 'About 10 full Moons' },
  { id: 'm100', factor: 100, label: 'About 100 full Moons' },
  { id: 'm1k', factor: 1000, label: 'About 1,000 full Moons' },
  { id: 'm10k', factor: 10000, label: 'About 10,000 full Moons' },
  { id: 'm100k', factor: 100000, label: 'About 100,000 full Moons' },
  { id: 'm1m', factor: 1000000, label: 'About 1,000,000 full Moons' },
]

/** Where a share guess is drawn on Picture 1's axis: the percent itself. A guess has no size of its own on the axis, so this is only a marker. */
export function shareGuessPercent(id: ShareChoiceId): number {
  return SHARE_CHOICES.find((c) => c.id === id)!.factor
}

/** Where a Moon-count guess is drawn on Picture 2's axis: the count itself. */
export function moonGuessCount(id: MoonChoiceId): number {
  return MOON_CHOICES.find((c) => c.id === id)!.factor
}

/** The area that a share guess stands for, in square degrees (a patch in the whole-sky box). */
export function shareGuessAreaDeg2(id: ShareChoiceId): number {
  return areaFromSharePercent(shareGuessPercent(id))
}

/** The area that a Moon-count guess stands for, capped at the whole sky; `exceeds` is true when the guess is more than the whole sky (100,000 Moons is 19,600 square degrees; 1,000,000 is 196,350, which is beyond it). */
export function moonGuessAreaDeg2(id: MoonChoiceId): { areaDeg2: number; exceeds: boolean; uncappedDeg2: number } {
  const uncapped = areaFromMoons(moonGuessCount(id))
  return { areaDeg2: Math.min(uncapped, SKY_AREA_DEG2), exceeds: uncapped > SKY_AREA_DEG2, uncappedDeg2: uncapped }
}

// ---- The real numbers, for Picture 1, Picture 2 and (later) the check-up ----

export interface EuclidNumbers {
  skyDeg2: number
  surveyDeg2: number
  surveyPercent: number
  surveyPercentEsaPreLaunch: number
  releaseDeg2: number
  releaseMoons: number
  releaseSharePercent: number
  oneFieldMoons: number
  shareChoice: ShareChoiceId
  moonChoice: MoonChoiceId
}

export function euclidNumbers(): EuclidNumbers {
  const sharePct = sharePercent(SURVEY_AREA.paper)
  const moons = moonsIn(FIRST_RELEASE.areaDeg2)
  return {
    skyDeg2: SKY_AREA_DEG2,
    surveyDeg2: SURVEY_AREA.paper,
    surveyPercent: sharePct,
    surveyPercentEsaPreLaunch: sharePercent(SURVEY_AREA.esaPreLaunch),
    releaseDeg2: FIRST_RELEASE.areaDeg2,
    releaseMoons: moons,
    releaseSharePercent: sharePercent(FIRST_RELEASE.areaDeg2),
    oneFieldMoons: moonsIn(EUCLID_FIELD_ESA_DEG2),
    shareChoice: nearestChoiceId(SHARE_CHOICES, sharePct),
    moonChoice: nearestChoiceId(MOON_CHOICES, moons),
  }
}

export interface GuessMark<T extends string> {
  guess: T | null
  answer: T
  /** True when the guess is the choice nearest the real value. Used only by the tutor's explanation, never before it (CLAUDE.md §12). */
  matched: boolean
}

/** Each guess marked against the choice nearest to the real numbers. */
export function markGuesses(shareGuess: ShareChoiceId | null, moonGuess: MoonChoiceId | null): { share: GuessMark<ShareChoiceId>; moons: GuessMark<MoonChoiceId> } {
  const n = euclidNumbers()
  return {
    share: { guess: shareGuess, answer: n.shareChoice, matched: shareGuess === n.shareChoice },
    moons: { guess: moonGuess, answer: n.moonChoice, matched: moonGuess === n.moonChoice },
  }
}

/** The side, in degrees, of a square of the given area: the square root of the area. Used to draw one Euclid picture of 0.5 square degrees as a square, 0.707 degrees on a side (ESA says the field is about 0.7 x 0.7 degrees). */
export function squareSideDeg(areaDeg2: number): number {
  return Math.sqrt(areaDeg2)
}

// ---- Part 2: the learner's own trial area and Hubble camera (build step 4) ----

/** The area slider's range in square degrees, on a log scale: one Euclid picture (0.5) to the whole sky. Every value is the learner's own trial value, imagined for the question. */
export const AREA_SLIDER_DEG2 = { min: 0.5, max: SKY_AREA_DEG2 } as const
/** The starting values of Part 2: the first big release (the area of Picture 2) and Hubble's WFC3/UVIS camera (the one that reproduces ESA's "270 times"), so that every comparison reads "the same" until a setting is changed. */
export const EUCLID_PART_TWO_DEFAULTS = { areaDeg2: FIRST_RELEASE.areaDeg2, camera: 'uvis' as HubbleCamera['id'] } as const

/** The jump buttons for the area: one Euclid picture, the quick release, the first big release, the planned survey (the paper's 14,000 and ESA's older 15,000) and the whole sky. */
export const AREA_JUMPS: readonly { id: string; label: string; areaDeg2: number }[] = [
  { id: 'picture', label: 'One Euclid picture', areaDeg2: EUCLID_FIELD_ESA_DEG2 },
  { id: 'quick', label: 'The quick release (March 2025)', areaDeg2: QUICK_RELEASE.areaDeg2 },
  { id: 'first', label: 'The first big release (November 2026)', areaDeg2: FIRST_RELEASE.areaDeg2 },
  { id: 'survey', label: 'The planned survey (the paper)', areaDeg2: SURVEY_AREA.paper },
  { id: 'surveyEsa', label: 'The planned survey (ESA’s older page)', areaDeg2: SURVEY_AREA.esaPreLaunch },
  { id: 'sky', label: 'The whole sky', areaDeg2: SKY_AREA_DEG2 },
]

export interface AreaReadout {
  areaDeg2: number
  sharePercent: number
  moons: number
  /** Euclid pictures of 0.5 square degrees (ESA), side by side with no overlap. */
  euclidPictures: number
  /** Pictures of the chosen Hubble camera that cover the area, side by side. */
  hubblePictures: number
}

/** What a trial area gives: its share of the sky, its full Moons, its Euclid pictures and its pictures of the chosen Hubble camera. */
export function areaReadout(areaDeg2: number, camera: HubbleCamera['id']): AreaReadout {
  return {
    areaDeg2,
    sharePercent: sharePercent(areaDeg2),
    moons: moonsIn(areaDeg2),
    euclidPictures: picturesIn(areaDeg2, EUCLID_FIELD_ESA_DEG2),
    hubblePictures: picturesIn(areaDeg2, hubbleFieldDeg2(camera)),
  }
}

export interface CameraReadout {
  camera: HubbleCamera
  fieldDeg2: number
  widthDeg: number
  heightDeg: number
  /** Euclid's field (ESA's 0.5) over the camera's, and with about 0.55 square degrees. */
  ratioEsa: number
  ratioAbout: number
}

/** What a chosen Hubble camera gives: its field in square degrees and in degrees, and how many times Euclid's field is as big. */
export function cameraReadout(id: HubbleCamera['id']): CameraReadout {
  const camera = HUBBLE_CAMERAS.find((c) => c.id === id)!
  return {
    camera,
    fieldDeg2: fieldDeg2(camera.widthArcsec, camera.heightArcsec),
    widthDeg: camera.widthArcsec / ARCSEC_PER_DEG,
    heightDeg: camera.heightArcsec / ARCSEC_PER_DEG,
    ratioEsa: fieldRatio(EUCLID_FIELD_ESA_DEG2, id),
    ratioAbout: fieldRatio(EUCLID_FIELD_ABOUT_DEG2, id),
  }
}

// ---- The results (build step 5): the check-up, the table of real areas and the trial comparison ----

/** The whole sky's area by a second route: add up bands of sky, each 360 x (the band's height in degrees) x cos(its declination) square degrees, from the south pole to the north pole. Midpoint sum, 100,000 bands. */
export function skyAreaByBands(bands: number = 100000): number {
  const heightDeg = 180 / bands
  let total = 0
  for (let i = 0; i < bands; i++) {
    const decDeg = -90 + (i + 0.5) * heightDeg
    total += 360 * Math.cos((decDeg * Math.PI) / 180) * heightDeg
  }
  return total
}

/** The comparison "more than a third" (ESA): one third as a percent. */
export const ONE_THIRD_PERCENT = 100 / 3

export interface CheckUpRow {
  id: 'skyTwoWays' | 'thirdOfSky' | 'moonsFirst' | 'moonsQuick' | 'moonsPicture' | 'releasePercent' | 'ratioEsaField' | 'ratioAboutField' | 'surveyTwoPages'
  /** The number worked out here. */
  value: number
  /** The number it is set beside. */
  reference: number
  /** The first against the second, in words: "the same", "more" or "less" (no cut-off). */
  comparison: Comparison
  /** value over reference. */
  ratio: number
}

const checkRow = (id: CheckUpRow['id'], value: number, reference: number): CheckUpRow => ({ id, value, reference, comparison: compareValues(value, reference), ratio: value / reference })

/** The check-up (Part 3, Table 1): numbers worked out here beside a number a page states, or beside the same number worked a second way. Only rows with a real reference. */
export function checkUp(): CheckUpRow[] {
  return [
    // the whole sky's area, by the sphere's formula and by adding up bands
    checkRow('skyTwoWays', SKY_AREA_DEG2, skyAreaByBands()),
    // the survey's share against "more than a third" (ESA)
    checkRow('thirdOfSky', sharePercent(SURVEY_AREA.paper), ONE_THIRD_PERCENT),
    // ESA's own Moon counts
    checkRow('moonsFirst', moonsIn(FIRST_RELEASE.areaDeg2), ESA_MOONS.firstRelease),
    checkRow('moonsQuick', moonsIn(QUICK_RELEASE.areaDeg2), ESA_MOONS.quickRelease),
    checkRow('moonsPicture', moonsIn(EUCLID_FIELD_ESA_DEG2), ESA_MOONS.oneVisField),
    // the first release as a share of the target
    checkRow('releasePercent', releasePercentOfTarget(), FIRST_RELEASE.percentOfTarget),
    // ESA's "270 times": with ESA's own 0.5 square degrees, and with about 0.55
    checkRow('ratioEsaField', fieldRatio(EUCLID_FIELD_ESA_DEG2, 'uvis'), ESA_TIMES_HUBBLE),
    checkRow('ratioAboutField', fieldRatio(EUCLID_FIELD_ABOUT_DEG2, 'uvis'), ESA_TIMES_HUBBLE),
    // the two pages' survey areas
    checkRow('surveyTwoPages', SURVEY_AREA.paper, SURVEY_AREA.esaPreLaunch),
  ]
}

export interface AreaRow {
  id: 'picture' | 'quick' | 'first' | 'survey' | 'surveyEsa' | 'sky'
  label: string
  areaDeg2: number
  sharePercent: number
  moons: number
  pictures: number
  /** Where the area comes from: stated by a page, or worked out here. */
  source: string
}

/** Table 2: the real areas with their share of the sky, their full Moons and their Euclid pictures. */
export function areaRows(): AreaRow[] {
  const row = (id: AreaRow['id'], label: string, areaDeg2: number, source: string): AreaRow => ({ id, label, areaDeg2, sharePercent: sharePercent(areaDeg2), moons: moonsIn(areaDeg2), pictures: picturesIn(areaDeg2, EUCLID_FIELD_ESA_DEG2), source })
  return [
    row('picture', 'One Euclid picture', EUCLID_FIELD_ESA_DEG2, 'ESA, “Euclid’s instruments”'),
    row('quick', 'The quick release (19 March 2025)', QUICK_RELEASE.areaDeg2, 'ESA and the Q1 paper'),
    row('first', 'The first big release (12 November 2026)', FIRST_RELEASE.areaDeg2, 'ESA’s Euclid pages (the validated area)'),
    row('survey', 'The planned survey (the overview paper)', SURVEY_AREA.paper, 'the overview paper, “about 14,000 deg²”'),
    row('surveyEsa', 'The planned survey (ESA’s older page)', SURVEY_AREA.esaPreLaunch, 'ESA’s pre-launch summary page'),
    row('sky', 'The whole sky', SKY_AREA_DEG2, 'worked out here (4π steradians)'),
  ]
}

export interface TrialValue {
  value: number
  start: number
  comparison: Comparison
  ratio: number
}

export interface TrialComparison {
  areaDeg2: TrialValue
  sharePercent: TrialValue
  moons: TrialValue
  hubblePictures: TrialValue
  ratio: TrialValue
  camera: HubbleCamera['id']
  startCamera: HubbleCamera['id']
  /** True when both settings are on their starting values, so that every row reads "the same". */
  allStart: boolean
}

/** Table 3: the learner's trial area and camera beside the starting values (the first big release and Hubble's WFC3/UVIS camera). */
export function trialComparison(areaDeg2: number, camera: HubbleCamera['id']): TrialComparison {
  const r = areaReadout(areaDeg2, camera)
  const s = EUCLID_PART_TWO_DEFAULTS
  const r0 = areaReadout(s.areaDeg2, s.camera)
  const v = (value: number, start: number): TrialValue => ({ value, start, comparison: compareValues(value, start), ratio: value / start })
  const area = v(areaDeg2, s.areaDeg2)
  const ratio = v(fieldRatio(EUCLID_FIELD_ESA_DEG2, camera), fieldRatio(EUCLID_FIELD_ESA_DEG2, s.camera))
  return {
    areaDeg2: area,
    sharePercent: v(r.sharePercent, r0.sharePercent),
    moons: v(r.moons, r0.moons),
    hubblePictures: v(r.hubblePictures, r0.hubblePictures),
    ratio,
    camera,
    startCamera: s.camera,
    allStart: area.comparison === 'the same' && camera === s.camera,
  }
}

// ---- The field guide's facts (build step 7), shown after the tutor's explanation ----
// From ESA's Euclid pages, the first-release pages (cosmos.esa.int) and the papers, read on 2026-12-23 (chapter-07-source-check.md).
export const EUCLID_RESULTS = {
  firstRelease: { strongLensCandidates: 15000, quasarCandidatesMillion: 60, spectraMillion: 160, observingMonths: 13 },
  mostDistantQuasar: { date: '24 November 2026', millionYearsAfterBigBang: 630 },
  comet: { date: '19 October 2026' },
  tentative: { secondFull: 'June 2029', third: 'October 2031' },
  iceFix: { lightLostPercentPerMonth: 15, moreLightPercent: 15, repeatMonths: '6 to 12' },
} as const
