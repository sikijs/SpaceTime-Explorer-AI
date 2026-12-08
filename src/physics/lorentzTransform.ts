import { timeDilationFactorFor } from './movingClockExperiment'
import { spacetimeDiagramFor } from './spacetimeDiagramView'
import type { WorldlinePoint } from './spacetimeDiagramView'
import { runSimultaneityExperiment } from './relativityOfSimultaneityExperiment'
import type { SimultaneityResult } from './relativityOfSimultaneityExperiment'

// Units: velocity is a fraction of c (c = 1); position in light-seconds, time in seconds — same
// convention as the rest of the app. Converts an event's lab-frame (position, time) into the
// (position, time) a frame moving at `velocity` (relative to the lab) would assign to that same
// event. Reuses Experiment 3's own time dilation factor by division, rather than introducing a
// separately named gamma or duplicating the underlying √(1 − v²) formula.
export function lorentzTransform(event: WorldlinePoint, velocity: number): WorldlinePoint {
  const timeDilationFactor = timeDilationFactorFor(velocity)
  const gammaFactor = 1 / timeDilationFactor

  return {
    time: gammaFactor * (event.time - velocity * event.position),
    position: gammaFactor * (event.position - velocity * event.time),
  }
}

// ---- Experiment 11, audit update (docs/audit/relativity-of-time-and-motion/11-draft-wording.md) ----
// Everything below reads the already-computed experiment result, or calls lorentzTransform above; no relativistic quantity is
// recalculated here (CLAUDE.md §9).

export type TimeChoice = 'same' | 'different'

// Two events agree on a time when they differ by less than this many seconds (rounding only).
const TIME_TOLERANCE = 1e-9

export interface BlockFrameEvents {
  lab: { back: WorldlinePoint; front: WorldlinePoint }
  block: { back: WorldlinePoint; front: WorldlinePoint }
  timesAgree: boolean // do the two events come out at the same time on the block's own clocks?
}

// The two flash events on the lab's clocks and, by the Lorentz transformation, on the block's own clocks. Replaces a fixed
// "the same time" answer: whether the times agree is read from the transformed numbers.
export function blockFrameEventsFor(result: SimultaneityResult): BlockFrameEvents {
  const diagram = spacetimeDiagramFor(result)
  const block = {
    back: lorentzTransform(diagram.backEvent, result.velocity),
    front: lorentzTransform(diagram.frontEvent, result.velocity),
  }
  return {
    lab: { back: diagram.backEvent, front: diagram.frontEvent },
    block,
    timesAgree: Math.abs(block.back.time - block.front.time) <= TIME_TOLERANCE,
  }
}

// The panel "The two events on two sets of clocks" has one time scale from 0 seconds. Part 1 is fixed at 0.5c (the later event is at
// 0.433 s); Part 2 must fit every speed up to 0.9c (the later event is at about 1.09 s).
export const PART1_CLOCKS_SCALE_END = 0.5
export const PART2_CLOCKS_SCALE_END = 1.2

export interface ClockMarker {
  time: number // seconds
  fraction: number // position along the scale, 0 to 1 (more than 1 would be off the scale)
}

export interface ClockRows {
  scaleEnd: number
  lab: { back: ClockMarker; front: ClockMarker }
  block: { back: ClockMarker; front: ClockMarker }
  fits: boolean // every marker is on the scale
}

export function clockRowsFor(result: SimultaneityResult, scaleEnd: number): ClockRows {
  if (!(scaleEnd > 0)) {
    throw new RangeError('The scale must end after 0 seconds')
  }
  const events = blockFrameEventsFor(result)
  const marker = (time: number): ClockMarker => ({ time, fraction: time / scaleEnd })
  const rows = {
    scaleEnd,
    lab: { back: marker(events.lab.back.time), front: marker(events.lab.front.time) },
    block: { back: marker(events.block.back.time), front: marker(events.block.front.time) },
  }
  const fits = [rows.lab.back, rows.lab.front, rows.block.back, rows.block.front].every((m) => m.fraction >= 0 && m.fraction <= 1)
  return { ...rows, fits }
}

// The learner's guess is only "same" or "different", so it is a white marker of two ticks: level, or apart by this example gap in
// seconds. The example gap is never the real gap.
export const EXAMPLE_TICK_GAP = 0.1

export interface TimeGuessMarker {
  kind: 'level' | 'apart'
  gap: number
}

export function timeGuessMarkerFor(choice: TimeChoice): TimeGuessMarker {
  return choice === 'same' ? { kind: 'level', gap: 0 } : { kind: 'apart', gap: EXAMPLE_TICK_GAP }
}

// The tutor's marking of the one guess: what was chosen, what the block's clocks gave, and the numbers behind it. No score, no
// "right" or "wrong" (CLAUDE.md §12, §13): the tutor words it.
export interface TimeGuessMarking {
  chosen: TimeChoice
  actual: TimeChoice
  blockBackTime: number
  blockFrontTime: number
  labBackTime: number
  labFrontTime: number
}

export function markTimeGuess(choice: TimeChoice, result: SimultaneityResult): TimeGuessMarking {
  const events = blockFrameEventsFor(result)
  return {
    chosen: choice,
    actual: events.timesAgree ? 'same' : 'different',
    blockBackTime: events.block.back.time,
    blockFrontTime: events.block.front.time,
    labBackTime: events.lab.back.time,
    labFrontTime: events.lab.front.time,
  }
}

export interface LorentzWorkedNumbers {
  factor: number // the time dilation factor
  inverseFactor: number // 1 divided by that factor
  timeTerm: number // lab time minus speed times lab position
  blockTime: number
  positionTerm: number // lab position minus speed times lab time
  blockPosition: number
}

// Each step of the two formulas for one event, so the page and the tutor quote numbers and do no arithmetic of their own.
export function lorentzWorkedNumbers(event: WorldlinePoint, velocity: number): LorentzWorkedNumbers {
  const factor = timeDilationFactorFor(velocity)
  const inverseFactor = 1 / factor
  const timeTerm = event.time - velocity * event.position
  const positionTerm = event.position - velocity * event.time
  return {
    factor,
    inverseFactor,
    timeTerm,
    blockTime: inverseFactor * timeTerm,
    positionTerm,
    blockPosition: inverseFactor * positionTerm,
  }
}

export type CheckUpReading = 'the same' | 'more' | 'less'

export interface CheckUpRow {
  label: string
  expected: number
  found: number
  reading: CheckUpReading
}

const CHECK_TOLERANCE = 5e-4 // the page shows three decimals

// The transformation's four results beside the numbers earlier chapters worked out by other routes: "At the same time... for
// whom?" reasoned in the block's own frame (rodFrameEventTime), and "Does motion change length?" gave the rest length (half of
// it each side). The expected numbers do not come from the transformation.
export function checkUpRowsFor(result: SimultaneityResult): CheckUpRow[] {
  const events = blockFrameEventsFor(result)
  const row = (label: string, expected: number, found: number): CheckUpRow => ({
    label,
    expected,
    found,
    reading: Math.abs(found - expected) <= CHECK_TOLERANCE ? 'the same' : found > expected ? 'more' : 'less',
  })
  return [
    row("Back event, block's own time", result.rodFrameEventTime, events.block.back.time),
    row("Front event, block's own time", result.rodFrameEventTime, events.block.front.time),
    row("Back event, block's own position", -result.restLength / 2, events.block.back.position),
    row("Front event, block's own position", result.restLength / 2, events.block.front.position),
  ]
}

// The introduction sketch "What a frame's own axes are": the lab's pair and a moving frame's pair, through one point, with made-up
// numbers (a frame at 0.25c). The moving frame's time axis goes `lean` light-seconds across for every second up; its space axis goes
// `lean` seconds up for every light-second across.
export const AXES_SKETCH_LEAN = 0.25
export const AXES_SKETCH_EXTENT = 0.6

export interface AxesSketch {
  lean: number
  labTimeAxis: [WorldlinePoint, WorldlinePoint]
  labSpaceAxis: [WorldlinePoint, WorldlinePoint]
  movingTimeAxis: [WorldlinePoint, WorldlinePoint]
  movingSpaceAxis: [WorldlinePoint, WorldlinePoint]
}

export function axesSketchFor(): AxesSketch {
  const e = AXES_SKETCH_EXTENT
  const lean = AXES_SKETCH_LEAN
  return {
    lean,
    labTimeAxis: [{ position: 0, time: 0 }, { position: 0, time: e }],
    labSpaceAxis: [{ position: 0, time: 0 }, { position: e, time: 0 }],
    movingTimeAxis: [{ position: 0, time: 0 }, { position: lean * e, time: e }],
    movingSpaceAxis: [{ position: 0, time: 0 }, { position: e, time: lean * e }],
  }
}

// ---- Experiment 11, added detail (docs/audit/relativity-of-time-and-motion/11-enrichment-draft-wording.md) ----
// Again, every number below comes from lorentzTransform, blockFrameEventsFor or lorentzWorkedNumbers; none is calculated twice.

// The speeds the tutor's "Try it in Part 2" step names, so that no speed lives only in the interface.
export const TRY_SPEEDS = [0, 0.1, 0.8, 0.9]

type Segment = [WorldlinePoint, WorldlinePoint]

// The drawing "The block's own graph paper": position runs across from -1 to 1 light-second and time up from 0 to 1 second, in
// the lab's numbers. Grid lines are drawn every `GRID_SPACING` in each frame's own units.
export const GRID_FRAME = { positionMin: -1, positionMax: 1, timeMin: 0, timeMax: 1 }
export const GRID_SPACING = 0.25
export const GRID_SPEED = 0.5 // the Part 1 speed

export interface GridLine {
  value: number // the constant position (light-seconds) or time (seconds), in that frame's own numbers
  segment: Segment // the part of the line inside GRID_FRAME, in the lab's numbers
}

export interface BlockGrid {
  velocity: number
  spacing: number
  frame: typeof GRID_FRAME
  lab: { positionLines: GridLine[]; timeLines: GridLine[] }
  block: { positionLines: GridLine[]; timeLines: GridLine[] }
  events: BlockFrameEvents
  eventsBlockTime: number // the one block time both flash events share (when timesAgree)
  eventsBlockTimeLine: GridLine | null // the block's line of that time, through both events (null if it lies outside the frame)
}

// Liang-Barsky: the part of the segment a-b inside the frame, or null if none of it is.
function clipToFrame(a: WorldlinePoint, b: WorldlinePoint): Segment | null {
  const { positionMin, positionMax, timeMin, timeMax } = GRID_FRAME
  const dx = b.position - a.position
  const dt = b.time - a.time
  let t0 = 0
  let t1 = 1
  const edges: [number, number][] = [
    [-dx, a.position - positionMin],
    [dx, positionMax - a.position],
    [-dt, a.time - timeMin],
    [dt, timeMax - a.time],
  ]
  for (const [p, q] of edges) {
    if (Math.abs(p) < 1e-15) {
      if (q < 0) return null
    } else {
      const r = q / p
      if (p < 0) t0 = Math.max(t0, r)
      else t1 = Math.min(t1, r)
    }
  }
  if (t0 > t1) return null
  return [
    { position: a.position + t0 * dx, time: a.time + t0 * dt },
    { position: a.position + t1 * dx, time: a.time + t1 * dt },
  ]
}

// A line of constant block time or block position, found by taking two block-frame points on it back to the lab: the inverse of
// lorentzTransform is lorentzTransform at minus the speed.
function blockLine(value: number, kind: 'time' | 'position', velocity: number): GridLine | null {
  const reach = 10 // far outside the frame, so that the clipped part is the whole visible line
  const at = (along: number): WorldlinePoint =>
    lorentzTransform(kind === 'time' ? { position: along, time: value } : { position: value, time: along }, -velocity)
  const segment = clipToFrame(at(-reach), at(reach))
  return segment ? { value, segment } : null
}

function labLine(value: number, kind: 'time' | 'position'): GridLine | null {
  const reach = 10
  const segment =
    kind === 'time'
      ? clipToFrame({ position: -reach, time: value }, { position: reach, time: value })
      : clipToFrame({ position: value, time: -reach }, { position: value, time: reach })
  return segment ? { value, segment } : null
}

function lines(make: (value: number) => GridLine | null, span: number, spacing: number): GridLine[] {
  const count = Math.ceil(span / spacing)
  const out: GridLine[] = []
  for (let k = -count; k <= count; k++) {
    const line = make(Math.round(k * spacing * 1e9) / 1e9)
    if (line) out.push(line)
  }
  return out
}

// The lab's grid (upright) and the block's grid (leaning) for a block moving at `velocity`, both in the lab's numbers and clipped
// to GRID_FRAME, with the two flash events and the one block time they share.
export function blockGridLinesFor(velocity: number = GRID_SPEED, spacing: number = GRID_SPACING): BlockGrid {
  if (!(spacing > 0)) throw new RangeError('The grid spacing must be greater than 0')
  const events = blockFrameEventsFor(runSimultaneityExperiment(velocity))
  const span = 10
  const eventsBlockTime = events.block.back.time
  const eventsBlockTimeLine = blockLine(eventsBlockTime, 'time', velocity)
  return {
    velocity,
    spacing,
    frame: GRID_FRAME,
    lab: {
      positionLines: lines((v) => labLine(v, 'position'), span, spacing),
      timeLines: lines((v) => labLine(v, 'time'), span, spacing),
    },
    block: {
      positionLines: lines((v) => blockLine(v, 'position', velocity), span, spacing),
      timeLines: lines((v) => blockLine(v, 'time', velocity), span, spacing),
    },
    events,
    eventsBlockTime,
    eventsBlockTimeLine,
  }
}

// "Translate an event": any event, typed in the lab's numbers, in the block's numbers, with the number every frame agrees on.
export const EVENT_INPUT_LIMIT = 5 // light-seconds and seconds, plus or minus
export const TRANSLATE_MAX_SPEED = 0.9 // the page's own cap

// A typed coordinate held within plus or minus EVENT_INPUT_LIMIT. Anything that is not a number counts as 0.
export function clampEventCoordinate(value: number): number {
  if (!Number.isFinite(value)) return 0
  return Math.min(EVENT_INPUT_LIMIT, Math.max(-EVENT_INPUT_LIMIT, value))
}

export interface TranslatedEvent {
  velocity: number
  lab: WorldlinePoint
  block: WorldlinePoint
  labInvariant: number // time squared minus position squared, in the lab's numbers
  blockInvariant: number // the same, in the block's numbers
  worked: LorentzWorkedNumbers
}

export function translateEventFor(event: WorldlinePoint, velocity: number): TranslatedEvent {
  if (!Number.isFinite(velocity) || velocity < 0 || velocity > TRANSLATE_MAX_SPEED) {
    throw new RangeError('The speed must be from 0 to 0.9 of the speed of light')
  }
  if (![event.position, event.time].every((n) => Number.isFinite(n) && Math.abs(n) <= EVENT_INPUT_LIMIT)) {
    throw new RangeError('The position and time must each be a number from -5 to 5')
  }
  const block = lorentzTransform(event, velocity)
  return {
    velocity,
    lab: event,
    block,
    labInvariant: event.time * event.time - event.position * event.position,
    blockInvariant: block.time * block.time - block.position * block.position,
    worked: lorentzWorkedNumbers(event, velocity),
  }
}
