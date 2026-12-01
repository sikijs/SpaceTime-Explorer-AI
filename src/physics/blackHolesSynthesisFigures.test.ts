import { describe, expect, it } from 'vitest'
import source from './blackHolesSynthesisFigures.ts?raw'
import { blackHolesSynthesisFigures } from './blackHolesSynthesisFigures'

// The closing section's figures are the earlier experiments' own: each is checked against the number the learner saw on that experiment's page (the rounded
// values the group's chapter summaries state), and the module is checked to define none itself.
const f = blackHolesSynthesisFigures()
const near = (actual: number, expected: number, relative: number) => expect(Math.abs(actual - expected) / expected).toBeLessThan(relative)

describe('the figures match what the earlier experiments showed', () => {
  it('Black Holes 1: about 3 km a Sun; the Sun about 236,000 times, Earth about 720 million, a neutron star about 3 times too big', () => {
    near(f.size.horizonKmPerSun, 2.95, 0.01)
    near(f.size.sunTimesTooBig, 236_000, 0.01)
    near(f.size.earthTimesTooBig, 720_000_000, 0.01)
    near(f.size.neutronStarTimesTooBig, 3, 0.05)
  })
  it('Black Holes 3 and 4: the last safe orbit at 3, light circling at 1.5, the critical aim about 2.6 horizon radii', () => {
    expect(f.rulers.lastSafeOrbitRadii).toBe(3)
    expect(f.rulers.photonSphereRadii).toBe(1.5)
    near(f.rulers.criticalAimRadii, 2.6, 0.01)
  })
  it('Black Holes 8: at spin 0.9 the safe orbits are at 1.16 and 4.36 (3 with no spin), and 15.6, 5.7 and 3.9 percent are released', () => {
    expect(f.spin.spin).toBe(0.9)
    near(f.spin.withSpinRadii, 1.16, 0.01)
    near(f.spin.againstSpinRadii, 4.36, 0.01)
    near(f.spin.noSpinRadii, 3, 1e-9)
    near(f.spin.energyWithSpin, 0.156, 0.01)
    near(f.spin.energyNoSpin, 0.057, 0.01)
    near(f.spin.energyAgainstSpin, 0.039, 0.02)
  })
  it('Black Holes 9: 1.44 Suns, then neutrons up to 2, and nothing known holds a core up above 3', () => {
    expect(f.formation).toEqual({ chandrasekhar: 1.44, neutronStarTop: 2, neutronStarUnknownTop: 3 })
  })
  it('Black Holes 10: about 6 × 10⁻⁸ K for 1 Sun, a 2.725 K background, about 2 × 10⁶⁷ years against about 1.4 × 10¹⁰', () => {
    near(f.hawking.oneSunKelvin, 6.17e-8, 0.01)
    expect(f.hawking.backgroundKelvin).toBe(2.725)
    near(f.hawking.oneSunLifetimeYears, 2.1e67, 0.01)
    near(f.hawking.universeAgeYears, 1.4e10, 0.02)
  })
  it('Black Holes 11: 3C 273 at 4 trillion Suns, about 160 times the Milky Way, 5.7 to about 42 percent against 0.71, about 1 part in 5.2 million', () => {
    expect(f.quasar.luminositySolar).toBe(4e12)
    near(f.quasar.timesMilkyWay, 160, 0.02)
    near(f.quasar.shareNoSpin, 0.057, 0.01)
    near(f.quasar.shareCeiling, 0.42, 0.02)
    expect(f.quasar.shareFusion).toBe(0.0071)
    near(f.quasar.widthRatio, 5.2e6, 0.01)
  })
})

describe('the module defines no figure of its own', () => {
  it('has only imports from the earlier experiments and no numeric constant of its own', () => {
    const imports = [...source.matchAll(/from '(\.\/[A-Za-z]+)'/g)].map((m) => m[1]).sort()
    expect(imports).toEqual([
      './blackHoleFormationExperiment',
      './blackHoleSizeExperiment',
      './hawkingRadiationExperiment',
      './lightNearBlackHoleExperiment',
      './orbitsNearBlackHoleExperiment',
      './quasarBrightness',
      './spinningBlackHoleExperiment',
    ])
    const body = source.replace(/\/\/.*$/gm, '')
    expect(body).not.toMatch(/(?:const|let)\s+\w+\s*=\s*[-\d.]+(?:e[-+]?\d+)?\s*$/m)
    // The only numeric literals are 0 (no spin) and 1 (one Sun, for the horizon per Sun).
    const literals = (body.match(/(?<![\w.'])\d+(?:\.\d+)?(?![\w'])/g) ?? []).filter((n) => !['0', '1'].includes(n))
    expect(literals).toEqual([])
  })
})
