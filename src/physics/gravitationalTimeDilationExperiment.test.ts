import { describe, it, expect } from 'vitest'
import {
  runGravitationalTimeDilationExperiment,
  tickCountAt,
  actualOutcome,
  ceilingTicksPerFloorTick,
  guessMarkerFor,
  markGuess,
  tickAxisTop,
  workedNumbers,
  towerNumbers,
  towerFractionalGain,
  gainOverYearsSeconds,
  yearsToGainOneSecond,
  heightForFractionalShift,
  nistAluminiumClockFractionalUncertainty,
  agreesWithinUncertainty,
  galileoUncertaintyPercent,
  gravityProbeToGalileoRatio,
  gpsNetMicrosecondsPerDay,
  HAFELE_KEATING,
  POUND_REBKA_TOWER_METRES,
  POUND_REBKA_FRACTIONAL_SHIFT,
  POUND_REBKA_PER_METRE,
  NIST_2010_HEIGHT_METRES,
  NIST_2010_GAIN_NANOSECONDS,
  NIST_2010_LIFETIME_YEARS,
  JILA_2022_FRACTIONAL_UNCERTAINTY,
  GPS_NET_MICROSECONDS_PER_DAY,
  GALILEO_DEVIATION,
  GALILEO_UNCERTAINTY,
  RUN_DURATION_FLOOR_SECONDS,
} from './gravitationalTimeDilationExperiment'
import type { PredictionChoice } from './gravitationalTimeDilationExperiment'

describe('Gravitational Time Dilation Experiment Physics', () => {
  it('frequencyRatio equals 1 - strength', () => {
    expect(runGravitationalTimeDilationExperiment(0.1).frequencyRatio).toBeCloseTo(0.9, 12)
    expect(runGravitationalTimeDilationExperiment(0.3).frequencyRatio).toBeCloseTo(0.7, 12)
    expect(runGravitationalTimeDilationExperiment(0.6).frequencyRatio).toBeCloseTo(0.4, 12)
  })

  it('is deterministic across repeated runs', () => {
    expect(runGravitationalTimeDilationExperiment(0.3)).toEqual(runGravitationalTimeDilationExperiment(0.3))
  })

  it('rejects strength outside (0, 1)', () => {
    expect(() => runGravitationalTimeDilationExperiment(0)).toThrow(RangeError)
    expect(() => runGravitationalTimeDilationExperiment(1)).toThrow(RangeError)
    expect(() => runGravitationalTimeDilationExperiment(-0.1)).toThrow(RangeError)
    expect(() => runGravitationalTimeDilationExperiment(1.5)).toThrow(RangeError)
    expect(() => runGravitationalTimeDilationExperiment(NaN)).toThrow(RangeError)
  })
})

describe('Tick Count Over Time', () => {
  const result = runGravitationalTimeDilationExperiment(0.3)

  it('floor clock tick count equals elapsed time exactly', () => {
    ;[0, 1, 2.5, 10].forEach((t) => {
      expect(tickCountAt(result, t, 'floor')).toBe(t)
    })
  })

  it('ceiling clock ticks faster than the floor clock for every t > 0', () => {
    ;[0.1, 1, 5, 100].forEach((t) => {
      expect(tickCountAt(result, t, 'ceiling')).toBeGreaterThan(tickCountAt(result, t, 'floor'))
    })
  })

  it('ceiling tick count matches t / frequencyRatio', () => {
    ;[0.1, 1, 5].forEach((t) => {
      expect(tickCountAt(result, t, 'ceiling')).toBeCloseTo(t / result.frequencyRatio, 12)
    })
  })

  it('both clocks read zero at t = 0', () => {
    expect(tickCountAt(result, 0, 'floor')).toBe(0)
    expect(tickCountAt(result, 0, 'ceiling')).toBe(0)
  })

  it('a greater strength produces a bigger gap between the two clocks at the same elapsed time', () => {
    const weak = runGravitationalTimeDilationExperiment(0.1)
    const strong = runGravitationalTimeDilationExperiment(0.6)
    const gapAt = (r: typeof weak, t: number) => tickCountAt(r, t, 'ceiling') - tickCountAt(r, t, 'floor')
    expect(gapAt(strong, 10)).toBeGreaterThan(gapAt(weak, 10))
  })

  it('rejects negative elapsed time', () => {
    expect(() => tickCountAt(result, -0.1, 'floor')).toThrow(RangeError)
    expect(() => tickCountAt(result, NaN, 'ceiling')).toThrow(RangeError)
  })

  it('is deterministic', () => {
    expect(tickCountAt(result, 3, 'ceiling')).toEqual(tickCountAt(result, 3, 'ceiling'))
  })
})

describe('Audit update: outcome, guess marker, marking, axis and worked numbers', () => {
  const choices: PredictionChoice[] = ['sameRate', 'differentRates']

  it('the real outcome is "differentRates": the ceiling count exceeds the floor count at the end of the run', () => {
    expect(actualOutcome()).toBe('differentRates')
    ;[0.1, 0.3, 0.6, 0.9].forEach((s) => {
      const r = runGravitationalTimeDilationExperiment(s)
      expect(tickCountAt(r, RUN_DURATION_FLOOR_SECONDS, 'ceiling')).toBeGreaterThan(
        tickCountAt(r, RUN_DURATION_FLOOR_SECONDS, 'floor')
      )
    })
  })

  it('the run lasts 10 floor-clock seconds', () => {
    expect(RUN_DURATION_FLOOR_SECONDS).toBe(10)
  })

  it('ceilingTicksPerFloorTick is 1 / frequencyRatio (1.4286 at 0.3)', () => {
    const r = runGravitationalTimeDilationExperiment(0.3)
    expect(ceilingTicksPerFloorTick(r)).toBeCloseTo(1 / 0.7, 12)
    expect(ceilingTicksPerFloorTick(r)).toBeCloseTo(1.4286, 4)
  })

  it('the guess marker sits at the line ends, in the same place for either guess', () => {
    const r = runGravitationalTimeDilationExperiment(0.3)
    const [a, b] = choices.map((c) => guessMarkerFor(r, c))
    expect(a.timeSeconds).toBe(b.timeSeconds)
    expect(a.floorTicks).toBe(b.floorTicks)
    expect(a.ceilingTicks).toBe(b.ceilingTicks)
    expect(a.timeSeconds).toBe(10)
    expect(a.floorTicks).toBeCloseTo(10, 12)
    expect(a.ceilingTicks).toBeCloseTo(14.2857, 4)
    expect(a.boxText).toContain('the same rate')
    expect(b.boxText).toContain('different rates')
    expect(a.boxText).toContain('a marker only')
  })

  it('marking a guess never changes the result or the outcome', () => {
    const r = runGravitationalTimeDilationExperiment(0.3)
    const before = JSON.stringify(r)
    choices.forEach((c) => {
      guessMarkerFor(r, c)
      markGuess(r, c)
    })
    expect(JSON.stringify(r)).toBe(before)
    expect(actualOutcome()).toBe('differentRates')
  })

  it('markGuess: "differentRates" matches, "sameRate" does not, with the real totals in the text', () => {
    const r = runGravitationalTimeDilationExperiment(0.3)
    const right = markGuess(r, 'differentRates')
    const wrong = markGuess(r, 'sameRate')
    expect(right.matched).toBe(true)
    expect(wrong.matched).toBe(false)
    ;[right, wrong].forEach((m) => {
      expect(m.text).toContain('10.00 ticks')
      expect(m.text).toContain('14.29')
    })
    expect(right.text).toContain('matched')
    expect(wrong.text).toContain('different from your guess')
  })

  it('tickAxisTop is 25 for the presets and the next multiple of 25 above larger totals', () => {
    expect(tickAxisTop(0.1)).toBe(25)
    expect(tickAxisTop(0.3)).toBe(25)
    expect(tickAxisTop(0.6)).toBe(25)
    expect(tickAxisTop(0.8)).toBe(50)
    expect(tickAxisTop(0.85)).toBe(75)
    expect(tickAxisTop(0.9)).toBe(100)
  })

  it('every preset ceiling total fits under its axis top', () => {
    ;[0.1, 0.3, 0.6].forEach((s) => {
      const r = runGravitationalTimeDilationExperiment(s)
      expect(tickCountAt(r, RUN_DURATION_FLOOR_SECONDS, 'ceiling')).toBeLessThanOrEqual(tickAxisTop(s))
    })
  })

  it('workedNumbers match the page wording', () => {
    const w = workedNumbers()
    expect(w.momentFloorTicks.toFixed(2)).toBe('5.00')
    expect(w.momentCeilingTicks.toFixed(2)).toBe('7.14')
    expect(w.ceilingTotalAt0p1.toFixed(2)).toBe('11.11')
    expect(w.ceilingTotalAt0p3.toFixed(2)).toBe('14.29')
    expect(w.ceilingTotalAt0p6.toFixed(2)).toBe('25.00')
    expect(w.floorTotal).toBe(10)
    expect(w.ceilingPerFloorAt0p3.toFixed(2)).toBe('1.43')
    // g * h / c^2 = 9.8 * 10 / 299,792,458^2 = 1.0904e-15
    expect(w.realStrength1g10m).toBeCloseTo(1.09e-15, 17)
    expect(w.realStrength1g10m.toPrecision(3)).toBe('1.09e-15')
  })

  it('towerNumbers match the "Going deeper" wording', () => {
    const t = towerNumbers()
    expect(t.parkEdgesMetres).toBe(700)
    expect(t.parkStraightMetres).toBeCloseTo(500, 9)
    expect(t.gh).toBeCloseTo(981, 9)
    expect(t.fractionalGain.toPrecision(3)).toBe('1.09e-14')
    expect(t.secondsPerDay).toBe(86400)
    // 100 m for one day: about 0.94 nanoseconds
    expect(t.gainPerDaySeconds * 1e9).toBeCloseTo(0.94, 2)
    // 1 m, 10 m, 100 m, 1 km: 9.4 ps, 94 ps, 0.94 ns, 9.4 ns
    expect(t.table.map((r) => r.gainPerDaySeconds * 1e12)).toEqual([
      expect.closeTo(9.4, 1),
      expect.closeTo(94, 0),
      expect.closeTo(943, -1),
      expect.closeTo(9430, -2),
    ])
    // g at the top of the tower is about 0.003% smaller
    expect(t.gDropPercent).toBeCloseTo(0.0031, 4)
    expect(t.illustration.lowerSeconds).toBeCloseTo(8, 12)
    expect(t.illustration.higherSeconds).toBeCloseTo(9, 12)
  })

  it('towerFractionalGain grows in proportion to the height', () => {
    expect(towerFractionalGain(200)).toBeCloseTo(2 * towerFractionalGain(100), 25)
    expect(towerFractionalGain(0)).toBe(0)
  })

  describe('field guide numbers (2 December 2026)', () => {
    it('the page\'s formula reproduces Pound and Rebka\'s published shift over 23 m and per metre', () => {
      expect(towerFractionalGain(POUND_REBKA_TOWER_METRES)).toBeCloseTo(POUND_REBKA_FRACTIONAL_SHIFT, 16)
      expect(towerFractionalGain(1).toPrecision(3)).toBe(POUND_REBKA_PER_METRE.toExponential(2))
      // the per-metre figure is one tenth of the page's 10 m cabin value of 1.09e-15
      expect(towerFractionalGain(10) / 10).toBeCloseTo(POUND_REBKA_PER_METRE, 18)
    })

    it('a 33 cm height difference gains about 90 billionths of a second in 79 years (NIST, 2010)', () => {
      const ns = gainOverYearsSeconds(NIST_2010_HEIGHT_METRES, NIST_2010_LIFETIME_YEARS) * 1e9
      expect(ns).toBeCloseTo(NIST_2010_GAIN_NANOSECONDS, -1)
      expect(Math.abs(ns - NIST_2010_GAIN_NANOSECONDS)).toBeLessThan(1)
    })

    it('yearsToGainOneSecond falls as the height grows and matches gainOverYearsSeconds', () => {
      expect(yearsToGainOneSecond(100)).toBeLessThan(yearsToGainOneSecond(10))
      expect(gainOverYearsSeconds(100, yearsToGainOneSecond(100))).toBeCloseTo(1, 9)
      // 100 m: about 0.94 ns a day, so about 3 million years to gain a second
      expect(yearsToGainOneSecond(100)).toBeGreaterThan(2.9e6)
      expect(yearsToGainOneSecond(100)).toBeLessThan(3.1e6)
    })

    it('heightForFractionalShift inverts towerFractionalGain', () => {
      expect(heightForFractionalShift(towerFractionalGain(37))).toBeCloseTo(37, 9)
    })

    it('the aluminium clock could tell apart about 8 cm, and the JILA clock about 0.07 mm', () => {
      expect(nistAluminiumClockFractionalUncertainty()).toBeCloseTo(8.56e-18, 20)
      expect(heightForFractionalShift(nistAluminiumClockFractionalUncertainty())).toBeCloseTo(0.0784, 3)
      expect(heightForFractionalShift(JILA_2022_FRACTIONAL_UNCERTAINTY) * 1000).toBeCloseTo(0.0696, 3)
    })

    it('Hafele and Keating agree with the prediction within their uncertainties, east and west', () => {
      expect(agreesWithinUncertainty(HAFELE_KEATING.east.predicted, HAFELE_KEATING.east.measured)).toBe(true)
      expect(agreesWithinUncertainty(HAFELE_KEATING.west.predicted, HAFELE_KEATING.west.measured)).toBe(true)
      // a result far outside its uncertainties is not counted as agreeing
      expect(agreesWithinUncertainty({ value: 275, plusMinus: 21 }, { value: 100, plusMinus: 7 })).toBe(false)
    })

    it('Galileo is within one sigma of the prediction, 0.0025 percent, and 5.6 times closer than Gravity Probe A', () => {
      expect(Math.abs(GALILEO_DEVIATION)).toBeLessThan(GALILEO_UNCERTAINTY)
      expect(galileoUncertaintyPercent()).toBeCloseTo(0.00248, 6)
      expect(gravityProbeToGalileoRatio()).toBeCloseTo(5.6, 1)
    })

    it('GPS: gravity gains 45, motion loses 7, net 38 microseconds a day (NIST)', () => {
      expect(gpsNetMicrosecondsPerDay()).toBe(GPS_NET_MICROSECONDS_PER_DAY)
    })
  })
})
