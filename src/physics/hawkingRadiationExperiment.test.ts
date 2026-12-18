import { describe, expect, it } from 'vitest'
import source from './hawkingRadiationExperiment.ts?raw'
import {
  PAGE_1976_EVAPORATED_BY_NOW_MASS_KG,
  YIN_2026_LIMITS_MASS_RANGE_KG,
  evaporatingNowInsideYinRange,
  PAGE_1976_LIFETIME_OF_ONE_SUN_YEARS,
  evaporatingNowMassRatioToPage,
  lifetimeRatioToPage,
  BACKGROUND_KELVIN,
  HAWKING_PRESETS,
  HAWKING_TEMPERATURE_OF_ONE_SUN_KELVIN,
  LIFETIME_OF_ONE_SUN_YEARS,
  MAX_MASS_KG,
  MIN_MASS_KG,
  PART_ONE_MASS_KG,
  SUN_MASS_KG,
  UNIVERSE_AGE_YEARS,
  DIRECTION_MARKERS,
  HOT_MARKERS,
  balanceMassKg,
  checkUp,
  coldnessAgainstBackground,
  directionAnswer,
  hawkingSteps,
  hawkingTemperatureKelvin,
  hotAnswer,
  lifetimeYears,
  longerAnswer,
  longerMark,
  markGuesses,
  tenfoldLifetimeRatio,
  massDirection,
  massForLifetimeKg,
  runHawkingRadiationExperiment,
  GLOW_SLIDER,
  GREEN_LIGHT_METERS,
  glowBandOf,
  glowRows,
  greenGlowMassKg,
  horizonRadiusMeters,
  massForThermalWavelengthKg,
  thermalWavelengthInHorizonRadii,
  thermalWavelengthMeters,
  trialGlow,
  EARTH_MASS_KG,
  hawkingPowerByStefanBoltzmannWatts,
  hawkingPowerWatts,
  horizonDiameterMillimetersOfEarthMass,
  CMB_WAVELENGTH_ESA_METERS,
  METERS_PER_LIGHT_YEAR,
} from './hawkingRadiationExperiment'
import { horizonRadiusKm } from './blackHoleSizeExperiment'
import { CMB_TEMPERATURE_TODAY_KELVIN } from './cosmicMicrowaveBackgroundExperiment'
import { REAL_UNIVERSE_AGE_YEARS } from './bigBangExperiment'

const closeTo = (actual: number, expected: number, relative: number) =>
  expect(Math.abs(actual / expected - 1)).toBeLessThan(relative)

// The two formulas written out again here, separately from the module, from the same CODATA constants.
const HBAR = 1.054571817e-34
const C = 299_792_458
const G = 6.6743e-11
const KB = 1.380649e-23
const YEAR = 365.25 * 86_400
const temperatureCheck = (m: number) => (HBAR * C ** 3) / (8 * Math.PI * G * m * KB)
const lifetimeCheck = (m: number) => (5120 * Math.PI * G ** 2 * m ** 3) / (HBAR * C ** 4) / YEAR

// Masses spaced evenly in the logarithm, from the smallest to the largest the model covers.
const GRID = Array.from({ length: 200 }, (_, i) => MIN_MASS_KG * (MAX_MASS_KG / MIN_MASS_KG) ** (i / 199))

const byId = (id: string) => HAWKING_PRESETS.find((p) => p.id === id)!.massKg

describe('the black hole\'s temperature', () => {
  it('is about 6.17e-8 K for 1 Sun, and 6.17e-9, 1.435e-14 and 9.49e-18 K for 10 Suns, Sagittarius A* and M87*', () => {
    closeTo(hawkingTemperatureKelvin(SUN_MASS_KG), 6.17e-8, 0.005)
    closeTo(hawkingTemperatureKelvin(10 * SUN_MASS_KG), 6.17e-9, 0.01)
    closeTo(hawkingTemperatureKelvin(byId('sgr-a-star')), 1.435e-14, 0.01)
    closeTo(hawkingTemperatureKelvin(byId('m87-star')), 9.49e-18, 0.01)
  })

  it('equals the formula worked out separately in this file', () => {
    for (const m of GRID) closeTo(hawkingTemperatureKelvin(m), temperatureCheck(m), 1e-12)
  })

  it('is inversely proportional to the mass: doubling the mass halves it', () => {
    for (const m of GRID.slice(0, -1)) {
      closeTo(hawkingTemperatureKelvin(2 * m), hawkingTemperatureKelvin(m) / 2, 1e-12)
    }
  })

  it('exports the 1-Sun value, computed and not typed in', () => {
    expect(HAWKING_TEMPERATURE_OF_ONE_SUN_KELVIN).toBe(hawkingTemperatureKelvin(SUN_MASS_KG))
  })
})

describe('the lifetime', () => {
  it('is about 2.10e67 years for 1 Sun, and 2.10e70 for 10 Suns', () => {
    closeTo(lifetimeYears(SUN_MASS_KG), 2.1e67, 0.005)
    closeTo(LIFETIME_OF_ONE_SUN_YEARS, lifetimeYears(SUN_MASS_KG), 1e-15)
    closeTo(lifetimeYears(10 * SUN_MASS_KG), 2.1e70, 0.005)
  })

  it('equals the formula worked out separately in this file', () => {
    for (const m of GRID) closeTo(lifetimeYears(m), lifetimeCheck(m), 1e-12)
  })

  it('grows as the cube of the mass: ten times the mass takes a thousand times as long', () => {
    for (const m of GRID) {
      closeTo(lifetimeYears(10 * m) / lifetimeYears(m), 1000, 1e-12)
    }
  })

  it('is about 2.7e12 years for the mountain-sized black hole, and 2.4e44 for the balance mass', () => {
    closeTo(lifetimeYears(byId('mountain')), 2.665e12, 0.005)
    closeTo(lifetimeYears(balanceMassKg()), 2.43e44, 0.01)
  })

  it('massForLifetimeKg is its inverse, and the universe\'s age corresponds to about 1.73e11 kg', () => {
    closeTo(massForLifetimeKg(UNIVERSE_AGE_YEARS), 1.73e11, 0.01)
    closeTo(lifetimeYears(massForLifetimeKg(UNIVERSE_AGE_YEARS)), UNIVERSE_AGE_YEARS, 1e-12)
    for (const m of GRID) closeTo(massForLifetimeKg(lifetimeYears(m)), m, 1e-12)
  })
})

describe('the balance mass and the direction of the mass', () => {
  it('the balance mass is about 4.50e22 kg, about 0.61 of the Moon\'s mass, and its temperature is the background\'s', () => {
    closeTo(balanceMassKg(), 4.50e22, 0.005)
    closeTo(balanceMassKg() / 7.342e22, 0.613, 0.005)
    closeTo(hawkingTemperatureKelvin(balanceMassKg()), BACKGROUND_KELVIN, 1e-12)
    expect(massDirection(balanceMassKg())).toBe('balanced')
  })

  it('a black hole just lighter than the balance mass loses mass, and one just heavier gains it', () => {
    expect(massDirection(balanceMassKg() * 0.999)).toBe('loses')
    expect(massDirection(balanceMassKg() * 1.001)).toBe('gains')
  })

  it('the mountain-sized preset loses mass, and 1 Sun, 10 Suns, Sagittarius A* and M87* gain it', () => {
    expect(massDirection(byId('mountain'))).toBe('loses')
    for (const id of ['sun', 'ten-suns', 'sgr-a-star', 'm87-star']) expect(massDirection(byId(id))).toBe('gains')
  })

  it('the direction changes exactly once along the grid: lighter loses, heavier gains', () => {
    const directions = GRID.map(massDirection)
    const firstGain = directions.indexOf('gains')
    expect(firstGain).toBeGreaterThan(0)
    expect(directions.slice(0, firstGain).every((d) => d === 'loses')).toBe(true)
    expect(directions.slice(firstGain).every((d) => d === 'gains')).toBe(true)
  })

  it('the cooling the background needs for 1 Sun is about 4.4e7, and none is needed for a black hole that already loses mass', () => {
    closeTo(runHawkingRadiationExperiment(SUN_MASS_KG).coolingFactorNeeded!, 4.4e7, 0.01)
    expect(runHawkingRadiationExperiment(byId('mountain')).coolingFactorNeeded).toBeNull()
  })
})

describe('the result and the presets', () => {
  it('a smaller black hole is always hotter and shorter-lived than a bigger one, over the presets in order', () => {
    for (let i = 1; i < HAWKING_PRESETS.length; i++) {
      const smaller = HAWKING_PRESETS[i - 1].massKg
      const bigger = HAWKING_PRESETS[i].massKg
      expect(smaller).toBeLessThan(bigger)
      expect(hawkingTemperatureKelvin(smaller)).toBeGreaterThan(hawkingTemperatureKelvin(bigger))
      expect(lifetimeYears(smaller)).toBeLessThan(lifetimeYears(bigger))
    }
  })

  it('the temperature over the background is 1.2e11 / 2.725 for the mountain, and 2.27e-8 for 1 Sun', () => {
    closeTo(runHawkingRadiationExperiment(byId('mountain')).temperatureOverBackground, 1.227e11 / 2.725, 0.005)
    closeTo(runHawkingRadiationExperiment(SUN_MASS_KG).temperatureOverBackground, 2.264e-8, 0.005)
  })

  it('the lifetime over the universe\'s age is lifetime / 13.8e9 years', () => {
    const result = runHawkingRadiationExperiment(SUN_MASS_KG)
    closeTo(result.lifetimeOverUniverseAge, lifetimeCheck(SUN_MASS_KG) / 13.8e9, 1e-12)
  })

  it('reuses Experiment 1\'s horizon radius and the other experiments\' background temperature and universe age', () => {
    for (const p of HAWKING_PRESETS) {
      expect(runHawkingRadiationExperiment(p.massKg).horizonRadiusKm).toBe(horizonRadiusKm(p.massKg / SUN_MASS_KG))
    }
    closeTo(runHawkingRadiationExperiment(SUN_MASS_KG).horizonRadiusKm, 2.953, 0.001)
    expect(BACKGROUND_KELVIN).toBe(CMB_TEMPERATURE_TODAY_KELVIN)
    expect(UNIVERSE_AGE_YEARS).toBe(REAL_UNIVERSE_AGE_YEARS)
  })

  it('the curve covers the whole range, in order, and matches the functions', () => {
    const { curve } = runHawkingRadiationExperiment(SUN_MASS_KG)
    expect(curve[0].massKg).toBeCloseTo(MIN_MASS_KG, 0)
    closeTo(curve[curve.length - 1].massKg, MAX_MASS_KG, 1e-12)
    for (let i = 1; i < curve.length; i++) expect(curve[i].massKg).toBeGreaterThan(curve[i - 1].massKg)
    for (const p of curve) {
      expect(p.temperatureKelvin).toBe(hawkingTemperatureKelvin(p.massKg))
      expect(p.lifetimeYears).toBe(lifetimeYears(p.massKg))
    }
  })

  it('every preset lies inside the range the model covers', () => {
    for (const p of HAWKING_PRESETS) {
      expect(p.massKg).toBeGreaterThanOrEqual(MIN_MASS_KG)
      expect(p.massKg).toBeLessThanOrEqual(MAX_MASS_KG)
    }
  })
})

describe('the worked steps for the Results', () => {
  it('give the temperature and the lifetime the module\'s functions give, for every black hole on the grid', () => {
    for (const m of GRID) {
      const steps = hawkingSteps(m)
      closeTo(steps.temperatureKelvin, hawkingTemperatureKelvin(m), 1e-12)
      closeTo(steps.lifetimeYears, lifetimeYears(m), 1e-12)
      closeTo(steps.tenTimesMassLifetimeYears, lifetimeYears(10 * m), 1e-12)
    }
  })

  it('work the temperature as the 1-Sun value divided by the mass in Suns', () => {
    const steps = hawkingSteps(10 * SUN_MASS_KG)
    closeTo(steps.massSolarMasses, 10, 1e-12)
    closeTo(steps.oneSunTemperatureKelvin, 6.17e-8, 0.005)
    closeTo(steps.temperatureKelvin, steps.oneSunTemperatureKelvin / 10, 1e-12)
    closeTo(steps.temperatureOverBackground, steps.temperatureKelvin / 2.725, 1e-12)
    closeTo(steps.temperatureOverBackground, 2.264e-9, 0.005)
  })

  it('work the lifetime as the 1-Sun value times the cube of the mass in Suns', () => {
    const steps = hawkingSteps(10 * SUN_MASS_KG)
    closeTo(steps.massCubed, 1000, 1e-12)
    closeTo(steps.oneSunLifetimeYears, 2.1e67, 0.005)
    closeTo(steps.lifetimeYears, steps.oneSunLifetimeYears * 1000, 1e-12)
    closeTo(steps.lifetimeOverUniverseAge, steps.lifetimeYears / 13.8e9, 1e-12)
  })

  it('show that ten times the mass takes exactly 1,000 times as long, at every mass', () => {
    for (const m of GRID) closeTo(hawkingSteps(m).tenTimesMassRatio, 1000, 1e-12)
  })

  it('throw a RangeError for a mass that is not positive and finite', () => {
    for (const bad of [0, -1, NaN, Infinity]) expect(() => hawkingSteps(bad)).toThrow(RangeError)
  })
})

describe('bad inputs and determinism', () => {
  it('throws a RangeError for a non-positive, NaN, infinite or out-of-range mass', () => {
    for (const bad of [0, -1, NaN, Infinity]) {
      expect(() => hawkingTemperatureKelvin(bad)).toThrow(RangeError)
      expect(() => lifetimeYears(bad)).toThrow(RangeError)
      expect(() => massDirection(bad)).toThrow(RangeError)
      expect(() => massForLifetimeKg(bad)).toThrow(RangeError)
    }
    for (const bad of [0, -1, NaN, Infinity, MIN_MASS_KG * 0.99, MAX_MASS_KG * 1.01]) {
      expect(() => runHawkingRadiationExperiment(bad)).toThrow(RangeError)
    }
  })

  it('gives the same result for the same inputs', () => {
    for (const p of HAWKING_PRESETS) {
      expect(runHawkingRadiationExperiment(p.massKg)).toEqual(runHawkingRadiationExperiment(p.massKg))
    }
  })

  it('uses no wall-clock time or randomness, so playback speed cannot change a result (CLAUDE.md §11)', () => {
    expect(source).not.toMatch(/performance\.now|Date\.now|new Date|Math\.random|requestAnimationFrame|setTimeout/)
  })
})

describe('reuse (CLAUDE.md §8)', () => {
  it('imports only Experiment 1\'s black hole size module, the background\'s temperature and the Big Bang\'s universe age', () => {
    const importLines = source.split('\n').filter((line: string) => line.trim().startsWith('import'))
    const modules = importLines.map((line: string) => /from '\.\/([A-Za-z]+)'/.exec(line)![1]).sort()
    expect(modules).toEqual(['bigBangExperiment', 'blackHoleSizeExperiment', 'cosmicMicrowaveBackgroundExperiment'])
    const from = (name: string) => importLines.filter((line: string) => line.includes(`/${name}'`)).join(' ')
    expect(from('blackHoleSizeExperiment')).toContain('horizonRadiusKm')
    expect(from('blackHoleSizeExperiment')).toContain('OBJECT_PRESETS')
    expect(from('cosmicMicrowaveBackgroundExperiment')).toContain('CMB_TEMPERATURE_TODAY_KELVIN')
    expect(from('bigBangExperiment')).toContain('REAL_UNIVERSE_AGE_YEARS')
  })
})

describe('the fixed Part 1 run and the answers to the three predictions (audit update)', () => {
  it('Part 1 runs a black hole of 10 Suns', () => {
    expect(PART_ONE_MASS_KG).toBe(10 * SUN_MASS_KG)
  })
  it('the smaller black hole (1 Sun) is the hotter one: 6.17e-8 K against 6.17e-9 K', () => {
    expect(hotAnswer()).toBe('small')
    closeTo(hawkingTemperatureKelvin(SUN_MASS_KG) / hawkingTemperatureKelvin(PART_ONE_MASS_KG), 10, 1e-9)
  })
  it('the 10-Suns black hole is gaining mass, because it is colder than the background', () => {
    expect(directionAnswer()).toBe('gaining')
    expect(hawkingTemperatureKelvin(PART_ONE_MASS_KG)).toBeLessThan(BACKGROUND_KELVIN)
  })
  it('ten times the mass takes exactly 1,000 times as long, and the nearest answer is "thousand"', () => {
    closeTo(tenfoldLifetimeRatio(), 1000, 1e-9)
    expect(longerAnswer()).toBe('thousand')
  })
  it('the three answers are the module\'s, whatever the learner guessed: the tutor marks each guess against them', () => {
    expect(markGuesses({ hot: 'small', direction: 'gaining', longer: 'thousand' })).toEqual({ hot: true, direction: true, longer: true })
    expect(markGuesses({ hot: 'big', direction: 'losing', longer: 'ten' })).toEqual({ hot: false, direction: false, longer: false })
    expect(markGuesses({ hot: 'same', direction: 'same', longer: 'hundred' })).toEqual({ hot: false, direction: false, longer: false })
  })
})

describe('where the white guess marks are drawn (audit update)', () => {
  it('a different guess gives a different marker, for each of the two guesses that have no size of their own', () => {
    expect(new Set(Object.values(HOT_MARKERS)).size).toBe(3)
    expect(new Set(Object.values(DIRECTION_MARKERS)).size).toBe(3)
    expect(HOT_MARKERS.big).toBe('ten-suns')
    expect(HOT_MARKERS.small).toBe('one-sun')
    expect(DIRECTION_MARKERS.gaining).toBe('grows')
  })
  it('the third guess has a lifetime of its own: 10, 100 or 1,000 times the 1-Sun lifetime, in increasing order', () => {
    const marks = (['ten', 'hundred', 'thousand'] as const).map(longerMark)
    expect(marks.map((m) => m.factor)).toEqual([10, 100, 1000])
    closeTo(marks[0].lifetimeYears, LIFETIME_OF_ONE_SUN_YEARS * 10, 1e-12)
    expect(marks[0].log10Years).toBeLessThan(marks[1].log10Years)
    expect(marks[1].log10Years).toBeLessThan(marks[2].log10Years)
  })
  it('only the "1,000 times" guess ends on the real 10-Suns lifetime; the other two end short of it', () => {
    const real = lifetimeYears(PART_ONE_MASS_KG)
    closeTo(longerMark('thousand').lifetimeYears, real, 1e-9)
    expect(longerMark('ten').lifetimeYears).toBeLessThan(real)
    expect(longerMark('hundred').lifetimeYears).toBeLessThan(real)
    closeTo(longerMark('hundred').realLifetimeYears, real, 1e-12)
  })
  it('the marks never change the real result: running the experiment before and after gives the same numbers', () => {
    const before = runHawkingRadiationExperiment(PART_ONE_MASS_KG)
    longerMark('ten')
    markGuesses({ hot: 'big', direction: 'losing', longer: 'ten' })
    expect(runHawkingRadiationExperiment(PART_ONE_MASS_KG)).toEqual(before)
  })
  it('M87* and Sagittarius A* are hundreds of quadrillions and billions of times colder than the background', () => {
    closeTo(coldnessAgainstBackground(byId('m87-star')), BACKGROUND_KELVIN / temperatureCheck(byId('m87-star')), 1e-9)
    expect(coldnessAgainstBackground(byId('m87-star'))).toBeGreaterThan(1e17)
    expect(coldnessAgainstBackground(byId('sgr-a-star'))).toBeGreaterThan(1e14)
    expect(coldnessAgainstBackground(byId('m87-star'))).toBeGreaterThan(coldnessAgainstBackground(byId('sgr-a-star')))
  })
})

describe('the check-up against published values (audit update)', () => {
  const rows = Object.fromEntries(checkUp().map((r) => [r.id, r]))
  it('the page\'s 1-Sun temperature is less than NASA\'s round 1e-7 K (ratio 0.617) and less than Hawking\'s rounded 1e-6 K (ratio 0.0617)', () => {
    expect(rows.temperatureNasa.reading).toBe('less')
    closeTo(rows.temperatureNasa.ratio, 0.617, 1e-3)
    expect(rows.temperatureHawking1974.reading).toBe('less')
    closeTo(rows.temperatureHawking1974.ratio, 0.0617, 1e-3)
  })
  it('the 1-Sun lifetime is far longer than the age of the universe (the letter says "much longer")', () => {
    expect(rows.lifetimeAgainstUniverse.reading).toBe('more')
    expect(rows.lifetimeAgainstUniverse.ratio).toBeGreaterThan(1e50)
  })
  it('the mass evaporating about now (1.7e11 kg) is less than Hawking\'s round 1e12 kg, within a factor of six', () => {
    expect(rows.evaporatingNowMass.reading).toBe('less')
    expect(rows.evaporatingNowMass.ratio).toBeGreaterThan(1 / 6)
    expect(rows.evaporatingNowMass.ratio).toBeLessThan(1)
  })
  it('each row\'s ratio is the page value over the published value', () => {
    for (const r of checkUp()) closeTo(r.ratio, r.page / r.published, 1e-12)
  })
})

describe('the comparison with Page\'s 1976 calculation (added detail)', () => {
  it('Page\'s Eq. 27 agrees with itself: 8.66e-27 s per g^3 is 2.16e66 years per Sun^3', () => {
    closeTo((8.66e-27 * (SUN_MASS_KG * 1000) ** 3) / (365.25 * 86_400), PAGE_1976_LIFETIME_OF_ONE_SUN_YEARS, 5e-3)
  })
  it('the page\'s 1-Sun time is about 9.7 times Page\'s, and the ratio is the two times divided', () => {
    closeTo(lifetimeRatioToPage(), 9.7, 1e-2)
    closeTo(lifetimeRatioToPage(), lifetimeYears(SUN_MASS_KG) / 2.16e66, 1e-12)
    expect(lifetimeRatioToPage()).toBeGreaterThan(5)
    expect(lifetimeRatioToPage()).toBeLessThan(15)
  })
  it('both times follow the cube law, so ten times the mass is 1,000 times the time in either', () => {
    closeTo(lifetimeYears(10 * SUN_MASS_KG) / lifetimeYears(SUN_MASS_KG), 1000, 1e-9)
    closeTo(lifetimeRatioToPage(), lifetimeYears(10 * SUN_MASS_KG) / (1000 * PAGE_1976_LIFETIME_OF_ONE_SUN_YEARS), 1e-9)
  })
  it('Page\'s "evaporating now" mass is 5e11 kg, about 2.9 times the page\'s 1.73e11 kg', () => {
    expect(PAGE_1976_EVAPORATED_BY_NOW_MASS_KG).toBe(5e11)
    closeTo(evaporatingNowMassRatioToPage(), 2.89, 1e-2)
    expect(PAGE_1976_EVAPORATED_BY_NOW_MASS_KG).toBeGreaterThan(massForLifetimeKg(REAL_UNIVERSE_AGE_YEARS))
  })
  it('Page\'s lifetime is shorter than the page\'s for 1 Sun', () => {
    expect(PAGE_1976_LIFETIME_OF_ONE_SUN_YEARS).toBeLessThan(lifetimeYears(SUN_MASS_KG))
  })
  it('the page\'s "evaporating now" mass lies inside the 2026 reionization paper\'s mass range (3.2e13 g to 5e14 g, as kilograms)', () => {
    expect(YIN_2026_LIMITS_MASS_RANGE_KG).toEqual({ low: 3.2e10, high: 5e11 })
    expect(evaporatingNowInsideYinRange()).toBe(true)
    const m = massForLifetimeKg(UNIVERSE_AGE_YEARS)
    expect(m).toBeGreaterThan(3.2e10)
    expect(m).toBeLessThan(5e11)
  })
})

describe('field guide numbers (Step 10, 2026-12-18)', () => {
  it('the glow\'s wavelength scale is 8 pi squared, about 79, horizon radii whatever the mass', () => {
    for (const m of [1e12, 1e22, SUN_MASS_KG, 10 * SUN_MASS_KG, 6.5e9 * SUN_MASS_KG]) {
      expect(thermalWavelengthInHorizonRadii(m)).toBeCloseTo(8 * Math.PI ** 2, 9)
    }
    expect(8 * Math.PI ** 2).toBeCloseTo(78.96, 2)
  })

  it('it equals h c / (k T) from the page\'s own temperature, and the horizon radius agrees with Black Holes 1', () => {
    const m = SUN_MASS_KG
    const h = 2 * Math.PI * 1.054571817e-34
    expect(thermalWavelengthMeters(m)).toBeCloseTo((h * 299_792_458) / (1.380649e-23 * hawkingTemperatureKelvin(m)), -2)
    // Black Holes 1 works from G in kiloparsec units, so the two agree to about three parts in a hundred thousand, not to the last digit.
    expect(Math.abs(horizonRadiusMeters(m) / 1000 / horizonRadiusKm(m / SUN_MASS_KG) - 1)).toBeLessThan(1e-4)
  })

  it('a 10-Sun black hole\'s glow has a wavelength of about 2,300 km (radio) and a mountain-sized one\'s is far shorter than any X-ray (gamma rays)', () => {
    const ten = thermalWavelengthMeters(10 * SUN_MASS_KG)
    expect(ten).toBeGreaterThan(2.2e6)
    expect(ten).toBeLessThan(2.5e6)
    expect(glowBandOf(ten)).toBe('radio')
    expect(glowBandOf(thermalWavelengthMeters(1e12))).toBe('gamma-ray')
    expect(thermalWavelengthMeters(1e12)).toBeLessThan(3e-11)
  })

  it('the mass that would glow green is about 5 x 10^18 kg, and the inverse round-trips', () => {
    const m = greenGlowMassKg()
    expect(m).toBeGreaterThan(4e18)
    expect(m).toBeLessThan(6e18)
    expect(thermalWavelengthMeters(m)).toBeCloseTo(GREEN_LIGHT_METERS, 15)
    expect(massForThermalWavelengthKg(thermalWavelengthMeters(1e30))).toBeCloseTo(1e30, -20)
    expect(() => massForThermalWavelengthKg(0)).toThrow(RangeError)
    expect(m).toBeLessThan(balanceMassKg())
  })

  it('the kinds of light follow NASA\'s visible (380 to 700 nm) and X-ray (0.03 to 3 nm) ranges and the page\'s other edges', () => {
    expect(glowBandOf(550e-9)).toBe('visible')
    expect(glowBandOf(380e-9)).toBe('visible')
    expect(glowBandOf(700e-9)).toBe('visible')
    expect(glowBandOf(1e-3)).toBe('microwave')
    expect(glowBandOf(2)).toBe('radio')
    expect(glowBandOf(1e-6)).toBe('infrared')
    expect(glowBandOf(1e-9)).toBe('x-ray')
    expect(glowBandOf(5e-9)).toBe('between-x-ray-and-ultraviolet')
    expect(glowBandOf(100e-9)).toBe('ultraviolet')
    expect(() => glowBandOf(0)).toThrow(RangeError)
  })

  it('the rows follow the page\'s presets, and the trial slider matches them and refuses positions outside its range', () => {
    const rows = glowRows()
    expect(rows.map((r) => r.preset.id)).toEqual(['mountain', 'balance', 'sun', 'ten-suns', 'sgr-a-star', 'm87-star'])
    const t = trialGlow(Math.log10(1e12))
    expect(t.wavelengthMeters).toBeCloseTo(rows[0].wavelengthMeters, 20)
    expect(t.direction).toBe('loses')
    expect(trialGlow(Math.log10(10 * SUN_MASS_KG)).direction).toBe('gains')
    expect(GLOW_SLIDER.minExponent).toBeCloseTo(11, 9)
    expect(() => trialGlow(10)).toThrow(RangeError)
    expect(() => trialGlow(42)).toThrow(RangeError)
  })
})

describe('the power and the Earth-mass black hole (Step 10, 2026-12-18)', () => {
  it('the power from the lifetime\'s own formula equals a glowing body\'s power over the horizon\'s area (two independent routes)', () => {
    for (const m of [1e11, 1e12, 1e20, SUN_MASS_KG, 10 * SUN_MASS_KG]) {
      expect(hawkingPowerByStefanBoltzmannWatts(m) / hawkingPowerWatts(m)).toBeCloseTo(1, 9)
    }
  })

  it('the power falls as one over the mass squared, and a 1,000-billion-kilogram black hole radiates about 360 million watts', () => {
    expect(hawkingPowerWatts(2e12) / hawkingPowerWatts(1e12)).toBeCloseTo(0.25, 12)
    expect(hawkingPowerWatts(1e12)).toBeGreaterThan(3.4e8)
    expect(hawkingPowerWatts(1e12)).toBeLessThan(3.8e8)
    expect(() => hawkingPowerWatts(0)).toThrow(RangeError)
  })

  it('the power is the mass lost per second times c squared, consistent with the lifetime: P x t = M c^2', () => {
    const m = 1e12
    const seconds = lifetimeYears(m) * 365.25 * 86_400
    expect((hawkingPowerWatts(m) * seconds) / (m * 299_792_458 ** 2)).toBeCloseTo(1 / 3, 9)
  })

  it('a black hole with the mass of the Earth has a horizon about as wide as a dime, about 18 millimeters across', () => {
    expect(EARTH_MASS_KG).toBe(5.9722e24)
    expect(horizonDiameterMillimetersOfEarthMass()).toBeGreaterThan(17.5)
    expect(horizonDiameterMillimetersOfEarthMass()).toBeLessThan(18)
  })
})

describe('two reference lengths (Step 10, 2026-12-18)', () => {
  it('a light-year is about 9.46 x 10^15 m, and M87*\'s glow wavelength is a fraction of one', () => {
    expect(METERS_PER_LIGHT_YEAR).toBeCloseTo(9.4607e15, -11)
    const m87 = glowRows().find((r) => r.preset.id === 'm87-star')!
    expect(m87.wavelengthMeters / METERS_PER_LIGHT_YEAR).toBeGreaterThan(0.1)
    expect(m87.wavelengthMeters / METERS_PER_LIGHT_YEAR).toBeLessThan(0.2)
  })

  it('a black hole colder than the background has a glow wavelength longer than the background\'s roughly 1 mm: the balance mass is where they meet, within a factor of a few', () => {
    expect(CMB_WAVELENGTH_ESA_METERS).toBe(1e-3)
    const balance = glowRows().find((r) => r.preset.id === 'balance')!
    expect(balance.wavelengthMeters / CMB_WAVELENGTH_ESA_METERS).toBeGreaterThan(1)
    expect(balance.wavelengthMeters / CMB_WAVELENGTH_ESA_METERS).toBeLessThan(10)
    expect(glowRows().find((r) => r.preset.id === 'sun')!.wavelengthMeters).toBeGreaterThan(CMB_WAVELENGTH_ESA_METERS)
    expect(glowRows().find((r) => r.preset.id === 'mountain')!.wavelengthMeters).toBeLessThan(CMB_WAVELENGTH_ESA_METERS)
  })
})
