import { describe, expect, it } from 'vitest'
import {
  AFTER_GUESS_STEP,
  BASE_ARM_LENGTH,
  RUN_CYCLES,
  TYPICAL_EVENT,
  afterGuessMarkLength,
  afterGuessMatches,
  afterOutcome,
  armLengthRange,
  armLengthsAfterRun,
  LIGO_ARM_KM,
  REAL_STRAIN,
  changeInMetres,
  powersOfTenAboveReal,
  realChangeIn1e18Metres,
  directionGuessArrows,
  directionGuessMatches,
  directionOutcome,
  firstPeakState,
  FULL_SKY_SQUARE_DEGREES,
  LIGO_SITES_APART_KM,
  LIGO_SMALLEST_DETECTABLE_METRES,
  PROTON_WIDTH_METRES,
  detectionCounts,
  detectorTable,
  firstDetectionNumbers,
  firstPeakTime,
  frequencyBands,
  lightTravelMilliseconds,
  ligoHistory,
  sizeLadder,
  skyPatches,
  tenMillisecondRule,
  gravitationalWaveStateAt,
  ligoDetectorFacts,
  periodOf,
  runDuration,
} from './gravitationalWaveExperiment'

describe('gravitationalWaveStateAt', () => {
  it('strain is zero at time = 0, for any valid amplitude/frequency', () => {
    for (const [amplitude, frequency] of [
      [0.1, 1],
      [0.3, 0.5],
      [0.05, 3],
    ]) {
      expect(gravitationalWaveStateAt(0, amplitude, frequency).strain).toBeCloseTo(0, 10)
    }
  })

  it('strain oscillates strictly between -amplitude and +amplitude over a full period', () => {
    const amplitude = 0.2
    const frequency = 1
    const period = 1 / frequency
    let max = -Infinity
    let min = Infinity
    for (let i = 0; i <= 1000; i++) {
      const { strain } = gravitationalWaveStateAt((i / 1000) * period, amplitude, frequency)
      max = Math.max(max, strain)
      min = Math.min(min, strain)
      expect(strain).toBeGreaterThanOrEqual(-amplitude - 1e-9)
      expect(strain).toBeLessThanOrEqual(amplitude + 1e-9)
    }
    expect(max).toBeCloseTo(amplitude, 3)
    expect(min).toBeCloseTo(-amplitude, 3)
  })

  it('the two arms deviate from the rest length by exactly equal and opposite amounts', () => {
    const amplitude = 0.25
    const frequency = 0.7
    for (const time of [0, 0.1, 0.37, 0.9, 1.4142]) {
      const { armXLength, armYLength } = gravitationalWaveStateAt(time, amplitude, frequency)
      const xDeviation = armXLength - BASE_ARM_LENGTH
      const yDeviation = armYLength - BASE_ARM_LENGTH
      expect(xDeviation).toBeCloseTo(-yDeviation, 10)
    }
  })

  it('doubling frequency exactly halves the period', () => {
    const amplitude = 0.2
    const frequency = 1
    const period = 1 / frequency
    const doubledPeriod = 1 / (frequency * 2)
    expect(doubledPeriod).toBeCloseTo(period / 2, 10)
    // Confirm the doubled-frequency wave returns to strain = 0 (rising) after half the period.
    const state = gravitationalWaveStateAt(doubledPeriod, amplitude, frequency * 2)
    expect(state.strain).toBeCloseTo(0, 8)
  })

  it('scaling amplitude scales the peak deviation of both arm lengths proportionally', () => {
    const frequency = 1
    const quarterPeriodTime = 1 / (4 * frequency) // strain is at its peak here
    const small = gravitationalWaveStateAt(quarterPeriodTime, 0.1, frequency)
    const large = gravitationalWaveStateAt(quarterPeriodTime, 0.2, frequency)
    const smallDeviation = small.armXLength - BASE_ARM_LENGTH
    const largeDeviation = large.armXLength - BASE_ARM_LENGTH
    expect(largeDeviation).toBeCloseTo(smallDeviation * 2, 10)
  })

  it('at any time, arm lengths equal BASE_ARM_LENGTH when strain is zero', () => {
    const amplitude = 0.3
    const frequency = 1
    const period = 1 / frequency
    const state = gravitationalWaveStateAt(period, amplitude, frequency) // full period: strain back to 0
    expect(state.strain).toBeCloseTo(0, 8)
    expect(state.armXLength).toBeCloseTo(BASE_ARM_LENGTH, 8)
    expect(state.armYLength).toBeCloseTo(BASE_ARM_LENGTH, 8)
  })

  it('strain returns to its time = 0 value after one full period', () => {
    const amplitude = 0.15
    const frequency = 2
    const period = 1 / frequency
    const start = gravitationalWaveStateAt(0, amplitude, frequency)
    const afterOnePeriod = gravitationalWaveStateAt(period, amplitude, frequency)
    expect(afterOnePeriod.strain).toBeCloseTo(start.strain, 8)
  })

  it('is deterministic across repeated calls for the same inputs', () => {
    const a = gravitationalWaveStateAt(0.42, 0.2, 1.5)
    const b = gravitationalWaveStateAt(0.42, 0.2, 1.5)
    expect(a).toEqual(b)
  })

  it('rejects a non-positive amplitude or frequency', () => {
    expect(() => gravitationalWaveStateAt(0, 0, 1)).toThrow(RangeError)
    expect(() => gravitationalWaveStateAt(0, -0.1, 1)).toThrow(RangeError)
    expect(() => gravitationalWaveStateAt(0, 0.2, 0)).toThrow(RangeError)
    expect(() => gravitationalWaveStateAt(0, 0.2, -1)).toThrow(RangeError)
  })

  it('rejects a negative time', () => {
    expect(() => gravitationalWaveStateAt(-0.01, 0.2, 1)).toThrow(RangeError)
  })
})

describe('audit additions: numbers for the marks, the table and Part 2', () => {
  it('armLengthRange gives the exact shortest and longest lengths for the typical event', () => {
    const { armX, armY } = armLengthRange(TYPICAL_EVENT.amplitude)
    for (const arm of [armX, armY]) {
      expect(arm.shortest).toBeCloseTo(0.9, 12)
      expect(arm.longest).toBeCloseTo(1.1, 12)
      expect(arm.stretchedBy).toBeCloseTo(0.1, 12)
      expect(arm.squeezedBy).toBeCloseTo(0.1, 12)
    }
  })

  it('armLengthRange matches the extremes of the model over a whole run', () => {
    for (const [amplitude, frequency] of [[0.08, 0.5], [0.2, 1], [0.35, 1.6]]) {
      let min = Infinity
      let max = -Infinity
      const total = runDuration(frequency)
      for (let i = 0; i <= 20000; i++) {
        const { armXLength } = gravitationalWaveStateAt((i / 20000) * total, amplitude, frequency)
        min = Math.min(min, armXLength)
        max = Math.max(max, armXLength)
      }
      const { armX } = armLengthRange(amplitude)
      expect(armX.shortest).toBeCloseTo(min, 4)
      expect(armX.longest).toBeCloseTo(max, 4)
    }
  })

  it('armLengthRange does not depend on frequency and scales with amplitude', () => {
    expect(armLengthRange(0.4).armX.stretchedBy).toBeCloseTo(2 * armLengthRange(0.2).armX.stretchedBy, 12)
  })

  it('armLengthRange gives the Part 2 pink-line numbers for the strong preset (0.35)', () => {
    const { armX } = armLengthRange(0.35)
    expect(armX.longest).toBeCloseTo(1.175, 12)
    expect(armX.shortest).toBeCloseTo(0.825, 12)
  })

  it('periodOf and runDuration give the Part 2 bracket and run length', () => {
    expect(periodOf(1.6)).toBeCloseTo(0.625, 12)
    expect(runDuration(1.6)).toBeCloseTo(3.125, 12)
    expect(runDuration(1)).toBeCloseTo(RUN_CYCLES, 12)
    expect(runDuration(1, 2)).toBeCloseTo(2, 12)
  })

  it('doubling the frequency halves the period and the run duration', () => {
    expect(periodOf(2)).toBeCloseTo(periodOf(1) / 2, 12)
    expect(runDuration(2)).toBeCloseTo(runDuration(1) / 2, 12)
  })

  it('firstPeakState is the quarter-cycle point with the largest strain', () => {
    expect(firstPeakTime(1)).toBeCloseTo(0.25, 12)
    const peak = firstPeakState(0.2, 1)
    expect(peak.strain).toBeCloseTo(0.2, 12)
    expect(peak.armXLength).toBeCloseTo(1.1, 12)
    expect(peak.armYLength).toBeCloseTo(0.9, 12)
  })

  it('armLengthsAfterRun is exactly the rest length for every preset', () => {
    for (const [amplitude, frequency] of [[0.08, 0.5], [0.2, 1], [0.35, 1.6]]) {
      expect(armLengthsAfterRun(amplitude, frequency)).toEqual({
        armXLength: BASE_ARM_LENGTH,
        armYLength: BASE_ARM_LENGTH,
      })
    }
  })

  it('armLengthsAfterRun is not at rest after half a cycle', () => {
    const half = armLengthsAfterRun(0.2, 1, 0.25)
    expect(half.armXLength).toBeCloseTo(1.1, 9)
    expect(half.armYLength).toBeCloseTo(0.9, 9)
  })

  it('the real outcomes are worked out from the model: opposite, and back to original', () => {
    for (const [amplitude, frequency] of [[0.08, 0.5], [0.2, 1], [0.35, 1.6], [0.4, 2], [0.05, 0.25]]) {
      expect(directionOutcome(amplitude, frequency)).toBe('opposite-ways')
      expect(afterOutcome(amplitude, frequency)).toBe('back-to-original')
    }
  })

  it('afterOutcome reports longer or shorter if a run is stopped part-way', () => {
    expect(afterOutcome(0.2, 1, 0.25)).not.toBe('back-to-original')
  })

  it('guess matching depends only on the choice and the real outcome', () => {
    const { amplitude, frequency } = TYPICAL_EVENT
    expect(directionGuessMatches('opposite-ways', amplitude, frequency)).toBe(true)
    expect(directionGuessMatches('same-way', amplitude, frequency)).toBe(false)
    expect(afterGuessMatches('back-to-original', amplitude, frequency)).toBe(true)
    expect(afterGuessMatches('longer', amplitude, frequency)).toBe(false)
    expect(afterGuessMatches('shorter', amplitude, frequency)).toBe(false)
  })

  it('a guess never changes the real numbers', () => {
    const before = armLengthRange(0.2)
    directionGuessArrows('same-way')
    afterGuessMarkLength('longer')
    directionGuessMatches('same-way', 0.2, 1)
    expect(armLengthRange(0.2)).toEqual(before)
  })

  it('directionGuessArrows draws visibly different marks for the two answers', () => {
    expect(directionGuessArrows('opposite-ways')).toEqual({ armX: 'up', armY: 'down' })
    expect(directionGuessArrows('same-way')).toEqual({ armX: 'up', armY: 'up' })
  })

  it('afterGuessMarkLength puts the three answers at three different heights', () => {
    const longer = afterGuessMarkLength('longer')
    const shorter = afterGuessMarkLength('shorter')
    const back = afterGuessMarkLength('back-to-original')
    expect(back).toBe(BASE_ARM_LENGTH)
    expect(longer).toBeCloseTo(BASE_ARM_LENGTH + AFTER_GUESS_STEP, 12)
    expect(shorter).toBeCloseTo(BASE_ARM_LENGTH - AFTER_GUESS_STEP, 12)
    expect(new Set([longer, shorter, back]).size).toBe(3)
  })

  it('changeInMetres gives the table note example: 0.100 of a 4 km arm is 400 m', () => {
    expect(changeInMetres(0.1, 4)).toBeCloseTo(400, 9)
  })

  it('new functions reject invalid input', () => {
    expect(() => armLengthRange(0)).toThrow(RangeError)
    expect(() => armLengthRange(-0.1)).toThrow(RangeError)
    expect(() => periodOf(0)).toThrow(RangeError)
    expect(() => runDuration(1, 0)).toThrow(RangeError)
  })

  it('the quoted real event: 4 km arms, strain 1e-21, so about 4e-18 metres', () => {
    expect(LIGO_ARM_KM).toBe(4)
    expect(REAL_STRAIN).toBe(1e-21)
    expect(realChangeIn1e18Metres()).toBeCloseTo(4, 9)
  })

  it('the typical event is more than 10^20 times stronger than the real one', () => {
    expect(powersOfTenAboveReal(0.2)).toBe(20)
    expect(powersOfTenAboveReal(0.35)).toBe(20)
    expect(() => powersOfTenAboveReal(0)).toThrow(RangeError)
  })
})

describe('added detail (2026-11-28): how LIGO measures, and the first detection', () => {
  const f = ligoDetectorFacts()
  const d = firstDetectionNumbers()

  it('the detector figures: 4 km arms, 1064 nm, 40 kg, about 300 bounces, so about 1,200 km', () => {
    expect(f.armKm).toBe(4)
    expect(f.wavelengthNanometres).toBe(1064)
    expect(f.mirrorMassKg).toBe(40)
    expect(f.bounces).toBe(300)
    expect(f.effectivePathKm).toBe(1200)
  })

  it('the real change is 4e-18 m, the same as Part 3, 40 times LIGO\'s stated limit and about 4 trillionths of a wavelength', () => {
    expect(f.realChangeMetres).toBeCloseTo(4e-18, 28)
    expect(f.realChangeMetres * 1e18).toBeCloseTo(realChangeIn1e18Metres(), 9)
    expect(f.changeOverSmallestDetectable).toBeCloseTo(40, 6)
    expect(f.changeOverWavelength).toBeCloseTo(3.76e-12, 14)
  })

  it('the two arms differ by exactly the strain at the wave\'s first peak (Arm X = 1 + h/2, Arm Y = 1 - h/2)', () => {
    for (const h of [0.05, 0.2, 0.35]) {
      const peak = firstPeakState(h, 1)
      expect(peak.armXLength - peak.armYLength).toBeCloseTo(h, 12)
    }
  })

  it('the tutor drawing\'s lengths: equal arms with no wave, 1.1 and 0.9 with one, and the drawing is exaggerated far beyond the real change', () => {
    expect(f.drawingArms.noWave).toEqual([1, 1])
    expect(f.drawingArms.waveX + f.drawingArms.waveY).toBeCloseTo(2, 12)
    expect(f.drawingArms.waveX - f.drawingArms.waveY).toBeGreaterThan(1e20 * REAL_STRAIN)
  })

  it('the first detection: 36 + 29 - 62 = 3 solar masses, matching the paper\'s 3.0', () => {
    expect(d.initialMassesSolar).toEqual([36, 29])
    expect(d.finalMassSolar).toBe(62)
    expect(d.radiatedSolarMasses).toBe(3)
    expect(Math.abs(d.radiatedSolarMasses - d.radiatedSolarMassesPaper)).toBeLessThan(0.5)
  })

  it('410 Mpc is about 1.3 billion light-years (within 5 percent), and the time, duration, odds and significance are the paper\'s', () => {
    expect(Math.abs(d.distanceBillionLightYears - 1.3) / 1.3).toBeLessThan(0.05)
    expect(d.utcTime).toBe('09:50:45')
    expect(d.durationSeconds).toBe(0.2)
    expect(d.falseAlarmYears).toBe(203_000)
    expect(d.sigma).toBe(5.1)
  })

  it('Einstein predicted in 1916 and it was seen in 2015: 99 years', () => {
    expect(d.yearsWaited).toBe(99)
  })

  it('is deterministic', () => {
    expect(ligoDetectorFacts()).toEqual(ligoDetectorFacts())
    expect(firstDetectionNumbers()).toEqual(firstDetectionNumbers())
  })
})

describe('the field guide (2026-11-28)', () => {
  it('light takes 10.01 ms between the LIGO sites, 3,002 km apart', () => {
    expect(LIGO_SITES_APART_KM).toBe(3002)
    expect(lightTravelMilliseconds(LIGO_SITES_APART_KM)).toBeCloseTo(10.014, 3)
  })

  it('the 10 millisecond rule keeps a gap of 10.0 ms and throws out 10.1 ms, either way round', () => {
    expect(tenMillisecondRule(0).kept).toBe(true)
    expect(tenMillisecondRule(10.0).kept).toBe(true)
    expect(tenMillisecondRule(-10.0).kept).toBe(true)
    expect(tenMillisecondRule(10.1).kept).toBe(false)
    expect(tenMillisecondRule(20).kept).toBe(false)
    expect(tenMillisecondRule(5).limitMilliseconds).toBeCloseTo(10.014, 3)
  })

  it('the size ladder: strain 1e-21 on LIGO\'s arm is 4e-18 m, on LISA\'s arm 2.5e-12 m, on Earth\'s width about 1.3e-14 m, on the nearest star about 4e-5 m', () => {
    const ladder = sizeLadder()
    const by = Object.fromEntries(ladder.map((e) => [e.key, e]))
    expect(by.ligo.changeMetres).toBeCloseTo(4e-18, 28)
    expect(by.ligo.changeMetres).toBeCloseTo(REAL_STRAIN * LIGO_ARM_KM * 1000, 28)
    expect(by.lisa.changeMetres).toBeCloseTo(2.5e-12, 22)
    expect(by.earth.changeMetres).toBeCloseTo(1.2742e-14, 18)
    expect(by.star.changeMetres).toBeCloseTo(3.78e-5, 7)
    expect(ladder.map((e) => e.key)).toEqual(['ligo', 'earth', 'lisa', 'star'])
    expect(by.ligo.sourced && by.lisa.sourced).toBe(true)
    expect(by.earth.sourced || by.star.sourced).toBe(false)
  })

  it('the ladder\'s changes grow with the length, and LIGO\'s is 40 times its stated limit and well below a proton', () => {
    const [a, b, c, d] = sizeLadder().map((e) => e.changeMetres)
    expect(a).toBeLessThan(b)
    expect(b).toBeLessThan(c)
    expect(c).toBeLessThan(d)
    expect(a / LIGO_SMALLEST_DETECTABLE_METRES).toBeCloseTo(40, 6)
    expect(a).toBeLessThan(PROTON_WIDTH_METRES / 100)
  })

  it('the whole sky is 41,253 square degrees, and the patches shrink from there', () => {
    expect(FULL_SKY_SQUARE_DEGREES).toBeCloseTo(41252.96, 1)
    const p = skyPatches()
    expect(p.map((r) => r.squareDegrees)).toEqual([FULL_SKY_SQUARE_DEGREES, 1000, 100, 10, 6])
    expect(p[0].percentOfSky).toBeCloseTo(100, 9)
    expect(p[1].percentOfSky).toBeCloseTo(2.42, 2)
    expect(p[2].percentOfSky).toBeCloseTo(0.242, 3)
    expect(p[3].percentOfSky).toBeCloseTo(0.0242, 4)
    expect(p[4].percentOfSky).toBeCloseTo(0.01454, 5)
    for (let i = 1; i < p.length; i++) expect(p[i].squareDegrees).toBeLessThan(p[i - 1].squareDegrees)
  })

  it('the counts are the catalogue figures', () => {
    const c = detectionCounts()
    expect(c.confirmedGwtc5).toBe(390)
    expect(c.newInGwtc5).toBe(161)
    expect(c.newInGwtc4).toBe(128)
    expect(c.fourthRunApprox).toBe(300)
    expect(c.newInGwtc5).toBeLessThan(c.confirmedGwtc5)
  })

  it('the three frequency bands are in order and do not overlap: pulsar timing, then LISA, then the ground', () => {
    const [ground, lisa, pta] = frequencyBands()
    expect(ground.minHz).toBe(10)
    expect(ground.maxHz).toBe(2000)
    expect(lisa.minHz).toBeCloseTo(9.26e-5, 7)
    expect(lisa.maxHz).toBe(1)
    expect(pta.minHz).toBeCloseTo(1.06e-9, 11)
    expect(pta.maxHz).toBeCloseTo(3.8e-7, 9)
    expect(pta.maxHz).toBeLessThan(lisa.minHz)
    expect(lisa.maxHz).toBeLessThan(ground.minHz)
    expect(ground.derived).toBe(false)
    expect(lisa.derived && pta.derived).toBe(true)
  })

  it('the history: 99 years from prediction to detection, 31 from the joint plan, and the steps are in order', () => {
    const h = ligoHistory()
    expect(h.yearsFromPredictionToDetection).toBe(99)
    expect(h.yearsFromJointPlanToDetection).toBe(31)
    const starts = h.steps.map((s) => s.start)
    expect(starts).toEqual([...starts].sort((a, b) => a - b))
    expect(h.steps[0].start).toBe(1916)
    expect(h.steps[h.steps.length - 1].start).toBe(2015)
  })

  it('the detector table: six detectors with arms 4, 4, 3, 3, 0.6 and 4 km, only LIGO-India planned', () => {
    const t = detectorTable()
    expect(t.map((r) => r.armKm)).toEqual([4, 4, 3, 3, 0.6, 4])
    expect(t.filter((r) => r.planned).map((r) => r.name)).toEqual(['LIGO-India'])
  })

  it('is deterministic', () => {
    expect(sizeLadder()).toEqual(sizeLadder())
    expect(skyPatches()).toEqual(skyPatches())
    expect(frequencyBands()).toEqual(frequencyBands())
  })
})
