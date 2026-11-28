// A dimensionless, exaggerated stand-in for the effect of a passing gravitational wave —
// the real strain of a detected event is around 1 part in 10^21, far too small to show at any
// visual scale (see this experiment's specification, "Decisions Confirmed" item 1).
export const BASE_ARM_LENGTH = 1

export interface GravitationalWaveState {
  time: number
  strain: number
  armXLength: number
  armYLength: number
}

export function gravitationalWaveStateAt(
  time: number,
  amplitude: number,
  frequency: number
): GravitationalWaveState {
  if (time < 0) {
    throw new RangeError('Time must be non-negative')
  }
  if (!(amplitude > 0)) {
    throw new RangeError('Amplitude must be positive')
  }
  if (!(frequency > 0)) {
    throw new RangeError('Frequency must be positive')
  }

  const strain = amplitude * Math.sin(2 * Math.PI * frequency * time)

  // The two perpendicular arms stretch and squeeze in exactly opposite directions (the "plus
  // polarization" pattern) — this experiment's version of Experiment 4's geodesic deviation,
  // now oscillating in time instead of staying fixed.
  const armXLength = BASE_ARM_LENGTH * (1 + strain / 2)
  const armYLength = BASE_ARM_LENGTH * (1 - strain / 2)

  return { time, strain, armXLength, armYLength }
}

// ---------------------------------------------------------------------------------------------
// Numbers for the guess marks, the results table and the Part 2 drawing (audit of Gravitational
// Waves Experiment 1). The interface only displays these; it does not compute them itself.
// ---------------------------------------------------------------------------------------------

// A run plays this many full oscillation cycles (the specification's "Run").
export const RUN_CYCLES = 5

// The fixed wave used in Part 1: the "Typical detected event" preset.
export const TYPICAL_EVENT = { amplitude: 0.2, frequency: 1 } as const

// Two numbers within this distance of the rest length count as "at the rest length".
const REST_TOLERANCE = 1e-9

export type DirectionChoice = 'same-way' | 'opposite-ways'
export type AfterChoice = 'longer' | 'shorter' | 'back-to-original'

export interface ArmRange {
  shortest: number
  longest: number
  stretchedBy: number
  squeezedBy: number
}

export interface ArmLengthRange {
  armX: ArmRange
  armY: ArmRange
}

// Exact lowest and highest lengths each arm reaches over any whole number of cycles. These come
// from the model's own formula (1 +/- amplitude/2), not from sampling animation frames, so they do
// not depend on the frame rate (CLAUDE.md §11).
export function armLengthRange(amplitude: number): ArmLengthRange {
  if (!(amplitude > 0)) {
    throw new RangeError('Amplitude must be positive')
  }
  const half = amplitude / 2
  const range: ArmRange = {
    shortest: BASE_ARM_LENGTH * (1 - half),
    longest: BASE_ARM_LENGTH * (1 + half),
    stretchedBy: BASE_ARM_LENGTH * half,
    squeezedBy: BASE_ARM_LENGTH * half,
  }
  return { armX: { ...range }, armY: { ...range } }
}

// Time units for one full swing.
export function periodOf(frequency: number): number {
  if (!(frequency > 0)) {
    throw new RangeError('Frequency must be positive')
  }
  return 1 / frequency
}

// Time units for a whole run of `cycles` swings.
export function runDuration(frequency: number, cycles: number = RUN_CYCLES): number {
  if (!(cycles > 0)) {
    throw new RangeError('Cycles must be positive')
  }
  return cycles * periodOf(frequency)
}

// The first moment the strain reaches its largest positive value (a quarter of a cycle in).
export function firstPeakTime(frequency: number): number {
  return periodOf(frequency) / 4
}

export function firstPeakState(amplitude: number, frequency: number): GravitationalWaveState {
  return gravitationalWaveStateAt(firstPeakTime(frequency), amplitude, frequency)
}

function snapToRest(length: number): number {
  return Math.abs(length - BASE_ARM_LENGTH) < REST_TOLERANCE ? BASE_ARM_LENGTH : length
}

// Both arm lengths at the end of a run.
export function armLengthsAfterRun(
  amplitude: number,
  frequency: number,
  cycles: number = RUN_CYCLES
): { armXLength: number; armYLength: number } {
  const end = gravitationalWaveStateAt(runDuration(frequency, cycles), amplitude, frequency)
  return { armXLength: snapToRest(end.armXLength), armYLength: snapToRest(end.armYLength) }
}

// What the real wave does, worked out from the model rather than typed in.
export function directionOutcome(amplitude: number, frequency: number): DirectionChoice {
  const { armXLength, armYLength } = firstPeakState(amplitude, frequency)
  const xMove = armXLength - BASE_ARM_LENGTH
  const yMove = armYLength - BASE_ARM_LENGTH
  return xMove * yMove < 0 ? 'opposite-ways' : 'same-way'
}

export function afterOutcome(
  amplitude: number,
  frequency: number,
  cycles: number = RUN_CYCLES
): AfterChoice {
  const { armXLength, armYLength } = armLengthsAfterRun(amplitude, frequency, cycles)
  const move = (armXLength - BASE_ARM_LENGTH) + (armYLength - BASE_ARM_LENGTH)
  const bothAtRest = armXLength === BASE_ARM_LENGTH && armYLength === BASE_ARM_LENGTH
  if (bothAtRest) return 'back-to-original'
  return move > 0 ? 'longer' : 'shorter'
}

export function directionGuessMatches(
  choice: DirectionChoice,
  amplitude: number,
  frequency: number
): boolean {
  return choice === directionOutcome(amplitude, frequency)
}

export function afterGuessMatches(
  choice: AfterChoice,
  amplitude: number,
  frequency: number,
  cycles: number = RUN_CYCLES
): boolean {
  return choice === afterOutcome(amplitude, frequency, cycles)
}

export type ArrowDirection = 'up' | 'down'

// Guess 1's white mark: what the learner's answer says each arm does at the first peak
// (up = the arm gets longer, down = shorter). It is a marker for a choice, not a size.
export function directionGuessArrows(choice: DirectionChoice): {
  armX: ArrowDirection
  armY: ArrowDirection
} {
  return { armX: 'up', armY: choice === 'opposite-ways' ? 'down' : 'up' }
}

// Guess 2's white mark sits this far above or below the rest length. A marker for a choice, so
// the step says nothing about how much longer or shorter.
export const AFTER_GUESS_STEP = 0.05

export function afterGuessMarkLength(choice: AfterChoice): number {
  if (choice === 'longer') return BASE_ARM_LENGTH + AFTER_GUESS_STEP
  if (choice === 'shorter') return BASE_ARM_LENGTH - AFTER_GUESS_STEP
  return BASE_ARM_LENGTH
}

// Worked example for the note under Table 1: a change of `armChange` (in rest lengths) on an arm
// of `restLengthKm`, in metres.
export function changeInMetres(armChange: number, restLengthKm: number): number {
  return armChange * restLengthKm * 1000
}

// ---- The real event the page quotes (its "A real detection" note): GW150914 on LIGO's arms ----
// The strain and the arm length are the page's own quoted figures (specification, "Decisions
// Confirmed" item 5), not new claims.
export const REAL_STRAIN = 1e-21
export const LIGO_ARM_KM = 4

// The wave drawn here is more than 10^n times stronger than the real one (n rounded down).
export function powersOfTenAboveReal(amplitude: number): number {
  if (!(amplitude > 0)) {
    throw new RangeError('Amplitude must be positive')
  }
  return Math.floor(Math.log10(amplitude / REAL_STRAIN))
}

// The change the real strain makes to a LIGO arm, in units of 10^-18 metres.
export function realChangeIn1e18Metres(): number {
  return REAL_STRAIN * LIGO_ARM_KM * 1000 * 1e18
}

// ---------------------------------------------------------------------------------------------
// Added detail, 2026-11-28 (docs/audit/gravitational-waves/01-enrichment-draft-wording.md, approved by the owner on 2026-11-28 with "all
// defaults"). These functions hold published figures and do arithmetic on them; no existing function or number above changes. Sources are in
// the draft's source table (LIGO Lab pages, the LIGO press release of 11 February 2016 and Abbott et al., PRL 116, 061102).

export interface LigoDetectorFacts {
  armKm: number
  wavelengthNanometres: number // LIGO's laser, 1064 nm (infrared)
  mirrorMassKg: number
  bounces: number // about 300 in each arm (LIGO Lab)
  effectivePathKm: number // armKm x bounces
  realChangeMetres: number // REAL_STRAIN x arm length: the same 4e-18 m as the page's Part 3
  smallestDetectableMetres: number // LIGO's stated limit: below one ten-thousandth of a proton's width, 1e-19 m (press release)
  changeOverSmallestDetectable: number // how many times bigger the real change is than that limit
  changeOverWavelength: number // the real change as a fraction of the laser's wavelength
  drawingArms: { noWave: [number, number]; waveX: number; waveY: number } // the tutor drawing's lengths, chosen for visibility
}

export function ligoDetectorFacts(): LigoDetectorFacts {
  const armKm = LIGO_ARM_KM
  const bounces = 300
  const wavelengthNanometres = 1064
  const realChangeMetres = REAL_STRAIN * armKm * 1000
  const smallestDetectableMetres = 1e-19
  return {
    armKm,
    wavelengthNanometres,
    mirrorMassKg: 40,
    bounces,
    effectivePathKm: armKm * bounces,
    realChangeMetres,
    smallestDetectableMetres,
    changeOverSmallestDetectable: realChangeMetres / smallestDetectableMetres,
    changeOverWavelength: realChangeMetres / (wavelengthNanometres * 1e-9),
    drawingArms: { noWave: [BASE_ARM_LENGTH, BASE_ARM_LENGTH], waveX: 1.1, waveY: 0.9 },
  }
}

export interface FirstDetectionNumbers {
  utcTime: string // the paper's time
  durationSeconds: number
  initialMassesSolar: [number, number]
  finalMassSolar: number
  radiatedSolarMasses: number // 36 + 29 - 62
  radiatedSolarMassesPaper: number // the paper's 3.0 +/- 0.5
  distanceMegaparsecs: number
  distanceBillionLightYears: number // 410 Mpc x 3.2616 light-years per parsec
  falseAlarmYears: number
  sigma: number
  predictedYear: number
  detectedYear: number
  yearsWaited: number
}

export function firstDetectionNumbers(): FirstDetectionNumbers {
  const masses: [number, number] = [36, 29]
  const finalMass = 62
  const distanceMpc = 410
  return {
    utcTime: '09:50:45',
    durationSeconds: 0.2,
    initialMassesSolar: masses,
    finalMassSolar: finalMass,
    radiatedSolarMasses: masses[0] + masses[1] - finalMass,
    radiatedSolarMassesPaper: 3.0,
    distanceMegaparsecs: distanceMpc,
    distanceBillionLightYears: (distanceMpc * 3.2616) / 1000,
    falseAlarmYears: 203_000,
    sigma: 5.1,
    predictedYear: 1916,
    detectedYear: 2015,
    yearsWaited: 2015 - 1916,
  }
}

// ---------------------------------------------------------------------------------------------
// The field guide, 2026-11-28 (docs/audit/gravitational-waves/01-field-guide-draft-wording.md, approved by the owner on 2026-11-28 with "all
// defaults"). Small functions that hold published figures and do arithmetic on them, so that the guide's drawings and interactive elements type
// no number of their own (CLAUDE.md §9). Counts and plans change over time; each figure is dated in the draft's source table.

export const SPEED_OF_LIGHT_KM_PER_S = 299_792.458
export const LIGO_SITES_APART_KM = 3002 // LIGO Lab, "LIGO's Dual Detectors"

// How long light takes to cross a distance, in milliseconds.
export function lightTravelMilliseconds(distanceKm: number): number {
  return (distanceKm / SPEED_OF_LIGHT_KM_PER_S) * 1000
}

// LIGO's rule: a similar signal in both detectors more than about 10 ms apart is vetoed. The limit is the light-travel time between the sites.
export function tenMillisecondRule(gapMilliseconds: number): { kept: boolean; limitMilliseconds: number } {
  const limit = lightTravelMilliseconds(LIGO_SITES_APART_KM)
  return { kept: Math.abs(gapMilliseconds) <= limit, limitMilliseconds: limit }
}

// ---- the size ladder (section 5) ----
export const LIGO_SMALLEST_DETECTABLE_METRES = 1e-19 // LIGO press release, 11 February 2016
export const PROTON_WIDTH_METRES = 1e-15 // a standard figure; no source read
export const LIGHT_YEAR_METRES = 9.4607e15 // a standard figure; no source read
const EARTH_DIAMETER_METRES = 2 * 6.371e6 // the page's Earth radius (Gravity 9), doubled
const LISA_ARM_METRES = 2.5e9 // ESA and NASA: 2.5 million km

export type SizeLadderKey = 'ligo' | 'earth' | 'lisa' | 'star'
export interface SizeLadderEntry {
  key: SizeLadderKey
  label: string
  lengthMetres: number
  sourced: boolean // false: a standard figure with no source read
  changeMetres: number // strain x length
}

const LADDER_LENGTHS: Array<Omit<SizeLadderEntry, 'changeMetres'>> = [
  { key: 'ligo', label: "LIGO's arm", lengthMetres: LIGO_ARM_KM * 1000, sourced: true },
  { key: 'earth', label: "Earth's width", lengthMetres: EARTH_DIAMETER_METRES, sourced: false },
  { key: 'lisa', label: 'one arm of LISA', lengthMetres: LISA_ARM_METRES, sourced: true },
  { key: 'star', label: 'the nearest star (about 4 light-years)', lengthMetres: 4 * LIGHT_YEAR_METRES, sourced: false },
]

export function sizeLadder(strain: number = REAL_STRAIN): SizeLadderEntry[] {
  return LADDER_LENGTHS.map((e) => ({ ...e, changeMetres: e.lengthMetres * strain }))
}

// ---- how many detectors, and the patch of sky (section 8) ----
export const FULL_SKY_SQUARE_DEGREES = 4 * Math.PI * (180 / Math.PI) ** 2

export interface SkyPatch {
  label: string
  squareDegrees: number
  percentOfSky: number
}

export function skyPatches(): SkyPatch[] {
  const rows: Array<[string, number]> = [
    ['The whole sky', FULL_SKY_SQUARE_DEGREES],
    ['Two detectors: at most about', 1000],
    ['Two detectors: at best about', 100],
    ['With LIGO-India added: about', 10],
    ['Best so far (GW240615, three detectors)', 6],
  ]
  return rows.map(([label, squareDegrees]) => ({ label, squareDegrees, percentOfSky: (squareDegrees / FULL_SKY_SQUARE_DEGREES) * 100 }))
}

export function detectionCounts() {
  return {
    confirmedGwtc5: 390, // GWTC-5.0, 26 May 2026
    newInGwtc5: 161, // 10 April 2024 to 28 January 2025
    newInGwtc4: 128, // GWTC-4.0, 26 August 2025 (O4a)
    fourthRunApprox: 300, // KAGRA's page, 19 November 2025
  }
}

// ---- the three kinds of pitch (section 9), in hertz ----
export interface FrequencyBand {
  key: 'ground' | 'lisa' | 'pta'
  label: string
  minHz: number
  maxHz: number
  derived: boolean // true: calculated here from the periods the pages give
}

const SECONDS_PER_MONTH = 30.44 * 86_400
const SECONDS_PER_YEAR = 365.25 * 86_400
export function frequencyBands(): FrequencyBand[] {
  return [
    { key: 'ground', label: 'Ground detectors (LIGO, Virgo, KAGRA)', minHz: 10, maxHz: 2000, derived: false },
    { key: 'lisa', label: 'Space detector (LISA): seconds to hours', minHz: 1 / (3 * 3600), maxHz: 1, derived: true },
    { key: 'pta', label: 'Pulsar timing: months to decades', minHz: 1 / (30 * SECONDS_PER_YEAR), maxHz: 1 / SECONDS_PER_MONTH, derived: true },
  ]
}

// ---- LIGO's history (section 2), from Thorne and Weiss, "A Brief History of LIGO" (Caltech, 16 February 2016) ----
export interface HistoryStep {
  start: number
  end?: number
  label: string
}

export function ligoHistory() {
  const steps: HistoryStep[] = [
    { start: 1916, label: 'Einstein predicts gravitational waves' },
    { start: 1980, label: 'NSF pays for prototypes at Caltech and MIT' },
    { start: 1984, label: 'Caltech and MIT agree to build LIGO together' },
    { start: 1990, label: 'Construction approved' },
    { start: 1992, label: 'Hanford and Livingston chosen' },
    { start: 1994, end: 1998, label: 'Building the sites' },
    { start: 1999, end: 2002, label: 'Setting up and testing' },
    { start: 2002, end: 2005, label: 'First searches' },
    { start: 2005, end: 2010, label: 'Searching, nothing found' },
    { start: 2008, label: 'NSF pays for Advanced LIGO' },
    { start: 2015, label: 'First detection' },
  ]
  return { steps, yearsFromPredictionToDetection: 2015 - 1916, yearsFromJointPlanToDetection: 2015 - 1984 }
}

// ---- the detectors (section 3) ----
export interface DetectorRow {
  name: string
  where: string
  armKm: number
  planned: boolean
}

export function detectorTable(): DetectorRow[] {
  return [
    { name: 'LIGO Hanford', where: 'Washington, USA', armKm: 4, planned: false },
    { name: 'LIGO Livingston', where: 'Louisiana, USA', armKm: 4, planned: false },
    { name: 'Virgo', where: 'near Pisa, Italy', armKm: 3, planned: false },
    { name: 'KAGRA', where: 'Kamioka mine, Japan', armKm: 3, planned: false },
    { name: 'GEO600', where: 'near Hannover, Germany', armKm: 0.6, planned: false },
    { name: 'LIGO-India', where: 'near Aundha, India', armKm: 4, planned: true },
  ]
}
