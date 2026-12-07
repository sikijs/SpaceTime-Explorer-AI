import { QUARTZ_HZ, SECONDS_PER_DAY } from './clockExperiment'

export interface ClockEvent {
  clockReadingA: number
  clockReadingB: number
  simulationTime: number
}

export interface TwoClockExperimentResult {
  experimentDuration: number
  startEvent: ClockEvent
  endEvent: ClockEvent
  elapsedTimeA: number
  elapsedTimeB: number
  difference: number
}

export function runTwoClockExperiment(
  durationSeconds: number
): TwoClockExperimentResult {
  // Initial state: both clocks at rest, synchronized at 00:00:00
  const initialReading = 0

  // Start event
  const startEvent: ClockEvent = {
    clockReadingA: initialReading,
    clockReadingB: initialReading,
    simulationTime: 0,
  }

  // End event: after duration seconds
  // Both clocks advance at the same rate since they're at rest in the same frame
  const finalReading = durationSeconds

  const endEvent: ClockEvent = {
    clockReadingA: finalReading,
    clockReadingB: finalReading,
    simulationTime: durationSeconds,
  }

  // Calculate elapsed time for each clock
  const elapsedTimeA = endEvent.clockReadingA - startEvent.clockReadingA
  const elapsedTimeB = endEvent.clockReadingB - startEvent.clockReadingB

  // Difference between elapsed times
  const difference = Math.abs(elapsedTimeA - elapsedTimeB)

  return {
    experimentDuration: durationSeconds,
    startEvent,
    endEvent,
    elapsedTimeA,
    elapsedTimeB,
    difference,
  }
}

// --- Audit update (2026-11-08): each clock read separately, and where the guesses sit on the Event Interval strip ---
// The strip's scale runs from 0 to twice the experiment's duration. It depends only on the duration, never on the guesses,
// so the real picture does not change with a guess.

export interface ClockReadingsAt {
  clockReadingA: number
  clockReadingB: number
}

// Each clock's reading at a simulation time from 0 to the duration, taken from the model for each clock separately.
// (The model makes both equal; the interface reads each clock from here instead of sharing one value.)
export function clockReadingsAt(durationSeconds: number, simulationTime: number): ClockReadingsAt {
  const { startEvent, endEvent } = runTwoClockExperiment(durationSeconds)
  const progress = durationSeconds > 0 ? Math.min(Math.max(simulationTime / durationSeconds, 0), 1) : 1
  return {
    clockReadingA: startEvent.clockReadingA + progress * (endEvent.clockReadingA - startEvent.clockReadingA),
    clockReadingB: startEvent.clockReadingB + progress * (endEvent.clockReadingB - startEvent.clockReadingB),
  }
}

export interface GuessOnStrip {
  fraction: number
  offEdge: 'left' | 'right' | null
  differenceFromReal: number
}

export interface GuessPositionsOnStrip {
  scaleEnd: number
  clockA: GuessOnStrip
  clockB: GuessOnStrip
}

export function twoClockStripScaleEnd(durationSeconds: number): number {
  return 2 * durationSeconds
}

export function guessPositionsOnStrip(durationSeconds: number, guessA: number, guessB: number): GuessPositionsOnStrip {
  if (!isFinite(guessA) || !isFinite(guessB)) {
    throw new Error('Each guess must be a finite number of seconds')
  }
  const scaleEnd = twoClockStripScaleEnd(durationSeconds)
  const result = runTwoClockExperiment(durationSeconds)
  const place = (guess: number, elapsed: number): GuessOnStrip => {
    const raw = scaleEnd > 0 ? guess / scaleEnd : 0
    return {
      fraction: Math.min(1, Math.max(0, raw)),
      offEdge: raw < 0 ? 'left' : raw > 1 ? 'right' : null,
      differenceFromReal: guess - elapsed,
    }
  }
  return { scaleEnd, clockA: place(guessA, result.elapsedTimeA), clockB: place(guessB, result.elapsedTimeB) }
}

// --- Added detail (2026-12-06): how clocks in different places are kept in agreement (docs/audit/relativity-of-time-and-motion/
// 02-enrichment-draft-wording.md). Every number the new text, tutor points and field guide quote comes from here (CLAUDE.md §9). ---
// Sources, fetched 2026-12-06 through a summarising fetch tool: BIPM "UTC" (around 80 laboratories, approximately 450 atomic clocks) and
// "Circular T" (differences every five days); NIST "How Do We Know What Time It Is?" (some 90 other labs, around 450 clocks; NIST and the
// US Naval Observatory sync to within 20 nanoseconds); NIST "Introduction to UTC(NIST)" (10 to 15 clocks; typically within 3 ns of UTC);
// NIST blog "Auld Lang 'Time'" (a nanosecond is one billionth of a second; light travels about 1 foot in a nanosecond).
// The two pages disagree on the number of laboratories (about 80, about 90); each is kept under its own name and never mixed.

export const CLOCK_COMPARISON_FACTS = {
  clocksInUtc: 450,
  laboratoriesBipm: 80,
  laboratoriesNist: 90,
  nistUsnoWithinNs: 20,
  utcNistWithinNs: 3,
  ensembleClocksMin: 10,
  ensembleClocksMax: 15,
  circularTEveryDays: 5,
  nanosecondsPerSecond: 1e9,
  lightFeetPerNanosecond: 1,
} as const

// How far light travels in the given nanoseconds, in feet, using NIST's "about 1 foot in a nanosecond" (this page's arithmetic, not a measurement).
export function nanosecondsToLightFeet(nanoseconds: number): number {
  if (!isFinite(nanoseconds) || nanoseconds < 0) throw new Error('The time must be zero or more nanoseconds')
  return nanoseconds * CLOCK_COMPARISON_FACTS.lightFeetPerNanosecond
}

export interface TwoWatchesGap {
  driftAPerDay: number
  driftBPerDay: number
  gapPerDay: number
  gapAfterDays: number
}

// Two quartz watches set together. A crystal `errorHz` above 32,768 Hz makes its watch gain (positive drift); below makes it lose.
// Each watch still counts 32,768 shakes per tick, so a watch gains errorHz / 32,768 of a second per second. The gap is the difference of the two drifts.
export function twoWatchesGap(errorAHz: number, errorBHz: number, days: number): TwoWatchesGap {
  if (!isFinite(errorAHz) || !isFinite(errorBHz)) throw new Error('The errors must be finite numbers of hertz')
  if (!isFinite(days) || days < 0) throw new Error('The number of days must be zero or more')
  const driftAPerDay = (errorAHz / QUARTZ_HZ) * SECONDS_PER_DAY
  const driftBPerDay = (errorBHz / QUARTZ_HZ) * SECONDS_PER_DAY
  const gapPerDay = Math.abs(driftAPerDay - driftBPerDay)
  return { driftAPerDay, driftBPerDay, gapPerDay, gapAfterDays: gapPerDay * days }
}

