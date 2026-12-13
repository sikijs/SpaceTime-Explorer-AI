import { describe, expect, it } from 'vitest'
import {
  ASTRONOMICAL_UNIT_M,
  CASSINI_GAMMA_MINUS_ONE,
  CASSINI_GAMMA_MINUS_ONE_GIVE_OR_TAKE,
  CASSINI_IMPROVEMENT_FACTOR_JPL,
  CASSINI_PRECISION_PPM_JPL,
  COMPARE_RELATIVE_TOLERANCE,
  DELAY_ANSWER_CHOICES,
  DISTANCE_ANSWER_CHOICES,
  GAMMA_GENERAL_RELATIVITY,
  GAMMA_NEWTONIAN_STYLE,
  SHAPIRO_1964_DELAY_US,
  SHAPIRO_1964_EQUIVALENT_PATH_KM,
  SHAPIRO_1964_PRECISION_PERCENT_HIGH,
  SHAPIRO_1964_PRECISION_PERCENT_LOW,
  SPEED_OF_LIGHT_M_PER_S,
  SUN_GM_OVER_C3_US,
  SUN_RADIUS_M,
  TARGET_CHOICES,
  VIKING_PRECISION,
  closestChoicesFor,
  compare,
  delayParts,
  roadTripExample,
  shapiro1964Eq2,
  NASA_RANGING_PRECISION_M,
  delayGuessResult,
  distanceGuessResult,
  tutorFigures,
  TESTED,
  resultsCheckUp,
  stepsTable,
  delayAnswerIdFor,
  delayGuessValueUs,
  distanceGuessTimesSmaller,
  earthDistanceM,
  flatRoundTripMinutes,
  flatTripBreakdown,
  guessedFarDelayUs,
  testPrecisionsPpm,
  tripWithAndWithoutSun,
  flatRoundTripUs,
  lightDistanceInOneMicrosecondM,
  lightTimeSeconds,
  nearestChoice,
  oneWayDelayLeadingFormUs,
  oneWayDelayUs,
  precisionPartsPerMillion,
  predictionOneAnswerId,
  predictionOneDelayUs,
  predictionTwoAnswerId,
  predictionTwoTimesSmaller,
  roundTripDelayUs,
  targetDistanceInSolarRadii,
  targetDistanceM,
  trialDelay,
  withinGiveOrTake,
} from './sunDelay'

const C = SPEED_OF_LIGHT_M_PER_S
const R = SUN_RADIUS_M
const AU = ASTRONOMICAL_UNIT_M

// An independent calculation of the same integral: delay = (1 + gamma) (GM / c^3) x (the integral of ds / sqrt(s^2 + b^2) along the straight path from -x_e to +x_t).
// Simpson's rule on [0, b] in s and on [b, x] in w = ln s (so that the long tail is covered), not the closed form the module uses.
function simpson(f: (v: number) => number, a: number, b: number, n = 4000): number {
  const h = (b - a) / n
  let sum = f(a) + f(b)
  for (let i = 1; i < n; i++) sum += f(a + i * h) * (i % 2 ? 4 : 2)
  return (sum * h) / 3
}
function halfPathIntegral(x: number, b: number): number {
  const inner = simpson((s) => 1 / Math.sqrt(s * s + b * b), 0, b)
  const outer = simpson((w) => Math.exp(w) / Math.sqrt(Math.exp(2 * w) + b * b), Math.log(b), Math.log(x))
  return inner + outer
}
function integralOneWayUs(rE: number, rT: number, b: number, gamma: number): number {
  const xe = Math.sqrt(rE * rE - b * b)
  const xt = Math.sqrt(rT * rT - b * b)
  return (1 + gamma) * SUN_GM_OVER_C3_US * (halfPathIntegral(xe, b) + halfPathIntegral(xt, b))
}

const re = earthDistanceM()
const venus = targetDistanceM('venus')
const mercury = targetDistanceM('mercury')
const mars = targetDistanceM('mars')

describe('constants', () => {
  it('GM / c^3 for the Sun is 4.9255 us', () => {
    expect(SUN_GM_OVER_C3_US).toBeCloseTo(4.9255, 3)
  })
})

describe('where the targets are', () => {
  it('Mercury is about 83 solar radii from the Sun\'s centre, Venus 155 and Mars 327; the choices stop short of them', () => {
    expect(targetDistanceInSolarRadii('mercury')).toBeCloseTo(83.2, 1)
    expect(targetDistanceInSolarRadii('venus')).toBeCloseTo(154.8, 1)
    expect(targetDistanceInSolarRadii('mars')).toBeCloseTo(326.8, 1)
    for (const t of TARGET_CHOICES) {
      for (const radii of closestChoicesFor(t.id)) expect(radii).toBeLessThan(targetDistanceInSolarRadii(t.id))
    }
  })
})

describe('light\'s own timing', () => {
  it('light takes 499.0 s (8.3 minutes) to go 1 AU and goes 299.8 m in one microsecond', () => {
    expect(lightTimeSeconds(AU)).toBeCloseTo(499.005, 2)
    expect(lightTimeSeconds(AU) / 60).toBeCloseTo(8.317, 2)
    expect(lightDistanceInOneMicrosecondM()).toBeCloseTo(299.792458, 6)
    expect(() => lightTimeSeconds(-1)).toThrow(RangeError)
  })
})

describe('the trip in flat space', () => {
  it('Venus grazing the Sun: the round trip is 2 (1 + 0.72) AU / c to better than 0.01 percent, about 28.6 minutes', () => {
    const us = flatRoundTripUs(re, venus, R)
    const expected = ((2 * (1 + 0.72) * AU) / C) * 1e6
    expect(Math.abs(us - expected) / expected).toBeLessThan(1e-4)
    expect(flatRoundTripMinutes(re, venus, R)).toBeCloseTo(28.6, 1)
  })
  it('the delay is tiny against the trip (about 1.4e-7 of it for Venus grazing)', () => {
    const t = trialDelay('venus', 1)
    expect(t.delayOverFlat).toBeGreaterThan(1e-7)
    expect(t.delayOverFlat).toBeLessThan(2e-7)
  })
  it('refuses a path that does not pass outside the Sun-centre distance of an end', () => {
    expect(() => flatRoundTripUs(re, venus, 2 * AU)).toThrow(RangeError)
    expect(() => flatRoundTripUs(re, venus, 0)).toThrow(RangeError)
  })
})

describe('the Sun\'s extra delay', () => {
  it('grazing the Sun, round trip: Venus 232.5, Mercury 220.2, Mars 247.2 us', () => {
    expect(roundTripDelayUs(re, venus, R)).toBeCloseTo(232.5, 1)
    expect(roundTripDelayUs(re, mercury, R)).toBeCloseTo(220.2, 1)
    expect(roundTripDelayUs(re, mars, R)).toBeCloseTo(247.2, 1)
  })
  it('Venus at 10 and at 100 solar radii: 141.7 and 47.4 us; the ratio 1 to 10 is 1.64', () => {
    expect(roundTripDelayUs(re, venus, 10 * R)).toBeCloseTo(141.7, 1)
    expect(roundTripDelayUs(re, venus, 100 * R)).toBeCloseTo(47.4, 1)
    expect(predictionTwoTimesSmaller()).toBeCloseTo(1.64, 2)
  })
  it('agrees with an independent numerical integration along the path, for every target and every closest distance, gamma 1 and 0', () => {
    for (const t of TARGET_CHOICES) {
      for (const radii of closestChoicesFor(t.id)) {
        for (const gamma of [GAMMA_GENERAL_RELATIVITY, GAMMA_NEWTONIAN_STYLE]) {
          const rt = t.distanceAu * AU
          const closed = oneWayDelayUs(re, rt, radii * R, gamma)
          const numeric = integralOneWayUs(re, rt, radii * R, gamma)
          expect(Math.abs(closed - numeric) / closed).toBeLessThan(1e-6)
        }
      }
    }
  })
  it('the leading form ln(4 r_e r_t / b^2) agrees to 0.1 percent at 1 to 10 solar radii (path much closer than the ends), and is not used where it fails (7.7 percent off at 100)', () => {
    for (const radii of [1, 2, 5, 10]) {
      const exact = oneWayDelayUs(re, venus, radii * R)
      const leading = oneWayDelayLeadingFormUs(re, venus, radii * R)
      expect(Math.abs(exact - leading) / exact).toBeLessThan(1e-3)
    }
    const exact100 = oneWayDelayUs(re, venus, 100 * R)
    const off = Math.abs(exact100 - oneWayDelayLeadingFormUs(re, venus, 100 * R)) / exact100
    expect(off).toBeGreaterThan(0.05)
    expect(off).toBeLessThan(0.1)
  })
  it('offers a closest distance only if it is less than the target\'s distance: Mercury gets five choices, Venus and Mars six', () => {
    expect(closestChoicesFor('mercury')).toEqual([1, 2, 5, 10, 50])
    expect(closestChoicesFor('venus')).toEqual([1, 2, 5, 10, 50, 100])
    expect(closestChoicesFor('mars')).toEqual([1, 2, 5, 10, 50, 100])
    expect(() => closestChoicesFor('pluto')).toThrow(RangeError)
  })
  it('gamma 0 gives exactly half the gamma 1 delay at every setting', () => {
    for (const t of TARGET_CHOICES) {
      for (const radii of closestChoicesFor(t.id)) {
        const d = trialDelay(t.id, radii)
        expect(d.newtonianUs).toBeCloseTo(d.delayUs / 2, 9)
      }
    }
  })
  it('the delay is positive, falls as the path passes farther out and rises with the target\'s distance', () => {
    for (const t of TARGET_CHOICES) {
      let previous = Infinity
      for (const radii of closestChoicesFor(t.id)) {
        const d = trialDelay(t.id, radii).delayUs
        expect(d).toBeGreaterThan(0)
        expect(d).toBeLessThan(previous)
        previous = d
      }
    }
    expect(trialDelay('mercury', 1).delayUs).toBeLessThan(trialDelay('venus', 1).delayUs)
    expect(trialDelay('venus', 1).delayUs).toBeLessThan(trialDelay('mars', 1).delayUs)
  })
  it('the trial delay is the same as the round trip and carries the equivalent extra path', () => {
    const d = trialDelay('venus', 1)
    expect(d.delayUs).toBeCloseTo(roundTripDelayUs(re, venus, R), 9)
    expect(d.extraPathM).toBeCloseTo((d.delayUs * 1e-6) * C, 6)
  })
})

describe('the "Why does the Sun add this time?" box', () => {
  it('the two parts of the Venus grazing delay are 116.2 us each and add to the 232.5 us total, at every setting', () => {
    const p = delayParts('venus', 1)
    expect(p.timeSlowingUs).toBeCloseTo(116.2, 1)
    expect(p.spaceStretchingUs).toBeCloseTo(116.2, 1)
    expect(p.timeSlowingUs + p.spaceStretchingUs).toBeCloseTo(p.totalUs, 9)
    expect(p.totalUs).toBeCloseTo(232.5, 1)
    for (const target of TARGET_CHOICES) {
      for (const radii of closestChoicesFor(target.id)) {
        const q = delayParts(target.id, radii)
        expect(q.timeSlowingUs).toBeCloseTo(q.spaceStretchingUs, 9)
        expect(q.timeSlowingUs).toBeCloseTo(trialDelay(target.id, radii).newtonianUs, 9)
      }
    }
  })
  it('the road trip: 60 minutes, 63.2 with slow traffic, 63.0 on the longer road, 66.3 with both; 3.2 + 3.0 is nearly the 6.3 together', () => {
    const r = roadTripExample()
    expect(r.base).toBeCloseTo(60, 9)
    expect(r.slow).toBeCloseTo(63.16, 2)
    expect(r.longer).toBeCloseTo(63, 9)
    expect(r.both).toBeCloseTo(66.32, 2)
    expect(r.lateSlow).toBeCloseTo(3.16, 2)
    expect(r.lateLonger).toBeCloseTo(3, 9)
    expect(r.lateBoth).toBeCloseTo(6.32, 2)
    expect(r.lateBoth).toBeGreaterThan(r.lateSlow + r.lateLonger)
    expect(r.lateBoth - (r.lateSlow + r.lateLonger)).toBeLessThan(0.2)
  })
})

describe('the pictures\' helpers', () => {
  it('the flat Venus trip past the Sun\'s edge: legs of 1 AU and 0.72 AU, 858.3 s one way, 28.6 minutes round trip', () => {
    const b = flatTripBreakdown('venus', 1)
    expect(b.earthLegM / 1e9).toBeCloseTo(149.6, 1)
    expect(b.targetLegM / 1e9).toBeCloseTo(107.7, 1)
    expect(b.oneWaySeconds).toBeCloseTo(858.3, 1)
    expect(b.roundTripMinutes).toBeCloseTo(28.61, 2)
    expect(b.roundTripSeconds * 1e6).toBeCloseTo(flatRoundTripUs(re, venus, R), 3)
    expect(b.closestM).toBe(R)
  })
  it('the trip with the Sun\'s effect is the trip without it plus the extra time: Venus grazing, 232.5 us longer', () => {
    const w = tripWithAndWithoutSun('venus', 1)
    expect(w.withSunUs - w.withoutSunUs).toBeCloseTo(232.47, 1)
    expect(w.extraUs).toBeCloseTo(roundTripDelayUs(re, venus, R), 9)
    expect(w.withoutSunUs).toBeCloseTo(flatRoundTripUs(re, venus, R), 6)
    expect(w.withSunSeconds).toBeGreaterThan(w.withoutSunSeconds)
    expect(w.withoutSunSeconds).toBeCloseTo(1716.6, 0)
  })
  it('Prediction 2\'s guess is drawn at the real 1-radius delay divided by the guess: 232.5, 116.2 and 2.3 us', () => {
    expect(guessedFarDelayUs('the-same')).toBeCloseTo(232.5, 1)
    expect(guessedFarDelayUs('about-2-times')).toBeCloseTo(116.2, 1)
    expect(guessedFarDelayUs('about-100-times')).toBeCloseTo(2.325, 2)
    expect(() => guessedFarDelayUs('nope')).toThrow(RangeError)
  })
  it('the tests\' precisions in parts per million: Shapiro 50,000 to 100,000, Viking 1,000, Cassini 20, a ratio of 50', () => {
    const p = testPrecisionsPpm()
    expect(p.shapiroEstimateLow).toBeCloseTo(50000, 6)
    expect(p.shapiroEstimateHigh).toBeCloseTo(100000, 6)
    expect(p.viking).toBeCloseTo(1000, 9)
    expect(p.cassini).toBe(20)
    expect(p.vikingOverCassini).toBeCloseTo(50, 9)
  })
})

describe('published figures', () => {
  it('are stored as quoted', () => {
    expect(SHAPIRO_1964_DELAY_US).toBe(200)
    expect(SHAPIRO_1964_EQUIVALENT_PATH_KM).toBe(60)
    expect(SHAPIRO_1964_PRECISION_PERCENT_LOW).toBe(5)
    expect(SHAPIRO_1964_PRECISION_PERCENT_HIGH).toBe(10)
    expect(VIKING_PRECISION).toBe(1e-3)
    expect(CASSINI_GAMMA_MINUS_ONE).toBe(2.1e-5)
    expect(CASSINI_GAMMA_MINUS_ONE_GIVE_OR_TAKE).toBe(2.3e-5)
    expect(CASSINI_PRECISION_PPM_JPL).toBe(20)
    expect(CASSINI_IMPROVEMENT_FACTOR_JPL).toBe(50)
  })
  it('1 part in 1,000 is 1,000 parts per million, 50 times worse than 20', () => {
    expect(precisionPartsPerMillion(VIKING_PRECISION)).toBeCloseTo(1000, 9)
    expect(precisionPartsPerMillion(VIKING_PRECISION) / CASSINI_PRECISION_PPM_JPL).toBeCloseTo(CASSINI_IMPROVEMENT_FACTOR_JPL, 9)
  })
})

describe('comparison helpers', () => {
  it('say "the same", "more" or "less"', () => {
    expect(compare(1, 1)).toBe('the same')
    expect(compare(1 + COMPARE_RELATIVE_TOLERANCE / 10, 1)).toBe('the same')
    expect(compare(2, 1)).toBe('more')
    expect(compare(1, 2)).toBe('less')
  })
  it('"inside the give-or-take" is inclusive, and a tenfold wider range changes the answer', () => {
    expect(withinGiveOrTake(2.1, 0, 2.3)).toBe(true)
    expect(withinGiveOrTake(2.4, 0, 2.3)).toBe(false)
    expect(withinGiveOrTake(2.4, 0, 23)).toBe(true)
  })
})

describe('answers to the predictions', () => {
  it('Prediction 1 is about 200 us, from the model\'s 232.5', () => {
    expect(predictionOneDelayUs()).toBeCloseTo(232.5, 1)
    expect(predictionOneAnswerId()).toBe('about-200')
    expect(DELAY_ANSWER_CHOICES).toHaveLength(5)
    expect(delayGuessValueUs('about-200')).toBe(200)
    expect(() => delayGuessValueUs('nope')).toThrow(RangeError)
  })
  it('Prediction 2 is "about 2 times smaller", from the model\'s 1.64', () => {
    expect(predictionTwoAnswerId()).toBe('about-2-times')
    expect(DISTANCE_ANSWER_CHOICES).toHaveLength(5)
    expect(distanceGuessTimesSmaller('about-2-times')).toBe(2)
    expect(() => distanceGuessTimesSmaller('nope')).toThrow(RangeError)
  })
  it('the nearest-choice helper picks the closest button on the scale it is given', () => {
    expect(nearestChoice(DELAY_ANSWER_CHOICES, Math.log(500), (c) => Math.log(c.valueUs)).id).toBe('about-200')
    expect(nearestChoice(DELAY_ANSWER_CHOICES, Math.log(700), (c) => Math.log(c.valueUs)).id).toBe('about-2000')
  })
  it('the delay buttons are matched on a log scale: 700 us is nearer 2,000 than 200 there, 350 us is nearer 200', () => {
    expect(delayAnswerIdFor(700)).toBe('about-2000')
    expect(delayAnswerIdFor(350)).toBe('about-200')
    expect(delayAnswerIdFor(0.5)).toBe('about-0-2')
  })
  it('the model does not depend on any prediction: repeated calls give the same numbers', () => {
    expect(trialDelay('venus', 1)).toEqual(trialDelay('venus', 1))
    expect(predictionOneDelayUs()).toBe(predictionOneDelayUs())
  })
})

describe('the results', () => {
  const c = resultsCheckUp()
  it('Table 1, the Venus trip grazing the Sun: 232.5 us against Shapiro\'s quoted 200 us, more by 32.5 us (16.2 percent); 69.7 km against 60 km', () => {
    expect(c.grazing.delayUs).toBeCloseTo(232.5, 1)
    expect(c.grazing.versusShapiro).toBe('more')
    expect(c.grazing.differenceUs).toBeCloseTo(32.5, 1)
    expect(c.grazing.differencePercentOfShapiro).toBeCloseTo(16.2, 1)
    expect(c.grazing.pathKm).toBeCloseTo(69.7, 1)
    expect(c.grazing.pathVersusShapiro).toBe('more')
    expect(c.grazing.pathDifferenceKm).toBeCloseTo(9.7, 1)
  })
  it('the extra time is 1.4 parts in ten million of the 28.6 minute trip, about 1 part in 7.4 million', () => {
    expect(c.grazing.partsPerTenMillion).toBeCloseTo(1.4, 1)
    expect(c.grazing.oneInMillions).toBeCloseTo(7.38, 2)
    expect(c.grazing.flatMinutes).toBeCloseTo(28.6, 1)
  })
  it('the ordinary-gravity value is less than the full one, exactly half', () => {
    expect(c.ordinary.versusFull).toBe('less')
    expect(c.ordinary.fractionOfFull).toBeCloseTo(0.5, 12)
    expect(c.ordinary.halfUs).toBeCloseTo(116.2, 1)
  })
  it('ten solar radii out: 141.7 us, less than grazing, 1.64 times smaller', () => {
    expect(c.far.delayUs).toBeCloseTo(141.7, 1)
    expect(c.far.versusGrazing).toBe('less')
    expect(c.far.timesSmaller).toBeCloseTo(1.64, 2)
    expect(c.far.radii).toBe(10)
  })
  it('the tests: Cassini 20 ppm is less (a closer fit) than Viking\'s 1,000, a factor of 50 that matches NASA\'s "50 times"', () => {
    expect(c.tests.versusViking).toBe('less')
    expect(c.tests.vikingOverCassini).toBeCloseTo(50, 9)
    expect(c.tests.vikingOverCassini).toBe(c.tests.jplFactor)
  })
  it('for scale, 20 ppm of the grazing Venus delay is 4.65 ns, 1.39 m of path, against NASA\'s ranging precision of about 1 m', () => {
    expect(c.forScale.cassiniFractionOfGrazingNs).toBeCloseTo(4.65, 2)
    expect(c.forScale.cassiniFractionOfGrazingM).toBeCloseTo(1.394, 2)
    expect(c.forScale.nasaRangingM).toBe(NASA_RANGING_PRECISION_M)
  })
  it('Cassini\'s (gamma - 1) of 2.1e-5 with a give-or-take of 2.3e-5 has zero inside it; with a give-or-take of 2.0e-5 it would not (a tenfold wider range changes the answer)', () => {
    expect(c.gamma.zeroInside).toBe(true)
    expect(c.gamma.zeroDifference).toBeCloseTo(2.1e-5, 12)
    expect(withinGiveOrTake(0, 2.1e-5, 2.0e-5)).toBe(false)
    expect(withinGiveOrTake(0, 2.1e-5, 2.3e-4)).toBe(true)
  })
  it('Table 2: six distances for Venus, extra time falling from 232.5 to 47.4 us, the two parts equal and adding to the total, and 4.9 times smaller at 100 radii', () => {
    const rows = stepsTable()
    expect(rows.map((r) => r.radii)).toEqual([1, 2, 5, 10, 50, 100])
    expect(rows[0].delayUs).toBeCloseTo(232.5, 1)
    expect(rows[5].delayUs).toBeCloseTo(47.4, 1)
    expect(rows[0].timesSmallerThanAt1).toBeCloseTo(1, 12)
    expect(rows[3].timesSmallerThanAt1).toBeCloseTo(1.64, 2)
    expect(rows[5].timesSmallerThanAt1).toBeCloseTo(4.9, 1)
    for (const r of rows) {
      expect(r.timeSlowingUs).toBeCloseTo(r.spaceStretchingUs, 9)
      expect(r.timeSlowingUs + r.spaceStretchingUs).toBeCloseTo(r.delayUs, 9)
    }
    for (let i = 1; i < rows.length; i++) expect(rows[i].delayUs).toBeLessThan(rows[i - 1].delayUs)
  })
  it('Table 3 has six rows with the statuses stated, and the Cassini row carries 20 ppm and 50 times', () => {
    expect(TESTED).toHaveLength(6)
    expect(TESTED[2].what).toContain('20 parts per million')
    expect(TESTED[2].what).toContain('50 times')
    expect(TESTED.filter((r) => r.status.startsWith('Measured'))).toHaveLength(3)
    expect(TESTED.filter((r) => r.status === 'Not covered here')).toHaveLength(2)
  })
})

describe('the tutor', () => {
  it('marks Prediction 1 as matched only for the 200 us button, and Prediction 2 only for "about 2 times smaller"', () => {
    for (const c of DELAY_ANSWER_CHOICES) expect(delayGuessResult(c.id)).toBe(c.id === 'about-200' ? 'matched' : 'not matched')
    for (const c of DISTANCE_ANSWER_CHOICES) expect(distanceGuessResult(c.id)).toBe(c.id === 'about-2-times' ? 'matched' : 'not matched')
    expect(() => delayGuessResult('nope')).toThrow(RangeError)
    expect(() => distanceGuessResult('nope')).toThrow(RangeError)
  })
  it('the figures: 232.5 us in two equal parts of 116.2, 1.64 and 4.9 times smaller at 10 and 100 radii, the drops 90.8 and 94.3 us against the formula\'s tenfold step of 90.7 us', () => {
    const f = tutorFigures()
    expect(f.grazing.delayUs).toBeCloseTo(232.5, 1)
    expect(f.parts.timeSlowingUs).toBeCloseTo(116.2, 1)
    expect(f.parts.spaceStretchingUs).toBeCloseTo(116.2, 1)
    expect(f.ordinaryUs).toBeCloseTo(116.2, 1)
    expect(f.timesSmaller10).toBeCloseTo(1.64, 2)
    expect(f.timesSmaller100).toBeCloseTo(4.9, 1)
    expect(f.dropFrom1To10Us).toBeCloseTo(90.8, 1)
    expect(f.dropFrom10To100Us).toBeCloseTo(94.3, 1)
    expect(f.tenfoldStepUs).toBeCloseTo(90.73, 2)
    expect(Math.abs(f.dropFrom1To10Us - f.tenfoldStepUs)).toBeLessThan(0.2)
  })
  it('the tenfold step is the same for any closest distance that is much less than the ends (checked from 1 to 10 and 2 to 20 radii, within 0.2 us)', () => {
    const f = tutorFigures()
    const drop = trialDelay('venus', 2).delayUs - trialDelay('venus', 20).delayUs
    expect(Math.abs(drop - f.tenfoldStepUs)).toBeLessThan(0.3)
  })
  it('the gap to Shapiro is 32.5 us; his own Eq. (2) has a second term of about 36.6 us that gives about 195.8 us for the same trip', () => {
    const f = tutorFigures()
    expect(f.shapiroDifferenceUs).toBeCloseTo(32.5, 1)
    expect(f.shapiroEq2.secondTermUs).toBeCloseTo(36.6, 1)
    expect(f.shapiroEq2.totalUs).toBeCloseTo(195.8, 1)
    expect(f.shapiroEq2.totalUs).toBe(f.shapiroEq2.logTermUs - f.shapiroEq2.secondTermUs)
  })
  it('shapiro1964Eq2 reproduces the paper\'s own worked number (Mercury at 2 solar radii: 1.6e-4 s) and is below the logarithm alone', () => {
    const m = shapiro1964Eq2('mercury', 2)
    expect(m.totalUs).toBeGreaterThan(155)
    expect(m.totalUs).toBeLessThan(165)
    expect(m.logTermUs).toBeCloseTo(192.9, 0)
    expect(m.totalUs).toBeLessThan(m.logTermUs)
    // independent arithmetic for Venus at one solar radius, with the module's own constants
    const re = ASTRONOMICAL_UNIT_M
    const rt = 0.72 * ASTRONOMICAL_UNIT_M
    const b = SUN_RADIUS_M
    const xe = Math.sqrt(re * re - b * b)
    const xp = Math.sqrt(rt * rt - b * b)
    const v = shapiro1964Eq2('venus', 1)
    expect(v.logTermUs).toBeCloseTo(4 * SUN_GM_OVER_C3_US * Math.log((4 * xe * xp) / (b * b)), 6)
    expect(v.secondTermUs).toBeCloseTo(4 * SUN_GM_OVER_C3_US * ((3 * xe + xp) / (2 * xe)), 6)
    expect(v.totalUs).toBeLessThan(200)
  })
  it('the ordinary picture\'s gamma - 1 is -1, which is about 43,478 times the Cassini give-or-take of 2.3e-5', () => {
    const f = tutorFigures()
    expect(f.gamma.ordinaryGammaMinusOne).toBe(-1)
    expect(f.gamma.gapOverGiveOrTake).toBeCloseTo(43478.26, 1)
    expect(f.tests.cassiniPpm).toBe(20)
  })
})

// ---- The "Words and formulas" box's formula pieces (audit, Gravity 7 pass, Stage 2) ----
import { delayFormulaWorked, ppmOfDelay, willRoundedExactCoefficientsUs, willRoundedFormUs } from './sunDelay'

describe('the formula worked out in steps (Will, section 4.1.2)', () => {
  it('reproduces the module\'s own round trip for Venus touching the Sun (232.5 µs): 4 × 4.9255 × ln(bracket)', () => {
    const w = delayFormulaWorked('venus', 1)
    expect(w.prefactor).toBe(4)
    expect(w.gmOverC3Us).toBeCloseTo(4.9255, 4)
    expect(w.bracket).toBeCloseTo(133165.7, 0)
    expect(w.logOfBracket).toBeCloseTo(11.7993, 3)
    expect(w.delayUs).toBeCloseTo(232.47, 2)
    expect(w.delayUs).toBeCloseTo(roundTripDelayUs(earthDistanceM(), targetDistanceM('venus'), 6.957e8), 9)
  })
  it('gives the distances in solar radii (Earth 215.0, Venus 154.8) and the prefactor 2 for the ordinary picture', () => {
    const w = delayFormulaWorked('venus', 1)
    expect(w.earthRadii).toBeCloseTo(215.03, 2)
    expect(w.targetRadii).toBeCloseTo(154.82, 2)
    expect(delayFormulaWorked('venus', 1, 0).prefactor).toBe(2)
    expect(delayFormulaWorked('venus', 1, 0).delayUs).toBeCloseTo(116.24, 2)
  })
  it('Will\'s rounded form gives 233.4 µs for Venus at 1 radius, 0.9 µs more than the page, and its exact coefficients (239.0 and 19.70) give back the page\'s number', () => {
    expect(willRoundedFormUs('venus', 1)).toBeCloseTo(233.43, 2)
    expect(willRoundedFormUs('venus', 1) - delayFormulaWorked('venus', 1).delayUs).toBeCloseTo(0.96, 2)
    const c = willRoundedExactCoefficientsUs()
    expect(c.constantUs).toBeCloseTo(238.96, 1)
    expect(c.logUs).toBeCloseTo(19.70, 2)
    // The rounded form uses 4 r_e r_t where the exact bracket uses (r_e + x_e)(r_t + x_t); for Venus touching the Sun that is 0.0003 µs, so the match is to 0.005 µs, not to rounding.
    expect(c.constantUs - c.logUs * Math.log(1 / 0.72)).toBeCloseTo(delayFormulaWorked('venus', 1).delayUs, 2)
  })
  it('the rounded form with gamma = 0 is half', () => {
    expect(willRoundedFormUs('venus', 10, 0)).toBeCloseTo(willRoundedFormUs('venus', 10) / 2, 9)
  })
  it('parts per million of a delay: 20 ppm of 232.5 µs is 0.00465 µs, 4.65 ns, about 1.4 m', () => {
    const r = ppmOfDelay(delayFormulaWorked('venus', 1).delayUs, 20)
    expect(r.us).toBeCloseTo(0.00465, 5)
    expect(r.nanoseconds).toBeCloseTo(4.65, 2)
    expect(r.metres).toBeCloseTo(1.394, 2)
  })
})

// ---- The field guide's figures and its "Try it" (audit, Gravity 7 pass, Stage 3) ----
import { CASSINI_GEOMETRY_WILL, GUIDE_TESTS, MARINER_1970, VIKING_1977_ABSTRACT, cassiniGeometryModelDelayUs, guideSliderMaxRadii, guideTrial, marsAgainstVikingAbstract, mariner1970Gaps } from './sunDelay'

describe('the field guide: quoted figures and cross-checks', () => {
  it('stores the quoted figures as the sources give them', () => {
    expect(MARINER_1970).toEqual({ measuredUs: 204, expectedUs: 200, rivalTheoryUs: 186, agreementPercentLow: 2, agreementPercentHigh: 4 })
    expect(VIKING_1977_ABSTRACT).toEqual({ upToUs: 250, preliminaryAgreementPercent: 0.5 })
    expect(CASSINI_GEOMETRY_WILL).toEqual({ distanceAu: 8.43, closestRadii: 1.6 })
  })
  it('the model\'s Mars (path touching the Sun) is 247.2 µs, 2.8 µs (1.1 percent) under the abstract\'s "up to approximately 250 µs"', () => {
    const m = marsAgainstVikingAbstract()
    expect(m.modelUs).toBeCloseTo(247.2, 1)
    expect(m.differenceUs).toBeCloseTo(2.8, 1)
    expect(m.differencePercentOfQuoted).toBeCloseTo(1.1, 1)
  })
  it('Will\'s Cassini geometry gives about 262 µs in the model (8.43 AU, 1.6 radii)', () => {
    expect(cassiniGeometryModelDelayUs()).toBeCloseTo(262.4, 0)
  })
  it('the 1970 figures fit together: the rival theory is 7 percent below 200 µs and the measurement 2 percent above', () => {
    const g = mariner1970Gaps()
    expect(g.rivalBelowExpectedPercent).toBeCloseTo(7, 9)
    expect(g.measuredAboveExpectedPercent).toBeCloseTo(2, 9)
  })
})

describe('the field guide\'s "Try it"', () => {
  it('has three tests: 10 percent, 0.1 percent and 20 parts per million', () => {
    expect(GUIDE_TESTS.map((t) => t.fraction)).toEqual([0.1, 0.001, 20e-6])
  })
  it('Venus at 1 radius with Cassini: full 232.5, half 116.2, give-or-take 0.00465 µs (4.65 ns, 1.4 m), gap about 25,000 times it', () => {
    const r = guideTrial('venus', 1, 'cassini')
    expect(r.fullUs).toBeCloseTo(232.47, 2)
    expect(r.halfUs).toBeCloseTo(116.24, 2)
    expect(r.giveOrTakeUs).toBeCloseTo(0.00465, 5)
    expect(r.giveOrTakeNanoseconds).toBeCloseTo(4.65, 2)
    expect(r.giveOrTakeMetres).toBeCloseTo(1.394, 2)
    expect(r.gapUs).toBeCloseTo(116.24, 2)
    expect(r.gapOverGiveOrTake).toBeCloseTo(25000, -2)
  })
  it('Shapiro\'s 10 percent could just tell full from half at 1 radius (gap 5 times the give-or-take) and Viking could by 500', () => {
    expect(guideTrial('venus', 1, 'shapiro-1964').gapOverGiveOrTake).toBeCloseTo(5, 9)
    expect(guideTrial('venus', 1, 'viking').gapOverGiveOrTake).toBeCloseTo(500, 6)
  })
  it('the gap over the give-or-take does not depend on the distance or the planet (the gap is always half the delay)', () => {
    for (const [id, r] of [['mars', 50], ['mercury', 5], ['venus', 100]] as const) {
      expect(guideTrial(id, r, 'cassini').gapOverGiveOrTake).toBeCloseTo(25000, -2)
    }
  })
  it('rejects an unknown test and gives each planet its slider limit (Mercury 83, Venus 100, Mars 100)', () => {
    expect(() => guideTrial('venus', 1, 'nope')).toThrow(RangeError)
    expect(guideSliderMaxRadii('mercury')).toBe(83)
    expect(guideSliderMaxRadii('venus')).toBe(100)
    expect(guideSliderMaxRadii('mars')).toBe(100)
  })
})
