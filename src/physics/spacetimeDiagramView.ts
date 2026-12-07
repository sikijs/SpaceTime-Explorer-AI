import { SPEED_OF_LIGHT_METRES_PER_SECOND, runSimultaneityExperiment } from './relativityOfSimultaneityExperiment'
import { MPH_TO_METRES_PER_SECOND } from './lengthContractionExperiment'
import type { SimultaneityResult } from './relativityOfSimultaneityExperiment'
import { SPEED_OF_LIGHT } from './movingClockExperiment'

// A view layer only: every value here is derived directly from an already-computed
// SimultaneityResult (src/physics/relativityOfSimultaneityExperiment.ts). No relativistic
// quantity is recalculated — this module only turns known positions, times, and the block's
// velocity into straight-line endpoints for a spacetime diagram (position across, time up).
export interface WorldlinePoint {
  position: number // light-seconds
  time: number // seconds
}

export interface SpacetimeDiagramData {
  backWorldline: [WorldlinePoint, WorldlinePoint]
  frontWorldline: [WorldlinePoint, WorldlinePoint]
  leftLightWorldline: [WorldlinePoint, WorldlinePoint]
  rightLightWorldline: [WorldlinePoint, WorldlinePoint]
  backEvent: WorldlinePoint
  frontEvent: WorldlinePoint
}

export function spacetimeDiagramFor(result: SimultaneityResult): SpacetimeDiagramData {
  const { velocity, labLength, backEventLabTime, frontEventLabTime } = result
  const halfLength = labLength / 2
  // The run covers the flash (t = 0) to the later of the two events; the front event is never
  // earlier than the back event (Experiment 7's Required Physics Test 2), so it marks the end.
  const runEndTime = frontEventLabTime

  const backEvent: WorldlinePoint = { position: -halfLength + velocity * backEventLabTime, time: backEventLabTime }
  const frontEvent: WorldlinePoint = { position: halfLength + velocity * frontEventLabTime, time: frontEventLabTime }

  return {
    backWorldline: [
      { position: -halfLength, time: 0 },
      { position: -halfLength + velocity * runEndTime, time: runEndTime },
    ],
    frontWorldline: [
      { position: halfLength, time: 0 },
      { position: halfLength + velocity * runEndTime, time: runEndTime },
    ],
    leftLightWorldline: [
      { position: 0, time: 0 },
      backEvent,
    ],
    rightLightWorldline: [
      { position: 0, time: 0 },
      frontEvent,
    ],
    backEvent,
    frontEvent,
  }
}

// Experiment 9: the line through the two already-known events (backEvent, frontEvent) — the
// "same moment" line for someone riding with the block. This performs no relativistic calculation;
// it only reads the two points spacetimeDiagramFor already computed. Its time-over-position slope
// (not a worldline's usual position-over-time slope, since this is a line of simultaneity, not a
// moving object's path) always equals the block's velocity, following from Experiment 7's own
// physics, not from anything computed here — see spacetimeDiagramView.test.ts.
export function sameMomentLineFor(diagram: SpacetimeDiagramData): [WorldlinePoint, WorldlinePoint] {
  return [diagram.backEvent, diagram.frontEvent]
}

// Experiment 11: the block's own two axes, both through the origin (the flash-release event) —
// pure geometry, no new physics. Their slopes come from lines spacetimeDiagramFor already
// computed; no velocity is passed in separately, and no formula is duplicated.

// The block's own time axis: the worldline of its own spatial origin (its center), parallel to the
// already-drawn back/front worldlines (same velocity), but passing through the origin.
export function rodTimeAxisFor(diagram: SpacetimeDiagramData): [WorldlinePoint, WorldlinePoint] {
  const [start, end] = diagram.backWorldline
  const velocity = (end.position - start.position) / (end.time - start.time)

  return [
    { position: 0, time: 0 },
    { position: velocity * end.time, time: end.time },
  ]
}

// The block's own space axis: its own line of "now" through the origin — the same slope (v,
// time-over-position) as sameMomentLineFor, but anchored at the origin instead of at backEvent
// and frontEvent.
export function rodSpaceAxisFor(diagram: SpacetimeDiagramData): [WorldlinePoint, WorldlinePoint] {
  const [start, end] = diagram.backWorldline
  const velocity = (end.position - start.position) / (end.time - start.time)
  const halfLength = diagram.frontWorldline[0].position

  return [
    { position: -halfLength, time: -velocity * halfLength },
    { position: halfLength, time: velocity * halfLength },
  ]
}

// Experiment 8's introduction sketch ("From a block to two leaning lines"): the same block drawn at several
// moments, one above the other. It reuses Experiment 7's length seen from the lab (which reuses Experiment 6)
// and moves each end at the block's one steady speed; no new relativistic quantity is introduced. The block's
// centre is at position 0 at time 0, as at the flash release in Experiment 7.
export interface BlockPhoto {
  time: number // seconds
  backPosition: number // light-seconds
  frontPosition: number // light-seconds
}

export function blockSketchFor(velocity: number, photoCount: number, timeStep: number): BlockPhoto[] {
  if (!Number.isInteger(photoCount) || photoCount < 1) {
    throw new RangeError('The number of photos must be a whole number >= 1')
  }
  if (!(timeStep > 0) || !isFinite(timeStep)) {
    throw new RangeError('The time between photos must be a finite number > 0')
  }
  const halfLength = runSimultaneityExperiment(velocity).labLength / 2
  return Array.from({ length: photoCount }, (_, i) => {
    const time = i * timeStep
    return { time, backPosition: -halfLength + velocity * time, frontPosition: halfLength + velocity * time }
  })
}

// Experiment 8's second introduction sketch ("From a flash to two leaning lines"): where the two parts of a flash are at several
// moments after it is released from position 0 at time 0. Light travels at c in both directions (Experiment 5), so after a time t
// each part is c * t from the release point. No block is involved and nothing relativistic is added.
export interface FlashPhoto {
  time: number // seconds
  leftPosition: number // light-seconds
  rightPosition: number // light-seconds
}

export function flashSketchFor(photoCount: number, timeStep: number): FlashPhoto[] {
  if (!Number.isInteger(photoCount) || photoCount < 1) {
    throw new RangeError('The number of photos must be a whole number >= 1')
  }
  if (!(timeStep > 0) || !isFinite(timeStep)) {
    throw new RangeError('The time between photos must be a finite number > 0')
  }
  return Array.from({ length: photoCount }, (_, i) => {
    const time = i * timeStep
    return { time, leftPosition: -SPEED_OF_LIGHT * time, rightPosition: SPEED_OF_LIGHT * time }
  })
}

// ---- Experiment 8, audit update (docs/audit/relativity-of-time-and-motion/08-draft-wording.md) ----
// Everything below only reads the already-computed diagram or result; no relativistic quantity is recalculated.

export type OrderChoice = 'same' | 'back' | 'front'

export const orderWording: Record<OrderChoice, string> = {
  same: 'both at the same time',
  back: "the back end's worldline first",
  front: "the front end's worldline first",
}

// The back event is never later than the front event; they coincide only at v = 0 (Experiment 7, Required Physics Test 2, reused here
// without recomputation).
export function actualOrderFor(result: SimultaneityResult): OrderChoice {
  return result.velocity === 0 ? 'same' : 'back'
}

// Where the learner's guess is drawn: a ring round the back dot, a ring round the front dot, or a ring round both. The guess has no
// size or position of its own, so this only says which real dot or dots the white marker points at. (A line joining the two dots is
// deliberately not offered: it would be the "same moment" line that Experiment 9 asks the learner to predict.)
export interface GuessMarkerTarget {
  pointsAt: 'backDot' | 'frontDot' | 'bothDots'
  points: WorldlinePoint[]
}

export function guessMarkerFor(diagram: SpacetimeDiagramData, choice: OrderChoice): GuessMarkerTarget {
  if (choice === 'back') return { pointsAt: 'backDot', points: [diagram.backEvent] }
  if (choice === 'front') return { pointsAt: 'frontDot', points: [diagram.frontEvent] }
  return { pointsAt: 'bothDots', points: [diagram.backEvent, diagram.frontEvent] }
}

// Tick marks for the two axes: multiples of `step` that cover every point of the diagram, from the first multiple below the leftmost
// point to the first multiple above the rightmost one (position), and from 0 up to the first multiple above the latest time (time).
export interface DiagramTicks {
  positions: number[]
  times: number[]
  positionMin: number
  positionMax: number
  timeMax: number
}

// Given several diagrams (Part 2 draws every run at one scale), the ticks cover all of them.
export function diagramTicksFor(diagram: SpacetimeDiagramData | SpacetimeDiagramData[], step = 0.1): DiagramTicks {
  if (!(step > 0) || !isFinite(step)) {
    throw new RangeError('The tick step must be a finite number > 0')
  }
  const diagrams = Array.isArray(diagram) ? diagram : [diagram]
  const points = diagrams.flatMap((d) => [...d.backWorldline, ...d.frontWorldline, ...d.leftLightWorldline, ...d.rightLightWorldline])
  const minPosition = Math.min(0, ...points.map((p) => p.position))
  const maxPosition = Math.max(0, ...points.map((p) => p.position))
  const maxTime = Math.max(...points.map((p) => p.time))
  const eps = 1e-9
  const lowIndex = Math.floor(minPosition / step + eps)
  const highIndex = Math.ceil(maxPosition / step - eps)
  const timeIndex = Math.max(1, Math.ceil(maxTime / step - eps))
  const at = (index: number) => parseFloat((index * step).toFixed(6))
  const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => at(from + i))
  return {
    positions: range(lowIndex, highIndex),
    times: range(0, timeIndex),
    positionMin: at(lowIndex),
    positionMax: at(highIndex),
    timeMax: at(timeIndex),
  }
}

// The tutor's marking of the one guess: what was chosen, what the diagram shows, and the numbers behind it. No score, no "right" or
// "wrong" (CLAUDE.md §12, §13): the tutor words it.
export interface OrderGuessMarking {
  chosen: OrderChoice
  actual: OrderChoice
  backTime: number
  frontTime: number
  gap: number
}

export function markOrderGuess(choice: OrderChoice, result: SimultaneityResult): OrderGuessMarking {
  return {
    chosen: choice,
    actual: actualOrderFor(result),
    backTime: result.backEventLabTime,
    frontTime: result.frontEventLabTime,
    gap: result.labTimeGap,
  }
}

// ---- Experiment 9, audit update (docs/audit/relativity-of-time-and-motion/09-draft-wording.md) ----
// Everything below only reads the already-computed diagram or result; no relativistic quantity is recalculated.

export type ShapeChoice = 'flat' | 'tilted'

// The same-moment line is flat only when both events share a lab time, i.e. only at v = 0 (Experiment 7, Required Physics Test 2,
// reused here without recomputation).
export function actualShapeFor(result: SimultaneityResult): ShapeChoice {
  return result.velocity === 0 ? 'flat' : 'tilted'
}

// How much the line through the two events leans: time over position, in seconds per light-second. It is 0 when both events share
// a time, and it equals the block's velocity otherwise (see sameMomentLineFor and the tests).
export function sameMomentLeanFor(diagram: SpacetimeDiagramData): number {
  const [start, end] = sameMomentLineFor(diagram)
  return (end.time - start.time) / (end.position - start.position)
}

// The line through the two events, extended across the picture and clipped to the drawn area (positions from positionMin to
// positionMax, times from 0 up to timeMax): a rendering choice only, using the two real points exactly as sameMomentLineFor returns them.
export function sameMomentLineExtended(
  diagram: SpacetimeDiagramData,
  positionMin: number,
  positionMax: number,
  timeMax: number,
): [WorldlinePoint, WorldlinePoint] {
  const [start] = sameMomentLineFor(diagram)
  const lean = sameMomentLeanFor(diagram)
  const timeAt = (position: number) => start.time + lean * (position - start.position)
  let from = positionMin
  let to = positionMax
  if (lean > 0) {
    from = Math.max(from, start.position + (0 - start.time) / lean)
    to = Math.min(to, start.position + (timeMax - start.time) / lean)
  } else if (lean < 0) {
    from = Math.max(from, start.position + (timeMax - start.time) / lean)
    to = Math.min(to, start.position + (0 - start.time) / lean)
  }
  return [
    { position: from, time: timeAt(from) },
    { position: to, time: timeAt(to) },
  ]
}

// The lab's own "same moment" line for comparison: a level line through the lower of the two events, across the whole picture.
export function levelReferenceLineFor(
  diagram: SpacetimeDiagramData,
  positionMin: number,
  positionMax: number,
): [WorldlinePoint, WorldlinePoint] {
  const time = Math.min(diagram.backEvent.time, diagram.frontEvent.time)
  return [
    { position: positionMin, time },
    { position: positionMax, time },
  ]
}

// The learner's guess is only "flat" or "tilted", so it is drawn as a white example bar: level, or leaning at this fixed lean. The
// example lean is never the real lean (the real leans at the preset speeds are 0, 0.1, 0.3, 0.5, 0.8 and 0.9).
export const EXAMPLE_LEAN = 0.25

export interface ShapeMarker {
  kind: 'level' | 'leaning'
  lean: number
}

export function shapeMarkerFor(choice: ShapeChoice): ShapeMarker {
  return choice === 'flat' ? { kind: 'level', lean: 0 } : { kind: 'leaning', lean: EXAMPLE_LEAN }
}

// The tutor's marking of the one guess: what was chosen, what the diagram shows, and the numbers behind it. No score, no "right" or
// "wrong" (CLAUDE.md §12, §13): the tutor words it.
export interface ShapeGuessMarking {
  chosen: ShapeChoice
  actual: ShapeChoice
  lean: number
}

export function markShapeGuess(choice: ShapeChoice, result: SimultaneityResult): ShapeGuessMarking {
  return { chosen: choice, actual: actualShapeFor(result), lean: sameMomentLeanFor(spacetimeDiagramFor(result)) }
}

// The introduction sketch "What a level line means": two events at the same time (a level line) and two at different times (a
// leaning line), at the same two positions. Made-up numbers for illustration.
export interface LineSketch {
  points: [WorldlinePoint, WorldlinePoint]
  lean: number
}

export function levelLineSketchFor(): { level: LineSketch; leaning: LineSketch } {
  const make = (a: WorldlinePoint, b: WorldlinePoint): LineSketch => ({ points: [a, b], lean: (b.time - a.time) / (b.position - a.position) })
  return {
    level: make({ position: -0.2, time: 0.3 }, { position: 0.2, time: 0.3 }),
    leaning: make({ position: -0.2, time: 0.2 }, { position: 0.2, time: 0.3 }),
  }
}

// ---- Experiment 11, audit update (docs/audit/relativity-of-time-and-motion/11-draft-wording.md) ----

// The block's own space axis (through the origin) extended to the right edge of the picture and clipped to the drawn area (times from
// 0 up to timeMax): a rendering choice only. It uses the slope of rodSpaceAxisFor exactly; at v = 0 it is level along the lab's own
// "now" line. The part left of the origin would lie below time 0, outside the drawn area, so it is not drawn.
export function rodSpaceAxisExtended(
  diagram: SpacetimeDiagramData,
  positionMax: number,
  timeMax: number,
): [WorldlinePoint, WorldlinePoint] {
  const [from, to] = rodSpaceAxisFor(diagram)
  const lean = (to.time - from.time) / (to.position - from.position)
  const end = lean > 0 ? Math.min(positionMax, timeMax / lean) : positionMax
  return [
    { position: 0, time: 0 },
    { position: end, time: lean * end },
  ]
}

// ---- Added detail (docs/audit/relativity-of-time-and-motion/08-enrichment-draft-wording.md): how far a worldline leans ----
// On a diagram with position across and time up, drawn with equal scales (light-seconds across, seconds up), an object going at a fraction f of
// the speed of light has a worldline that leans atan(f) from straight up. Light (f = 1) leans 45 degrees.

const RADIANS_TO_DEGREES = 180 / Math.PI

export function leanAngleDegrees(fractionOfC: number): number {
  if (!(fractionOfC >= 0 && fractionOfC <= SPEED_OF_LIGHT) || !isFinite(fractionOfC)) {
    throw new RangeError('The speed must be a fraction of the speed of light from 0 up to and including 1')
  }
  return Math.atan(fractionOfC / SPEED_OF_LIGHT) * RADIANS_TO_DEGREES
}

export interface WorldlineLean {
  metresPerSecond: number
  fractionOfC: number
  // How many times smaller than the speed of light this speed is (Infinity at rest).
  oneInN: number
  lightMetresInOneSecond: number
  angleDegrees: number
}

export function worldlineLeanFor(metresPerSecond: number): WorldlineLean {
  if (!(metresPerSecond >= 0 && metresPerSecond <= SPEED_OF_LIGHT_METRES_PER_SECOND) || !isFinite(metresPerSecond)) {
    throw new RangeError('The speed must be a finite number of metres a second from 0 up to and including the speed of light')
  }
  const fractionOfC = metresPerSecond / SPEED_OF_LIGHT_METRES_PER_SECOND
  return {
    metresPerSecond,
    fractionOfC,
    oneInN: fractionOfC === 0 ? Infinity : 1 / fractionOfC,
    lightMetresInOneSecond: SPEED_OF_LIGHT_METRES_PER_SECOND,
    angleDegrees: leanAngleDegrees(fractionOfC),
  }
}

export interface LeanExample {
  id: 'walk' | 'sound' | 'iss' | 'earth' | 'block' | 'light'
  label: string
  metresPerSecond: number
  // Where the speed comes from; the conversion to metres a second is ours.
  source: string
}

// The six rows of "How far does it lean?" (read on 2026-12-07; NASA gives the ISS as 28,000 km/h, 17,500 mph and five miles a second, which
// differ by about 3 percent, so the 28,000 km/h figure is used and all three are rounded).
export const LEAN_EXAMPLES: LeanExample[] = [
  { id: 'walk', label: 'A brisk walk', metresPerSecond: 3 * MPH_TO_METRES_PER_SECOND, source: 'NHS, "Walking for health": a brisk walk is about 3 miles an hour' },
  { id: 'sound', label: 'The speed of sound', metresPerSecond: 761 * MPH_TO_METRES_PER_SECOND, source: 'NASA Glenn, "Speed of Sound Interactive": about 761 mph' },
  { id: 'iss', label: 'The International Space Station', metresPerSecond: 28000 / 3.6, source: 'NASA, "Spot the Station" FAQ: about 17,500 mph (28,000 kilometers per hour)' },
  { id: 'earth', label: 'Earth going round the Sun', metresPerSecond: 30000, source: 'NASA, "Basics of Space Flight", chapter 2: 29.29 to 30.29 km/s' },
  { id: 'block', label: 'The block at 0.5c', metresPerSecond: 0.5 * SPEED_OF_LIGHT_METRES_PER_SECOND, source: 'this experiment\'s Part 1' },
  { id: 'light', label: 'Light', metresPerSecond: SPEED_OF_LIGHT_METRES_PER_SECOND, source: 'exact, by the definition of the metre (NIST)' },
]

// ---- Added detail (docs/audit/relativity-of-time-and-motion/09-enrichment-draft-wording.md): slices of "now" and how far "now" shifts ----

// One line of "the same moment" in the picture "Slices of 'now'": the block's own line for a speed, through the common event at the origin
// and drawn out to a given position. The lean comes from the real two-event line of the physics module (sameMomentLeanFor over the
// Experiment 7 run), not from the speed typed in, so the picture and the page's own results can never disagree.
export interface NowSlice {
  velocity: number
  lean: number
  points: [WorldlinePoint, WorldlinePoint]
}

export function nowSlicesFor(velocities: number[], positionMax: number): NowSlice[] {
  if (!(positionMax > 0) || !isFinite(positionMax)) {
    throw new RangeError('The drawn width must be a positive, finite number of light-seconds')
  }
  return velocities.map((velocity) => {
    const lean = sameMomentLeanFor(spacetimeDiagramFor(runSimultaneityExperiment(velocity)))
    return {
      velocity,
      lean,
      points: [
        { position: 0, time: 0 },
        { position: positionMax, time: lean * positionMax },
      ],
    }
  })
}

// How far someone's "now" at a far place moves when they move: the lean of their "same moment" line is their speed as a fraction of c
// (seconds of time per light-second of distance), so the shift is the speed (as a fraction of c) times the distance in light-seconds.
export function nowShiftSeconds(speedFractionOfC: number, distanceLightSeconds: number): number {
  if (!(speedFractionOfC >= 0 && speedFractionOfC <= SPEED_OF_LIGHT) || !isFinite(speedFractionOfC)) {
    throw new RangeError('The speed must be a fraction of the speed of light from 0 up to and including 1')
  }
  if (!(distanceLightSeconds >= 0) || !isFinite(distanceLightSeconds)) {
    throw new RangeError('The distance must be a finite number of light-seconds >= 0')
  }
  return speedFractionOfC * distanceLightSeconds
}

// Seconds in a year of 365.25 days (the Julian year; our choice, said on the page).
export const LIGHT_YEAR_SECONDS = 365.25 * 24 * 3600

export interface NowDistance {
  id: 'room' | 'andromeda'
  label: string
  lightSeconds: number
  // Where the distance comes from; the conversion to light-seconds is ours. The Moon and the Sun are left out until an official page has been read.
  source: string
}

export const NOW_DISTANCES: NowDistance[] = [
  { id: 'room', label: 'Across a room (5 metres)', lightSeconds: 5 / SPEED_OF_LIGHT_METRES_PER_SECOND, source: 'our own example distance' },
  { id: 'andromeda', label: 'The Andromeda galaxy (2.5 million light-years)', lightSeconds: 2.5e6 * LIGHT_YEAR_SECONDS, source: 'NASA Science, "Messier 31": 2.5 million light-years' },
]

export interface NowSpeed {
  id: 'walk' | 'block'
  label: string
  metresPerSecond: number
  source: string
}

export const NOW_SPEEDS: NowSpeed[] = [
  { id: 'walk', label: 'A comfortable walk (4 km/h)', metresPerSecond: 4 / 3.6, source: 'Stanford Encyclopedia of Philosophy, "Being and Becoming in Modern Physics": "a comfortable pace, say 4 km/hour"' },
  { id: 'block', label: 'The block at 0.5c', metresPerSecond: 0.5 * SPEED_OF_LIGHT_METRES_PER_SECOND, source: "this experiment's Part 1" },
]
