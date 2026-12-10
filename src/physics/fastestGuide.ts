// Cosmic Horizons, Experiment 11, re-audit (2026-12-10): the numbers and the timeline for the field guide shown after the tutor's explanation. Draft wording:
// docs/audit/cosmic-horizons/11-reaudit-field-guide-draft.md. No new physics: this file only puts the probe's clock (fastestSpacecraft.ts) on one ladder with the
// clocks of Experiment 10 (lunarClocks.ts), both measured against a clock on the Earth's equator. The existing modules are unchanged.
//
// About the reference. Experiment 10's places are compared with the Earth's equator using the Earth's own gravity and spin only; Experiment 11's Earth clock also
// carries the Sun's gravity at 1 AU and the Earth's speed round the Sun. Every clock in the Earth-Moon system carries that same Sun part, so it cancels in their
// gains, and Experiment 10's gains stand unchanged against Experiment 11's Earth clock (a clock's gain is the difference of two clocks that share the term).

import { ASTRONOMICAL_UNIT, closestApproachTerms, earthTerms, farOrbitDistance, orbitTerms } from './fastestSpacecraft'
import type { Terms } from './fastestSpacecraft'
import { DAYS_PER_YEAR, lunarGuidePlaces } from './lunarClocks'

export type LadderId = 'earthEquator' | 'gps' | 'geostationary' | 'moonSurface' | 'probeFar' | 'probeMid' | 'probeClosest'
export interface LadderPlace {
  id: LadderId
  name: string
  gainMicrosecondsPerDay: number // against the Earth's equator; negative: the clock loses
  gapAfterOneYearSeconds: number // signed, a rate times a year (not a prediction for a real year: the probe's rate changes round its orbit)
}

const microsecondsPerDay = (reference: Terms, clock: Terms) => (reference.total - clock.total) * 86_400 * 1e6
const yearSeconds = (gainMicroseconds: number) => gainMicroseconds * 1e-6 * DAYS_PER_YEAR

export function fastestLadder(): LadderPlace[] {
  const lunar = lunarGuidePlaces()
  const pick = (id: string) => lunar.find((p) => p.id === id)!
  const earth = earthTerms()
  const probe = (id: LadderId, name: string, clock: Terms): LadderPlace => {
    const gain = microsecondsPerDay(earth, clock)
    return { id, name, gainMicrosecondsPerDay: gain, gapAfterOneYearSeconds: yearSeconds(gain) }
  }
  const fromLunar = (id: 'earthEquator' | 'gps' | 'geostationary' | 'moonSurface', name: string): LadderPlace => {
    const p = pick(id)
    return { id, name, gainMicrosecondsPerDay: p.gainMicrosecondsPerDay, gapAfterOneYearSeconds: yearSeconds(p.gainMicrosecondsPerDay) }
  }
  return [
    fromLunar('earthEquator', 'The Earth’s equator (the reference)'),
    fromLunar('gps', 'A GPS orbit (20,200 km up)'),
    fromLunar('geostationary', 'A geostationary orbit'),
    fromLunar('moonSurface', 'The Moon’s surface'),
    probe('probeFar', 'Parker at the far end of its orbit', orbitTerms(farOrbitDistance())),
    probe('probeMid', 'Parker at 0.20 AU from the Sun', orbitTerms(0.2 * ASTRONOMICAL_UNIT)),
    probe('probeClosest', 'Parker at its closest point', closestApproachTerms()),
  ]
}

// How many times the Moon's gain (in size, ignoring the sign) a place's gain is.
export function timesTheMoon(place: LadderPlace): number {
  const moon = fastestLadder().find((p) => p.id === 'moonSurface')!
  return Math.abs(place.gainMicrosecondsPerDay) / Math.abs(moon.gainMicrosecondsPerDay)
}

export type TimelineStatus = 'happened' | 'not yet'
export interface FastestTimelineEntry {
  date: string
  what: string
  source: string
  status: TimelineStatus
}

// The field guide's timeline, oldest first. Every entry names its source (pages read on 2026-12-10 through a summarising tool).
export const FASTEST_TIMELINE: FastestTimelineEntry[] = [
  { date: '12 August 2018', what: 'The probe launches from Cape Canaveral.', source: 'NASA mission page', status: 'happened' },
  { date: '28 April 2021', what: 'On its eighth flyby it flies through the Sun’s upper atmosphere, the corona, at about 18.8 solar radii. NASA announces it on 14 December 2021 and says a spacecraft has “touched the Sun”.', source: 'NASA, 14 December 2021', status: 'happened' },
  { date: '24 December 2024', what: 'The closest approach and top speed so far: 6.17 million km above the Sun’s surface at 192.22 km/s.', source: 'Guinness World Records; NASA', status: 'happened' },
  { date: '19 June 2025', what: 'The 24th close approach, “the last of the spacecraft’s baseline mission plan”.', source: 'NASA, 23 June 2025', status: 'happened' },
  { date: '4 September 2026', what: 'The 29th close approach matches the record distance and speed. NASA says the mission is “extended into 2029” after the 2026 Heliophysics Senior Review.', source: 'NASA, 10 September 2026', status: 'happened' },
  { date: '1 December 2026', what: 'The 30th close approach, within 3.8 million miles of the Sun’s surface “for the ninth time”. NASA’s post gives no speed for it.', source: 'NASA, 9 December 2026', status: 'happened' },
  { date: 'Through 2029', what: 'More close approaches, as the extended mission allows.', source: 'NASA, 10 September 2026', status: 'not yet' },
  { date: 'Not yet', what: 'A published comparison of the probe’s own clock with a clock on the Earth. As far as the sources we read say, none has been reported.', source: 'none found in the sources read', status: 'not yet' },
]
