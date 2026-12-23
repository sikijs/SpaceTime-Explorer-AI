import { describe, it, expect } from 'vitest'
import {
  AREA_JUMPS,
  areaRows,
  checkUp,
  EUCLID_RESULTS,
  skyAreaByBands,
  trialComparison,
  ONE_THIRD_PERCENT,
  AREA_SLIDER_DEG2,
  areaReadout,
  cameraReadout,
  EUCLID_PART_TWO_DEFAULTS,
  areaFromMoons,
  areaFromSharePercent,
  ARCSEC_PER_DEG,
  compareValues,
  ESA_MOONS,
  ESA_TIMES_HUBBLE,
  EUCLID_FIELD_ABOUT_DEG2,
  EUCLID_FIELD_ESA_DEG2,
  EUCLID_FIELD_NISP_DEG2,
  EUCLID_FIELD_VIS_DEG2,
  EUCLID_TECH,
  euclidNumbers,
  fieldDeg2,
  fieldRatio,
  FIRST_RELEASE,
  HUBBLE_CAMERAS,
  hubbleFieldDeg2,
  impliedTargetDeg2,
  markGuesses,
  MOON_CHOICES,
  moonAreaDeg2,
  moonGuessAreaDeg2,
  moonGuessCount,
  moonsIn,
  nearestChoiceId,
  picturesIn,
  QUICK_RELEASE,
  releasePercentOfTarget,
  SHARE_CHOICES,
  shareGuessAreaDeg2,
  shareGuessPercent,
  sharePercent,
  SKY_AREA_DEG2,
  skyShare,
  squareSideDeg,
  SURVEY_AREA,
} from './euclidChapter'

describe('the whole sky and the Moon', () => {
  it('works the whole sky as 4 pi steradians in square degrees: 41,252.96', () => {
    expect(SKY_AREA_DEG2).toBeCloseTo(41252.96, 2)
    // the same sum written the long way
    expect(4 * Math.PI * Math.pow(180 / Math.PI, 2)).toBeCloseTo(SKY_AREA_DEG2, 8)
    expect(Math.round(SKY_AREA_DEG2)).toBe(41253)
  })

  it('works the full Moon’s area from its half-degree width: 0.19635 square degrees', () => {
    expect(moonAreaDeg2()).toBeCloseTo(0.19635, 5)
    expect(moonAreaDeg2()).toBeCloseTo(Math.PI * 0.0625, 12)
  })

  it('counts the Moons in ESA’s three areas, beside ESA’s own counts', () => {
    expect(moonsIn(EUCLID_FIELD_ESA_DEG2)).toBeCloseTo(2.546, 3) // ESA: 2.5
    expect(moonsIn(QUICK_RELEASE.areaDeg2)).toBeCloseTo(321.4, 1) // ESA: more than 300
    expect(moonsIn(FIRST_RELEASE.areaDeg2)).toBeCloseTo(9676.6, 1) // ESA: 9,500
    expect(compareValues(moonsIn(FIRST_RELEASE.areaDeg2), ESA_MOONS.firstRelease)).toBe('more')
    expect(moonsIn(FIRST_RELEASE.areaDeg2) / ESA_MOONS.firstRelease).toBeCloseTo(1.0186, 4)
    expect(compareValues(moonsIn(QUICK_RELEASE.areaDeg2), ESA_MOONS.quickRelease)).toBe('more')
    expect(moonsIn(SURVEY_AREA.paper)).toBeCloseTo(71300, -2)
  })

  it('round-trips an area through a count of Moons and through a share', () => {
    for (const area of [0.5, 63.1, 1900, 14000, 41252.96]) {
      expect(areaFromMoons(moonsIn(area))).toBeCloseTo(area, 8)
      expect(areaFromSharePercent(sharePercent(area))).toBeCloseTo(area, 8)
    }
  })
})

describe('the share of the sky', () => {
  it('gives 33.9 percent for the paper’s 14,000 and 36.4 for ESA’s pre-launch 15,000: both "more than a third"', () => {
    expect(sharePercent(SURVEY_AREA.paper)).toBeCloseTo(33.94, 2)
    expect(sharePercent(SURVEY_AREA.esaPreLaunch)).toBeCloseTo(36.36, 2)
    expect(skyShare(SURVEY_AREA.paper)).toBeGreaterThan(1 / 3)
    expect(skyShare(SURVEY_AREA.esaPreLaunch)).toBeGreaterThan(1 / 3)
    expect(skyShare(SKY_AREA_DEG2)).toBe(1)
  })

  it('gives the first release as 4.6 percent of the sky, and 13.6 percent of the target (ESA says 14)', () => {
    expect(sharePercent(FIRST_RELEASE.areaDeg2)).toBeCloseTo(4.606, 3)
    expect(releasePercentOfTarget()).toBeCloseTo(13.571, 3)
    expect(compareValues(releasePercentOfTarget(), FIRST_RELEASE.percentOfTarget)).toBe('less')
    expect(impliedTargetDeg2()).toBeCloseTo(13571.4, 1)
    expect(compareValues(impliedTargetDeg2(), SURVEY_AREA.paper)).toBe('less')
  })

  it('counts the pictures of 0.5 square degrees in the survey: 28,000 (a plain division)', () => {
    expect(picturesIn(SURVEY_AREA.paper, EUCLID_FIELD_ESA_DEG2)).toBe(28000)
    expect(picturesIn(FIRST_RELEASE.areaDeg2, EUCLID_FIELD_ESA_DEG2)).toBe(3800)
  })
})

describe('Euclid against Hubble', () => {
  it('works each Hubble camera’s field from its arcseconds: UVIS 0.002025, IR 0.001291, ACS 0.003148 square degrees', () => {
    expect(ARCSEC_PER_DEG).toBe(3600)
    expect(hubbleFieldDeg2('uvis')).toBeCloseTo(0.002025, 6)
    expect(hubbleFieldDeg2('ir')).toBeCloseTo(0.0012907, 6)
    expect(hubbleFieldDeg2('acs')).toBeCloseTo(0.0031485, 6)
    expect(fieldDeg2(162, 162)).toBe(hubbleFieldDeg2('uvis'))
    expect(HUBBLE_CAMERAS).toHaveLength(3)
  })

  it('gives the ratios with 0.5 and 0.55 square degrees, and shows ESA’s 270 sits with UVIS at about 0.55', () => {
    expect(fieldRatio(EUCLID_FIELD_ESA_DEG2, 'uvis')).toBeCloseTo(246.9, 1)
    expect(fieldRatio(EUCLID_FIELD_ABOUT_DEG2, 'uvis')).toBeCloseTo(271.6, 1)
    expect(fieldRatio(EUCLID_FIELD_ESA_DEG2, 'ir')).toBeCloseTo(387.4, 1)
    expect(fieldRatio(EUCLID_FIELD_ABOUT_DEG2, 'ir')).toBeCloseTo(426.1, 1)
    expect(fieldRatio(EUCLID_FIELD_ESA_DEG2, 'acs')).toBeCloseTo(158.8, 1)
    expect(fieldRatio(EUCLID_FIELD_ABOUT_DEG2, 'acs')).toBeCloseTo(174.7, 1)
    expect(compareValues(fieldRatio(EUCLID_FIELD_ESA_DEG2, 'uvis'), ESA_TIMES_HUBBLE)).toBe('less')
    expect(compareValues(fieldRatio(EUCLID_FIELD_ABOUT_DEG2, 'uvis'), ESA_TIMES_HUBBLE)).toBe('more')
    expect(fieldRatio(EUCLID_FIELD_ABOUT_DEG2, 'uvis') / ESA_TIMES_HUBBLE).toBeCloseTo(1.006, 3)
  })

  it('holds the two instrument pages’ fields beside ESA’s 0.5: 0.558 (VIS) and 0.551 (NISP)', () => {
    expect(EUCLID_FIELD_VIS_DEG2).toBeCloseTo(0.558, 3)
    expect(EUCLID_FIELD_NISP_DEG2).toBeCloseTo(0.551, 3)
    expect(EUCLID_FIELD_ABOUT_DEG2).toBeGreaterThan(EUCLID_FIELD_NISP_DEG2 - 0.002)
    expect(EUCLID_FIELD_ABOUT_DEG2).toBeLessThan(EUCLID_FIELD_VIS_DEG2)
  })
})

describe('the two guesses', () => {
  it('has six choices each, in order', () => {
    expect(SHARE_CHOICES.map((c) => c.factor)).toEqual([1, 3, 10, 30, 60, 100])
    expect(MOON_CHOICES.map((c) => c.factor)).toEqual([10, 100, 1000, 10000, 100000, 1000000])
  })

  it('uses the nearest choice on the log: 33.9 percent is nearest 30, and 9,677 Moons is nearest 10,000', () => {
    const n = euclidNumbers()
    expect(n.shareChoice).toBe('s30')
    expect(n.moonChoice).toBe('m10k')
    expect(nearestChoiceId(SHARE_CHOICES, 33.94)).toBe('s30')
    expect(nearestChoiceId(MOON_CHOICES, 9676.8)).toBe('m10k')
    // 36.4 percent (ESA's pre-launch area) gives the same nearest choice
    expect(nearestChoiceId(SHARE_CHOICES, 36.36)).toBe('s30')
  })

  it('marks both guesses and only the matching ones as matched, with exactly one match each', () => {
    const m = markGuesses('s30', 'm10k')
    expect(m.share.matched).toBe(true)
    expect(m.moons.matched).toBe(true)
    const wrong = markGuesses('s3', 'm100')
    expect(wrong.share).toEqual({ guess: 's3', answer: 's30', matched: false })
    expect(wrong.moons).toEqual({ guess: 'm100', answer: 'm10k', matched: false })
    expect(markGuesses(null, null).share.matched).toBe(false)
    for (const c of SHARE_CHOICES) expect(markGuesses(c.id, null).share.matched).toBe(c.id === 's30')
    for (const c of MOON_CHOICES) expect(markGuesses(null, c.id).moons.matched).toBe(c.id === 'm10k')
  })

  it('draws a guess as a patch of the right area, and caps a guess beyond the whole sky', () => {
    expect(shareGuessPercent('s60')).toBe(60)
    expect(shareGuessAreaDeg2('s30')).toBeCloseTo(12375.9, 1)
    expect(shareGuessAreaDeg2('s100')).toBeCloseTo(SKY_AREA_DEG2, 8)
    expect(moonGuessCount('m10k')).toBe(10000)
    const ten = moonGuessAreaDeg2('m10k')
    expect(ten.areaDeg2).toBeCloseTo(1963.5, 1)
    expect(ten.exceeds).toBe(false)
    const hundredK = moonGuessAreaDeg2('m100k')
    expect(hundredK.areaDeg2).toBeCloseTo(19634.95, 1)
    expect(hundredK.exceeds).toBe(false)
    const million = moonGuessAreaDeg2('m1m')
    expect(million.exceeds).toBe(true)
    expect(million.areaDeg2).toBeCloseTo(SKY_AREA_DEG2, 8)
    expect(million.uncappedDeg2).toBeCloseTo(196349.5, 0)
  })

  it('does not depend on a guess: the real numbers are the same whatever is chosen', () => {
    const before = JSON.stringify(euclidNumbers())
    markGuesses('s1', 'm1m')
    expect(JSON.stringify(euclidNumbers())).toBe(before)
  })
})

describe('the constants against the pages', () => {
  it('holds the survey and release figures the pages give', () => {
    expect(SURVEY_AREA).toEqual({ paper: 14000, esaPreLaunch: 15000 })
    expect(FIRST_RELEASE.areaDeg2).toBe(1900)
    expect(FIRST_RELEASE.percentOfTarget).toBe(14)
    expect(FIRST_RELEASE.galaxiesMillion).toBe(900)
    expect(FIRST_RELEASE.date).toBe('12 November 2026')
    expect(QUICK_RELEASE.areaDeg2).toBe(63.1)
    expect(FIRST_RELEASE.paperWideDeg2 + FIRST_RELEASE.paperDeepDeg2).toBe(2052)
  })

  it('holds Euclid’s technical facts as the pages give them', () => {
    expect(EUCLID_TECH.launchDate).toBe('1 July 2023')
    expect(EUCLID_TECH.mirrorM).toBe(1.2)
    expect(EUCLID_TECH.visBandNm).toEqual({ from: 550, to: 900 })
    expect(EUCLID_TECH.nispBandNm).toEqual({ from: 900, to: 2000 })
    expect(EUCLID_TECH.nasaShares).toEqual({ normal: 5, darkMatter: 27, darkEnergy: 68 })
    expect(EUCLID_TECH.surveyStart).toBe('14 February 2024')
    expect(EUCLID_TECH.progress).toEqual({ deg2: 5000, date: '31 March 2026' })
  })
})

describe('the Moon beside one Euclid picture', () => {
  it('draws one picture of 0.5 square degrees as a square 0.707 degrees on a side, beside a Moon half a degree across', () => {
    expect(squareSideDeg(EUCLID_FIELD_ESA_DEG2)).toBeCloseTo(0.7071, 4)
    expect(squareSideDeg(EUCLID_FIELD_ESA_DEG2) / 0.5).toBeCloseTo(1.4142, 4)
    // the square's area over the Moon's area is the count of Moons in one picture
    expect(squareSideDeg(EUCLID_FIELD_ESA_DEG2) ** 2 / moonAreaDeg2()).toBeCloseTo(moonsIn(EUCLID_FIELD_ESA_DEG2), 10)
  })
})

describe('Part 2: the trial area and camera', () => {
  it('starts on the first big release and the UVIS camera, the same as Picture 2 and ESA’s 270', () => {
    expect(EUCLID_PART_TWO_DEFAULTS).toEqual({ areaDeg2: 1900, camera: 'uvis' })
    expect(areaReadout(1900, 'uvis').moons).toBeCloseTo(euclidNumbers().releaseMoons, 10)
    expect(areaReadout(1900, 'uvis').sharePercent).toBeCloseTo(euclidNumbers().releaseSharePercent, 10)
  })

  it('has a slider that holds every jump value, and the jumps the pages give', () => {
    expect(AREA_SLIDER_DEG2.min).toBe(0.5)
    expect(AREA_SLIDER_DEG2.max).toBeCloseTo(SKY_AREA_DEG2, 8)
    for (const j of AREA_JUMPS) {
      expect(j.areaDeg2).toBeGreaterThanOrEqual(AREA_SLIDER_DEG2.min)
      expect(j.areaDeg2).toBeLessThanOrEqual(AREA_SLIDER_DEG2.max + 1e-9)
    }
    expect(AREA_JUMPS.map((j) => j.areaDeg2)).toEqual([0.5, 63.1, 1900, 14000, 15000, SKY_AREA_DEG2])
  })

  it('reads a share, Moons and pictures from an area: the whole sky is 100 percent, one picture is 2.55 Moons and 1 picture', () => {
    const sky = areaReadout(SKY_AREA_DEG2, 'uvis')
    expect(sky.sharePercent).toBeCloseTo(100, 8)
    expect(sky.moons).toBeCloseTo(210099.6, 1)
    expect(sky.euclidPictures).toBeCloseTo(82505.9, 1)
    const one = areaReadout(0.5, 'uvis')
    expect(one.moons).toBeCloseTo(2.546, 3)
    expect(one.euclidPictures).toBe(1)
    expect(one.hubblePictures).toBeCloseTo(246.9, 1)
    expect(areaReadout(14000, 'ir').hubblePictures).toBeCloseTo(14000 / 0.0012907, -3)
  })

  it('gives each camera’s field in degrees and the ratios beside ESA’s 270', () => {
    const u = cameraReadout('uvis')
    expect(u.widthDeg).toBeCloseTo(0.045, 6)
    expect(u.fieldDeg2).toBeCloseTo(0.002025, 6)
    expect(u.ratioEsa).toBeCloseTo(246.9, 1)
    expect(u.ratioAbout).toBeCloseTo(271.6, 1)
    expect(cameraReadout('ir').heightDeg).toBeCloseTo(0.034167, 5)
    expect(cameraReadout('acs').ratioEsa).toBeCloseTo(158.8, 1)
  })
})

describe('the results', () => {
  it('adds up the whole sky by bands and gets the sphere’s 41,253: the same', () => {
    expect(skyAreaByBands()).toBeCloseTo(SKY_AREA_DEG2, 3)
    expect(skyAreaByBands(1000)).toBeCloseTo(SKY_AREA_DEG2, 0)
    expect(compareValues(SKY_AREA_DEG2, skyAreaByBands())).toBe('the same')
  })

  it('has a nine-row check-up, each with a real reference and a reading in words only', () => {
    const rows = checkUp()
    expect(rows.map((r) => r.id)).toEqual(['skyTwoWays', 'thirdOfSky', 'moonsFirst', 'moonsQuick', 'moonsPicture', 'releasePercent', 'ratioEsaField', 'ratioAboutField', 'surveyTwoPages'])
    for (const r of rows) expect(['the same', 'more', 'less']).toContain(r.comparison)
  })

  it('reads each row the way the specification says', () => {
    const row = (id: string) => checkUp().find((r) => r.id === id)!
    expect(row('skyTwoWays').comparison).toBe('the same')
    expect(row('thirdOfSky').comparison).toBe('more')
    expect(row('thirdOfSky').value).toBeCloseTo(33.94, 2)
    expect(row('thirdOfSky').reference).toBeCloseTo(ONE_THIRD_PERCENT, 10)
    expect(row('thirdOfSky').ratio).toBeCloseTo(1.0181, 4)
    expect(row('moonsFirst').comparison).toBe('more')
    expect(row('moonsFirst').ratio).toBeCloseTo(1.0186, 4)
    expect(row('moonsQuick').comparison).toBe('more')
    expect(row('moonsPicture').comparison).toBe('more')
    expect(row('moonsPicture').ratio).toBeCloseTo(1.0186, 4)
    expect(row('releasePercent').comparison).toBe('less')
    expect(row('releasePercent').ratio).toBeCloseTo(0.9694, 4)
    expect(row('ratioEsaField').comparison).toBe('less')
    expect(row('ratioEsaField').ratio).toBeCloseTo(0.9145, 4)
    expect(row('ratioAboutField').comparison).toBe('more')
    expect(row('ratioAboutField').ratio).toBeCloseTo(1.006, 3)
    expect(row('surveyTwoPages').comparison).toBe('less')
    expect(row('surveyTwoPages').ratio).toBeCloseTo(0.9333, 4)
  })

  it('tables six real areas with their share, Moons and pictures, the whole sky last at 100 percent', () => {
    const rows = areaRows()
    expect(rows.map((r) => r.id)).toEqual(['picture', 'quick', 'first', 'survey', 'surveyEsa', 'sky'])
    expect(rows[2].moons).toBeCloseTo(9676.6, 1)
    expect(rows[3].sharePercent).toBeCloseTo(33.94, 2)
    expect(rows[4].sharePercent).toBeCloseTo(36.36, 2)
    expect(rows[5].sharePercent).toBeCloseTo(100, 8)
    expect(rows[0].pictures).toBe(1)
    expect(rows[3].pictures).toBe(28000)
  })

  it('compares the trial values with the starting values: the same at the start, and moving when a setting changes', () => {
    const start = trialComparison(1900, 'uvis')
    expect(start.allStart).toBe(true)
    for (const v of [start.areaDeg2, start.sharePercent, start.moons, start.hubblePictures, start.ratio]) expect(v.comparison).toBe('the same')
    const moved = trialComparison(14000, 'uvis')
    expect(moved.allStart).toBe(false)
    expect(moved.areaDeg2.comparison).toBe('more')
    expect(moved.moons.ratio).toBeCloseTo(14000 / 1900, 8)
    expect(moved.ratio.comparison).toBe('the same')
    const ir = trialComparison(1900, 'ir')
    expect(ir.allStart).toBe(false)
    expect(ir.areaDeg2.comparison).toBe('the same')
    expect(ir.hubblePictures.comparison).toBe('more')
    expect(ir.ratio.ratio).toBeCloseTo(387.4 / 246.9, 2)
  })

  it('holds the field guide’s facts as the pages give them', () => {
    expect(EUCLID_RESULTS.firstRelease.strongLensCandidates).toBe(15000)
    expect(EUCLID_RESULTS.mostDistantQuasar).toEqual({ date: '24 November 2026', millionYearsAfterBigBang: 630 })
    expect(EUCLID_RESULTS.iceFix.moreLightPercent).toBe(15)
  })
})
