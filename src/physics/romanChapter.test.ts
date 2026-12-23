import { describe, it, expect } from 'vitest'
import {
  ARCSEC2_PER_DEG2,
  checkUpRows,
  fourTelescopes,
  trialComparison,
  wideSurveyMoons,
  nircamModuleSideDeg,
  romanFieldFromNumbers,
  TRIAL_JUMPS,
  TRIAL_START,
  trialLayout,
  trialReadout,
  detectorBlockDeg,
  detectorSideDeg,
  hubbleGridInBox,
  hubbleIrSidesDeg,
  cameraFieldArcsec2,
  cameraFieldDeg2,
  cameraMegapixels,
  cameraPixels,
  compareValues,
  DATA,
  dataOverHubble,
  dataOverWebb,
  DATES,
  detectorFieldDeg2,
  detectorSideArcsec,
  FIELD_CHOICES,
  fieldGuessCount,
  fieldGuessPatch,
  hubbleCameraFieldDeg2,
  hubbleIrFieldDeg2,
  hubbleIrFieldFromPixelsArcsec2,
  hubbleOverRomanPixelArea,
  hubblePicturesIn,
  hubblePicturesPerDetector,
  HUBBLE_IR,
  markGuesses,
  MIRROR,
  mirrorMassFraction,
  moonsIn,
  NASA_FIELD,
  nasaAndromedaPerRomanPicture,
  nearestChoiceId,
  nircamFieldDeg2,
  PIXEL_BLOCK_CAP,
  PIXEL_CHOICES,
  pixelGuessSquares,
  romanNumbers,
  romanOverHubbleField,
  romanOverHubblePixels,
  romanPicturesIn,
  sharePercent,
  SKY_AREA_DEG2,
  SURVEYS,
  WFI,
  WFI_FILTERS,
  WIDE_SURVEY_INFOGRAPHIC,
} from './romanChapter'

describe('a camera: pixels, pixel size, field', () => {
  it('counts Roman’s pixels: 18 x 4,096 squared = 301,989,888, about 302 megapixels (NASA says 300, JPL 288)', () => {
    expect(cameraPixels(WFI.detectors, WFI.pixelsPerSide)).toBe(301_989_888)
    expect(cameraMegapixels(WFI.detectors, WFI.pixelsPerSide)).toBeCloseTo(301.99, 2)
    expect(compareValues(cameraMegapixels(18, 4096), WFI.megapixelsNasa)).toBe('more')
    expect(cameraMegapixels(18, 4096) / WFI.megapixelsNasa).toBeCloseTo(1.0066, 4)
    expect(cameraMegapixels(18, 4096) / WFI.megapixelsJpl).toBeCloseTo(1.0486, 4)
  })

  it('works Roman’s field from its pixels and pixel size: 0.2819 square degrees, beside NASA’s 0.281', () => {
    expect(cameraFieldArcsec2(18, 4096, 0.11)).toBeCloseTo(3_654_043, -2)
    expect(cameraFieldDeg2(18, 4096, 0.11)).toBeCloseTo(0.28196, 4)
    expect(cameraFieldDeg2(18, 4096, 0.11) / WFI.activeFieldDeg2).toBeCloseTo(1.0034, 4)
    expect(WFI.widthDeg * WFI.heightDeg).toBeCloseTo(0.32, 10) // the bounding box; the active area excludes the gaps
  })

  it('gives one detector’s side as 450.56 arcseconds, 0.125 degrees', () => {
    expect(detectorSideArcsec(4096, 0.11)).toBeCloseTo(450.56, 8)
    expect(detectorSideArcsec(4096, 0.11) / 3600).toBeCloseTo(0.12516, 4)
    expect(detectorFieldDeg2()).toBeCloseTo(0.015611, 5)
  })

  it('works Hubble’s field from its stated 136 x 123 arcseconds: 0.0012907 square degrees', () => {
    expect(HUBBLE_IR.widthArcsec * HUBBLE_IR.heightArcsec).toBe(16728)
    expect(hubbleIrFieldDeg2()).toBeCloseTo(0.0012907, 6)
    expect(hubbleCameraFieldDeg2('ir')).toBeCloseTo(hubbleIrFieldDeg2(), 12)
    expect(hubbleCameraFieldDeg2('uvis')).toBeCloseTo(0.002025, 6)
    expect(hubbleCameraFieldDeg2('acs')).toBeCloseTo(0.0031485, 6)
  })

  it('shows the rounding in Hubble’s stated pixel scale: 1,014 squared x 0.13 squared gives 17,377 square arcseconds against the stated 16,728', () => {
    expect(hubbleIrFieldFromPixelsArcsec2()).toBeCloseTo(17376.5, 1)
    expect(compareValues(hubbleIrFieldFromPixelsArcsec2(), 16728)).toBe('more')
    expect(hubbleIrFieldFromPixelsArcsec2() / 16728).toBeCloseTo(1.0388, 4)
  })

  it('works Webb’s NIRCam field, both modules, as 0.002689 square degrees', () => {
    expect(nircamFieldDeg2()).toBeCloseTo(0.0026889, 6)
    expect(ARCSEC2_PER_DEG2).toBe(12_960_000)
  })
})

describe('Roman against Hubble', () => {
  it('has 217.7 Hubble infrared pictures in one Roman picture (0.281 / 0.0012907), beside NASA’s three statements', () => {
    expect(romanOverHubbleField()).toBeCloseTo(217.7, 1)
    expect(compareValues(romanOverHubbleField(), NASA_FIELD.headlineTimes)).toBe('more') // "at least 100 times"
    expect(romanOverHubbleField() / NASA_FIELD.headlineTimes).toBeCloseTo(2.177, 3)
    expect(compareValues(romanOverHubbleField(), NASA_FIELD.technicalTimes)).toBe('more') // "≈200x"
    expect(romanOverHubbleField() / NASA_FIELD.technicalTimes).toBeCloseTo(1.0885, 4)
    expect(nasaAndromedaPerRomanPicture()).toBe(216) // 432 pointings for two
    expect(romanOverHubbleField() / nasaAndromedaPerRomanPicture()).toBeCloseTo(1.0079, 4)
  })

  it('has 293.7 times as many pixels, more than the field ratio, because Roman’s pixels are smaller: (0.13 / 0.11) squared = 1.397', () => {
    expect(romanOverHubblePixels()).toBeCloseTo(293.7, 1)
    expect(hubbleOverRomanPixelArea()).toBeCloseTo(1.3967, 4)
    expect(romanOverHubblePixels()).toBeGreaterThan(romanOverHubbleField())
    // the pixel ratio over the pixel-area ratio is the field ratio the pixel scales would give (210.3), a little below the stated fields' 217.7
    expect(romanOverHubblePixels() / hubbleOverRomanPixelArea()).toBeCloseTo(210.3, 1)
  })

  it('has about 12.1 Hubble pictures in one of Roman’s 18 detectors, and 216 to 218 in all', () => {
    expect(hubblePicturesPerDetector()).toBeCloseTo(12.09, 2)
    expect(hubblePicturesPerDetector() * WFI.detectors).toBeCloseTo(romanOverHubbleField(), 8)
  })

  it('has 104.5 times Webb’s NIRCam field and 89.3 times Hubble’s ACS field, beside STScI’s "roughly 100 times"', () => {
    expect(WFI.activeFieldDeg2 / nircamFieldDeg2()).toBeCloseTo(104.5, 1)
    expect(WFI.activeFieldDeg2 / hubbleCameraFieldDeg2('acs')).toBeCloseTo(89.25, 2)
    expect(compareValues(WFI.activeFieldDeg2 / nircamFieldDeg2(), NASA_FIELD.nircamAcsTimes)).toBe('more')
  })

  it('counts pictures for a patch of 0.56 square degrees: 2 of Roman’s and about 434 of Hubble’s, beside NASA’s 432 pointings for two', () => {
    expect(romanPicturesIn(0.562)).toBeCloseTo(2, 2)
    expect(hubblePicturesIn(0.562)).toBeCloseTo(435.4, 1)
    expect(hubblePicturesIn(2 * WFI.activeFieldDeg2)).toBeCloseTo(2 * romanOverHubbleField(), 8)
  })

  it('has 1.43 full Moons in a Roman picture, from the Euclid chapter’s Moon', () => {
    expect(moonsIn(WFI.activeFieldDeg2)).toBeCloseTo(1.431, 3)
  })

  it('has a mirror of the same size and under a quarter of the weight: 186 / 828 = 0.2246', () => {
    expect(MIRROR.romanM).toBe(MIRROR.hubbleM)
    expect(mirrorMassFraction()).toBeCloseTo(0.2246, 4)
    expect(compareValues(mirrorMassFraction(), MIRROR.nasaFractionBelow)).toBe('less')
  })

  it('has 509 times Hubble’s data a day and 23.7 times Webb’s, and 11 terabits is 1.375 terabytes beside NASA’s 1.4', () => {
    expect(dataOverHubble()).toBeCloseTo(509.26, 2)
    expect(dataOverWebb()).toBeCloseTo(23.71, 2)
    expect(DATA.tbitPerDay / 8).toBeCloseTo(1.375, 10)
    expect(compareValues(DATA.tbitPerDay / 8, DATA.nasaTbPerDay)).toBe('less')
    expect(DATA.romanGbPerDay / 1000).toBeCloseTo(1.375, 10)
  })
})

describe('the surveys, the dates and the filters', () => {
  it('gives the wide survey’s 5,100 square degrees as 12.4 percent of the sky beside NASA’s 12 percent and 25,500 Moons', () => {
    expect(sharePercent(WIDE_SURVEY_INFOGRAPHIC.areaDeg2)).toBeCloseTo(12.36, 2)
    expect(compareValues(sharePercent(5100), WIDE_SURVEY_INFOGRAPHIC.percentOfSky)).toBe('more')
    expect(moonsIn(5100)).toBeCloseTo(25974.1, 0)
    expect(compareValues(moonsIn(5100), WIDE_SURVEY_INFOGRAPHIC.moons)).toBe('more')
    expect(SKY_AREA_DEG2).toBeCloseTo(41252.96, 2)
  })

  it('keeps every page’s values for the four surveys, with no side taken', () => {
    expect(SURVEYS.map((s) => s.id)).toEqual(['wide', 'time', 'bulge', 'plane'])
    const wide = SURVEYS[0]
    expect(wide.coreSurveysPage).toContain('over 5,000')
    expect(wide.plannedObservationsPage).toContain('2,000')
    expect(wide.rotac).toContain('2,700')
    expect(wide.infographic).toContain('5,100')
  })

  it('counts the days from launch to L2 as 100, beside NASA’s "three-month journey"', () => {
    const launch = Date.UTC(2026, 7, 30)
    const l2 = Date.UTC(2026, 11, 8)
    expect((l2 - launch) / 86_400_000).toBe(DATES.journeyDays)
    expect(DATES.journeyDays).toBeGreaterThan(DATES.nasaJourneyMonths * 30)
  })

  it('has eight filters inside 0.48 to 2.3 micrometres, with the wide one spanning 0.927 to 2.0', () => {
    expect(WFI_FILTERS).toHaveLength(8)
    for (const f of WFI_FILTERS) {
      expect(f.fromUm).toBeGreaterThanOrEqual(WFI.band.fromUm)
      expect(f.toUm).toBeLessThanOrEqual(WFI.band.toUm)
      expect(f.effectiveUm).toBeGreaterThan(f.fromUm)
      expect(f.effectiveUm).toBeLessThan(f.toUm)
    }
    expect(WFI_FILTERS.find((f) => f.id === 'f146')).toMatchObject({ fromUm: 0.927, toUm: 2.0, effectiveUm: 1.464 })
  })
})

describe('the two guesses', () => {
  it('has six choices each, in order', () => {
    expect(FIELD_CHOICES.map((c) => c.factor)).toEqual([3, 10, 30, 100, 300, 1000])
    expect(PIXEL_CHOICES.map((c) => c.factor)).toEqual([10, 30, 100, 300, 1000, 3000])
  })

  it('uses the nearest choice on the log: 217.7 and 293.7 are both nearest 300', () => {
    const n = romanNumbers()
    expect(n.fieldChoice).toBe('f300')
    expect(n.pixelChoice).toBe('p300')
    expect(nearestChoiceId(FIELD_CHOICES, 217.7)).toBe('f300')
    expect(nearestChoiceId(PIXEL_CHOICES, 293.7)).toBe('p300')
    // NASA's "at least 100" would have the nearest choice 100: the choice is about the calculated number
    expect(nearestChoiceId(FIELD_CHOICES, 100)).toBe('f100')
  })

  it('marks both guesses and only the matching ones as matched, with exactly one match each', () => {
    const m = markGuesses('f300', 'p300')
    expect(m.field.matched).toBe(true)
    expect(m.pixels.matched).toBe(true)
    const wrong = markGuesses('f10', 'p3000')
    expect(wrong.field).toEqual({ guess: 'f10', answer: 'f300', matched: false })
    expect(wrong.pixels).toEqual({ guess: 'p3000', answer: 'p300', matched: false })
    expect(markGuesses(null, null).field.matched).toBe(false)
    for (const c of FIELD_CHOICES) expect(markGuesses(c.id, null).field.matched).toBe(c.id === 'f300')
    for (const c of PIXEL_CHOICES) expect(markGuesses(null, c.id).pixels.matched).toBe(c.id === 'p300')
  })

  it('draws a field guess as a patch of Roman’s picture and caps a guess beyond it (300 Hubble pictures is more than one Roman picture)', () => {
    expect(fieldGuessCount('f100')).toBe(100)
    expect(fieldGuessPatch('f100').share).toBeCloseTo(0.4593, 4)
    expect(fieldGuessPatch('f100').exceeds).toBe(false)
    expect(fieldGuessPatch('f30').share).toBeCloseTo(0.1378, 4)
    const big = fieldGuessPatch('f300')
    expect(big.exceeds).toBe(true)
    expect(big.share).toBe(1)
    expect(big.uncappedShare).toBeCloseTo(1.378, 3)
    expect(fieldGuessPatch('f1000').uncappedShare).toBeCloseTo(4.593, 3)
  })

  it('draws a pixel guess as a block of squares (one per million pixels) and caps the largest', () => {
    expect(pixelGuessSquares('p300').squares).toBeCloseTo(308.5, 1)
    expect(pixelGuessSquares('p300').drawn).toBe(308)
    expect(pixelGuessSquares('p300').exceeds).toBe(false)
    expect(pixelGuessSquares('p100').squares).toBeCloseTo(102.8, 1)
    expect(pixelGuessSquares('p1000').squares).toBeCloseTo(1028.2, 1)
    expect(pixelGuessSquares('p1000').drawn).toBe(PIXEL_BLOCK_CAP)
    expect(pixelGuessSquares('p1000').exceeds).toBe(true)
    // Roman's real block is 302 squares
    expect(romanNumbers().romanPixels / 1e6).toBeCloseTo(301.99, 2)
  })

  it('does not depend on a guess: the real numbers are the same whatever is chosen', () => {
    const before = JSON.stringify(romanNumbers())
    markGuesses('f3', 'p3000')
    expect(JSON.stringify(romanNumbers())).toBe(before)
  })

  it('lays out Picture 1 to one scale: 18 detectors of 0.125 degree fit in the 0.8 by 0.4 box, and 21 by 11 Hubble pictures fit its grid', () => {
    expect(detectorSideDeg()).toBeCloseTo(0.12517, 4)
    expect(detectorBlockDeg().width).toBeCloseTo(0.751, 3)
    expect(detectorBlockDeg().height).toBeCloseTo(0.3755, 3)
    expect(detectorBlockDeg().width).toBeLessThan(WFI.widthDeg)
    expect(detectorBlockDeg().height).toBeLessThan(WFI.heightDeg)
    expect(hubbleIrSidesDeg().width).toBeCloseTo(0.03778, 4)
    const g = hubbleGridInBox()
    expect(g.columns).toBe(21)
    expect(g.rows).toBe(11)
    expect(g.total).toBe(231)
    expect(g.boxDeg2).toBeCloseTo(0.32, 6)
  })

  it('Part 2: the starting camera is Roman’s, so every comparison reads "the same" (1 time) and the jumps give the three cameras', () => {
    const r = trialReadout(TRIAL_START)
    expect(r.pixels).toBe(301_989_888)
    expect(r.fieldDeg2).toBeCloseTo(romanFieldFromNumbers(), 12)
    expect(r.fieldDeg2).toBeCloseTo(0.28195, 4)
    expect(r.timesRomanField).toBeCloseTo(1, 12)
    expect(r.moons).toBeCloseTo(1.436, 3)
    expect(r.hubblePictures).toBeCloseTo(218.4, 1)
    expect(r.timesHubblePixels).toBeCloseTo(293.7, 1)
    expect(TRIAL_JUMPS.map((j) => j.id)).toEqual(['roman', 'hubble', 'romanHubblePixels'])
  })

  it('Part 2: Hubble’s camera as a trial gives one picture of its own field, and Roman with Hubble’s pixels is 1.40 times the field', () => {
    const h = trialReadout(TRIAL_JUMPS[1].camera)
    expect(h.pixels).toBe(1_028_196)
    expect(h.timesHubblePixels).toBeCloseTo(1, 12)
    expect(h.fieldDeg2).toBeCloseTo((1014 * 1014 * 0.13 * 0.13) / 12960000, 12)
    const rh = trialReadout(TRIAL_JUMPS[2].camera)
    expect(rh.timesRomanField).toBeCloseTo((0.13 / 0.11) ** 2, 10)
    expect(rh.pixels).toBe(301_989_888)
  })

  it('Part 2: fewer detectors, fewer pixels and a smaller pixel all shrink the field; the layout puts at most six detectors in a row', () => {
    expect(trialReadout({ detectors: 9, pixelsPerSide: 4096, pixelScaleArcsec: 0.11 }).fieldDeg2).toBeCloseTo(romanFieldFromNumbers() / 2, 10)
    expect(trialReadout({ detectors: 18, pixelsPerSide: 2048, pixelScaleArcsec: 0.11 }).fieldDeg2).toBeCloseTo(romanFieldFromNumbers() / 4, 10)
    expect(trialReadout({ detectors: 18, pixelsPerSide: 4096, pixelScaleArcsec: 0.055 }).fieldDeg2).toBeCloseTo(romanFieldFromNumbers() / 4, 10)
    expect(trialLayout(18)).toEqual({ columns: 6, rows: 3 })
    expect(trialLayout(4)).toEqual({ columns: 4, rows: 1 })
    expect(trialLayout(7)).toEqual({ columns: 6, rows: 2 })
    expect(nircamModuleSideDeg()).toBeCloseTo(0.036667, 5)
  })
})


describe('Part 3: the check-up, the four telescopes and the trial comparison', () => {
  it('the check-up sets each worked number beside its reference, with no cut-off (only more, less or the same)', () => {
    const rows = checkUpRows()
    const r = (id: string) => rows.find((x) => x.id === id)!
    expect(rows).toHaveLength(11)
    expect(r('fieldVs200').value).toBeCloseTo(217.7, 1)
    expect(r('fieldVs200').reference).toBe(200)
    expect(r('fieldVs200').comparison).toBe('more')
    expect(r('fieldVs100').comparison).toBe('more')
    expect(r('fieldVsAndromeda').reference).toBe(216)
    expect(r('fieldVsAndromeda').ratio).toBeCloseTo(1.0079, 3)
    expect(r('pixelsVsNasa').value).toBe(301_989_888)
    expect(r('pixelsVsNasa').comparison).toBe('more')
    expect(r('pixelsVsJpl').reference).toBe(288_000_000)
    expect(r('fieldFromPixels').value).toBeCloseTo(0.28195, 4)
    expect(r('fieldFromPixels').comparison).toBe('more')
    expect(r('hubbleFieldFromPixels').value).toBeCloseTo(17376.5, 1)
    expect(r('hubbleFieldFromPixels').reference).toBe(16728)
    expect(r('hubbleFieldFromPixels').comparison).toBe('more')
    expect(r('nircamVs100').value).toBeCloseTo(104.5, 1)
    expect(r('mirrorFraction').value).toBeCloseTo(0.2246, 4)
    expect(r('mirrorFraction').comparison).toBe('less')
    expect(r('dataBits').value).toBeCloseTo(1.375, 6)
    expect(r('dataBits').comparison).toBe('less')
    expect(r('surveyShare').value).toBeCloseTo(12.36, 2)
    expect(r('surveyShare').comparison).toBe('more')
    expect(wideSurveyMoons().value).toBeCloseTo(25974.1, 1)
    expect(wideSurveyMoons().comparison).toBe('more')
  })

  it('the four telescopes: mirror, field, pixels and each field over Hubble’s infrared field', () => {
    const rows = fourTelescopes()
    const r = (id: string) => rows.find((x) => x.id === id)!
    expect(rows.map((x) => x.id)).toEqual(['hubble', 'webb', 'euclid', 'roman'])
    expect(r('hubble').fieldOverHubble).toBe(1)
    expect(r('roman').fieldOverHubble).toBeCloseTo(217.7, 1)
    expect(r('webb').fieldOverHubble).toBeCloseTo(2.083, 2)
    expect(r('euclid').fieldOverHubble).toBeCloseTo(387.4, 0)
    expect(r('webb').pixels).toBeNull()
    expect(r('roman').pixels).toBe(301_989_888)
    expect(r('hubble').pixels).toBe(1_028_196)
    expect(r('euclid').pixels).toBeGreaterThan(600_000_000)
    expect(r('euclid').mirrorM).toBe(1.2)
  })

  it('the trial comparison reads "the same" in every row at the starting values and moves when a setting changes', () => {
    const start = trialComparison(TRIAL_START)
    expect(start.allStart).toBe(true)
    for (const v of [start.detectors, start.pixelsPerSide, start.pixelScaleArcsec, start.pixels, start.fieldDeg2, start.hubblePictures]) {
      expect(v.comparison).toBe('the same')
      expect(v.ratio).toBeCloseTo(1, 12)
    }
    const half = trialComparison({ detectors: 9, pixelsPerSide: 4096, pixelScaleArcsec: 0.11 })
    expect(half.allStart).toBe(false)
    expect(half.detectors.comparison).toBe('less')
    expect(half.pixelsPerSide.comparison).toBe('the same')
    expect(half.pixels.ratio).toBeCloseTo(0.5, 12)
    expect(half.fieldDeg2.ratio).toBeCloseTo(0.5, 12)
    const coarse = trialComparison({ detectors: 18, pixelsPerSide: 4096, pixelScaleArcsec: 0.13 })
    expect(coarse.pixels.comparison).toBe('the same')
    expect(coarse.fieldDeg2.ratio).toBeCloseTo((0.13 / 0.11) ** 2, 10)
    expect(coarse.fieldDeg2.comparison).toBe('more')
  })
})
