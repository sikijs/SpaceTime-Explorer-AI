import { describe, it, expect } from 'vitest'
import {
  paperExtras,
  lightTimeNs,
  acceleratorHeadOn,
  ACCELERATOR_FRACTION_OF_C,
  fermiGrb090510,
  fizeauAir1851,
  SPEED_SLIDERS,
  paperTiming,
  fizeau1851,
  MEASURED_GAMMA_SPEED_CM_PER_S,
  WATER_REFRACTIVE_INDEX,
  combineSpeeds,
  everydaySum,
  gapFromEveryday,
  relativeSpeed,
  PRESET_SHIP_SPEED,
  PRESET_PROBE_SPEED,
  lightSpeedInMovingMedium,
  fresnelDragCoefficient,
  exactDragCoefficient,
  PION_SOURCE_SPEED,
  pionFlashEveryday,
  pionFlashRule,
  measuredShareOfLightSpeed,
  measuredGiveOrTakeShare,
  measuredAgreesWithLightSpeed,
  everydayMissInGiveOrTakes,
  nearestChoice,
  SPEED_ANSWER_CHOICES,
  FLASH_ANSWER_CHOICES,
  predictionOneAnswerId,
  predictionTwoAnswerId,
  speedGuessValue,
  flashGuess,
  trainExample,
  pictureOne,
  pictureTwo,
  pictureThree,
  SHIP_SPEED_CHOICES,
  fizeauWorked,
  pionWorked,
  trialPicture,
  TRIAL_DEFAULT_SHIP_SPEED,
  TRIAL_DEFAULT_PROBE_SPEED,
  PROBE_SPEED_CHOICES,
  compare,
  resultsCheckUp,
  stepsTable,
  TESTED,
  speedGuessResult,
  flashGuessResult,
  tutorFigures,
} from './addingSpeeds'

describe('the rule for adding speeds', () => {
  it('gives the specified values', () => {
    expect(combineSpeeds(0.5, 0.5)).toBeCloseTo(0.8, 12)
    expect(combineSpeeds(0.9, 0.9)).toBeCloseTo(1.8 / 1.81, 12)
    expect(combineSpeeds(0.9, 0.9)).toBeCloseTo(0.99448, 5)
    expect(combineSpeeds(0.99, 0.99)).toBeCloseTo(1.98 / 1.9801, 12)
    expect(combineSpeeds(0.99, 0.99)).toBeCloseTo(0.99995, 5)
    expect(combineSpeeds(0.1, 0.1)).toBeCloseTo(0.19802, 5)
  })
  it('gives exactly c when either speed is c', () => {
    for (const a of [0, 0.1, 0.5, 0.99, 1]) {
      expect(combineSpeeds(a, 1)).toBeCloseTo(1, 12)
      expect(combineSpeeds(1, a)).toBeCloseTo(1, 12)
    }
  })
  it('never reaches c from two speeds below c', () => {
    for (const a of [0, 0.1, 0.5, 0.9, 0.99, 0.9999])
      for (const b of [0, 0.1, 0.5, 0.9, 0.99, 0.9999]) expect(combineSpeeds(a, b)).toBeLessThan(1)
  })
  it('is symmetric, and adding nothing changes nothing', () => {
    expect(combineSpeeds(0.3, 0.8)).toBeCloseTo(combineSpeeds(0.8, 0.3), 14)
    expect(combineSpeeds(0.7, 0)).toBeCloseTo(0.7, 14)
    expect(combineSpeeds(0, 0.7)).toBeCloseTo(0.7, 14)
  })
  it('is within 0.1 percent of the everyday sum for small speeds', () => {
    expect(Math.abs(combineSpeeds(0.01, 0.01) / everydaySum(0.01, 0.01) - 1)).toBeLessThan(0.001)
  })
  it('rejects speeds outside 0 to c', () => {
    expect(() => combineSpeeds(-0.1, 0.5)).toThrow(RangeError)
    expect(() => combineSpeeds(0.5, 1.1)).toThrow(RangeError)
    expect(() => combineSpeeds(Number.NaN, 0.5)).toThrow(RangeError)
  })
})

describe('the gap from the everyday sum', () => {
  it('is 0.2 for 0.5 and 0.5 and grows with the ship speed for a fixed probe speed', () => {
    expect(gapFromEveryday(0.5, 0.5)).toBeCloseTo(0.2, 12)
    expect(gapFromEveryday(0.1, 0.5)).toBeLessThan(gapFromEveryday(0.5, 0.5))
    expect(gapFromEveryday(0.5, 0.5)).toBeLessThan(gapFromEveryday(0.9, 0.5))
  })
  it('is a when the probe is light (everyday sum 1 + a, rule 1)', () => {
    expect(gapFromEveryday(0.5, 1)).toBeCloseTo(0.5, 12)
  })
})

describe('the speed seen the other way', () => {
  it('recovers the probe speed relative to the ship', () => {
    for (const [a, b] of [[0.5, 0.5], [0.9, 0.1], [0.99, 0.5], [0.1, 0.9]]) {
      expect(relativeSpeed(combineSpeeds(a, b), a)).toBeCloseTo(b, 10)
    }
  })
})

describe('light in moving water (Fizeau, von Laue)', () => {
  it('gives the Fresnel coefficient 1 - 1/n^2 for small water speeds', () => {
    expect(fresnelDragCoefficient(1.33)).toBeCloseTo(0.4347, 4)
    expect(fresnelDragCoefficient(Math.sqrt(1.78))).toBeCloseTo(1 - 1 / 1.78, 12)
    const vOverC = 10 / 299792458 // water at 10 m/s
    expect(Math.abs(exactDragCoefficient(1.33, vOverC) / fresnelDragCoefficient(1.33) - 1)).toBeLessThan(0.001)
  })
  it('is below the full everyday addition and above the still-water speed', () => {
    const v = 1e-6
    const still = 1 / 1.33
    const moving = lightSpeedInMovingMedium(1.33, v)
    expect(moving).toBeGreaterThan(still)
    expect(moving).toBeLessThan(still + v)
  })
  it('has no drag in a vacuum (n = 1) and rejects n below 1', () => {
    expect(fresnelDragCoefficient(1)).toBe(0)
    expect(lightSpeedInMovingMedium(1, 0.3)).toBeCloseTo(1, 12)
    expect(() => fresnelDragCoefficient(0.9)).toThrow(RangeError)
  })
})

describe('the CERN test of 1964', () => {
  it('compares the everyday sum, the rule and the measurement', () => {
    expect(pionFlashEveryday()).toBeCloseTo(1.99975, 10)
    expect(pionFlashRule()).toBeCloseTo(1, 10)
    expect(PION_SOURCE_SPEED).toBe(0.99975)
  })
  it('has a measured value within its give-or-take of c, and far from the everyday sum', () => {
    expect(measuredShareOfLightSpeed()).toBeCloseTo(2.9977 / 2.9979, 10)
    expect(measuredGiveOrTakeShare()).toBeCloseTo(0.0004 / 2.9979, 10)
    expect(measuredAgreesWithLightSpeed()).toBe(true)
    expect(everydayMissInGiveOrTakes()).toBeGreaterThan(1000)
  })
})

describe('the answers', () => {
  it('Prediction 1 is 0.8 c and Prediction 2 is about c', () => {
    expect(PRESET_SHIP_SPEED).toBe(0.5)
    expect(PRESET_PROBE_SPEED).toBe(0.5)
    expect(predictionOneAnswerId()).toBe('point8')
    expect(predictionTwoAnswerId()).toBe('about-c')
  })
  it('the nearest-answer helper picks the closest button', () => {
    expect(nearestChoice(SPEED_ANSWER_CHOICES, 0.84, (c) => c.value).id).toBe('point8')
    expect(nearestChoice(SPEED_ANSWER_CHOICES, 0.96, (c) => c.value).id).toBe('one')
    expect(nearestChoice(FLASH_ANSWER_CHOICES, 1.7, (c) => c.value).id).toBe('about-1.5c')
  })
})

describe('independence from predictions', () => {
  it('gives the same results however often it is called (nothing stored)', () => {
    const first = [combineSpeeds(0.5, 0.5), pionFlashRule(), fresnelDragCoefficient(1.33)]
    predictionOneAnswerId()
    predictionTwoAnswerId()
    expect([combineSpeeds(0.5, 0.5), pionFlashRule(), fresnelDragCoefficient(1.33)]).toEqual(first)
  })
})

describe('the guess marks', () => {
  it('Prediction 1 marks sit at the speed each button names', () => {
    expect(speedGuessValue('point8')).toBe(0.8)
    expect(speedGuessValue('one')).toBe(1)
    expect(speedGuessValue('point5')).toBe(0.5)
    expect(() => speedGuessValue('nope')).toThrow(RangeError)
  })
  it('Prediction 2 marks sit at the speed each button names, and only "less than c" is a marker only', () => {
    expect(flashGuess('about-2c')).toEqual({ value: 2, markerOnly: false })
    expect(flashGuess('about-c')).toEqual({ value: 1, markerOnly: false })
    expect(flashGuess('less-than-c').markerOnly).toBe(true)
    expect(() => flashGuess('nope')).toThrow(RangeError)
  })
})

describe('the run pictures', () => {
  it('the train: 1 + 20 = 21 m/s, and the rule differs from it only by a factor of about 2 x 10^-16', () => {
    const t = trainExample()
    expect(t.everyday).toBe(21)
    expect(t.excess).toBeCloseTo(2.2253e-16, 19)
  })
  it('Picture 1: the preset gives 1.0 c everyday and 0.8 c by the rule, a gap of 0.2 c', () => {
    const p = pictureOne()
    expect(p.everyday).toBeCloseTo(1, 12)
    expect(p.rule).toBeCloseTo(0.8, 12)
    expect(p.gap).toBeCloseTo(0.2, 12)
  })
  it('Picture 2: the everyday sum adds all of the water speed and the rule adds 1 - 1/n^2 of it', () => {
    const p = pictureTwo()
    expect(p.everydayShare).toBe(1)
    expect(p.ruleShare).toBeCloseTo(0.4382, 4)
    expect(p.stillWaterSpeed).toBeCloseTo(1 / Math.sqrt(1.78), 12)
    expect(p.measured).toBe(0.434)
    expect(p.measuredGiveOrTake).toBe(0.02)
  })
  it('Picture 3: the flash is 1.99975 c everyday, c by the rule, and every ship gives c by the rule', () => {
    const p = pictureThree()
    expect(p.everyday).toBeCloseTo(1.99975, 10)
    expect(p.rule).toBeCloseTo(1, 10)
    expect(p.measured).toBeCloseTo(2.9977 / 2.9979, 10)
    expect(p.flashFromShips.map((r) => r.ship)).toEqual([...SHIP_SPEED_CHOICES])
    for (const r of p.flashFromShips) {
      expect(r.rule).toBeCloseTo(1, 12)
      expect(r.everyday).toBeCloseTo(1 + r.ship, 12)
    }
  })
})

describe('the worked moment of Picture 2', () => {
  it('follows 1 - 1/n^2 step by step', () => {
    const w = fizeauWorked()
    expect(w.nSquared).toBeCloseTo(1.78, 10)
    expect(w.oneOverNSquared).toBeCloseTo(0.5618, 4)
    expect(w.share).toBeCloseTo(1 - w.oneOverNSquared, 12)
    expect(w.share).toBeCloseTo(0.4382, 4)
    expect(w.stillWaterSpeed).toBeCloseTo(0.7495, 4)
  })
  it('the example water speed gives a denominator of 1 to about 2.5 parts in 100 million, and the exact share agrees with 1 - 1/n^2 to 1 part in 10 million', () => {
    const w = fizeauWorked()
    expect(w.exampleWaterShareOfC).toBeCloseTo(3.3356e-8, 12)
    expect(w.exampleDenominatorExcess).toBeCloseTo(2.5e-8, 10)
    expect(Math.abs(w.exampleExactShare / w.share - 1)).toBeLessThan(1e-7)
  })
})

describe('the worked moment of Picture 3', () => {
  it('has the same top and bottom when the probe is light, so the result is exactly 1', () => {
    const w = pionWorked()
    expect(w.top).toBeCloseTo(1.99975, 10)
    expect(w.bottom).toBeCloseTo(1.99975, 10)
    expect(w.result).toBeCloseTo(1, 12)
  })
  it('gives the 1964 figures in km/s: 299 790 for c, 299 770 measured, give-or-take 40, difference 20, and about 599 505 for the everyday sum', () => {
    const w = pionWorked()
    expect(w.lightKmPerS).toBeCloseTo(299790, 6)
    expect(w.measuredKmPerS).toBeCloseTo(299770, 6)
    expect(w.giveOrTakeKmPerS).toBeCloseTo(40, 6)
    expect(w.differenceFromLightKmPerS).toBeCloseTo(20, 6)
    expect(w.everydayKmPerS).toBeCloseTo(599505.05, 1)
    expect(w.giveOrTakePercentOfLight).toBeCloseTo(0.01334, 4)
  })
})

describe('the trial drawing (Drawing A)', () => {
  it('starts at the preset and reproduces Picture 1 for it', () => {
    expect(TRIAL_DEFAULT_SHIP_SPEED).toBe(0.5)
    expect(TRIAL_DEFAULT_PROBE_SPEED).toBe(0.5)
    const t = trialPicture(TRIAL_DEFAULT_SHIP_SPEED, TRIAL_DEFAULT_PROBE_SPEED)
    expect(t.rule).toBeCloseTo(0.8, 12)
    expect(t.top).toBeCloseTo(1, 12)
    expect(t.bottom).toBeCloseTo(1.25, 12)
    expect(t.gap).toBeCloseTo(0.2, 12)
    expect(t.everydayPassesC).toBe(false)
  })
  it('matches the rule and the everyday sum for every control setting', () => {
    for (const a of SHIP_SPEED_CHOICES)
      for (const b of PROBE_SPEED_CHOICES) {
        const t = trialPicture(a, b)
        expect(t.rule).toBeCloseTo((a + b) / (1 + a * b), 12)
        expect(t.everyday).toBeCloseTo(a + b, 12)
        expect(t.gap).toBeCloseTo(a + b - t.rule, 12)
        expect(t.rule).toBeLessThanOrEqual(1 + 1e-12)
        expect(t.top / t.bottom).toBeCloseTo(t.rule, 12)
        expect(t.everydayPassesC).toBe(a + b > 1)
        expect(t.belowC).toBeCloseTo(1 - t.rule, 12)
      }
  })
  it('gives c for light and flags it, and for the biggest ship and probe stays below c by about 5 parts in 100 000', () => {
    const light = trialPicture(0.9, 1)
    expect(light.probeIsLight).toBe(true)
    expect(light.rule).toBeCloseTo(1, 12)
    expect(light.belowC).toBeCloseTo(0, 12)
    const big = trialPicture(0.99, 0.9)
    expect(big.probeIsLight).toBe(false)
    expect(big.rule).toBeLessThan(1)
    expect(trialPicture(0.99, 0.99).belowC).toBeCloseTo(5.05e-5, 7)
  })
  it('is unchanged by the learner\'s predictions (nothing stored)', () => {
    const first = trialPicture(0.1, 0.1)
    predictionOneAnswerId()
    expect(trialPicture(0.1, 0.1)).toEqual(first)
  })
})

describe('the results', () => {
  it('compare says the same within 1 percent, otherwise more or less', () => {
    expect(compare(1, 1)).toBe('the same')
    expect(compare(1.005, 1)).toBe('the same')
    expect(compare(1.05, 1)).toBe('more')
    expect(compare(0.95, 1)).toBe('less')
    expect(compare(0.9901, 1)).toBe('the same')
    expect(compare(0.9899, 1)).toBe('less')
    expect(compare(0.8, 1)).toBe('less')
    expect(compare(1.5, 1)).toBe('more')
    expect(compare(0.8, 1, 0.3)).toBe('the same')
    expect(() => compare(0, 1)).toThrow(RangeError)
    expect(() => compare(1, 0)).toThrow(RangeError)
  })
  it('the check-up sets each number beside a real reference', () => {
    const c = resultsCheckUp()
    expect(c.rule).toBeCloseTo(0.8, 12)
    expect(c.ruleOverEveryday).toBeCloseTo(0.8, 12)
    expect(c.ruleVersusEveryday).toBe('less')
    expect(c.probeWorkedBack).toBeCloseTo(0.5, 10)
    expect(c.probeWorkedBackVersusProbe).toBe('the same')
    expect(c.waterRuleShare).toBeCloseTo(0.4382, 4)
    expect(c.waterRuleVersusEveryday).toBe('less')
    expect(c.waterMeasured).toBe(0.434)
    expect(c.waterMeasuredGiveOrTake).toBe(0.02)
    expect(c.waterRuleMinusMeasured).toBeCloseTo(0.0042, 4)
    expect(c.waterMeasuredAgreesWithRule).toBe(true)
    expect(c.waterMeasuredVersusEveryday).toBe('less')
    expect(c.waterMeasuredOverEveryday).toBeCloseTo(0.434, 12)
    expect(c.pionMeasuredVersusLight).toBe('the same')
    expect(c.pionMeasuredAgreesWithLight).toBe(true)
    expect(c.pionMeasuredOverEveryday).toBeCloseTo(0.5, 3)
    expect(c.pionMeasuredVersusEveryday).toBe('less')
    expect(c.shipsAllGiveLight).toBe(true)
    expect(c.shipsCount).toBe(4)
  })
  it('the steps table follows the rule for both predictions', () => {
    const t = stepsTable()
    expect(t.one.top).toBeCloseTo(1, 12)
    expect(t.one.bottom).toBeCloseTo(1.25, 12)
    expect(t.one.result).toBeCloseTo(0.8, 12)
    expect(t.one.gap).toBeCloseTo(0.2, 12)
    expect(t.two.top).toBeCloseTo(1.99975, 10)
    expect(t.two.bottom).toBeCloseTo(1.99975, 10)
    expect(t.two.result).toBeCloseTo(1, 12)
    expect(t.two.percentOfC).toBeCloseTo(100, 8)
  })
  it('the water row of the table of what has been tested quotes the 1886 measurement and the rule\'s value', () => {
    expect(TESTED[0].what).toContain('0.434')
    expect(TESTED[0].what).toContain('±0.02')
    expect(TESTED[0].what).toContain('0.438')
  })
  it('the table of what has been tested has four rows, two of them measurements', () => {
    expect(TESTED).toHaveLength(4)
    expect(TESTED.filter((r) => r.status.startsWith('Measured'))).toHaveLength(2)
  })
})

describe('the tutor', () => {
  it('marks a guess as matched only for the button the real result points to', () => {
    expect(speedGuessResult('point8')).toBe('matched')
    expect(speedGuessResult('one')).toBe('did not match')
    expect(speedGuessResult('point5')).toBe('did not match')
    expect(flashGuessResult('about-c')).toBe('matched')
    expect(flashGuessResult('about-2c')).toBe('did not match')
    expect(flashGuessResult('less-than-c')).toBe('did not match')
    expect(() => speedGuessResult('nope')).toThrow(RangeError)
    expect(() => flashGuessResult('nope')).toThrow(RangeError)
  })
  it('the train changes by about 5 x 10^-15 m/s, which is the correction times 21 m/s', () => {
    const t = tutorFigures()
    expect(t.trainEveryday).toBe(21)
    expect(t.trainWalker).toBe(1)
    expect(t.trainSpeed).toBe(20)
    expect(t.trainChangeMPerS).toBeCloseTo(4.673e-15, 18)
  })
  it('the bottom minus the top is (1 - a)(1 - b): 0.01 for 0.9 and 0.9', () => {
    const t = tutorFigures()
    expect(t.fast.rule).toBeCloseTo(1.8 / 1.81, 12)
    expect(t.fastBottomMinusTop).toBeCloseTo(0.01, 12)
    expect(t.fastOneMinusAOneMinusB).toBeCloseTo(0.01, 12)
    expect(t.fastBottomMinusTop).toBeCloseTo(t.fastOneMinusAOneMinusB, 12)
  })
  it('0.99 and 0.99 stay below c by about 5 parts in 100 000, and the water fraction is 0.435', () => {
    const t = tutorFigures()
    expect(t.fastest.rule).toBeCloseTo(0.99995, 5)
    expect(t.fastestBelowC).toBeCloseTo(5.05e-5, 7)
    expect(t.water.ruleShare).toBeCloseTo(0.4382, 4)
  })
})

describe('the 1964 paper\u2019s timing (read from the page images, audit Stage 2)', () => {
  it('the radio-frequency period is 1 / 9.53220 MHz, about 104.908 ns', () => {
    const t = paperTiming()
    expect(t.frequencyMHz).toBe(9.5322)
    expect(t.periodNs).toBeCloseTo(1000 / 9.5322, 9)
    expect(t.periodNs).toBeCloseTo(104.9076, 3)
  })
  it('31.450 m over (period + 0.005 ns) gives the paper\u2019s (2.9977 +/- 0.0004) x 10^10 cm/s', () => {
    const t = paperTiming()
    expect(Math.round(t.speedCmPerS / 1e6) / 1e4).toBe(2.9977)
    expect(Math.round(t.giveOrTakeCmPerS / 1e6) / 1e4).toBe(0.0004)
    expect(Math.abs(t.speedCmPerS - MEASURED_GAMMA_SPEED_CM_PER_S)).toBeLessThan(0.00005e10)
  })
  it('with no shift at all the same distance and period give c, 2.9979 x 10^10 cm/s, so the 0.005 ns shift is what moves the result', () => {
    const t = paperTiming()
    expect(Math.round(t.speedIfNoShiftCmPerS / 1e6) / 1e4).toBe(2.9979)
    expect(t.speedIfNoShiftCmPerS).toBeGreaterThan(t.speedCmPerS)
  })
  it('the give-or-take of 0.013 ns on a 104.9 ns interval is about 0.012 percent', () => {
    const t = paperTiming()
    expect((t.giveOrTakeCmPerS / t.speedCmPerS) * 100).toBeCloseTo((0.013 / 104.912) * 100, 4)
  })
})

describe('Fizeau\u2019s own printed shifts (1851, audit Stage 2)', () => {
  it('the observed shift is exactly half of the full-drag shift: 0.46 / 0.92 = 0.50', () => {
    const f = fizeau1851()
    expect(f.observedShift).toBe(0.46)
    expect(f.fullDragShift).toBe(0.92)
    expect(f.observedFraction).toBeCloseTo(0.5, 12)
  })
  it('Fresnel\u2019s shift of 0.40 is 0.4348 of the full drag, within 0.005 of the rule\u2019s 0.438 for n squared = 1.78', () => {
    const f = fizeau1851()
    expect(f.fresnelFraction).toBeCloseTo(0.4348, 4)
    expect(Math.abs(f.fresnelFraction - fresnelDragCoefficient(WATER_REFRACTIVE_INDEX))).toBeLessThan(0.005)
    expect(f.fresnelFraction).not.toBeCloseTo(fresnelDragCoefficient(WATER_REFRACTIVE_INDEX), 4)
  })
})

describe('Stage 3 figures: light time, the 1964 paper\u2019s extras, Fizeau\u2019s tubes and air, accelerators, Fermi and the sliders', () => {
  it('light crosses 1 m in 3.3356 ns, 4.5 m in 15.01 ns (the paper\u2019s \u00b115 ns check) and 31.45 m in about 104.9 ns (its 1/f)', () => {
    expect(lightTimeNs(1)).toBeCloseTo(1e9 / 299792458, 9)
    expect(lightTimeNs(1)).toBeCloseTo(3.3356, 4)
    expect(lightTimeNs(4.5)).toBeCloseTo(15.01, 2)
    expect(lightTimeNs(31.45)).toBeCloseTo(104.9, 1)
    expect(Math.abs(lightTimeNs(31.45) - paperTiming().periodNs)).toBeLessThan(0.1)
  })
  it('the paper\u2019s extras: earlier limits 0.1 and 10^-6, k = -3 +/- 13 in a hundred thousand, 60 m of air against a 5 km limit (1.2 percent)', () => {
    const e = paperExtras()
    expect(e.earthKLimit).toBe(0.1)
    expect(e.doubleStarKLimit).toBe(1e-6)
    expect(e.kInHundredThousandths).toBe(-3) // exact, because the page prints it as it is
    expect(e.kGiveOrTakeInHundredThousandths).toBe(13)
    expect(e.airPathM).toBe(60)
    expect(e.airLimitKm).toBe(5)
    expect(e.airShareOfLimit).toBeCloseTo(0.012, 12)
    expect(e.checkOffsetM).toBe(4.5)
    expect(e.checkShiftNs).toBeCloseTo(15.01, 2)
  })
  it('Fizeau\u2019s tubes, water speed and counts as printed, the double shift is twice the one-way shift, and the air test saw no shift', () => {
    const f = fizeau1851()
    expect(f.tubeLengthM).toBe(1.487)
    expect(f.tubeDiameterMm).toBe(5.3)
    expect(f.waterSpeedMPerS).toBe(7.069)
    expect(f.observations).toBe(19)
    expect(f.oneWayShift).toBe(0.23)
    expect(2 * f.oneWayShift).toBeCloseTo(f.observedShift, 12)
    const a = fizeauAir1851()
    expect(a).toEqual({ airSpeedMPerS: 25, fullDragShift: 0.82, fresnelShift: 0.000465, observed: 'no noticeable shift' })
  })
  it('head-on at 99.99999896 percent of c each: the shortfall from c is 5.4e-17 (exact form), not lost to rounding, and the everyday sum is almost 2 c', () => {
    const h = acceleratorHeadOn()
    expect(ACCELERATOR_FRACTION_OF_C).toBe(0.9999999896)
    expect(h.percentOfC).toBeCloseTo(99.99999896, 8)
    expect(h.oneMinusBeta).toBeCloseTo(1.04e-8, 12)
    expect(h.shortfall).toBeCloseTo(5.4e-17, 18)
    expect(h.oneMinusBetaSquared).toBeCloseTo(1.08e-16, 18)
    expect(h.onePlusBetaSquared).toBeCloseTo(2, 6)
    expect(h.shortfall).toBeCloseTo(h.oneMinusBetaSquared / h.onePlusBetaSquared, 25)
    expect(h.shortfall).toBeGreaterThan(0)
    // the direct arithmetic agrees to within its own rounding (about 1e-16), but cannot show the shortfall itself
    expect(Math.abs(combineSpeeds(h.beta, h.beta) - h.relative)).toBeLessThan(1e-15)
    expect(h.everyday).toBeCloseTo(1.9999999792, 9)
  })
  it('the head-on shortfall equals (1 - b)^2 / (1 + b^2) for a speed that rounding can show: b = 0.9 gives 0.01 / 1.81', () => {
    expect(1 - combineSpeeds(0.9, 0.9)).toBeCloseTo(0.01 / 1.81, 12)
  })
  it('the Fermi figures are NASA\u2019s: 7.3 billion light-years, a factor of a million in energy, 0.9 s apart, about 7 billion years', () => {
    expect(fermiGrb090510()).toEqual({ distanceBillionLightYears: 7.3, energyFactor: 1e6, arrivalGapSeconds: 0.9, travelBillionYears: 7 })
  })
  it('the sliders stop the ship short of c and let the probe reach it, and every slider setting gives the rule\u2019s result, below c unless the probe is light', () => {
    expect(SPEED_SLIDERS.ship.max).toBeLessThan(1)
    expect(SPEED_SLIDERS.probe.max).toBe(1)
    for (const ship of [0, 0.37, 0.5, 0.99]) {
      for (const probe of [0, 0.62, 0.99, 1]) {
        const t = trialPicture(ship, probe)
        expect(t.rule).toBeCloseTo((ship + probe) / (1 + ship * probe), 12)
        expect(t.top).toBeCloseTo(ship + probe, 12)
        if (probe < 1) expect(t.rule).toBeLessThan(1)
        else expect(t.rule).toBeCloseTo(1, 12)
      }
    }
  })
})
