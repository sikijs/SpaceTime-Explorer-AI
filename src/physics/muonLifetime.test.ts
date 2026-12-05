import { describe, expect, it } from 'vitest'
import {
  COMPARE_RELATIVE_TOLERANCE,
  HEIGHT_CHOICES,
  LIFETIME_ANSWER_CHOICES,
  MOUNT_BACKGROUND_SEA_PER_HOUR,
  MOUNT_BACKGROUND_TOP_PER_HOUR,
  MOUNT_BETA,
  MOUNT_BETA_IN_FLIGHT_AVERAGE,
  MOUNT_COUNT_SEA_FIRST_HOUR,
  MOUNT_COUNT_SEA_PER_HOUR,
  MOUNT_COUNT_TOP_PER_HOUR,
  MOUNT_HEIGHT_M,
  MOUNT_HOURS_SEA,
  MOUNT_HOURS_TOP,
  MOUNT_PAPER_SHARE,
  MOUNT_MEASURED_FACTOR,
  MOUNT_PREDICTED_FACTOR_AVERAGE,
  REST_LIFETIME_US,
  RING_GAMMA,
  RING_MEASURED_TAU_MINUS_GIVE_OR_TAKE_US,
  RING_MEASURED_TAU_MINUS_US,
  RING_MEASURED_TAU_PLUS_GIVE_OR_TAKE_US,
  RING_MEASURED_TAU_PLUS_US,
  RING_PAPER_FRACTIONAL_LIMIT,
  SHARE_ANSWER_CHOICES,
  SPEED_CHOICES,
  TESTED,
  betaFromGamma,
  compare,
  flightTimeInLifetimes,
  flightTimeUs,
  lifetimeGuessValueUs,
  heightInLightDistances,
  lightDistanceInOneLifetimeM,
  mountPictureThree,
  lorentzFactor,
  mountCountedShare,
  mountCountedShareGiveOrTake,
  mountModelMinusCountedInGiveOrTakes,
  mountModelSlowClockShareAtInFlightSpeed,
  mountNetCountSea,
  mountNetCountTop,
  mountPlainCountedShare,
  meanDecayLengthM,
  halfLifeUs,
  GUIDE_BIRTH_HEIGHT_M,
  GUIDE_SPEEDS,
  MOUNT_IRON_FEET,
  MOUNT_RUN_COUNTS_SEA,
  MOUNT_RUN_COUNTS_TOP,
  ROSSI_HALL_LIFETIME_US,
  ROSSI_HALL_RATE_RATIO_ABOUT,
  guideFigures,
  mountRunAverage,
  mountFactorsOverlap,
  mountModelEverydayShare,
  mountModelSlowClockShare,
  mountSourceEverydayShare,
  muonView,
  nearestChoice,
  paperRestLifetimeMinusDifferencePercent,
  resultsCheckUp,
  stepsTable,
  factorWorked,
  lifetimeGuessResult,
  shareGuessResult,
  tutorFigures,
  predictionOneAnswerId,
  predictionTwoAnswerId,
  ringBeta,
  ringDifferenceInGiveOrTakes,
  ringMeasuredDifferencePercent,
  ringMeasuredMinusPredictedUs,
  ringPredictedLifetimeUs,
  ringWithinGiveOrTake,
  shareAfterLifetimes,
  shareAliveEveryday,
  shareAliveSlowClock,
  shareGuessValue,
  slowClockGainFactor,
  trialTrip,
  withinGiveOrTake,
} from './muonLifetime'

describe('the factor (test 1)', () => {
  it('gives the specification values', () => {
    expect(lorentzFactor(0.995)).toBeCloseTo(10.013, 3)
    expect(lorentzFactor(0.9)).toBeCloseTo(2.294, 3)
    expect(lorentzFactor(0.5)).toBeCloseTo(1.155, 3)
  })
  it('gives the ring speed from gamma = 29.33, and undoes itself', () => {
    expect(ringBeta()).toBeCloseTo(0.99942, 5)
    expect(lorentzFactor(betaFromGamma(29.33))).toBeCloseTo(29.33, 9)
  })
  it('rejects speeds outside 0 < beta < 1 and factors at or below 1', () => {
    expect(() => lorentzFactor(1)).toThrow(RangeError)
    expect(() => lorentzFactor(0)).toThrow(RangeError)
    expect(() => betaFromGamma(1)).toThrow(RangeError)
  })
})

describe('the clock at rest (test 2)', () => {
  it('uses the PDG rest lifetime', () => {
    expect(REST_LIFETIME_US).toBe(2.1969811)
  })
  it('leaves 36.8, 13.5 and 5.0 percent after one, two and three lifetimes', () => {
    expect(shareAfterLifetimes(1) * 100).toBeCloseTo(36.79, 2)
    expect(shareAfterLifetimes(2) * 100).toBeCloseTo(13.53, 2)
    expect(shareAfterLifetimes(3) * 100).toBeCloseTo(4.98, 2)
    expect(shareAfterLifetimes(0)).toBe(1)
  })
  it('lets light go about 659 m in one lifetime', () => {
    expect(lightDistanceInOneLifetimeM()).toBeCloseTo(658.64, 1)
    expect(heightInLightDistances(15000)).toBeCloseTo(22.77, 1)
    expect(heightInLightDistances(lightDistanceInOneLifetimeM())).toBeCloseTo(1, 10)
  })
})

describe('the mountain trip at 0.995 c over 1,907 m (test 3)', () => {
  it('takes 6.393 us, 2.910 lifetimes', () => {
    expect(flightTimeUs(MOUNT_HEIGHT_M, MOUNT_BETA)).toBeCloseTo(6.393, 3)
    expect(flightTimeInLifetimes(MOUNT_HEIGHT_M, MOUNT_BETA)).toBeCloseTo(2.91, 3)
  })
  it('leaves 5.45 percent without the slow clock and 74.78 percent with it', () => {
    expect(shareAliveEveryday(MOUNT_HEIGHT_M, MOUNT_BETA) * 100).toBeCloseTo(5.448, 2)
    expect(shareAliveSlowClock(MOUNT_HEIGHT_M, MOUNT_BETA) * 100).toBeCloseTo(74.78, 2)
    expect(mountModelEverydayShare()).toBe(shareAliveEveryday(MOUNT_HEIGHT_M, MOUNT_BETA))
    expect(mountModelSlowClockShare()).toBe(shareAliveSlowClock(MOUNT_HEIGHT_M, MOUNT_BETA))
  })
  it('gains a factor of about 13.7 in muons that arrive', () => {
    expect(slowClockGainFactor(MOUNT_HEIGHT_M, MOUNT_BETA)).toBeCloseTo(13.73, 1)
  })
  it('rejects a height of zero', () => {
    expect(() => flightTimeUs(0, 0.9)).toThrow(RangeError)
  })
})

describe("the muon's view (test 4)", () => {
  it('shortens the road to 190.5 m and the trip to 0.6385 us (0.291 lifetimes)', () => {
    const v = muonView(MOUNT_HEIGHT_M, MOUNT_BETA)
    expect(v.roadM).toBeCloseTo(190.46, 1)
    expect(v.tripUs).toBeCloseTo(0.6385, 4)
    expect(v.lifetimes).toBeCloseTo(0.2906, 3)
  })
  it('gives the same share as the ground slow clock for every speed and height of the controls', () => {
    for (const s of SPEED_CHOICES) {
      for (const h of HEIGHT_CHOICES) {
        const ground = shareAliveSlowClock(h.heightM, s.beta)
        const muon = muonView(h.heightM, s.beta).share
        // equal to better than 1 part in 10^9 of the larger, or both vanishingly small
        expect(Math.abs(ground - muon)).toBeLessThanOrEqual(1e-9 * Math.max(ground, muon, 1e-300))
      }
    }
  })
})

describe('how the shares change (test 5)', () => {
  it('rises with speed and falls with height for the slow-clock share', () => {
    for (const h of HEIGHT_CHOICES) {
      for (let i = 1; i < SPEED_CHOICES.length; i++) {
        expect(shareAliveSlowClock(h.heightM, SPEED_CHOICES[i].beta)).toBeGreaterThan(shareAliveSlowClock(h.heightM, SPEED_CHOICES[i - 1].beta))
      }
    }
    for (const s of SPEED_CHOICES) {
      for (let i = 1; i < HEIGHT_CHOICES.length; i++) {
        expect(shareAliveSlowClock(HEIGHT_CHOICES[i].heightM, s.beta)).toBeLessThan(shareAliveSlowClock(HEIGHT_CHOICES[i - 1].heightM, s.beta))
      }
    }
  })
  it('leaves the everyday share nearly the same for all speeds above 0.99 c', () => {
    const a = shareAliveEveryday(MOUNT_HEIGHT_M, 0.995)
    const b = shareAliveEveryday(MOUNT_HEIGHT_M, ringBeta())
    const c = shareAliveEveryday(MOUNT_HEIGHT_M, 0.99999)
    expect(Math.abs(a - c) / c).toBeLessThan(0.02)
    expect(Math.abs(b - c) / c).toBeLessThan(0.01)
  })
})

describe('the ring (test 6)', () => {
  it('predicts 64.44 us for gamma = 29.33', () => {
    expect(ringPredictedLifetimeUs()).toBeCloseTo(64.437, 2)
    expect(ringPredictedLifetimeUs()).toBeCloseTo(RING_GAMMA * REST_LIFETIME_US, 12)
  })
  it('puts mu+ 0.018 us below the prediction, inside its give-or-take of 0.058', () => {
    expect(ringMeasuredMinusPredictedUs(RING_MEASURED_TAU_PLUS_US)).toBeCloseTo(-0.0185, 3)
    expect(ringWithinGiveOrTake(RING_MEASURED_TAU_PLUS_US, RING_MEASURED_TAU_PLUS_GIVE_OR_TAKE_US)).toBe(true)
  })
  it('puts mu- 0.11 percent below the prediction, outside its own give-or-take, but inside the paper limit of 0.2 percent', () => {
    expect(ringMeasuredDifferencePercent(RING_MEASURED_TAU_MINUS_US)).toBeCloseTo(-0.108, 3)
    expect(ringDifferenceInGiveOrTakes(RING_MEASURED_TAU_MINUS_US, RING_MEASURED_TAU_MINUS_GIVE_OR_TAKE_US)).toBeCloseTo(-2.38, 1)
    expect(ringWithinGiveOrTake(RING_MEASURED_TAU_MINUS_US, RING_MEASURED_TAU_MINUS_GIVE_OR_TAKE_US)).toBe(false)
    expect(Math.abs(ringMeasuredDifferencePercent(RING_MEASURED_TAU_MINUS_US)) / 100).toBeLessThan(RING_PAPER_FRACTIONAL_LIMIT)
  })
  it("puts the paper's rest lifetime for mu- 0.10 percent below the PDG's", () => {
    expect(paperRestLifetimeMinusDifferencePercent()).toBeCloseTo(-0.0996, 3)
  })
})

describe('the 15 km grid (test 7)', () => {
  const fifteen = 15000
  it('leaves 10.17 percent at 0.995 c and 90.3 percent at 0.99999 c', () => {
    expect(shareAliveSlowClock(fifteen, 0.995) * 100).toBeCloseTo(10.17, 2)
    expect(shareAliveSlowClock(fifteen, 0.99999) * 100).toBeCloseTo(90.32, 1)
  })
  it('leaves 46.0 percent at the ring speed', () => {
    expect(shareAliveSlowClock(fifteen, ringBeta()) * 100).toBeCloseTo(45.98, 1)
  })
  it('leaves almost none at 0.5 c and 0.9 c (below 0.002 percent), and less than 1 in 10^9 without the slow clock at any speed', () => {
    expect(shareAliveSlowClock(fifteen, 0.5)).toBeLessThan(1e-15)
    expect(shareAliveSlowClock(fifteen, 0.9)).toBeLessThan(2e-5)
    for (const s of SPEED_CHOICES) expect(shareAliveEveryday(fifteen, s.beta)).toBeLessThan(1e-9)
  })
  it('follows the controls through trialTrip', () => {
    const t = trialTrip(0.995, fifteen)
    expect(t.slowClockShare).toBe(shareAliveSlowClock(fifteen, 0.995))
    expect(t.everydayShare).toBe(shareAliveEveryday(fifteen, 0.995))
    expect(t.muonRoadM).toBeCloseTo(fifteen / lorentzFactor(0.995), 6)
    expect(t.slowClockLifetimeUs).toBeCloseTo(lorentzFactor(0.995) * REST_LIFETIME_US, 9)
  })
})

describe("Frisch and Smith's figures (test 8)", () => {
  it('works the paper’s share as (408 - 11) / (563 - 13) = 397 / 550 = 72.2 percent, and agrees with the printed 0.722', () => {
    expect(mountNetCountSea()).toBe(397)
    expect(mountNetCountTop()).toBe(550)
    expect(mountCountedShare()).toBeCloseTo(397 / 550, 12)
    expect(mountCountedShare() * 100).toBeCloseTo(72.18, 2)
    expect(mountCountedShare()).toBeCloseTo(MOUNT_PAPER_SHARE, 3)
    expect(mountCountedShareGiveOrTake()).toBe(0.021)
  })
  it('stores the paper’s counts and says 412 was the first hour only, not the average', () => {
    expect(MOUNT_COUNT_TOP_PER_HOUR).toBe(563)
    expect(MOUNT_COUNT_SEA_PER_HOUR).toBe(408)
    expect(MOUNT_COUNT_SEA_FIRST_HOUR).toBe(412)
    expect(MOUNT_COUNT_SEA_FIRST_HOUR).not.toBe(MOUNT_COUNT_SEA_PER_HOUR)
    expect(MOUNT_HOURS_TOP).toBe(6)
    expect(MOUNT_HOURS_SEA).toBe(5)
    expect(MOUNT_HEIGHT_M).toBe(1907)
  })
  it('gives 72.5 percent for the plain 408 / 563, so the backgrounds change the share by only 0.3 of every 100', () => {
    expect(mountPlainCountedShare() * 100).toBeCloseTo(72.47, 2)
    expect((mountPlainCountedShare() - mountCountedShare()) * 100).toBeCloseTo(0.29, 2)
  })
  it('puts the model’s 74.78 about 1.2 give-or-takes (of the paper’s 2.1 points) above the counted share', () => {
    expect(mountModelMinusCountedInGiveOrTakes()).toBeCloseTo(1.237, 2)
  })
  it('gives 69.2 percent at the paper’s average speed in flight (0.992 c), so the one steady speed matters', () => {
    expect(MOUNT_BETA_IN_FLIGHT_AVERAGE).toBe(0.992)
    expect(mountModelSlowClockShareAtInFlightSpeed() * 100).toBeCloseTo(69.18, 1)
    expect(mountModelSlowClockShareAtInFlightSpeed()).toBeLessThan(mountModelSlowClockShare())
  })
  it("keeps the paper’s rough 27 expected without dilation (27 of the first hour's 568, 4.8 percent), which differs from the model's 5.4", () => {
    expect(mountSourceEverydayShare() * 100).toBeCloseTo(4.8, 1)
    expect(mountModelEverydayShare() * 100).toBeGreaterThan(mountSourceEverydayShare() * 100)
  })
  it('stores the factors 8.8 and 8.4 and finds them overlapping within the give-or-takes', () => {
    expect(MOUNT_MEASURED_FACTOR).toBe(8.8)
    expect(MOUNT_PREDICTED_FACTOR_AVERAGE).toBe(8.4)
    expect(mountFactorsOverlap()).toBe(true)
  })
})

describe('the comparison helpers (test 9)', () => {
  it('says the same, more or less', () => {
    expect(compare(1, 1)).toBe('the same')
    expect(compare(1 + 1e-12, 1)).toBe('the same')
    expect(compare(1.001, 1)).toBe('more')
    expect(compare(0.999, 1)).toBe('less')
  })
  it('keeps a tolerance tight enough that a tenfold wider one would call a small difference the same', () => {
    expect(COMPARE_RELATIVE_TOLERANCE).toBe(1e-9)
    // a difference of 5 parts in 10^9 is "more"; a tolerance ten times wider (1e-8) would call it "the same"
    expect(compare(1 + 5e-9, 1)).toBe('more')
  })
  it('tests a measurement against its give-or-take', () => {
    expect(withinGiveOrTake(64.419, 64.437, 0.058)).toBe(true)
    expect(withinGiveOrTake(64.368, 64.437, 0.029)).toBe(false)
  })
})

describe('the answers and marks (test 10)', () => {
  it("makes Prediction 1's answer 'About 75' and Prediction 2's 'About 65 µs'", () => {
    expect(predictionOneAnswerId()).toBe('about-75')
    expect(predictionTwoAnswerId()).toBe('about-65')
  })
  it('gives the count out of 100 and the lifetime each guess names', () => {
    expect(SHARE_ANSWER_CHOICES.map((c) => shareGuessValue(c.id))).toEqual([5, 25, 50, 75, 95])
    expect(LIFETIME_ANSWER_CHOICES.map((c) => lifetimeGuessValueUs(c.id))).toEqual([2.2, 7, 20, 65, 200])
    expect(() => shareGuessValue('nope')).toThrow(RangeError)
    expect(() => lifetimeGuessValueUs('nope')).toThrow(RangeError)
  })
  it('picks the closest button, and for lifetimes on a log scale', () => {
    expect(nearestChoice(SHARE_ANSWER_CHOICES, 60, (c) => c.value).id).toBe('about-50')
    expect(nearestChoice(SHARE_ANSWER_CHOICES, 63, (c) => c.value).id).toBe('about-75')
    // 12 us is nearer 20 than 7 on a log scale (and nearer 7 on a straight scale: |12-7| = 5 < 8)
    expect(nearestChoice(LIFETIME_ANSWER_CHOICES, Math.log(12), (c) => Math.log(c.valueUs)).id).toBe('about-20')
  })
  it('has the preset controls on the mountain trip', () => {
    expect(SPEED_CHOICES.find((s) => s.id === 'mount')?.beta).toBe(MOUNT_BETA)
    expect(HEIGHT_CHOICES.find((h) => h.id === 'mount')?.heightM).toBe(MOUNT_HEIGHT_M)
    expect(SPEED_CHOICES.find((s) => s.id === 'ring')?.beta).toBeCloseTo(0.99942, 5)
  })
  it("offers the specification's five speeds and four heights", () => {
    expect(SPEED_CHOICES.map((s) => s.beta)).toEqual([0.5, 0.9, 0.995, ringBeta(), 0.99999])
    expect(HEIGHT_CHOICES.map((h) => h.heightM)).toEqual([1907, 5000, 10000, 15000])
    expect(HEIGHT_CHOICES[0].label).toBe('1.907 km (Mount Washington)')
  })
})

describe('the module does not depend on predictions (test 11)', () => {
  it('gives the same numbers every time it is asked', () => {
    expect(mountModelSlowClockShare()).toBe(mountModelSlowClockShare())
    expect(trialTrip(0.9, 5000)).toEqual(trialTrip(0.9, 5000))
    expect(predictionOneAnswerId()).toBe(predictionOneAnswerId())
  })
})

describe('Picture 3: the mountain fall described twice', () => {
  it('gives the ground and the muon the same share, a road about 10 times shorter and the rest lifetime', () => {
    const pic = mountPictureThree()
    expect(pic.ground.roadM).toBe(MOUNT_HEIGHT_M)
    expect(pic.muon.roadM).toBeCloseTo(MOUNT_HEIGHT_M / pic.gamma, 9)
    expect(pic.muon.roadM).toBeCloseTo(190.5, 0)
    expect(pic.muon.tripUs).toBeCloseTo(0.64, 2)
    expect(pic.ground.tripUs).toBeCloseTo(6.39, 2)
    expect(pic.ground.lifetimeUs).toBeCloseTo(pic.gamma * REST_LIFETIME_US, 9)
    expect(pic.muon.lifetimeUs).toBe(REST_LIFETIME_US)
    expect(pic.muon.share).toBeCloseTo(pic.ground.share, 12)
    expect(pic.ground.share).toBeCloseTo(0.748, 3)
  })
})

// Expected values below are worked by hand from the specification's figures (not read back from the module).
describe('the results check-up', () => {
  const c = resultsCheckUp()
  it('sets the mountain shares beside the counted share (397 / 550)', () => {
    expect(c.mount.counted).toBeCloseTo(397 / 550, 12)
    expect(c.mount.everyday * 100).toBeCloseTo(5.45, 2)
    expect(c.mount.slow * 100).toBeCloseTo(74.78, 2)
    expect(c.mount.everydayVersusCounted).toBe('less')
    expect(c.mount.slowVersusCounted).toBe('more')
    expect(c.mount.slowMinusCountedPer100).toBeCloseTo(2.6, 1)
    expect(c.mount.countedOverEveryday).toBeCloseTo(13.25, 1)
    expect(c.mount.countedGiveOrTake).toBe(0.021)
    expect(c.mount.slowMinusCountedInGiveOrTakes).toBeCloseTo(1.24, 2)
    expect(c.mount.slowAtInFlightSpeed * 100).toBeCloseTo(69.18, 1)
  })
  it('stores the paper’s factors and says that 8.8 ± 0.8 and 8.4 ± 2 overlap', () => {
    expect(c.mount.factorMeasured).toBe(8.8)
    expect(c.mount.factorPredicted).toBe(8.4)
    expect(c.mount.factorDifference).toBeCloseTo(0.4, 9)
    expect(c.mount.factorsOverlap).toBe(true)
  })
  it('gives the ring’s calculated lifetime and its two differences from the measurements', () => {
    expect(c.ring.predictedUs).toBeCloseTo(64.44, 2)
    expect(c.ring.predictedOverRest).toBeCloseTo(29.33, 9)
    expect(c.ring.plus.differenceUs).toBeCloseTo(-0.018, 3)
    expect(c.ring.plus.inside).toBe(true)
    expect(c.ring.minus.differenceUs).toBeCloseTo(-0.069, 3)
    expect(c.ring.minus.differencePercent).toBeCloseTo(-0.1078, 4)
    expect(c.ring.minus.giveOrTakes).toBeCloseTo(-2.395, 2)
    expect(c.ring.minus.inside).toBe(false)
    expect(c.ring.plus.measuredOverRest).toBeCloseTo(29.32, 1)
  })
  it('states the paper’s own limit, 0.2 percent, and that the μ⁻ difference is below it', () => {
    expect(c.ring.paperLimitPercent).toBeCloseTo(0.2, 9)
    expect(c.ring.minusInsidePaperLimit).toBe(true)
  })
  it('gives the rest lifetime and the paper’s own μ⁻ rest value, 0.10 percent below it', () => {
    expect(c.rest.us).toBe(2.1969811)
    expect(c.rest.paperMinusDifferencePercent).toBeCloseTo(-0.0996, 3)
    expect(c.rest.paperMinusVersusPdg).toBe('less')
  })
})

describe('the steps table', () => {
  const t = stepsTable()
  it('works the mountain fall step by step', () => {
    expect(t.one.beta).toBe(0.995)
    expect(t.one.timesLonger).toBeCloseTo(10.013, 3)
    expect(t.one.lifetimeUs).toBeCloseTo(22.0, 1)
    expect(t.one.tripUs).toBeCloseTo(6.393, 3)
    expect(t.one.tripLifetimesUnchanged).toBeCloseTo(2.91, 3)
    expect(t.one.tripLifetimesLonger).toBeCloseTo(0.2906 * 1, 2)
    expect(t.one.slowShare * 100).toBeCloseTo(74.78, 2)
  })
  it('works the ring step by step', () => {
    expect(t.two.beta).toBeCloseTo(0.99942, 5)
    expect(t.two.timesLonger).toBe(29.33)
    expect(t.two.lifetimeUs).toBeCloseTo(64.44, 2)
    expect(t.two.measuredPlusUs).toBe(64.419)
    expect(t.two.measuredMinusUs).toBe(64.368)
  })
})

describe('what has been tested (Table 3)', () => {
  it('has five rows, each with a label, and marks the not-covered row', () => {
    expect(TESTED).toHaveLength(5)
    for (const r of TESTED) expect(r.status.length).toBeGreaterThan(0)
    expect(TESTED.some((r) => r.status === 'Not covered here')).toBe(true)
    expect(TESTED.some((r) => r.status.startsWith('Calculated here'))).toBe(true)
  })
})

describe('the tutor’s figures and marks', () => {
  it('marks Prediction 1 as matched only for "About 75" and Prediction 2 only for "About 65 µs"', () => {
    for (const c of SHARE_ANSWER_CHOICES) expect(shareGuessResult(c.id)).toBe(c.id === 'about-75' ? 'matched' : 'not matched')
    for (const c of LIFETIME_ANSWER_CHOICES) expect(lifetimeGuessResult(c.id)).toBe(c.id === 'about-65' ? 'matched' : 'not matched')
    expect(() => shareGuessResult('nope')).toThrow()
    expect(() => lifetimeGuessResult('nope')).toThrow()
  })
  it('works the factor out in steps: 0.995 gives 0.990025, 0.009975, 0.09987 and 10.013', () => {
    const w = factorWorked(0.995)
    expect(w.betaSquared).toBeCloseTo(0.990025, 9)
    expect(w.oneMinus).toBeCloseTo(0.009975, 9)
    expect(w.root).toBeCloseTo(0.099875, 5)
    expect(w.factor).toBeCloseTo(10.013, 3)
    expect(factorWorked(0.5).factor).toBeCloseTo(1.1547, 4)
    expect(factorWorked(ringBeta()).factor).toBeCloseTo(29.33, 6)
    expect(() => factorWorked(1)).toThrow()
  })
  it('gives the 0.5 c and 0.995 c comparison: 12.72 and 6.39 µs trips, 2.54 and 22.0 µs lifetimes, 0.66 and 74.78 percent', () => {
    const t = tutorFigures()
    expect(t.half.tripUs).toBeCloseTo(12.72, 2)
    expect(t.fast.tripUs).toBeCloseTo(6.39, 2)
    expect(t.half.slowClockLifetimeUs).toBeCloseTo(2.537, 3)
    expect(t.fast.slowClockLifetimeUs).toBeCloseTo(22.0, 1)
    expect(t.half.slowClockShare * 100).toBeCloseTo(0.66, 2)
    expect(t.fast.slowClockShare * 100).toBeCloseTo(74.78, 2)
    expect(t.tripShorterBy).toBeCloseTo(1.99, 2)
    expect(t.lifetimeLongerBy).toBeCloseTo(22.0 / 2.537, 1)
    expect(t.view.roadM).toBeCloseTo(190.46, 1)
    expect(t.oneLifetimeShare).toBeCloseTo(0.368, 3)
  })
})

describe('the mean decay length (field guide)', () => {
  it('is speed x factor x rest lifetime x c: 380 m at 0.5 c, 6,562 m at 0.995 c, 147,275 m at 0.99999 c', () => {
    expect(meanDecayLengthM(0.5)).toBeCloseTo(380.3, 0)
    expect(meanDecayLengthM(0.9)).toBeCloseTo(1359.9, 0)
    expect(meanDecayLengthM(0.995)).toBeCloseTo(6561.7, 0)
    expect(meanDecayLengthM(0.99999)).toBeCloseTo(147274.9, -1)
  })
  it('is longer for a faster muon, and about 19.3 km at the ring’s speed', () => {
    expect(meanDecayLengthM(0.99)).toBeGreaterThan(meanDecayLengthM(0.9))
    expect(meanDecayLengthM(ringBeta())).toBeCloseTo(19306.6, -1)
  })
  it('agrees with the model: the share left after the mean decay length is 1 / e, with the slow clock', () => {
    const beta = 0.995
    expect(shareAliveSlowClock(meanDecayLengthM(beta), beta)).toBeCloseTo(Math.exp(-1), 9)
  })
  it('rejects a speed of c', () => {
    expect(() => meanDecayLengthM(1)).toThrow(RangeError)
  })
})

describe('the paper’s backgrounds', () => {
  it('stores 13 an hour on the mountain and 11 at sea level', () => {
    expect(MOUNT_BACKGROUND_TOP_PER_HOUR).toBe(13)
    expect(MOUNT_BACKGROUND_SEA_PER_HOUR).toBe(11)
  })
})

describe('the half-life (Words and formulas box)', () => {
  it('is 0.693 x the average lifetime, 1.523 us, and half the muons are left after it', () => {
    expect(halfLifeUs()).toBeCloseTo(1.5229, 3)
    expect(halfLifeUs() / REST_LIFETIME_US).toBeCloseTo(0.693, 3)
    expect(shareAfterLifetimes(halfLifeUs() / REST_LIFETIME_US)).toBeCloseTo(0.5, 12)
  })
  it('is shorter than the average lifetime', () => {
    expect(halfLifeUs()).toBeLessThan(REST_LIFETIME_US)
  })
})

describe('the paper’s hourly counts (Table I)', () => {
  it('averages 563.0 on the mountain (six hours) and 407.8 at sea level (five hours), matching the printed 563 and 408', () => {
    expect(MOUNT_RUN_COUNTS_TOP).toHaveLength(6)
    expect(MOUNT_RUN_COUNTS_SEA).toHaveLength(5)
    expect(mountRunAverage(MOUNT_RUN_COUNTS_TOP)).toBeCloseTo(563.0, 1)
    expect(mountRunAverage(MOUNT_RUN_COUNTS_SEA)).toBeCloseTo(407.8, 1)
    expect(Math.round(mountRunAverage(MOUNT_RUN_COUNTS_TOP))).toBe(MOUNT_COUNT_TOP_PER_HOUR)
    expect(Math.round(mountRunAverage(MOUNT_RUN_COUNTS_SEA))).toBe(MOUNT_COUNT_SEA_PER_HOUR)
  })
  it('has run 1 as 568 and 412, and 23 feet of iron', () => {
    expect(MOUNT_RUN_COUNTS_TOP[0]).toBe(568)
    expect(MOUNT_RUN_COUNTS_SEA[0]).toBe(MOUNT_COUNT_SEA_FIRST_HOUR)
    expect(MOUNT_IRON_FEET).toBe(23)
  })
  it('needs at least one run', () => {
    expect(() => mountRunAverage([])).toThrow(RangeError)
  })
})

describe('Rossi and Hall’s abstract', () => {
  it('stores the lifetime 2.4 µs (close to the modern 2.197) and the rate ratio of about 3', () => {
    expect(ROSSI_HALL_LIFETIME_US).toBe(2.4)
    expect(ROSSI_HALL_RATE_RATIO_ABOUT).toBe(3)
    expect(Math.abs(ROSSI_HALL_LIFETIME_US - REST_LIFETIME_US)).toBeLessThan(0.3)
  })
})

describe('the field guide’s slider', () => {
  it('has ten increasing speeds from 0.5 c, including the ring’s speed, all below c', () => {
    expect(GUIDE_SPEEDS).toHaveLength(10)
    expect(GUIDE_SPEEDS[0]).toBe(0.5)
    for (let i = 1; i < GUIDE_SPEEDS.length; i++) expect(GUIDE_SPEEDS[i]).toBeGreaterThan(GUIDE_SPEEDS[i - 1])
    expect(GUIDE_SPEEDS).toContain(ringBeta())
    expect(GUIDE_SPEEDS[GUIDE_SPEEDS.length - 1]).toBeLessThan(1)
    expect(GUIDE_BIRTH_HEIGHT_M).toBe(15000)
  })
  it('gives the factor, lifetime and decay length for 0.995 c: 10.01, 22.0 µs, 6,562 m (9.96 times the 659 m of light)', () => {
    const g = guideFigures(0.995)
    expect(g.gamma).toBeCloseTo(10.013, 3)
    expect(g.lifetimeUs).toBeCloseTo(21.997, 2)
    expect(g.decayLengthM).toBeCloseTo(6561.7, 0)
    expect(g.decayLengthOverLightDistance).toBeCloseTo(0.995 * 10.013, 2)
  })
  it('gives the 15 km shares: 10.2 percent with the longer lifetime and almost none without, at 0.995 c; 46 percent at the ring’s speed', () => {
    expect(guideFigures(0.995).slowClockShareFrom15km * 100).toBeCloseTo(10.17, 1)
    expect(guideFigures(0.995).everydayShareFrom15km).toBeLessThan(1e-9)
    expect(guideFigures(ringBeta()).slowClockShareFrom15km * 100).toBeCloseTo(46.0, 0)
  })
  it('keeps the share with the longer lifetime above the share without it, at every step', () => {
    for (const b of GUIDE_SPEEDS) expect(guideFigures(b).slowClockShareFrom15km).toBeGreaterThan(guideFigures(b).everydayShareFrom15km)
  })
})
