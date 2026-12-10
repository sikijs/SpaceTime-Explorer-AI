import { describe, expect, it } from 'vitest'
import { closestApproachTerms, earthTerms, lagMillisecondsPerDay, earthMatchDistance, ASTRONOMICAL_UNIT } from './fastestSpacecraft'
import { FASTEST_TIMELINE, fastestLadder, timesTheMoon } from './fastestGuide'
import { lunarGuidePlaces } from './lunarClocks'

describe('the fastest-spacecraft field guide: the ladder of clocks', () => {
  const ladder = fastestLadder()
  const place = (id: string) => ladder.find((p) => p.id === id)!

  it('has seven places and the Earth\'s equator is the reference (zero)', () => {
    expect(ladder).toHaveLength(7)
    expect(place('earthEquator').gainMicrosecondsPerDay).toBeCloseTo(0, 9)
  })

  it('takes the Moon, GPS and geostationary gains from Experiment 10 unchanged', () => {
    const lunar = lunarGuidePlaces()
    for (const id of ['moonSurface', 'gps', 'geostationary']) {
      expect(place(id).gainMicrosecondsPerDay).toBeCloseTo(lunar.find((p) => p.id === id)!.gainMicrosecondsPerDay, 9)
    }
    expect(place('moonSurface').gainMicrosecondsPerDay).toBeCloseTo(55.97, 1)
  })

  it('puts the probe at its closest point at minus the page\'s 35.01 ms a day, in microseconds', () => {
    const lag = lagMillisecondsPerDay(earthTerms(), closestApproachTerms())
    expect(place('probeClosest').gainMicrosecondsPerDay).toBeCloseTo(-lag * 1000, 6)
    expect(place('probeClosest').gainMicrosecondsPerDay).toBeCloseTo(-35_010, -1)
  })

  it('has the probe ahead of the Earth\'s clock at the far end and behind it nearer the Sun, as in Table 2', () => {
    expect(place('probeFar').gainMicrosecondsPerDay).toBeCloseTo(100, -1) // +0.10 ms a day
    expect(place('probeMid').gainMicrosecondsPerDay).toBeLessThan(0)
    expect(place('probeMid').gainMicrosecondsPerDay).toBeCloseTo(-6090, -2)
    expect(earthMatchDistance() / ASTRONOMICAL_UNIT).toBeCloseTo(0.7, 1)
  })

  it('makes the probe\'s closest-point lag about six hundred times the Moon\'s gain, and in the other direction', () => {
    expect(timesTheMoon(place('probeClosest'))).toBeGreaterThan(600)
    expect(timesTheMoon(place('probeClosest'))).toBeLessThan(650)
    expect(Math.sign(place('probeClosest').gainMicrosecondsPerDay)).toBe(-Math.sign(place('moonSurface').gainMicrosecondsPerDay))
  })

  it('has a gap after a year equal to the rate times 365.25 days', () => {
    for (const p of ladder) expect(p.gapAfterOneYearSeconds).toBeCloseTo(p.gainMicrosecondsPerDay * 1e-6 * 365.25, 12)
  })
})

describe('the fastest-spacecraft field guide: the timeline', () => {
  it('has eight rows, each naming a source, the last two not yet', () => {
    expect(FASTEST_TIMELINE).toHaveLength(8)
    for (const e of FASTEST_TIMELINE) expect(e.source.length).toBeGreaterThan(3)
    expect(FASTEST_TIMELINE.slice(-2).every((e) => e.status === 'not yet')).toBe(true)
    expect(FASTEST_TIMELINE.slice(0, 6).every((e) => e.status === 'happened')).toBe(true)
  })
  it('never says the probe\'s clock has been measured', () => {
    const text = FASTEST_TIMELINE.map((e) => e.what).join(' ')
    expect(text).not.toMatch(/has been measured|was measured/i)
  })
})
