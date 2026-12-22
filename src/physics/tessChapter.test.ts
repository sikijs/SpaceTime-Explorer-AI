import { describe, it, expect } from 'vitest'
import {
  COUNTS,
  DEPTH_CHOICES,
  candidatesPerConfirmed,
  checkUp,
  TESS_RESULTS,
  toi700dEnergyFraction,
  depthGuessPercent,
  planetRows,
  trialComparison,
  dipDays,
  dipReadout,
  extremePhases,
  niceScalePercent,
  PART_TWO_DEFAULTS,
  PERIOD_JUMPS,
  PERIOD_SLIDER_DAYS,
  periodReadout,
  PLANET_JUMPS,
  PLANET_SLIDER_EARTH_RADII,
  STAR_JUMPS,
  STAR_SLIDER_SUN_RADII,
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

describe('Part 2: the learner’s trial values', () => {
  it('starts on the Jupiter-size planet of Picture 1 in front of a Sun-size star, with an orbit time of 10 days', () => {
    expect(PART_TWO_DEFAULTS.planetEarthRadii).toBeCloseTo(11.209, 3)
    expect(PART_TWO_DEFAULTS.starSunRadii).toBe(1)
    expect(PART_TWO_DEFAULTS.periodDays).toBe(10)
    const r = dipReadout(PART_TWO_DEFAULTS.planetEarthRadii, PART_TWO_DEFAULTS.starSunRadii)
    expect(r.percent).toBeCloseTo(tessNumbers().jupiterPercent, 9)
    expect(r.ppm).toBeCloseTo(tessNumbers().jupiterPpm, 4)
  })
  it('keeps every jump button inside its slider and gives TOI-700’s sizes and periods as NASA does', () => {
    for (const j of PLANET_JUMPS) {
      expect(j.earthRadii).toBeGreaterThanOrEqual(PLANET_SLIDER_EARTH_RADII.min)
      expect(j.earthRadii).toBeLessThanOrEqual(PLANET_SLIDER_EARTH_RADII.max)
    }
    for (const j of STAR_JUMPS) {
      expect(j.sunRadii).toBeGreaterThanOrEqual(STAR_SLIDER_SUN_RADII.min)
      expect(j.sunRadii).toBeLessThanOrEqual(STAR_SLIDER_SUN_RADII.max)
    }
    for (const j of PERIOD_JUMPS) {
      expect(j.days).toBeGreaterThanOrEqual(PERIOD_SLIDER_DAYS.min)
      expect(j.days).toBeLessThanOrEqual(PERIOD_SLIDER_DAYS.max)
    }
    expect(PERIOD_JUMPS.map((j) => j.days)).toEqual([10, 16, 37])
    expect(PLANET_JUMPS.find((j) => j.id === 'toi700c')!.earthRadii).toBe(2.6)
    expect(PLANET_JUMPS.find((j) => j.id === 'toi700d')!.earthRadii).toBe(1.2)
    expect(STAR_JUMPS).toHaveLength(1)
  })
  it('gives the dip for the Earth jump (0.0084 percent) and for TOI-700 d in front of the Sun (1.44 times Earth’s)', () => {
    expect(dipReadout(1, 1).percent).toBeCloseTo(0.0084, 4)
    expect(dipReadout(1.2, 1).depth / dipReadout(1, 1).depth).toBeCloseTo(1.44, 9)
  })
  it('gives a deeper dip for a bigger planet or a smaller star, in the same proportions as the radii squared', () => {
    expect(dipReadout(2, 1).depth / dipReadout(1, 1).depth).toBeCloseTo(4, 9)
    expect(dipReadout(1, 0.5).depth / dipReadout(1, 1).depth).toBeCloseTo(4, 9)
    expect(dipReadout(1, 0.2).depth / dipReadout(1, 1).depth).toBeCloseTo(25, 9)
  })
  it('reads out the fewest and the most dips in a sector, and whether the orbit is longer than the sector', () => {
    expect(periodReadout(10)).toEqual({ fewest: 2, most: 3, longerThanSector: false })
    expect(periodReadout(16)).toEqual({ fewest: 1, most: 2, longerThanSector: false })
    expect(periodReadout(37)).toEqual({ fewest: 0, most: 1, longerThanSector: true })
    expect(periodReadout(27.4).longerThanSector).toBe(false)
  })
  it('lists the days of the dips for the two extreme phases, matching the fewest and the most', () => {
    for (const period of [1, 5, 10, 16, 27, 37, 100, 400]) {
      const ph = extremePhases(period)
      expect(dipDays(period, ph.most).length).toBe(periodReadout(period).most)
      expect(dipDays(period, ph.fewest).length).toBe(periodReadout(period).fewest)
    }
    expect(dipDays(10, 0)).toEqual([0, 10, 20])
    expect(dipDays(37, 37 * 0.999)).toEqual([])
  })
  it('picks a drawing scale of 1, 2 or 5 times a power of ten that holds the dip and a quarter more', () => {
    expect(niceScalePercent(1.056)).toBe(2)
    expect(niceScalePercent(0.0084)).toBe(0.02)
    expect(niceScalePercent(0.8)).toBe(1)
    expect(niceScalePercent(84)).toBe(100)
    expect(niceScalePercent(100)).toBe(100)
    for (const p of [0.001, 0.0084, 0.05, 0.3, 1.056, 5, 33]) {
      const sc = niceScalePercent(p)
      expect(sc).toBeGreaterThanOrEqual(p * 1.25)
      expect(sc).toBeLessThan(p * 1.25 * 2.5 + 1e-12)
      expect(Math.log10(sc) % 1 === 0 || [2, 5].some((m) => Math.abs(Math.log10(sc / m) % 1) < 1e-9)).toBe(true)
    }
  })
})

describe('Part 3: the check-up (every number set beside a page’s figure or a second route)', () => {
  const row = (id: string) => checkUp().find((r) => r.id === id)!
  it('gives the depth from the areas and from the radii squared as the same number', () => {
    expect(row('areasVsRadii').comparison).toBe('the same')
  })
  it('gives Jupiter’s radius over Earth’s as 11.209, a hair under NASA’s rounded 11.21, and its square a hair under 11.21 squared', () => {
    expect(row('diameterRatio').comparison).toBe('less')
    expect(row('diameterRatio').ratio).toBeCloseTo(0.9999, 4)
    expect(row('dipRatio').comparison).toBe('less')
    expect(row('dipRatio').ratio).toBeCloseTo(0.9998, 4)
  })
  it('gives two orbits as 27.4 days, a little more than NASA’s "at least 27"', () => {
    expect(row('sectorVsNasa').comparison).toBe('more')
    expect(row('sectorVsNasa').ratio).toBeCloseTo(1.0148, 4)
  })
  it('sets the two dated counts of confirmed planets side by side: more in October 2026 than in September 2025', () => {
    expect(row('confirmedCounts').comparison).toBe('more')
    expect(row('confirmedCounts').ratio).toBeCloseTo(1.4728, 3)
  })
  it('shows what the choice of radius does: the volumetric means give a Jupiter dip 4 percent smaller and an Earth dip 0.2 percent smaller', () => {
    expect(row('jupiterMean').comparison).toBe('less')
    expect(row('jupiterMean').ratio).toBeCloseTo(0.9565, 3)
    expect(row('earthMean').comparison).toBe('less')
    expect(row('earthMean').ratio).toBeCloseTo(0.9978, 3)
  })
})

describe('Part 3: the dips of real and chosen planets in front of the Sun', () => {
  const rows = planetRows()
  it('lists Earth, TOI-700 b, d and c, and Jupiter, with dips that grow with the size', () => {
    expect(rows.map((r) => r.id)).toEqual(['earth', 'toi700b', 'toi700d', 'toi700c', 'jupiter'])
    for (let i = 1; i < rows.length; i++) expect(rows[i].percent).toBeGreaterThanOrEqual(rows[i - 1].percent)
  })
  it('gives the numbers the pictures show and the times-Earth column the squares of the sizes', () => {
    expect(rows[0].percent).toBeCloseTo(0.0084, 4)
    expect(rows[0].timesEarth).toBe(1)
    expect(rows[2].timesEarth).toBeCloseTo(1.44, 9)
    expect(rows[3].timesEarth).toBeCloseTo(6.76, 9)
    expect(rows[4].timesEarth).toBeCloseTo(125.65, 1)
    expect(rows[4].percent).toBeCloseTo(1.056, 3)
  })
  it('gives TOI-700’s orbit times as NASA does and none for the others', () => {
    expect(rows.map((r) => r.periodDays)).toEqual([null, 10, 37, 16, null])
  })
})

describe('Part 3: the table that follows the settings', () => {
  it('says "the same" in every row at the starting values', () => {
    const t = trialComparison(PART_TWO_DEFAULTS.planetEarthRadii, 1, 10)
    expect(t.allStart).toBe(true)
    for (const r of [t.planetEarthRadii, t.starSunRadii, t.dipPercent, t.periodDays, t.mostDips]) expect(r.comparison).toBe('the same')
  })
  it('moves with the planet: a smaller planet has a smaller dip and the same orbit and counts', () => {
    const t = trialComparison(1, 1, 10)
    expect(t.allStart).toBe(false)
    expect(t.planetEarthRadii.comparison).toBe('less')
    expect(t.dipPercent.comparison).toBe('less')
    expect(t.dipPercent.ratio).toBeCloseTo(1 / 125.65, 4)
    expect(t.periodDays.comparison).toBe('the same')
    expect(t.mostDips.comparison).toBe('the same')
  })
  it('moves with the star: a smaller star gives a deeper dip', () => {
    const t = trialComparison(PART_TWO_DEFAULTS.planetEarthRadii, 0.5, 10)
    expect(t.starSunRadii.comparison).toBe('less')
    expect(t.dipPercent.comparison).toBe('more')
    expect(t.dipPercent.ratio).toBeCloseTo(4, 9)
  })
  it('moves with the orbit time: a longer orbit gives fewer dips and the same depth', () => {
    const t = trialComparison(PART_TWO_DEFAULTS.planetEarthRadii, 1, 37)
    expect(t.periodDays.comparison).toBe('more')
    expect(t.mostDips.comparison).toBe('less')
    expect(t.dipPercent.comparison).toBe('the same')
  })
})

describe('the field guide’s facts', () => {
  it('has seven or eight times as many candidates as confirmed planets in NASA’s September 2025 count', () => {
    expect(candidatesPerConfirmed()).toBeCloseTo(7.607, 2)
    expect(TESS_RESULTS.allSky.confirmedBlue).toBe(COUNTS.nasa2025.confirmed)
    expect(TESS_RESULTS.allSky.candidatesOrange).toBe(COUNTS.nasa2025.candidates)
  })
  it('has TOI-700 d at 20 percent larger than Earth, in a zone where it gets 86 percent of Earth’s sunlight', () => {
    expect(toi700dEnergyFraction()).toBeCloseTo(0.86, 9)
    expect(TOI700_PLANETS[2].earthRadii).toBeCloseTo(1 + TESS_RESULTS.toi700.dLargerThanEarthPercent / 100, 9)
  })
})
