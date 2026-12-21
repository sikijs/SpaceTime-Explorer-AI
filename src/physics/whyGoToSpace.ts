// Our Eyes in Space, Chapter 0: Why go to space? (what the atmosphere blocks)
// See docs/experiments/our-eyes-in-space/chapter-00-why-go-to-space.md, "Physics Model", and
// docs/experiments/our-eyes-in-space/chapter-00-opacity-curve-trace.md (the data and how it was made).
//
// No new physics and no equation of the atmosphere. The module is a lookup and a few rules:
//  (1) NASA's published picture of atmospheric opacity (how much of each wavelength the air blocks on the way down to the ground, 0 = none, 1 = all), traced from the
//      Wikimedia Commons vector copy of NASA's chart to 131 values, 0.1 nm to 1 km. It is an illustration, not a table of measurements, so every value is approximate.
//      It is for sea level on a clear day. It has NO height axis, so nothing here says anything about a height.
//  (2) Seven bands of light with one chosen set of boundaries (the spec's table). The stretch 100 um to 1 mm sits between infrared and microwave and is not one of the seven.
//  (3) A verdict rule: the share of a band's wavelengths (on the log scale) where the traced opacity is below 0.5; at least 0.8 is "mostly reaches", at most 0.2 is "mostly
//      blocked", otherwise "partly". This rule is the agent's design choice, approved by the owner on 2026-12-20, not a published scale.
//  (4) Telescope bands: the wavelength ranges that Hubble, Chandra, Webb, Planck and Roman see (Chandra and Planck are converted here from energy and frequency).
//  (5) Marker helpers for the learner's guess. A guess never changes any result.
// Gamma rays are shorter than the chart's axis, so their verdict comes from the source text ("blocked by Earth's atmosphere"), not from the curve.
// This module imports nothing.

// ---- The traced curve ----

/** log10 of the wavelength in metres at the first table entry (0.1 nm). */
export const OPACITY_LOG_START = -10
/** Step between entries, in log10 of the wavelength in metres. */
export const OPACITY_LOG_STEP = 0.1
/** The opacity of the air at the ground (0 clear, 1 fully blocked) at 131 wavelengths, 0.1 nm to 1 km. Read from the chart's vector outline; see the trace document. */
export const GROUND_OPACITY: readonly number[] = [
  0.999, 0.999, 0.999, 0.999, 0.999, 0.999, 0.999, 0.999, 0.999, 0.999,
  0.999, 0.999, 0.999, 0.999, 1, 1, 1, 1, 1, 1,
  1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
  1, 1, 1, 0.99, 0.948, 0.839, 0.364, 0.075, 0.115, 0.241,
  0.174, 0.364, 0.377, 0.844, 0.593, 0.793, 0.57, 0.44, 0.758, 0.662,
  0.165, 0.176, 0.269, 0.881, 0.684, 0.766, 0.914, 0.989, 1, 1,
  1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
  1, 1, 0.999, 0.971, 0.883, 0.631, 0.705, 0.854, 0.897, 0.686,
  0.464, 0.554, 0.547, 0.241, 0.085, 0.022, 0.002, 0.002, 0.002, 0.002,
  0.002, 0.002, 0.002, 0.002, 0.002, 0.002, 0.002, 0.002, 0.002, 0.006,
  0.006, 0.006, 0.006, 0.006, 0.006, 0.006, 0.006, 0.006, 0.006, 0.006,
  0.006, 0.006, 0.208, 0.767, 0.96, 0.997, 1, 1, 1, 1,
  1, 1, 1, 1, 1, 0.998, 0.998, 0.998, 0.998, 0.998,
  0.998,
]

export const CHART_MIN_WAVELENGTH_M = 1e-10 // 0.1 nm
export const CHART_MAX_WAVELENGTH_M = 1e3 // 1 km
export const OPACITY_BLOCK_THRESHOLD = 0.5 // "gets through" at a wavelength means the traced opacity there is below this
export const MOSTLY_REACHES_SHARE = 0.8
export const MOSTLY_BLOCKED_SHARE = 0.2

/** Opacity at the ground at a wavelength (metres), by straight-line interpolation on the log scale; the end values are held outside the chart's range. */
export function groundOpacityAt(wavelengthM: number): number {
  const lastIndex = GROUND_OPACITY.length - 1
  const position = (Math.log10(wavelengthM) - OPACITY_LOG_START) / OPACITY_LOG_STEP
  if (position <= 0) return GROUND_OPACITY[0]
  if (position >= lastIndex) return GROUND_OPACITY[lastIndex]
  const below = Math.floor(position)
  const fraction = position - below
  return GROUND_OPACITY[below] + fraction * (GROUND_OPACITY[below + 1] - GROUND_OPACITY[below])
}

/** Above the atmosphere nothing is in the way, at any wavelength. A stated fact about where "above the atmosphere" is, not a value from the chart. */
export function aboveAtmosphereOpacity(_wavelengthM: number): number {
  return 0
}

// ---- The seven bands ----

export type LightBandId = 'gamma' | 'xray' | 'ultraviolet' | 'visible' | 'infrared' | 'microwave' | 'radio'
export type Verdict = 'mostlyReaches' | 'partly' | 'mostlyBlocked'

export interface LightBand {
  id: LightBandId
  name: string
  /** Shortest wavelength in metres, or null if the source gives none (gamma rays). */
  minM: number | null
  /** Longest wavelength in metres. For radio this is the chart's edge (1 km), not a real limit. */
  maxM: number
  /** Where the verdict comes from. */
  verdictFrom: 'curve' | 'sourceText'
}

export const LIGHT_BANDS: readonly LightBand[] = [
  { id: 'gamma', name: 'Gamma ray', minM: null, maxM: 0.03e-9, verdictFrom: 'sourceText' },
  { id: 'xray', name: 'X-ray', minM: 0.03e-9, maxM: 3e-9, verdictFrom: 'curve' },
  { id: 'ultraviolet', name: 'Ultraviolet', minM: 3e-9, maxM: 380e-9, verdictFrom: 'curve' },
  { id: 'visible', name: 'Visible', minM: 380e-9, maxM: 700e-9, verdictFrom: 'curve' },
  { id: 'infrared', name: 'Infrared', minM: 0.7e-6, maxM: 100e-6, verdictFrom: 'curve' },
  { id: 'microwave', name: 'Microwave', minM: 1e-3, maxM: 1, verdictFrom: 'curve' },
  { id: 'radio', name: 'Radio', minM: 1, maxM: CHART_MAX_WAVELENGTH_M, verdictFrom: 'curve' },
]

/** The gamma-ray verdict, from NASA's spectrum page (its diagram text: the atmosphere blocks most gamma rays) and the chart's own label. */
export const GAMMA_VERDICT: Verdict = 'mostlyBlocked'

/** The stretch between infrared and microwave that the chart shows as fully blocked. It is drawn and listed but is not one of the seven guessed bands. */
export const FAR_INFRARED_STRETCH = { name: 'Far infrared and sub-millimetre', minM: 100e-6, maxM: 1e-3 } as const

export function lightBands(): readonly LightBand[] {
  return LIGHT_BANDS
}

export function bandById(id: LightBandId): LightBand {
  const band = LIGHT_BANDS.find((b) => b.id === id)
  if (!band) throw new Error('Unknown band: ' + id)
  return band
}

/** Which of the seven bands (or the far-infrared stretch) a wavelength in metres falls in; null beyond the chart's longest wavelength. Each range includes its shorter end and not its longer end. */
export function bandAtWavelength(wavelengthM: number): LightBandId | 'farInfrared' | null {
  if (wavelengthM > CHART_MAX_WAVELENGTH_M) return null
  if (wavelengthM >= FAR_INFRARED_STRETCH.minM && wavelengthM < FAR_INFRARED_STRETCH.maxM) return 'farInfrared'
  for (const band of LIGHT_BANDS) {
    const above = band.minM === null || wavelengthM >= band.minM
    const below = wavelengthM < band.maxM || (band.id === 'radio' && wavelengthM <= band.maxM)
    if (above && below) return band.id
  }
  return null
}

// ---- Shares and verdicts ----

const SHARE_STEPS = 2000
// The shares never change (the curve is fixed), so each is worked out once: the page re-renders on every move of the slider.
const bandShareCache = new Map<LightBandId, number>()
const telescopeShareCache = new Map<TelescopeId, number>()

/** The fraction (0 to 1) of a wavelength range, measured on the log scale, where the ground opacity is below 0.5. */
export function rangeShareThrough(minM: number, maxM: number): number {
  const lo = Math.log10(minM)
  const hi = Math.log10(maxM)
  let through = 0
  for (let i = 0; i < SHARE_STEPS; i++) {
    const middle = lo + ((i + 0.5) / SHARE_STEPS) * (hi - lo)
    if (groundOpacityAt(Math.pow(10, middle)) < OPACITY_BLOCK_THRESHOLD) through++
  }
  return through / SHARE_STEPS
}

/** The share of a band that gets through to the ground. Gamma rays are shorter than the chart goes, so their share is 0 by the source text. */
export function bandShareThrough(id: LightBandId): number {
  const cached = bandShareCache.get(id)
  if (cached !== undefined) return cached
  const band = bandById(id)
  const share = band.verdictFrom === 'sourceText' || band.minM === null ? 0 : rangeShareThrough(band.minM, band.maxM)
  bandShareCache.set(id, share)
  return share
}

/** The lowest and highest ground opacity (0 to 1) across a band's wavelengths, sampled on the log scale with the ends included. Null for gamma rays, which are off the chart. */
const opacityRangeCache = new Map<LightBandId, { min: number; max: number }>()
export function bandOpacityRange(id: LightBandId): { min: number; max: number } | null {
  const cachedRange = opacityRangeCache.get(id)
  if (cachedRange !== undefined) return cachedRange
  const band = bandById(id)
  if (band.verdictFrom === 'sourceText' || band.minM === null) return null
  const lo = Math.log10(band.minM)
  const hi = Math.log10(band.maxM)
  let min = Infinity
  let max = -Infinity
  for (let i = 0; i <= SHARE_STEPS; i++) {
    const opacity = groundOpacityAt(Math.pow(10, lo + (i / SHARE_STEPS) * (hi - lo)))
    if (opacity < min) min = opacity
    if (opacity > max) max = opacity
  }
  const range = { min, max }
  opacityRangeCache.set(id, range)
  return range
}

export function verdictFromShare(share: number): Verdict {
  if (share >= MOSTLY_REACHES_SHARE) return 'mostlyReaches'
  if (share <= MOSTLY_BLOCKED_SHARE) return 'mostlyBlocked'
  return 'partly'
}

export function bandVerdict(id: LightBandId): Verdict {
  const band = bandById(id)
  if (band.verdictFrom === 'sourceText') return GAMMA_VERDICT
  return verdictFromShare(bandShareThrough(id))
}

export const VERDICT_LABELS: Record<Verdict, string> = {
  mostlyReaches: 'Mostly reaches the ground',
  partly: 'Partly',
  mostlyBlocked: 'Mostly blocked',
}

/** The three lanes of Picture 1, top to bottom. */
export const VERDICT_LANES: readonly Verdict[] = ['mostlyReaches', 'partly', 'mostlyBlocked']

/** Which lane (0 top, 2 bottom) a verdict or a guess is drawn in. */
export function verdictLane(verdict: Verdict): number {
  return VERDICT_LANES.indexOf(verdict)
}

export type Guesses = Partial<Record<LightBandId, Verdict>>

/** True once all seven bands have a guess (Run is available only then). */
export function guessesComplete(guesses: Guesses): boolean {
  return LIGHT_BANDS.every((band) => guesses[band.id] !== undefined)
}

/** The lane in which a band's white guess ring is drawn, or null if no guess has been made. A guess is only a marker: it has no size or position of its own. */
export function guessMarkerLane(guesses: Guesses, id: LightBandId): number | null {
  const guess = guesses[id]
  return guess === undefined ? null : verdictLane(guess)
}

// ---- Telescope bands ----

export const HC_KEV_NM = 1.239842 // h times c in keV times nanometre
export const SPEED_OF_LIGHT_M_S = 299_792_458

/** Wavelength in metres of a photon of the given energy in keV, lambda = hc / E. */
export function energyToWavelengthM(energyKeV: number): number {
  return (HC_KEV_NM * 1e-9) / energyKeV
}

/** Wavelength in metres of a wave of the given frequency in hertz, lambda = c / f. */
export function frequencyToWavelengthM(frequencyHz: number): number {
  return SPEED_OF_LIGHT_M_S / frequencyHz
}

export type TelescopeId = 'hubble' | 'chandra' | 'planck' | 'gaia' | 'tess' | 'webb' | 'euclid' | 'roman'

export interface TelescopeBand {
  id: TelescopeId
  name: string
  minM: number
  maxM: number
  /** Where the range comes from (read 2026-12-20; see the source check). */
  source: string
}

// The eight telescopes of this group in the order they were launched. Each range is the wavelengths the telescope looks at, from the mission's own pages (read 2026-12-20 and 2026-12-21; see the source check).
export const TELESCOPE_BANDS: readonly TelescopeBand[] = [
  { id: 'hubble', name: 'Hubble', minM: 115e-9, maxM: 2500e-9, source: 'NASA, Hubble overview: ultraviolet to near-infrared, 115 to 2,500 nm' },
  { id: 'chandra', name: 'Chandra', minM: energyToWavelengthM(10), maxM: energyToWavelengthM(0.2), source: 'Chandra specs page: ACIS 0.2 to 10 keV, converted here by lambda = hc/E' },
  { id: 'planck', name: 'Planck', minM: frequencyToWavelengthM(1e12), maxM: frequencyToWavelengthM(27e9), source: 'ESA Planck fact sheet: 27 GHz to 1 THz, converted here by lambda = c/f' },
  { id: 'gaia', name: 'Gaia', minM: 330e-9, maxM: 1050e-9, source: 'ESA Gaia pages: the G band and the photometers cover 330 to 1050 nm' },
  { id: 'tess', name: 'TESS', minM: 600e-9, maxM: 1000e-9, source: 'NASA HEASARC, TESS telescope information: the bandpass spans 600 to 1000 nm' },
  { id: 'webb', name: 'Webb', minM: 0.6e-6, maxM: 28e-6, source: 'NASA, Webb FAQ: 0.6 to 28 micrometres' },
  { id: 'euclid', name: 'Euclid', minM: 550e-9, maxM: 2000e-9, source: 'ESA, "Euclid\'s instruments" (2 February 2023): the visible camera covers 550 to 900 nm and the near-infrared instrument 900 to 2,000 nm, so 550 to 2,000 nm together' },
  { id: 'roman', name: 'Roman', minM: 0.48e-6, maxM: 2.3e-6, source: 'NASA, Roman WFI technical sheet: 0.48 to 2.3 micrometres' },
]

export function telescopeBands(): readonly TelescopeBand[] {
  return TELESCOPE_BANDS
}

/** The share (0 to 1) of a telescope's wavelength range that would get through to the ground. */
export function telescopeShareThroughOnGround(id: TelescopeId): number {
  const cached = telescopeShareCache.get(id)
  if (cached !== undefined) return cached
  const t = TELESCOPE_BANDS.find((b) => b.id === id)
  if (!t) throw new Error('Unknown telescope: ' + id)
  const share = rangeShareThrough(t.minM, t.maxM)
  telescopeShareCache.set(id, share)
  return share
}

/** The wavelength (metres) in the middle of a telescope's range, on the log scale: where the slider jumps to. */
export function telescopeMiddleWavelengthM(id: TelescopeId): number {
  const t = TELESCOPE_BANDS.find((b) => b.id === id)
  if (!t) throw new Error('Unknown telescope: ' + id)
  return Math.pow(10, (Math.log10(t.minM) + Math.log10(t.maxM)) / 2)
}

// ---- The results tables (Part 3) ----

export interface ResultRow {
  /** A band id, or 'farInfrared' for the stretch between infrared and microwave (shown, but not one of the seven guesses). */
  id: LightBandId | 'farInfrared'
  name: string
  minM: number | null
  maxM: number
  /** The share of the range that gets through (0 to 1); null for gamma rays, which are off the chart. */
  share: number | null
  verdict: Verdict
  /** True for the seven bands the learner guessed; false for the far-infrared stretch. */
  guessed: boolean
  /** True when the verdict comes from the source text, not from the curve (gamma rays). */
  fromSourceText: boolean
}

/** The rows of Table 1 in order along the axis: the seven bands with the far-infrared stretch between infrared and microwave. */
let resultRowsCache: ResultRow[] | null = null
export function resultRows(): ResultRow[] {
  if (resultRowsCache !== null) return resultRowsCache
  const rows: ResultRow[] = []
  for (const band of LIGHT_BANDS) {
    if (band.id === 'microwave') {
      const share = rangeShareThrough(FAR_INFRARED_STRETCH.minM, FAR_INFRARED_STRETCH.maxM)
      rows.push({ id: 'farInfrared', name: FAR_INFRARED_STRETCH.name, minM: FAR_INFRARED_STRETCH.minM, maxM: FAR_INFRARED_STRETCH.maxM, share, verdict: verdictFromShare(share), guessed: false, fromSourceText: false })
    }
    rows.push({
      id: band.id,
      name: band.name,
      minM: band.minM,
      maxM: band.maxM,
      share: band.verdictFrom === 'sourceText' ? null : bandShareThrough(band.id),
      verdict: bandVerdict(band.id),
      guessed: true,
      fromSourceText: band.verdictFrom === 'sourceText',
    })
  }
  resultRowsCache = rows
  return rows
}

/** How many steps of ten in wavelength a range spans (log10 of the longest over the shortest). Null for gamma rays, which have no shortest wavelength. */
export function bandSpanDecades(id: LightBandId): number | null {
  const band = bandById(id)
  return band.minM === null ? null : Math.log10(band.maxM / band.minM)
}

/** How far a curve-based band's share is from the nearest verdict line (0.2 or 0.8), in percentage points. Null for gamma rays. */
export function verdictMarginPoints(id: LightBandId): number | null {
  const band = bandById(id)
  if (band.verdictFrom === 'sourceText') return null
  const share = bandShareThrough(id)
  return Math.min(Math.abs(share - MOSTLY_BLOCKED_SHARE), Math.abs(share - MOSTLY_REACHES_SHARE)) * 100
}

export interface TelescopeRow {
  id: TelescopeId
  name: string
  minM: number
  maxM: number
  /** The share (0 to 1) of the telescope's range that would get through to the ground. */
  share: number
}

/** The rows of Table 2: each telescope's range and how much of it would get through at the ground. */
export function telescopeRows(): TelescopeRow[] {
  return TELESCOPE_BANDS.map((t) => ({ id: t.id, name: t.name, minM: t.minM, maxM: t.maxM, share: telescopeShareThroughOnGround(t.id) }))
}

export interface GuessLine {
  id: LightBandId
  name: string
  /** The learner's guess for this band, or null if none. Never compared with the real verdict here: the tutor does that. */
  guess: Verdict | null
}

/** The learner's guesses, one line per band in axis order, for showing beside the results. It carries the guess only. */
export function guessLines(guesses: Guesses): GuessLine[] {
  return LIGHT_BANDS.map((b) => ({ id: b.id, name: b.name, guess: guesses[b.id] ?? null }))
}

export interface GuessResult {
  id: LightBandId
  name: string
  guess: Verdict | null
  /** The verdict the page's rule gives (gamma rays: NASA's statement). */
  real: Verdict
  /** True when the guess is the same as the real verdict. Used only by the tutor's explanation, never before it (CLAUDE.md §12). */
  matched: boolean
}

/** Each guess marked against the real verdict, band by band. For the tutor's explanation only: the pictures and tables show the guess alone. */
export function guessResults(guesses: Guesses): GuessResult[] {
  return LIGHT_BANDS.map((b) => {
    const guess = guesses[b.id] ?? null
    const real = bandVerdict(b.id)
    return { id: b.id, name: b.name, guess, real, matched: guess === real }
  })
}

/** How many of the seven guesses are the same as the real verdict. */
export function guessesMatchedCount(guesses: Guesses): number {
  return guessResults(guesses).filter((r) => r.matched).length
}

// ---- The eight telescopes at a glance (the field guide) ----

export interface TelescopeFacts {
  id: TelescopeId
  launched: string
  where: string
  mirror: string
  status: string
  source: string
}

/** Facts about each telescope, as of 21 December 2026, each from the mission's own pages (read through a summarising tool: re-check exact wording before relying on it). Where a fact was not found it says so. */
export const TELESCOPE_FACTS: readonly TelescopeFacts[] = [
  {
    id: 'hubble',
    launched: '24 April 1990',
    where: 'low Earth orbit, about 480 km up',
    mirror: '2.4 m across',
    status: 'Active. On 29 October 2026 NASA asked industry about a commercial mission to boost it, service it or bring it down; NASA’s analysis puts its re-entry around 2033 to 2034.',
    source: 'NASA Hubble pages and the STScI Hubble handbook',
  },
  {
    id: 'chandra',
    launched: '23 July 1999',
    where: 'a long oval orbit, from about 10,000 km to about 140,000 km from Earth',
    mirror: 'four nested pairs of mirrors, 1.2 m across at the widest',
    status: 'Active (NASA, April 2026). Its funding is being debated in Congress.',
    source: 'Chandra X-ray Center pages and NASA’s Chandra page',
  },
  {
    id: 'planck',
    launched: '14 May 2009',
    where: 'around the point L2, about 1.5 million km from Earth',
    mirror: '1.9 m by 1.5 m',
    status: 'Finished: its observations ended in 2013.',
    source: 'ESA Planck fact sheet',
  },
  {
    id: 'gaia',
    launched: '19 December 2013',
    where: 'around the point L2, then moved to a retirement orbit around the Sun',
    mirror: 'two mirrors, each 1.45 m by 0.5 m',
    status: 'Finished: it stopped observing in January 2025 and was retired on 27 March 2025. Its fourth data release came out on 2 December 2026.',
    source: 'ESA Gaia pages',
  },
  {
    id: 'tess',
    launched: '18 April 2018',
    where: 'a high Earth orbit that goes round twice for each orbit of the Moon',
    mirror: 'four cameras, each with an opening 10.5 cm across',
    status: 'Active, in an extended mission (NASA, December 2026). NASA counted 679 confirmed planets and 5,165 candidates as of 9 September 2025.',
    source: 'NASA TESS pages, NASA HEASARC and MIT',
  },
  {
    id: 'webb',
    launched: '25 December 2021',
    where: 'around the point L2, about 1.5 million km from Earth',
    mirror: '6.5 m across, in 18 segments',
    status: 'Active. As of 28 January 2026 the most distant galaxy confirmed is MoM-z14, at redshift 14.44.',
    source: 'NASA and ESA Webb pages',
  },
  {
    id: 'euclid',
    launched: '1 July 2023',
    where: 'around the point L2, about 1.5 million km from Earth',
    mirror: '1.2 m across',
    status: 'Observing. Its first big data release, on 12 November 2026, covered about 14 percent of the planned survey; the full first release is planned for mid-2027.',
    source: 'ESA Euclid pages',
  },
  {
    id: 'roman',
    launched: '30 August 2026',
    where: 'reached the point L2 on 8 December 2026',
    mirror: '2.4 m across, the same as Hubble’s',
    status: 'Being commissioned. NASA says full science operations begin on 1 January 2027.',
    source: 'NASA Roman pages',
  },
]

/**
 * The introduction's "Meet the eight space telescopes" table (owner approved 2026-12-21): each telescope's kind of light in plain words (no numbers, so no hint about the air) and a short place.
 * Launch order, the same as TELESCOPE_FACTS. The exact ranges stay in TELESCOPE_BANDS and the field guide.
 */
export interface TelescopeIntroRow {
  id: TelescopeId
  looksAt: string
  where: string
  atL2: boolean
}

export const TELESCOPE_INTRO_ROWS: readonly TelescopeIntroRow[] = [
  { id: 'hubble', looksAt: 'ultraviolet, visible light and near-infrared', where: 'low Earth orbit, about 480 km up', atL2: false },
  { id: 'chandra', looksAt: 'X-rays', where: 'a long oval orbit, from about 10,000 km to about 140,000 km from Earth', atL2: false },
  { id: 'planck', looksAt: 'microwaves', where: 'around L2 (finished in 2013)', atL2: true },
  { id: 'gaia', looksAt: 'visible light', where: 'around L2, then a retirement orbit around the Sun (finished in 2025)', atL2: true },
  { id: 'tess', looksAt: 'red light and near-infrared', where: 'a high Earth orbit that goes round twice for each orbit of the Moon', atL2: false },
  { id: 'webb', looksAt: 'infrared', where: 'around L2', atL2: true },
  { id: 'euclid', looksAt: 'visible light and near-infrared', where: 'around L2', atL2: true },
  { id: 'roman', looksAt: 'visible light and near-infrared', where: 'reached L2 on 8 December 2026', atL2: true },
]

/**
 * The five Lagrange points, for the introduction's small table. `source` says what is sourced: only where a page read on 2026-12-21 says it (NASA, "Webb's Orbit": L1 lies towards the Sun, 1.5 million km from Earth;
 * ESA, "L2, the second Lagrangian Point": L2 is directly behind Earth as seen from the Sun). The other rows are this page's own standard-physics explanation and are marked so.
 */
export interface LagrangePointRow {
  id: 'L1' | 'L2' | 'L3' | 'L4' | 'L5'
  where: string
  usedFor: string
  source: string
}

export const LAGRANGE_POINTS: readonly LagrangePointRow[] = [
  { id: 'L1', where: 'between Earth and the Sun, also about 1.5 million km from Earth', usedFor: 'watching the Sun (SOHO sits there, for example)', source: 'Place: NASA, “Webb’s Orbit”. Use: this page’s own explanation.' },
  { id: 'L2', where: 'directly behind Earth as seen from the Sun, about 1.5 million km away', usedFor: 'telescopes: the Sun, Earth and Moon all lie in one direction, so one shield can block them', source: 'ESA, “L2, the second Lagrangian Point”; NASA, “Webb’s Orbit”.' },
  { id: 'L3', where: 'on the far side of the Sun, opposite Earth', usedFor: 'nothing in practice: the Sun would block the signal to Earth', source: 'This page’s own explanation, not from a source.' },
  { id: 'L4', where: 'on Earth’s orbit, 60 degrees ahead of Earth', usedFor: 'no telescope is planned there', source: 'This page’s own explanation, not from a source.' },
  { id: 'L5', where: 'on Earth’s orbit, 60 degrees behind Earth', usedFor: 'no telescope is planned there', source: 'This page’s own explanation, not from a source.' },
]

/** Frequency in hertz of light of the given wavelength in metres, f = c / lambda. */
export function wavelengthToFrequencyHz(wavelengthM: number): number {
  return SPEED_OF_LIGHT_M_S / wavelengthM
}

/** Energy in electron-volts of a photon of the given wavelength in metres, E = hc / lambda (hc is 1239.842 eV times nanometre). */
export function wavelengthToEnergyEV(wavelengthM: number): number {
  return (HC_KEV_NM * 1000) / (wavelengthM * 1e9)
}
