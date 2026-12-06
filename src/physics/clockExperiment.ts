// Physics model for Experiment 1 — "What Does a Clock Measure?"
// See docs/experiments/relativity-of-time-and-motion/01-clock.md for the authoritative specification.
//
// One simulation time unit corresponds to one second of clock time (spec §4).
// Clock readings and durations are expressed in seconds; formatting to
// HH:MM:SS is a presentation concern and belongs to the UI layer, not here.

export interface ClockEvent {
  label: 'start' | 'end'
  clockReading: number
}

export interface ClockExperimentResult {
  experimentDuration: number
  initialClockReading: number
  finalClockReading: number
  elapsedTime: number
  startEvent: ClockEvent
  endEvent: ClockEvent
}

export function runClockExperiment(durationSeconds: number): ClockExperimentResult {
  const initialClockReading = 0
  const startEvent: ClockEvent = { label: 'start', clockReading: initialClockReading }

  const finalClockReading = initialClockReading + durationSeconds
  const endEvent: ClockEvent = { label: 'end', clockReading: finalClockReading }

  const elapsedTime = finalClockReading - initialClockReading

  return {
    experimentDuration: durationSeconds,
    initialClockReading,
    finalClockReading,
    elapsedTime,
    startEvent,
    endEvent,
  }
}

// --- Audit update (2026-11-08): where a learner's guess sits on the Event Interval strip ---
// The strip's scale runs from 0 to twice the experiment's duration. It depends only on the
// duration, never on the guess, so the real picture does not change with a guess.

export interface GuessOnStrip {
  scaleEnd: number
  fraction: number
  offEdge: 'left' | 'right' | null
  differenceFromReal: number
}

export function stripScaleEnd(durationSeconds: number): number {
  return 2 * durationSeconds
}

export function guessPositionOnStrip(durationSeconds: number, guessSeconds: number): GuessOnStrip {
  if (!isFinite(guessSeconds)) {
    throw new Error('The guess must be a finite number of seconds')
  }
  const scaleEnd = stripScaleEnd(durationSeconds)
  const rawFraction = scaleEnd > 0 ? guessSeconds / scaleEnd : 0
  const offEdge = rawFraction < 0 ? 'left' : rawFraction > 1 ? 'right' : null
  const fraction = Math.min(1, Math.max(0, rawFraction))
  const differenceFromReal = guessSeconds - runClockExperiment(durationSeconds).elapsedTime
  return { scaleEnd, fraction, offEdge, differenceFromReal }
}

// --- Added detail (2026-12-06): how real clocks count (docs/audit/relativity-of-time-and-motion/01-enrichment-draft-wording.md) ---
// Every number the "From shakes to ticks" drawing, the tick counter and the "How steady is steady?" table show comes from here.
// Sources, fetched 2026-12-06: NIST "Timekeeping and clocks FAQs" (quartz, 32,768 Hz, 0.1 Hz off is about 0.26 s a day);
// NIST "SI Units – Time" and "How Do You Measure a Second?" (9,192,631,770 cycles).

export const QUARTZ_HZ = 32768
export const CESIUM_HZ = 9192631770
export const SECONDS_PER_DAY = 86400

// How many vibrations a clock's repeat makes in the given time.
export function vibrationsCounted(frequencyHz: number, seconds: number): number {
  if (!isFinite(frequencyHz) || frequencyHz <= 0) throw new Error('The frequency must be a positive number of hertz')
  if (!isFinite(seconds) || seconds < 0) throw new Error('The time must be zero or more seconds')
  return frequencyHz * seconds
}

// A counter lets one tick through for every `vibrationsPerTick` vibrations (a watch: 32,768 shakes per tick).
export function ticksFromVibrations(vibrations: number, vibrationsPerTick: number): number {
  if (!isFinite(vibrations) || vibrations < 0) throw new Error('The vibrations must be zero or more')
  if (!isFinite(vibrationsPerTick) || vibrationsPerTick <= 0) throw new Error('Vibrations per tick must be positive')
  return vibrations / vibrationsPerTick
}

// How far a quartz watch drifts in one day if its crystal runs `offsetHz` away from 32,768 Hz.
// The watch still counts 32,768 shakes per tick, so the fraction of error is offset / 32,768.
export function quartzDailyError(offsetHz: number): number {
  if (!isFinite(offsetHz)) throw new Error('The offset must be a finite number of hertz')
  return (Math.abs(offsetHz) / QUARTZ_HZ) * SECONDS_PER_DAY
}

// The "How steady is steady?" table. Each figure is as that page states it, for that clock, from a different test;
// the rows must not be ranked by the table alone. `yearsPerSecond` is "one second gained or lost in this many years".
export interface SteadinessRow {
  clock: string
  statement: string
  yearsPerSecond: number | null
  source: string
}

export const STEADINESS_TABLE: SteadinessRow[] = [
  { clock: 'Cesium fountain NIST-F1 (since 1999)', statement: 'one second in 20 million years', yearsPerSecond: 20e6, source: 'NIST, "Second: The Present"' },
  { clock: 'Cesium fountain NIST-F2 (retired)', statement: 'would neither gain nor lose one second in about 300 million years', yearsPerSecond: 300e6, source: 'NIST news, 3 April 2014' },
  { clock: 'NASA Deep Space Atomic Clock', statement: 'off by only one second every 10 million years (tests on Earth)', yearsPerSecond: 10e6, source: 'NASA JPL, "What Is an Atomic Clock?", 19 June 2019' },
]

// Optical clocks, as NIST states them (fetched 2026-12-06): a lattice clock "would not have gained or lost a second had [it] started
// running at the Big Bang, roughly 13.8 billion years ago" (NIST, "Second: The Future", updated 25 September 2023); NIST's aluminium
// ion clock has a systematic uncertainty of 5.5 x 10^-19 (NIST news, 14 July 2025). Different tests; never to be ranked by number alone.
export const OPTICAL_CLOCK_FIGURES = { latticeYearsPerSecond: 13.8e9, ionUncertainty: 5.5e-19 } as const

// The fraction of a second a quartz watch gains or loses per tick when its crystal is `offsetHz` away from 32,768 Hz (0.1 Hz: about 0.000003).
export function quartzFractionalError(offsetHz: number): number {
  if (!isFinite(offsetHz)) throw new Error('The offset must be a finite number of hertz')
  return Math.abs(offsetHz) / QUARTZ_HZ
}
