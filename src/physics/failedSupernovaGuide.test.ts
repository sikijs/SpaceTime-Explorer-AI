import { describe, expect, it } from 'vitest'
import { FAILED_SUPERNOVA_DATA, failedRange } from './failedSupernova'
import { candidateRows, FAILED_SUPERNOVA_TIMELINE, lightTravelMillionYears, NGC6946_DISTANCE_MILLION_LIGHT_YEARS, surveyCountOutOf100 } from './failedSupernovaGuide'

describe('Cosmic Horizons 16 (specification 17) field guide: the candidates', () => {
  const rows = candidateRows()
  const byId = (id: string) => rows.find((r) => r.id === id)!

  it('has the four candidates in the drafted order', () => {
    expect(rows.map((r) => r.id)).toEqual(['n6946-bh1', 'm31-2014-ds1', 'm101-oc1', 'n4736-oc1'])
  })
  it('takes the N6946-BH1 mass and years and the Andromeda distance from the page\'s own data, not retyped', () => {
    const d = FAILED_SUPERNOVA_DATA
    expect(byId('n6946-bh1').what).toContain(`${d.ngc6946.massSolar} Suns`)
    expect(byId('n6946-bh1').what).toContain(String(d.ngc6946.brightenedYear))
    expect(byId('n6946-bh1').what).toContain(String(d.ngc6946.goneYear))
    expect(byId('m31-2014-ds1').distanceMillionLightYears).toBe(d.m31DistanceMillionLightYears)
    expect(byId('n6946-bh1').distanceMillionLightYears).toBe(NGC6946_DISTANCE_MILLION_LIGHT_YEARS)
  })
  it('calls every row a candidate: none says "confirmed", and the two unread candidates are flagged', () => {
    for (const r of rows) expect(JSON.stringify(r)).not.toMatch(/confirmed|proved/i)
    expect(rows.filter((r) => !r.detailsRead).map((r) => r.id)).toEqual(['m101-oc1', 'n4736-oc1'])
    expect(byId('n4736-oc1').readHow).toContain('details not read')
  })
  it('marks no row as the answer or the learner\'s guess', () => {
    for (const r of rows) {
      expect(Object.keys(r)).not.toContain('answer')
      expect(Object.keys(r)).not.toContain('guess')
    }
  })
})

describe('Cosmic Horizons 16 (specification 17) field guide: numbers and the timeline', () => {
  it('says we see NGC 6946 as it was 22 million years ago and Andromeda 2.5 million, and rejects a non-positive distance', () => {
    expect(lightTravelMillionYears(NGC6946_DISTANCE_MILLION_LIGHT_YEARS)).toBe(22)
    expect(lightTravelMillionYears(FAILED_SUPERNOVA_DATA.m31DistanceMillionLightYears)).toBe(2.5)
    expect(() => lightTravelMillionYears(0)).toThrow(RangeError)
    expect(() => lightTravelMillionYears(-1)).toThrow(RangeError)
  })
  it('gives the survey count as 16 in 100 with a 4 to 39 band, equal to failedRange()', () => {
    const c = surveyCountOutOf100()
    expect(c).toEqual(failedRange())
    expect(c.central).toBeCloseTo(16, 6)
    expect(c.low).toBeCloseTo(4, 6)
    expect(c.high).toBeCloseTo(39, 6)
  })
  it('has a timeline in date order with nine rows, each with a source and how it was read', () => {
    const keys = FAILED_SUPERNOVA_TIMELINE.map((e) => e.sortKey)
    expect([...keys].sort()).toEqual(keys)
    expect(FAILED_SUPERNOVA_TIMELINE).toHaveLength(9)
    for (const e of FAILED_SUPERNOVA_TIMELINE) {
      expect(e.source.length).toBeGreaterThan(2)
      expect(e.readHow.length).toBeGreaterThan(2)
    }
  })
  it('says the N6946-BH1 years in the first timeline row equal the module\'s years', () => {
    const d = FAILED_SUPERNOVA_DATA
    expect(FAILED_SUPERNOVA_TIMELINE[0].when).toBe(`${d.ngc6946.brightenedYear} to ${d.ngc6946.goneYear}`)
  })
})
