// Our Eyes in Space, closing recap (Chapter 9, "The Telescope Map"): the data behind the table and the two drawings.
// See docs/experiments/our-eyes-in-space/chapter-09-telescope-map.md and chapter-09-source-check.md (with the two compiled files it uses).
//
// No new physics. The module holds the eight telescopes' sourced values as data, each with its source, and a few rules for the drawings (where a range or a distance falls on a log axis). The wavelength ranges
// are Chapter 0's (`TELESCOPE_BANDS`, which converts Chandra's keV and Planck's GHz), so that Chapter 0 and the map agree; the air's blocking is Chapter 0's traced curve (`groundOpacityAt`). Every value says
// where it comes from. Where pages disagree, both values are kept (CLAUDE.md §20, §29). Nothing is here that the source check marks as a gap.

import { EUCLID_FIELD_DEG2, NIRCAM, nircamFieldDeg2, romanFieldFromNumbers, romanNumbers } from './romanChapter'
import { bandAtWavelength, groundOpacityAt, LIGHT_BANDS, TELESCOPE_BANDS, telescopeShareThroughOnGround, type LightBandId, type TelescopeId } from './whyGoToSpace'

export type { TelescopeId }
export const TELESCOPE_IDS: readonly TelescopeId[] = ['hubble', 'chandra', 'planck', 'gaia', 'tess', 'webb', 'euclid', 'roman']

// ---- Yardsticks for the distance map ----

/** NASA, "Moon facts" (science.nasa.gov/moon/facts/, fetched 2026-12-23): the Moon "goes around the Earth at a distance of about 239,000 miles (385,000 kilometers)". */
export const MOON_DISTANCE_KM = 385_000
/** L2 is about 1.5 million km from Earth (NASA, "Webb's Orbit"; ESA, "L2, the second Lagrangian Point"; NASA's Roman blog says 930,000 miles, 1.5 million km). */
export const L2_DISTANCE_KM = 1_500_000
/** ESA's words: L2 is "about four times further away from the Earth than the Moon ever gets". */
export const ESA_L2_OVER_MOON = 4
/** NASA, "Earth facts" (fetched 2026-12-23): an equatorial diameter of 12,756 km. The radius, 6,378 km, is this page's own halving. */
export const EARTH_EQUATORIAL_DIAMETER_KM = 12_756
export const EARTH_RADIUS_KM = EARTH_EQUATORIAL_DIAMETER_KM / 2

/** How many times as far as the Moon a distance is (this page's own sum). L2 comes to 3.9, which agrees with ESA's "about four". */
export function timesMoonDistance(km: number): number {
  return km / MOON_DISTANCE_KM
}

// ---- Where each telescope flies ----

export interface OrbitDistance {
  id: TelescopeId
  /** The nearest distance, in km, as the pages give it (the same as `farKm` for a telescope that stays at one distance). */
  nearKm: number
  /** The farthest distance, in km. */
  farKm: number
  /** The plain words for the orbit. */
  words: string
  /** The same in a few words, for a label on a drawing. */
  short: string
  /** What the source says about what the distance is measured from. Several pages do not say, and Chandra's two pages do not label perigee and apogee or say whether the figures are altitudes or distances from the centre (decision 7 of the specification: the map shows the numbers as the pages give them and says so). */
  basis: 'altitude' | 'from Earth' | 'not stated' | 'in Earth radii (converted here)'
  source: string
}

/** The sourced distances (chapter-09-compiled-from-earlier-checks.md §1; each page was read 2026-12-20 to 2026-12-23). */
export const ORBIT_DISTANCES: readonly OrbitDistance[] = [
  { id: 'hubble', nearKm: 483, farKm: 483, words: 'low Earth orbit, about 483 km up (STScI says 480)', short: '483 km up (an altitude)', basis: 'altitude', source: 'NASA, Hubble overview; STScI, Dec 2025' },
  { id: 'chandra', nearKm: 10_000, farKm: 140_161, words: 'a long oval orbit, about 10,000 to 140,161 km (one page says up to 139,000)', short: '10,000 to 140,161 km (the pages do not say from where)', basis: 'not stated', source: 'Chandra specifications page; Chandra "about" page' },
  { id: 'planck', nearKm: L2_DISTANCE_KM, farKm: L2_DISTANCE_KM, words: 'around L2, about 1.5 million km (finished in 2013)', short: 'L2, 1.5 million km (finished in 2013)', basis: 'from Earth', source: 'ESA Planck fact sheet; ESA, "L2"' },
  { id: 'gaia', nearKm: L2_DISTANCE_KM, farKm: L2_DISTANCE_KM, words: 'around L2, about 1.5 million km (retired in 2025 to an orbit round the Sun)', short: 'L2, 1.5 million km (finished in 2025)', basis: 'from Earth', source: 'ESA, "L2, the second Lagrangian Point" (Gaia\'s own pages give no distance)' },
  { id: 'tess', nearKm: 17 * EARTH_RADIUS_KM, farKm: 59 * EARTH_RADIUS_KM, words: 'a high loop of 17 to 59 Earth radii, in step with the Moon (two orbits to the Moon\'s one)', short: '108,426 to 376,302 km (17 to 59 Earth radii)', basis: 'in Earth radii (converted here)', source: 'NASA HEASARC, "What is TESS?"; the radius is half of NASA\'s equatorial diameter' },
  { id: 'webb', nearKm: L2_DISTANCE_KM, farKm: L2_DISTANCE_KM, words: 'around L2, about 1.5 million km', short: 'L2, 1.5 million km', basis: 'from Earth', source: 'NASA, "Webb\'s Orbit"' },
  { id: 'euclid', nearKm: L2_DISTANCE_KM, farKm: L2_DISTANCE_KM, words: 'around L2, about 1.5 million km', short: 'L2, 1.5 million km', basis: 'from Earth', source: 'ESA, Euclid pages' },
  { id: 'roman', nearKm: L2_DISTANCE_KM, farKm: L2_DISTANCE_KM, words: 'around L2, about 1.5 million km, reached on 8 December 2026', short: 'L2, 1.5 million km', basis: 'from Earth', source: 'NASA blog, 11 Dec 2026' },
]

export function orbitOf(id: TelescopeId): OrbitDistance {
  const o = ORBIT_DISTANCES.find((x) => x.id === id)
  if (!o) throw new Error('Unknown telescope: ' + id)
  return o
}

/** The telescopes that sit near L2. */
export function atL2(): TelescopeId[] {
  return ORBIT_DISTANCES.filter((o) => o.nearKm === L2_DISTANCE_KM && o.farKm === L2_DISTANCE_KM).map((o) => o.id)
}

/** A distance as a fraction of Earth's width (NASA's 12,756 km), this page's own sum. */
export function timesEarthWidth(km: number): number {
  return km / EARTH_EQUATORIAL_DIAMETER_KM
}

/** Where a distance falls on a log axis, 0 at `minKm` and 1 at `maxKm`. */
export function logPosition(value: number, min: number, max: number): number {
  return (Math.log10(value) - Math.log10(min)) / (Math.log10(max) - Math.log10(min))
}
/** The distance map's axis, in km (decision 7): 100 km to 2 million km. */
export const DISTANCE_AXIS_KM = { min: 100, max: 2_000_000 } as const
/** The range map's axis, in metres: Chapter 0's chart, 0.1 nm to 1 km. */
export const WAVELENGTH_AXIS_M = { min: 1e-10, max: 1e3 } as const

// ---- Which light each sees ----

export interface RangeBar {
  id: TelescopeId
  name: string
  minM: number
  maxM: number
  /** What kind of number the range is (the source check): an instrument's range (Chandra's ACIS, Planck's two instruments), a combined range of several instruments (Gaia, Euclid) or the telescope's band. */
  kind: 'instrument' | 'combined' | 'band'
  /** The range as the pages word it, with the pages' disagreements. */
  words: string
  /** The range in a few words, for a label on a drawing. */
  short: string
}

const RANGE_NOTES: Record<TelescopeId, { kind: RangeBar['kind']; words: string; short: string }> = {
  hubble: { kind: 'band', words: 'ultraviolet to near-infrared, 115 to 2,500 nm (two other NASA pages give 0.1 to 2.4 and 0.2 to 1.7 micrometres)', short: '115 to 2,500 nm' },
  chandra: { kind: 'instrument', words: 'X-rays; the ACIS camera sees 0.2 to 10 keV (no page gives a range for the whole telescope)', short: 'X-rays, 0.2 to 10 keV (ACIS)' },
  planck: { kind: 'instrument', words: 'microwaves, 27 to 1,000 GHz (the high-frequency instrument starts at 83 or 84 GHz on two pages)', short: 'microwaves, 27 to 1,000 GHz' },
  gaia: { kind: 'combined', words: 'visible to near-infrared, 330 to 1,050 nm (its photometers and main camera together)', short: '330 to 1,050 nm' },
  tess: { kind: 'band', words: 'red light and near-infrared, 600 to 1,000 nm', short: '600 to 1,000 nm' },
  webb: { kind: 'band', words: 'infrared, 0.6 to 28 micrometres on one NASA page (28.5 and 28.8 on two others)', short: '0.6 to 28 µm' },
  euclid: { kind: 'combined', words: 'visible and near-infrared, 550 to 2,000 nm (the two cameras together)', short: '550 to 2,000 nm' },
  roman: { kind: 'band', words: 'visible and near-infrared, 0.48 to 2.3 micrometres (one page says 0.5)', short: '0.48 to 2.3 µm' },
}

export function rangeBars(): RangeBar[] {
  return TELESCOPE_BANDS.map((b) => ({ id: b.id, name: b.name, minM: b.minM, maxM: b.maxM, kind: RANGE_NOTES[b.id].kind, words: RANGE_NOTES[b.id].words, short: RANGE_NOTES[b.id].short }))
}

/** The air's blocking (0 clear, 1 blocked) at the middle of a range, on the log scale, from Chapter 0's traced curve. */
export function groundOpacityMiddleOf(id: TelescopeId): number {
  const b = TELESCOPE_BANDS.find((x) => x.id === id)!
  return groundOpacityAt(Math.sqrt(b.minM * b.maxM))
}

/** The share (0 to 1) of a telescope's range that would get through to the ground, on Chapter 0's traced curve (the same rule as Chapter 0: the air's blocking below 0.5, on the log scale). */
export function shareThroughGround(id: TelescopeId): number {
  return telescopeShareThroughOnGround(id)
}

/** The telescopes whose pages name a single kind of light. */
const NAMED_KIND: Partial<Record<TelescopeId, LightBandId>> = { chandra: 'xray', planck: 'microwave' }

/** A stretch of a telescope's range that lies in one of Chapter 0's bands (the far-infrared stretch between infrared and microwave is counted as infrared here). */
export interface BarSegment {
  fromM: number
  toM: number
  kind: LightBandId
}

/** A telescope's range cut at the edges of Chapter 0's bands, so that its bar can be coloured by the kind of light in each stretch (a bar that crosses from visible into infrared shows both). */
export function barSegments(id: TelescopeId): BarSegment[] {
  const b = TELESCOPE_BANDS.find((x) => x.id === id)!
  // Chandra's and Planck's pages each name one kind of light (X-rays; microwaves), so the whole bar takes that colour: Chapter 0's edges between kinds are conventions, and Chandra's softest X-rays and Planck's highest frequencies fall just across them.
  const named = NAMED_KIND[id]
  if (named) return [{ fromM: b.minM, toM: b.maxM, kind: named }]
  const edges = LIGHT_BANDS.flatMap((x) => [x.minM, x.maxM]).filter((e): e is number => e !== null && e > b.minM && e < b.maxM)
  const cuts = [b.minM, ...Array.from(new Set(edges)).sort((p, q) => p - q), b.maxM]
  const out: BarSegment[] = []
  for (let i = 0; i < cuts.length - 1; i++) {
    const mid = Math.sqrt(cuts[i] * cuts[i + 1])
    const kind = bandAtWavelength(mid)
    const k: LightBandId = kind === null || kind === 'farInfrared' ? 'infrared' : kind
    const last = out[out.length - 1]
    if (last && last.kind === k) last.toM = cuts[i + 1]
    else out.push({ fromM: cuts[i], toM: cuts[i + 1], kind: k })
  }
  return out
}

/** Chapter 0's bands that lie inside the chart, for the strip along the top of Drawing 1. Gamma rays are shorter than the chart goes (its short edge is 0.1 nm), so they are not in the strip; the drawing says so. */
export function bandStrip(): { id: LightBandId; name: string; minM: number; maxM: number }[] {
  return LIGHT_BANDS.filter((b) => b.minM !== null && b.maxM > WAVELENGTH_AXIS_M.min).map((b) => ({ id: b.id, name: b.name, minM: Math.max(b.minM as number, WAVELENGTH_AXIS_M.min), maxM: b.maxM }))
}

// ---- The table ----

export interface MapRow {
  id: TelescopeId
  name: string
  /** The chapter of this group that took the telescope apart. */
  chapter: number
  launched: string
  /** Where two pages disagree on the launch day. */
  launchedNote?: string
  mirror: string
  /** True if the telescope is still observing, in December 2026 (the status check, 2026-12-23). Roman is "just starting": it arrived at L2 on 8 December 2026. */
  working: boolean
  status: string
  /** One headline finding with the page that states it. Hubble's (the deep fields) is Claude's draft choice for the owner to confirm (decision 6). */
  headline: string | null
  headlineSource: string | null
}

export const MAP_ROWS: readonly MapRow[] = [
  { id: 'hubble', name: 'Hubble', chapter: 1, launched: '24 April 1990', mirror: '2.4 m across', working: true, status: 'Operating. NASA’s FAQ: “continue operating into the next decade”. NASA’s page lists news to 24 November 2026; no page read gives the gyroscope status.', headline: 'Its Deep Field pictures show thousands of galaxies in a patch of sky that looks empty: about 3,000 in the first (1995) and 10,000 in the Ultra Deep Field (2004).', headlineSource: 'NASA, “Hubble Deep Fields” (15 June 2026). A draft choice by Claude, for the owner to confirm (decision 6).' },
  { id: 'chandra', name: 'Chandra', chapter: 2, launched: '23 July 1999', mirror: 'four nested pairs of mirrors, 1.2 m across at the widest', working: true, status: '“Active Mission” (NASA, 14 April 2026).', headline: 'The hot gas in clusters of galaxies is 30 to 100 million °C and weighs more than all the galaxies in the cluster together.', headlineSource: 'Chandra X-ray Center, galaxy clusters page (revised 9 October 2026)' },
  { id: 'planck', name: 'Planck', chapter: 3, launched: '14 May 2009', mirror: '1.9 × 1.5 m', working: false, status: 'Finished. Switched off on 23 October 2013 (ESA); its data and papers are still used.', headline: 'Its map of the sky’s afterglow gave the universe an age of 13.82 billion years (2013) and a Hubble constant of 67.4 ± 0.5 (2018).', headlineSource: 'ESA, 21 March 2013; Planck Collaboration 2018 (arXiv:1807.06209)' },
  { id: 'gaia', name: 'Gaia', chapter: 4, launched: '19 December 2013', mirror: 'two mirrors, each 1.45 × 0.5 m', working: false, status: 'Finished observing on 15 January 2025 and retired. Its fourth data release came out on 2 December 2026 (ESA’s mission page still says “December 2026”, and the release page says “pending one final update”).', headline: 'Its third release (2022) holds 1,811,709,771 sources; its fourth adds 23 new dormant black holes.', headlineSource: 'ESA, Gaia DR3 (13 June 2022) and DR4 pages (2 December 2026)' },
  { id: 'tess', name: 'TESS', chapter: 5, launched: '18 April 2018', launchedNote: 'MIT’s page says 20 April', mirror: 'four cameras, each with an opening 10.5 cm across', working: true, status: 'In its extended mission (NASA, 15 December 2026).', headline: '1,000 planets have been discovered with data from TESS (as of 8 October 2026).', headlineSource: 'NASA Exoplanet Archive note, 8 October 2026' },
  { id: 'webb', name: 'Webb', chapter: 6, launched: '25 December 2021', mirror: '6.5 m across (one page says 6.6)', working: true, status: '“Active Mission” (NASA).', headline: 'MoM-z14 is a galaxy at redshift 14.44, seen as it was 280 million years after the Big Bang.', headlineSource: 'NASA and ESA, 28 January 2026; arXiv:2505.11263' },
  { id: 'euclid', name: 'Euclid', chapter: 7, launched: '1 July 2023', mirror: '1.2 m across', working: true, status: 'Surveying. Its first big release came out on 12 November 2026; the survey’s progress in December 2026 is not on any page read.', headline: 'The first big release holds over 900 million galaxies, from an area of sky as big as 9,500 full Moons.', headlineSource: 'ESA, 12 November 2026' },
  { id: 'roman', name: 'Roman', chapter: 8, launched: '30 August 2026', mirror: '2.4 m across (the same size as Hubble’s)', working: true, status: 'Reached L2 on 8 December 2026; its first pictures came out on 7 December 2026; full science operations by 1 January 2027.', headline: 'Its coronagraph blocked more than 99.9999% of the light of a nearby star, Beta Carinae.', headlineSource: 'NASA, 22 December 2026' },
]

export function rowOf(id: TelescopeId): MapRow {
  const r = MAP_ROWS.find((x) => x.id === id)
  if (!r) throw new Error('Unknown telescope: ' + id)
  return r
}

export function stillWorking(): TelescopeId[] {
  return MAP_ROWS.filter((r) => r.working).map((r) => r.id)
}
export function finished(): TelescopeId[] {
  return MAP_ROWS.filter((r) => !r.working).map((r) => r.id)
}

// ---- "Looking across them": the numbers for the short comparisons (each from an earlier chapter or from Drawing 1) ----

/** Gaia's third data release holds 1,811,709,771 sources (ESA, 13 June 2022; Chapter 4's source check). */
export const GAIA_DR3_SOURCES = 1_811_709_771
/** Webb's MoM-z14: redshift 14.44, seen as it was 280 million years after the Big Bang (NASA and ESA, 28 January 2026; Chapter 6). */
export const WEBB_FARTHEST = { redshift: 14.44, millionYearsAfterBigBang: 280 } as const

export interface AcrossNumbers {
  /** Roman's picture against Hubble's infrared picture, from areas (Chapter 8). */
  romanOverHubbleField: number
  /** Roman's, Euclid's and one Webb NIRCam module's pictures in square degrees. */
  romanFieldDeg2: number
  euclidFieldDeg2: number
  nircamModuleDeg2: number
  /** The shares of each range that get through the air (Drawing 1). */
  shareChandra: number
  sharePlanck: number
  shareHubble: number
  shareWebb: number
  finished: TelescopeId[]
  working: TelescopeId[]
}

export function acrossNumbers(): AcrossNumbers {
  return {
    romanOverHubbleField: romanNumbers().fieldRatio,
    romanFieldDeg2: romanFieldFromNumbers(),
    euclidFieldDeg2: EUCLID_FIELD_DEG2,
    nircamModuleDeg2: nircamFieldDeg2() / NIRCAM.modules,
    shareChandra: shareThroughGround('chandra'),
    sharePlanck: shareThroughGround('planck'),
    shareHubble: shareThroughGround('hubble'),
    shareWebb: shareThroughGround('webb'),
    finished: finished(),
    working: stillWorking(),
  }
}

// ---- The model Earth (the first daily-life comparison, this page's own) ----

/** A distance on a model in which Earth is a ball of the given width: the model's size is the distance's share of Earth's 12,756 km width. */
export function modelDistanceCm(km: number, ballWidthCm: number): number {
  return (km / EARTH_EQUATORIAL_DIAMETER_KM) * ballWidthCm
}
/** The ball's width in the comparison: 25 cm, about the size of a large football or a small basketball. */
export const MODEL_BALL_CM = 25

export function modelEarth(): { hubbleCm: number; moonM: number; l2M: number } {
  return {
    hubbleCm: modelDistanceCm(orbitOf('hubble').nearKm, MODEL_BALL_CM),
    moonM: modelDistanceCm(MOON_DISTANCE_KM, MODEL_BALL_CM) / 100,
    l2M: modelDistanceCm(L2_DISTANCE_KM, MODEL_BALL_CM) / 100,
  }
}
