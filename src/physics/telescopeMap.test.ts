import { describe, expect, it } from 'vitest'
import {
  acrossNumbers,
  modelDistanceCm,
  modelEarth,
  MODEL_BALL_CM,
  GAIA_DR3_SOURCES,
  WEBB_FARTHEST,
  atL2,
  DISTANCE_AXIS_KM,
  EARTH_RADIUS_KM,
  ESA_L2_OVER_MOON,
  bandStrip,
  finished,
  barSegments,
  shareThroughGround,
  groundOpacityMiddleOf,
  L2_DISTANCE_KM,
  logPosition,
  MAP_ROWS,
  MOON_DISTANCE_KM,
  ORBIT_DISTANCES,
  orbitOf,
  rangeBars,
  rowOf,
  stillWorking,
  TELESCOPE_IDS,
  timesEarthWidth,
  timesMoonDistance,
  WAVELENGTH_AXIS_M,
} from './telescopeMap'
import { energyToWavelengthM, frequencyToWavelengthM } from './whyGoToSpace'

describe('the telescope map: the eight telescopes', () => {
  it('has all eight, once each, in launch order, in every list', () => {
    expect(TELESCOPE_IDS).toEqual(['hubble', 'chandra', 'planck', 'gaia', 'tess', 'webb', 'euclid', 'roman'])
    for (const list of [rangeBars().map((r) => r.id), ORBIT_DISTANCES.map((o) => o.id), MAP_ROWS.map((r) => r.id)]) expect(list).toEqual([...TELESCOPE_IDS])
    expect(MAP_ROWS.map((r) => r.chapter)).toEqual([1, 2, 3, 4, 5, 6, 7, 8])
  })

  it('shows Planck and Gaia as finished and the other six as working, as the status check of 2026-12-23 found', () => {
    expect(finished()).toEqual(['planck', 'gaia'])
    expect(stillWorking()).toEqual(['hubble', 'chandra', 'tess', 'webb', 'euclid', 'roman'])
    expect(rowOf('gaia').status).toContain('2 December 2026')
    expect(rowOf('gaia').status).toContain('pending one final update')
    expect(rowOf('planck').status).toContain('23 October 2013')
  })

  it('gives every telescope one headline, with its page, and marks Hubble’s as a draft choice for the owner', () => {
    expect(rowOf('hubble').headlineSource).toContain('for the owner to confirm')
    for (const r of MAP_ROWS) {
      expect(r.headline).toBeTruthy()
      expect(r.headlineSource).toBeTruthy()
    }
  })

  it('says nothing the source check marks as a gap or a superlative', () => {
    const all = JSON.stringify([MAP_ROWS, ORBIT_DISTANCES, rangeBars()]).toLowerCase()
    for (const banned of ['most capable', 'the best', 'wide and deep', 'next great observatory', 'gyroscope status is', 'budget', 'funding']) expect(all).not.toContain(banned)
  })
})

describe('the telescope map: which light each sees', () => {
  it('has ordered ranges that lie inside Chapter 0’s chart', () => {
    for (const b of rangeBars()) {
      expect(b.minM).toBeLessThan(b.maxM)
      expect(b.minM).toBeGreaterThanOrEqual(WAVELENGTH_AXIS_M.min)
      expect(b.maxM).toBeLessThanOrEqual(WAVELENGTH_AXIS_M.max)
    }
  })

  it('converts Chandra’s 0.2 to 10 keV and Planck’s 27 GHz to 1 THz to wavelengths (E = hc / lambda; lambda = c / f)', () => {
    const chandra = rangeBars().find((b) => b.id === 'chandra')!
    expect(chandra.maxM * 1e9).toBeCloseTo(6.199, 2) // 0.2 keV
    expect(chandra.minM * 1e9).toBeCloseTo(0.124, 3) // 10 keV
    expect(chandra.maxM).toBeCloseTo(energyToWavelengthM(0.2), 15)
    const planck = rangeBars().find((b) => b.id === 'planck')!
    expect(planck.maxM * 1000).toBeCloseTo(11.1, 1) // 27 GHz in mm
    expect(planck.minM * 1000).toBeCloseTo(0.2998, 3) // 1 THz in mm
    expect(planck.minM).toBeCloseTo(frequencyToWavelengthM(1e12), 15)
  })

  it('tells instrument ranges, combined ranges and bands apart', () => {
    const kinds = Object.fromEntries(rangeBars().map((b) => [b.id, b.kind]))
    expect(kinds).toEqual({ hubble: 'band', chandra: 'instrument', planck: 'instrument', gaia: 'combined', tess: 'band', webb: 'band', euclid: 'combined', roman: 'band' })
  })

  it('reads the air’s blocking from Chapter 0’s curve: Chandra’s X-rays are blocked, the near-infrared of Roman mostly gets through', () => {
    expect(groundOpacityMiddleOf('chandra')).toBeGreaterThan(0.9)
    expect(groundOpacityMiddleOf('tess')).toBeLessThan(0.5)
    for (const id of TELESCOPE_IDS) {
      const o = groundOpacityMiddleOf(id)
      expect(o).toBeGreaterThanOrEqual(0)
      expect(o).toBeLessThanOrEqual(1)
    }
  })
})

describe('the telescope map: where each flies', () => {
  it('uses NASA’s Moon (385,000 km) and L2 at 1.5 million km, which is about four Moon distances, as ESA says', () => {
    expect(MOON_DISTANCE_KM).toBe(385_000)
    expect(timesMoonDistance(L2_DISTANCE_KM)).toBeCloseTo(3.896, 3)
    expect(Math.round(timesMoonDistance(L2_DISTANCE_KM))).toBe(ESA_L2_OVER_MOON)
  })

  it('halves NASA’s 12,756 km equatorial diameter to get the radius, and converts TESS’s 17 and 59 Earth radii', () => {
    expect(EARTH_RADIUS_KM).toBe(6378)
    expect(orbitOf('tess').nearKm).toBe(108_426)
    expect(orbitOf('tess').farKm).toBe(376_302)
    // the far end is a little inside the Moon's distance
    expect(orbitOf('tess').farKm).toBeLessThan(MOON_DISTANCE_KM)
    expect(timesMoonDistance(orbitOf('tess').farKm)).toBeCloseTo(0.977, 3)
  })

  it('puts the telescopes in the right order from the Earth: Hubble, Chandra’s near and far points, TESS, the Moon, then L2', () => {
    expect(orbitOf('hubble').farKm).toBeLessThan(orbitOf('chandra').nearKm)
    expect(orbitOf('chandra').nearKm).toBeLessThan(orbitOf('chandra').farKm)
    expect(orbitOf('chandra').farKm).toBeLessThan(orbitOf('tess').farKm)
    expect(orbitOf('tess').farKm).toBeLessThan(MOON_DISTANCE_KM)
    expect(MOON_DISTANCE_KM).toBeLessThan(L2_DISTANCE_KM)
  })

  it('has Planck, Gaia, Webb, Euclid and Roman at L2 and nobody else', () => {
    expect(atL2()).toEqual(['planck', 'gaia', 'webb', 'euclid', 'roman'])
  })

  it('keeps every distance on the axis and puts the lowest, Hubble, near the bottom of it', () => {
    for (const o of ORBIT_DISTANCES) {
      for (const km of [o.nearKm, o.farKm]) {
        const p = logPosition(km, DISTANCE_AXIS_KM.min, DISTANCE_AXIS_KM.max)
        expect(p).toBeGreaterThan(0)
        expect(p).toBeLessThan(1)
      }
    }
    expect(logPosition(100, 100, 2_000_000)).toBeCloseTo(0, 12)
    expect(logPosition(2_000_000, 100, 2_000_000)).toBeCloseTo(1, 12)
    expect(logPosition(L2_DISTANCE_KM, 100, 2_000_000)).toBeGreaterThan(logPosition(MOON_DISTANCE_KM, 100, 2_000_000))
  })

  it('says what each distance is measured from, and that several pages do not say', () => {
    expect(orbitOf('hubble').basis).toBe('altitude')
    expect(orbitOf('tess').basis).toContain('converted here')
    expect(orbitOf('chandra').basis).toBe('not stated')
    expect(orbitOf('webb').basis).toBe('from Earth')
  })
})

describe('the telescope map: the air and each telescope’s range (Drawing 1)', () => {
  it('gives the share of each range that gets through to the ground, from Chapter 0’s curve', () => {
    const share = Object.fromEntries(TELESCOPE_IDS.map((id) => [id, shareThroughGround(id)]))
    expect(share.chandra).toBe(0)
    expect(share.planck).toBeLessThan(0.1)
    expect(share.hubble).toBeGreaterThan(0.4)
    expect(share.hubble).toBeLessThan(0.6)
    expect(share.webb).toBeGreaterThan(0.4)
    expect(share.webb).toBeLessThan(0.6)
    for (const id of ['gaia', 'tess', 'euclid', 'roman'] as const) expect(share[id]).toBeGreaterThanOrEqual(0.8)
    expect(share.tess).toBe(1)
  })

  it('cuts each bar at the edges of Chapter 0’s bands, so that a bar crossing from visible light into infrared shows both', () => {
    const kinds = (id: Parameters<typeof barSegments>[0]) => barSegments(id).map((x) => x.kind)
    expect(kinds('chandra')).toEqual(['xray'])
    expect(kinds('hubble')).toEqual(['ultraviolet', 'visible', 'infrared'])
    expect(kinds('gaia')).toEqual(['ultraviolet', 'visible', 'infrared'])
    expect(kinds('tess')).toEqual(['visible', 'infrared'])
    expect(kinds('euclid')).toEqual(['visible', 'infrared'])
    expect(kinds('webb')).toEqual(['visible', 'infrared'])
    expect(kinds('roman')).toEqual(['visible', 'infrared'])
    expect(kinds('planck')).toEqual(['microwave'])
    for (const id of TELESCOPE_IDS) {
      const segs = barSegments(id)
      const bar = rangeBars().find((r) => r.id === id)!
      expect(segs[0].fromM).toBe(bar.minM)
      expect(segs[segs.length - 1].toM).toBe(bar.maxM)
      for (let i = 1; i < segs.length; i++) expect(segs[i].fromM).toBe(segs[i - 1].toM)
    }
  })

  it('has Chapter 0’s bands that lie inside the chart (not gamma rays, which are shorter) in order along the axis, each inside the chart', () => {
    const strip = bandStrip()
    expect(strip.map((b) => b.id)).toEqual(['xray', 'ultraviolet', 'visible', 'infrared', 'microwave', 'radio'])
    for (const b of strip) {
      expect(b.minM).toBeLessThan(b.maxM)
      expect(b.minM).toBeGreaterThanOrEqual(WAVELENGTH_AXIS_M.min)
      expect(b.maxM).toBeLessThanOrEqual(WAVELENGTH_AXIS_M.max)
    }
  })
})

describe('the telescope map: distances for Drawing 2', () => {
  it('has a short label for each, with TESS’s converted numbers in it', () => {
    for (const o of ORBIT_DISTANCES) expect(o.short.length).toBeGreaterThan(5)
    expect(orbitOf('tess').short).toContain('108,426 to 376,302 km')
    expect(orbitOf('hubble').short).toContain('483 km')
    expect(orbitOf('planck').short).toContain('finished in 2013')
  })

  it('works the yardstick fractions: Hubble is 0.038 of Earth’s width up, Chandra’s far point is 0.364 of the Moon’s distance', () => {
    expect(timesEarthWidth(483)).toBeCloseTo(0.03787, 4)
    expect(timesEarthWidth(MOON_DISTANCE_KM)).toBeCloseTo(30.18, 2)
    expect(timesMoonDistance(orbitOf('chandra').farKm)).toBeCloseTo(0.364, 3)
    expect(timesMoonDistance(orbitOf('tess').nearKm)).toBeCloseTo(0.2816, 4)
  })
})

describe('the telescope map: "Looking across them"', () => {
  it('takes its numbers from the earlier chapters and from Drawing 1', () => {
    const n = acrossNumbers()
    expect(n.romanOverHubbleField).toBeCloseTo(217.7, 1)
    expect(n.romanFieldDeg2).toBeCloseTo(0.28195, 4)
    expect(n.euclidFieldDeg2).toBe(0.5)
    expect(n.nircamModuleDeg2).toBeCloseTo(0.0013444, 6)
    expect(n.shareChandra).toBe(0)
    expect(n.sharePlanck).toBeLessThan(0.1)
    expect(n.shareHubble).toBeCloseTo(0.49, 1)
    expect(n.shareWebb).toBeCloseTo(0.49, 1)
    expect(n.finished).toEqual(['planck', 'gaia'])
    expect(n.working).toHaveLength(6)
    expect(GAIA_DR3_SOURCES).toBe(1_811_709_771)
    expect(WEBB_FARTHEST).toEqual({ redshift: 14.44, millionYearsAfterBigBang: 280 })
  })
})

describe('the telescope map: the model Earth (a daily-life comparison)', () => {
  it('shrinks Earth to a 25 cm ball: Hubble about 1 cm above it, the Moon 7.5 m away and L2 about 29 m away', () => {
    expect(MODEL_BALL_CM).toBe(25)
    const m = modelEarth()
    expect(m.hubbleCm).toBeCloseTo(0.9466, 3)
    expect(m.moonM).toBeCloseTo(7.545, 2)
    expect(m.l2M).toBeCloseTo(29.397, 2)
    expect(modelDistanceCm(12_756, 25)).toBeCloseTo(25, 12)
    // L2 is about four Moon distances on the model too
    expect(m.l2M / m.moonM).toBeCloseTo(3.896, 3)
  })
})
