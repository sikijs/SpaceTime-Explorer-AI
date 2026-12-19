import { describe, it, expect } from 'vitest'
import { lorentzTransform } from './lorentzTransform'
import { timeDilationFactorFor } from './movingClockExperiment'
import {
  AGREEMENT_TOLERANCE,
  ELECTRON_REST_ENERGY_MEV,
  HELIUM4_BINDING_ENERGY_MEV,
  HELIUM4_NUCLEUS_REST_ENERGY_MEV,
  COSMICOPIA_SUN_MASS_LOSS_KG_PER_SECOND,
  NASA_SUN_MASS_CONVERSION_KG_PER_SECOND,
  RHIC_GOLD_ION_SPEED_FRACTION,
  STAR_COLLISION_ENERGY_GEV_PER_NUCLEON_PAIR,
  STAR_LIGHT_COLLISION_PAIR_COUNT,
  LHC_PROTON_ENERGY_MEV,
  NEUTRON_REST_ENERGY_MEV,
  PAIR_CREATION_THRESHOLD,
  PROTON_REST_ENERGY_MEV,
  SECTION_A_PASSING_SPEED,
  SECTION_A_SPEED,
  SECTION_B_PASSING_SPEED,
  SECTION_C_PASSING_SPEED,
  SECTION_C_SPEED,
  CODATA_ALPHA_MEV,
  CODATA_ELECTRON_MEV,
  HELIUM_ROUNDING_TOLERANCE_MEV,
  heliumBindingEnergyFromCodata,
  heliumCheckUp,
  reactionCheckUpRows,
  reactionGuessMarker,
  makeReading,
  passingSystemMassGuessMarker,
  passingSystemMassOf,
  realPassingSystemMassAnswerFor,
  realReactionAnswerFor,
  sunMassLossFraction,
  SECTION_B_SPEED,
  SOLAR_LUMINOSITY_WATTS,
  SPEED_OF_LIGHT_METERS_PER_SECOND,
  agreedQuantities,
  checkUpRows,
  collisionCheckUpRows,
  collisionGuessMarker,
  everydayTotalGuessMarker,
  realEverydayTotalAnswerFor,
  everydayCollisionExtraMassKg,
  guessMarkerFor,
  kineticEnergy,
  realAnswerFor,
  realCollisionAnswerFor,
  leftMovingParticleReading,
  lightReading,
  newtonKineticEnergy,
  particleReading,
  readingFor,
  runCollisionExperiment,
  runInvariantExperiment,
  runReactionExperiment,
  speedDeficit,
  speedFromEnergy,
  systemMassOf,
  totalsOf,
  ELECTRON_VOLT_JOULES,
  PROTON_MASS_KG,
  CERN_STEP_ANTIPROTONS,
  CERN_ANTIMATTER_FACTORY,
  LHC_COLLISION_ENERGY_TEV,
  megaElectronVoltsToJoules,
  restEnergyJoules,
  massEquivalentKg,
  protonPairAnnihilationJoules,
  antiprotonsRestEnergyJoules,
  antimatterFactoryYearDelivered,
  lampSeconds,
  heliumReleaseFraction,
  releaseFraction,
  energyReleasedJoules,
  GUIDE_MASS_BUTTONS,
  GUIDE_MASS_SLIDER,
  guideMassKg,
  energyMarks,
} from './energyMomentum'
import type { EnergyMomentumReading, ReactionKind, ReactionPiece } from './energyMomentum'

const PARTICLE_SPEEDS = [0, 0.01, 0.1, 0.3, 0.5, 0.6, 0.8, 0.9, 0.99]
const OBSERVER_SPEEDS = [-0.99, -0.9, -0.6, -0.3, 0, 0.3, 0.6, 0.9, 0.99]
const PRESET_COLLISION_SPEEDS = [0.3, 0.6, 0.8, 0.9]

// A relative tolerance for sums of energies and momenta, which can be large for fast observers.
function close(a: number, b: number, scale = 1) {
  expect(Math.abs(a - b)).toBeLessThanOrEqual(1e-11 * Math.max(1, Math.abs(scale)))
}

function totalsOfPieces(pieces: ReactionPiece[]) {
  return totalsOf(pieces.map((p) => p.reading))
}

const REACTIONS: { kind: ReactionKind; parameters: number[] }[] = [
  { kind: 'annihilation', parameters: [0, 0.6, 0.9] },
  { kind: 'pair-creation', parameters: [0.5, 1, 2, 5] },
  { kind: 'helium-binding', parameters: [0] },
]

describe('Energy, momentum and mass physics (Spacetime Geometry, Experiment 5)', () => {
  it('1. matches the hand-calculated table for one particle in the lab', () => {
    const expected = [
      { v: 0, e: 1, p: 0 },
      { v: 0.3, e: 1.0482848367, p: 0.3144854510 },
      { v: 0.6, e: 1.25, p: 0.75 },
      { v: 0.8, e: 5 / 3, p: 4 / 3 },
      { v: 0.9, e: 2.2941573387, p: 2.0647416048 },
      { v: 0.99, e: 7.0888120501, p: 7.0179239296 },
    ]
    for (const { v, e, p } of expected) {
      const reading = particleReading(v)
      expect(reading.energy).toBeCloseTo(e, 9)
      expect(reading.momentumTimesC).toBeCloseTo(p, 9)
      expect(reading.speed).toBeCloseTo(v, 12)
    }
  })

  it('2. E² − (pc)² is 1 for every observer, every particle speed and every passing speed', () => {
    for (const v of PARTICLE_SPEEDS) {
      const lab = particleReading(v)
      expect(lab.invariant).toBeCloseTo(1, 9)
      for (const u of OBSERVER_SPEEDS) {
        const seen = readingFor(u, lab)
        const scale = seen.energy * seen.energy + seen.momentumTimesC * seen.momentumTimesC
        expect(Math.abs(seen.energy * seen.energy - seen.momentumTimesC * seen.momentumTimesC - 1)).toBeLessThanOrEqual(1e-11 * scale)
      }
    }
  })

  it('3. the transformation is the same one as for time and position', () => {
    for (const v of PARTICLE_SPEEDS) {
      for (const u of OBSERVER_SPEEDS) {
        const lab = particleReading(v)
        const direct = lorentzTransform({ time: lab.energy, position: lab.momentumTimesC }, u)
        const seen = readingFor(u, lab)
        expect(seen.energy).toBe(direct.time)
        expect(seen.momentumTimesC).toBe(direct.position)
      }
    }
  })

  it('4. the speed another observer measures is (v − u) ÷ (1 − uv), always below 1; the own observer finds E = 1 and p = 0', () => {
    for (const v of PARTICLE_SPEEDS) {
      for (const u of OBSERVER_SPEEDS) {
        const seen = readingFor(u, particleReading(v))
        expect(seen.speed).toBeCloseTo((v - u) / (1 - u * v), 9)
        expect(Math.abs(seen.speed)).toBeLessThan(1)
      }
      const own = runInvariantExperiment('particle', v, 0).own!
      expect(own.energy).toBeCloseTo(1, 12)
      expect(own.momentumTimesC).toBeCloseTo(0, 12)
    }
    // The example in the introduction: v = 0.6, u = 0.3 gives 0.366, not 0.3.
    expect(readingFor(0.3, particleReading(0.6)).speed).toBeCloseTo(0.3 / 0.82, 12)
  })

  it('4b. the example for v = 0.6 and u = 0.3 matches the specification', () => {
    const seen = readingFor(0.3, particleReading(0.6))
    expect(seen.energy).toBeCloseTo(1.0744919576, 9)
    expect(seen.momentumTimesC).toBeCloseTo(0.3931068138, 9)
  })

  it('5. light: no mass, speed 1 for every observer, energy shifted by √((1 − u) ÷ (1 + u)), and no rest frame', () => {
    for (const u of OBSERVER_SPEEDS) {
      const right = readingFor(u, lightReading(1))
      const left = readingFor(u, lightReading(-1))
      expect(Math.abs(right.invariant)).toBeLessThan(1e-9)
      expect(Math.abs(left.invariant)).toBeLessThan(1e-9)
      expect(right.speed).toBeCloseTo(1, 9)
      expect(left.speed).toBeCloseTo(-1, 9)
      expect(right.energy).toBeCloseTo(Math.sqrt((1 - u) / (1 + u)), 9)
      expect(left.energy).toBeCloseTo(Math.sqrt((1 + u) / (1 - u)), 9)
    }
    const result = runInvariantExperiment('light', 0, 0.6)
    expect(result.own).toBeNull()
    expect(result.kineticEnergy).toBeNull()
    expect(result.passing.energy).toBeCloseTo(0.5, 12)
  })

  it('6. kinetic energy: matches 1 ÷ D − 1, is stable at small speeds, exceeds Newton, and grows without bound', () => {
    for (const v of [0.1, 0.3, 0.6, 0.9, 0.99]) {
      expect(kineticEnergy(v)).toBeCloseTo(1 / timeDilationFactorFor(v) - 1, 10)
      expect(kineticEnergy(v)).toBeGreaterThan(newtonKineticEnergy(v))
    }
    // The stable form agrees with ½v² at small speeds, where 1 ÷ D − 1 would lose its accuracy.
    for (const v of [1e-3, 1e-5, 1e-7]) {
      expect(kineticEnergy(v) / newtonKineticEnergy(v)).toBeCloseTo(1, 5)
    }
    expect(kineticEnergy(0)).toBe(0)
    expect(kineticEnergy(0.999)).toBeGreaterThan(20)
    expect(kineticEnergy(0.99999)).toBeGreaterThan(200)
    // The ratio to Newton's value is strictly increasing with speed.
    const speeds = [0.1, 0.3, 0.5, 0.6, 0.8, 0.9, 0.99, 0.999]
    const ratios = speeds.map((v) => kineticEnergy(v) / newtonKineticEnergy(v))
    for (let i = 1; i < ratios.length; i++) expect(ratios[i]).toBeGreaterThan(ratios[i - 1])
    // The table in the specification: ratios 1.07, 1.39, 2.08, 3.20 and 12.4 at 0.3c, 0.6c, 0.8c, 0.9c and 0.99c.
    const table = [
      [0.3, 1.07],
      [0.6, 1.39],
      [0.8, 2.08],
      [0.9, 3.2],
      [0.99, 12.4],
    ]
    for (const [v, ratio] of table) expect(Math.abs(kineticEnergy(v) / newtonKineticEnergy(v) - ratio)).toBeLessThan(0.05)
    // The tutor's example: from 0.99c to 0.999c the kinetic energy rises from 6.09 to 21.4 rest energies.
    expect(kineticEnergy(0.99)).toBeCloseTo(6.0888, 3)
    expect(kineticEnergy(0.999)).toBeCloseTo(21.3663, 3)
  })

  it('7. collision in the lab frame: total momentum zero, the lump at rest and heavier than 2m', () => {
    for (const v of [0, ...PRESET_COLLISION_SPEEDS, 0.99]) {
      const result = runCollisionExperiment(v, 0)
      expect(totalsOf(result.labBefore).momentumTimesC).toBe(0)
      expect(result.labAfter.momentumTimesC).toBe(0)
      expect(result.labAfter.speed).toBe(0)
      const expectedMass = 2 / timeDilationFactorFor(v)
      expect(result.lumpMass).toBeCloseTo(expectedMass, 12)
      if (v > 0) expect(result.lumpMass).toBeGreaterThan(2)
      // The extra mass is the total kinetic energy of the two particles.
      expect(result.extraMass).toBeCloseTo(2 * kineticEnergy(v), 10)
    }
    expect(runCollisionExperiment(1e-4, 0).lumpMass - 2).toBeLessThan(1e-7)
    // The table: 2.097, 2.500, 3.333, 4.588 times m at 0.3c, 0.6c, 0.8c and 0.9c.
    const masses = [2.0966, 2.5, 3.3333, 4.5883]
    PRESET_COLLISION_SPEEDS.forEach((v, i) => expect(runCollisionExperiment(v, 0).lumpMass).toBeCloseTo(masses[i], 3))
  })

  it('8. collision as a passing observer: total energy and total momentum before equal after, and the mass is the same', () => {
    for (const v of PRESET_COLLISION_SPEEDS) {
      for (const u of OBSERVER_SPEEDS) {
        const result = runCollisionExperiment(v, u)
        const before = totalsOf(result.passingBefore)
        const scale = before.energy
        close(before.energy, result.passingAfter.energy, scale)
        close(before.momentumTimesC, result.passingAfter.momentumTimesC, scale)
        close(systemMassOf(result.passingBefore), result.lumpMass, scale)
        close(systemMassOf([result.passingAfter]), result.lumpMass, scale)
      }
    }
  })

  it('9. the conservation in test 8 is checked independently of how the module builds the lump', () => {
    for (const v of PRESET_COLLISION_SPEEDS) {
      for (const u of OBSERVER_SPEEDS) {
        const factor = timeDilationFactorFor(v)
        const mass = 2 / factor
        const speedFactor = timeDilationFactorFor(u)
        // The lump, built here: at rest in the lab with energy M, then transformed by hand.
        const lumpEnergy = mass / speedFactor
        const lumpMomentum = (-u * mass) / speedFactor
        // Each particle, built here from E = 1 ÷ D and p × c = ± v ÷ D, then transformed by hand.
        const energyOf = (sign: number) => (1 / factor - u * ((sign * v) / factor)) / speedFactor
        const momentumOf = (sign: number) => ((sign * v) / factor - u / factor) / speedFactor
        const result = runCollisionExperiment(v, u)
        close(energyOf(1) + energyOf(-1), lumpEnergy, lumpEnergy)
        close(momentumOf(1) + momentumOf(-1), lumpMomentum, lumpEnergy)
        close(result.passingAfter.energy, lumpEnergy, lumpEnergy)
        close(result.passingAfter.momentumTimesC, lumpMomentum, lumpEnergy)
        close(totalsOf(result.passingBefore).energy, lumpEnergy, lumpEnergy)
      }
    }
  })

  it('10. the everyday momentum m·v is not conserved for the passing observer, but nearly is at small speeds', () => {
    const result = runCollisionExperiment(0.6, 0.3)
    expect(result.newtonMomentumBefore).toBeCloseTo(-0.3968582, 6)
    expect(result.newtonMomentumAfter).toBeCloseTo(-0.6, 12)
    expect(Math.abs(result.newtonMomentumBefore - result.newtonMomentumAfter)).toBeGreaterThan(0.2)
    const small = runCollisionExperiment(0.01, 0.005)
    expect(Math.abs(small.newtonMomentumBefore - small.newtonMomentumAfter)).toBeLessThan(1e-3)
    const same = runCollisionExperiment(0.6, 0)
    expect(same.newtonMomentumBefore).toBeCloseTo(same.newtonMomentumAfter, 12)
    // The relativistic momentum is conserved in the same case (test 8).
    const totals = totalsOf(result.passingBefore)
    expect(totals.momentumTimesC).toBeCloseTo(result.passingAfter.momentumTimesC, 12)
  })

  it('11. two 1-kilogram lumps at 100 m/s each gain 1.11 × 10⁻¹³ kg', () => {
    const extra = everydayCollisionExtraMassKg(1, 100)
    expect(extra).toBeCloseTo(1.11e-13, 15)
    // The total energy of motion, 2 × ½ × 1 × 100² = 10,000 J, divided by c².
    expect(extra).toBeCloseTo(10_000 / (SPEED_OF_LIGHT_METERS_PER_SECOND * SPEED_OF_LIGHT_METERS_PER_SECOND), 17)
  })

  it('12. the real-world numbers of the tutor: a 6.5 TeV proton', () => {
    const energyInRestEnergies = 6.5e6 / PROTON_REST_ENERGY_MEV
    expect(energyInRestEnergies).toBeCloseTo(6927.63, 1)
    expect(speedFromEnergy(energyInRestEnergies)).toBeLessThan(1)
    expect(speedDeficit(energyInRestEnergies) / 1.04e-8).toBeCloseTo(1, 2)
    expect(speedFromEnergy(3)).toBeCloseTo(Math.sqrt(8 / 9), 12)
    expect(speedFromEnergy(1)).toBe(0)
    // The electron's rest energy, as a named constant: the PET scan's photon energy.
    expect(ELECTRON_REST_ENERGY_MEV).toBeCloseTo(0.511, 3)
  })

  it('13. out-of-range inputs throw RangeError', () => {
    for (const bad of [-0.1, 1, 1.5, NaN, Infinity]) {
      expect(() => particleReading(bad)).toThrow(RangeError)
      expect(() => kineticEnergy(bad)).toThrow(RangeError)
      expect(() => runCollisionExperiment(bad, 0)).toThrow(RangeError)
      expect(() => runReactionExperiment('annihilation', bad, 0)).toThrow(RangeError)
    }
    for (const bad of [1, -1, 1.5, NaN]) {
      expect(() => readingFor(bad, particleReading(0.5))).toThrow(RangeError)
      expect(() => runInvariantExperiment('light', 0, bad)).toThrow(RangeError)
      expect(() => runCollisionExperiment(0.5, bad)).toThrow(RangeError)
      expect(() => runReactionExperiment('helium-binding', 0, bad)).toThrow(RangeError)
    }
    expect(() => speedFromEnergy(0.5)).toThrow(RangeError)
    expect(() => runReactionExperiment('pair-creation', 0, 0)).toThrow(RangeError)
    expect(() => runReactionExperiment('pair-creation', -1, 0)).toThrow(RangeError)
    expect(() => runReactionExperiment('pair-creation', NaN, 0)).toThrow(RangeError)
  })

  it('14. the results are a pure function of the inputs', () => {
    expect(runInvariantExperiment('particle', 0.6, 0.3)).toEqual(runInvariantExperiment('particle', 0.6, 0.3))
    expect(runCollisionExperiment(0.6, 0.3)).toEqual(runCollisionExperiment(0.6, 0.3))
    expect(runReactionExperiment('pair-creation', 2, 0.3)).toEqual(runReactionExperiment('pair-creation', 2, 0.3))
  })

  it('15. the system mass is the same before and after, for the lab and for a passing observer', () => {
    for (const v of PRESET_COLLISION_SPEEDS) {
      for (const u of OBSERVER_SPEEDS) {
        const result = runCollisionExperiment(v, u)
        close(result.systemMass, result.lumpMass)
        close(systemMassOf(result.passingBefore), result.systemMass, result.systemMass * 10)
      }
    }
    // The pieces' masses added are not the system's mass.
    expect(runCollisionExperiment(0.6, 0).systemMass).toBeCloseTo(2.5, 12)
    for (const { kind, parameters } of REACTIONS) {
      for (const parameter of parameters) {
        for (const u of OBSERVER_SPEEDS) {
          const result = runReactionExperiment(kind, parameter, u)
          const scale = totalsOfPieces(result.passingBefore).energy
          close(result.systemMassBefore, result.systemMassAfter, result.systemMassBefore)
          close(systemMassOf(result.passingBefore.map((p) => p.reading)), result.systemMassBefore, scale)
          close(systemMassOf(result.passingAfter.map((p) => p.reading)), result.systemMassBefore, scale)
        }
      }
    }
  })

  it('16. annihilation: two photons with the particles\' energy, all the rest mass gone, conserved for every observer', () => {
    for (const v of [0, 0.6, 0.9]) {
      const result = runReactionExperiment('annihilation', v, 0)
      const energy = 1 / timeDilationFactorFor(v)
      expect(result.labAfter).toHaveLength(2)
      expect(result.labAfter[0].reading.energy).toBeCloseTo(energy, 12)
      expect(result.labAfter[0].reading.momentumTimesC).toBeCloseTo(energy, 12)
      expect(result.labAfter[1].reading.momentumTimesC).toBeCloseTo(-energy, 12)
      expect(result.sumOfRestMassesBefore).toBe(2)
      expect(result.sumOfRestMassesAfter).toBe(0)
      expect(result.energyReleased).toBe(2)
      expect(result.created).toBe(true)
    }
    // At rest, each photon has one rest energy: 0.511 MeV for the electron and positron, the PET scan's photons.
    const atRest = runReactionExperiment('annihilation', 0, 0)
    expect(atRest.labAfter[0].reading.energy * ELECTRON_REST_ENERGY_MEV).toBeCloseTo(0.511, 3)
    // A passing observer finds the energies shifted by √((1 − u) ÷ (1 + u)) and its inverse; the example at u = 0.3.
    for (const u of OBSERVER_SPEEDS) {
      const result = runReactionExperiment('annihilation', 0, u)
      expect(result.passingAfter[0].reading.energy).toBeCloseTo(Math.sqrt((1 - u) / (1 + u)), 9)
      expect(result.passingAfter[1].reading.energy).toBeCloseTo(Math.sqrt((1 + u) / (1 - u)), 9)
    }
    const example = runReactionExperiment('annihilation', 0, 0.3)
    expect(example.passingAfter[0].reading.energy).toBeCloseTo(0.7338, 4)
    expect(example.passingAfter[1].reading.energy).toBeCloseTo(1.3628, 4)
    expect(totalsOfPieces(example.passingAfter).energy).toBeCloseTo(2 / timeDilationFactorFor(0.3), 12)
    expect(totalsOfPieces(example.passingAfter).momentumTimesC).toBeCloseTo((-2 * 0.3) / timeDilationFactorFor(0.3), 12)
  })

  it('17. pair creation: nothing below the threshold, a pair at rest at it, and a pair moving above it', () => {
    expect(PAIR_CREATION_THRESHOLD).toBe(1)
    expect(runReactionExperiment('pair-creation', 0.5, 0).created).toBe(false)
    expect(runReactionExperiment('pair-creation', 0.999999, 0).created).toBe(false)
    expect(runReactionExperiment('pair-creation', 1, 0).created).toBe(true)

    const atThreshold = runReactionExperiment('pair-creation', 1, 0)
    expect(atThreshold.labAfter[0].reading.speed).toBe(0)
    expect(atThreshold.labAfter[0].reading.energy).toBe(1)

    for (const [energy, speed] of [
      [2, 0.8660254],
      [5, 0.9797959],
    ]) {
      const result = runReactionExperiment('pair-creation', energy, 0)
      expect(result.labAfter[0].reading.speed).toBeCloseTo(speed, 6)
      expect(result.labAfter[0].reading.speed).toBeCloseTo(speedFromEnergy(energy), 12)
      expect(result.labAfter[0].reading.energy).toBe(energy)
      expect(result.labAfter[1].reading.speed).toBeCloseTo(-speed, 6)
      expect(result.sumOfRestMassesBefore).toBe(0)
      expect(result.sumOfRestMassesAfter).toBe(2)
      expect(result.energyReleased).toBe(-2)
      expect(result.systemMassBefore).toBeCloseTo(2 * energy, 12)
    }

    // The threshold is exactly where the system's mass reaches 2: the pair is made if and only if the mass allows it.
    for (const energy of [0.1, 0.5, 0.9, 0.9999, 1, 1.0001, 1.5, 3, 10]) {
      const result = runReactionExperiment('pair-creation', energy, 0)
      expect(result.created).toBe(result.systemMassBefore >= 2)
    }
    // Below the threshold nothing changes: the pulses pass each other.
    const below = runReactionExperiment('pair-creation', 0.5, 0.3)
    expect(below.labAfter).toEqual(below.labBefore)
    expect(below.energyReleased).toBe(0)
  })

  it('18. helium-4: the measured masses give a mass defect of 28.295 MeV, 0.753 percent, and agree with the accepted binding energy', () => {
    const parts = 2 * PROTON_REST_ENERGY_MEV + 2 * NEUTRON_REST_ENERGY_MEV
    expect(parts).toBeCloseTo(3755.674, 3)
    expect(parts - HELIUM4_NUCLEUS_REST_ENERGY_MEV).toBeCloseTo(28.295, 3)
    // The three constants are consistent with the accepted binding energy (they are from memory, see the module).
    expect(Math.abs(parts - HELIUM4_NUCLEUS_REST_ENERGY_MEV - HELIUM4_BINDING_ENERGY_MEV)).toBeLessThan(0.001)
    const result = runReactionExperiment('helium-binding', 0, 0)
    expect(result.energyReleased).toBeCloseTo(28.295, 3)
    expect((result.energyReleased / result.sumOfRestMassesBefore) * 100).toBeCloseTo(0.753, 3)
    expect(result.labBefore).toHaveLength(4)
    expect(result.labAfter).toHaveLength(3)
    expect(result.labAfter[1].reading.energy).toBeCloseTo(14.1475, 3)
    expect(result.labAfter[2].reading.momentumTimesC).toBeCloseTo(-result.labAfter[1].reading.momentumTimesC, 12)
  })

  it("19. the Sun's mass loss from its luminosity is about 4 million tonnes per second", () => {
    const lossKgPerSecond = SOLAR_LUMINOSITY_WATTS / (SPEED_OF_LIGHT_METERS_PER_SECOND * SPEED_OF_LIGHT_METERS_PER_SECOND)
    expect(lossKgPerSecond / 1e9).toBeCloseTo(4.26, 2)
    // Within 10 percent of "about 4 million tonnes per second" (4 × 10⁹ kg/s), the rounded value of the sources.
    expect(Math.abs(lossKgPerSecond - 4e9) / 4e9).toBeLessThan(0.1)
  })

  it('20. conservation in every reaction is checked by summing the pieces here, not by trusting the module', () => {
    for (const { kind, parameters } of REACTIONS) {
      for (const parameter of parameters) {
        for (const u of OBSERVER_SPEEDS) {
          const result = runReactionExperiment(kind, parameter, u)
          // Lab: the pieces before and after are summed here.
          const labBefore = totalsOfPieces(result.labBefore)
          const labAfter = totalsOfPieces(result.labAfter)
          close(labBefore.energy, labAfter.energy, labBefore.energy)
          close(labBefore.momentumTimesC, labAfter.momentumTimesC, labBefore.energy)
          expect(labBefore.momentumTimesC).toBeCloseTo(0, 9)
          // The passing observer: the totals as the transformed lab totals.
          const expectedEnergy = (labBefore.energy - u * labBefore.momentumTimesC) / timeDilationFactorFor(u)
          const expectedMomentum = (labBefore.momentumTimesC - u * labBefore.energy) / timeDilationFactorFor(u)
          const before = totalsOfPieces(result.passingBefore)
          const after = totalsOfPieces(result.passingAfter)
          close(before.energy, expectedEnergy, expectedEnergy)
          close(before.momentumTimesC, expectedMomentum, expectedEnergy)
          close(after.energy, expectedEnergy, expectedEnergy)
          close(after.momentumTimesC, expectedMomentum, expectedEnergy)
          // The sum of the rest masses before and after is the sum of the pieces' own masses, whatever the observer.
          expect(result.sumOfRestMassesBefore).toBe(result.labBefore.reduce((s, p) => s + p.restMass, 0))
          expect(result.sumOfRestMassesAfter).toBe(result.labAfter.reduce((s, p) => s + p.restMass, 0))
        }
      }
    }
  })

  it('every piece with a rest mass has E² − (pc)² equal to that mass squared, and every light pulse has zero', () => {
    for (const { kind, parameters } of REACTIONS) {
      for (const parameter of parameters) {
        for (const u of [0, 0.6, -0.3]) {
          const result = runReactionExperiment(kind, parameter, u)
          for (const piece of [...result.passingBefore, ...result.passingAfter]) {
            const scale = piece.reading.energy * piece.reading.energy + piece.reading.momentumTimesC * piece.reading.momentumTimesC
            expect(Math.abs(piece.reading.invariant - piece.restMass * piece.restMass)).toBeLessThanOrEqual(1e-9 * Math.max(1, scale))
          }
        }
      }
    }
  })

  it('a particle at rest in the lab has energy 1 and no momentum, and a passing observer sees it move the other way', () => {
    const rest = particleReading(0)
    expect(rest.energy).toBe(1)
    expect(rest.momentumTimesC).toBe(0)
    const seen = readingFor(0.6, rest)
    expect(seen.energy).toBeCloseTo(1.25, 12)
    expect(seen.momentumTimesC).toBeCloseTo(-0.75, 12)
    expect(seen.speed).toBeCloseTo(-0.6, 12)
    expect(leftMovingParticleReading(0.6).momentumTimesC).toBeCloseTo(-0.75, 12)
    const reading: EnergyMomentumReading = lightReading(1)
    expect(reading.invariant).toBe(0)
  })
})

describe('Section A audit additions: the guess marker and the check-up (docs/audit/spacetime-geometry/05-draft-wording.md)', () => {
  const FIXED = runInvariantExperiment('particle', 0.6, 0.3)

  it('A1. the lab at 0.6c finds E = 1.25 and p × c = 0.75, and the passing observer at 0.3c finds other values', () => {
    expect(FIXED.lab.energy).toBeCloseTo(1.25, 12)
    expect(FIXED.lab.momentumTimesC).toBeCloseTo(0.75, 12)
    expect(FIXED.passing.energy).not.toBeCloseTo(FIXED.lab.energy, 3)
    expect(FIXED.passing.momentumTimesC).not.toBeCloseTo(FIXED.lab.momentumTimesC, 3)
  })

  it('A2. in the fixed case only the invariant is agreed, so the real answer is (c)', () => {
    expect(agreedQuantities(FIXED)).toEqual({ energy: false, momentum: false, invariant: true })
  })

  it('A3. the invariant is agreed for every preset speed and passing speed, for particles and light', () => {
    for (const v of PARTICLE_SPEEDS) {
      for (const u of [-0.8, -0.6, -0.3, 0, 0.3, 0.6, 0.8]) {
        expect(agreedQuantities(runInvariantExperiment('particle', v, u)).invariant).toBe(true)
      }
    }
    for (const u of [-0.8, -0.3, 0, 0.3, 0.8]) {
      expect(agreedQuantities(runInvariantExperiment('light', 0, u)).invariant).toBe(true)
    }
  })

  it('A4. a passing observer at rest agrees on every quantity, and one in motion does not agree on energy', () => {
    expect(agreedQuantities(runInvariantExperiment('light', 0, 0))).toEqual({ energy: true, momentum: true, invariant: true })
    // The particle's own observer disagrees with the lab at any speed above 0, so nothing but the invariant is agreed.
    expect(agreedQuantities(runInvariantExperiment('particle', 0.6, 0)).energy).toBe(false)
  })

  it('A5. each answer puts its white outline on the bars it names', () => {
    expect(guessMarkerFor('same').map((o) => o.bars)).toEqual([['energy', 'momentum']])
    expect(guessMarkerFor('nothing').map((o) => o.bars)).toEqual([['energy', 'momentum', 'invariant']])
    expect(guessMarkerFor('one-number').map((o) => o.bars)).toEqual([['energy', 'momentum'], ['invariant']])
    for (const guess of ['same', 'nothing', 'one-number'] as const) {
      for (const outline of guessMarkerFor(guess)) expect(outline.label.startsWith('YOUR GUESS')).toBe(true)
    }
  })

  it('A6. the marker depends on the answer alone: it cannot change a real value and never says right or wrong', () => {
    const before = JSON.stringify(runInvariantExperiment('particle', 0.6, 0.3))
    for (const guess of ['same', 'nothing', 'one-number'] as const) {
      const labels = guessMarkerFor(guess).map((o) => o.label.toLowerCase())
      for (const text of labels) expect(text).not.toMatch(/right|wrong|match|correct/)
    }
    expect(JSON.stringify(runInvariantExperiment('particle', 0.6, 0.3))).toBe(before)
  })

  it('A7. the check-up for the fixed case: three invariants of 1 ("the same") and different energies', () => {
    const rows = checkUpRows(FIXED, 'particle')
    expect(rows).toHaveLength(4)
    for (const row of rows.slice(0, 3)) {
      expect(row.expected).toBe(1)
      expect(Math.abs(row.found[0] - 1)).toBeLessThan(AGREEMENT_TOLERANCE)
      expect(row.reading).toBe('the same')
    }
    expect(rows[3].expected).toBeNull()
    expect(rows[3].found).toEqual([FIXED.lab.energy, FIXED.passing.energy])
    expect(rows[3].reading).toBe('different')
  })

  it('A8. the check-up for light expects 0, has no row for a particle-rest observer, and its energy row reads "the same" when the passing observer is at rest', () => {
    const rows = checkUpRows(runInvariantExperiment('light', 0, 0.6), 'light')
    expect(rows).toHaveLength(3)
    expect(rows[0].expected).toBe(0)
    expect(rows.slice(0, 2).every((r) => r.reading === 'the same')).toBe(true)
    expect(rows[2].reading).toBe('different')
    expect(checkUpRows(runInvariantExperiment('light', 0, 0), 'light')[2].reading).toBe('the same')
  })

  it('A9. the LHC energy constant is CERN\'s 6.8 TeV per beam, and gives a proton about 7,247 rest energies', () => {
    expect(LHC_PROTON_ENERGY_MEV).toBe(6.8e6)
    expect(LHC_PROTON_ENERGY_MEV / PROTON_REST_ENERGY_MEV).toBeCloseTo(7247.4, 0)
    expect(speedFromEnergy(LHC_PROTON_ENERGY_MEV / PROTON_REST_ENERGY_MEV)).toBeLessThan(1)
  })

  it('A10. Section A\'s fixed case is a particle at 0.6c with a passing observer at +0.3c', () => {
    expect(SECTION_A_SPEED).toBe(0.6)
    expect(SECTION_A_PASSING_SPEED).toBe(0.3)
  })

  it('A11. the real answer of the run is (c) for the fixed case, (a) only when the passing observer is at rest, and never (b)', () => {
    expect(realAnswerFor(runInvariantExperiment('particle', 0.6, 0.3))).toBe('one-number')
    expect(realAnswerFor(runInvariantExperiment('light', 0, 0))).toBe('same')
    for (const v of PARTICLE_SPEEDS) {
      for (const u of [-0.8, -0.3, 0, 0.3, 0.8]) {
        expect(realAnswerFor(runInvariantExperiment('particle', v, u))).not.toBe('nothing')
      }
    }
  })
})

describe('Section B audit additions: the guess marker and the check-up (docs/audit/spacetime-geometry/05-draft-wording-section-b.md)', () => {
  const PASSING = [-0.6, -0.3, 0.3, 0.6]

  it('B1. the fixed case is two lumps at 0.6c with a passing observer at +0.3c, and the lump has M = 2.5 m', () => {
    expect(SECTION_B_SPEED).toBe(0.6)
    expect(SECTION_B_PASSING_SPEED).toBe(0.3)
    const result = runCollisionExperiment(SECTION_B_SPEED, SECTION_B_PASSING_SPEED)
    expect(result.lumpMass).toBeCloseTo(2.5, 9)
    expect(result.extraMass).toBeCloseTo(0.5, 9)
  })

  it('B2. each answer puts its white tick on its own side of 2m: less below, exactly on it, more above', () => {
    expect(collisionGuessMarker('less').position).toBeLessThan(2)
    expect(collisionGuessMarker('same').position).toBe(2)
    expect(collisionGuessMarker('more').position).toBeGreaterThan(2)
  })

  it('B3. the marker depends on the answer alone, says nothing of right or wrong, and never sits on the real M of any preset', () => {
    for (const guess of ['less', 'same', 'more'] as const) {
      const marker = collisionGuessMarker(guess)
      expect(marker.label.startsWith('YOUR GUESS')).toBe(true)
      expect(marker.label).not.toMatch(/right|wrong|match/i)
      for (const v of PRESET_COLLISION_SPEEDS) {
        for (const u of PASSING) {
          const lumpMass = runCollisionExperiment(v, u).lumpMass
          // no tick is within 0.05 of a preset's real M, so a guess never looks like a match (and the marker takes no result as input)
          expect(Math.abs(marker.position - lumpMass)).toBeGreaterThan(0.05)
        }
      }
    }
  })

  it('B4. the real answer is "more" for every preset (the lump is heavier than 2m) and never "less"', () => {
    for (const v of PRESET_COLLISION_SPEEDS) {
      expect(realCollisionAnswerFor(runCollisionExperiment(v, 0.3))).toBe('more')
    }
    expect(realCollisionAnswerFor(runCollisionExperiment(0, 0.3))).toBe('same')
  })

  it('B5. the check-up has seven rows and, for the fixed case, every row reads "the same" with the energy and momentum differences at 0', () => {
    const rows = collisionCheckUpRows(runCollisionExperiment(0.6, 0.3))
    expect(rows).toHaveLength(7)
    for (const row of rows) expect(row.reading).toBe('the same')
    for (const row of rows.slice(0, 4)) {
      expect(row.expected).toBe(0)
      expect(Math.abs(row.found[0])).toBeLessThan(AGREEMENT_TOLERANCE)
    }
  })

  it('B6. the check-up reads "the same" for every preset speed and passing speed', () => {
    for (const v of PRESET_COLLISION_SPEEDS) {
      for (const u of PASSING) {
        for (const row of collisionCheckUpRows(runCollisionExperiment(v, u))) expect(row.reading).toBe('the same')
      }
    }
  })

  it('B7. the system-mass rows carry the same number for both observers (2.5 in the fixed case), unlike the lump masses added', () => {
    const rows = collisionCheckUpRows(runCollisionExperiment(0.6, 0.3))
    for (const row of rows.slice(4)) {
      for (const value of row.found) expect(value).toBeCloseTo(2.5, 9)
    }
  })

  it('B8. the check-up compares the real numbers: a broken conservation would read "different"', () => {
    const result = runCollisionExperiment(0.6, 0.3)
    const broken = { ...result, labAfter: { ...result.labAfter, energy: result.labAfter.energy + 0.1 } }
    const rows = collisionCheckUpRows(broken)
    expect(rows[0].reading).toBe('different')
  })

  it('B9. the everyday total (mass × speed, with the passing observer\'s speeds) is NOT the same before and after, in the fixed case and for every preset with a moving observer', () => {
    const fixed = runCollisionExperiment(SECTION_B_SPEED, SECTION_B_PASSING_SPEED)
    expect(fixed.newtonMomentumBefore).toBeCloseTo(-0.3968, 3)
    expect(fixed.newtonMomentumAfter).toBeCloseTo(-0.6, 9)
    expect(realEverydayTotalAnswerFor(fixed)).toBe('different')
    for (const v of PRESET_COLLISION_SPEEDS) {
      for (const u of PASSING) expect(realEverydayTotalAnswerFor(runCollisionExperiment(v, u))).toBe('different')
    }
  })

  it('B10. the same total is found when the observer is the lab itself (passing speed 0), where the rule works', () => {
    for (const v of PRESET_COLLISION_SPEEDS) expect(realEverydayTotalAnswerFor(runCollisionExperiment(v, 0))).toBe('same')
  })

  it('B11. the second guess\'s tick: "the same" sits on the real before total, "different" sits 0.5 below it, and neither is ever on the real after total', () => {
    const fixed = runCollisionExperiment(SECTION_B_SPEED, SECTION_B_PASSING_SPEED)
    const same = everydayTotalGuessMarker('same', fixed)
    const different = everydayTotalGuessMarker('different', fixed)
    expect(same.afterPosition).toBe(fixed.newtonMomentumBefore)
    expect(different.afterPosition).toBeCloseTo(fixed.newtonMomentumBefore - 0.5, 12)
    expect(Math.abs(different.afterPosition - fixed.newtonMomentumAfter)).toBeGreaterThan(0.05)
    expect(different.afterPosition).not.toBe(same.afterPosition)
    for (const marker of [same, different]) {
      expect(marker.label.startsWith('YOUR GUESS')).toBe(true)
      expect(marker.label).not.toMatch(/right|wrong|match/i)
    }
  })

  it('B12. a guess cannot change the real numbers: the result is the same whichever marker is asked for', () => {
    const fixed = runCollisionExperiment(SECTION_B_SPEED, SECTION_B_PASSING_SPEED)
    const snapshot = JSON.stringify(fixed)
    everydayTotalGuessMarker('same', fixed)
    everydayTotalGuessMarker('different', fixed)
    expect(JSON.stringify(fixed)).toBe(snapshot)
  })
})

describe('Section C audit additions: the guess tick, the check-up and the helium reference (docs/audit/spacetime-geometry/05-draft-wording-section-c.md)', () => {
  const ANNIHILATION_SPEEDS = [0, 0.6, 0.9]
  const PHOTON_ENERGIES = [0.5, 1, 2, 5]
  const OBSERVERS = [-0.6, -0.3, 0.3, 0.6]

  it('C1. the fixed case is a particle and its antiparticle at 0.6c with a passing observer at +0.3c: the sum of the rest masses goes from 2 to 0, the system stays at 2.5', () => {
    expect(SECTION_C_SPEED).toBe(0.6)
    expect(SECTION_C_PASSING_SPEED).toBe(0.3)
    const result = runReactionExperiment('annihilation', SECTION_C_SPEED, SECTION_C_PASSING_SPEED)
    expect(result.sumOfRestMassesBefore).toBe(2)
    expect(result.sumOfRestMassesAfter).toBe(0)
    expect(result.systemMassBefore).toBeCloseTo(2.5, 9)
    expect(result.systemMassAfter).toBeCloseTo(2.5, 9)
    expect(result.energyReleased).toBe(2)
  })

  it('C2. each answer puts its white tick on its own side of the "before" bar: less inside it, the same at its end, more beyond it', () => {
    expect(reactionGuessMarker('less', 2).position).toBeLessThan(2)
    expect(reactionGuessMarker('same', 2).position).toBe(2)
    expect(reactionGuessMarker('more', 2).position).toBeGreaterThan(2)
    expect(reactionGuessMarker('less', 2).position).toBeCloseTo(1, 12)
    expect(reactionGuessMarker('more', 2).position).toBeCloseTo(3, 12)
  })

  it('C3. the marker reads only the "before" value, says nothing of right or wrong, and never sits on the real "after" value of an annihilation preset', () => {
    for (const guess of ['less', 'same', 'more'] as const) {
      const marker = reactionGuessMarker(guess, 2)
      expect(marker.label.startsWith('YOUR GUESS')).toBe(true)
      expect(marker.label).not.toMatch(/right|wrong|match/i)
      for (const v of ANNIHILATION_SPEEDS) {
        for (const u of OBSERVERS) {
          const result = runReactionExperiment('annihilation', v, u)
          expect(Math.abs(marker.position - result.sumOfRestMassesAfter)).toBeGreaterThan(0.5)
        }
      }
    }
  })

  it('C4. making a marker changes no real value of the run', () => {
    const before = JSON.stringify(runReactionExperiment('annihilation', 0.6, 0.3))
    reactionGuessMarker('more', 2)
    reactionGuessMarker('less', 2)
    expect(JSON.stringify(runReactionExperiment('annihilation', 0.6, 0.3))).toBe(before)
  })

  it('C5. the real answer: less for annihilation and helium, more for pair creation at or above the threshold, the same below it', () => {
    for (const v of ANNIHILATION_SPEEDS) expect(realReactionAnswerFor(runReactionExperiment('annihilation', v, 0.3))).toBe('less')
    expect(realReactionAnswerFor(runReactionExperiment('helium-binding', 0, 0.3))).toBe('less')
    expect(realReactionAnswerFor(runReactionExperiment('pair-creation', 0.5, 0.3))).toBe('same')
    for (const e of [1, 2, 5]) expect(realReactionAnswerFor(runReactionExperiment('pair-creation', e, 0.3))).toBe('more')
  })

  it('C6. the check-up has seven rows and reads "the same" for the fixed case, with the energy and momentum differences at 0', () => {
    const rows = reactionCheckUpRows(runReactionExperiment('annihilation', 0.6, 0.3))
    expect(rows).toHaveLength(7)
    for (const row of rows) expect(row.reading).toBe('the same')
    for (const row of rows.slice(0, 4)) {
      expect(row.expected).toBe(0)
      expect(Math.abs(row.found[0])).toBeLessThan(AGREEMENT_TOLERANCE)
    }
  })

  it('C7. the check-up reads "the same" for every process, setting and passing observer', () => {
    const cases: [ReactionKind, number][] = [
      ...ANNIHILATION_SPEEDS.map((v): [ReactionKind, number] => ['annihilation', v]),
      ...PHOTON_ENERGIES.map((e): [ReactionKind, number] => ['pair-creation', e]),
      ['helium-binding', 0],
    ]
    for (const [kind, parameter] of cases) {
      for (const u of OBSERVERS) {
        for (const row of reactionCheckUpRows(runReactionExperiment(kind, parameter, u))) expect(row.reading).toBe('the same')
      }
    }
  })

  it('C8. the check-up compares the real numbers: a broken conservation reads "different"', () => {
    const result = runReactionExperiment('annihilation', 0.6, 0.3)
    const broken = { ...result, labAfter: result.labAfter.map((p, i) => (i === 0 ? { ...p, reading: { ...p.reading, energy: p.reading.energy + 0.1 } } : p)) }
    expect(reactionCheckUpRows(broken)[0].reading).toBe('different')
  })

  it('C9. the helium reference worked out from the CODATA 2022 masses is 28.2956 MeV, and the page\'s run agrees with it within the rounding of the page\'s masses', () => {
    expect(heliumBindingEnergyFromCodata()).toBeCloseTo(28.2956, 3)
    const check = heliumCheckUp(runReactionExperiment('helium-binding', 0, 0.3))
    expect(check.published).toBeCloseTo(28.2956, 3)
    expect(check.found).toBeCloseTo(28.295, 3)
    expect(Math.abs(check.difference)).toBeLessThanOrEqual(HELIUM_ROUNDING_TOLERANCE_MEV)
    expect(check.reading).toBe('the same')
  })

  it('C10. the helium check-up reads "different" when the energy released is not the published binding energy', () => {
    const result = runReactionExperiment('helium-binding', 0, 0.3)
    expect(heliumCheckUp({ ...result, energyReleased: 20 }).reading).toBe('different')
  })

  it('C11. the electron\'s rest energy is 0.511 MeV, so each light pulse of a particle and antiparticle at rest is 511 keV, and the page\'s constant agrees with CODATA', () => {
    expect(CODATA_ELECTRON_MEV * 1000).toBeCloseTo(511, 0)
    expect(Math.abs(ELECTRON_REST_ENERGY_MEV - CODATA_ELECTRON_MEV)).toBeLessThan(1e-6)
    const result = runReactionExperiment('annihilation', 0, 0)
    expect(result.labAfter[0].reading.energy).toBe(1)
    expect(result.labAfter[0].reading.energy * ELECTRON_REST_ENERGY_MEV * 1000).toBeCloseTo(511, 0)
  })

  it('C12. the page\'s helium masses agree with the CODATA masses to the rounding of the page', () => {
    expect(Math.abs(PROTON_REST_ENERGY_MEV - 938.27208943)).toBeLessThan(0.001)
    expect(Math.abs(NEUTRON_REST_ENERGY_MEV - 939.56542194)).toBeLessThan(0.001)
    expect(Math.abs(HELIUM4_NUCLEUS_REST_ENERGY_MEV - CODATA_ALPHA_MEV)).toBeLessThan(0.001)
  })

  it('C13. the Sun releases about 0.7 percent of the hydrogen\'s mass: its mass loss over the hydrogen fused (the ratio of NASA\'s two numbers)', () => {
    expect(sunMassLossFraction() * 100).toBeCloseTo(0.71, 2)
  })

  it('C14. the passing observer\'s system mass is the same before and after (2.5 in the fixed case) and equals the lab\'s, so the real answer is "same"', () => {
    const fixed = runReactionExperiment('annihilation', SECTION_C_SPEED, SECTION_C_PASSING_SPEED)
    const { before, after } = passingSystemMassOf(fixed)
    expect(before).toBeCloseTo(2.5, 9)
    expect(after).toBeCloseTo(2.5, 9)
    expect(before).toBeCloseTo(fixed.systemMassBefore, 9)
    expect(realPassingSystemMassAnswerFor(fixed)).toBe('same')
    for (const v of ANNIHILATION_SPEEDS) {
      for (const u of [-0.6, -0.3, 0, 0.3, 0.6]) expect(realPassingSystemMassAnswerFor(runReactionExperiment('annihilation', v, u))).toBe('same')
    }
  })

  it('C15. the answer is read from the real numbers: a system mass that changed would read "different"', () => {
    const fixed = runReactionExperiment('annihilation', SECTION_C_SPEED, SECTION_C_PASSING_SPEED)
    const broken = {
      ...fixed,
      passingAfter: fixed.passingAfter.map((piece) => ({ ...piece, reading: makeReading(piece.reading.energy + 0.5, piece.reading.momentumTimesC) })),
    }
    expect(realPassingSystemMassAnswerFor(broken)).toBe('different')
  })

  it('C16. the second guess\'s tick: "the same" sits on the real before mass, "different" sits at half of it, never on the real after mass; labels never say right, wrong or match', () => {
    const fixed = runReactionExperiment('annihilation', SECTION_C_SPEED, SECTION_C_PASSING_SPEED)
    const { before, after } = passingSystemMassOf(fixed)
    const same = passingSystemMassGuessMarker('same', fixed)
    const different = passingSystemMassGuessMarker('different', fixed)
    expect(same.afterPosition).toBe(before)
    expect(different.afterPosition).toBeCloseTo(0.5 * before, 12)
    expect(Math.abs(different.afterPosition - after)).toBeGreaterThan(0.05)
    for (const marker of [same, different]) {
      expect(marker.label.startsWith('YOUR GUESS')).toBe(true)
      expect(marker.label).not.toMatch(/right|wrong|match/i)
    }
  })

  it('C17. asking for a marker or an answer changes no real value of the run', () => {
    const fixed = runReactionExperiment('annihilation', SECTION_C_SPEED, SECTION_C_PASSING_SPEED)
    const snapshot = JSON.stringify(fixed)
    passingSystemMassGuessMarker('same', fixed)
    passingSystemMassGuessMarker('different', fixed)
    realPassingSystemMassAnswerFor(fixed)
    expect(JSON.stringify(fixed)).toBe(snapshot)
  })
})

describe('Added detail (Gravity 7 pass): real-machine and Sun figures (docs/audit/spacetime-geometry/05-enrichment-draft-wording.md)', () => {
  it('E1. an energy of 100 rest energies is 99.995% of the speed of light, as RHIC\'s gold ions are', () => {
    // Exactly 5.0001 × 10⁻⁵; the page's worked 1 ÷ (2 × 100²) = 5 × 10⁻⁵ is the same to four figures.
    expect(speedDeficit(100)).toBeCloseTo(5e-5, 7)
    expect(speedFromEnergy(100)).toBeCloseTo(RHIC_GOLD_ION_SPEED_FRACTION, 7)
  })

  it('E2. doubling the energy does not double the speed: 200 rest energies is still 99.99875%', () => {
    expect(speedFromEnergy(200)).toBeLessThan(1)
    expect(speedFromEnergy(200) / speedFromEnergy(100)).toBeCloseTo(1, 4)
    expect(speedDeficit(200)).toBeCloseTo(speedDeficit(100) / 4, 9)
  })

  it('E3. the luminosity divided by c² gives NASA\'s mass conversion rate to 1 percent', () => {
    const massLoss = SOLAR_LUMINOSITY_WATTS / SPEED_OF_LIGHT_METERS_PER_SECOND ** 2
    expect(massLoss / NASA_SUN_MASS_CONVERSION_KG_PER_SECOND).toBeGreaterThan(0.99)
    expect(massLoss / NASA_SUN_MASS_CONVERSION_KG_PER_SECOND).toBeLessThan(1.01)
    expect(massLoss).toBeCloseTo(4.259e9, -6)
  })

  it('E4. the older Cosmicopia figure differs from NASA\'s fact sheet by a few percent, which the tutor says', () => {
    const ratio = COSMICOPIA_SUN_MASS_LOSS_KG_PER_SECOND / NASA_SUN_MASS_CONVERSION_KG_PER_SECOND
    expect(ratio).toBeGreaterThan(1.02)
    expect(ratio).toBeLessThan(1.05)
  })

  it('E5. the STAR counts are as the paper states', () => {
    expect(STAR_LIGHT_COLLISION_PAIR_COUNT).toBe(6085)
    expect(STAR_COLLISION_ENERGY_GEV_PER_NUCLEON_PAIR).toBe(200)
  })
})

describe('what a mass is worth as energy (Step 10, 2026-12-19)', () => {
  it('F1. a kilogram is worth 8.99 × 10¹⁶ joules, and E ÷ c² gives the mass back', () => {
    expect(restEnergyJoules(1) / 8.987551787e16).toBeCloseTo(1, 9)
    expect(massEquivalentKg(restEnergyJoules(0.25))).toBeCloseTo(0.25, 12)
    expect(restEnergyJoules(0)).toBe(0)
    expect(() => restEnergyJoules(-1)).toThrow(RangeError)
    expect(() => massEquivalentKg(Infinity)).toThrow(RangeError)
  })

  it('F2. a proton weighs 1.67 × 10⁻²⁷ kg and an electron-volt is 1.602 × 10⁻¹⁹ joules', () => {
    expect(ELECTRON_VOLT_JOULES).toBe(1.602176634e-19)
    expect(PROTON_MASS_KG).toBeGreaterThan(1.672e-27)
    expect(PROTON_MASS_KG).toBeLessThan(1.673e-27)
    expect(megaElectronVoltsToJoules(1)).toBeCloseTo(1.602176634e-13, 24)
  })

  it('F3. CERN\'s trap: 1,000 antiprotons meeting 1,000 protons release about 3 × 10⁻⁷ J, the same order as CERN\'s "about a millionth of a Joule"', () => {
    expect(CERN_STEP_ANTIPROTONS).toEqual({ min: 100, max: 1000 })
    const joules = protonPairAnnihilationJoules(1000)
    expect(joules).toBeCloseTo(3.0066e-7, 10)
    expect(joules / CERN_ANTIMATTER_FACTORY.stepFailureJoules).toBeGreaterThan(0.1)
    expect(joules / CERN_ANTIMATTER_FACTORY.stepFailureJoules).toBeLessThan(1)
    expect(protonPairAnnihilationJoules(100)).toBeCloseTo(joules / 10, 12)
  })

  it('F4. CERN\'s year of antiprotons: 3.5 trillion delivered carry about 526 J (CERN says about 500), but its 300 billion would carry about 45 J', () => {
    expect(antimatterFactoryYearDelivered()).toBeCloseTo(3.504e12, -8)
    expect(antiprotonsRestEnergyJoules(antimatterFactoryYearDelivered())).toBeGreaterThan(500)
    expect(antiprotonsRestEnergyJoules(antimatterFactoryYearDelivered())).toBeLessThan(550)
    expect(antiprotonsRestEnergyJoules(CERN_ANTIMATTER_FACTORY.quotedYearAntiprotons)).toBeCloseTo(45.1, 0)
    // CERN's 3 × 10⁻¹⁶ kg for 300 billion: a proton\'s mass gives 5.0 × 10⁻¹⁶ kg.
    expect(CERN_ANTIMATTER_FACTORY.quotedYearAntiprotons * PROTON_MASS_KG).toBeCloseTo(5.018e-16, 18)
    expect(CERN_ANTIMATTER_FACTORY.quotedYearAntiprotons * PROTON_MASS_KG / CERN_ANTIMATTER_FACTORY.quotedYearKg).toBeGreaterThan(1.6)
    expect(() => antiprotonsRestEnergyJoules(-1)).toThrow(RangeError)
  })

  it('F5. 500 joules light a 100 W bulb for 5 seconds', () => {
    expect(lampSeconds(CERN_ANTIMATTER_FACTORY.quotedYearJoules)).toBe(CERN_ANTIMATTER_FACTORY.quotedBulbSeconds)
    expect(lampSeconds(restEnergyJoules(1)) / (365.25 * 86_400)).toBeCloseTo(2.85e7, -5)
    expect(() => lampSeconds(1, 0)).toThrow(RangeError)
  })

  it('F6. forming helium-4 releases about 0.75% of the mass of its parts, and all of it for matter meeting antimatter', () => {
    expect(heliumReleaseFraction()).toBeGreaterThan(0.0075)
    expect(heliumReleaseFraction()).toBeLessThan(0.0076)
    expect(releaseFraction('all')).toBe(1)
    expect(energyReleasedJoules(1, 'helium') / energyReleasedJoules(1, 'all')).toBeCloseTo(heliumReleaseFraction(), 12)
  })

  it('F7. the ruler\'s six marks rise from an electron to the Sun\'s second, and the LHC collision is 2.18 × 10⁻⁶ J', () => {
    const marks = energyMarks()
    expect(marks.map((m) => m.id)).toEqual(['electron', 'proton', 'step-trap', 'lhc-collision', 'kilogram', 'sun-second'])
    const j = marks.map((m) => m.joules)
    expect([...j].sort((a, b) => a - b)).toEqual(j)
    expect(LHC_COLLISION_ENERGY_TEV).toBe(13.6)
    expect(marks[3].joules).toBeCloseTo(2.179e-6, 9)
    expect(marks[5].joules).toBe(3.828e26)
    // The Sun\'s light in a second is worth 4.26 × 10⁹ kg, NASA\'s figure, to within 1 percent.
    expect(massEquivalentKg(marks[5].joules) / 4260e6).toBeGreaterThan(0.99)
    expect(massEquivalentKg(marks[5].joules) / 4260e6).toBeLessThan(1.01)
  })

  it('F8. the buttons and slider: a proton to what the Sun converts in a second; the slider runs 10⁻³⁰ to 10¹² kg', () => {
    expect(GUIDE_MASS_BUTTONS.map((b) => b.id)).toEqual(['proton', 'gram', 'kilogram', 'sun-second'])
    expect(guideMassKg(GUIDE_MASS_SLIDER.minExponent)).toBe(1e-30)
    expect(guideMassKg(GUIDE_MASS_SLIDER.maxExponent)).toBe(1e12)
    expect(guideMassKg(GUIDE_MASS_SLIDER.startExponent)).toBe(1)
  })
})
