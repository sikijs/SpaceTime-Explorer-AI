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

// ---------------------------------------------------------------------------------------------------------------------------------
// Step 10 field guide (2026-12-19): the three meanings of "a second", the clock timeline and the figures on which sources differ.
// Read 2026-12-19 through a helper (quotes capped at 125 characters): NIST "Second: The Past" (updated 25 Sep 2023), NIST "A Brief
// History of Atomic Time" (updated 21 Aug 2026), NIST "Timekeeping and clocks FAQs" (updated 11 Oct 2024), NIST "How Do We Know What
// Time It Is?" (updated 28 May 2025), BIPM FAQ on the redefinition (version 2.2, 13 Oct 2026), BIPM Resolution 4 of the 28th CGPM (2026),
// Science Museum Group object 1962-59. Every figure below is as that page states it; the three "derived" functions are our arithmetic.

export const EPHEMERIS_YEAR_SECONDS = 31556925.9747 // NIST: the 1960 second was "1/31,556,925.9747 of a tropical year ... for 1900"

export type SecondDefinitionKey = 'earthDay' | 'ephemeris' | 'cesium'

export interface SecondDefinition {
  key: SecondDefinitionKey
  label: string
  inForce: string
  counted: string
  statement: string
}

export const SECOND_DEFINITIONS: SecondDefinition[] = [
  {
    key: 'earthDay',
    label: 'A slice of the Earth’s day',
    inForce: 'for centuries, until 1960',
    counted: 'one turn of the Earth',
    statement: 'a second was 1/86,400th of an Earth day',
  },
  {
    key: 'ephemeris',
    label: 'A slice of the Earth’s year',
    inForce: '1960 to 1967',
    counted: 'one orbit of the Earth around the Sun',
    statement: '1/31,556,925.9747 of a tropical year (the time between two summer solstices) for 1900',
  },
  {
    key: 'cesium',
    label: 'Cesium vibrations',
    inForce: 'since 1967',
    counted: 'vibrations of a cesium atom’s microwave radiation',
    statement: 'the duration of 9,192,631,770 cycles of that radiation',
  },
]

// Our arithmetic. One Earth day, counted in seconds (the 1/86,400th definition read backwards).
export function secondsInOneEarthDay(): number {
  return SECONDS_PER_DAY
}

// Our arithmetic. The 1900 tropical year the 1960 definition used, counted in days of 86,400 seconds (about 365.2422).
export function daysInEphemerisYear(): number {
  return EPHEMERIS_YEAR_SECONDS / SECONDS_PER_DAY
}

// Our arithmetic. Cesium cycles in one day of 86,400 seconds.
export function cesiumCyclesInOneDay(): number {
  return CESIUM_HZ * SECONDS_PER_DAY
}

export interface ClockTimelineRow {
  when: string
  year: number
  what: string
  source: string
}

// Only dates that appear on a page read. "Aug 1948" is when the ammonia clock was working; it was shown to the public in 1949.
export const CLOCK_TIMELINE: ClockTimelineRow[] = [
  { when: '1657', year: 1657, what: 'Christiaan Huygens makes the first pendulum timepiece.', source: 'NIST, “Second: The Past”' },
  { when: 'Aug 1948', year: 1948, what: 'Harold Lyons’s team has the ammonia clock working at the US National Bureau of Standards; it is shown to the public in 1949. NIST says it “proved no more accurate or precise than existing ones”.', source: 'NIST, “Second: The Past”; “A Brief History of Atomic Time”' },
  { when: 'May 1955', year: 1955, what: 'Louis Essen’s cesium clock at the National Physical Laboratory is unveiled: “the first atomic clock stable enough to be used as a time standard”.', source: 'NIST, “A Brief History of Atomic Time”' },
  { when: '1958', year: 1958, what: 'Essen and a US Naval Observatory colleague publish the count of cesium’s vibrations, 9,192,631,770 cycles a second.', source: 'NIST, “Second: The Past”; “A Brief History of Atomic Time”' },
  { when: '1960', year: 1960, what: 'The second becomes a slice of the Earth’s year: the “ephemeris second”.', source: 'NIST, “Second: The Past”' },
  { when: '1967', year: 1967, what: 'The second is redefined as 9,192,631,770 cycles of cesium’s microwave radiation.', source: 'NIST, “Second: The Past”; BIPM, Resolution 4 (2026)' },
  { when: 'October 2026', year: 2026, what: 'The 28th General Conference on Weights and Measures asks for a proposal on a new definition of the second. Nothing is redefined.', source: 'BIPM, Resolution 4 (2026)' },
  { when: '2030 (planned)', year: 2030, what: 'The 29th conference is to decide on a new definition and its date, “provided there is consensus and the mandatory criteria are met”.', source: 'BIPM, FAQ on the redefinition (version 2.2, 13 October 2026)' },
]

// Figures on which the pages read differ. Each is as its own page states it; the guide gives both and does not reconcile them.
export const SOURCE_DIFFERENCES = {
  utcContributors: { bipmLabs: 80, bipmClocks: 450, nistOtherLabs: 90, nistClocks: 450 },
  cesium1958ErrorPartsPerBillion: { nistSecondPast: 'a few', nistBriefHistory: 20 },
  essenClockYearsPerSecondScienceMuseum: 300,
} as const
