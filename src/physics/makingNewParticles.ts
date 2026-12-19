import { AGREEMENT_TOLERANCE, PROTON_REST_ENERGY_MEV, makeReading, readingFor, systemMassOf, totalsOf } from './energyMomentum'
import type { CheckUpRow, EnergyMomentumReading } from './energyMomentum'

// Spacetime Geometry, Experiment 6: making new particles, and decay (docs/experiments/spacetime-geometry/06-making-new-particles.md).
// Units: c = 1. Energy is in rest energies and momentum is shown as p × c, as in Experiment 5 (energyMomentum.ts), whose readings and
// transformation are reused here, not duplicated.
//   Part 1: the unit is the rest energy of one of the two identical colliding particles (mass 1).
//   Part 2: the unit is the parent's rest energy (so that light pulses fit).
// Only energy and momentum are tracked. Whether and when a possible reaction or decay happens is not modeled.

// A reaction is allowed if the system's mass reaches the total rest mass of the products. At the threshold the two are equal, so a
// tiny tolerance keeps rounding error from turning "just enough" into "not enough".
const THRESHOLD_TOLERANCE = 1e-9

function assertPositive(value: number, name: string): void {
  if (!(Number.isFinite(value) && value > 0)) throw new RangeError(`${name} must be above 0, got ${value}`)
}

function assertObserverSpeed(speed: number): void {
  if (!(Number.isFinite(speed) && Math.abs(speed) < 1)) throw new RangeError(`an observer's speed must be below c, got ${speed}`)
}

// ---- Part 1: making a new particle

export type Setup = 'stationary-target' | 'head-on'

export interface SetupResult {
  setup: Setup
  energyOfMotion: number // K: the total energy of motion (kinetic energy) supplied in the lab, in rest energies of one particle
  labPieces: EnergyMomentumReading[] // the two colliding particles before the collision, as the lab measures them
  totalEnergy: number // 2 + K
  totalMomentumTimesC: number
  systemMass: number // M, worked out from the total energy and the total momentum
  ownObserverSpeed: number // the system's own observer: the one for whom the total momentum is zero (right is positive)
  ownPieces: EnergyMomentumReading[] // the same two particles as the system's own observer measures them
  usable: number // M − 2: the energy of motion in the system's own observer's frame, which can become mass
  lockedIn: number // K − usable = total energy − M: the energy of the motion of the system as a whole, which cannot
  lockedShare: number // lockedIn ÷ K
}

// One of two ways to supply the same energy of motion K:
//   stationary target: one particle at rest, one beam particle with total energy 1 + K (so p × c = √(K² + 2K));
//   head-on: two particles meeting with equal energies, each 1 + K ÷ 2, with opposite momenta.
export function runSetup(setup: Setup, energyOfMotion: number): SetupResult {
  assertPositive(energyOfMotion, 'the energy of motion')
  const K = energyOfMotion
  const moving = (kinetic: number): number => Math.sqrt(kinetic * (kinetic + 2)) // p × c of a particle with kinetic energy `kinetic`
  const labPieces =
    setup === 'stationary-target'
      ? [makeReading(1 + K, moving(K)), makeReading(1, 0)]
      : [makeReading(1 + K / 2, moving(K / 2)), makeReading(1 + K / 2, -moving(K / 2))]
  const totals = totalsOf(labPieces)
  const systemMass = systemMassOf(labPieces)
  const ownObserverSpeed = totals.energy === 0 ? 0 : totals.momentumTimesC / totals.energy
  const ownPieces = labPieces.map((piece) => readingFor(ownObserverSpeed, piece))
  const usable = systemMass - 2
  const lockedIn = totals.energy - systemMass
  return {
    setup,
    energyOfMotion: K,
    labPieces,
    totalEnergy: totals.energy,
    totalMomentumTimesC: totals.momentumTimesC,
    systemMass,
    ownObserverSpeed,
    ownPieces,
    usable,
    lockedIn,
    lockedShare: lockedIn / K,
  }
}

// A new particle of mass `newMass` (in masses of one colliding particle) can be made if the system's mass is at least the total rest
// mass of the products, 2 + X. This is a rule used, not derived (spec, Decision 12). At the threshold the products all move together.
export function canMake(systemMass: number, newMass: number): boolean {
  assertPositive(newMass, 'the new particle\'s mass')
  return systemMass >= 2 + newMass - THRESHOLD_TOLERANCE
}

// The least energy of motion K that makes a new particle of mass X: X for head-on beams (nothing is locked in), 2X + X²/2 for a
// stationary target (from √(4 + 2K) ≥ 2 + X).
export function thresholdKineticEnergy(setup: Setup, newMass: number): number {
  assertPositive(newMass, 'the new particle\'s mass')
  return setup === 'head-on' ? newMass : 2 * newMass + (newMass * newMass) / 2
}

// The largest new mass that an energy of motion K can make: K head-on, √(4 + 2K) − 2 for a stationary target.
export function largestMakeableMass(setup: Setup, energyOfMotion: number): number {
  assertPositive(energyOfMotion, 'the energy of motion')
  return setup === 'head-on' ? energyOfMotion : Math.sqrt(4 + 2 * energyOfMotion) - 2
}

export interface MakingExperimentResult {
  energyOfMotion: number
  newMass: number
  stationaryTarget: SetupResult
  headOn: SetupResult
  stationaryTargetCanMake: boolean
  headOnCanMake: boolean
  stationaryTargetThreshold: number
  headOnThreshold: number
}

// Part 1: both setups for the same K, and whether each can make a new particle of mass X.
export function runMakingExperiment(energyOfMotion: number, newMass: number): MakingExperimentResult {
  assertPositive(newMass, 'the new particle\'s mass')
  const stationaryTarget = runSetup('stationary-target', energyOfMotion)
  const headOn = runSetup('head-on', energyOfMotion)
  return {
    energyOfMotion,
    newMass,
    stationaryTarget,
    headOn,
    stationaryTargetCanMake: canMake(stationaryTarget.systemMass, newMass),
    headOnCanMake: canMake(headOn.systemMass, newMass),
    stationaryTargetThreshold: thresholdKineticEnergy('stationary-target', newMass),
    headOnThreshold: thresholdKineticEnergy('head-on', newMass),
  }
}

// The system's mass when a beam of total energy `beamEnergy` hits a particle at rest, both of rest energy `restEnergy` (in the same
// units): M² = 2m² + 2mE. In units of the rest energy this is the √(4 + 2K) of runSetup, since E = 1 + K.
export function stationaryTargetSystemMass(beamEnergy: number, restEnergy: number): number {
  assertPositive(beamEnergy, 'the beam energy')
  assertPositive(restEnergy, 'the rest energy')
  if (beamEnergy < restEnergy) throw new RangeError('the beam energy cannot be below its rest energy')
  return Math.sqrt(2 * restEnergy * restEnergy + 2 * restEnergy * beamEnergy)
}

// The beam energy a stationary target needs to reach a system's mass: E = M² ÷ 2m − m.
export function stationaryTargetBeamEnergyFor(systemMass: number, restEnergy: number): number {
  assertPositive(systemMass, 'the system\'s mass')
  assertPositive(restEnergy, 'the rest energy')
  return (systemMass * systemMass) / (2 * restEnergy) - restEnergy
}

// Real-world figures the tutor uses (spec "Real-World Facts Used, and Source Status"; the pion mass and the LHC beam energy were
// confirmed by search on 2026-10-15). The proton rest energy comes from energyMomentum.ts.
export const NEUTRAL_PION_REST_ENERGY_MEV = 134.9768
export const LHC_BEAM_ENERGY_GEV = 6500 // 6.5 TeV per beam, so a collision energy of 13 TeV
export { PROTON_REST_ENERGY_MEV }

// Added detail (2 December 2026, docs/audit/spacetime-geometry/06-enrichment-draft-wording.md, Part 2; sources read the same day by helpers).
// The Higgs boson: CERN, "The Higgs boson" and "How did we find it" (announced 4 July 2012; "about one in a billion LHC collisions";
// "extremely short lifetime (10-22 seconds)"); the ATLAS paper (arXiv 1207.7214: 126.0 ± 0.4 (stat) ± 0.4 (sys) GeV, 5.9 standard deviations)
// and the CMS paper (arXiv 1207.7235: 125.3 ± 0.4 (stat) ± 0.5 (syst) GeV, 5.0 standard deviations), both abstracts only; and the Particle
// Data Group's 2026 listing (mass 125.13 ± 0.11 GeV; decay width 3.0 +1.5 −0.7 MeV).
export const HIGGS_MASS_PDG_GEV = 125.13
export const HIGGS_MASS_ATLAS_2012_GEV = 126.0
export const HIGGS_MASS_CMS_2012_GEV = 125.3
export const HIGGS_WIDTH_PDG_MEV = 3.0
export const HIGGS_WIDTH_PDG_UPPER_ERROR_MEV = 1.5
export const HIGGS_WIDTH_PDG_LOWER_ERROR_MEV = 0.7
// CERN's current figure for each Large Hadron Collider proton beam (its "Large Hadron Collider" page): 6.8 TeV, 13.6 TeV for collisions.
export const LHC_RUN3_BEAM_ENERGY_GEV = 6800
// The reduced Planck constant in MeV·s (a standard value; not from a page read).
export const HBAR_MEV_SECONDS = 6.582119569e-22

// This page's simplified threshold for making a Higgs boson from two protons: the two protons must be left over, so the system's mass must
// reach 2m + M. (Real production happens between the pieces inside the protons; the tutor says so.)
export function higgsProductionThresholdGeV(): number {
  return 2 * (PROTON_REST_ENERGY_MEV / 1000) + HIGGS_MASS_PDG_GEV
}

// A short-lived particle's mean life is ħ ÷ its decay width (a standard relation; not from a page read), in seconds, for a width in MeV.
export function meanLifeFromWidthSeconds(widthMeV: number): number {
  assertPositive(widthMeV, 'the width')
  return HBAR_MEV_SECONDS / widthMeV
}

// ---- Part 2: decay

export interface DecayPiece {
  label: string
  restMass: number // in the parent's rest energies; zero for a pulse of light
  reading: EnergyMomentumReading
}

export interface DecayResult {
  restMassOfEachPiece: number // r, as a fraction of the parent's mass
  allowed: boolean // false if the pieces' masses would add up to more than the parent's
  labParent: EnergyMomentumReading // the parent at rest: energy 1, momentum 0
  labPieces: DecayPiece[] // empty if no decay can happen
  passingParent: EnergyMomentumReading
  passingPieces: DecayPiece[]
  sumOfRestMasses: number // 2r
  massGivenUp: number // 1 − 2r: the parent's mass minus the sum of the pieces' rest masses (negative if no decay can happen)
  systemMassLab: number // the pieces' system mass as the lab finds it: the parent's mass
  systemMassPassing: number // and as the passing observer finds it
}

// A parent of rest energy 1, at rest in the lab, decays into two equal pieces of rest mass r (r = 0 means two light pulses). Total
// energy is 1 and total momentum is 0, so the pieces move apart with equal energies ½ and p × c = ±√(¼ − r²). A passing observer at
// `passingSpeed` finds the readings by the same transformation as in Experiment 5.
export function runDecay(restMassOfEachPiece: number, passingSpeed: number): DecayResult {
  const r = restMassOfEachPiece
  if (!(Number.isFinite(r) && r >= 0)) throw new RangeError(`the pieces' mass must be at least 0, got ${r}`)
  assertObserverSpeed(passingSpeed)

  const labParent = makeReading(1, 0)
  const passingParent = readingFor(passingSpeed, labParent)
  const allowed = 2 * r <= 1 + THRESHOLD_TOLERANCE
  const base = {
    restMassOfEachPiece: r,
    allowed,
    labParent,
    passingParent,
    sumOfRestMasses: 2 * r,
    massGivenUp: 1 - 2 * r,
  }
  if (!allowed) {
    return { ...base, labPieces: [], passingPieces: [], systemMassLab: 1, systemMassPassing: 1 }
  }
  const momentum = Math.sqrt(Math.max((0.5 - r) * (0.5 + r), 0)) // √(¼ − r²), written without the subtraction of squares
  const names = r === 0 ? ['light pulse to the right', 'light pulse to the left'] : ['piece moving right', 'piece moving left']
  const labPieces: DecayPiece[] = [
    { label: names[0], restMass: r, reading: makeReading(0.5, momentum) },
    { label: names[1], restMass: r, reading: makeReading(0.5, -momentum) },
  ]
  const passingPieces = labPieces.map((piece) => ({ ...piece, reading: readingFor(passingSpeed, piece.reading) }))
  return {
    ...base,
    labPieces,
    passingPieces,
    systemMassLab: systemMassOf(labPieces.map((p) => p.reading)),
    systemMassPassing: systemMassOf(passingPieces.map((p) => p.reading)),
  }
}

// ---- Section A audit additions (2026-11-22; docs/audit/spacetime-geometry/06-draft-wording.md, sections 3, 5 and 8). None changes the physics above.

// A relative tolerance, as in the Experiment 5 check-ups: the numbers range from about 1 to over a thousand.
function near(a: number, b: number): boolean {
  return Math.abs(a - b) < AGREEMENT_TOLERANCE * Math.max(1, Math.abs(a), Math.abs(b))
}

// Section A's fixed Part 1 case: K = 5 and a new particle of mass X = 2 (the page's present starting choices). At these values Setup A cannot make the new particle
// (its system's mass is below 2 + X) and Setup B can.
export const SECTION_A_ENERGY_OF_MOTION = 5
export const SECTION_A_NEW_MASS = 2

// Guess 1: which setup leaves more usable energy. The values are the page's answers (a), (b) and (c).
export type UsableEnergyGuess = 'setup-a' | 'same' | 'setup-b'

export interface UsableEnergyGuessMarker {
  outlinedSetups: Setup[] // the bars the white outline goes round
  equalsSign: boolean // an "=" is drawn between the two bars (the answer "the same")
  label: string // the words in its YOUR GUESS box
}

// The white mark of guess 1. The answers have no size of their own, so each is only a marker: it depends on the answer alone and never on the result,
// so a guess cannot change a real value. It says nothing about right or wrong.
export function usableEnergyGuessMarker(guess: UsableEnergyGuess): UsableEnergyGuessMarker {
  switch (guess) {
    case 'setup-a':
      return { outlinedSetups: ['stationary-target'], equalsSign: false, label: 'YOUR GUESS: Setup A leaves more' }
    case 'same':
      return { outlinedSetups: ['stationary-target', 'head-on'], equalsSign: true, label: 'YOUR GUESS: they leave the same' }
    case 'setup-b':
      return { outlinedSetups: ['head-on'], equalsSign: false, label: 'YOUR GUESS: Setup B leaves more' }
  }
}

// What the run actually shows for guess 1: the tutor uses it to mark the guess; the page never compares a guess with it earlier.
export function realUsableEnergyAnswerFor(result: MakingExperimentResult): UsableEnergyGuess {
  const a = result.stationaryTarget.usable
  const b = result.headOn.usable
  if (near(a, b)) return 'same'
  return a > b ? 'setup-a' : 'setup-b'
}

// Guess 2: is the system's mass that the system's own observer finds for Setup A the same as the lab found?
export type OwnObserverMassGuess = 'same' | 'different'

export interface OwnObserverMassGuessMarker {
  afterPosition: number // where the white tick sits on the outlined bar, in the same unit as the system's mass (rest energies)
  label: string // the words in its YOUR GUESS box
}

// The system's mass of one setup, as the lab finds it and as the system's own observer finds it (worked out from that observer's own pieces).
export function ownObserverSystemMassOf(setup: SetupResult): { lab: number; own: number } {
  return { lab: setup.systemMass, own: systemMassOf(setup.ownPieces) }
}

// The white tick of guess 2, on the outlined bar of the lower panel of Picture 2. "The same" sits at the real lab mass (the end of the solid bar). "Not the same"
// sits at half of it. The tick depends on the guess and on the lab's mass, which a guess cannot change. The system's mass is at least 2 here, so half of it never
// falls on a real own-observer mass that equals the lab's.
export function ownObserverMassGuessMarker(guess: OwnObserverMassGuess, result: MakingExperimentResult): OwnObserverMassGuessMarker {
  const { lab } = ownObserverSystemMassOf(result.stationaryTarget)
  switch (guess) {
    case 'same':
      return { afterPosition: lab, label: 'YOUR GUESS: the same as the lab\'s' }
    case 'different':
      return { afterPosition: 0.5 * lab, label: 'YOUR GUESS: not the same as the lab\'s' }
  }
}

// What the run actually shows for guess 2: the tutor uses it to mark the guess; the page never compares them earlier.
export function realOwnObserverMassAnswerFor(result: MakingExperimentResult): OwnObserverMassGuess {
  const { lab, own } = ownObserverSystemMassOf(result.stationaryTarget)
  return near(lab, own) ? 'same' : 'different'
}

// The check-up of Part 3 (draft section 5b): expected against found, from this experiment's own physics, with no outside number. The rows say nothing about which
// setup leaves more usable energy (that is the prediction, the tutor's).
export function makingCheckUpRows(result: MakingExperimentResult): CheckUpRow[] {
  const K = result.energyOfMotion
  const A = result.stationaryTarget
  const B = result.headOn
  const LAB = 'the lab'
  const OWN = "the system's own observer"
  const sum = (name: string, setup: SetupResult, label: string): CheckUpRow => ({
    check: `${name}, ${label}`,
    expected: K,
    found: [setup.usable + setup.lockedIn],
    observers: [LAB],
    reading: near(setup.usable + setup.lockedIn, K) ? 'the same' : 'different',
  })
  const massRow = (label: string, setup: SetupResult): CheckUpRow => {
    const { lab, own } = ownObserverSystemMassOf(setup)
    return {
      check: `The system's mass, ${label}: the lab and the system's own observer`,
      expected: null,
      found: [lab, own],
      observers: [LAB, OWN],
      reading: near(lab, own) ? 'the same' : 'different',
    }
  }
  const ownMomentum = totalsOf(A.ownPieces).momentumTimesC
  const formula = Math.sqrt(4 + 2 * K)
  return [
    sum('Usable plus locked-in energy', A, 'Setup A'),
    sum('Usable plus locked-in energy', B, 'Setup B'),
    massRow('Setup A', A),
    massRow('Setup B', B),
    {
      check: "Total momentum × c for the system's own observer, Setup A",
      expected: 0,
      found: [ownMomentum],
      observers: [OWN],
      reading: Math.abs(ownMomentum) < AGREEMENT_TOLERANCE * Math.max(1, A.totalEnergy) ? 'the same' : 'different',
    },
    {
      check: "Setup A's system's mass against √(4 + 2K), the formula for a beam on a target at rest",
      expected: formula,
      found: [A.systemMass],
      observers: [LAB],
      reading: near(A.systemMass, formula) ? 'the same' : 'different',
    },
  ]
}


// ---- Section B audit additions (2026-11-23; docs/audit/spacetime-geometry/06-draft-wording-section-b.md, sections 3, 5 and 8). None changes the physics above.

// Section B's fixed Part 1 case: pieces of 0.25 of the parent's mass and a passing observer at +0.3c.
export const SECTION_B_PIECE_MASS = 0.25
export const SECTION_B_PASSING_SPEED = 0.3

// Guess 1: how the pieces' rest masses added up compare with the parent's mass.
export type DecayMassGuess = 'less' | 'same' | 'more'

export interface DecayMassGuessMarker {
  tickPosition: number // where the white tick sits on the grey bar's row, in the parent's masses (the parent's bar is 1)
  label: string // the words in its YOUR GUESS box
}

// The white tick of guess 1. The answers have no size of their own, so each is only a marker at a fixed place that depends on the answer alone, never on the result.
// 0.75 is used for "less" so that it never lands where the real bar ends at the fixed case (2r = 0.5).
export function decayMassGuessMarker(guess: DecayMassGuess): DecayMassGuessMarker {
  switch (guess) {
    case 'less':
      return { tickPosition: 0.75, label: "YOUR GUESS: less than the parent's" }
    case 'same':
      return { tickPosition: 1, label: "YOUR GUESS: the same as the parent's" }
    case 'more':
      return { tickPosition: 1.25, label: "YOUR GUESS: more than the parent's" }
  }
}

// What the run actually shows for guess 1: the tutor uses it to mark the guess; the page never compares a guess with it earlier.
export function realDecayMassAnswerFor(result: DecayResult): DecayMassGuess {
  if (near(result.sumOfRestMasses, 1)) return 'same'
  return result.sumOfRestMasses < 1 ? 'less' : 'more'
}

// Guess 2: is the system's mass of the pieces that the passing observer finds the same as the lab's?
export type PassingObserverMassGuess = 'same' | 'different'

export interface PassingObserverMassGuessMarker {
  tickPosition: number // where the white tick sits on the passing observer's bar, in the parent's masses
  label: string
}

// "The same" sits at the lab's system mass (the end of the lab's bar), "not the same" at half of it. The tick depends on the answer and on the lab's mass, which a guess cannot change.
export function passingObserverMassGuessMarker(guess: PassingObserverMassGuess, result: DecayResult): PassingObserverMassGuessMarker {
  switch (guess) {
    case 'same':
      return { tickPosition: result.systemMassLab, label: "YOUR GUESS: the same as the lab's" }
    case 'different':
      return { tickPosition: 0.5 * result.systemMassLab, label: "YOUR GUESS: not the same as the lab's" }
  }
}

// What the run actually shows for guess 2.
export function realPassingObserverMassAnswerFor(result: DecayResult): PassingObserverMassGuess {
  return near(result.systemMassLab, result.systemMassPassing) ? 'same' : 'different'
}

// The check-up of Part 3 (draft section 5b): expected against found, from this experiment's own physics, with no outside number. Empty where no decay can happen
// (there are no pieces to check).
export function decayCheckUpRows(result: DecayResult): CheckUpRow[] {
  if (!result.allowed) return []
  const LAB = 'the lab'
  const PASSING = 'the passing observer'
  const before = (reading: EnergyMomentumReading[]) => totalsOf(reading)
  const labBefore = before([result.labParent])
  const labAfter = before(result.labPieces.map((p) => p.reading))
  const passBefore = before([result.passingParent])
  const passAfter = before(result.passingPieces.map((p) => p.reading))
  const zero = (value: number) => Math.abs(value) < AGREEMENT_TOLERANCE
  const energyOfMotion = result.labPieces.reduce((sum, p) => sum + (p.reading.energy - p.restMass), 0)
  return [
    {
      check: 'Lab: total energy, before and after',
      expected: 1,
      found: [labBefore.energy, labAfter.energy],
      observers: [LAB, LAB],
      reading: near(labBefore.energy, 1) && near(labAfter.energy, 1) ? 'the same' : 'different',
    },
    {
      check: 'Lab: total momentum × c, before and after',
      expected: 0,
      found: [labBefore.momentumTimesC, labAfter.momentumTimesC],
      observers: [LAB, LAB],
      reading: zero(labBefore.momentumTimesC) && zero(labAfter.momentumTimesC) ? 'the same' : 'different',
    },
    {
      check: 'Passing observer: total energy, before and after',
      expected: null,
      found: [passBefore.energy, passAfter.energy],
      observers: [PASSING, PASSING],
      reading: near(passBefore.energy, passAfter.energy) ? 'the same' : 'different',
    },
    {
      check: 'Passing observer: total momentum × c, before and after',
      expected: null,
      found: [passBefore.momentumTimesC, passAfter.momentumTimesC],
      observers: [PASSING, PASSING],
      reading: near(passBefore.momentumTimesC, passAfter.momentumTimesC) ? 'the same' : 'different',
    },
    {
      check: "The system's mass of the pieces, the lab and the passing observer",
      expected: null,
      found: [result.systemMassLab, result.systemMassPassing],
      observers: [LAB, PASSING],
      reading: near(result.systemMassLab, result.systemMassPassing) ? 'the same' : 'different',
    },
    {
      check: "The system's mass of the pieces against the parent's mass",
      expected: 1,
      found: [result.systemMassLab],
      observers: [LAB],
      reading: near(result.systemMassLab, 1) ? 'the same' : 'different',
    },
    {
      check: "The pieces' energies of motion added up against the mass given up",
      expected: result.massGivenUp,
      found: [energyOfMotion],
      observers: [LAB],
      reading: near(energyOfMotion, result.massGivenUp) ? 'the same' : 'different',
    },
  ]
}

// ---- Field guide (Step 10, 19 December 2026; docs/audit/spacetime-geometry/06-fieldguide-draft-wording.md) ----
// Figures from CERN Courier, "Fifty years of antiprotons" (Lynn Yarris, Lawrence Berkeley National Laboratory, 2 November 2005; read 19 December 2026 through a helper):
// the Bevatron "was designed to accelerate protons up to 6.5 GeV"; making a proton-antiproton pair "would require twice the proton rest energy, or about 2 billion eV";
// striking a stationary target "with a beam of protons accelerated to an energy of about 6 billion eV"; "a total of 60 antiprotons produced during a run that lasted
// approximately 7 h"; "For every antiproton created, 40,000 other particles would be created".
export const BEVATRON_DESIGN_ENERGY_GEV = 6.5
export const COURIER_FIXED_TARGET_ENERGY_GEV = 6
export const COURIER_PAIR_ENERGY_GEV = 2
export const BEVATRON_ANTIPROTONS_COUNTED = 60
export const BEVATRON_RUN_HOURS = 7
export const BEVATRON_OTHER_PARTICLES_PER_ANTIPROTON = 40000

// A new particle's mass in proton masses (the colliding particle of this page's model is a proton).
export function newMassInProtonMasses(massMeV: number): number {
  assertPositive(massMeV, 'the new particle\'s mass')
  return massMeV / PROTON_REST_ENERGY_MEV
}

// The least energy of motion, in GeV, that makes a new particle of mass X (in proton masses) from two protons, by this page's simplified rule.
export function priceInGeV(setup: Setup, newMassInProtons: number): number {
  return (thresholdKineticEnergy(setup, newMassInProtons) * PROTON_REST_ENERGY_MEV) / 1000
}

// A stationary-target beam's total energy, in GeV: the energy of motion plus the proton's own rest energy.
export function fixedTargetBeamTotalGeV(newMassInProtons: number): number {
  return priceInGeV('stationary-target', newMassInProtons) + PROTON_REST_ENERGY_MEV / 1000
}

// How many times more energy of motion a stationary target needs than head-on beams.
export function priceRatio(newMassInProtons: number): number {
  return priceInGeV('stationary-target', newMassInProtons) / priceInGeV('head-on', newMassInProtons)
}

export interface GuideParticle {
  id: 'pion' | 'antiproton-pair' | 'higgs'
  label: string
  massMeV: number
  source: string
}
// The three real particles marked in the guide. The antiproton is made with a proton (p + p -> p + p + p + antiproton), so the new "particle" is the pair, 2 proton masses.
export const GUIDE_PARTICLES: GuideParticle[] = [
  { id: 'pion', label: 'a neutral pion', massMeV: NEUTRAL_PION_REST_ENERGY_MEV, source: 'Particle Data Group, 2026 release' },
  { id: 'antiproton-pair', label: 'an antiproton, made together with a proton', massMeV: 2 * PROTON_REST_ENERGY_MEV, source: 'twice the proton rest energy (CERN Courier)' },
  { id: 'higgs', label: 'a Higgs boson', massMeV: HIGGS_MASS_PDG_GEV * 1000, source: 'Particle Data Group, 2026 release' },
]

export interface GuidePrice {
  id: GuideParticle['id']
  label: string
  newMass: number
  headOnGeV: number
  fixedTargetGeV: number
  fixedTargetBeamTotalGeV: number
  ratio: number
}
export function guidePrice(massMeV: number, id: GuideParticle['id'], label: string): GuidePrice {
  const x = newMassInProtonMasses(massMeV)
  return { id, label, newMass: x, headOnGeV: priceInGeV('head-on', x), fixedTargetGeV: priceInGeV('stationary-target', x), fixedTargetBeamTotalGeV: fixedTargetBeamTotalGeV(x), ratio: priceRatio(x) }
}
export function guidePrices(): GuidePrice[] {
  return GUIDE_PARTICLES.map((p) => guidePrice(p.massMeV, p.id, p.label))
}

// The guide's slider: the new particle's mass from 0.1 to 1000 proton masses, each step multiplying by the same amount.
export const GUIDE_X_SLIDER = { minExponent: -1, maxExponent: 3, step: 0.05, startExponent: Math.log10(2) }
export function guideNewMass(exponent: number): number {
  return 10 ** exponent
}
