import { SPEED_OF_LIGHT } from './movingClockExperiment'
import { lorentzTransform } from './lorentzTransform'
import { intervalSquared } from './spacetimeInterval'
import { PLACES, classifyEventPair, EVENT_O, INTERVAL_ZERO_TOLERANCE, SPEED_OF_LIGHT_KM_PER_SECOND } from './lightCones'
import type { EventRelation } from './lightCones'
import type { WorldlinePoint } from './spacetimeDiagramView'

// Units: velocity is a fraction of c (c = 1); time in seconds, distance in light-seconds.

// Which of two events an observer finds first, from the sign of the time between them.
//   o-first:     the time from the first event (O) to the second (B) is positive
//   same-moment: the time between them is zero, within the stated tolerance
//   b-first:     the time between them is negative, so B happened before O for this observer
export type EventOrder = 'o-first' | 'same-moment' | 'b-first'

// A transformed "same moment" pair is zero only up to floating-point rounding, so "zero" means within this.
export const TIME_ZERO_TOLERANCE = INTERVAL_ZERO_TOLERANCE

export function eventOrder(a: WorldlinePoint, b: WorldlinePoint): EventOrder {
  const timeBetween = b.time - a.time
  if (Math.abs(timeBetween) <= TIME_ZERO_TOLERANCE) return 'same-moment'
  return timeBetween > 0 ? 'o-first' : 'b-first'
}

// The passing speed (a fraction of c) at which O and B are at the same moment: t ÷ x.
// Null when there is no such speed below the speed of light, which is exactly when B is inside or on the light cone.
export function simultaneitySpeed(event: WorldlinePoint): number | null {
  if (event.position === 0) return null
  const speed = event.time / event.position
  return Math.abs(speed) < SPEED_OF_LIGHT - TIME_ZERO_TOLERANCE ? speed : null
}

export interface OrderReading {
  // Signed: positive means B is later than O, negative means B is earlier.
  timeBetween: number
  distanceBetween: number
  intervalSquared: number
  relation: EventRelation
  order: EventOrder
}

export interface CauseBeforeEffectResult {
  event: WorldlinePoint
  passingObserverSpeed: number
  lab: OrderReading
  passing: OrderReading
  simultaneitySpeed: number | null
  // The passing observer's same-moment line through O, drawn on the lab's diagram: time over position, equal to the speed.
  sameMomentLineSlope: number
}

function readingFor(a: WorldlinePoint, b: WorldlinePoint): OrderReading {
  return {
    timeBetween: b.time - a.time,
    distanceBetween: b.position - a.position,
    intervalSquared: intervalSquared(a, b),
    relation: classifyEventPair(a, b),
    order: eventOrder(a, b),
  }
}

// Event O is "here, now" in the lab. The passing observer's numbers come from the Lorentz transformation
// (first chapter, Experiment 11), not from any new formula.
export function runCauseBeforeEffectExperiment(
  event: WorldlinePoint,
  passingObserverSpeed: number,
): CauseBeforeEffectResult {
  if (!(event.time > 0)) {
    throw new RangeError('Event B must happen after event O (time > 0)')
  }
  if (!(Math.abs(passingObserverSpeed) < SPEED_OF_LIGHT)) {
    throw new RangeError('Passing observer speed must satisfy |u| < c')
  }

  return {
    event,
    passingObserverSpeed,
    lab: readingFor(EVENT_O, event),
    passing: readingFor(
      lorentzTransform(EVENT_O, passingObserverSpeed),
      lorentzTransform(event, passingObserverSpeed),
    ),
    simultaneitySpeed: simultaneitySpeed(event),
    sameMomentLineSlope: passingObserverSpeed,
  }
}

// ---- Audit update (Spacetime Geometry 3): the strip of observer speeds, the guess marker and the check-up ----
// docs/audit/spacetime-geometry/03-draft-wording.md. Nothing above changes. The strip answers "for every passing speed from −c to +c,
// which event is found first?" from the one fact that the time between is γ × (t − u × x): its sign is the sign of t − u × x.

// The three kinds of place on the strip.
export type StripRegion = 'o-first' | 'same-moment' | 'b-first'

export interface OrderStretch {
  order: 'o-first' | 'b-first'
  // Speeds as a fraction of c, from the lower to the upper end; the end points are −c and +c or the same-moment speed.
  from: number
  to: number
}

export interface OrderStrip {
  event: WorldlinePoint
  // The speed at which O and B are at the same moment, or null when no speed below c does that (B inside or on the cone).
  flipSpeed: number | null
  // Stretches from −c to +c in order, split at the flip speed. The flip speed itself (the same moment) is a point, not a stretch.
  stretches: OrderStretch[]
}

export function orderStripForEvent(event: WorldlinePoint): OrderStrip {
  if (!(event.time > 0)) {
    throw new RangeError('Event B must happen after event O (time > 0)')
  }
  const flipSpeed = simultaneitySpeed(event)
  if (flipSpeed === null) {
    return { event, flipSpeed, stretches: [{ order: 'o-first', from: -SPEED_OF_LIGHT, to: SPEED_OF_LIGHT }] }
  }
  // time between ∝ t − u × x. For x > 0 it is positive below the flip speed; for x < 0 it is positive above it.
  const belowOrder = event.position > 0 ? 'o-first' : 'b-first'
  const aboveOrder = event.position > 0 ? 'b-first' : 'o-first'
  return {
    event,
    flipSpeed,
    stretches: [
      { order: belowOrder, from: -SPEED_OF_LIGHT, to: flipSpeed },
      { order: aboveOrder, from: flipSpeed, to: SPEED_OF_LIGHT },
    ],
  }
}

// The order a passing observer at speed u finds, read from the strip (not from the Lorentz transformation).
export function orderFromStrip(strip: OrderStrip, speed: number): EventOrder {
  if (strip.flipSpeed !== null && Math.abs(speed - strip.flipSpeed) <= TIME_ZERO_TOLERANCE) return 'same-moment'
  const stretch = strip.stretches.find((s) => speed >= s.from && speed <= s.to)
  if (!stretch) throw new RangeError('Passing observer speed must satisfy |u| < c')
  return stretch.order
}

// The three answers of the prediction (the interface's labels are in CauseBeforeEffectExperiment.tsx).
export type PredictionAnswer = 'yes' | 'same-moment' | 'no'

// The kind of place each answer names on the strip: "B first" for yes, "the same moment" for the second, "O first" for no.
export function guessRegion(answer: PredictionAnswer): StripRegion {
  if (answer === 'yes') return 'b-first'
  if (answer === 'same-moment') return 'same-moment'
  return 'o-first'
}

// Where the white ring goes: the middle of the stretch the answer names, or the flip speed for the same moment.
// Null when the strip has no such place (for example "B first" on an event inside the cone); the marker is then not drawn.
export function guessMarkerSpeed(answer: PredictionAnswer, strip: OrderStrip): number | null {
  const region = guessRegion(answer)
  if (region === 'same-moment') return strip.flipSpeed
  const stretch = strip.stretches.find((s) => s.order === region)
  return stretch ? (stretch.from + stretch.to) / 2 : null
}

// Which of the three kinds of place the strip really has. The real picture; the guess never changes it.
export function regionsOnStrip(strip: OrderStrip): StripRegion[] {
  const regions: StripRegion[] = []
  for (const s of strip.stretches) if (!regions.includes(s.order)) regions.push(s.order)
  if (strip.flipSpeed !== null) regions.push('same-moment')
  return regions
}

// Whether the answer agrees with the strip. "yes": the strip has a "B first" stretch. "no": it has none. "same-moment" (an observer
// could find the same moment, but none could find B first): the strip has a same-moment speed and no "B first" stretch. That last
// case never holds, because wherever the same moment occurs a slightly faster observer finds B first. Used by the tutor, not the picture.
export function guessMatchesStrip(answer: PredictionAnswer, strip: OrderStrip): boolean {
  const regions = regionsOnStrip(strip)
  const hasB = regions.includes('b-first')
  if (answer === 'yes') return hasB
  if (answer === 'no') return !hasB
  return regions.includes('same-moment') && !hasB
}

export interface CheckUpRow {
  label: string
  expected: string
  found: string
  // True when expected and found are the same; the interface words the reading.
  same: boolean
}

// The three comparisons of the check-up. Each expected value is derived without the passing observer's own numbers:
// the lab's value (the interval is the same for every observer), the lab's case, and the order the strip gives for this speed.
export function checkUpRows(result: CauseBeforeEffectResult): CheckUpRow[] {
  const strip = orderStripForEvent(result.event)
  const expectedOrder = orderFromStrip(strip, result.passingObserverSpeed)
  const intervalClose =
    Math.abs(result.passing.intervalSquared - result.lab.intervalSquared) <= 1e-9 * Math.max(1, Math.abs(result.lab.intervalSquared))
  return [
    {
      label: 'time² − distance² for the passing observer',
      expected: result.lab.intervalSquared.toFixed(2),
      found: result.passing.intervalSquared.toFixed(2),
      same: intervalClose,
    },
    {
      label: 'Which case, for the passing observer',
      expected: result.lab.relation,
      found: result.passing.relation,
      same: result.passing.relation === result.lab.relation,
    },
    {
      label: 'Which event the passing observer finds first, against the strip of speeds',
      expected: expectedOrder,
      found: result.passing.order,
      same: expectedOrder === result.passing.order,
    },
  ]
}

// ---------------------------------------------------------------------------------------------------------------------------------
// Numbers for tutor points 8 and 11 (added 2 December 2026; docs/audit/spacetime-geometry/03-enrichment-draft-wording.md). The sources were
// read in their own text on 2 December 2026. Nothing here changes the run.
// ---------------------------------------------------------------------------------------------------------------------------------

// NIST, "One Way GNSS Time Transfer": the delay over a path "is at least 3.3 microseconds per kilometer"; the Sagnac delay "can be as large
// as 200 ns" (no date shown on the page).
export const NIST_PATH_DELAY_MICROSECONDS_PER_KILOMETRE = 3.3
export const NIST_SAGNAC_DELAY_MAX_NANOSECONDS = 200

// UNSW "Einstein Light" (University of New South Wales physics outreach): a cosmonaut who dies 80 years after his birth; the order of the
// two events could be reversed for another observer only if they were separated in space by more than cΔt, here 80 light-years.
export const UNSW_LIFETIME_YEARS = 80

// Whether any passing speed below the speed of light makes two events at the same moment, so that a faster one finds the second event first.
// Both arguments are in one consistent pair of units (seconds and light-seconds, or years and light-years); only their ratio matters.
export function orderCanFlip(timeBetween: number, distanceBetween: number): boolean {
  return simultaneitySpeed({ time: timeBetween, position: distanceBetween }) !== null
}

// The time light takes to cross one kilometer, in microseconds: 10⁶ ÷ 299,792.458, about 3.34.
export function lightDelayMicrosecondsPerKilometre(): number {
  return 1e6 / SPEED_OF_LIGHT_KM_PER_SECOND
}

// The delay over a path of the given length, in microseconds.
export function pathDelayMicroseconds(kilometres: number): number {
  return kilometres * lightDelayMicrosecondsPerKilometre()
}

// ---------------------------------------------------------------------------------------------------------------------------------
// Step 10 (2026-12-19): the field guide ("The cause before effect field guide"). Draft wording: docs/audit/spacetime-geometry/03-fieldguide-draft-wording.md.
// Real places, and the slowest observer who finds two events there in the opposite order. No new physics: it is the page's own rule (the same-moment speed
// t ÷ x, `simultaneitySpeed`) applied to real distances. Nothing above changes.
// ---------------------------------------------------------------------------------------------------------------------------------
const SECONDS_PER_YEAR = 365.25 * 86_400

// NASA, "Messier 31 (The Andromeda Galaxy)" (Hubble's Messier Catalog, page updated 10 November 2026): "2.5 million light-years" away.
export const ANDROMEDA_DISTANCE_LIGHT_YEARS = 2.5e6

// ESO, press release eso0708, "SN1987A's Twentieth Anniversary" (24 February 2007): the supernova in the Large Magellanic Cloud was "at a distance of 163,000
// light-years"; "A few hours earlier, still on 23 February, two large underground detectors - in Japan and the USA - had registered the passage of high-energy
// neutrinos", before the first signs were "noticed early on 24 February" 1987. ESO's own image page (eso0708a) gives 170000 light years.
export const SN_1987A_ESO = { distanceLightYears: 163_000, imagePageDistanceLightYears: 170_000 } as const

// NHS, "Walking for health" (reviewed 15 December 2022): "A brisk walk is about 3 miles an hour." In metres a second: 3 × 1609.344 ÷ 3600.
export const WALKING_SPEED_MILES_PER_HOUR = 3
export const WALKING_SPEED_METRES_PER_SECOND = (WALKING_SPEED_MILES_PER_HOUR * 1609.344) / 3_600
const SPEED_OF_LIGHT_METRES_PER_SECOND = SPEED_OF_LIGHT_KM_PER_SECOND * 1_000

export function metresPerSecondToFractionOfLight(metresPerSecond: number): number {
  if (!(metresPerSecond >= 0) || !Number.isFinite(metresPerSecond)) throw new RangeError('The speed must be a non-negative number of metres a second.')
  return metresPerSecond / SPEED_OF_LIGHT_METRES_PER_SECOND
}

export interface OrderPlace {
  id: 'moon' | 'mars-closest' | 'sun' | 'voyager-1' | 'andromeda'
  label: string
  // The distance from Earth, in light-seconds.
  distanceLightSeconds: number
}

// Five places, nearest first: four from Spacetime Geometry 2 and the Andromeda Galaxy.
const fromLightCones = (id: 'moon' | 'mars-closest' | 'sun' | 'voyager-1'): OrderPlace => {
  const place = PLACES.find((p) => p.id === id)!
  return { id, label: place.label, distanceLightSeconds: place.distanceLightSeconds }
}
export const ORDER_PLACES: readonly OrderPlace[] = [
  fromLightCones('moon'),
  fromLightCones('mars-closest'),
  fromLightCones('sun'),
  fromLightCones('voyager-1'),
  { id: 'andromeda', label: 'The Andromeda Galaxy', distanceLightSeconds: ANDROMEDA_DISTANCE_LIGHT_YEARS * SECONDS_PER_YEAR },
]

// The gaps offered on the buttons, and the slider (the gap is 10 to the power of its value, in seconds).
export const GAP_BUTTONS = [
  { id: 'second', label: '1 second', seconds: 1 },
  { id: 'minute', label: '1 minute', seconds: 60 },
  { id: 'hour', label: '1 hour', seconds: 3_600 },
  { id: 'day', label: '1 day', seconds: 86_400 },
  { id: 'year', label: '1 year', seconds: SECONDS_PER_YEAR },
] as const
export const GAP_SLIDER = { minExponent: 0, maxExponent: 8, step: 0.05, startExponent: 3 } as const

export interface FlipVerdict {
  place: OrderPlace
  gapSeconds: number
  // True when the gap is less than light's travel time, so a fast enough observer finds the two events in the opposite order.
  canFlip: boolean
  // The slowest passing speed (a fraction of c) that finds them at the same moment, and so, just above it, in the opposite order: gap ÷ distance. Null when it cannot flip.
  slowestFraction: number | null
  slowestMetresPerSecond: number | null
}

// Two events: one here and one at the place, the gap apart in time. Could any observer find them in the opposite order, and how slow can that observer be?
export function flipVerdict(place: OrderPlace, gapSeconds: number): FlipVerdict {
  if (!(gapSeconds > 0) || !Number.isFinite(gapSeconds)) throw new RangeError('The gap must be a positive number of seconds.')
  const canFlip = orderCanFlip(gapSeconds, place.distanceLightSeconds)
  const slowestFraction = canFlip ? gapSeconds / place.distanceLightSeconds : null
  return { place, gapSeconds, canFlip, slowestFraction, slowestMetresPerSecond: slowestFraction === null ? null : slowestFraction * SPEED_OF_LIGHT_METRES_PER_SECOND }
}

export function flipVerdictsForGap(gapSeconds: number): FlipVerdict[] {
  return ORDER_PLACES.map((place) => flipVerdict(place, gapSeconds))
}

export function gapSliderSeconds(exponent: number): number {
  return 10 ** exponent
}

// How far an observer's "same moment as here, now" shifts at a place when they move at the given speed (a fraction of c): distance × speed, in seconds
// (the page's rule t = u × x; the Lorentz transformation's shift in the time between two events that are at the same moment for the lab).
export function nowShiftSeconds(distanceLightSeconds: number, speedFraction: number): number {
  if (!(distanceLightSeconds >= 0) || !Number.isFinite(distanceLightSeconds)) throw new RangeError('The distance must be a non-negative number of light-seconds.')
  if (!(Math.abs(speedFraction) < 1)) throw new RangeError('The speed must be below the speed of light.')
  return distanceLightSeconds * speedFraction
}

// The shift for a brisk walker at each place.
export function walkerNowShiftSeconds(place: OrderPlace): number {
  return nowShiftSeconds(place.distanceLightSeconds, metresPerSecondToFractionOfLight(WALKING_SPEED_METRES_PER_SECOND))
}

// Speeds the guide's picture marks for scale. NASA, "Spot the Station Frequently Asked Questions" (6 May 2025): the ISS "travels at about 17,500 mph (28,000 kilometers per
// hour)"; NASA Science, "Basics of Space Flight", chapter 2 (28 January 2026): Earth goes round the Sun "at a speed ranging from 29.29 to 30.29 km/s" (the middle, 29.79, is
// used). Both were read on 2026-12-07 for Relativity 8 and not re-read on 2026-12-19. The brisk walk is the NHS figure above.
export const REFERENCE_SPEEDS = [
  { id: 'walk', label: 'a brisk walk', metresPerSecond: WALKING_SPEED_METRES_PER_SECOND },
  { id: 'iss', label: 'the space station', metresPerSecond: 28_000_000 / 3_600 },
  { id: 'earth', label: 'Earth round the Sun', metresPerSecond: 29_790 },
  { id: 'light', label: 'light', metresPerSecond: SPEED_OF_LIGHT_METRES_PER_SECOND },
] as const
