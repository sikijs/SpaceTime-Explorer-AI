import { describe, it, expect } from 'vitest'
import {
  angleArcsec,
  arcsecToMicro,
  arcsecToMilli,
  auPerParsec,
  AU_METRES,
  degreesToArcsec,
  distanceForFraction,
  distanceParsecFromArcsec,
  errorFraction,
  ESA_HAIR_DISTANCE_KM,
  ESA_LIGHT_YEAR_KM,
  ESA_PARSEC_KM,
  FACTSHEET_PRECISION_MICRO_ARCSEC,
  GAIA_FACTS,
  gaiaNumbers,
  GUESS_STAR_PARSEC,
  lightYearsToParsec,
  LIGHT_YEARS_PER_PARSEC,
  markGuesses,
  microToArcsec,
  nearestChoiceId,
  parallaxArcsec,
  parallaxArcsecFromGeometry,
  parallaxArcsecGeometryParsec,
  parsecToLightYears,
  PREDICTED_PARALLAX_ERRORS_MICRO_ARCSEC,
  predictedDr4Error,
  proximaParallaxArcsec,
  proximaParsec,
  reachGuessLightYears,
  reachLightYears,
  edgeDistanceParsecForBrightness,
  GAIA_RESULTS,
  baselineRatioSixMonthsToOneDay,
  ONE_DAY_BASELINE_AU,
  oneDayJumpArcsec,
  AU_KM,
  checkUp,
  LIGHT_YEAR_KM,
  orbitWidthKm,
  parsecKm,
  predictedErrorRows,
  realStarRows,
  trialComparison,
  DISTANCE_JUMPS,
  DISTANCE_SLIDER_PC,
  distanceReadout,
  ERROR_JUMPS,
  ERROR_SLIDER_MICRO_ARCSEC,
  PART_TWO_DEFAULTS,
  precisionReadout,
  sixMonthSwingArcsec,
  shiftMicroArcsecAtLightYears,
  reachParsec,
  REACH_CHOICES,
  shiftGuessArcsec,
  SHIFT_CHOICES,
  totalCcds,
  widthForAngleKm,
} from './gaiaChapter'

describe('shift and distance (p = 1 / d, the page’s own formula from ESA’s definition of the parsec)', () => {
  it('gives 0.1 arcsecond at 10 parsecs, 10 mas at 100 and 1 mas at 1,000', () => {
    expect(parallaxArcsec(10)).toBeCloseTo(0.1, 12)
    expect(arcsecToMilli(parallaxArcsec(100))).toBeCloseTo(10, 9)
    expect(arcsecToMilli(parallaxArcsec(1000))).toBeCloseTo(1, 9)
    expect(arcsecToMicro(parallaxArcsec(10))).toBeCloseTo(100_000, 6)
  })
  it('is one arcsecond at one parsec, which is the definition', () => {
    expect(parallaxArcsec(1)).toBe(1)
  })
  it('round-trips between distance and shift', () => {
    for (const d of [0.5, 1.3, 10, 4000, 100_000]) {
      expect(distanceParsecFromArcsec(parallaxArcsec(d))).toBeCloseTo(d, 9)
    }
  })
  it('gives a smaller shift for a farther star', () => {
    let last = Infinity
    for (const d of [1, 3, 10, 30, 100, 1000, 10_000]) {
      const p = parallaxArcsec(d)
      expect(p).toBeLessThan(last)
      last = p
    }
  })
})

describe('units', () => {
  it('converts parsecs and light-years with ESA’s 3.26', () => {
    expect(LIGHT_YEARS_PER_PARSEC).toBe(3.26)
    expect(parsecToLightYears(10)).toBeCloseTo(32.6, 9)
    expect(lightYearsToParsec(parsecToLightYears(7.7))).toBeCloseTo(7.7, 9)
  })
  it('converts arcseconds, milli- and micro-arcseconds, and degrees', () => {
    expect(degreesToArcsec(1)).toBe(3600)
    expect(degreesToArcsec(0.5)).toBe(1800)
    expect(arcsecToMilli(1)).toBe(1000)
    expect(arcsecToMicro(1)).toBe(1_000_000)
    expect(microToArcsec(24)).toBeCloseTo(0.000024, 12)
    expect(arcsecToMilli(microToArcsec(24))).toBeCloseTo(0.024, 9)
  })
})

describe('the geometry, worked a second way', () => {
  it('gives the same shift from the two-views geometry as from p = 1 / d', () => {
    for (const d of [1.3, 10, 100, 1000, 40_000]) {
      expect(parallaxArcsecGeometryParsec(d)).toBeCloseTo(parallaxArcsec(d), 6)
    }
  })
  it('works the parsec out from its definition, and ESA’s "nearly 31 trillion km" and 3.26 ly agree with it', () => {
    const km = (auPerParsec() * AU_METRES) / 1000
    expect(km).toBeGreaterThan(3.0e13)
    expect(km).toBeLessThan(ESA_PARSEC_KM)
    const lightYearsPerParsec = km / ESA_LIGHT_YEAR_KM
    expect(lightYearsPerParsec).toBeGreaterThan(3.2)
    expect(lightYearsPerParsec).toBeLessThan(3.3)
    expect(Math.abs(lightYearsPerParsec - LIGHT_YEARS_PER_PARSEC) / LIGHT_YEARS_PER_PARSEC).toBeLessThan(0.01)
  })
  it('has one parsec equal to about 206,265 astronomical units', () => {
    expect(auPerParsec()).toBeCloseTo(206_264.8, 0)
  })
  it('gives a shift of one arcsecond at one parsec’s worth of astronomical units', () => {
    expect(parallaxArcsecFromGeometry(auPerParsec())).toBeCloseTo(1, 6)
  })
})

describe('Proxima Centauri (calculated here; no official page read gives its shift)', () => {
  it('is 1.30 parsecs and shifts 0.77 arcseconds', () => {
    expect(proximaParsec()).toBeCloseTo(1.3006, 3)
    expect(proximaParallaxArcsec()).toBeCloseTo(0.769, 3)
  })
  it('shifts by less than one arcsecond, as ESA says of the nearest stars', () => {
    expect(proximaParallaxArcsec()).toBeLessThan(1)
  })
})

describe('precision and reach', () => {
  it('reaches 41,700 parsecs, about 136,000 light-years, for 24 micro-arcseconds', () => {
    expect(reachParsec(24)).toBeCloseTo(41_666.7, 1)
    expect(reachLightYears(24)).toBeCloseTo(135_833, 0)
  })
  it('has a shift equal to the error at the reach', () => {
    const d = reachParsec(24)
    expect(arcsecToMicro(parallaxArcsec(d))).toBeCloseTo(24, 6)
    expect(errorFraction(24, d)).toBeCloseTo(1, 9)
  })
  it('gives the error as a fraction of the shift for ESA’s predicted errors at 1,000 parsecs', () => {
    expect(errorFraction(22, 1000)).toBeCloseTo(0.022, 6)
    expect(errorFraction(462, 1000)).toBeCloseTo(0.462, 6)
  })
  it('has a fraction that grows with distance and with error', () => {
    expect(errorFraction(24, 100)).toBeLessThan(errorFraction(24, 1000))
    expect(errorFraction(24, 1000)).toBeLessThan(errorFraction(100, 1000))
  })
  it('gives the distance at which the error is a chosen fraction of the shift, and the reach at fraction 1', () => {
    expect(distanceForFraction(24, 1)).toBeCloseTo(reachParsec(24), 9)
    expect(errorFraction(24, distanceForFraction(24, 0.1))).toBeCloseTo(0.1, 9)
  })
  it('lists ESA’s predicted errors as predictions that grow as stars get fainter', () => {
    const rows = PREDICTED_PARALLAX_ERRORS_MICRO_ARCSEC
    expect(rows).toHaveLength(9)
    for (let i = 1; i < rows.length; i++) {
      expect(rows[i].dr4).toBeGreaterThan(rows[i - 1].dr4)
      expect(rows[i].dr5).toBeGreaterThan(rows[i - 1].dr5)
    }
    for (const r of rows) expect(r.dr5).toBeLessThan(r.dr4)
    expect(predictedDr4Error(15)).toBe(22)
    expect(predictedDr4Error(20.7)).toBe(835)
    expect(predictedDr4Error(12)).toBeNull()
  })
  it('sets the factsheet’s 24 micro-arcseconds against the predicted DR4 errors: above those for brightness 13 to 15, below those from 16', () => {
    expect(FACTSHEET_PRECISION_MICRO_ARCSEC).toBe(24)
    expect(predictedDr4Error(13)!).toBeLessThan(FACTSHEET_PRECISION_MICRO_ARCSEC)
    expect(predictedDr4Error(16)!).toBeGreaterThan(FACTSHEET_PRECISION_MICRO_ARCSEC)
  })
  it('works ESA’s hair comparison: 24 micro-arcseconds spans about 0.12 mm at 1,000 km', () => {
    const mm = widthForAngleKm(microToArcsec(24), ESA_HAIR_DISTANCE_KM) * 1e6
    expect(mm).toBeCloseTo(0.116, 3)
    // a human hair is of the order of a tenth of a millimetre wide (an assumption of this test only, not a page's figure)
    expect(mm).toBeGreaterThan(0.05)
    expect(mm).toBeLessThan(0.2)
    expect(angleArcsec(widthForAngleKm(1, 1000), 1000)).toBeCloseTo(1, 9)
  })
})

describe('the two guesses', () => {
  it('asks about a star 10 parsecs away', () => {
    expect(GUESS_STAR_PARSEC).toBe(10)
    expect(parsecToLightYears(GUESS_STAR_PARSEC)).toBeCloseTo(32.6, 9)
  })
  it('has six choices each, a decade apart', () => {
    expect(SHIFT_CHOICES).toHaveLength(6)
    expect(REACH_CHOICES).toHaveLength(6)
    for (let i = 1; i < 6; i++) {
      expect(SHIFT_CHOICES[i].factor / SHIFT_CHOICES[i - 1].factor).toBeCloseTo(10, 9)
      expect(REACH_CHOICES[i].factor / REACH_CHOICES[i - 1].factor).toBeCloseTo(10, 9)
    }
  })
  it('puts the shift choice nearest 0.1 arcseconds on 0.1, and the reach choice nearest 136,000 light-years on 100,000', () => {
    expect(nearestChoiceId(SHIFT_CHOICES, 0.1)).toBe('p0_1')
    expect(nearestChoiceId(REACH_CHOICES, reachLightYears(24))).toBe('r100k')
    const n = gaiaNumbers()
    expect(n.shiftChoice).toBe('p0_1')
    expect(n.reachChoice).toBe('r100k')
  })
  it('draws each guess at the value it names, only as a marker', () => {
    expect(shiftGuessArcsec('p0_001')).toBe(0.001)
    expect(shiftGuessArcsec('p10')).toBe(10)
    expect(reachGuessLightYears('r1k')).toBe(1000)
    expect(reachGuessLightYears('r10m')).toBe(10_000_000)
  })
  it('marks a guess as matched only when it is the nearest choice', () => {
    const right = markGuesses('p0_1', 'r100k')
    expect(right.shift.matched).toBe(true)
    expect(right.reach.matched).toBe(true)
    const wrong = markGuesses('p1', 'r1m')
    expect(wrong.shift.matched).toBe(false)
    expect(wrong.reach.matched).toBe(false)
    const none = markGuesses(null, null)
    expect(none.shift.guess).toBeNull()
    expect(none.shift.matched).toBe(false)
  })
  it('gives the real numbers', () => {
    const n = gaiaNumbers()
    expect(n.shiftArcsec).toBeCloseTo(0.1, 12)
    expect(n.shiftMilliArcsec).toBeCloseTo(100, 9)
    expect(n.shiftMicroArcsec).toBeCloseTo(100_000, 6)
    expect(n.guessStarLightYears).toBeCloseTo(32.6, 9)
    expect(n.proximaShiftArcsec).toBeCloseTo(0.769, 3)
    expect(n.reachParsec).toBeCloseTo(41_666.7, 1)
    expect(n.reachLightYears).toBeCloseTo(135_833, 0)
  })
})

describe('Gaia’s facts', () => {
  it('has CCD groups that sum to 106', () => {
    expect(totalCcds()).toBe(106)
  })
  it('precesses every 63 days (not degrees), spins in 6 hours and looks about 70 times', () => {
    expect(GAIA_FACTS.precessionDays).toBe(63)
    expect(GAIA_FACTS.spinPeriodHours).toBe(6)
    expect(GAIA_FACTS.looksPerStar).toBe(70)
    expect(GAIA_FACTS.basicAngleDegrees).toBe(106.5)
  })
  it('has the DR3 counts as ESA states them, the full-astrometry count below the total', () => {
    expect(GAIA_FACTS.dr3.fullAstrometry).toBeLessThan(GAIA_FACTS.dr3.sources)
    expect(GAIA_FACTS.dr3.radialVelocities).toBeLessThan(GAIA_FACTS.dr3.fullAstrometry)
    expect(GAIA_FACTS.dr4Date).toBe('2 December 2026')
  })
})

describe('the introduction’s technical facts', () => {
  it('has launch mass equal to its three parts, and CCD groups equal to the total', async () => {
    const { GAIA_TECH } = await import('./gaiaChapter')
    expect(GAIA_TECH.payloadMassKg + GAIA_TECH.serviceMassKg + GAIA_TECH.propellantKg).toBe(GAIA_TECH.launchMassKg)
    const g = GAIA_TECH.ccdGroups
    expect(g.wavefront + g.skyMapper + g.astrometric + g.photometer + g.radialVelocity).toBe(GAIA_TECH.ccds)
    expect(GAIA_TECH.precessionDays).toBe(GAIA_FACTS.precessionDays)
    expect(GAIA_TECH.dr3.sources).toBe(GAIA_FACTS.dr3.sources)
  })
})

describe('the shift at a distance in light-years (for Picture 2’s ruler)', () => {
  it('gives 32.6 micro-arcseconds at 100,000 light-years and 326 at 10,000', () => {
    expect(shiftMicroArcsecAtLightYears(100_000)).toBeCloseTo(32.6, 6)
    expect(shiftMicroArcsecAtLightYears(10_000)).toBeCloseTo(326, 6)
    expect(shiftMicroArcsecAtLightYears(100)).toBeCloseTo(32_600, 4)
  })
  it('gives the factsheet’s 24 micro-arcseconds at the reach, and a smaller shift for every farther guess', () => {
    expect(shiftMicroArcsecAtLightYears(reachLightYears(24))).toBeCloseTo(24, 6)
    let last = Infinity
    for (const c of REACH_CHOICES) {
      const m = shiftMicroArcsecAtLightYears(c.factor)
      expect(m).toBeLessThan(last)
      last = m
    }
  })
  it('keeps every guess inside the ruler of 0.1 micro-arcsecond to 1 arcsecond', () => {
    for (const c of REACH_CHOICES) {
      const m = shiftMicroArcsecAtLightYears(c.factor)
      expect(m).toBeGreaterThan(0.1)
      expect(m).toBeLessThan(1_000_000)
    }
  })
})

describe('Part 2: the learner’s trial values', () => {
  it('starts on the star of Picture 1 and the precision of Picture 2', () => {
    expect(PART_TWO_DEFAULTS.distanceParsec).toBe(10)
    expect(PART_TWO_DEFAULTS.errorMicroArcsec).toBe(24)
    const r = distanceReadout(PART_TWO_DEFAULTS.distanceParsec)
    expect(r.shiftArcsec).toBeCloseTo(0.1, 12)
    expect(r.shiftMilliArcsec).toBeCloseTo(100, 9)
    expect(r.shiftMicroArcsec).toBeCloseTo(100_000, 6)
    expect(r.lightYears).toBeCloseTo(32.6, 9)
  })
  it('keeps every jump button inside its slider', () => {
    for (const j of DISTANCE_JUMPS) {
      expect(j.parsec).toBeGreaterThanOrEqual(DISTANCE_SLIDER_PC.min)
      expect(j.parsec).toBeLessThanOrEqual(DISTANCE_SLIDER_PC.max)
    }
    for (const j of ERROR_JUMPS) {
      expect(j.micro).toBeGreaterThanOrEqual(ERROR_SLIDER_MICRO_ARCSEC.min)
      expect(j.micro).toBeLessThanOrEqual(ERROR_SLIDER_MICRO_ARCSEC.max)
    }
  })
  it('has Proxima’s jump at 1.30 parsecs and the predictions labelled as predictions', () => {
    expect(DISTANCE_JUMPS[0].parsec).toBeCloseTo(1.3006, 3)
    expect(ERROR_JUMPS.filter((j) => j.prediction).map((j) => j.micro)).toEqual([10, 22, 59, 462])
    expect(ERROR_JUMPS.find((j) => !j.prediction)!.micro).toBe(24)
  })
  it('gives a swing between the two views of twice the shift', () => {
    expect(sixMonthSwingArcsec(10)).toBeCloseTo(0.2, 12)
    expect(distanceReadout(1000).swingArcsec).toBeCloseTo(0.002, 12)
  })
  it('gives the error as a fraction and a percent of the shift, and the shift as a multiple of the error', () => {
    const r = precisionReadout(22, 1000)
    expect(r.fraction).toBeCloseTo(0.022, 9)
    expect(r.percent).toBeCloseTo(2.2, 7)
    expect(r.shiftOverError).toBeCloseTo(1000 / 22, 6)
    expect(precisionReadout(24, reachParsec(24)).fraction).toBeCloseTo(1, 9)
  })
  it('gives the same answer from the slider’s ends as from the functions', () => {
    expect(distanceReadout(DISTANCE_SLIDER_PC.max).shiftMicroArcsec).toBeCloseTo(10, 9)
    expect(distanceReadout(DISTANCE_SLIDER_PC.min).shiftArcsec).toBeCloseTo(2, 12)
  })
})

describe('Part 3: the check-up (every number set beside a page’s figure or a second route)', () => {
  const row = (id: string) => checkUp().find((r) => r.id === id)!
  it('gives the shift of a star at 10 parsecs by the formula and by the geometry as the same number', () => {
    expect(row('formulaVsGeometry').comparison).toBe('the same')
    expect(row('formulaVsGeometry').value).toBeCloseTo(0.1, 12)
  })
  it('puts Proxima’s shift below one arcsecond, as ESA says of the nearest stars', () => {
    expect(row('proximaVsOne').comparison).toBe('less')
    expect(row('proximaVsOne').ratio).toBeCloseTo(0.769, 3)
  })
  it('works Earth’s orbit out as 299.2 million km, a little less than ESA’s "some 300 million"', () => {
    expect(orbitWidthKm()).toBeCloseTo(299_195_741.4, 0)
    expect(row('baselineVsEsa').comparison).toBe('less')
    expect(row('baselineVsEsa').ratio).toBeCloseTo(0.9973, 4)
  })
  it('works the parsec out as 30.86 trillion km (ESA: "nearly 31 trillion") and the light-year as 9.46 million million km (ESA: about 9.5)', () => {
    expect(parsecKm()).toBeCloseTo(3.0857e13, -9)
    expect(row('parsecKmVsEsa').comparison).toBe('less')
    expect(LIGHT_YEAR_KM).toBeCloseTo(9.4607e12, -8)
    expect(row('lightYearKmVsEsa').comparison).toBe('less')
    expect(AU_KM).toBeCloseTo(149_597_870.7, 1)
  })
  it('gives 3.2616 light-years to the parsec, a little more than ESA’s rounded 3.26', () => {
    expect(row('parsecLyVsEsa').value).toBeCloseTo(3.2616, 4)
    expect(row('parsecLyVsEsa').comparison).toBe('more')
    expect(Math.abs(row('parsecLyVsEsa').ratio - 1)).toBeLessThan(0.001)
  })
})

describe('Part 3: the shifts of real stars and the reach', () => {
  const rows = realStarRows()
  it('lists Proxima, 10, 100 and 1,000 parsecs and the reach, with the shifts falling as the distance grows', () => {
    expect(rows.map((r) => r.id)).toEqual(['proxima', 'pc10', 'pc100', 'pc1000', 'reach'])
    for (let i = 1; i < rows.length; i++) expect(rows[i].shiftArcsec).toBeLessThan(rows[i - 1].shiftArcsec)
  })
  it('gives the numbers the pictures show', () => {
    expect(rows[0].shiftArcsec).toBeCloseTo(0.769, 3)
    expect(rows[1].shiftMilliArcsec).toBeCloseTo(100, 9)
    expect(rows[1].swingArcsec).toBeCloseTo(0.2, 12)
    expect(rows[3].shiftMicroArcsec).toBeCloseTo(1000, 6)
    expect(rows[4].shiftMicroArcsec).toBeCloseTo(24, 6)
    expect(rows[4].lightYears).toBeCloseTo(135_833, 0)
  })
})

describe('Part 3: the table that follows the settings', () => {
  it('says "the same" in every row at the starting values', () => {
    const t = trialComparison(10, 24)
    expect(t.allStart).toBe(true)
    for (const r of [t.distanceParsec, t.shiftMicroArcsec, t.errorMicroArcsec, t.fraction, t.shiftOverError]) expect(r.comparison).toBe('the same')
  })
  it('moves with the distance: a farther star has more distance, a smaller shift, a bigger fraction and a smaller multiple', () => {
    const t = trialComparison(1000, 24)
    expect(t.allStart).toBe(false)
    expect(t.distanceParsec.comparison).toBe('more')
    expect(t.shiftMicroArcsec.comparison).toBe('less')
    expect(t.fraction.comparison).toBe('more')
    expect(t.shiftOverError.comparison).toBe('less')
    expect(t.errorMicroArcsec.comparison).toBe('the same')
    expect(t.shiftMicroArcsec.ratio).toBeCloseTo(0.01, 9)
  })
  it('moves with the precision: a smaller error gives a smaller fraction and the same shift', () => {
    const t = trialComparison(10, 10)
    expect(t.errorMicroArcsec.comparison).toBe('less')
    expect(t.shiftMicroArcsec.comparison).toBe('the same')
    expect(t.fraction.comparison).toBe('less')
    expect(t.fraction.ratio).toBeCloseTo(10 / 24, 9)
  })
  it('sets ESA’s predicted errors against the trial star’s shift as fractions', () => {
    const rows = predictedErrorRows(1000)
    expect(rows).toHaveLength(9)
    expect(rows[0].fractionDr4).toBeCloseTo(0.01, 9)
    expect(rows[2].fractionDr4).toBeCloseTo(0.022, 9)
    expect(rows[8].fractionDr4).toBeCloseTo(0.835, 9)
    for (const r of rows) expect(r.fractionDr5).toBeLessThan(r.fractionDr4)
  })
})

describe('the tutor’s question: six months or a day', () => {
  it('has Earth move about 0.0172 astronomical units in a day, and the six-month baseline about 116 times longer', () => {
    expect(ONE_DAY_BASELINE_AU).toBeCloseTo(0.017202, 5)
    expect(baselineRatioSixMonthsToOneDay()).toBeCloseTo(116.3, 1)
  })
  it('gives a day-apart jump 116 times smaller than the six-month jump', () => {
    expect(oneDayJumpArcsec(10)).toBeCloseTo(0.2 / 116.265, 6)
    expect(sixMonthSwingArcsec(10) / oneDayJumpArcsec(10)).toBeCloseTo(baselineRatioSixMonthsToOneDay(), 9)
    expect(oneDayJumpArcsec(10) * 1000).toBeCloseTo(1.72, 2)
  })
  it('makes a given error 116 times bigger beside the day-apart jump', () => {
    const ratio = 24 / (arcsecToMicro(oneDayJumpArcsec(10)) / 2) / (24 / arcsecToMicro(parallaxArcsec(10)))
    expect(ratio).toBeCloseTo(116.3, 1)
  })
})

describe('the field guide’s facts', () => {
  it('keeps ESA’s black-hole figures consistent: 3 + 23 = 26, the heaviest beyond Cygnus X-1’s 20 Suns and beyond BH3', () => {
    expect(3 + GAIA_RESULTS.dr4BlackHoles.newOnes).toBe(GAIA_RESULTS.dr4BlackHoles.total)
    expect(GAIA_RESULTS.dr4BlackHoles.heaviestSuns).toBeGreaterThan(GAIA_RESULTS.bh3.suns)
    expect(GAIA_RESULTS.bh3.suns).toBeGreaterThan(GAIA_RESULTS.bh3.previousMilkyWayRecordSuns)
    expect(GAIA_RESULTS.bh1.lightYears).toBeLessThan(GAIA_RESULTS.bh2.lightYears)
  })
  it('gives the edge distance for ESA’s predicted error of a brightness, and null for a brightness not in the table', () => {
    expect(edgeDistanceParsecForBrightness(15)).toBeCloseTo(1_000_000 / 22, 6)
    expect(edgeDistanceParsecForBrightness(20)).toBeCloseTo(1_000_000 / 462, 6)
    expect(edgeDistanceParsecForBrightness(12)).toBeNull()
    expect(edgeDistanceParsecForBrightness(13)!).toBeGreaterThan(edgeDistanceParsecForBrightness(20)!)
  })
  it('has Data Release 4 about forty times the size of Release 3 in data', () => {
    expect(GAIA_RESULTS.dr4Terabytes / GAIA_RESULTS.dr3Terabytes).toBe(40)
  })
})
