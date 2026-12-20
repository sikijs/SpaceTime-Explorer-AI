import { describe, expect, it } from 'vitest'
import {
  CESIUM_HZ,
  CLOCK_TIMELINE,
  EPHEMERIS_YEAR_SECONDS,
  OPTICAL_CLOCK_FIGURES,
  QUARTZ_HZ,
  SECONDS_PER_DAY,
  SECOND_DEFINITIONS,
  SOURCE_DIFFERENCES,
  STEADINESS_TABLE,
  cesiumCyclesInOneDay,
  daysInEphemerisYear,
  guessPositionOnStrip,
  quartzDailyError,
  quartzFractionalError,
  runClockExperiment,
  secondsInOneEarthDay,
  stripScaleEnd,
  ticksFromVibrations,
  vibrationsCounted,
} from './clockExperiment'

describe('runClockExperiment', () => {
  it('produces zero elapsed clock time for a zero-duration experiment', () => {
    const result = runClockExperiment(0)
    expect(result.elapsedTime).toBe(0)
  })

  it('produces 5 seconds of elapsed clock time for a 5-second experiment', () => {
    const result = runClockExperiment(5)
    expect(result.elapsedTime).toBe(5)
  })

  it('produces 10 seconds of elapsed clock time for a 10-second experiment', () => {
    const result = runClockExperiment(10)
    expect(result.elapsedTime).toBe(10)
  })

  it('produces 30 seconds of elapsed clock time for a 30-second experiment', () => {
    const result = runClockExperiment(30)
    expect(result.elapsedTime).toBe(30)
  })

  it('starts every experiment with an initial clock reading of zero', () => {
    const result = runClockExperiment(10)
    expect(result.initialClockReading).toBe(0)
    expect(result.startEvent.clockReading).toBe(0)
  })

  it('sets the final clock reading to the initial reading plus elapsed time', () => {
    const result = runClockExperiment(20)
    expect(result.finalClockReading).toBe(result.initialClockReading + result.elapsedTime)
    expect(result.endEvent.clockReading).toBe(result.finalClockReading)
  })

  it('gives repeated experiments a fresh clock state, independent of prior runs', () => {
    const first = runClockExperiment(30)
    const second = runClockExperiment(5)

    expect(first.finalClockReading).toBe(30)
    expect(second.initialClockReading).toBe(0)
    expect(second.finalClockReading).toBe(5)
  })
})

describe('guessPositionOnStrip', () => {
  it('ends the strip scale at twice the duration', () => {
    expect(stripScaleEnd(5)).toBe(10)
    expect(stripScaleEnd(10)).toBe(20)
    expect(stripScaleEnd(30)).toBe(60)
    expect(guessPositionOnStrip(10, 0).scaleEnd).toBe(20)
  })

  it('places a guess equal to the duration halfway, 0 at the start and twice the duration at the end', () => {
    expect(guessPositionOnStrip(10, 10).fraction).toBe(0.5)
    expect(guessPositionOnStrip(10, 0).fraction).toBe(0)
    expect(guessPositionOnStrip(10, 20).fraction).toBe(1)
    expect(guessPositionOnStrip(10, 7).fraction).toBeCloseTo(0.35, 10)
    expect(guessPositionOnStrip(10, 10).offEdge).toBeNull()
  })

  it('clamps a guess beyond the scale and flags the edge it is off', () => {
    const high = guessPositionOnStrip(10, 500)
    expect(high.fraction).toBe(1)
    expect(high.offEdge).toBe('right')
    const low = guessPositionOnStrip(10, -4)
    expect(low.fraction).toBe(0)
    expect(low.offEdge).toBe('left')
  })

  it('gives the guess minus the real elapsed time', () => {
    expect(guessPositionOnStrip(10, 7).differenceFromReal).toBe(-3)
    expect(guessPositionOnStrip(10, 10).differenceFromReal).toBe(0)
    expect(guessPositionOnStrip(20, 25).differenceFromReal).toBe(5)
  })

  it('does not change the real result whatever the guess', () => {
    const before = runClockExperiment(10)
    guessPositionOnStrip(10, 7)
    guessPositionOnStrip(10, 500)
    expect(runClockExperiment(10)).toEqual(before)
  })

  it('refuses a guess that is not a finite number', () => {
    expect(() => guessPositionOnStrip(10, NaN)).toThrow()
    expect(() => guessPositionOnStrip(10, Infinity)).toThrow()
  })
})

describe('how real clocks count (added detail, 2026-12-06)', () => {
  it('uses the published frequencies', () => {
    expect(QUARTZ_HZ).toBe(32768)
    expect(QUARTZ_HZ).toBe(2 ** 15)
    expect(CESIUM_HZ).toBe(9192631770)
    expect(SECONDS_PER_DAY).toBe(86400)
  })

  it('counts frequency times time in vibrations', () => {
    expect(vibrationsCounted(QUARTZ_HZ, 1)).toBe(32768)
    expect(vibrationsCounted(QUARTZ_HZ, 10)).toBe(327680)
    expect(vibrationsCounted(CESIUM_HZ, 2)).toBe(18385263540)
    expect(vibrationsCounted(QUARTZ_HZ, 0)).toBe(0)
  })

  it('makes one tick from one second of either clock', () => {
    expect(ticksFromVibrations(vibrationsCounted(QUARTZ_HZ, 1), QUARTZ_HZ)).toBe(1)
    expect(ticksFromVibrations(vibrationsCounted(CESIUM_HZ, 1), CESIUM_HZ)).toBe(1)
    expect(ticksFromVibrations(vibrationsCounted(QUARTZ_HZ, 7), QUARTZ_HZ)).toBe(7)
  })

  it('gives half a tick for half the vibrations', () => {
    expect(ticksFromVibrations(16384, QUARTZ_HZ)).toBe(0.5)
  })

  it('gives about 0.26 seconds a day for a crystal 0.1 Hz off, as NIST states', () => {
    expect(quartzDailyError(0.1)).toBeCloseTo(0.2637, 3)
    expect(quartzDailyError(0.1)).toBeCloseTo(0.26, 1)
  })

  it('gives no error for a crystal exactly on 32,768 Hz and the same error for a crystal too slow as too fast', () => {
    expect(quartzDailyError(0)).toBe(0)
    expect(quartzDailyError(-0.1)).toBe(quartzDailyError(0.1))
  })

  it('doubles the error when the offset doubles', () => {
    expect(quartzDailyError(0.2)).toBeCloseTo(2 * quartzDailyError(0.1), 10)
  })

  it('refuses impossible inputs', () => {
    expect(() => vibrationsCounted(0, 1)).toThrow()
    expect(() => vibrationsCounted(QUARTZ_HZ, -1)).toThrow()
    expect(() => ticksFromVibrations(10, 0)).toThrow()
    expect(() => ticksFromVibrations(-1, 10)).toThrow()
    expect(() => quartzDailyError(Infinity)).toThrow()
  })

  it('holds the steadiness table as each page states it', () => {
    const years = Object.fromEntries(STEADINESS_TABLE.map((row) => [row.clock, row.yearsPerSecond]))
    expect(years['Cesium fountain NIST-F1 (since 1999)']).toBe(20e6)
    expect(years['Cesium fountain NIST-F2 (retired)']).toBe(300e6)
    expect(years['NASA Deep Space Atomic Clock']).toBe(10e6)
    expect(STEADINESS_TABLE.every((row) => row.source.length > 0)).toBe(true)
  })

  it('gives the fraction of error that the daily error is built from (0.1 Hz: about 3 parts in a million)', () => {
    expect(quartzFractionalError(0.1)).toBeCloseTo(0.0000030518, 9)
    expect(quartzFractionalError(0.1) * 86400).toBeCloseTo(quartzDailyError(0.1), 10)
    expect(quartzFractionalError(-0.1)).toBe(quartzFractionalError(0.1))
    expect(() => quartzFractionalError(NaN)).toThrow()
  })

  it('holds the optical-clock figures as NIST states them', () => {
    expect(OPTICAL_CLOCK_FIGURES.latticeYearsPerSecond).toBe(13.8e9)
    expect(OPTICAL_CLOCK_FIGURES.ionUncertainty).toBe(5.5e-19)
  })
})

describe('the three meanings of a second (Step 10 field guide)', () => {
  it('lists the three definitions in the order they were in force', () => {
    expect(SECOND_DEFINITIONS.map((d) => d.key)).toEqual(['earthDay', 'ephemeris', 'cesium'])
    expect(SECOND_DEFINITIONS[0].statement).toContain('1/86,400th')
    expect(SECOND_DEFINITIONS[1].statement).toContain('31,556,925.9747')
    expect(SECOND_DEFINITIONS[2].statement).toContain('9,192,631,770')
  })

  it('counts one Earth day as 86,400 seconds', () => {
    expect(secondsInOneEarthDay()).toBe(86400)
    expect(secondsInOneEarthDay()).toBe(24 * 60 * 60)
  })

  it('puts the 1900 tropical year at about 365.2422 days of 86,400 seconds', () => {
    expect(EPHEMERIS_YEAR_SECONDS).toBe(31556925.9747)
    expect(daysInEphemerisYear()).toBeCloseTo(365.2422, 4)
    expect(daysInEphemerisYear() * 86400).toBeCloseTo(EPHEMERIS_YEAR_SECONDS, 6)
  })

  it('counts about 7.94 x 10^14 cesium cycles in a day', () => {
    expect(cesiumCyclesInOneDay()).toBe(9192631770 * 86400)
    expect(cesiumCyclesInOneDay() / 1e14).toBeCloseTo(7.9424, 3)
    expect(cesiumCyclesInOneDay() / CESIUM_HZ).toBe(86400)
  })
})

describe('the clock timeline and the figures on which sources differ', () => {
  it('is in date order and gives a source for every row', () => {
    const years = CLOCK_TIMELINE.map((row) => row.year)
    expect([...years].sort((a, b) => a - b)).toEqual(years)
    expect(CLOCK_TIMELINE.every((row) => row.source.length > 0 && row.what.length > 0)).toBe(true)
  })

  it('puts the ammonia clock before the cesium clock, and the 1967 definition after the 1960 one', () => {
    const at = (when: string) => CLOCK_TIMELINE.findIndex((row) => row.when === when)
    expect(at('Aug 1948')).toBeLessThan(at('May 1955'))
    expect(at('1960')).toBeLessThan(at('1967'))
    expect(at('1967')).toBeLessThan(at('2030 (planned)'))
  })

  it('does not say the second has been redefined', () => {
    const oct = CLOCK_TIMELINE.find((row) => row.when === 'October 2026')
    expect(oct?.what).toContain('Nothing is redefined')
  })

  it('holds each differing figure as its own page states it', () => {
    expect(SOURCE_DIFFERENCES.utcContributors).toEqual({ bipmLabs: 80, bipmClocks: 450, nistOtherLabs: 90, nistClocks: 450 })
    expect(SOURCE_DIFFERENCES.cesium1958ErrorPartsPerBillion.nistBriefHistory).toBe(20)
    expect(SOURCE_DIFFERENCES.essenClockYearsPerSecondScienceMuseum).toBe(300)
  })
})
