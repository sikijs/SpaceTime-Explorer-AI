// Our Eyes in Space, Chapter 8 (Roman): the physics model (docs/experiments/our-eyes-in-space/chapter-08-roman.md). No React, no browser (CLAUDE.md §9).
// Two ideas, both about a camera. A camera's field of view (the patch of sky it sees at once) is its number of pixels times the sky area of one pixel, so a camera with many more pixels of about the same
// size sees a much wider patch at about the same sharpness; and the sharpness itself is set by the mirror and the pixel. Roman's Wide Field Instrument has 18 detectors of 4,096 x 4,096 pixels (NASA), each pixel
// 0.11 arcsecond across, and its active field is 0.281 square degrees (NASA); Hubble's WFC3 infrared camera sees 136 x 123 arcseconds (STScI) with a detector of 1,014 x 1,014 active pixels of about 0.13 arcsecond.
// Every ratio below is CALCULATED HERE from those stated numbers; NASA's own wording ("at least 100 times", "≈200x", "432 pointings ... just two") is kept beside them. The pages' roundings are shown, not
// hidden: the stated pixel scales are rounded, so the pixels times the pixel's area give a field a little different from the stated one.
// Sources, read 2026-12-23 (chapter-08-source-check.md): NASA's Roman pages (the Wide Field Instrument technical sheet, "Roman and Hubble", "Roman and Webb", the observatory, FAQ and survey pages), STScI's Roman
// documentation and WFC3 handbook, JPL's pages, the NASA launch and first-images releases, and NASA's biography of Dr. Nancy Grace Roman.

import { compareValues, nearestChoiceId, type Comparison } from './hubbleChapter'
import { EUCLID_TECH, HUBBLE_CAMERAS, moonAreaDeg2, moonsIn, sharePercent, SKY_AREA_DEG2 } from './euclidChapter'

export { compareValues, nearestChoiceId, moonAreaDeg2, moonsIn, sharePercent, SKY_AREA_DEG2, HUBBLE_CAMERAS }
export type { Comparison }

/** Arcseconds in a degree, squared: 3,600 x 3,600 = 12,960,000 square arcseconds in a square degree. */
export const ARCSEC2_PER_DEG2 = 3600 * 3600

// ---- Constants (each with its source) ----

/** Roman's Wide Field Instrument (NASA's technical sheet v1.4, March 2026, and STScI's Roman documentation): 18 H4RG-10 detectors of 4,096 x 4,096 pixels, 10 micrometres each, 0.11 arcsecond per pixel; "0.8 deg x 0.4 deg (0.281 deg2, excluding gaps)"; 0.48 to 2.3 micrometres. */
export const WFI = {
  detectors: 18,
  pixelsPerSide: 4096,
  pixelSizeMicrometres: 10,
  pixelScaleArcsec: 0.11,
  activeFieldDeg2: 0.281,
  widthDeg: 0.8,
  heightDeg: 0.4,
  band: { fromUm: 0.48, toUm: 2.3 },
  spares: 6,
  /** NASA says "300 megapixels" (technical page, introducing page) and "more than 300 million pixels"; JPL's page and one FAQ say 288. */
  megapixelsNasa: 300,
  megapixelsJpl: 288,
} as const

/** The eight filters (NASA's technical sheet): name, range and effective wavelength in micrometres. The wide F146 spans most of the others. */
export const WFI_FILTERS: readonly { id: string; name: string; fromUm: number; toUm: number; effectiveUm: number }[] = [
  { id: 'f062', name: 'F062', fromUm: 0.48, toUm: 0.76, effectiveUm: 0.62 },
  { id: 'f087', name: 'F087', fromUm: 0.76, toUm: 0.977, effectiveUm: 0.869 },
  { id: 'f106', name: 'F106', fromUm: 0.927, toUm: 1.192, effectiveUm: 1.06 },
  { id: 'f129', name: 'F129', fromUm: 1.131, toUm: 1.454, effectiveUm: 1.293 },
  { id: 'f158', name: 'F158', fromUm: 1.38, toUm: 1.774, effectiveUm: 1.577 },
  { id: 'f184', name: 'F184', fromUm: 1.683, toUm: 2.0, effectiveUm: 1.842 },
  { id: 'f213', name: 'F213', fromUm: 1.95, toUm: 2.3, effectiveUm: 2.125 },
  { id: 'f146', name: 'F146 (wide)', fromUm: 0.927, toUm: 2.0, effectiveUm: 1.464 },
]
/** The spectroscopy modes (NASA's technical sheet): grism G150 1.0 to 1.93 micrometres, prism P127 0.75 to 1.80. */
export const WFI_SPECTROSCOPY = { grism: { name: 'G150', fromUm: 1.0, toUm: 1.93 }, prism: { name: 'P127', fromUm: 0.75, toUm: 1.8 } } as const

/** Hubble's WFC3 infrared camera: 136 x 123 arcseconds (STScI handbook); a detector of 1,014 x 1,014 active pixels (the handbook's "1014 x 1014 pixel" light-sensitive area); "0.13 arcsec/pix" (rounded). */
export const HUBBLE_IR = { detectors: 1, pixelsPerSide: 1014, pixelScaleArcsec: 0.13, widthArcsec: 136, heightArcsec: 123 } as const
/** Webb's NIRCam: "two main fields of view, each of which covers an area of 2.2 x 2.2 arcminutes" (NASA's NIRCam page, 2 Jun 2025). */
export const NIRCAM = { modules: 2, sideArcmin: 2.2 } as const
/** Euclid's picture: 0.5 square degrees (ESA; Chapter 7). */
export const EUCLID_FIELD_DEG2 = 0.5

/** NASA's own statements about the field (the page, quoted): "at least 100 times larger" (Roman and Hubble, 17 Dec 2026), "≈200x larger than Hubble's WFC3-IR camera" (the technical sheet), "roughly 100 times the area covered by HST/ACS or JWST/NIRCam" (STScI), and "432 pointings ... roughly the same area Roman could cover with just two". */
export const NASA_FIELD = {
  headlineTimes: 100,
  technicalTimes: 200,
  nircamAcsTimes: 100,
  andromeda: { hubblePointings: 432, romanPointings: 2 },
  webbLargerTimes: 50,
} as const

/** The mirrors: Roman's 2.4 m (the same size as Hubble's), 186 kg against Hubble's 828 kg, "less than one-fourth the weight" (NASA). */
export const MIRROR = { romanM: 2.4, hubbleM: 2.4, webbM: 6.5, romanKg: 186, hubbleKg: 828, nasaFractionBelow: 0.25 } as const

/** The data: "1.4 terabytes of data every day" (NASA's launch release); "11 Tbits/day" (the technical sheet); STScI's newsletter: about 1,375 GB a day against Hubble's 2.7 and Webb's 58. */
export const DATA = { romanGbPerDay: 1375, nasaTbPerDay: 1.4, tbitPerDay: 11, hubbleGbPerDay: 2.7, webbGbPerDay: 58 } as const

/** The mission's dates (NASA): launch 30 August 2026, arrival at L2 on 8 December, the first images on 7 December, full science operations "by Friday, January 1, 2027". */
export const DATES = {
  launch: '30 August 2026',
  launchTime: '7:26 a.m. EDT',
  rocket: 'SpaceX Falcon Heavy',
  pad: 'Launch Complex 39A, Kennedy Space Center',
  arrivalAtL2: '8 December 2026',
  firstImages: '7 December 2026',
  scienceOperations: '1 January 2027',
  journeyDays: 100,
  nasaJourneyMonths: 3,
  aheadOfScheduleMonths: 8,
  originalCommitment: 'no later than May 2027',
  hubbleLaunch: '24 April 1990',
} as const

/** Dr. Nancy Grace Roman (NASA's biography pages). */
export const DR_ROMAN = { born: '16 May 1925', bornAt: 'Nashville, Tennessee', died: '25 December 2018', diedAged: 93, nameAnnounced: '20 May 2020' } as const

/** The surveys: what each of NASA's pages and the ROTAC paper say (they disagree). Areas in square degrees; times as the pages word them. */
export const SURVEYS: readonly { id: 'wide' | 'time' | 'bulge' | 'plane'; name: string; coreSurveysPage: string; plannedObservationsPage: string; rotac: string; infographic: string }[] = [
  { id: 'wide', name: 'High Latitude Wide Area Survey', coreSurveysPage: '2,400 deg² (Medium) and 2,700 deg² (Wide), over 5,000 deg² together; about 17 months', plannedObservationsPage: 'about 2,000 deg²; about 24 months', rotac: '520 days; Medium 2,415 deg², Wide 2,700 deg², Deep 19.2 deg²', infographic: '5,100 deg², 12% of the sky, 25,500 full Moons' },
  { id: 'time', name: 'High Latitude Time Domain Survey', coreSurveysPage: 'about 6 months', plannedObservationsPage: '5 to 20 deg²; about 6 months', rotac: '180 days; about 18 and 6.5 deg²; about 7,500 and 6,800 Type Ia supernovae', infographic: '18 deg², 90 Moons' },
  { id: 'bulge', name: 'Galactic Bulge Time Domain Survey', coreSurveysPage: 'about 15 months', plannedObservationsPage: '2 deg²; about 13 months', rotac: '438 days; six fields of 0.28 deg², one picture every 12.1 minutes', infographic: '1.7 deg², 8.5 Moons' },
  { id: 'plane', name: 'Galactic Plane Survey', coreSurveysPage: 'an early-definition General Astrophysics Survey', plannedObservationsPage: 'about 15 months for the general surveys', rotac: 'one month, within the general surveys; arXiv:2511.07494: 700 hours, wide 691 deg², time-domain 19 deg², deep 4 deg²', infographic: '3,455 full Moons (wide part)' },
]
/** NASA's infographic gives the wide survey as 5,100 deg², "12% of the sky". */
export const WIDE_SURVEY_INFOGRAPHIC = { areaDeg2: 5100, percentOfSky: 12, moons: 25500 } as const

// ---- A camera: pixels, pixel size, field ----

/** The pixels of a camera: detectors x pixels per side squared. */
export function cameraPixels(detectors: number, pixelsPerSide: number): number {
  return detectors * pixelsPerSide * pixelsPerSide
}

/** The megapixels of a camera. */
export function cameraMegapixels(detectors: number, pixelsPerSide: number): number {
  return cameraPixels(detectors, pixelsPerSide) / 1e6
}

/** The sky area of a camera in square arcseconds: its pixels times the sky area of one pixel (pixel scale squared). */
export function cameraFieldArcsec2(detectors: number, pixelsPerSide: number, pixelScaleArcsec: number): number {
  return cameraPixels(detectors, pixelsPerSide) * pixelScaleArcsec * pixelScaleArcsec
}

/** The same in square degrees. */
export function cameraFieldDeg2(detectors: number, pixelsPerSide: number, pixelScaleArcsec: number): number {
  return cameraFieldArcsec2(detectors, pixelsPerSide, pixelScaleArcsec) / ARCSEC2_PER_DEG2
}

/** One detector's side on the sky, in arcseconds: its pixels times the pixel scale (4,096 x 0.11 = 450.56 for Roman). */
export function detectorSideArcsec(pixelsPerSide: number, pixelScaleArcsec: number): number {
  return pixelsPerSide * pixelScaleArcsec
}

/** Hubble's infrared camera's field from its stated 136 x 123 arcseconds, in square degrees: 0.0012907. */
export function hubbleIrFieldDeg2(): number {
  return (HUBBLE_IR.widthArcsec * HUBBLE_IR.heightArcsec) / ARCSEC2_PER_DEG2
}

/** Hubble's infrared camera's field from its pixels and its rounded pixel scale, in square arcseconds: 1,014 squared x 0.13 squared = 17,377 (the stated field is 16,728). */
export function hubbleIrFieldFromPixelsArcsec2(): number {
  return cameraFieldArcsec2(HUBBLE_IR.detectors, HUBBLE_IR.pixelsPerSide, HUBBLE_IR.pixelScaleArcsec)
}

/** Webb's NIRCam field, both modules, in square degrees: 2 x (2.2 / 60) squared = 0.002689. */
export function nircamFieldDeg2(): number {
  const side = NIRCAM.sideArcmin / 60
  return NIRCAM.modules * side * side
}

/** One of the three Hubble cameras' field in square degrees, from the Euclid chapter's list: UVIS 0.002025, IR 0.0012907, ACS 0.0031485. */
export function hubbleCameraFieldDeg2(id: 'uvis' | 'ir' | 'acs'): number {
  const c = HUBBLE_CAMERAS.find((x) => x.id === id)!
  return (c.widthArcsec * c.heightArcsec) / ARCSEC2_PER_DEG2
}

/** How many times one field is another: the ratio of two areas. */
export function ratio(a: number, b: number): number {
  return a / b
}

/** Roman's field (NASA's stated 0.281) over Hubble's infrared field (STScI's 136 x 123 arcseconds): 217.7. */
export function romanOverHubbleField(): number {
  return WFI.activeFieldDeg2 / hubbleIrFieldDeg2()
}

/** Roman's pixels (18 x 4,096 squared = 301,989,888) over Hubble's infrared pixels (1,014 squared = 1,028,196): 293.7. */
export function romanOverHubblePixels(): number {
  return cameraPixels(WFI.detectors, WFI.pixelsPerSide) / cameraPixels(HUBBLE_IR.detectors, HUBBLE_IR.pixelsPerSide)
}

/** How many times larger in area Hubble's pixel is than Roman's, with the stated (rounded) scales: (0.13 / 0.11) squared = 1.397. */
export function hubbleOverRomanPixelArea(): number {
  return (HUBBLE_IR.pixelScaleArcsec / WFI.pixelScaleArcsec) ** 2
}

/** NASA's "432 pointings ... just two" as a count per Roman picture: 432 / 2 = 216. */
export function nasaAndromedaPerRomanPicture(): number {
  return NASA_FIELD.andromeda.hubblePointings / NASA_FIELD.andromeda.romanPointings
}

/** How many Hubble infrared pictures cover an area (square degrees), side by side with no overlap and no gaps. */
export function hubblePicturesIn(areaDeg2: number): number {
  return areaDeg2 / hubbleIrFieldDeg2()
}

/** How many Roman pictures (0.281 square degrees each) cover an area, with no overlap and no gaps. */
export function romanPicturesIn(areaDeg2: number): number {
  return areaDeg2 / WFI.activeFieldDeg2
}

/** One detector's share of Roman's field, in square degrees, and how many Hubble pictures it holds: about 12.1. */
export function detectorFieldDeg2(): number {
  return WFI.activeFieldDeg2 / WFI.detectors
}
export function hubblePicturesPerDetector(): number {
  return detectorFieldDeg2() / hubbleIrFieldDeg2()
}

/** The data ratios: Roman's 1,375 GB a day over Hubble's 2.7 (509) and over Webb's 58 (23.7). */
export function dataOverHubble(): number {
  return DATA.romanGbPerDay / DATA.hubbleGbPerDay
}
export function dataOverWebb(): number {
  return DATA.romanGbPerDay / DATA.webbGbPerDay
}

/** The mirror's mass as a fraction of Hubble's: 186 / 828 = 0.2246. */
export function mirrorMassFraction(): number {
  return MIRROR.romanKg / MIRROR.hubbleKg
}

// ---- The two guesses ----

export type FieldChoiceId = 'f3' | 'f10' | 'f30' | 'f100' | 'f300' | 'f1000'
export type PixelChoiceId = 'p10' | 'p30' | 'p100' | 'p300' | 'p1000' | 'p3000'

/** Prediction 1's six choices: how many Hubble infrared pictures fit in one Roman picture. `factor` is the value itself; the shared nearest-choice rule works on it (on the log). */
export const FIELD_CHOICES: readonly { id: FieldChoiceId; factor: number; label: string }[] = [
  { id: 'f3', factor: 3, label: 'About 3 Hubble pictures' },
  { id: 'f10', factor: 10, label: 'About 10 Hubble pictures' },
  { id: 'f30', factor: 30, label: 'About 30 Hubble pictures' },
  { id: 'f100', factor: 100, label: 'About 100 Hubble pictures' },
  { id: 'f300', factor: 300, label: 'About 300 Hubble pictures' },
  { id: 'f1000', factor: 1000, label: 'About 1,000 Hubble pictures' },
]

/** Prediction 2's six choices: how many times more pixels Roman's camera has than Hubble's infrared camera. */
export const PIXEL_CHOICES: readonly { id: PixelChoiceId; factor: number; label: string }[] = [
  { id: 'p10', factor: 10, label: 'About 10 times as many' },
  { id: 'p30', factor: 30, label: 'About 30 times as many' },
  { id: 'p100', factor: 100, label: 'About 100 times as many' },
  { id: 'p300', factor: 300, label: 'About 300 times as many' },
  { id: 'p1000', factor: 1000, label: 'About 1,000 times as many' },
  { id: 'p3000', factor: 3000, label: 'About 3,000 times as many' },
]

export function fieldGuessCount(id: FieldChoiceId): number {
  return FIELD_CHOICES.find((c) => c.id === id)!.factor
}
export function pixelGuessCount(id: PixelChoiceId): number {
  return PIXEL_CHOICES.find((c) => c.id === id)!.factor
}

/** A field guess as a patch of Roman's picture: that many Hubble pictures' area as a share of 0.281 square degrees, capped at the whole picture (a guess of 300 is more than one Roman picture's 218). */
export function fieldGuessPatch(id: FieldChoiceId): { share: number; exceeds: boolean; uncappedShare: number } {
  const uncapped = (fieldGuessCount(id) * hubbleIrFieldDeg2()) / WFI.activeFieldDeg2
  return { share: Math.min(uncapped, 1), exceeds: uncapped > 1, uncappedShare: uncapped }
}

/** The most squares that Picture 2 draws for a guess (one square is a million pixels); the real block of Roman's pixels is 302 squares. */
export const PIXEL_BLOCK_CAP = 600

/** A pixel guess as a block of squares, one square for a million pixels: the guess times Hubble's 1.03 million pixels, capped for the drawing. */
export function pixelGuessSquares(id: PixelChoiceId): { squares: number; drawn: number; exceeds: boolean } {
  const squares = (pixelGuessCount(id) * cameraPixels(HUBBLE_IR.detectors, HUBBLE_IR.pixelsPerSide)) / 1e6
  return { squares, drawn: Math.min(Math.round(squares), PIXEL_BLOCK_CAP), exceeds: squares > PIXEL_BLOCK_CAP }
}

// ---- Picture 1's layout (drawn to one scale) ----

/** One detector's side in degrees: 4,096 pixels x 0.11 arcsecond = 450.6 arcseconds = 0.125 degree (this page's own sum). */
export function detectorSideDeg(): number {
  return detectorSideArcsec(WFI.pixelsPerSide, WFI.pixelScaleArcsec) / 3600
}

/** Picture 1 draws the 18 detectors as 3 rows of 6 (this page's simplification: NASA's drawing shows them in an arch). The block of detectors, in degrees, with the box's own 0.8 by 0.4. */
export const DETECTOR_GRID = { columns: 6, rows: 3 } as const
export function detectorBlockDeg(): { width: number; height: number } {
  return { width: DETECTOR_GRID.columns * detectorSideDeg(), height: DETECTOR_GRID.rows * detectorSideDeg() }
}

/** Hubble's infrared picture's sides in degrees (136 x 123 arcseconds). */
export function hubbleIrSidesDeg(): { width: number; height: number } {
  return { width: HUBBLE_IR.widthArcsec / 3600, height: HUBBLE_IR.heightArcsec / 3600 }
}

/** How many whole Hubble infrared pictures fit side by side in NASA's 0.8 by 0.4 degree box (the box includes the gaps between detectors): a count of grid cells, not the area ratio. */
export function hubbleGridInBox(): { columns: number; rows: number; total: number; boxDeg2: number } {
  const h = hubbleIrSidesDeg()
  const columns = Math.floor(WFI.widthDeg / h.width)
  const rows = Math.floor(WFI.heightDeg / h.height)
  return { columns, rows, total: columns * rows, boxDeg2: WFI.widthDeg * WFI.heightDeg }
}

// ---- Part 2: "Design your own camera" (the learner's trial values; they change two drawings and Table 3, never the real pictures) ----

export interface TrialCamera {
  detectors: number
  pixelsPerSide: number
  pixelScaleArcsec: number
}
/** The slider ranges: detectors 1 to 18; pixels along one side 1,000 to 4,096 (log); the sky size of one pixel 0.05 to 0.25 arcsecond (log). */
export const TRIAL_RANGES = { detectors: { min: 1, max: 18 }, pixelsPerSide: { min: 1000, max: 4096 }, pixelScaleArcsec: { min: 0.05, max: 0.25 } } as const
/** The jump buttons: Roman's camera, Hubble's infrared camera, and Roman with Hubble's pixel size. */
export const TRIAL_JUMPS: readonly { id: string; label: string; camera: TrialCamera }[] = [
  { id: 'roman', label: 'Roman’s camera', camera: { detectors: WFI.detectors, pixelsPerSide: WFI.pixelsPerSide, pixelScaleArcsec: WFI.pixelScaleArcsec } },
  { id: 'hubble', label: 'Hubble’s infrared camera', camera: { detectors: HUBBLE_IR.detectors, pixelsPerSide: HUBBLE_IR.pixelsPerSide, pixelScaleArcsec: HUBBLE_IR.pixelScaleArcsec } },
  { id: 'romanHubblePixels', label: 'Roman with Hubble’s pixels', camera: { detectors: WFI.detectors, pixelsPerSide: WFI.pixelsPerSide, pixelScaleArcsec: HUBBLE_IR.pixelScaleArcsec } },
]
export const TRIAL_START: TrialCamera = TRIAL_JUMPS[0].camera

/** Roman's field from its own numbers (0.2819), the reference that the learner's camera is compared with, so that the starting values read "1 time". */
export function romanFieldFromNumbers(): number {
  return cameraFieldDeg2(WFI.detectors, WFI.pixelsPerSide, WFI.pixelScaleArcsec)
}

export interface TrialReadout {
  pixels: number
  megapixels: number
  fieldDeg2: number
  detectorSideDeg: number
  moons: number
  hubblePictures: number
  timesRomanField: number
  timesHubblePixels: number
}
export function trialReadout(c: TrialCamera): TrialReadout {
  const pixels = cameraPixels(c.detectors, c.pixelsPerSide)
  const fieldDeg2 = cameraFieldDeg2(c.detectors, c.pixelsPerSide, c.pixelScaleArcsec)
  return {
    pixels,
    megapixels: pixels / 1e6,
    fieldDeg2,
    detectorSideDeg: detectorSideArcsec(c.pixelsPerSide, c.pixelScaleArcsec) / 3600,
    moons: moonsIn(fieldDeg2),
    hubblePictures: hubblePicturesIn(fieldDeg2),
    timesRomanField: fieldDeg2 / romanFieldFromNumbers(),
    timesHubblePixels: pixels / cameraPixels(HUBBLE_IR.detectors, HUBBLE_IR.pixelsPerSide),
  }
}

/** Panel layout: detectors in rows of at most six. */
export function trialLayout(detectors: number): { columns: number; rows: number } {
  const columns = Math.min(detectors, DETECTOR_GRID.columns)
  return { columns, rows: Math.ceil(detectors / DETECTOR_GRID.columns) }
}

/** Euclid's picture and one Webb NIRCam module's picture, in degrees (for Drawing B's yardsticks). */
export function nircamModuleSideDeg(): number {
  return NIRCAM.sideArcmin / 60
}

// ---- The real numbers, for Picture 1, Picture 2 and (later) the check-up ----

export interface RomanNumbers {
  fieldRatio: number
  pixelRatio: number
  romanPixels: number
  hubblePixels: number
  romanMegapixels: number
  hubblePixelAreaOverRoman: number
  perDetector: number
  fieldChoice: FieldChoiceId
  pixelChoice: PixelChoiceId
}

export function romanNumbers(): RomanNumbers {
  const fr = romanOverHubbleField()
  const pr = romanOverHubblePixels()
  return {
    fieldRatio: fr,
    pixelRatio: pr,
    romanPixels: cameraPixels(WFI.detectors, WFI.pixelsPerSide),
    hubblePixels: cameraPixels(HUBBLE_IR.detectors, HUBBLE_IR.pixelsPerSide),
    romanMegapixels: cameraMegapixels(WFI.detectors, WFI.pixelsPerSide),
    hubblePixelAreaOverRoman: hubbleOverRomanPixelArea(),
    perDetector: hubblePicturesPerDetector(),
    fieldChoice: nearestChoiceId(FIELD_CHOICES, fr),
    pixelChoice: nearestChoiceId(PIXEL_CHOICES, pr),
  }
}

export interface GuessMark<T extends string> {
  guess: T | null
  answer: T
  /** True when the guess is the choice nearest the real value. Used only by the tutor's explanation, never before it (CLAUDE.md §12). */
  matched: boolean
}

/** Each guess marked against the choice nearest to the real numbers. */
export function markGuesses(fieldGuess: FieldChoiceId | null, pixelGuess: PixelChoiceId | null): { field: GuessMark<FieldChoiceId>; pixels: GuessMark<PixelChoiceId> } {
  const n = romanNumbers()
  return {
    field: { guess: fieldGuess, answer: n.fieldChoice, matched: fieldGuess === n.fieldChoice },
    pixels: { guess: pixelGuess, answer: n.pixelChoice, matched: pixelGuess === n.pixelChoice },
  }
}


// ---- Part 3: the results (build step 5) ----
// Every number that Part 3 shows is made here (CLAUDE.md §9); the interface only sets it out. The check-up's readings are "more", "less" or "the same", never a cut-off (CLAUDE.md §14).

export interface RomanCheckUpRow {
  id: 'fieldVs200' | 'fieldVs100' | 'fieldVsAndromeda' | 'pixelsVsNasa' | 'pixelsVsJpl' | 'fieldFromPixels' | 'hubbleFieldFromPixels' | 'nircamVs100' | 'mirrorFraction' | 'dataBits' | 'surveyShare'
  /** The number worked out here. */
  value: number
  /** The number it is set beside (a page's figure, or the same number by a second route). */
  reference: number
  comparison: Comparison
  /** value / reference. */
  ratio: number
}

/** The eleven comparisons behind Table 1's nine rows (the interface groups the field ratio's three and the pixels' two). */
export function checkUpRows(): RomanCheckUpRow[] {
  const n = romanNumbers()
  const row = (id: RomanCheckUpRow['id'], value: number, reference: number): RomanCheckUpRow => ({ id, value, reference, comparison: compareValues(value, reference), ratio: value / reference })
  return [
    row('fieldVs200', n.fieldRatio, NASA_FIELD.technicalTimes),
    row('fieldVs100', n.fieldRatio, NASA_FIELD.headlineTimes),
    row('fieldVsAndromeda', n.fieldRatio, nasaAndromedaPerRomanPicture()),
    row('pixelsVsNasa', n.romanPixels, WFI.megapixelsNasa * 1e6),
    row('pixelsVsJpl', n.romanPixels, WFI.megapixelsJpl * 1e6),
    row('fieldFromPixels', cameraFieldDeg2(WFI.detectors, WFI.pixelsPerSide, WFI.pixelScaleArcsec), WFI.activeFieldDeg2),
    row('hubbleFieldFromPixels', hubbleIrFieldFromPixelsArcsec2(), HUBBLE_IR.widthArcsec * HUBBLE_IR.heightArcsec),
    row('nircamVs100', WFI.activeFieldDeg2 / nircamFieldDeg2(), NASA_FIELD.nircamAcsTimes),
    row('mirrorFraction', mirrorMassFraction(), MIRROR.nasaFractionBelow),
    row('dataBits', (DATA.tbitPerDay / 8), DATA.nasaTbPerDay),
    row('surveyShare', sharePercent(WIDE_SURVEY_INFOGRAPHIC.areaDeg2), WIDE_SURVEY_INFOGRAPHIC.percentOfSky),
  ]
}

/** The wide survey's area in full Moons, worked out here (25,974), beside NASA's infographic (25,500). */
export function wideSurveyMoons(): { value: number; reference: number; comparison: Comparison; ratio: number } {
  const value = moonsIn(WIDE_SURVEY_INFOGRAPHIC.areaDeg2)
  return { value, reference: WIDE_SURVEY_INFOGRAPHIC.moons, comparison: compareValues(value, WIDE_SURVEY_INFOGRAPHIC.moons), ratio: value / WIDE_SURVEY_INFOGRAPHIC.moons }
}

export interface FourTelescopesRow {
  id: 'hubble' | 'webb' | 'euclid' | 'roman'
  name: string
  mirrorM: number
  /** The main camera's field in square degrees (Hubble's WFC3 infrared; Webb's two NIRCam modules together; Euclid's picture; Roman's active field). */
  fieldDeg2: number
  /** Pixels of the main camera, or null where no page read gives them (Webb). */
  pixels: number | null
  /** Each field as a multiple of Hubble's infrared field. */
  fieldOverHubble: number
}

/** Table 2: the four big telescopes' mirror, main camera's field and pixels, and each field over Hubble's infrared field. Launch dates, light and orbits are text in the interface, from the source check. */
export function fourTelescopes(): FourTelescopesRow[] {
  const h = hubbleIrFieldDeg2()
  const row = (id: FourTelescopesRow['id'], name: string, mirrorM: number, fieldDeg2: number, pixels: number | null): FourTelescopesRow => ({ id, name, mirrorM, fieldDeg2, pixels, fieldOverHubble: fieldDeg2 / h })
  return [
    row('hubble', 'Hubble', MIRROR.hubbleM, h, cameraPixels(HUBBLE_IR.detectors, HUBBLE_IR.pixelsPerSide)),
    row('webb', 'Webb', MIRROR.webbM, nircamFieldDeg2(), null),
    row('euclid', 'Euclid', EUCLID_TECH.mirrorM, EUCLID_FIELD_DEG2, EUCLID_TECH.visMegapixels * 1e6 + EUCLID_TECH.nispDetectors * EUCLID_TECH.nispPixels * EUCLID_TECH.nispPixels),
    row('roman', 'Roman', MIRROR.romanM, WFI.activeFieldDeg2, cameraPixels(WFI.detectors, WFI.pixelsPerSide)),
  ]
}

export interface TrialRomanValue {
  value: number
  start: number
  comparison: Comparison
  ratio: number
}
export interface TrialRomanComparison {
  detectors: TrialRomanValue
  pixelsPerSide: TrialRomanValue
  pixelScaleArcsec: TrialRomanValue
  pixels: TrialRomanValue
  fieldDeg2: TrialRomanValue
  hubblePictures: TrialRomanValue
  /** True when all three settings are on their starting values (Roman's camera), so every row reads "the same". */
  allStart: boolean
}

/** Table 3: the learner's trial camera beside the starting camera (Roman's). Follows Part 2's settings only. */
export function trialComparison(camera: TrialCamera): TrialRomanComparison {
  const r = trialReadout(camera)
  const r0 = trialReadout(TRIAL_START)
  const v = (value: number, start: number): TrialRomanValue => ({ value, start, comparison: compareValues(value, start), ratio: value / start })
  const out = {
    detectors: v(camera.detectors, TRIAL_START.detectors),
    pixelsPerSide: v(camera.pixelsPerSide, TRIAL_START.pixelsPerSide),
    pixelScaleArcsec: v(camera.pixelScaleArcsec, TRIAL_START.pixelScaleArcsec),
    pixels: v(r.pixels, r0.pixels),
    fieldDeg2: v(r.fieldDeg2, r0.fieldDeg2),
    hubblePictures: v(r.hubblePictures, r0.hubblePictures),
  }
  return { ...out, allStart: out.detectors.comparison === 'the same' && out.pixelsPerSide.comparison === 'the same' && out.pixelScaleArcsec.comparison === 'the same' }
}
