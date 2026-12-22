import { describe, it, expect } from 'vitest'
import {
  COUNTS,
  DEPTH_CHOICES,
  depthGuessPercent,
  depthPercent,
  depthPpm,
  dipKm,
  dipRange,
  dipsInSector,
  discArea,
  EARTH_RADIUS_KM,
  EARTH_VOLUMETRIC_RADIUS_KM,
  earthRadiiToKm,
  JUPITER_RADIUS_KM,
  JUPITER_VOLUMETRIC_RADIUS_KM,
  jupiterOverEarthRadius,
  markGuesses,
  NASA_JUPITER_OVER_EARTH_DIAMETER,
  NASA_SECTOR_AT_LEAST_DAYS,
  nearestChoiceId,
  radiusFromDepth,
  SECTOR_DAYS,
  SUN_RADIUS_KM,
  tessNumbers,
  TESS_ORBIT_DAYS,
  TOI700_PLANETS,
  transitDepth,
  transitDepthFromAreas,
  trialDepth,
} from './tessChapter'

describe('the dip of a transit (the ratio of the two areas, the radii squared)', () => {
  it('gives 1.056 percent for Jupiter in front of the Sun and 0.0084 percent (84 ppm) for Earth', () => {
    const n = tessNumbers()
    expect(n.jupiterDepth).toBeCloseTo(0.01056, 5)
    expect(n.jupiterPercent).toBeCloseTo(1.056, 3)
    expect(n.earthDepth).toBeCloseTo(8.405e-5, 8)
    expect(n.earthPercent).toBeCloseTo(0.0084, 4)
    expect(n.earthPpm).toBeCloseTo(84.05, 1)
    expect(n.jupiterPpm).toBeCloseTo(10_560, -1)
  })
  it('gives the same depth from the radii squared and from the areas of the two discs', () => {
    for (const [rp, rs] of [[JUPITER_RADIUS_KM, SUN_RADIUS_KM], [EARTH_RADIUS_KM, SUN_RADIUS_KM], [1, 2], [3, 3.5]]) {
      expect(transitDepthFromAreas(rp, rs)).toBeCloseTo(transitDepth(rp, rs), 12)
    }
    expect(discArea(2) / discArea(1)).toBeCloseTo(4, 12)
  })
  it('is one when the planet is as big as the star, and zero for no planet', () => {
    expect(transitDepth(5, 5)).toBe(1)
    expect(transitDepth(0, 5)).toBe(0)
  })
  it('round-trips between a depth and a radius', () => {
    for (const rp of [1, 63, 6378.137, 71_492]) {
      expect(radiusFromDepth(transitDepth(rp, SUN_RADIUS_KM), SUN_RADIUS_KM)).toBeCloseTo(rp, 6)
    }
  })
  it('gives a dip for Jupiter 125.7 times Earth’s, the square of the ratio of the radii (11.21 squared)', () => {
    const n = tessNumbers()
    expect(n.jupiterOverEarth).toBeCloseTo(125.65, 1)
    expect(n.jupiterOverEarth).toBeCloseTo(jupiterOverEarthRadius() ** 2, 9)
    expect(jupiterOverEarthRadius()).toBeCloseTo(11.209, 3)
    expect(jupiterOverEarthRadius()).toBeCloseTo(NASA_JUPITER_OVER_EARTH_DIAMETER, 2)
  })
  it('gives a deeper dip for a smaller star in the inverse square: half the radius, four times the depth', () => {
    expect(transitDepth(1, 1) / transitDepth(1, 2)).toBeCloseTo(4, 12)
    expect(trialDepth(1, 0.5) / trialDepth(1, 1)).toBeCloseTo(4, 12)
    expect(trialDepth(1, 2) / trialDepth(1, 1)).toBeCloseTo(0.25, 12)
  })
  it('gives a bigger dip for a bigger planet and a smaller one for a bigger star', () => {
    let last = 0
    for (const r of [0.5, 1, 2.6, 11.2, 20]) {
      const d = trialDepth(r, 1)
      expect(d).toBeGreaterThan(last)
      last = d
    }
    expect(trialDepth(11.2, 1)).toBeGreaterThan(trialDepth(11.2, 3))
  })
  it('works in percent and parts per million', () => {
    expect(depthPercent(0.0084)).toBeCloseTo(0.84, 9)
    expect(depthPpm(0.000084)).toBeCloseTo(84, 9)
    expect(depthPpm(0.01)).toBeCloseTo(10_000, 6)
  })
  it('uses the equatorial radii, and the volumetric means give a Jupiter dip of 1.010 percent and the same Earth dip to 4 places', () => {
    expect(depthPercent(transitDepth(JUPITER_VOLUMETRIC_RADIUS_KM, SUN_RADIUS_KM))).toBeCloseTo(1.01, 2)
    expect(depthPercent(transitDepth(EARTH_VOLUMETRIC_RADIUS_KM, SUN_RADIUS_KM))).toBeCloseTo(0.0084, 4)
    expect(dipKm(JUPITER_RADIUS_KM, SUN_RADIUS_KM)).toBeCloseTo(0.01056, 5)
  })
  it('turns a size in Earth radii into kilometres and a trial depth', () => {
    expect(earthRadiiToKm(1)).toBe(EARTH_RADIUS_KM)
    expect(trialDepth(1, 1)).toBeCloseTo(tessNumbers().earthDepth, 12)
    expect(trialDepth(jupiterOverEarthRadius(), 1)).toBeCloseTo(tessNumbers().jupiterDepth, 12)
  })
  it('gives TOI-700’s three planets a dip beside a Sun-size star (the real star is smaller, so the real dips are deeper)', () => {
    const [b, c, d] = TOI700_PLANETS.map((p) => trialDepth(p.earthRadii, 1))
    expect(b).toBeCloseTo(tessNumbers().earthDepth, 12)
    expect(d / b).toBeCloseTo(1.44, 9)
    expect(c / b).toBeCloseTo(6.76, 9)
  })
})

describe('the sector and the dips in it', () => {
  it('is two orbits of 13.7 days, 27.4 days, a little more than NASA’s "at least 27 days"', () => {
    expect(TESS_ORBIT_DAYS).toBe(13.7)
    expect(SECTOR_DAYS).toBeCloseTo(27.4, 12)
    expect(SECTOR_DAYS).toBeGreaterThan(NASA_SECTOR_AT_LEAST_DAYS)
  })
  it('counts the dips that fall in a sector for a chosen period and phase', () => {
    expect(dipsInSector(10, 0)).toBe(3)
    expect(dipsInSector(10, 5)).toBe(3)
    expect(dipsInSector(10, 9.99)).toBe(2)
    expect(dipsInSector(16, 0)).toBe(2)
    expect(dipsInSector(16, 12)).toBe(1)
    expect(dipsInSector(37, 20)).toBe(1)
    expect(dipsInSector(37, 30)).toBe(0)
  })
  it('gives the fewest and the most dips for TOI-700’s three periods', () => {
    expect(dipRange(10)).toEqual({ fewest: 2, most: 3 })
    expect(dipRange(16)).toEqual({ fewest: 1, most: 2 })
    expect(dipRange(37)).toEqual({ fewest: 0, most: 1 })
  })
  it('gives the same number whatever the phase for a period that divides the sector exactly', () => {
    expect(dipRange(SECTOR_DAYS / 2)).toEqual({ fewest: 2, most: 2 })
    for (const t of [0, 3, 13.69]) expect(dipsInSector(SECTOR_DAYS / 2, t)).toBe(2)
  })
  it('finds every count of dips between the fewest and the most, over all phases, and none outside', () => {
    for (const period of [1.5, 5, 10, 16, 20, 27.4, 37, 100, 365]) {
      const { fewest, most } = dipRange(period)
      const seen = new Set<number>()
      for (let k = 0; k < 400; k++) seen.add(dipsInSector(period, (k / 400) * period))
      for (const c of seen) {
        expect(c).toBeGreaterThanOrEqual(fewest)
        expect(c).toBeLessThanOrEqual(most)
      }
      expect(Math.max(...seen)).toBe(most)
    }
  })
  it('has TOI-700’s planets as NASA gives them', () => {
    expect(TOI700_PLANETS.map((p) => p.periodDays)).toEqual([10, 16, 37])
    expect(TOI700_PLANETS.map((p) => p.earthRadii)).toEqual([1.0, 2.6, 1.2])
    expect(TOI700_PLANETS[2].periodDays).toBeGreaterThan(SECTOR_DAYS)
  })
})

describe('the two guesses', () => {
  it('has six choices a decade apart, the same for both predictions', () => {
    expect(DEPTH_CHOICES).toHaveLength(6)
    for (let i = 1; i < 6; i++) expect(DEPTH_CHOICES[i].factor / DEPTH_CHOICES[i - 1].factor).toBeCloseTo(10, 9)
  })
  it('puts the nearest choice for Jupiter’s dip on 1 percent and for Earth’s on 0.01 percent', () => {
    expect(nearestChoiceId(DEPTH_CHOICES, tessNumbers().jupiterPercent)).toBe('d1')
    expect(nearestChoiceId(DEPTH_CHOICES, tessNumbers().earthPercent)).toBe('d0_01')
    expect(tessNumbers().jupiterChoice).toBe('d1')
    expect(tessNumbers().earthChoice).toBe('d0_01')
  })
  it('draws each guess at the value it names, only as a marker', () => {
    expect(depthGuessPercent('d0_001')).toBe(0.001)
    expect(depthGuessPercent('d10')).toBe(10)
  })
  it('marks a guess as matched only when it is the nearest choice, and handles no guess', () => {
    const right = markGuesses('d1', 'd0_01')
    expect(right.jupiter.matched).toBe(true)
    expect(right.earth.matched).toBe(true)
    const wrong = markGuesses('d10', 'd0_1')
    expect(wrong.jupiter.matched).toBe(false)
    expect(wrong.earth.matched).toBe(false)
    const none = markGuesses(null, null)
    expect(none.jupiter.guess).toBeNull()
    expect(none.jupiter.matched).toBe(false)
  })
  it('has exactly one nearest choice for each prediction', () => {
    expect(DEPTH_CHOICES.filter((c) => markGuesses(c.id, null).jupiter.matched)).toHaveLength(1)
    expect(DEPTH_CHOICES.filter((c) => markGuesses(null, c.id).earth.matched)).toHaveLength(1)
  })
})

describe('the counts, each with its date', () => {
  it('has the two dated counts and keeps them apart: more confirmed, fewer candidates, thirteen months later', () => {
    expect(COUNTS.nasa2025).toEqual({ date: '9 September 2025', confirmed: 679, candidates: 5165 })
    expect(COUNTS.archive2026).toEqual({ date: '8 October 2026', confirmed: 1000, candidates: 4823 })
    expect(COUNTS.archive2026.confirmed).toBeGreaterThan(COUNTS.nasa2025.confirmed)
    expect(COUNTS.archive2026.candidates).toBeLessThan(COUNTS.nasa2025.candidates)
  })
})

describe('the introduction’s technical facts', () => {
  it('has four cameras of 24 degrees making the 96-degree strip (MIT’s 90 is its own rounding), and 16 CCDs in all by arithmetic', async () => {
    const { TESS_TECH, totalFieldLongDegrees, totalCcds } = await import('./tessChapter')
    expect(totalFieldLongDegrees()).toBe(TESS_TECH.fieldTotalDegrees.long)
    expect(TESS_TECH.fieldTotalMitDegrees.long).toBeLessThan(TESS_TECH.fieldTotalDegrees.long)
    expect(totalCcds()).toBe(16)
    expect(TESS_TECH.sectorsPerHemisphere * 2).toBe(TESS_TECH.sectors)
    expect(TESS_TECH.perigeeEarthRadii).toBeLessThan(TESS_TECH.apogeeEarthRadii)
    expect(TESS_TECH.bandNm.from).toBeLessThan(TESS_TECH.bandNm.to)
  })
})

describe('Picture 2’s light curves (one vertical scale for both planets)', () => {
  it('fills 81 percent of a 1.3-percent scale with Jupiter’s dip and about 0.6 percent of it with Earth’s', async () => {
    const { dipFractionOfScale, dipExceedsScale } = await import('./tessChapter')
    const n = tessNumbers()
    expect(dipFractionOfScale(n.jupiterPercent, 1.3)).toBeCloseTo(0.8123, 3)
    expect(dipFractionOfScale(n.earthPercent, 1.3)).toBeCloseTo(0.00646, 4)
    expect(dipFractionOfScale(n.jupiterPercent, 1.3) / dipFractionOfScale(n.earthPercent, 1.3)).toBeCloseTo(n.jupiterOverEarth, 6)
    expect(dipExceedsScale(n.jupiterPercent, 1.3)).toBe(false)
  })
  it('fills the whole scale, and says so, for a guess taller than the scale', async () => {
    const { dipFractionOfScale, dipExceedsScale } = await import('./tessChapter')
    expect(dipFractionOfScale(10, 1.3)).toBe(1)
    expect(dipExceedsScale(10, 1.3)).toBe(true)
    expect(dipExceedsScale(1, 1.3)).toBe(false)
    expect(dipFractionOfScale(0, 1.3)).toBe(0)
  })
  it('gives a bigger fraction of the scale for each larger choice, up to the top', async () => {
    const { dipFractionOfScale } = await import('./tessChapter')
    let last = -1
    for (const c of DEPTH_CHOICES) {
      const f = dipFractionOfScale(c.factor, 1.3)
      expect(f).toBeGreaterThan(last)
      last = f
    }
  })
})
