// This experiment deliberately reuses earlier experiments' constants unchanged (imported, not
// redefined): the speed of light (Experiment 1), the megaparsec-to-kilometer conversion
// (Experiment 2), and the gravitational constant and kiloparsec-to-kilometer conversion
// (Experiment 4). It does not reuse Gravity and Curved Spacetime Experiment 8's code, which works in
// abstract units; it reuses that experiment's idea (the real bending angle is 4GM / (c^2 b)) in real
// units. See the specification's "Physics Model" and "Required Physics Tests".
import { REAL_SPEED_OF_LIGHT_KM_PER_S } from './hubblesLawExperiment'
import { MPC_TO_KM, REAL_UNIVERSE_AGE_YEARS } from './bigBangExperiment'
import { GRAVITATIONAL_CONSTANT_KPC_KMS2_PER_SOLAR_MASS, KM_PER_KPC } from './darkMatterExperiment'

// Given, rounded distances (Mpc) for one real situation (about the cluster Abell 1689: lens at
// redshift 0.18, source at redshift 2, flat universe, H0 = 70, matter share 30%). Not recomputed here.
export const LENS_DISTANCE_MPC = 630
export const SOURCE_DISTANCE_MPC = 1730
export const LENS_TO_SOURCE_DISTANCE_MPC = 1480

// Given, rounded real-world reference values, used only for comparison, not derived here.
export const OBSERVED_RING_ARCSECONDS = 47
export const VISIBLE_MASS_FRACTION = 0.15
export const OBSERVED_TOTAL_MASS_SOLAR_MASSES = 2.0e14

export const MIN_LENS_MASS_SOLAR_MASSES = 1e13
export const MAX_LENS_MASS_SOLAR_MASSES = 4e14

// Standard unit conversion: one radian in arcseconds.
const ARCSECONDS_PER_RADIAN = 206264.80624709636

const CURVE_POINTS = 31

// GM/c^2 in kilometers for a mass in solar masses (about 1.477 km per solar mass), derived from the
// reused constants: G (in kpc km^2/s^2 per solar mass) x km per kpc gives km^3/s^2 per solar mass.
export function gravitationalLengthKm(massSolarMasses: number): number {
  return (
    (GRAVITATIONAL_CONSTANT_KPC_KMS2_PER_SOLAR_MASS * massSolarMasses * KM_PER_KPC) /
    REAL_SPEED_OF_LIGHT_KM_PER_S ** 2
  )
}

// Angular radius of the Einstein ring, in arcseconds, for a round lens with the source exactly behind
// its center: theta = sqrt((4 G M / c^2) x D_ls / (D_l x D_s)). A standard textbook result. For a round
// lens, M is the mass inside the ring.
export function einsteinRingArcseconds(massSolarMasses: number): number {
  const fourGmOverC2Mpc = (4 * gravitationalLengthKm(massSolarMasses)) / MPC_TO_KM
  const thetaRadians = Math.sqrt(
    (fourGmOverC2Mpc * LENS_TO_SOURCE_DISTANCE_MPC) / (LENS_DISTANCE_MPC * SOURCE_DISTANCE_MPC),
  )
  return thetaRadians * ARCSECONDS_PER_RADIAN
}

// The real bending angle in arcseconds for light passing a mass at a given closest distance (km):
// 4GM / (c^2 b). Twice the ordinary-gravity value, as Experiment 8 showed.
export function bendingAngleArcseconds(massSolarMasses: number, closestApproachKm: number): number {
  return ((4 * gravitationalLengthKm(massSolarMasses)) / closestApproachKm) * ARCSECONDS_PER_RADIAN
}

// The mass (solar masses) inside a ring of a given angular radius: the ring formula run backward.
export function massInsideRingSolarMasses(ringArcseconds: number): number {
  const thetaRadians = ringArcseconds / ARCSECONDS_PER_RADIAN
  const fourGmOverC2Km =
    (thetaRadians ** 2 * LENS_DISTANCE_MPC * SOURCE_DISTANCE_MPC * MPC_TO_KM) / LENS_TO_SOURCE_DISTANCE_MPC
  return fourGmOverC2Km / (4 * gravitationalLengthKm(1))
}

export interface GravitationalLensingResult {
  massSolarMasses: number
  ringArcseconds: number
  // The closest the light passes to the cluster's center, b = theta x D_l.
  ringRadiusKm: number
  // The real bending angle at the ring's edge.
  bendingAngleArcseconds: number
  visibleOnlyMassSolarMasses: number
  visibleOnlyRingArcseconds: number
  observedRingArcseconds: number
  observedMassSolarMasses: number
  ringOverVisibleOnlyRing: number
  curve: Array<{ massSolarMasses: number; ringArcseconds: number }>
}

export function runGravitationalLensingExperiment(massSolarMasses: number): GravitationalLensingResult {
  const ringArcseconds = einsteinRingArcseconds(massSolarMasses)
  const ringRadiusKm = (ringArcseconds / ARCSECONDS_PER_RADIAN) * LENS_DISTANCE_MPC * MPC_TO_KM
  const visibleOnlyMassSolarMasses = VISIBLE_MASS_FRACTION * OBSERVED_TOTAL_MASS_SOLAR_MASSES
  const visibleOnlyRingArcseconds = einsteinRingArcseconds(visibleOnlyMassSolarMasses)
  const massRatio = MAX_LENS_MASS_SOLAR_MASSES / MIN_LENS_MASS_SOLAR_MASSES
  return {
    massSolarMasses,
    ringArcseconds,
    ringRadiusKm,
    bendingAngleArcseconds: bendingAngleArcseconds(massSolarMasses, ringRadiusKm),
    visibleOnlyMassSolarMasses,
    visibleOnlyRingArcseconds,
    observedRingArcseconds: OBSERVED_RING_ARCSECONDS,
    observedMassSolarMasses: massInsideRingSolarMasses(OBSERVED_RING_ARCSECONDS),
    ringOverVisibleOnlyRing: ringArcseconds / visibleOnlyRingArcseconds,
    // Log-spaced masses, since the allowed range spans a factor of 40.
    curve: Array.from({ length: CURVE_POINTS }, (_, i) => {
      const mass = MIN_LENS_MASS_SOLAR_MASSES * massRatio ** (i / (CURVE_POINTS - 1))
      return { massSolarMasses: mass, ringArcseconds: einsteinRingArcseconds(mass) }
    }),
  }
}

// ---------------------------------------------------------------------------------------------
// Added in the audit (2026-11-15): guess marks, tutor marking, the check-up, Table 2's comparison
// columns, the imagined ring and worked examples. The interface only displays what these functions
// return (CLAUDE.md §9, §14 "Predictions and the Real Results"). The physics above is unchanged.
// ---------------------------------------------------------------------------------------------

// Published values read on 2026-11-15 (through helper digests; to be rechecked against the live pages
// before they are printed).
// Broadhurst and others 2005 (arXiv:astro-ph/0409132): an Einstein radius "approximately 50 arcsec ...
// based on the radius of curvature of a giant low surface-brightness arc" (no source redshift seen);
// cluster redshift 0.18. The page keeps its given 47 arcseconds; this is shown beside it.
export const PUBLISHED_BROADHURST = { einsteinRadiusArcseconds: 50, clusterRedshift: 0.18 }
// Planck 2018 VI (arXiv:1807.06209), abstract: baryon density 0.0224 (Omega_b h^2), H0 = 67.4,
// matter density 0.315. The universal baryon fraction is worked out here from them.
export const PUBLISHED_PLANCK_BARYONS = { omegaBaryonH2: 0.0224, hubbleConstant: 67.4, omegaMatter: 0.315 }
// Gonzalez and others 2013 (arXiv:1309.3565), abstract: for M500 > 2e14 the total baryon fractions
// are on average 7% below the universal value from the Planck analysis.
export const PUBLISHED_GONZALEZ_BELOW_UNIVERSAL_PERCENT = 7
// NASA, "The Hubble constant and the tension" (4 August 2025), read for Cosmology 6: space
// telescopes about 70 to 76, the microwave background about 67 to 68.
export const PUBLISHED_NASA_HUBBLE_RANGES = {
  spaceTelescopes: { low: 70, high: 76 },
  microwaveBackground: { low: 67, high: 68 },
}

export type RingSizeGuess = 'larger' | 'same' | 'smaller'
export type FourTimesGuess = 'four' | 'two' | 'same'

// Guess 2 asks about four times the mass; the multiples of the ring that each answer stands for.
export const FOUR_TIMES_MASS_FACTOR = 4
export const GUESS_RING_MULTIPLES: Record<FourTimesGuess, number> = { four: 4, two: 2, same: 1 }
// Guess 1's arrow has a fixed length (in arcseconds on the sky picture) that means nothing as a number.
export const GUESS_ARROW_LENGTH_ARCSECONDS = 8

const SAME_TOLERANCE = 1e-9

// The mass the visible matter alone makes up (15% of the observed total).
export function visibleOnlyMassSolarMasses(): number {
  return VISIBLE_MASS_FRACTION * OBSERVED_TOTAL_MASS_SOLAR_MASSES
}
export function visibleOnlyRingArcseconds(): number {
  return einsteinRingArcseconds(visibleOnlyMassSolarMasses())
}

// ---- What the model actually gives (the tutor marks each guess; Results does not) ----------------

// Guess 1: the observed ring (more mass) against the visible-only ring (less mass).
export function actualRingSize(): RingSizeGuess {
  const ratio = einsteinRingArcseconds(OBSERVED_TOTAL_MASS_SOLAR_MASSES) / visibleOnlyRingArcseconds()
  if (Math.abs(ratio - 1) < SAME_TOLERANCE) return 'same'
  return ratio > 1 ? 'larger' : 'smaller'
}

// Guess 2: the ring for four times the visible mass, as a multiple of the visible-only ring, mapped to
// whichever answer (four times, twice, the same) it is closest to.
export function fourTimesRingMultiple(): number {
  return einsteinRingArcseconds(FOUR_TIMES_MASS_FACTOR * visibleOnlyMassSolarMasses()) / visibleOnlyRingArcseconds()
}
export function actualFourTimes(): FourTimesGuess {
  const multiple = fourTimesRingMultiple()
  const answers = Object.entries(GUESS_RING_MULTIPLES) as Array<[FourTimesGuess, number]>
  return answers.reduce((best, a) => (Math.abs(a[1] - multiple) < Math.abs(best[1] - multiple) ? a : best))[0]
}

export function ringSizeGuessMatches(guess: RingSizeGuess): boolean {
  return guess === actualRingSize()
}
export function fourTimesGuessMatches(guess: FourTimesGuess): boolean {
  return guess === actualFourTimes()
}

// ---- The white guess marks ---------------------------------------------------------------------------

// Guess 1 (marker only): an arrow starting on the visible-only ring pointing outward, inward, or a small
// ring on the ring for "the same size". The arrow's length is fixed.
export interface RingSizeGuessMarker {
  fromArcseconds: number
  toArcseconds: number
  kind: 'out' | 'in' | 'ring'
}
export function ringSizeGuessMarker(guess: RingSizeGuess): RingSizeGuessMarker {
  const from = visibleOnlyRingArcseconds()
  const to = guess === 'larger' ? from + GUESS_ARROW_LENGTH_ARCSECONDS : guess === 'smaller' ? from - GUESS_ARROW_LENGTH_ARCSECONDS : from
  return { fromArcseconds: from, toArcseconds: to, kind: guess === 'larger' ? 'out' : guess === 'smaller' ? 'in' : 'ring' }
}

// Guess 2: a white ring at the guessed multiple of the visible-only ring's radius, and a white point on
// the graph at four times the visible mass at that ring size.
export interface FourTimesGuessMark {
  multiple: number
  ringArcseconds: number
  massSolarMasses: number
}
export function fourTimesGuessMark(guess: FourTimesGuess): FourTimesGuessMark {
  const multiple = GUESS_RING_MULTIPLES[guess]
  return {
    multiple,
    ringArcseconds: multiple * visibleOnlyRingArcseconds(),
    massSolarMasses: FOUR_TIMES_MASS_FACTOR * visibleOnlyMassSolarMasses(),
  }
}

// The imagined counterpart (drawn in another colour and called "imagined"): the ring for four times the
// visible mass, and its point on the graph curve.
export interface ImaginedFourTimes {
  massSolarMasses: number
  ringArcseconds: number
}
export function imaginedFourTimes(): ImaginedFourTimes {
  const massSolarMasses = FOUR_TIMES_MASS_FACTOR * visibleOnlyMassSolarMasses()
  return { massSolarMasses, ringArcseconds: einsteinRingArcseconds(massSolarMasses) }
}

// What the tutor says about each guess: whether it matches, and the numbers it is compared with.
export interface RingSizeMarking {
  matches: boolean
  actual: RingSizeGuess
  visibleRingArcseconds: number
  observedRingArcseconds: number
}
export function markRingSizeGuess(guess: RingSizeGuess): RingSizeMarking {
  return {
    matches: ringSizeGuessMatches(guess),
    actual: actualRingSize(),
    visibleRingArcseconds: visibleOnlyRingArcseconds(),
    observedRingArcseconds: einsteinRingArcseconds(OBSERVED_TOTAL_MASS_SOLAR_MASSES),
  }
}
export interface FourTimesMarking {
  matches: boolean
  actual: FourTimesGuess
  visibleRingArcseconds: number
  fourTimesRingArcseconds: number
  multiple: number
}
export function markFourTimesGuess(guess: FourTimesGuess): FourTimesMarking {
  return {
    matches: fourTimesGuessMatches(guess),
    actual: actualFourTimes(),
    visibleRingArcseconds: visibleOnlyRingArcseconds(),
    fourTimesRingArcseconds: imaginedFourTimes().ringArcseconds,
    multiple: fourTimesRingMultiple(),
  }
}

// ---- Readings (no accepted range, so only "less", "more" or "the same") ----------------------------------

export type CheckUpReading = 'less' | 'more' | 'the same' | 'calculated here only'

export function readingAgainst(value: number, reference: number, uncertainty = 0): 'less' | 'more' | 'the same' {
  const difference = value - reference
  if (Math.abs(difference) <= uncertainty) return 'the same'
  return difference < 0 ? 'less' : 'more'
}

// (value - reference) / reference, in percent.
export function percentDifference(value: number, reference: number): number {
  return ((value - reference) / reference) * 100
}

// ---- The visible share worked out from two papers ------------------------------------------------------

export interface WorkedVisibleShare {
  universalPercent: number
  clusterPercent: number
}
// Universal baryon fraction = (Omega_b h^2 / h^2) / Omega_m with h = H0 / 100; clusters are 7% below it.
export function workedOutVisibleShare(): WorkedVisibleShare {
  const h = PUBLISHED_PLANCK_BARYONS.hubbleConstant / 100
  const universal = PUBLISHED_PLANCK_BARYONS.omegaBaryonH2 / (h * h) / PUBLISHED_PLANCK_BARYONS.omegaMatter
  return {
    universalPercent: universal * 100,
    clusterPercent: universal * (1 - PUBLISHED_GONZALEZ_BELOW_UNIVERSAL_PERCENT / 100) * 100,
  }
}

// ---- The check-up (Table 1): every row independent of the learner's Part 2 mass -----------------------

export interface CheckUpRow {
  // a: visible-only ring against the observed ring (arcseconds); b: the mass inside the observed ring
  // (solar masses); c: the visible share against the worked-out share (percent); d: the ring for four
  // times the visible mass against the visible-only ring (arcseconds).
  id: 'a' | 'b' | 'c' | 'd'
  thisPage: number
  beside: number | null
  difference: number | null
  reading: CheckUpReading
}
export function checkUp(): CheckUpRow[] {
  const visibleRing = visibleOnlyRingArcseconds()
  const observedRing = OBSERVED_RING_ARCSECONDS
  const share = workedOutVisibleShare().clusterPercent
  const pageShare = VISIBLE_MASS_FRACTION * 100
  const four = imaginedFourTimes().ringArcseconds
  return [
    { id: 'a', thisPage: visibleRing, beside: observedRing, difference: visibleRing - observedRing, reading: readingAgainst(visibleRing, observedRing) },
    { id: 'b', thisPage: massInsideRingSolarMasses(OBSERVED_RING_ARCSECONDS), beside: null, difference: null, reading: 'calculated here only' },
    { id: 'c', thisPage: pageShare, beside: share, difference: pageShare - share, reading: readingAgainst(pageShare, share) },
    { id: 'd', thisPage: four, beside: visibleRing, difference: four - visibleRing, reading: 'calculated here only' },
  ]
}

// ---- Table 2 and "What your numbers show": the learner's own mass (Part 2) ----------------------------------

export interface YourComparison {
  massSolarMasses: number
  ringArcseconds: number
  ringOverVisibleRing: number
  massOverVisibleMass: number
  againstObserved: { differenceArcseconds: number; reading: 'less' | 'more' | 'the same' }
  againstBroadhurst: { differenceArcseconds: number; reading: 'less' | 'more' | 'the same' }
}
export function yourComparison(massSolarMasses: number): YourComparison {
  const ring = einsteinRingArcseconds(massSolarMasses)
  return {
    massSolarMasses,
    ringArcseconds: ring,
    ringOverVisibleRing: ring / visibleOnlyRingArcseconds(),
    massOverVisibleMass: massSolarMasses / visibleOnlyMassSolarMasses(),
    againstObserved: { differenceArcseconds: ring - OBSERVED_RING_ARCSECONDS, reading: readingAgainst(ring, OBSERVED_RING_ARCSECONDS) },
    againstBroadhurst: {
      differenceArcseconds: ring - PUBLISHED_BROADHURST.einsteinRadiusArcseconds,
      reading: readingAgainst(ring, PUBLISHED_BROADHURST.einsteinRadiusArcseconds),
    },
  }
}

// ---- Worked examples quoted in the page -------------------------------------------------------------------

// A coin of a given width looks one arcsecond wide from this distance (km): width / (1 arcsecond in radians).
export function coinDistanceKm(coinWidthCm = 1): number {
  return coinWidthCm / 100 / (1 / ARCSECONDS_PER_RADIAN) / 1000
}

// The two real rings side by side, and the mass behind the observed one.
export interface RingComparisonExample {
  visibleRingArcseconds: number
  observedRingArcseconds: number
  differenceArcseconds: number
  ratio: number
  observedMassSolarMasses: number
  visibleMassSolarMasses: number
  massRatio: number
}
export function ringComparisonExample(): RingComparisonExample {
  const visible = visibleOnlyRingArcseconds()
  const observedMass = massInsideRingSolarMasses(OBSERVED_RING_ARCSECONDS)
  return {
    visibleRingArcseconds: visible,
    observedRingArcseconds: OBSERVED_RING_ARCSECONDS,
    differenceArcseconds: OBSERVED_RING_ARCSECONDS - visible,
    ratio: OBSERVED_RING_ARCSECONDS / visible,
    observedMassSolarMasses: observedMass,
    visibleMassSolarMasses: visibleOnlyMassSolarMasses(),
    massRatio: observedMass / visibleOnlyMassSolarMasses(),
  }
}

// The ring formula step by step (held until after the run: it shows the square root).
export interface RingFormulaExample {
  massSolarMasses: number
  gravitationalLengthKm: number
  fourGmOverC2Mpc: number
  distanceFactor: number
  radians: number
  arcseconds: number
}
export function ringFormulaExample(massSolarMasses: number = OBSERVED_TOTAL_MASS_SOLAR_MASSES): RingFormulaExample {
  const length = gravitationalLengthKm(massSolarMasses)
  const fourGmOverC2Mpc = (4 * length) / MPC_TO_KM
  const distanceFactor = LENS_TO_SOURCE_DISTANCE_MPC / (LENS_DISTANCE_MPC * SOURCE_DISTANCE_MPC)
  const radians = Math.sqrt(fourGmOverC2Mpc * distanceFactor)
  return { massSolarMasses, gravitationalLengthKm: length, fourGmOverC2Mpc, distanceFactor, radians, arcseconds: radians * ARCSECONDS_PER_RADIAN }
}

// The real bend at the ring's edge for the observed ring (arcseconds).
export function observedBendArcseconds(): number {
  return runGravitationalLensingExperiment(OBSERVED_TOTAL_MASS_SOLAR_MASSES).bendingAngleArcseconds
}

// ---- Added detail (2026-11-30): where the page's numbers come from, and how sure they are ----------------------------------------------

// Published values read on 2026-11-30 (docs/audit/cosmology/07-enrichment-draft-wording.md, section 0; each checked against raw page text).
// Coe and others 2010 (arXiv:1005.0398), abstract: "an Einstein radius of RE = 47.0" +/- 1.2" (143 +3/-4 kpc) for a lensed source at zs = 2";
// "135 images of 42 galaxies"; "Mvir = 2.0 +0.5/-0.3 x 10^15 Msun / h70 ... within the virial radius rvir = 3.0 +/- 0.2 Mpc / h70".
export const PUBLISHED_COE_2010 = {
  einsteinRadiusArcseconds: 47.0,
  uncertaintyArcseconds: 1.2,
  einsteinRadiusKpc: 143,
  sourceRedshift: 2,
  virialMassSolarMasses: 2.0e15,
  virialRadiusMpc: 3.0,
  lensedImages: 135,
  lensedGalaxies: 42,
}
// Umetsu and others 2015 (arXiv:1503.01482): "theta_Ein = 47.0'' +/- 1.2'' for a fiducial source at zs = 2"; gas mass fraction within 0.9 Mpc
// f_gas = 0.100 (+0.031 -0.016).
export const PUBLISHED_UMETSU_2015 = {
  einsteinRadiusArcseconds: 47.0,
  uncertaintyArcseconds: 1.2,
  sourceRedshift: 2,
  gasFraction: 0.1,
  gasFractionUpper: 0.031,
  gasFractionLower: 0.016,
  radiusMpc: 0.9,
}
// Limousin and others 2007 (astro-ph/0612165), body text: "the projected mass enclosed within the Einstein radius for Abell 1689 is
// M(45'') = 1.91 +/- 0.27 x 10^14 h70 Msun". The source redshift behind the 45'' was not found in the text read.
export const PUBLISHED_LIMOUSIN_2007 = { massSolarMasses: 1.91e14, uncertaintySolarMasses: 0.27e14, radiusArcseconds: 45 }
// Andersson and Madejski 2004 (astro-ph/0401604), abstract: "f_gas = 0.072 +/- 0.008".
export const PUBLISHED_ANDERSSON_MADEJSKI_2004 = { gasFraction: 0.072, uncertainty: 0.008 }
// Broadhurst and others 2005 (astro-ph/0409132), text (not the abstract): "an Einstein radius of approximately 50''", "theta_e = 40-55''",
// the radial critical curve "about 17''".
export const PUBLISHED_BROADHURST_TEXT = { einsteinRadiusArcseconds: 50, lowArcseconds: 40, highArcseconds: 55, radialCriticalArcseconds: 17 }

// The visible shares of the tutor's "how sure are the numbers": this page's 15 percent, Umetsu's 10 percent gas, Andersson and Madejski's 7.2 percent gas.
export const VISIBLE_SHARE_EXAMPLES = [VISIBLE_MASS_FRACTION, PUBLISHED_UMETSU_2015.gasFraction, PUBLISHED_ANDERSSON_MADEJSKI_2004.gasFraction]

// The ring the visible matter alone would make if it were this share of the observed total mass (the page's own ring formula).
export function visibleOnlyRingForShare(share: number): number {
  return einsteinRingArcseconds(share * OBSERVED_TOTAL_MASS_SOLAR_MASSES)
}
// How many times as wide the observed ring is as that visible-only ring: 1 / sqrt(share).
export function ringRatioForShare(share: number): number {
  return einsteinRingArcseconds(OBSERVED_TOTAL_MASS_SOLAR_MASSES) / visibleOnlyRingForShare(share)
}
// How many times the visible mass the cluster needs: 1 / share.
export function massRatioForShare(share: number): number {
  return OBSERVED_TOTAL_MASS_SOLAR_MASSES / (share * OBSERVED_TOTAL_MASS_SOLAR_MASSES)
}
export interface VisibleShareRow {
  share: number
  visibleOnlyRingArcseconds: number
  ringRatio: number
  massRatio: number
}
export function visibleShareRows(): VisibleShareRow[] {
  return VISIBLE_SHARE_EXAMPLES.map((share) => ({
    share,
    visibleOnlyRingArcseconds: visibleOnlyRingForShare(share),
    ringRatio: ringRatioForShare(share),
    massRatio: massRatioForShare(share),
  }))
}

// The mass inside a ring grows as the ring's radius squared (for fixed distances), so a mass measured inside one radius gives a rough mass inside another.
export function massAtRadiusScaled(massSolarMasses: number, fromArcseconds: number, toArcseconds: number): number {
  return massSolarMasses * (toArcseconds / fromArcseconds) ** 2
}

// Limousin's mass scaled from 45'' to this page's 47'' ring, and its difference from this page's mass inside that ring.
export function limousinComparison(): { scaledMassSolarMasses: number; pageMassSolarMasses: number; percentAbovePublished: number } {
  const scaled = massAtRadiusScaled(
    PUBLISHED_LIMOUSIN_2007.massSolarMasses,
    PUBLISHED_LIMOUSIN_2007.radiusArcseconds,
    OBSERVED_RING_ARCSECONDS,
  )
  return {
    scaledMassSolarMasses: scaled,
    pageMassSolarMasses: OBSERVED_TOTAL_MASS_SOLAR_MASSES,
    percentAbovePublished: percentDifference(OBSERVED_TOTAL_MASS_SOLAR_MASSES, PUBLISHED_LIMOUSIN_2007.massSolarMasses),
  }
}

// The mass inside the ring as a fraction of the whole cluster's virial mass in Coe and others' fit (0.1: the ring weighs only the middle).
export function ringMassShareOfVirialMass(): number {
  return OBSERVED_TOTAL_MASS_SOLAR_MASSES / PUBLISHED_COE_2010.virialMassSolarMasses
}

// ---- The Gravitational Lensing field guide (Step 10, 15 December 2026; docs/audit/cosmology/07-fieldguide-draft-wording.md) ----
// Figures read as raw text on 2026-12-15: NASA's Hubble release on Earendel (30 March 2022: "12.9 billion years", "magnified a thousandfold or more", "at least 50 times the mass of our Sun"),
// NASA's Webb release (9 August 2023: "at least 4,000"), NASA's Refsdal pages (cluster "about five billion years", supernova 9.3 billion light-years, four images spotted 11 November 2014,
// reappearance 11 December 2015), ESA's Euclid ring page (NGC 6505 about 590 million light-years, the background galaxy 4.42 billion light-years, "less than 1000 strong lenses were known",
// "around 100 000" expected) and ESA/Webb's COSMOS-Web page (42,000 galaxies inspected, more than 400 candidates). The age of the universe is this project's 13.8 billion years. No new physics:
// subtraction, division and a date difference.
export interface LensedRecord {
  id: 'euclidRing' | 'refsdal' | 'earendel'
  sourceBillionLightYears: number
  lensBillionLightYears: number | null
}
export const LENSED_RECORDS: LensedRecord[] = [
  { id: 'euclidRing', sourceBillionLightYears: 4.42, lensBillionLightYears: 0.59 },
  { id: 'refsdal', sourceBillionLightYears: 9.3, lensBillionLightYears: 5 },
  { id: 'earendel', sourceBillionLightYears: 12.9, lensBillionLightYears: null },
]
export const RECORD_AXIS_BILLION_LIGHT_YEARS = { min: 0, max: 14 }

export function recordFraction(billionLightYears: number): number {
  const { min, max } = RECORD_AXIS_BILLION_LIGHT_YEARS
  return Math.max(0, Math.min(1, (billionLightYears - min) / (max - min)))
}

const UNIVERSE_AGE_BILLION_YEARS = REAL_UNIVERSE_AGE_YEARS / 1e9

// How old the universe was when light that has travelled for a given time set out: the age now minus the travel time (never below zero), and its share of the age now.
export function ageWhenLightLeftBillionYears(travelBillionYears: number): number {
  if (!(travelBillionYears >= 0)) throw new RangeError('The travel time must not be negative')
  return Math.max(0, UNIVERSE_AGE_BILLION_YEARS - travelBillionYears)
}

export function ageShareWhenLightLeft(travelBillionYears: number): number {
  return ageWhenLightLeftBillionYears(travelBillionYears) / UNIVERSE_AGE_BILLION_YEARS
}

export const EARENDEL = { travelBillionYears: 12.9, nasaSaysPercentOfCurrentAge: 7, hubbleMagnificationAtLeast: 1000, webbMagnificationAtLeast: 4000, massAtLeastSuns: 50 }

// NASA gives the dates the four images were spotted (11 November 2014) and the predicted reappearance was detected (11 December 2015).
export function refsdalDaysBetweenSightings(): number {
  return Math.round((Date.UTC(2015, 11, 11) - Date.UTC(2014, 10, 11)) / 86_400_000)
}

export const STRONG_LENS_COUNTS = { knownBefore: 1000, expected: 100_000 }
export function strongLensGrowthFactor(): number {
  return STRONG_LENS_COUNTS.expected / STRONG_LENS_COUNTS.knownBefore
}

export const WEBB_COWLS = { galaxiesInspected: 42_000, candidates: 400 }
export function cowlsOneIn(): number {
  return WEBB_COWLS.galaxiesInspected / WEBB_COWLS.candidates
}
