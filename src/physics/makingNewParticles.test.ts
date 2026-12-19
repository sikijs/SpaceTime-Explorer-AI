import { describe, it, expect } from 'vitest'
import { lightReading, makeReading, readingFor, systemMassOf, totalsOf } from './energyMomentum'
import {
  HIGGS_MASS_ATLAS_2012_GEV,
  HIGGS_MASS_CMS_2012_GEV,
  HIGGS_MASS_PDG_GEV,
  HIGGS_WIDTH_PDG_LOWER_ERROR_MEV,
  HIGGS_WIDTH_PDG_MEV,
  HIGGS_WIDTH_PDG_UPPER_ERROR_MEV,
  LHC_BEAM_ENERGY_GEV,
  LHC_RUN3_BEAM_ENERGY_GEV,
  higgsProductionThresholdGeV,
  meanLifeFromWidthSeconds,
  NEUTRAL_PION_REST_ENERGY_MEV,
  PROTON_REST_ENERGY_MEV,
  SECTION_A_ENERGY_OF_MOTION,
  SECTION_A_NEW_MASS,
  SECTION_B_PASSING_SPEED,
  SECTION_B_PIECE_MASS,
  canMake,
  decayCheckUpRows,
  decayMassGuessMarker,
  passingObserverMassGuessMarker,
  realDecayMassAnswerFor,
  realPassingObserverMassAnswerFor,
  largestMakeableMass,
  makingCheckUpRows,
  ownObserverMassGuessMarker,
  ownObserverSystemMassOf,
  realOwnObserverMassAnswerFor,
  realUsableEnergyAnswerFor,
  runDecay,
  runMakingExperiment,
  runSetup,
  stationaryTargetBeamEnergyFor,
  stationaryTargetSystemMass,
  thresholdKineticEnergy,
  usableEnergyGuessMarker,
} from './makingNewParticles'

// Tests for Experiment 6 (docs/experiments/spacetime-geometry/06-making-new-particles.md, "Required Physics Tests"). The numbers
// in the tables of the specification are written out here by hand, so a wrong formula in the module cannot make a test pass.

const ENERGIES = [0.01, 0.5, 1, 2, 3, 5, 10, 100, 1000]
const NEW_MASSES = [0.5, 1, 2, 4]
const OBSERVER_SPEEDS = [-0.99, -0.8, -0.3, 0, 0.3, 0.6, 0.9, 0.99]
const DECAY_PIECE_MASSES = [0, 0.1, 0.25, 0.4, 0.5]

describe('Part 1: the stationary target (test 1)', () => {
  it('has total energy 2 + K, total momentum × c √(K² + 2K), and system mass √(4 + 2K), built from the pieces', () => {
    for (const K of ENERGIES) {
      const result = runSetup('stationary-target', K)
      // The pieces are built here, independently of the module: a beam particle of energy 1 + K, and a target at rest.
      const beamEnergy = 1 + K
      const beamMomentum = Math.sqrt(beamEnergy * beamEnergy - 1)
      const energy = beamEnergy + 1
      const momentum = beamMomentum
      expect(result.totalEnergy).toBeCloseTo(energy, 9)
      expect(result.totalMomentumTimesC).toBeCloseTo(momentum, 9)
      expect(result.systemMass).toBeCloseTo(Math.sqrt(energy * energy - momentum * momentum), 6)
      expect(result.systemMass).toBeCloseTo(Math.sqrt(4 + 2 * K), 6)
    }
  })

  it('gives the hand-worked example for K = 3: energy 5, momentum × c √15, mass √10 = 3.1623', () => {
    const result = runSetup('stationary-target', 3)
    expect(result.totalEnergy).toBeCloseTo(5, 9)
    expect(result.totalMomentumTimesC).toBeCloseTo(Math.sqrt(15), 9)
    expect(result.systemMass).toBeCloseTo(3.1623, 4)
  })
})

describe('Part 1: head-on beams (test 2)', () => {
  it('has total momentum 0 and system mass 2 + K', () => {
    for (const K of ENERGIES) {
      const result = runSetup('head-on', K)
      expect(result.totalMomentumTimesC).toBeCloseTo(0, 12)
      expect(result.totalEnergy).toBeCloseTo(2 + K, 9)
      expect(result.systemMass).toBeCloseTo(2 + K, 6)
      expect(result.labPieces[0].energy).toBeCloseTo(1 + K / 2, 9)
      expect(result.labPieces[0].momentumTimesC).toBeCloseTo(-result.labPieces[1].momentumTimesC, 12)
    }
  })

  it('gives each beam energy 2.5 at K = 3, and mass 5', () => {
    const result = runSetup('head-on', 3)
    expect(result.labPieces[0].energy).toBeCloseTo(2.5, 9)
    expect(result.systemMass).toBeCloseTo(5, 9)
  })
})

describe('Part 1: the two setups compared (test 3)', () => {
  it('head-on has the larger system mass for every K, and the two meet as K → 0', () => {
    for (const K of ENERGIES) {
      expect(runSetup('head-on', K).systemMass).toBeGreaterThan(runSetup('stationary-target', K).systemMass)
    }
    const tiny = 1e-6
    expect(runSetup('head-on', tiny).systemMass).toBeCloseTo(runSetup('stationary-target', tiny).systemMass, 5)
  })

  it('matches the table of system masses for K = 1, 2, 5, 10, 100', () => {
    const stationary = { 1: 2.4495, 2: 2.8284, 5: 3.7417, 10: 4.899, 100: 14.2829 }
    const headOn = { 1: 3, 2: 4, 5: 7, 10: 12, 100: 102 }
    for (const K of [1, 2, 5, 10, 100] as const) {
      expect(runSetup('stationary-target', K).systemMass).toBeCloseTo(stationary[K], 4)
      expect(runSetup('head-on', K).systemMass).toBeCloseTo(headOn[K], 9)
    }
  })
})

describe("Part 1: the system's own observer (test 4)", () => {
  it('moves at √(K ÷ (K + 2)) for the stationary target, and at rest for head-on', () => {
    const table = { 1: 0.5774, 2: 0.7071, 5: 0.8452, 10: 0.9129, 100: 0.9901 }
    for (const K of [1, 2, 5, 10, 100] as const) {
      expect(runSetup('stationary-target', K).ownObserverSpeed).toBeCloseTo(table[K], 4)
      expect(runSetup('stationary-target', K).ownObserverSpeed).toBeCloseTo(Math.sqrt(K / (K + 2)), 9)
      expect(runSetup('head-on', K).ownObserverSpeed).toBeCloseTo(0, 12)
    }
  })

  it('sees the stationary target as a head-on collision: total momentum 0, total energy the system mass, equal approach speeds', () => {
    for (const K of ENERGIES) {
      const result = runSetup('stationary-target', K)
      const own = totalsOf(result.ownPieces)
      expect(own.momentumTimesC).toBeCloseTo(0, 6)
      expect(own.energy).toBeCloseTo(result.systemMass, 6)
      // The beam particle moves right and the target left, at the same speed.
      expect(result.ownPieces[0].speed).toBeGreaterThanOrEqual(0)
      expect(result.ownPieces[0].speed).toBeCloseTo(-result.ownPieces[1].speed, 8)
    }
  })
})

describe('Part 1: usable and locked-in energy (test 5)', () => {
  it('usable energy is the total energy of motion in the own observer frame, summed from the transformed pieces', () => {
    for (const K of ENERGIES) {
      for (const setup of ['stationary-target', 'head-on'] as const) {
        const result = runSetup(setup, K)
        const kineticThere = result.ownPieces.reduce((sum, piece) => sum + (piece.energy - 1), 0)
        expect(result.usable).toBeCloseTo(kineticThere, 6)
        expect(result.usable).toBeCloseTo(result.systemMass - 2, 12)
      }
    }
  })

  it('locked-in energy is K − usable = total energy − system mass; it is 0 for head-on and all of K is usable', () => {
    for (const K of ENERGIES) {
      const stationary = runSetup('stationary-target', K)
      expect(stationary.lockedIn).toBeCloseTo(K - stationary.usable, 6)
      expect(stationary.lockedIn).toBeCloseTo(stationary.totalEnergy - stationary.systemMass, 12)
      expect(stationary.lockedIn).toBeGreaterThan(0)
      const headOn = runSetup('head-on', K)
      expect(headOn.lockedIn).toBeCloseTo(0, 6)
      expect(headOn.usable).toBeCloseTo(K, 6)
    }
  })

  it('matches the table of usable and locked-in energy, and the locked share rises with K', () => {
    const table = [
      { K: 1, usable: 0.4495, locked: 0.5505, share: 0.551 },
      { K: 2, usable: 0.8284, locked: 1.1716, share: 0.586 },
      { K: 5, usable: 1.7417, locked: 3.2583, share: 0.652 },
      { K: 10, usable: 2.899, locked: 7.101, share: 0.71 },
      { K: 100, usable: 12.2829, locked: 87.7171, share: 0.877 },
    ]
    let previous = 0
    for (const row of table) {
      const result = runSetup('stationary-target', row.K)
      expect(result.usable).toBeCloseTo(row.usable, 4)
      expect(result.lockedIn).toBeCloseTo(row.locked, 4)
      expect(result.lockedShare).toBeCloseTo(row.share, 3)
      expect(result.lockedShare).toBeGreaterThan(previous)
      previous = result.lockedShare
    }
  })
})

describe("Part 1: the system's mass is the same for every observer (test 6)", () => {
  it('is the same for the lab, the own observer and any other observer, in both setups', () => {
    for (const K of [0.5, 1, 3, 10, 100]) {
      for (const setup of ['stationary-target', 'head-on'] as const) {
        const result = runSetup(setup, K)
        expect(systemMassOf(result.ownPieces)).toBeCloseTo(result.systemMass, 5)
        for (const u of OBSERVER_SPEEDS) {
          const pieces = result.labPieces.map((piece) => readingFor(u, piece))
          expect(systemMassOf(pieces)).toBeCloseTo(result.systemMass, 4)
        }
      }
    }
  })
})

describe('Part 1: the threshold (tests 7 and 8)', () => {
  it('thresholds are X head-on and 2X + X²/2 against a stationary target (the table)', () => {
    const table = { 0.5: 1.125, 1: 2.5, 2: 6, 4: 16 }
    for (const X of NEW_MASSES) {
      expect(thresholdKineticEnergy('head-on', X)).toBeCloseTo(X, 12)
      expect(thresholdKineticEnergy('stationary-target', X)).toBeCloseTo(table[X as 0.5 | 1 | 2 | 4], 12)
    }
  })

  it('the system mass at the threshold is exactly 2 + X, and a particle cannot be made just below it', () => {
    for (const X of NEW_MASSES) {
      for (const setup of ['stationary-target', 'head-on'] as const) {
        const K = thresholdKineticEnergy(setup, X)
        expect(runSetup(setup, K).systemMass).toBeCloseTo(2 + X, 7)
        expect(canMake(runSetup(setup, K).systemMass, X)).toBe(true)
        expect(canMake(runSetup(setup, K * (1 + 1e-6)).systemMass, X)).toBe(true)
        expect(canMake(runSetup(setup, K * (1 - 1e-6)).systemMass, X)).toBe(false)
        expect(canMake(runSetup(setup, K * 2).systemMass, X)).toBe(true)
      }
    }
  })

  it('the largest mass that an energy can make is the table of largest masses', () => {
    const stationary = { 1: 0.449, 2: 0.828, 5: 1.742, 10: 2.899, 100: 12.283 }
    for (const K of [1, 2, 5, 10, 100] as const) {
      expect(largestMakeableMass('head-on', K)).toBeCloseTo(K, 12)
      expect(largestMakeableMass('stationary-target', K)).toBeCloseTo(stationary[K], 3)
    }
  })

  it('agrees with the "can it be made" table for the preset energies and masses', () => {
    // [K][X index] = [head-on can make, stationary target can make], for X = 0.5, 1, 2, 4.
    const table: Record<number, [boolean, boolean][]> = {
      1: [[true, false], [true, false], [false, false], [false, false]],
      2: [[true, true], [true, false], [true, false], [false, false]],
      5: [[true, true], [true, true], [true, false], [true, false]],
      10: [[true, true], [true, true], [true, true], [true, false]],
      100: [[true, true], [true, true], [true, true], [true, true]],
    }
    for (const K of [1, 2, 5, 10, 100]) {
      NEW_MASSES.forEach((X, i) => {
        const result = runMakingExperiment(K, X)
        expect(result.headOnCanMake).toBe(table[K][i][0])
        expect(result.stationaryTargetCanMake).toBe(table[K][i][1])
        expect(result.headOnThreshold).toBeCloseTo(X, 12)
        expect(result.stationaryTargetThreshold).toBeCloseTo(2 * X + (X * X) / 2, 12)
      })
    }
  })
})

describe('Part 1: real-world checks used by the tutor (test 9)', () => {
  it('a neutral pion from two protons: 279.66 MeV against a stationary proton, 134.98 MeV in total head-on', () => {
    const X = NEUTRAL_PION_REST_ENERGY_MEV / PROTON_REST_ENERGY_MEV
    expect(thresholdKineticEnergy('stationary-target', X) * PROTON_REST_ENERGY_MEV).toBeCloseTo(279.66, 2)
    expect(thresholdKineticEnergy('head-on', X) * PROTON_REST_ENERGY_MEV).toBeCloseTo(134.98, 2)
  })

  it('a 6.5 TeV proton on a stationary proton gives 110.45 GeV; matching 13 TeV needs about 9.006 × 10⁷ GeV', () => {
    const proton = PROTON_REST_ENERGY_MEV / 1000 // GeV
    expect(stationaryTargetSystemMass(LHC_BEAM_ENERGY_GEV, proton)).toBeCloseTo(110.45, 2)
    const needed = stationaryTargetBeamEnergyFor(2 * LHC_BEAM_ENERGY_GEV, proton)
    expect(needed).toBeCloseTo(9.006e7, -4) // 9.006 × 10⁷ GeV, to within 10⁴ GeV
    expect(needed / LHC_BEAM_ENERGY_GEV).toBeGreaterThan(13_800)
    expect(needed / LHC_BEAM_ENERGY_GEV).toBeLessThan(13_900)
    // The two functions undo each other.
    expect(stationaryTargetSystemMass(needed, proton)).toBeCloseTo(2 * LHC_BEAM_ENERGY_GEV, 4)
  })

  it('in rest energies the stationary-target mass formula is the √(4 + 2K) of the setup', () => {
    for (const K of [1, 3, 10]) {
      expect(stationaryTargetSystemMass(1 + K, 1)).toBeCloseTo(runSetup('stationary-target', K).systemMass, 9)
    }
  })
})

describe('Part 2: decay at rest (tests 10 and 11)', () => {
  it('gives each piece energy ½, p × c √(¼ − r²), and speed √(1 − 4r²) (the table)', () => {
    const table = [
      { r: 0, pc: 0.5, speed: 1, massGivenUp: 1 },
      { r: 0.1, pc: 0.4899, speed: 0.9798, massGivenUp: 0.8 },
      { r: 0.25, pc: 0.433, speed: 0.866, massGivenUp: 0.5 },
      { r: 0.4, pc: 0.3, speed: 0.6, massGivenUp: 0.2 },
      { r: 0.5, pc: 0, speed: 0, massGivenUp: 0 },
    ]
    for (const row of table) {
      const result = runDecay(row.r, 0)
      expect(result.allowed).toBe(true)
      expect(result.labPieces).toHaveLength(2)
      const [right, left] = result.labPieces
      expect(right.reading.energy).toBeCloseTo(0.5, 12)
      expect(left.reading.energy).toBeCloseTo(0.5, 12)
      expect(right.reading.momentumTimesC).toBeCloseTo(row.pc, 4)
      expect(left.reading.momentumTimesC).toBeCloseTo(-row.pc, 4)
      expect(right.reading.speed).toBeCloseTo(row.speed, 4)
      expect(result.sumOfRestMasses).toBeCloseTo(2 * row.r, 12)
      expect(result.massGivenUp).toBeCloseTo(row.massGivenUp, 12)
      // The pieces' kinetic energy together is the mass given up.
      const kinetic = result.labPieces.reduce((sum, p) => sum + (p.reading.energy - p.restMass), 0)
      expect(kinetic).toBeCloseTo(result.massGivenUp, 12)
    }
  })

  it('conserves energy 1 and momentum 0, and the pieces have the stated rest masses', () => {
    for (const r of DECAY_PIECE_MASSES) {
      const result = runDecay(r, 0)
      const totals = totalsOf(result.labPieces.map((p) => p.reading))
      expect(totals.energy).toBeCloseTo(1, 12)
      expect(totals.momentumTimesC).toBeCloseTo(0, 12)
      for (const piece of result.labPieces) {
        expect(piece.restMass).toBe(r)
        // E² − (pc)² is the piece's rest mass squared.
        expect(piece.reading.invariant).toBeCloseTo(r * r, 10)
      }
    }
  })

  it('allows a decay for r ≤ ½ and forbids it above; at r = ½ the pieces are at rest; r = 0 gives light with pc = E', () => {
    for (const r of DECAY_PIECE_MASSES) expect(runDecay(r, 0).allowed).toBe(true)
    for (const r of [0.5001, 0.55, 0.6, 1, 5]) expect(runDecay(r, 0).allowed).toBe(false)
    const threshold = runDecay(0.5, 0)
    expect(threshold.labPieces[0].reading.speed).toBeCloseTo(0, 12)
    const light = runDecay(0, 0)
    for (const piece of light.labPieces) {
      expect(piece.restMass).toBe(0)
      expect(Math.abs(piece.reading.momentumTimesC)).toBeCloseTo(piece.reading.energy, 12)
      expect(piece.label).toContain('light pulse')
    }
  })

  it('shows r = 0.6 as no decay: no pieces, the pieces would weigh 1.2, the parent is still there', () => {
    const result = runDecay(0.6, 0.3)
    expect(result.allowed).toBe(false)
    expect(result.labPieces).toHaveLength(0)
    expect(result.passingPieces).toHaveLength(0)
    expect(result.sumOfRestMasses).toBeCloseTo(1.2, 12)
    expect(result.massGivenUp).toBeLessThan(0)
    expect(result.labParent.energy).toBe(1)
    expect(result.systemMassLab).toBe(1)
  })
})

describe('Part 2: a passing observer (tests 12 to 14)', () => {
  it('conserves total energy and momentum for every observer, and finds the system mass 1 (the parent\'s mass)', () => {
    for (const r of DECAY_PIECE_MASSES) {
      for (const u of OBSERVER_SPEEDS) {
        const result = runDecay(r, u)
        const before = result.passingParent
        const after = totalsOf(result.passingPieces.map((p) => p.reading))
        expect(after.energy).toBeCloseTo(before.energy, 8)
        expect(after.momentumTimesC).toBeCloseTo(before.momentumTimesC, 8)
        expect(result.systemMassLab).toBeCloseTo(1, 9)
        expect(result.systemMassPassing).toBeCloseTo(1, 7)
        expect(result.passingParent.invariant).toBeCloseTo(1, 9)
      }
    }
  })

  it('matches the example r = 0.25, u = +0.3: pieces 0.3880 and 0.6603, total 1.0483 and −0.3145', () => {
    const result = runDecay(0.25, 0.3)
    const [right, left] = result.passingPieces
    expect(right.reading.energy).toBeCloseTo(0.388, 3)
    expect(right.reading.momentumTimesC).toBeCloseTo(0.2967, 4)
    expect(left.reading.energy).toBeCloseTo(0.6603, 4)
    expect(left.reading.momentumTimesC).toBeCloseTo(-0.6112, 4)
    const totals = totalsOf(result.passingPieces.map((p) => p.reading))
    expect(totals.energy).toBeCloseTo(1.0483, 4)
    expect(totals.momentumTimesC).toBeCloseTo(-0.3145, 4)
    expect(Math.sqrt(totals.energy ** 2 - totals.momentumTimesC ** 2)).toBeCloseTo(1, 4)
  })

  it('is checked independently of how runDecay builds the pieces: the transformed parent equals the transformed total', () => {
    for (const r of DECAY_PIECE_MASSES) {
      for (const u of [-0.6, -0.3, 0.3, 0.6]) {
        // The test builds the pieces itself: energy ½ each, p × c = ±√(¼ − r²), and transforms the parent (1, 0).
        const momentum = Math.sqrt(0.25 - r * r)
        const total = totalsOf([readingFor(u, makeReading(0.5, momentum)), readingFor(u, makeReading(0.5, -momentum))])
        const parent = readingFor(u, makeReading(1, 0))
        expect(total.energy).toBeCloseTo(parent.energy, 8)
        expect(total.momentumTimesC).toBeCloseTo(parent.momentumTimesC, 8)
      }
    }
  })

  it('matches Experiment 5 for light (r = 0): the pulses have ½ √((1 − u) ÷ (1 + u)) and ½ √((1 + u) ÷ (1 − u))', () => {
    for (const u of [-0.6, -0.3, 0.3, 0.6, 0.9]) {
      const result = runDecay(0, u)
      const [right, left] = result.passingPieces
      expect(right.reading.energy).toBeCloseTo(0.5 * Math.sqrt((1 - u) / (1 + u)), 9)
      expect(left.reading.energy).toBeCloseTo(0.5 * Math.sqrt((1 + u) / (1 - u)), 9)
      // The same factor as one pulse of lab energy 1 in Experiment 5.
      expect(right.reading.energy).toBeCloseTo(0.5 * readingFor(u, lightReading(1)).energy, 9)
    }
  })
})

describe('input checks and purity (tests 15 and 16)', () => {
  it('throws RangeError for out-of-range inputs', () => {
    expect(() => runSetup('head-on', 0)).toThrow(RangeError)
    expect(() => runSetup('stationary-target', -1)).toThrow(RangeError)
    expect(() => runSetup('head-on', Number.NaN)).toThrow(RangeError)
    expect(() => runMakingExperiment(1, 0)).toThrow(RangeError)
    expect(() => runMakingExperiment(1, -2)).toThrow(RangeError)
    expect(() => canMake(3, 0)).toThrow(RangeError)
    expect(() => thresholdKineticEnergy('head-on', 0)).toThrow(RangeError)
    expect(() => largestMakeableMass('head-on', 0)).toThrow(RangeError)
    expect(() => stationaryTargetSystemMass(0.5, 1)).toThrow(RangeError)
    expect(() => runDecay(-0.1, 0)).toThrow(RangeError)
    expect(() => runDecay(Number.NaN, 0)).toThrow(RangeError)
    expect(() => runDecay(0.25, 1)).toThrow(RangeError)
    expect(() => runDecay(0.25, -1)).toThrow(RangeError)
    expect(() => runDecay(0.25, Number.NaN)).toThrow(RangeError)
  })

  it('does not throw for r above ½: it returns allowed: false', () => {
    expect(() => runDecay(0.6, 0)).not.toThrow()
    expect(runDecay(0.6, 0).allowed).toBe(false)
  })

  it('gives the same result every time, so playback speed cannot change it', () => {
    expect(runMakingExperiment(5, 2)).toEqual(runMakingExperiment(5, 2))
    expect(runDecay(0.25, 0.3)).toEqual(runDecay(0.25, 0.3))
  })
})

describe('Section A audit additions: the guess marks and the check-up (docs/audit/spacetime-geometry/06-draft-wording.md)', () => {
  it('M1. the fixed case K = 5, X = 2 matches the hand-written numbers of the draft', () => {
    const r = runMakingExperiment(5, 2)
    expect(r.stationaryTarget.systemMass).toBeCloseTo(Math.sqrt(14), 9)
    expect(r.stationaryTarget.usable).toBeCloseTo(1.7417, 4)
    expect(r.stationaryTarget.lockedIn).toBeCloseTo(3.2583, 4)
    expect(r.stationaryTarget.lockedShare).toBeCloseTo(0.6517, 4)
    expect(r.stationaryTarget.ownObserverSpeed).toBeCloseTo(0.8452, 4)
    expect(r.headOn.systemMass).toBeCloseTo(7, 9)
    expect(r.headOn.usable).toBeCloseTo(5, 9)
    expect(r.headOn.lockedIn).toBeCloseTo(0, 9)
    expect(r.stationaryTargetThreshold).toBe(6)
    expect(r.headOnThreshold).toBe(2)
    expect(r.stationaryTargetCanMake).toBe(false)
    expect(r.headOnCanMake).toBe(true)
  })

  it('M1b. the fixed case constants are K = 5 and X = 2, and at them Setup A cannot make the new particle while Setup B can', () => {
    expect(SECTION_A_ENERGY_OF_MOTION).toBe(5)
    expect(SECTION_A_NEW_MASS).toBe(2)
    const r = runMakingExperiment(SECTION_A_ENERGY_OF_MOTION, SECTION_A_NEW_MASS)
    expect(r.stationaryTargetCanMake).toBe(false)
    expect(r.headOnCanMake).toBe(true)
  })

  it('M2. guess 1: the real answer is "setup-b" for every K (head-on always leaves more usable energy), never "same" or "setup-a"', () => {
    for (const K of ENERGIES) {
      for (const X of NEW_MASSES) expect(realUsableEnergyAnswerFor(runMakingExperiment(K, X))).toBe('setup-b')
    }
  })

  it('M3. guess 1: each answer outlines its own bar or bars, the "same" answer also draws an "=", and no label says right, wrong or match', () => {
    expect(usableEnergyGuessMarker('setup-a')).toMatchObject({ outlinedSetups: ['stationary-target'], equalsSign: false })
    expect(usableEnergyGuessMarker('same')).toMatchObject({ outlinedSetups: ['stationary-target', 'head-on'], equalsSign: true })
    expect(usableEnergyGuessMarker('setup-b')).toMatchObject({ outlinedSetups: ['head-on'], equalsSign: false })
    for (const guess of ['setup-a', 'same', 'setup-b'] as const) {
      const label = usableEnergyGuessMarker(guess).label
      expect(label.startsWith('YOUR GUESS')).toBe(true)
      expect(label).not.toMatch(/right|wrong|match/i)
    }
    // the marker takes no result as input, so it cannot depend on one
    expect(usableEnergyGuessMarker.length).toBe(1)
  })

  it('M4. guess 2: the system\'s own observer finds the same system mass as the lab, for both setups, every K and every X (3.7417 in the fixed case)', () => {
    for (const K of ENERGIES) {
      for (const X of NEW_MASSES) {
        const r = runMakingExperiment(K, X)
        expect(realOwnObserverMassAnswerFor(r)).toBe('same')
        for (const setup of [r.stationaryTarget, r.headOn]) {
          const { lab, own } = ownObserverSystemMassOf(setup)
          expect(own).toBeCloseTo(lab, 6)
        }
      }
    }
    expect(ownObserverSystemMassOf(runMakingExperiment(5, 2).stationaryTarget).own).toBeCloseTo(3.7417, 4)
  })

  it('M5. guess 2 is read from the real numbers: an own-observer mass that differed would read "different"', () => {
    const r = runMakingExperiment(5, 2)
    const broken = {
      ...r,
      stationaryTarget: { ...r.stationaryTarget, ownPieces: r.stationaryTarget.ownPieces.map((p) => makeReading(p.energy + 0.5, p.momentumTimesC)) },
    }
    expect(realOwnObserverMassAnswerFor(broken)).toBe('different')
  })

  it('M6. guess 2\'s tick: "the same" sits on the lab\'s mass, "different" at half of it, never on the own-observer mass; labels never say right, wrong or match', () => {
    for (const K of ENERGIES) {
      const r = runMakingExperiment(K, 2)
      const { lab, own } = ownObserverSystemMassOf(r.stationaryTarget)
      const same = ownObserverMassGuessMarker('same', r)
      const different = ownObserverMassGuessMarker('different', r)
      expect(same.afterPosition).toBe(lab)
      expect(different.afterPosition).toBeCloseTo(0.5 * lab, 12)
      expect(Math.abs(different.afterPosition - own)).toBeGreaterThan(0.05)
      for (const marker of [same, different]) {
        expect(marker.label.startsWith('YOUR GUESS')).toBe(true)
        expect(marker.label).not.toMatch(/right|wrong|match/i)
      }
    }
  })

  it('M7. the check-up has six rows and reads "the same" for every K and X, with the expected values of the fixed case', () => {
    for (const K of ENERGIES) {
      for (const X of NEW_MASSES) {
        const rows = makingCheckUpRows(runMakingExperiment(K, X))
        expect(rows).toHaveLength(6)
        for (const row of rows) expect(row.reading).toBe('the same')
      }
    }
    const rows = makingCheckUpRows(runMakingExperiment(5, 2))
    expect(rows[0].expected).toBe(5)
    expect(rows[0].found[0]).toBeCloseTo(5, 9)
    expect(rows[4].expected).toBe(0)
    expect(rows[5].expected).toBeCloseTo(Math.sqrt(14), 12)
    expect(rows[5].found[0]).toBeCloseTo(3.7417, 4)
    expect(rows[2].found[0]).toBeCloseTo(rows[2].found[1], 9)
  })

  it('M8. the check-up compares the real numbers: a broken value reads "different", and the rows never say which setup leaves more', () => {
    const r = runMakingExperiment(5, 2)
    const broken = { ...r, stationaryTarget: { ...r.stationaryTarget, usable: r.stationaryTarget.usable + 0.1 } }
    expect(makingCheckUpRows(broken)[0].reading).toBe('different')
    for (const row of makingCheckUpRows(r)) expect(row.check).not.toMatch(/leaves more|larger|bigger|greater/i)
  })

  it('M9. asking for an answer, a marker or a check-up changes no real value of the run', () => {
    const r = runMakingExperiment(5, 2)
    const snapshot = JSON.stringify(r)
    realUsableEnergyAnswerFor(r)
    realOwnObserverMassAnswerFor(r)
    ownObserverMassGuessMarker('same', r)
    ownObserverMassGuessMarker('different', r)
    makingCheckUpRows(r)
    expect(JSON.stringify(r)).toBe(snapshot)
  })
})


// Section B audit additions (2026-11-23). The numbers are worked by hand for r = 0.25 and a passing observer at +0.3c:
// each piece E = 0.5, pc = ±√0.1875 = ±0.43301, speed 0.86603c; γ = 1.04828; the passing observer finds energies 0.38797 and 0.66032, momenta +0.29667 and −0.61115.
describe('Section B: the fixed case, the guess markers and the check-up', () => {
  const r = runDecay(SECTION_B_PIECE_MASS, SECTION_B_PASSING_SPEED)

  it('B1. the fixed case has the hand-worked numbers', () => {
    expect(SECTION_B_PIECE_MASS).toBe(0.25)
    expect(SECTION_B_PASSING_SPEED).toBe(0.3)
    expect(r.allowed).toBe(true)
    expect(r.sumOfRestMasses).toBeCloseTo(0.5, 12)
    expect(r.massGivenUp).toBeCloseTo(0.5, 12)
    expect(r.labPieces[0].reading.energy).toBeCloseTo(0.5, 12)
    expect(r.labPieces[0].reading.momentumTimesC).toBeCloseTo(0.43301, 5)
    expect(r.labPieces[0].reading.speed).toBeCloseTo(0.86603, 5)
    expect(r.passingPieces[0].reading.energy).toBeCloseTo(0.38797, 4)
    expect(r.passingPieces[1].reading.energy).toBeCloseTo(0.66032, 4)
    expect(r.passingPieces[0].reading.momentumTimesC).toBeCloseTo(0.29667, 4)
    expect(r.passingPieces[1].reading.momentumTimesC).toBeCloseTo(-0.61115, 4)
    expect(r.systemMassLab).toBeCloseTo(1, 9)
    expect(r.systemMassPassing).toBeCloseTo(1, 9)
  })

  it('B2. guess 1 is a marker at a place fixed by the answer alone, and never at the real value of the fixed case', () => {
    expect(decayMassGuessMarker('less').tickPosition).toBe(0.75)
    expect(decayMassGuessMarker('same').tickPosition).toBe(1)
    expect(decayMassGuessMarker('more').tickPosition).toBe(1.25)
    expect(decayMassGuessMarker('less').tickPosition).not.toBeCloseTo(r.sumOfRestMasses, 3)
    for (const g of ['less', 'same', 'more'] as const) expect(decayMassGuessMarker(g).label).toMatch(/^YOUR GUESS: /)
  })

  it('B3. the real answer to guess 1 is read from the run: less below 1, the same at 0.5, more above', () => {
    expect(realDecayMassAnswerFor(runDecay(0.25, 0.3))).toBe('less')
    expect(realDecayMassAnswerFor(runDecay(0, 0.3))).toBe('less')
    expect(realDecayMassAnswerFor(runDecay(0.5, 0.3))).toBe('same')
    expect(realDecayMassAnswerFor(runDecay(0.6, 0.3))).toBe('more')
  })

  it('B4. guess 2 is a marker at the lab\'s mass ("same") or at half of it, and the real answer is "same" for every observer speed', () => {
    expect(passingObserverMassGuessMarker('same', r).tickPosition).toBeCloseTo(1, 9)
    expect(passingObserverMassGuessMarker('different', r).tickPosition).toBeCloseTo(0.5, 9)
    for (const speed of OBSERVER_SPEEDS) expect(realPassingObserverMassAnswerFor(runDecay(0.25, speed))).toBe('same')
    const broken = { ...r, systemMassPassing: r.systemMassPassing + 0.1 }
    expect(realPassingObserverMassAnswerFor(broken)).toBe('different')
  })

  it('B5. the check-up has seven rows, all "the same" for the fixed case, with the hand-worked numbers', () => {
    const rows = decayCheckUpRows(r)
    expect(rows).toHaveLength(7)
    for (const row of rows) expect(row.reading).toBe('the same')
    expect(rows[0].found[0]).toBeCloseTo(1, 9)
    expect(rows[1].found[1]).toBeCloseTo(0, 9)
    expect(rows[2].found[0]).toBeCloseTo(1.04828, 4)
    expect(rows[3].found[0]).toBeCloseTo(-0.31449, 4)
    expect(rows[6].found[0]).toBeCloseTo(0.5, 9)
  })

  it('B6. the check-up reads "different" for a broken value, is empty where no decay can happen, and never says which way the masses compare', () => {
    expect(decayCheckUpRows(runDecay(0.6, 0.3))).toEqual([])
    const broken = { ...r, systemMassPassing: 1.2 }
    expect(decayCheckUpRows(broken)[4].reading).toBe('different')
    for (const row of decayCheckUpRows(r)) expect(row.check).not.toMatch(/less than|more than|heavier|lighter/i)
  })

  it('B7. asking for an answer, a marker or a check-up changes no real value of the run', () => {
    const snapshot = JSON.stringify(r)
    realDecayMassAnswerFor(r)
    realPassingObserverMassAnswerFor(r)
    decayMassGuessMarker('more')
    passingObserverMassGuessMarker('different', r)
    decayCheckUpRows(r)
    expect(JSON.stringify(r)).toBe(snapshot)
  })
})

describe('Added detail (Gravity 7 pass): the Higgs boson as a real new particle and a real decay (docs/audit/spacetime-geometry/06-enrichment-draft-wording.md)', () => {
  const protonGeV = PROTON_REST_ENERGY_MEV / 1000

  it('H1. two protons and a Higgs need a system mass of 127.0 GeV', () => {
    expect(higgsProductionThresholdGeV()).toBeCloseTo(127.0065, 3)
  })

  it('H2. a 6.5 TeV or 6.8 TeV proton on a stationary proton falls short of that; 6.8 TeV gives 112.97 GeV', () => {
    const at65 = stationaryTargetSystemMass(LHC_BEAM_ENERGY_GEV, protonGeV)
    const at68 = stationaryTargetSystemMass(LHC_RUN3_BEAM_ENERGY_GEV, protonGeV)
    expect(at65).toBeCloseTo(110.45, 2)
    expect(at68).toBeCloseTo(112.97, 2)
    expect(at68).toBeLessThan(higgsProductionThresholdGeV())
  })

  it('H3. a stationary target would need a beam of about 8,595 GeV, and that beam gives back exactly the threshold', () => {
    const beam = stationaryTargetBeamEnergyFor(higgsProductionThresholdGeV(), protonGeV)
    expect(beam).toBeCloseTo(8595.0, 0)
    expect(stationaryTargetSystemMass(beam, protonGeV)).toBeCloseTo(higgsProductionThresholdGeV(), 6)
  })

  it('H4. two 6.8 TeV beams head-on give 13.6 TeV, about 107 times the threshold', () => {
    expect((2 * LHC_RUN3_BEAM_ENERGY_GEV) / higgsProductionThresholdGeV()).toBeCloseTo(107.08, 1)
  })

  it('H5. the 2012 ATLAS and CMS masses agree with the 2026 listing to within 1 GeV (and with each other to 1 GeV)', () => {
    expect(Math.abs(HIGGS_MASS_ATLAS_2012_GEV - HIGGS_MASS_PDG_GEV)).toBeLessThan(1)
    expect(Math.abs(HIGGS_MASS_CMS_2012_GEV - HIGGS_MASS_PDG_GEV)).toBeLessThan(1)
    expect(Math.abs(HIGGS_MASS_ATLAS_2012_GEV - HIGGS_MASS_CMS_2012_GEV)).toBeLessThan(1)
  })

  it('H6. the Higgs is more than 120 times a proton, as CERN says', () => {
    expect(HIGGS_MASS_PDG_GEV / protonGeV).toBeGreaterThan(120)
  })

  it('H7. the mean life from the width is 2.2 × 10⁻²² s, within a factor of 3 of CERN\'s 10⁻²² s, and 1.5 to 2.9 × 10⁻²² over the width\'s range', () => {
    const life = meanLifeFromWidthSeconds(HIGGS_WIDTH_PDG_MEV)
    expect(life / 2.2e-22).toBeCloseTo(1, 1)
    expect(life / 1e-22).toBeLessThan(3)
    expect(life / 1e-22).toBeGreaterThan(1 / 3)
    expect(meanLifeFromWidthSeconds(HIGGS_WIDTH_PDG_MEV + HIGGS_WIDTH_PDG_UPPER_ERROR_MEV)).toBeCloseTo(1.46e-22, 24)
    expect(meanLifeFromWidthSeconds(HIGGS_WIDTH_PDG_MEV - HIGGS_WIDTH_PDG_LOWER_ERROR_MEV)).toBeCloseTo(2.86e-22, 24)
  })

  it('H8. a wider particle lives for a shorter time, and a zero or negative width is refused', () => {
    expect(meanLifeFromWidthSeconds(6)).toBeCloseTo(meanLifeFromWidthSeconds(3) / 2, 28)
    expect(() => meanLifeFromWidthSeconds(0)).toThrow()
    expect(() => meanLifeFromWidthSeconds(-1)).toThrow()
  })
})

import {
  BEVATRON_ANTIPROTONS_COUNTED,
  BEVATRON_DESIGN_ENERGY_GEV,
  BEVATRON_OTHER_PARTICLES_PER_ANTIPROTON,
  COURIER_FIXED_TARGET_ENERGY_GEV,
  COURIER_PAIR_ENERGY_GEV,
  GUIDE_PARTICLES,
  GUIDE_X_SLIDER,
  fixedTargetBeamTotalGeV,
  guideNewMass,
  guidePrices,
  newMassInProtonMasses,
  priceInGeV,
  priceRatio,
} from './makingNewParticles'

describe('Field guide: the price of a new particle (19 December 2026)', () => {
  const byId = (id: string) => guidePrices().find((p) => p.id === id)!

  it('G1. an antiproton made with a proton (2 proton masses) needs 1.88 GeV head-on and 5.63 GeV of motion on a stationary target', () => {
    const p = byId('antiproton-pair')
    expect(p.newMass).toBeCloseTo(2, 12)
    expect(p.headOnGeV).toBeCloseTo(1.8765, 3)
    expect(p.fixedTargetGeV).toBeCloseTo(5.6296, 3)
    expect(p.ratio).toBeCloseTo(3, 12)
  })

  it('G2. the stationary-target beam\'s total energy for the antiproton is 6.57 GeV, between CERN Courier\'s "about 6" and the Bevatron\'s 6.5 plus a little', () => {
    const total = fixedTargetBeamTotalGeV(2)
    expect(total).toBeCloseTo(6.5679, 3)
    expect(Math.abs(total - COURIER_FIXED_TARGET_ENERGY_GEV)).toBeLessThan(1)
    expect(Math.abs(total - BEVATRON_DESIGN_ENERGY_GEV)).toBeLessThan(0.1)
  })

  it('G3. head-on, the antiproton price matches CERN Courier\'s "about 2 billion eV" to within 10 percent', () => {
    expect(Math.abs(priceInGeV('head-on', 2) - COURIER_PAIR_ENERGY_GEV) / COURIER_PAIR_ENERGY_GEV).toBeLessThan(0.1)
  })

  it('G4. the neutral pion on a stationary target needs 279.6 MeV, the figure recorded in the specification', () => {
    const p = byId('pion')
    expect(p.newMass).toBeCloseTo(NEUTRAL_PION_REST_ENERGY_MEV / PROTON_REST_ENERGY_MEV, 12)
    expect(p.fixedTargetGeV * 1000).toBeCloseTo(279.65, 1)
  })

  it('G5. the Higgs on a stationary target needs about 8.6 TeV of motion (the earlier tutor figure), and head-on 125.13 GeV', () => {
    const p = byId('higgs')
    expect(p.fixedTargetGeV / 1000).toBeCloseTo(8.59, 1)
    expect(p.headOnGeV).toBeCloseTo(HIGGS_MASS_PDG_GEV, 9)
  })

  it('G6. the price ratio is (2X + X²/2) ÷ X = 2 + X/2, so it grows with the mass', () => {
    for (const x of [0.1, 1, 2, 50, 133]) expect(priceRatio(x)).toBeCloseTo(2 + x / 2, 9)
    expect(priceRatio(133)).toBeGreaterThan(priceRatio(2))
  })

  it('G7. the stationary target always costs more than head-on, for every mass on the slider', () => {
    for (let e = GUIDE_X_SLIDER.minExponent; e <= GUIDE_X_SLIDER.maxExponent + 1e-9; e += GUIDE_X_SLIDER.step) {
      const x = guideNewMass(e)
      expect(priceInGeV('stationary-target', x)).toBeGreaterThan(priceInGeV('head-on', x))
    }
  })

  it('G8. the slider runs from 0.1 to 1000 proton masses, starts at 2, and refuses a zero mass', () => {
    expect(guideNewMass(GUIDE_X_SLIDER.minExponent)).toBeCloseTo(0.1, 12)
    expect(guideNewMass(GUIDE_X_SLIDER.maxExponent)).toBeCloseTo(1000, 9)
    expect(guideNewMass(GUIDE_X_SLIDER.startExponent)).toBeCloseTo(2, 12)
    expect(() => newMassInProtonMasses(0)).toThrow()
    expect(GUIDE_PARTICLES).toHaveLength(3)
  })

  it('G9. CERN Courier\'s counts: 60 antiprotons and 40,000 other particles for each, so about 2.4 million others in the run (our multiplication)', () => {
    expect(BEVATRON_ANTIPROTONS_COUNTED * BEVATRON_OTHER_PARTICLES_PER_ANTIPROTON).toBe(2_400_000)
  })
})
