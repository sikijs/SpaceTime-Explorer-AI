import { describe, expect, it } from 'vitest'
import source from './blackHoleFormationExperiment.ts?raw'
import {
  CHANDRASEKHAR_LIMIT_SOLAR_MASSES,
  LADDER,
  MAX_CORE_MASS,
  MIN_CORE_MASS,
  NEUTRON_STAR_RADIUS_KM,
  SURE_BLACK_HOLE_BOTTOM_SOLAR_MASSES,
  SURE_NEUTRON_STAR_TOP_SOLAR_MASSES,
  HORIZON_KM_PER_SOLAR_MASS,
  LIMIT_MARKERS,
  PART_ONE_MASS,
  PUBLISHED,
  SIZE_MARKERS,
  THRESHOLD_GUESS_MASSES,
  checkUp,
  coreOutcome,
  isOffScale,
  limitAnswer,
  markGuesses,
  runBlackHoleFormationExperiment,
  sizeAnswer,
  thresholdAnswer,
  whiteDwarfRadiusKm,
  whiteDwarfRadiusSteps,
  DENSITY_OBJECTS,
  DENSITY_RANGES,
  SOLAR_MASS_KG,
  SUN_MEAN_DENSITY_NASA_KG_PER_M3,
  averageDensityKgPerM3,
  deadCoreDensityKgPerM3,
  densityRows,
  nasaChecks,
  sugarCubeMassKg,
  sunMeanDensityKgPerM3,
  trialDensity,
  WATER_DENSITY_KG_PER_M3 as WATER_DENSITY,
  CRAB_PULSES_PER_SECOND,
  equatorSpeedKmPerS,
  equatorSpeedOverLight,
} from './blackHoleFormationExperiment'
import { horizonRadiusKm } from './blackHoleSizeExperiment'

const closeTo = (actual: number, expected: number, relative: number) =>
  expect(Math.abs(actual / expected - 1)).toBeLessThan(relative)

const SUN_RADIUS_KM = 695_700

// ---- A white dwarf built from the standard degenerate-electron equation of state (Chandrasekhar's), integrated here from
// the hydrostatic equilibrium equations, separately from the module. Two nucleons per electron. Returns the mass in solar
// masses and the radius in km for a given central value of x = p_F / (m_e c).
const ME = 9.1093837015e-31
const C = 299792458
const H = 6.62607015e-34
const G = 6.6743e-11
const MU = 1.66053906660e-27
const MSUN = 1.98847e30
const PRESSURE_SCALE = (Math.PI * ME ** 4 * C ** 5) / (3 * H ** 3)
const DENSITY_SCALE = ((8 * Math.PI * ME ** 3 * C ** 3) / (3 * H ** 3)) * 2 * MU
const density = (x: number) => DENSITY_SCALE * x ** 3
const dPressureDx = (x: number) => (8 * PRESSURE_SCALE * x ** 4) / Math.sqrt(1 + x * x)

function integratedWhiteDwarf(centralX: number): { mass: number; radiusKm: number } {
  let r = 1
  let x = centralX
  let m = (4 / 3) * Math.PI * r ** 3 * density(x)
  const f = (xx: number, mm: number, rr: number): [number, number] => [(-G * mm * density(xx)) / rr ** 2 / dPressureDx(xx), 4 * Math.PI * rr * rr * density(xx)]
  while (x > 1e-3) {
    const dr = Math.max(1e3, r * 2e-4)
    const k1 = f(x, m, r)
    const k2 = f(x + (dr / 2) * k1[0], m + (dr / 2) * k1[1], r + dr / 2)
    const k3 = f(x + (dr / 2) * k2[0], m + (dr / 2) * k2[1], r + dr / 2)
    const k4 = f(x + dr * k3[0], m + dr * k3[1], r + dr)
    x += (dr / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0])
    m += (dr / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])
    r += dr
    if (x <= 0) break
  }
  return { mass: m / MSUN, radiusKm: r / 1e3 }
}

const integrated = [0.2, 0.3, 0.5, 1, 2, 3, 5, 8].map(integratedWhiteDwarf)

describe('the independent integration of a white dwarf (a check of the check)', () => {
  it('reaches a largest mass near the analytic Chandrasekhar mass for two nucleons per electron, 5.83 / 4 = 1.4575 Suns', () => {
    const heavy = integratedWhiteDwarf(100)
    closeTo(heavy.mass, 1.4575, 0.01)
  })

  it('shows a heavier white dwarf is smaller (radius falls as the mass rises)', () => {
    for (let i = 1; i < integrated.length; i++) {
      expect(integrated[i].mass).toBeGreaterThan(integrated[i - 1].mass)
      expect(integrated[i].radiusKm).toBeLessThan(integrated[i - 1].radiusKm)
    }
  })
})

describe('the white dwarf\'s radius', () => {
  it('equals 0.0131 R_sun M^(-1/3) sqrt(1 - (M/1.44)^(4/3)), written separately here', () => {
    for (const m of [0.1, 0.3, 0.6, 1, 1.2, 1.4]) {
      const expected = 0.0131 * SUN_RADIUS_KM * m ** (-1 / 3) * Math.sqrt(1 - (m / 1.44) ** (4 / 3))
      expect(whiteDwarfRadiusKm(m)).toBeCloseTo(expected, 6)
    }
  })

  it('falls as the mass rises, over a fine grid up to the limit', () => {
    let previous = whiteDwarfRadiusKm(0.05)
    for (let m = 0.06; m < 1.4399; m += 0.001) {
      const now = whiteDwarfRadiusKm(m)
      expect(now).toBeLessThan(previous)
      previous = now
    }
  })

  it('is about 8,970 km at 0.6 Suns, 5,650 at 1.0 and 1,560 at 1.4 (within 1%)', () => {
    closeTo(whiteDwarfRadiusKm(0.6), 8968, 0.01)
    closeTo(whiteDwarfRadiusKm(1.0), 5655, 0.01)
    closeTo(whiteDwarfRadiusKm(1.4), 1564, 0.01)
  })

  it('falls toward zero at the limit, and is about Earth-sized (several thousand km) for ordinary white dwarfs', () => {
    expect(whiteDwarfRadiusKm(1.4399)).toBeLessThan(200)
    for (const m of [0.5, 0.6, 0.8]) {
      expect(whiteDwarfRadiusKm(m)).toBeGreaterThan(5000)
      expect(whiteDwarfRadiusKm(m)).toBeLessThan(12000)
    }
  })

  it('matches the numerical integration within 3.5% up to 1.2 Suns and within 8% up to 1.35', () => {
    let checked = 0
    for (const wd of integrated) {
      if (wd.mass <= 1.2) {
        closeTo(whiteDwarfRadiusKm(wd.mass), wd.radiusKm, 0.035)
        checked++
      } else if (wd.mass <= 1.35) {
        closeTo(whiteDwarfRadiusKm(wd.mass), wd.radiusKm, 0.08)
        checked++
      }
    }
    expect(checked).toBeGreaterThanOrEqual(6)
  })

  it('has, for light white dwarfs, R M^(1/3) within 10% of the source\'s 0.012 R_sun and within 3.5% of the integration\'s value', () => {
    for (const m of [0.1, 0.2, 0.3]) {
      const scaled = (whiteDwarfRadiusKm(m) * m ** (1 / 3)) / SUN_RADIUS_KM
      closeTo(scaled, 0.012, 0.1)
    }
    const light = integrated.find((wd) => wd.mass > 0.05 && wd.mass < 0.15)!
    const integratedScaled = (light.radiusKm * light.mass ** (1 / 3)) / SUN_RADIUS_KM
    closeTo((whiteDwarfRadiusKm(light.mass) * light.mass ** (1 / 3)) / SUN_RADIUS_KM, integratedScaled, 0.035)
  })

  it('throws a RangeError at or above the limit, and for a non-positive or non-finite mass', () => {
    for (const bad of [1.44, 1.5, 10, 0, -1, NaN, Infinity]) expect(() => whiteDwarfRadiusKm(bad)).toThrow(RangeError)
  })
})

describe('the white dwarf\'s radius, worked step by step', () => {
  it('multiplies the three factors, and equals whiteDwarfRadiusKm', () => {
    for (const m of [0.1, 0.6, 1, 1.4]) {
      const steps = whiteDwarfRadiusSteps(m)
      expect(steps.radiusKm).toBeCloseTo(steps.scaleKm * steps.massFactor * steps.squeezeFactor, 9)
      expect(steps.radiusKm).toBe(whiteDwarfRadiusKm(m))
    }
  })

  it('has each step right at 1 Sun: mass over the limit 0.6944, mass factor 1, limit term 0.6149, squeeze factor 0.6205, scale 9,113 km, radius 5,655 km', () => {
    const steps = whiteDwarfRadiusSteps(1)
    expect(steps.massOverLimit).toBeCloseTo(1 / 1.44, 12)
    expect(steps.massFactor).toBe(1)
    expect(steps.limitTerm).toBeCloseTo((1 / 1.44) ** (4 / 3), 12)
    closeTo(steps.limitTerm, 0.6149, 0.001)
    closeTo(steps.squeezeFactor, 0.6205, 0.001)
    closeTo(steps.scaleKm, 9113, 0.001)
    closeTo(steps.radiusKm, 5655, 0.001)
  })

  it('has a squeeze factor that falls toward zero as the mass nears the limit, and throws at or above it', () => {
    expect(whiteDwarfRadiusSteps(1.4399).squeezeFactor).toBeLessThan(0.05)
    for (const bad of [1.44, 2, 0, NaN]) expect(() => whiteDwarfRadiusSteps(bad)).toThrow(RangeError)
  })

  it('has the horizon radius per Sun equal to Experiment 1\'s for one Sun: about 2.953 km', () => {
    expect(HORIZON_KM_PER_SOLAR_MASS).toBe(horizonRadiusKm(1))
    closeTo(HORIZON_KM_PER_SOLAR_MASS, 2.953, 0.001)
  })
})

describe('what holds the core up', () => {
  it('is a white dwarf below 1.44, a neutron star from 1.44 up to 2, uncertain above 2 up to 3, and a black hole above 3', () => {
    expect(coreOutcome(0.6)).toBe('white-dwarf')
    expect(coreOutcome(1.4399)).toBe('white-dwarf')
    expect(coreOutcome(1.44)).toBe('neutron-star')
    expect(coreOutcome(1.8)).toBe('neutron-star')
    expect(coreOutcome(2)).toBe('neutron-star')
    expect(coreOutcome(2.0001)).toBe('uncertain')
    expect(coreOutcome(2.5)).toBe('uncertain')
    expect(coreOutcome(3)).toBe('uncertain')
    expect(coreOutcome(3.0001)).toBe('black-hole')
    expect(coreOutcome(10)).toBe('black-hole')
  })

  it('gives the preset masses 0.6, 1.0, 1.4, 1.8, 2.5, 3.5 and 10 the outcomes of the specification\'s table', () => {
    expect([0.6, 1.0, 1.4, 1.8, 2.5, 3.5, 10].map(coreOutcome)).toEqual([
      'white-dwarf',
      'white-dwarf',
      'white-dwarf',
      'neutron-star',
      'uncertain',
      'black-hole',
      'black-hole',
    ])
  })

  it('throws a RangeError for a non-positive or non-finite mass', () => {
    for (const bad of [0, -1, NaN, Infinity]) expect(() => coreOutcome(bad)).toThrow(RangeError)
  })

  it('has zones that cover the whole range of masses in order, with no gaps and no overlap, and edges at 1.44, 2 and 3', () => {
    expect(LADDER.map((z) => z.outcome)).toEqual(['white-dwarf', 'neutron-star', 'uncertain', 'black-hole'])
    expect(LADDER[0].fromSolarMasses).toBe(MIN_CORE_MASS)
    expect(LADDER[LADDER.length - 1].toSolarMasses).toBe(MAX_CORE_MASS)
    for (let i = 1; i < LADDER.length; i++) expect(LADDER[i].fromSolarMasses).toBe(LADDER[i - 1].toSolarMasses)
    expect(LADDER.slice(0, -1).map((z) => z.toSolarMasses)).toEqual([1.44, 2, 3])
    expect([CHANDRASEKHAR_LIMIT_SOLAR_MASSES, SURE_NEUTRON_STAR_TOP_SOLAR_MASSES, SURE_BLACK_HOLE_BOTTOM_SOLAR_MASSES]).toEqual([1.44, 2, 3])
  })
})

describe('running the experiment', () => {
  it('reuses Experiment 1\'s horizon radius: 8.86 km at 3 Suns, 14.8 km at 5 and 29.5 km at 10', () => {
    for (const m of [0.6, 1.4, 2.5, 3, 5, 10]) expect(runBlackHoleFormationExperiment(m).horizonRadiusKm).toBe(horizonRadiusKm(m))
    closeTo(runBlackHoleFormationExperiment(3).horizonRadiusKm, 8.86, 0.01)
    closeTo(runBlackHoleFormationExperiment(5).horizonRadiusKm, 14.77, 0.01)
    closeTo(runBlackHoleFormationExperiment(10).horizonRadiusKm, 29.53, 0.01)
  })

  it('gives a neutron star 12 km, and a ratio of 12 over the horizon radius: 2.54 at 1.6, 2.03 at 2 and 1.35 at 3 (within 1%)', () => {
    expect(runBlackHoleFormationExperiment(1.6).heldUpRadiusKm).toBe(NEUTRON_STAR_RADIUS_KM)
    closeTo(runBlackHoleFormationExperiment(1.6).radiusOverHorizon as number, 2.54, 0.01)
    closeTo(runBlackHoleFormationExperiment(2).radiusOverHorizon as number, 2.03, 0.01)
    closeTo(runBlackHoleFormationExperiment(3).radiusOverHorizon as number, 1.35, 0.01)
    expect(NEUTRON_STAR_RADIUS_KM).toBe(12)
  })

  it('gives a white dwarf its own radius, and a ratio to the horizon of about 4,600 at 0.6 and 1,750 at 1.0 (within 15%)', () => {
    const light = runBlackHoleFormationExperiment(0.6)
    expect(light.heldUpRadiusKm).toBe(whiteDwarfRadiusKm(0.6))
    closeTo(light.radiusOverHorizon as number, 5067, 0.01) // 8,968 km over 1.77 km
    closeTo(light.radiusOverHorizon as number, 4600, 0.15)
    closeTo(runBlackHoleFormationExperiment(1.0).radiusOverHorizon as number, 1750, 0.15)
  })

  it('gives a black hole no held-up radius and no ratio', () => {
    for (const m of [3.5, 5, 10]) {
      const r = runBlackHoleFormationExperiment(m)
      expect(r.outcome).toBe('black-hole')
      expect(r.heldUpRadiusKm).toBeNull()
      expect(r.radiusOverHorizon).toBeNull()
    }
  })

  it('has a white dwarf\'s radius over the horizon radius above 100 up to 1.43 Suns, falling as the mass rises', () => {
    let previous = Infinity
    for (let m = 0.3; m <= 1.43; m += 0.005) {
      const ratio = runBlackHoleFormationExperiment(m).radiusOverHorizon as number
      expect(ratio).toBeGreaterThan(100)
      expect(ratio).toBeLessThan(previous)
      previous = ratio
    }
  })

  it('has a 12 km ball as wide as its horizon only at about 4.06 Suns, which is above the black hole edge of 3', () => {
    const massWhereEqual = NEUTRON_STAR_RADIUS_KM / horizonRadiusKm(1)
    closeTo(massWhereEqual, 4.06, 0.01)
    expect(massWhereEqual).toBeGreaterThan(SURE_BLACK_HOLE_BOTTOM_SOLAR_MASSES)
  })

  it('has a curve from the smallest to the largest mass, in order, with the horizon proportional to the mass and nothing held up above 3', () => {
    const { curve } = runBlackHoleFormationExperiment(1.4)
    expect(curve[0].coreMassSolarMasses).toBeCloseTo(MIN_CORE_MASS, 12)
    closeTo(curve[curve.length - 1].coreMassSolarMasses, MAX_CORE_MASS, 1e-9)
    for (let i = 1; i < curve.length; i++) {
      expect(curve[i].coreMassSolarMasses).toBeGreaterThan(curve[i - 1].coreMassSolarMasses)
      expect(curve[i].horizonRadiusKm).toBeGreaterThan(curve[i - 1].horizonRadiusKm)
    }
    for (const p of curve) {
      closeTo(p.horizonRadiusKm / p.coreMassSolarMasses, horizonRadiusKm(1), 1e-9)
      if (p.coreMassSolarMasses > 3) expect(p.heldUpRadiusKm).toBeNull()
      else expect(p.heldUpRadiusKm).not.toBeNull()
    }
  })

  it('carries the ladder', () => {
    expect(runBlackHoleFormationExperiment(2.5).ladder).toEqual(LADDER)
  })

  it('works at the smallest and largest masses and throws a RangeError outside them, or for NaN', () => {
    expect(runBlackHoleFormationExperiment(MIN_CORE_MASS).outcome).toBe('white-dwarf')
    expect(runBlackHoleFormationExperiment(MAX_CORE_MASS).outcome).toBe('black-hole')
    for (const bad of [0.29, 10.01, 0, -1, NaN, Infinity]) expect(() => runBlackHoleFormationExperiment(bad)).toThrow(RangeError)
  })
})

describe('determinism and playback speed', () => {
  it('gives the same result for the same inputs', () => {
    expect(runBlackHoleFormationExperiment(2.5)).toEqual(runBlackHoleFormationExperiment(2.5))
  })

  it('uses no wall-clock time or randomness, so playback speed cannot change a result (CLAUDE.md §11)', () => {
    expect(source).not.toMatch(/performance\.now|Date\.now|new Date|Math\.random|requestAnimationFrame|setTimeout/)
  })
})

describe('reuse (CLAUDE.md §8)', () => {
  it('imports horizonRadiusKm from blackHoleSizeExperiment and from none of the other experiments\' modules', () => {
    const importLines = source.split('\n').filter((line: string) => line.trim().startsWith('import'))
    const from = (name: string) => importLines.filter((line: string) => line.includes(name)).join(' ')
    expect(from('blackHoleSizeExperiment')).toContain('horizonRadiusKm')
    for (const other of [
      'spinningBlackHoleExperiment',
      'colorOfTheFallExperiment',
      'seeingTheFallExperiment',
      'fallingInExperiment',
      'timeNearBlackHoleExperiment',
      'orbitsNearBlackHoleExperiment',
      'lightNearBlackHoleExperiment',
      'blackHoleExperiment',
      'orbitExperiment',
      'hubblesLawExperiment',
    ]) {
      expect(importLines.some((line: string) => line.includes(`/${other}'`))).toBe(false)
    }
  })
})

describe('audit update: the fixed Part 1 run', () => {
  it('is a core of 5 Suns, which is a black hole in the model, with a horizon of 14.8 km', () => {
    expect(PART_ONE_MASS).toBe(5)
    expect(coreOutcome(PART_ONE_MASS)).toBe('black-hole')
    const run = runBlackHoleFormationExperiment(PART_ONE_MASS)
    closeTo(run.horizonRadiusKm, 14.76, 0.001)
    expect(run.heldUpRadiusKm).toBeNull()
  })
})

describe('audit update: the answers to the three predictions', () => {
  it('a heavier white dwarf is smaller, so the answer to the first is "smaller"', () => {
    expect(sizeAnswer()).toBe('smaller')
    expect(whiteDwarfRadiusKm(1.0)).toBeLessThan(whiteDwarfRadiusKm(0.6))
  })

  it('the answer to the second is "about 3 Suns", the choice nearest (in ratio) to the black hole edge', () => {
    expect(thresholdAnswer()).toBe('about-three')
    const distance = (m: number) => Math.abs(Math.log(m / SURE_BLACK_HOLE_BOTTOM_SOLAR_MASSES))
    const nearest = Object.entries(THRESHOLD_GUESS_MASSES).sort((a, b) => distance(a[1]) - distance(b[1]))[0][0]
    expect(thresholdAnswer()).toBe(nearest)
  })

  it('the answer to the third is "higher": a neutron star holds up more than a white dwarf', () => {
    expect(limitAnswer()).toBe('higher')
    expect(SURE_NEUTRON_STAR_TOP_SOLAR_MASSES).toBeGreaterThan(CHANDRASEKHAR_LIMIT_SOLAR_MASSES)
  })

  it('marks each guess against the model, for the tutor', () => {
    expect(markGuesses({ size: 'smaller', threshold: 'about-three', limit: 'higher' })).toEqual({ size: true, threshold: true, limit: true })
    expect(markGuesses({ size: 'bigger', threshold: 'about-thirty', limit: 'lower' })).toEqual({ size: false, threshold: false, limit: false })
    expect(markGuesses({ size: 'same', threshold: 'about-one', limit: 'same' })).toEqual({ size: false, threshold: false, limit: false })
    expect(markGuesses({ size: 'smaller', threshold: 'about-one', limit: 'higher' })).toEqual({ size: true, threshold: false, limit: true })
  })
})

describe('audit update: where the guess marks go', () => {
  it('gives guess 2 a mass of its own: 1, 3 and 30 Suns, and only 30 is off the ladder', () => {
    expect(THRESHOLD_GUESS_MASSES).toEqual({ 'about-one': 1, 'about-three': 3, 'about-thirty': 30 })
    expect(isOffScale(THRESHOLD_GUESS_MASSES['about-one'])).toBe(false)
    expect(isOffScale(THRESHOLD_GUESS_MASSES['about-three'])).toBe(false)
    expect(isOffScale(THRESHOLD_GUESS_MASSES['about-thirty'])).toBe(true)
    expect(isOffScale(MAX_CORE_MASS)).toBe(false)
    expect(THRESHOLD_GUESS_MASSES['about-thirty']).toBeGreaterThan(MAX_CORE_MASS)
  })

  it('gives guesses 1 and 3 one distinct marker each, and no size of their own', () => {
    expect(new Set(Object.values(SIZE_MARKERS)).size).toBe(3)
    expect(new Set(Object.values(LIMIT_MARKERS)).size).toBe(3)
    expect(SIZE_MARKERS).toEqual({ bigger: 'up', same: 'flat', smaller: 'down' })
    expect(LIMIT_MARKERS).toEqual({ higher: 'right', same: 'bar', lower: 'left' })
  })
})

describe('audit update: the check-up against published values', () => {
  const rows = checkUp()
  const byId = Object.fromEntries(rows.map((r) => [r.id, r]))

  it('has five rows', () => {
    expect(rows.map((r) => r.id)).toEqual(['chandrasekhar', 'siriusB', 'neutronStarRadius', 'blackHoleEdge', 'sureNeutronStarEdge'])
  })

  it('reads the Chandrasekhar limit as the same once rounded to the 1.4 NASA gives', () => {
    expect(byId.chandrasekhar.page).toBe(1.44)
    expect(byId.chandrasekhar.published).toEqual([1.4])
    expect(byId.chandrasekhar.reading).toBe('the same')
  })

  it('compares the page\'s white dwarf radius at Sirius B\'s mass with half of ESA/Hubble\'s 12,000 km', () => {
    const expected = 0.0131 * SUN_RADIUS_KM * 1.018 ** (-1 / 3) * Math.sqrt(1 - (1.018 / 1.44) ** (4 / 3)) // written separately here
    closeTo(byId.siriusB.page, expected, 1e-9)
    closeTo(byId.siriusB.page, 5512, 0.001)
    expect(byId.siriusB.published).toEqual([6000])
    expect(byId.siriusB.reading).toBe('less')
    expect(byId.siriusB.percentGap).toBeCloseTo(-8.1, 1)
  })

  it('reads the neutron star\'s 12 km as inside both measured ranges (10.73 to 12.31, and 11.61 to 13.77)', () => {
    expect(byId.neutronStarRadius.page).toBe(12)
    expect(byId.neutronStarRadius.published).toEqual([11.36, 12.49])
    expect(byId.neutronStarRadius.reading).toBe('inside the measured ranges')
    const ranges = PUBLISHED.neutronStarRadii.map((r) => [r.radiusKm - r.minusKm, r.radiusKm + r.plusKm])
    expect(ranges[0][0]).toBeCloseTo(10.73, 2)
    expect(ranges[0][1]).toBeCloseTo(12.31, 2)
    expect(ranges[1][0]).toBeCloseTo(11.61, 2)
    expect(ranges[1][1]).toBeCloseTo(13.77, 2)
  })

  it('reads the 3-Suns black hole edge as the same as NASA\'s upper end of the neutron star core range', () => {
    expect(byId.blackHoleEdge.page).toBe(3)
    expect(byId.blackHoleEdge.published).toEqual([3])
    expect(byId.blackHoleEdge.reading).toBe('the same')
  })

  it('reads the "sure neutron star" edge of 2 Suns as less than both measured heavy neutron stars (2.073 and 2.35)', () => {
    expect(byId.sureNeutronStarEdge.page).toBe(2)
    expect(byId.sureNeutronStarEdge.published).toEqual([2.073, 2.35])
    expect(byId.sureNeutronStarEdge.reading).toBe('less')
  })

  it('is deterministic', () => {
    expect(checkUp()).toEqual(checkUp())
  })
})

describe('field guide numbers (Step 10, 2026-12-18)', () => {
  it('the Sun\'s average density from its mass and radius agrees with NASA\'s 1408 kg/m3', () => {
    expect(sunMeanDensityKgPerM3()).toBeGreaterThan(1380)
    expect(sunMeanDensityKgPerM3()).toBeLessThan(1440)
    expect(Math.abs(sunMeanDensityKgPerM3() / SUN_MEAN_DENSITY_NASA_KG_PER_M3 - 1)).toBeLessThan(0.02)
    expect(SOLAR_MASS_KG).toBeCloseTo(1.9884e30, -26)
  })

  it('density is mass over the volume of a sphere, and a sugar cube is a millionth of a cubic meter', () => {
    expect(averageDensityKgPerM3(2, 10) / averageDensityKgPerM3(1, 10)).toBeCloseTo(2, 12)
    expect(averageDensityKgPerM3(1, 20) / averageDensityKgPerM3(1, 10)).toBeCloseTo(1 / 8, 12)
    expect(sugarCubeMassKg(1e9)).toBeCloseTo(1e3, 9)
    expect(() => averageDensityKgPerM3(0, 10)).toThrow(RangeError)
    expect(() => averageDensityKgPerM3(1, 0)).toThrow(RangeError)
    expect(() => sugarCubeMassKg(-1)).toThrow(RangeError)
  })

  it('the page\'s sizes give NASA\'s densities to about a factor of two: an Earth-sized half-Sun white dwarf near 10^9 kg/m3, a sugar cube of neutron star near 10^12 kg', () => {
    const c = nasaChecks()
    expect(c.whiteDwarfRatio).toBeGreaterThan(0.8)
    expect(c.whiteDwarfRatio).toBeLessThan(1.1)
    expect(c.neutronStarCubeRatio).toBeGreaterThan(0.3)
    expect(c.neutronStarCubeRatio).toBeLessThan(1)
  })

  it('a heavier white dwarf is denser, much more so near the limit; a neutron star is far denser than a white dwarf', () => {
    expect(deadCoreDensityKgPerM3('white-dwarf', 1.2)).toBeGreaterThan(deadCoreDensityKgPerM3('white-dwarf', 0.6))
    expect(deadCoreDensityKgPerM3('white-dwarf', 1.4)).toBeGreaterThan(10 * deadCoreDensityKgPerM3('white-dwarf', 1.0))
    expect(deadCoreDensityKgPerM3('neutron-star', 1.4) / deadCoreDensityKgPerM3('white-dwarf', 1.4)).toBeGreaterThan(1e6)
  })

  it('a neutron star is denser than the average inside a 10-Sun black hole\'s horizon, which is denser than any bigger black hole\'s (density falls as 1 / mass squared)', () => {
    const rows = densityRows()
    const get = (id: string) => rows.find((r) => r.object.id === id)!
    expect(get('psr-j0437').densityKgPerM3).toBeGreaterThan(get('bh-10').densityKgPerM3)
    expect(get('bh-10').densityKgPerM3 / get('sgr-a-star').densityKgPerM3).toBeCloseTo((4.3e6 / 10) ** 2, -2)
    expect(get('m87').densityKgPerM3).toBeLessThan(WATER_DENSITY)
    expect(get('sun').timesSun).toBeCloseTo(1, 12)
    expect(DENSITY_OBJECTS.map((o) => o.id)).toEqual(['sun', 'sirius-b', 'psr-j0437', 'psr-j0740', 'bh-10', 'sgr-a-star', 'm87'])
  })

  it('the trial slider matches the functions and refuses positions outside each kind\'s range', () => {
    const t = trialDensity('neutron-star', Math.log10(1.4))
    expect(t.radiusKm).toBe(12)
    expect(t.densityKgPerM3).toBeCloseTo(deadCoreDensityKgPerM3('neutron-star', 1.4), 3)
    expect(t.sugarCubeKg).toBeCloseTo(t.densityKgPerM3 * 1e-6, 3)
    expect(t.timesWater).toBeCloseTo(t.densityKgPerM3 / 1000, 3)
    expect(trialDensity('black-hole', DENSITY_RANGES['black-hole'].startExponent).massSolarMasses).toBeCloseTo(10, 6)
    expect(() => trialDensity('white-dwarf', Math.log10(1.5))).toThrow(RangeError)
    expect(() => trialDensity('black-hole', 11)).toThrow(RangeError)
  })
})

describe('the Crab pulsar\'s spin (Step 10, 2026-12-18)', () => {
  it('a neutron star of 12 km radius spinning 30 times a second has an equator moving at about 2,300 km/s, under one percent of the speed of light', () => {
    expect(CRAB_PULSES_PER_SECOND).toBe(30)
    expect(equatorSpeedKmPerS(12, 30)).toBeCloseTo(2 * Math.PI * 12 * 30, 9)
    expect(equatorSpeedOverLight(12, 30)).toBeGreaterThan(0.007)
    expect(equatorSpeedOverLight(12, 30)).toBeLessThan(0.008)
  })

  it('an Earth-sized white dwarf spinning 30 times a second would have an equator moving several times faster than light, which is impossible', () => {
    const ratio = equatorSpeedOverLight(6371, 30)
    expect(ratio).toBeGreaterThan(3.5)
    expect(ratio).toBeLessThan(4.2)
    expect(equatorSpeedOverLight(6371, 30) / equatorSpeedOverLight(12, 30)).toBeCloseTo(6371 / 12, 9)
    expect(() => equatorSpeedKmPerS(0, 30)).toThrow(RangeError)
    expect(() => equatorSpeedKmPerS(12, 0)).toThrow(RangeError)
  })
})
