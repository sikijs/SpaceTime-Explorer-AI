import { describe, it, expect } from 'vitest'
import {
  runTwinParadoxExperiment,
  olderTwin,
  twinClocksAt,
  twinBarScaleEnd,
  guessMarkerFor,
  markTwinGuess,
  twinWorkedNumbers,
  TWIN_ONE_WAY_LIGHT_SECONDS,
  twinPathsFor,
  einsteinSmallSpeedGap,
  twinTripFor,
  TWIN_TRIPS,
  TWIN_TRIP_SPEEDS,
  spaceStationYearGapSeconds,
  KELLY_DAYS_IN_SPACE,
} from './twinParadoxExperiment'
import type { TwinOutcome } from './twinParadoxExperiment'
import { runMovingClockExperiment } from './movingClockExperiment'

const SPEEDS = [0.01, 0.1, 0.3, 0.5, 0.6, 0.8, 0.9]
const DISTANCE = 2

describe('Twin Paradox Experiment Physics', () => {
  it('never recomputes a relativistic value: travelerElapsedTime matches runMovingClockExperiment exactly', () => {
    SPEEDS.forEach((v) => {
      const result = runTwinParadoxExperiment(DISTANCE, v)
      const directLabTime = (2 * DISTANCE) / v
      const expected = runMovingClockExperiment(directLabTime, v)

      expect(result.travelerElapsedTime).toBe(expected.movingClockElapsedTime)
      expect(result.timeDilationFactor).toBe(expected.timeDilationFactor)
    })
  })

  it('labElapsedTime equals 2 * distance / velocity exactly', () => {
    SPEEDS.forEach((v) => {
      const result = runTwinParadoxExperiment(DISTANCE, v)
      expect(result.labElapsedTime).toBeCloseTo((2 * DISTANCE) / v, 12)
    })
  })

  it('the traveling twin is always younger for v > 0, and the gap grows with speed', () => {
    let previousAgeDifference = -Infinity
    SPEEDS.forEach((v) => {
      const result = runTwinParadoxExperiment(DISTANCE, v)
      expect(result.ageDifference).toBeGreaterThan(0)
      expect(result.travelerElapsedTime).toBeLessThan(result.labElapsedTime)
      expect(result.ageDifference).toBeGreaterThan(previousAgeDifference)
      previousAgeDifference = result.ageDifference
    })
  })

  it('rejects a distance that is not greater than 0', () => {
    expect(() => runTwinParadoxExperiment(0, 0.5)).toThrow(RangeError)
    expect(() => runTwinParadoxExperiment(-1, 0.5)).toThrow(RangeError)
  })

  it('rejects velocities outside 0 < v < c, including exactly 0', () => {
    expect(() => runTwinParadoxExperiment(DISTANCE, 0)).toThrow(RangeError)
    expect(() => runTwinParadoxExperiment(DISTANCE, 1)).toThrow(RangeError)
    expect(() => runTwinParadoxExperiment(DISTANCE, -0.1)).toThrow(RangeError)
  })

  it('is deterministic and independent of any UI or animation state', () => {
    for (let v = 0.01; v < 0.99; v += 0.01) {
      const a = runTwinParadoxExperiment(DISTANCE, v)
      const b = runTwinParadoxExperiment(DISTANCE, v)
      expect(a).toEqual(b)
    }
  })
})

describe('Twin Paradox: pieces for the picture, the marker and the tutor', () => {
  const GUESSES: TwinOutcome[] = ['sameAge', 'earthOlder', 'travelerOlder']

  it('olderTwin is earthOlder at every speed, never sameAge, as the physics gives', () => {
    SPEEDS.forEach((v) => {
      const result = runTwinParadoxExperiment(DISTANCE, v)
      expect(result.travelerElapsedTime).toBeLessThan(result.labElapsedTime)
      expect(olderTwin(result)).toBe('earthOlder')
    })
  })

  it('olderTwin follows the sign of the gap (sameAge only at a gap of 0)', () => {
    const base = runTwinParadoxExperiment(DISTANCE, 0.5)
    expect(olderTwin({ ...base, ageDifference: 0 })).toBe('sameAge')
    expect(olderTwin({ ...base, ageDifference: -1 })).toBe('travelerOlder')
  })

  it('both clocks start at 0 and end at the run totals', () => {
    SPEEDS.forEach((v) => {
      const result = runTwinParadoxExperiment(DISTANCE, v)
      const start = twinClocksAt(result, 0)
      const end = twinClocksAt(result, 1)
      expect(start.earthClockReading).toBe(0)
      expect(start.travelerClockReading).toBe(0)
      expect(end.earthClockReading).toBe(result.labElapsedTime)
      expect(end.travelerClockReading).toBe(result.travelerElapsedTime)
      expect(end.gap).toBeCloseTo(result.ageDifference, 12)
    })
  })

  it('the traveling clock never reads more than the Earth clock, and the gap only grows', () => {
    const result = runTwinParadoxExperiment(DISTANCE, 0.5)
    let previousGap = -1
    for (let i = 0; i <= 10; i++) {
      const state = twinClocksAt(result, i / 10)
      expect(state.travelerClockReading).toBeLessThanOrEqual(state.earthClockReading)
      expect(state.gap).toBeGreaterThanOrEqual(previousGap)
      previousGap = state.gap
    }
  })

  it('rejects a fraction outside 0 to 1', () => {
    const result = runTwinParadoxExperiment(DISTANCE, 0.5)
    expect(() => twinClocksAt(result, -0.1)).toThrow(RangeError)
    expect(() => twinClocksAt(result, 1.1)).toThrow(RangeError)
  })

  it('the bars share one scale that fits the longer (Earth) bar', () => {
    SPEEDS.forEach((v) => {
      const result = runTwinParadoxExperiment(DISTANCE, v)
      expect(twinBarScaleEnd(result)).toBe(result.labElapsedTime)
      expect(twinBarScaleEnd(result)).toBeGreaterThan(result.travelerElapsedTime)
    })
  })

  it('the guess marker points by choice and changes no real value', () => {
    expect(guessMarkerFor('sameAge')).toBe('level')
    expect(guessMarkerFor('earthOlder')).toBe('toEarthBar')
    expect(guessMarkerFor('travelerOlder')).toBe('toTravelerBar')
    const before = runTwinParadoxExperiment(DISTANCE, 0.5)
    GUESSES.forEach((g) => guessMarkerFor(g))
    expect(runTwinParadoxExperiment(DISTANCE, 0.5)).toEqual(before)
  })

  it('the tutor marking compares the guess with the run, for every guess', () => {
    const result = runTwinParadoxExperiment(DISTANCE, 0.5)
    expect(markTwinGuess('earthOlder', result)).toEqual({
      guessed: 'earthOlder',
      actual: 'earthOlder',
      guessedActual: true,
    })
    expect(markTwinGuess('sameAge', result).guessedActual).toBe(false)
    expect(markTwinGuess('travelerOlder', result).guessedActual).toBe(false)
    expect(markTwinGuess('travelerOlder', result).actual).toBe('earthOlder')
  })

  it('the worked numbers reproduce the page figures at 0.5c and 0.8c', () => {
    const half = twinWorkedNumbers(DISTANCE, 0.5)
    expect(half.oneWayLabTime).toBeCloseTo(4, 12)
    expect(half.roundTripLabTime).toBeCloseTo(8, 12)
    expect(half.factor).toBeCloseTo(0.866, 3)
    expect(half.travelerElapsedTime).toBeCloseTo(6.928, 3)
    expect(half.gap).toBeCloseTo(1.072, 3)

    const fast = twinWorkedNumbers(DISTANCE, 0.8)
    expect(fast.oneWayLabTime).toBeCloseTo(2.5, 12)
    expect(fast.roundTripLabTime).toBeCloseTo(5, 12)
    expect(fast.oneMinusVSquared).toBeCloseTo(0.36, 12)
    expect(fast.factor).toBeCloseTo(0.6, 12)
    expect(fast.travelerElapsedTime).toBeCloseTo(3, 12)
    expect(fast.gap).toBeCloseTo(2, 12)
  })

  it('the gaps quoted for the preset speeds match the module', () => {
    const gaps: Array<[number, number, number, number]> = [
      [0.1, 40, 39.799, 0.201],
      [0.3, 13.333, 12.719, 0.614],
    ]
    gaps.forEach(([v, lab, traveler, gap]) => {
      const r = runTwinParadoxExperiment(DISTANCE, v)
      expect(r.labElapsedTime).toBeCloseTo(lab, 3)
      expect(r.travelerElapsedTime).toBeCloseTo(traveler, 3)
      expect(r.ageDifference).toBeCloseTo(gap, 3)
    })
  })

  it('is deterministic: the same call gives the same numbers', () => {
    const result = runTwinParadoxExperiment(DISTANCE, 0.5)
    expect(twinClocksAt(result, 0.37)).toEqual(twinClocksAt(result, 0.37))
    expect(twinWorkedNumbers(DISTANCE, 0.5)).toEqual(twinWorkedNumbers(DISTANCE, 0.5))
  })
})

describe('Twin Paradox, added detail (Relativity 10): paths and ticks, Einstein\'s small-speed rule, trips to real places', () => {
  it('the page\'s one-way distance is 2 light-seconds, held in the module', () => {
    expect(TWIN_ONE_WAY_LIGHT_SECONDS).toBe(2)
  })

  it('both paths start together at the origin and end together at position 0, at the Earth twin\'s total time', () => {
    for (const v of SPEEDS) {
      const r = runTwinParadoxExperiment(TWIN_ONE_WAY_LIGHT_SECONDS, v)
      const p = twinPathsFor(r, 1)
      expect(p.earthPath[0]).toEqual({ position: 0, time: 0 })
      expect(p.travelerPath[0]).toEqual({ position: 0, time: 0 })
      expect(p.earthPath[1]).toEqual({ position: 0, time: r.labElapsedTime })
      expect(p.travelerPath[2]).toEqual({ position: 0, time: r.labElapsedTime })
    }
  })

  it('the traveling twin\'s corner is at the one-way distance, at half the lab time, and each leg goes at the speed', () => {
    const r = runTwinParadoxExperiment(2, 0.5)
    const p = twinPathsFor(r, 1)
    expect(p.travelerPath[1]).toEqual({ position: 2, time: 4 })
    const [a, b, c] = p.travelerPath
    expect((b.position - a.position) / (b.time - a.time)).toBeCloseTo(0.5, 12)
    expect((c.position - b.position) / (c.time - b.time)).toBeCloseTo(-0.5, 12)
  })

  it('the Earth twin has one tick per second of the trip and the traveling twin has one for each whole second of their own, 8 and 6 at 0.5c', () => {
    const r = runTwinParadoxExperiment(2, 0.5)
    const p = twinPathsFor(r, 1)
    expect(p.earthTicks.length).toBe(8)
    expect(p.travelerTicks.length).toBe(6)
    expect(p.earthReading).toBe(8)
    expect(p.travelerReading).toBeCloseTo(6.9282, 4)
    expect(p.travelerTicks.length).toBeLessThan(p.earthTicks.length)
  })

  it('the traveling twin\'s ticks fall at lab time k / 0.866 (1.155, 2.309, 3.464, 4.619, 5.774, 6.928 s) and lie on the path', () => {
    const p = twinPathsFor(runTwinParadoxExperiment(2, 0.5), 1)
    const expected = [1.1547, 2.3094, 3.4641, 4.6188, 5.7735, 6.9282]
    p.travelerTicks.forEach((t, i) => {
      expect(t.time).toBeCloseTo(expected[i], 3)
      const onOut = t.time <= 4
      expect(t.position).toBeCloseTo(onOut ? 0.5 * t.time : 2 - 0.5 * (t.time - 4), 9)
    })
    p.earthTicks.forEach((t, i) => expect(t).toEqual({ position: 0, time: i + 1 }))
  })

  it('a smaller tick spacing gives proportionally more ticks, and the counts always equal the floor of each reading over the spacing', () => {
    for (const v of SPEEDS) {
      const r = runTwinParadoxExperiment(2, v)
      for (const tick of [0.25, 1, 2]) {
        const p = twinPathsFor(r, tick)
        expect(p.earthTicks.length).toBe(Math.floor(r.labElapsedTime / tick + 1e-9))
        expect(p.travelerTicks.length).toBe(Math.floor(r.travelerElapsedTime / tick + 1e-9))
      }
    }
  })

  it('refuses a tick spacing that is not positive and finite', () => {
    const r = runTwinParadoxExperiment(2, 0.5)
    for (const bad of [0, -1, Number.NaN, Infinity]) expect(() => twinPathsFor(r, bad)).toThrow(RangeError)
  })

  it('Einstein\'s small-speed rule is half the time times the speed squared, exactly', () => {
    expect(einsteinSmallSpeedGap(40, 0.1)).toBeCloseTo(0.2, 12)
    expect(einsteinSmallSpeedGap(0, 0.5)).toBe(0)
    expect(einsteinSmallSpeedGap(10, 0)).toBe(0)
    expect(einsteinSmallSpeedGap(8, 0.5)).toBe(1)
    expect(einsteinSmallSpeedGap(8, 0.5)).toBe(2 * einsteinSmallSpeedGap(4, 0.5))
  })

  it('the small-speed rule is within 1 percent of the exact gap at 0.1c, and gets worse as the speed rises', () => {
    const r = runTwinParadoxExperiment(2, 0.1)
    const exact = r.ageDifference
    const estimate = einsteinSmallSpeedGap(r.labElapsedTime, 0.1)
    expect(Math.abs(estimate - exact) / exact).toBeLessThan(0.01)
    expect(estimate).toBeCloseTo(0.2, 3)
    expect(exact).toBeCloseTo(0.201, 3)
    let last = 0
    for (const v of [0.1, 0.3, 0.5, 0.8, 0.9]) {
      const run = runTwinParadoxExperiment(2, v)
      const off = Math.abs(einsteinSmallSpeedGap(run.labElapsedTime, v) - run.ageDifference) / run.ageDifference
      expect(off).toBeGreaterThan(last)
      last = off
    }
  })

  it('refuses a negative time, a speed below 0 or at c or more, and a non-finite time', () => {
    for (const bad of [-1, Number.NaN, Infinity]) expect(() => einsteinSmallSpeedGap(bad, 0.5)).toThrow(RangeError)
    for (const bad of [-0.1, 1, 1.5, Number.NaN]) expect(() => einsteinSmallSpeedGap(10, bad)).toThrow(RangeError)
  })

  it('Proxima Centauri at 0.8c: 10.625 years on the Earth twin\'s clock and 6.375 on the traveling twin\'s', () => {
    const t = twinTripFor(4.25, 0.8)
    expect(t.earthYears).toBeCloseTo(10.625, 6)
    expect(t.travelerYears).toBeCloseTo(6.375, 6)
    expect(t.gapYears).toBeCloseTo(4.25, 6)
  })

  it('a trip is the same run as the page\'s own, in other units', () => {
    const t = twinTripFor(2 / 31557600, 0.5)
    const r = runTwinParadoxExperiment(2, 0.5)
    expect(t.earthYears * 31557600).toBeCloseTo(r.labElapsedTime, 9)
    expect(t.travelerYears * 31557600).toBeCloseTo(r.travelerElapsedTime, 9)
  })

  it('Andromeda at 0.99999c: about 5,000,050 years on the Earth twin\'s clock and about 22,361 on the traveling twin\'s', () => {
    const andromeda = TWIN_TRIPS.find((p) => p.id === 'andromeda')!
    const t = twinTripFor(andromeda.lightYears, 0.99999)
    expect(t.earthYears).toBeCloseTo(5000050, -1)
    expect(t.travelerYears).toBeCloseTo(22361, -1)
  })

  it('Langevin\'s traveller: at 0.99995c the factor is about 100, so two years aboard are about 200 on Earth, for a star about 100 light-years away', () => {
    const langevin = TWIN_TRIPS.find((p) => p.id === 'langevin')!
    const speed = TWIN_TRIP_SPEEDS.find((s) => s.velocity === 0.99995)!
    const t = twinTripFor(langevin.lightYears, speed.velocity)
    expect(t.earthYears).toBeCloseTo(200, 0)
    expect(t.travelerYears).toBeCloseTo(2, 1)
    expect(1 / runTwinParadoxExperiment(1, 0.99995).timeDilationFactor).toBeCloseTo(100, 0)
  })

  it('the traveling twin\'s years are always fewer than the Earth twin\'s, and a faster trip gives a bigger gap, at every place', () => {
    for (const p of TWIN_TRIPS) {
      let last = -1
      for (const s of TWIN_TRIP_SPEEDS) {
        const t = twinTripFor(p.lightYears, s.velocity)
        expect(t.travelerYears).toBeLessThan(t.earthYears)
        expect(t.gapYears / t.earthYears).toBeGreaterThan(last)
        last = t.gapYears / t.earthYears
      }
    }
  })

  it('refuses a distance that is not positive and finite, and a speed of 0 or at least c', () => {
    for (const bad of [0, -1, Number.NaN, Infinity]) expect(() => twinTripFor(bad, 0.5)).toThrow(RangeError)
    for (const bad of [0, 1, 1.2, -0.5]) expect(() => twinTripFor(4.25, bad)).toThrow(RangeError)
  })

  it('the table holds NASA\'s distances: Proxima Centauri 4.25 light-years, Andromeda 2.5 million, and Langevin\'s star 100', () => {
    const by = (id: string) => TWIN_TRIPS.find((p) => p.id === id)!
    expect(by('proxima').lightYears).toBe(4.25)
    expect(by('andromeda').lightYears).toBe(2.5e6)
    expect(by('langevin').lightYears).toBe(100)
    expect(by('proxima').label).toContain('4.25')
    expect(by('andromeda').label).toContain('2.5 million')
    expect(TWIN_TRIP_SPEEDS.map((s) => s.velocity)).toEqual([0.5, 0.8, 0.9, 0.99, 0.99995])
  })

  it('every place and speed names a source', () => {
    for (const row of [...TWIN_TRIPS, ...TWIN_TRIP_SPEEDS]) expect(row.source.length).toBeGreaterThan(5)
    expect(TWIN_TRIPS.map((p) => p.id)).toEqual(['proxima', 'andromeda', 'langevin'])
  })

  it('a year aboard the space station (340 days at 28,000 km/h) is about 0.0099 s slower by special relativity alone, and agrees with half t v squared', () => {
    expect(KELLY_DAYS_IN_SPACE).toBe(340)
    const gap = spaceStationYearGapSeconds()
    expect(gap).toBeCloseTo(0.009886, 5)
    const v = 28000 / 3.6 / 299792458
    expect(Math.abs(gap - einsteinSmallSpeedGap(340 * 86400, v)) / gap).toBeLessThan(1e-4)
  })
})
