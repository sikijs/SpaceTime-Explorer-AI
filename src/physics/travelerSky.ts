import { DEFAULT_SOURCE_NM, everydayFrequencyFactorOf, frequencyFactorFromTravelerAngle, frequencyFactorOf, runDoppler } from './dopplerShift'
import type { DopplerStar } from './dopplerShift'
import { SPEED_OF_LIGHT_KM_PER_S } from './aberration'

// Spacetime Geometry, Experiment 9: the traveler's whole sky (docs/experiments/spacetime-geometry/09-the-travelers-whole-sky.md).
// Units: c = 1, so a speed is a fraction of the speed of light (written β in the specification). Angles are in degrees, measured from
// the direction of travel, as in aberration.ts: 0 is straight ahead, 90 is sideways, 180 is straight behind.
// Only the brightness of each star is new here: its direction (Experiment 7) and its color (Experiment 8) come from the earlier modules.
//
// The rule: light from a star arrives as photons. The traveler meets them f' ÷ f times as often as the lab, and each carries f' ÷ f times
// the energy, so the energy arriving each second on a surface facing the star changes by (f' ÷ f)², which is
// ((1 + β cos θ) ÷ D)² for a star the lab sees at angle θ, with D = √(1 − β²). This is the brightness of a point source, as an
// instrument measures it; it is not the brightness of an extended object or of the whole sky.

// B' ÷ B for a star the lab sees at angle θ: the square of the color's shift factor. Above 1 is brighter, below 1 dimmer.
export function brightnessFactorOf(labAngleDegrees: number, speed: number): number {
  return frequencyFactorOf(labAngleDegrees, speed) ** 2
}

// The same factor written with the traveler's own angle θ' for the same star: (D ÷ (1 − β cos θ'))².
export function brightnessFactorFromTravelerAngle(travelerAngleDegrees: number, speed: number): number {
  return frequencyFactorFromTravelerAngle(travelerAngleDegrees, speed) ** 2
}

// The everyday (non-relativistic) factor for the same two effects, for an observer moving toward the star: (1 + β cos θ)². Used by the
// tutor's comparison. The relativistic factor is this divided by D².
export function everydayBrightnessFactorOf(labAngleDegrees: number, speed: number): number {
  return everydayFrequencyFactorOf(labAngleDegrees, speed) ** 2
}

export interface TravelerSkyStar extends DopplerStar {
  brightnessFactor: number // B' ÷ B
}

export interface TravelerSkyResult {
  speed: number
  timeDilationFactor: number // D, as in Experiment 3
  sourceNm: number // the lab's wavelength for every star
  stars: TravelerSkyStar[]
  towardBlueCount: number // stars with f' ÷ f above 1 (Experiment 8)
  towardRedCount: number
  brighterCount: number // stars with B' ÷ B above 1
  dimmerCount: number // stars with B' ÷ B below 1
  labCrossingAngle: number | null // where f' ÷ f and B' ÷ B are exactly 1, in the lab's sky
  travelerCrossingAngle: number | null // the same line in the traveler's sky
}

const TOLERANCE = 1e-9

// The ring of `starCount` stars (as in Experiments 7 and 8), each with the traveler's angle, the color's shift factor, the wavelength and
// range of the light the traveler measures, and the brightness factor.
export function runTravelerSky(speed: number, sourceNm = DEFAULT_SOURCE_NM, starCount = 24): TravelerSkyResult {
  const doppler = runDoppler(speed, sourceNm, starCount)
  const stars: TravelerSkyStar[] = doppler.stars.map((star) => ({ ...star, brightnessFactor: star.factor ** 2 }))
  return {
    speed,
    timeDilationFactor: doppler.timeDilationFactor,
    sourceNm: doppler.sourceNm,
    stars,
    towardBlueCount: doppler.towardBlueCount,
    towardRedCount: doppler.towardRedCount,
    brighterCount: stars.filter((star) => star.brightnessFactor > 1 + TOLERANCE).length,
    dimmerCount: stars.filter((star) => star.brightnessFactor < 1 - TOLERANCE).length,
    labCrossingAngle: doppler.labCrossingAngle,
    travelerCrossingAngle: doppler.travelerCrossingAngle,
  }
}

// ---- Added for the audit (docs/audit/spacetime-geometry/09-draft-wording.md, approved 2026-11-24). Nothing above this line changed. ----

export type BrightnessGuess = 'brighter' | 'same' | 'dimmer'

// Where a guess is drawn on the brightness bar. A guess has no size, only a direction, so its marker stands one step (a factor of ten)
// to the right of the lab's line for "brighter", on the line for "the same", and one step to the left for "dimmer".
export function guessMarkerFactor(guess: BrightnessGuess): number {
  return guess === 'brighter' ? 10 : guess === 'dimmer' ? 0.1 : 1
}

// Whether a brightness factor means brighter, the same or dimmer than the lab sees the star (1 within 1e-9 is "the same").
export function outcomeOfFactor(factor: number): BrightnessGuess {
  return Math.abs(factor - 1) < TOLERANCE ? 'same' : factor > 1 ? 'brighter' : 'dimmer'
}

// Einstein 1905, section 7: the strength of a light wave seen from a moving system changes as A'² ÷ A² = (1 − cos φ · v/c)² ÷ (1 − v²/c²),
// where φ is the angle between the line source-observer and the observer's velocity. For a star the lab sees at angle θ from straight
// ahead, φ = 180° − θ. For a plane wave the energy per volume (section 8) is proportional to A², and the energy flowing onto a surface
// facing the star is proportional to the energy per volume, so this ratio should equal the brightness factor. It is written here from the
// wave's side, without the photon route, so that the two can be compared.
export function waveStrengthRatioOf(labAngleDegrees: number, speed: number): number {
  if (!Number.isFinite(labAngleDegrees)) throw new RangeError('The angle must be a finite number.')
  if (!(speed >= 0 && speed < 1)) throw new RangeError('The speed must be at least 0 and less than 1 (as a fraction of the speed of light).')
  const phi = ((180 - labAngleDegrees) * Math.PI) / 180
  return (1 - Math.cos(phi) * speed) ** 2 / (1 - speed * speed)
}

export type CheckUpReading = 'the same' | 'more' | 'less'

export interface CheckUpRow {
  star: string
  labAngle: number
  expected: number // Einstein 1905, section 7: A'² ÷ A²
  found: number // this page's brightness factor
  reading: CheckUpReading // the page's number against the expected one
}

// The three rows of the Results check-up: straight ahead, the star the lab sees sideways, and straight behind.
export function checkUpRows(speed: number): CheckUpRow[] {
  return [
    { star: 'Straight ahead (0°)', labAngle: 0 },
    { star: 'Sideways (90°)', labAngle: 90 },
    { star: 'Straight behind (180°)', labAngle: 180 },
  ].map(({ star, labAngle }) => {
    const expected = waveStrengthRatioOf(labAngle, speed)
    const found = brightnessFactorOf(labAngle, speed)
    const reading: CheckUpReading = Math.abs(found - expected) < TOLERANCE * Math.max(1, expected) ? 'the same' : found > expected ? 'more' : 'less'
    return { star, labAngle, expected, found, reading }
  })
}

// ---- Added detail (2 December 2026, docs/audit/spacetime-geometry/09-enrichment-draft-wording.md, approved by the owner the same day).
// Sources (abstracts only, read the same day): van Kerkwijk and others, "Observations of Doppler Boosting in Kepler Lightcurves" (Astrophys. J. 715, 51, 2010; arXiv
// 1001.4539): the brightness of KOI 74 changes as its star orbits, "due to Doppler boosting", giving a radial velocity "accurate to 1 km/s". Faigler and Mazeh,
// "Photometric detection of non-transiting short-period low-mass companions through the beaming, ellipsoidal and reflection effects in Kepler and CoRoT lightcurves"
// (arXiv 1106.2713): amplitudes "as small as one part in 10,000 of the stellar flux". Loeb and Gaudi (Astrophys. J. Letters, 2003; arXiv astro-ph/0303212): "an
// amplitude of (3-alpha)K/c", where K is the reflex radial velocity amplitude and alpha is the logarithmic slope of the source's spectral flux.
export const VAN_KERKWIJK_RADIAL_VELOCITY_ACCURACY_KM_PER_S = 1
export const FAIGLER_MAZEH_SMALLEST_AMPLITUDE = 1e-4
// An assumption of the tutor's worked check, not a published value: (3 − α) taken as 3, that is, a flat spectrum (α = 0).
export const ASSUMED_SPECTRAL_SLOPE = 0

// The size of the brightness change of a star that moves toward and away from us along the line of sight at `speedKmPerS` (Loeb and Gaudi's amplitude): (3 − α) K ÷ c.
// It is for a moving source; this page's traveler is a moving observer, so the formulas differ (see travelerSmallSpeedBrightnessChange).
export function movingStarBrightnessChange(speedKmPerS: number, spectralSlope: number): number {
  if (!(Number.isFinite(speedKmPerS) && speedKmPerS >= 0 && speedKmPerS < SPEED_OF_LIGHT_KM_PER_S)) {
    throw new RangeError(`the speed must be from 0 up to, but not including, c, got ${speedKmPerS} km/s`)
  }
  if (!Number.isFinite(spectralSlope)) throw new RangeError(`the spectral slope must be a finite number, got ${spectralSlope}`)
  return ((3 - spectralSlope) * speedKmPerS) / SPEED_OF_LIGHT_KM_PER_S
}

// This page's rule at a small speed, for a star straight ahead: ((1 + β) ÷ D)² − 1 is about 2β. Computed here, not a published value.
export function travelerSmallSpeedBrightnessChange(speed: number): number {
  if (!(Number.isFinite(speed) && speed >= 0 && speed < 1)) throw new RangeError(`the speed must be from 0 up to, but not including, c, got ${speed}`)
  return 2 * speed
}


// ---- Field guide (Step 10, 19 December 2026; docs/audit/spacetime-geometry/09-fieldguide-draft-wording.md) ----
// Sources read on 19 December 2026 (through helpers, not by me): NASA's LAMBDA COBE slide captions (Slide 27: the dipole "is about a hundred times stronger than the cosmic microwave
// background anisotropy" and "must be subtracted before the anisotropy can be seen", "only one thousandth the brightness of the sky"; Slide 28: the anisotropy is "a part in one hundred
// thousand"; Slide 37: a "2.728 (+/- 0.004) degree Kelvin blackbody"); NASA's Astronomy Picture of the Day for 3 April 2022, "CMB Dipole: Speeding Through the Universe" (microwave light in
// the Earth's direction of motion "appears blueshifted and hence hotter", the opposite side "redshifted and colder"; "the Local Group moves at about 600 kilometers per second"); Brandeker,
// "What would a relativistic interstellar traveller see?" (Physics FAQ, math.ucr.edu, 2002: "at 0.99c almost all visible radiation from the universe is confined to a region 10 degrees in
// radius"; to see stars fly by like in sci-fi series "on the order of light years per experienced ship second", "0.9999999999999994c, or (1 − 6×10−16)c"). The Sun's 369 km/s is Planck's.
export const CMB_TEMPERATURE_KELVIN = 2.728
export const CMB_ANISOTROPY_FRACTION = 1e-5
export const NASA_LOCAL_GROUP_SPEED_KM_PER_S = 600
export const SUN_SPEED_THROUGH_CMB_KM_PER_S = 369
export const BRANDEKER_CONE_DEGREES = 10
export const BRANDEKER_CONE_SPEED = 0.99
export const BRANDEKER_STREAK_ONE_MINUS_SPEED = 6e-16
const SECONDS_PER_JULIAN_YEAR = 365.25 * 86_400

function assertSpeed(speed: number): void {
  if (!(Number.isFinite(speed) && speed >= 0 && speed < 1)) throw new RangeError(`the speed must be from 0 up to, but not including, c, got ${speed}`)
}

// The temperature (kelvin) of a blackbody glow of `labKelvin` seen by a traveler at `speed` in the direction the traveler sees at angle θ' from straight ahead: the glow's
// frequencies are multiplied by D ÷ (1 − β cos θ') (Experiment 8's rule), and a blackbody's temperature scales with its frequencies.
export function glowTemperatureKelvin(speed: number, travelerAngleDegrees: number, labKelvin = CMB_TEMPERATURE_KELVIN): number {
  assertSpeed(speed)
  if (!(Number.isFinite(labKelvin) && labKelvin > 0)) throw new RangeError(`the temperature must be positive, got ${labKelvin}`)
  return labKelvin * frequencyFactorFromTravelerAngle(travelerAngleDegrees, speed)
}

// The size of the dipole for an observer at `speedKmPerS`: T × (speed ÷ c), in millikelvin (the first-order size of the warm and cool poles).
export function dipoleAmplitudeMilliKelvin(speedKmPerS: number, labKelvin = CMB_TEMPERATURE_KELVIN): number {
  if (!(Number.isFinite(speedKmPerS) && speedKmPerS >= 0 && speedKmPerS < SPEED_OF_LIGHT_KM_PER_S)) throw new RangeError(`the speed must be from 0 up to, but not including, c, got ${speedKmPerS} km/s`)
  return labKelvin * (speedKmPerS / SPEED_OF_LIGHT_KM_PER_S) * 1000
}

// How many times bigger the dipole is than the fluctuations beyond it: (speed ÷ c) ÷ (the fluctuations' fraction of the temperature).
export function dipoleToAnisotropyRatio(speedKmPerS: number, anisotropyFraction = CMB_ANISOTROPY_FRACTION): number {
  if (!(anisotropyFraction > 0)) throw new RangeError(`the fraction must be positive, got ${anisotropyFraction}`)
  return speedKmPerS / SPEED_OF_LIGHT_KM_PER_S / anisotropyFraction
}

// Of an even glow (a glow that is the same in every direction for the lab), the share of its ENERGY that the traveler receives from within `coneDegrees` of straight ahead.
// An even glow's energy per patch of the traveler's sky is (f' ÷ f)⁴ times the lab's (two factors for the photons' energy and arrival rate, two for the patch's solid angle
// squeezing into the forward cone), with f' ÷ f = D ÷ (1 − β cos θ'). Integrating over the cone gives
//   ((1 − β)⁻³ − (1 − β cos α)⁻³) ÷ ((1 − β)⁻³ − (1 + β)⁻³),
// which is the lab's own share, (1 − cos α) ÷ 2, when β = 0.
export function evenGlowEnergyShareWithin(speed: number, coneDegrees: number): number {
  assertSpeed(speed)
  if (!(Number.isFinite(coneDegrees) && coneDegrees >= 0 && coneDegrees <= 180)) throw new RangeError(`the cone angle must be from 0 to 180 degrees, got ${coneDegrees}`)
  const mu = Math.cos((coneDegrees * Math.PI) / 180)
  if (speed < 1e-9) return (1 - mu) / 2
  const cube = (x: number) => 1 / (x * x * x)
  return (cube(1 - speed) - cube(1 - speed * mu)) / (cube(1 - speed) - cube(1 + speed))
}

export interface GlowRingShare {
  fromDegrees: number
  toDegrees: number
  labShare: number
  travelerShare: number
}
// The share of an even glow's energy in rings of the sky, measured from straight ahead, for the lab and for the traveler. The shares of each add up to 1.
export function evenGlowRingShares(speed: number, edges: number[] = [0, 10, 30, 90, 180]): GlowRingShare[] {
  const rings: GlowRingShare[] = []
  for (let i = 0; i + 1 < edges.length; i++) {
    rings.push({
      fromDegrees: edges[i],
      toDegrees: edges[i + 1],
      labShare: evenGlowEnergyShareWithin(0, edges[i + 1]) - evenGlowEnergyShareWithin(0, edges[i]),
      travelerShare: evenGlowEnergyShareWithin(speed, edges[i + 1]) - evenGlowEnergyShareWithin(speed, edges[i]),
    })
  }
  return rings
}

// For the "light years per ship second" check: the distance a ship covers each second of its own time, in light-years, γ × β × 1 s, for a speed given as its gap from c (1 − β).
// The gap is the input because a speed as close to c as Brandeker's, 1 − 6×10⁻¹⁶, cannot be stored as a number: 1 − 6×10⁻¹⁶ rounds to 1 − 5.55×10⁻¹⁶ and changes the answer by 5 percent.
export function lightYearsPerShipSecondFromGap(oneMinusSpeed: number): number {
  if (!(Number.isFinite(oneMinusSpeed) && oneMinusSpeed > 0 && oneMinusSpeed < 1)) throw new RangeError(`the gap from the speed of light must be between 0 and 1, got ${oneMinusSpeed}`)
  const gamma = 1 / Math.sqrt(oneMinusSpeed * (2 - oneMinusSpeed))
  const beta = 1 - oneMinusSpeed
  return (gamma * beta) / SECONDS_PER_JULIAN_YEAR
}
