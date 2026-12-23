// Our Eyes in Space, Chapter 6 (Webb): the physics model (docs/experiments/our-eyes-in-space/chapter-06-webb.md). No React, no browser (CLAUDE.md §9).
// One idea: light that travels through expanding space is stretched, so a wave arrives (1 + z) times longer than it left, where the redshift z is the change in wavelength divided by the original wavelength.
// NASA and ESA say that the expansion stretches the light; NO official page read gives the formula observed = (1 + z) x emitted (chapter-06-source-check.md, point 1). It is shown as this page's own working from
// the definition z = (observed - emitted) / emitted, and a university page (David Jeffery, UNLV) is the only page read that writes it. Every landing wavelength below is CALCULATED HERE. Nothing here computes an age
// or a distance: NASA's and ESA's "280 million years after the Big Bang" is quoted by the page, not worked out.
// Sources, read 2026-12-23 (chapter-06-source-check.md): NASA's Webb pages (Fact Sheet 20 Nov 2026, Hubble vs. Webb 5 Aug 2026, the instrument pages), the NASA and ESA releases of 28 Jan 2026 and arXiv:2505.11263
// (MoM-z14), NASA and ESA's pages of 30 May 2024 and Carniani et al. (arXiv:2405.18485), and the two ALMA papers (arXiv:2409.20549 and arXiv:2409.20533).

import { compareValues, nearestChoiceId, type Comparison } from './hubbleChapter'
import { LIGHT_BANDS } from './whyGoToSpace'

export { compareValues, nearestChoiceId }
export type { Comparison }

// ---- Constants (each with its source) ----

/** MoM-z14, the most distant confirmed galaxy on the pages read (NASA and ESA, 28 January 2026; arXiv:2505.11263, "z_spec=14.44 (+/-0.02)"). */
export const MOM_Z14 = { name: 'MoM-z14', z: 14.44, zError: 0.02, announced: '28 January 2026', millionYearsAfterBigBang: 280 } as const
/** JADES-GS-z14-0, the earlier record: z = 14.32 (+0.08, -0.20) on NASA's and ESA's pages of 30 May 2024 and in Carniani et al. (Nature 633, 318); the later ALMA papers give 14.18 (14.1793 and 14.1796, each +/-0.0007). */
export const JADES_GS_Z14_0 = { name: 'JADES-GS-z14-0', zNasaEsa: 14.32, zUpper: 0.08, zLower: 0.2, zAlma: 14.18, zAlmaPrecise: [14.1793, 14.1796] as readonly number[] } as const

/** Hydrogen's Lyman-alpha line, 121.6 nm, the ultraviolet line whose break is used to confirm these galaxies. Sources, read 2026-12-23: NASA ("Lyman alpha emission, which has a wavelength of 121.6 nanometers", science.nasa.gov/svs/distant-galaxy-group-caught-driving-ancient-cosmic-makeover/, 5 Jan 2020); NIST's hydrogen table gives 1215.66824 angstroms in vacuum. ESA (26 Mar 2025) says it is produced when the electron drops from the second-lowest to the lowest orbit. */
export const LYMAN_ALPHA_NM = 121.6
/** A green wavelength in the middle of the visible band, 550 nm (the value Chapter 1 uses); this page's own choice of a typical green, not a value any page states for "green". */
export const GREEN_NM = 550
/** The visible band's ends as Chapter 0 gives them (380 to 700 nm). */
export const VISIBLE_NM = (() => {
  const v = LIGHT_BANDS.find((b) => b.id === 'visible')!
  return { from: (v.minM ?? 0) * 1e9, to: (v.maxM ?? 0) * 1e9 }
})()

export interface WavelengthRange {
  /** In micrometres (millionths of a metre). */
  fromUm: number
  toUm: number
}

/** Hubble: "0.1 microns to 2.5 microns" (NASA, Hubble vs. Webb, 5 August 2026). NASA's spectrum graphic gives 90 to 2,500 nm: kept in HUBBLE_GRAPHIC_RANGE. */
export const HUBBLE_RANGE: WavelengthRange = { fromUm: 0.1, toUm: 2.5 }
export const HUBBLE_GRAPHIC_RANGE: WavelengthRange = { fromUm: 0.09, toUm: 2.5 }
/** Webb: "0.6 microns to 28.5 microns" (NASA Fact Sheet 20 Nov 2026; Hubble vs. Webb 5 Aug 2026). NASA's Telescope Overview (14 Jan 2026) says 28.8; Chapter 0 uses 28. */
export const WEBB_RANGE: WavelengthRange = { fromUm: 0.6, toUm: 28.5 }
export const WEBB_RANGE_OVERVIEW: WavelengthRange = { fromUm: 0.6, toUm: 28.8 }

export type InstrumentId = 'nircam' | 'nirspec' | 'niriss' | 'miri'
export interface Instrument {
  id: InstrumentId
  name: string
  /** The range on the instrument's own NASA page (2 June 2025). */
  range: WavelengthRange
  /** Other ranges that NASA's pages give (the Scientific Instruments page of 10 Sep 2025, the MIRI page's second figure). */
  otherRanges: readonly WavelengthRange[]
}
export const WEBB_INSTRUMENTS: readonly Instrument[] = [
  { id: 'nircam', name: 'NIRCam', range: { fromUm: 0.6, toUm: 5 }, otherRanges: [] },
  { id: 'nirspec', name: 'NIRSpec', range: { fromUm: 0.6, toUm: 5 }, otherRanges: [{ fromUm: 0.6, toUm: 5.3 }] },
  { id: 'niriss', name: 'NIRISS', range: { fromUm: 0.6, toUm: 5 }, otherRanges: [] },
  { id: 'miri', name: 'MIRI', range: { fromUm: 5, toUm: 28 }, otherRanges: [{ fromUm: 4.9, toUm: 28.8 }, { fromUm: 4.9, toUm: 27.9 }] },
]

/** Webb's mirror: 6.5 m (NASA, Webb's Mirrors); NASA's Telescope Overview says 6.6 m. Hubble's: 2.4 m. Webb orbits L2, about 1.5 million km from Earth (NASA). */
export const WEBB_MIRROR_M = 6.5
export const WEBB_MIRROR_OVERVIEW_M = 6.6
export const HUBBLE_MIRROR_M = 2.4
export const WEBB_L2_KM = 1_500_000

// ---- The stretch ----

export function nmToUm(nm: number): number {
  return nm / 1000
}
export function umToNm(um: number): number {
  return um * 1000
}

/** How many times longer every wave arrives than it left: 1 + z. */
export function stretchFactor(z: number): number {
  return 1 + z
}

/** The wavelength at which light of the given emitted wavelength arrives, from a galaxy of redshift z: emitted x (1 + z). Any unit. */
export function observedWavelength(emitted: number, z: number): number {
  return emitted * stretchFactor(z)
}

/** The wavelength that left the galaxy, from the one received: observed / (1 + z). */
export function emittedWavelength(observed: number, z: number): number {
  return observed / stretchFactor(z)
}

/** The redshift from the two wavelengths, by its definition: the change in wavelength divided by the original wavelength. */
export function redshiftFromWavelengths(emitted: number, observed: number): number {
  return (observed - emitted) / emitted
}

// ---- Where light lands ----

export function insideRange(wavelengthUm: number, range: WavelengthRange): boolean {
  return wavelengthUm >= range.fromUm && wavelengthUm <= range.toUm
}

/** The Webb instruments whose own NASA page's range includes the wavelength (in micrometres). At 5 micrometres two pages' ranges meet, and both instruments are named. */
export function instrumentsCovering(wavelengthUm: number): Instrument[] {
  return WEBB_INSTRUMENTS.filter((i) => insideRange(wavelengthUm, i.range))
}

export interface Landing {
  emittedNm: number
  z: number
  stretch: number
  observedNm: number
  observedUm: number
  /** Inside the range a page states for each telescope (no claim that the telescope could or could not find a galaxy). */
  insideHubble: boolean
  insideWebb: boolean
  instruments: Instrument[]
  /** The landing wavelength over Hubble's upper end (greater than 1 means beyond it). */
  overHubbleUpperEnd: number
}

/** Where light of the given emitted wavelength (nm) lands for a galaxy of redshift z, against the ranges the pages state. */
export function landing(emittedNm: number, z: number): Landing {
  const observedNm = observedWavelength(emittedNm, z)
  const observedUm = nmToUm(observedNm)
  return {
    emittedNm,
    z,
    stretch: stretchFactor(z),
    observedNm,
    observedUm,
    insideHubble: insideRange(observedUm, HUBBLE_RANGE),
    insideWebb: insideRange(observedUm, WEBB_RANGE),
    instruments: instrumentsCovering(observedUm),
    overHubbleUpperEnd: observedUm / HUBBLE_RANGE.toUm,
  }
}

/** The colour (emitted wavelength, nm) that lands at a chosen wavelength (micrometres) for a galaxy of redshift z. */
export function colourLandingAt(observedUm: number, z: number): number {
  return emittedWavelength(umToNm(observedUm), z)
}

// ---- The two guesses ----

export type WavelengthChoiceId = 'w0_55' | 'w1' | 'w2' | 'w5' | 'w10' | 'w25'

/** Both predictions use the same six choices: the arrival wavelength in micrometres. `factor` is the value itself; the shared nearest-choice rule works on it (on the log). */
export const WAVELENGTH_CHOICES: readonly { id: WavelengthChoiceId; factor: number; label: string }[] = [
  { id: 'w0_55', factor: 0.55, label: 'About 0.55 micrometres' },
  { id: 'w1', factor: 1, label: 'About 1 micrometre' },
  { id: 'w2', factor: 2, label: 'About 2 micrometres' },
  { id: 'w5', factor: 5, label: 'About 5 micrometres' },
  { id: 'w10', factor: 10, label: 'About 10 micrometres' },
  { id: 'w25', factor: 25, label: 'About 25 micrometres' },
]

/** Where a guess is drawn on a picture's wavelength axis: the value itself, in micrometres. A guess has no size of its own, so this is only a marker. */
export function wavelengthGuessUm(id: WavelengthChoiceId): number {
  return WAVELENGTH_CHOICES.find((c) => c.id === id)!.factor
}

// ---- The real numbers, for Picture 1, Picture 2 and (later) the check-up ----

export interface WebbNumbers {
  z: number
  stretch: number
  green: Landing
  ultraviolet: Landing
  greenChoice: WavelengthChoiceId
  ultravioletChoice: WavelengthChoiceId
}

export function webbNumbers(): WebbNumbers {
  const green = landing(GREEN_NM, MOM_Z14.z)
  const ultraviolet = landing(LYMAN_ALPHA_NM, MOM_Z14.z)
  return {
    z: MOM_Z14.z,
    stretch: stretchFactor(MOM_Z14.z),
    green,
    ultraviolet,
    greenChoice: nearestChoiceId(WAVELENGTH_CHOICES, green.observedUm),
    ultravioletChoice: nearestChoiceId(WAVELENGTH_CHOICES, ultraviolet.observedUm),
  }
}

export interface GuessMark<T extends string> {
  guess: T | null
  answer: T
  /** True when the guess is the choice nearest the real value. Used only by the tutor's explanation, never before it (CLAUDE.md §12). */
  matched: boolean
}

/** Each guess marked against the choice nearest to the real numbers. */
export function markGuesses(
  greenGuess: WavelengthChoiceId | null,
  ultravioletGuess: WavelengthChoiceId | null,
): { green: GuessMark<WavelengthChoiceId>; ultraviolet: GuessMark<WavelengthChoiceId> } {
  const n = webbNumbers()
  return {
    green: { guess: greenGuess, answer: n.greenChoice, matched: greenGuess === n.greenChoice },
    ultraviolet: { guess: ultravioletGuess, answer: n.ultravioletChoice, matched: ultravioletGuess === n.ultravioletChoice },
  }
}

// ---- Webb's technical facts, for the introduction's "Webb at a glance" table and "How Webb works" (build step 2) ----
// From NASA's Webb Fact Sheet (20 Nov 2026), Launch page (21 Dec 2026), FAQs (8 Dec 2026), Webb's Mirrors and Webb's Sunshield (17 Mar 2026), "How does Webb stay cold" (14 Jan 2026), Webb's orbit (30 Apr 2025),
// the spacecraft diagram's page (updated 28 Aug 2025), ESA's "Webb has arrived at L2" and "Webb's first images", the CSA page (14 Dec 2023), STScI's pages (18 Dec 2026; the newsletter of 28 Jul 2026), read on
// 2026-12-23 through tools that summarise pages (chapter-06-source-check.md). The pages differ in places; the page says so.
export const WEBB_TECH = {
  launchDate: '25 December 2021',
  rocket: 'Ariane 5',
  launchSite: "Europe's Spaceport near Kourou, French Guiana",
  journeyDays: 29,
  arrivalAtL2: '24 January 2022',
  firstImages: '12 July 2022',
  partners: 'NASA, ESA (the European Space Agency) and the CSA (the Canadian Space Agency)',
  operator: "the Space Telescope Science Institute (STScI), run by AURA",
  segments: 18,
  segmentFlatToFlatM: 1.32,
  clearApertureM2: 25,
  clearApertureOverviewM2: 25.37,
  sunshieldLayers: 5,
  sunshieldSizeM: { long: 21.197, short: 14.162 },
  sunshieldDropC: 299,
  coldSideK: 40,
  coldLimitK: 50,
  miriK: 7,
  hotSideK: 358,
  loopMonths: 6,
  cycle5: { selected: '13 March 2026', programs: 254, hours: 8009, proposals: 2855 },
  cycle6: { deadline: '30 September 2026', selections: 'March 2027', start: '1 July 2027' },
  extendedMissionFrom: 'July 2027',
  lifetimeFaq: 'more than a 20-year science lifetime',
  lifetimeStscI: 'expected to extend into the 2040s',
} as const

// ---- The two-wave picture (Picture 2, panel B): waves of different length drawn to one scale ----

/** The stretch of wave that Picture 2's panel B draws, 2,400 nm long: about 20 waves of the ultraviolet line fit in it and a little over one of the arriving wave. A drawing choice. */
export const WAVE_WINDOW_NM = 2400

/** How many waves of the given wavelength (nm) fit in the window: 2,400 ÷ 121.6 is 19.7 for the ultraviolet line as it left. */
export function wavesInWindow(wavelengthNm: number, windowNm: number = WAVE_WINDOW_NM): number {
  return windowNm / wavelengthNm
}

/** True when one wave of the given wavelength is longer than the window (a guess of 2.5 micrometres or more). */
export function waveExceedsWindow(wavelengthNm: number, windowNm: number = WAVE_WINDOW_NM): boolean {
  return wavelengthNm > windowNm
}

/** The wavelength in nanometres that a guess stands for. */
export function guessWavelengthNm(id: WavelengthChoiceId): number {
  return umToNm(wavelengthGuessUm(id))
}

// ---- Part 2: the learner's own trial redshift and colour (build step 4) ----

/** The redshift slider's range, a straight scale: 0 (no stretch) to 15 (a little beyond the record on the pages read). Every value is the learner's own trial value, imagined for the question. */
export const REDSHIFT_SLIDER = { min: 0, max: 15 } as const
/** The colour slider's range in nanometres, on a log scale: 100 nm (far ultraviolet) to 800 nm (a little beyond the red end of the visible band). */
export const COLOUR_SLIDER_NM = { min: 100, max: 800 } as const
/** The starting values of Part 2: green light from MoM-z14, the same as Picture 1, so that every comparison reads "the same" until a setting is changed. */
export const WEBB_PART_TWO_DEFAULTS = { z: MOM_Z14.z, emittedNm: GREEN_NM } as const

/** The jump buttons for the redshift: the three values the pages give for the two record galaxies, and no stretch at all. */
export const REDSHIFT_JUMPS: readonly { id: string; label: string; z: number }[] = [
  { id: 'none', label: 'No stretch', z: 0 },
  { id: 'jadesAlma', label: `${JADES_GS_Z14_0.name}, later value`, z: JADES_GS_Z14_0.zAlma },
  { id: 'jades', label: `${JADES_GS_Z14_0.name}, NASA and ESA`, z: JADES_GS_Z14_0.zNasaEsa },
  { id: 'momz14', label: MOM_Z14.name, z: MOM_Z14.z },
]

/** The jump buttons for the colour: the ultraviolet line, the two ends of the visible band as Chapter 0 gives them, and this page's own green. */
export const COLOUR_JUMPS: readonly { id: string; label: string; nm: number }[] = [
  { id: 'lyman', label: 'The ultraviolet line', nm: LYMAN_ALPHA_NM },
  { id: 'violetEnd', label: 'Violet end of visible light', nm: VISIBLE_NM.from },
  { id: 'green', label: 'Green', nm: GREEN_NM },
  { id: 'redEnd', label: 'Red end of visible light', nm: VISIBLE_NM.to },
]

/** The stretch of wave that Drawing B draws for a trial landing: 1.25 waves of the arriving wave, so that the arriving wave is always a little more than one wave long and the starting waves are 1.25 x (1 + z) in number. A drawing choice. */
export function trialWaveWindowNm(observedNm: number): number {
  return 1.25 * observedNm
}

// ---- The results (build step 5): the check-up, the landing table and the trial comparison ----

/** NASA's spectrum graphic for JADES-GS-z14-0 marks the Lyman-alpha break "approximately 1.9 microns" for z = 14.32 (NASA, 30 May 2024). */
export const JADES_GRAPHIC_BREAK_UM = 1.9
/** The MoM-z14 paper's two redshifts: from the five ultraviolet emission lines 14.44 (+/-0.02) and from the Lyman-alpha break alone 14.42 (-0.09, +0.10) (Naidu and others, arXiv:2505.11263, Table 1). */
export const MOM_Z14_PAPER = { fromLines: 14.44, fromBreak: 14.42 } as const
/** Hubble's primary mirror: 2.4 m, and NASA's Hubble-Webb mirror comparison gives its area as about 4.5 square metres. */
export const HUBBLE_AREA_M2 = 4.5

/** The area of a full circle as wide as Webb's mirror: pi times the radius squared, 33.2 square metres for 6.5 m (calculated here). */
export function circleAreaM2(diameterM: number): number {
  return Math.PI * (diameterM / 2) * (diameterM / 2)
}

export interface CheckUpRow {
  id: 'zFromWavelengths' | 'wavesRatio' | 'jadesGraphic' | 'jadesTwoMethods' | 'momBreakVsLines' | 'greenVsHubble' | 'apertureCircle'
  /** The number worked out here. */
  value: number
  /** The number it is set beside. */
  reference: number
  /** The first against the second, in words: "the same", "more" or "less" (no cut-off). */
  comparison: Comparison
  /** value over reference. */
  ratio: number
}

const checkRow = (id: CheckUpRow['id'], value: number, reference: number): CheckUpRow => ({ id, value, reference, comparison: compareValues(value, reference), ratio: value / reference })

/** The check-up (Part 3, Table 1): numbers worked out here beside a number a page states, or beside the same number worked a second way. Only rows with a real reference. */
export function checkUp(): CheckUpRow[] {
  const green = landing(GREEN_NM, MOM_Z14.z)
  const uv = landing(LYMAN_ALPHA_NM, MOM_Z14.z)
  const jades = landing(LYMAN_ALPHA_NM, JADES_GS_Z14_0.zNasaEsa)
  return [
    // the definition, applied to the two wavelengths this page worked out, gives back the redshift the pages state
    checkRow('zFromWavelengths', redshiftFromWavelengths(GREEN_NM, green.observedNm), MOM_Z14.z),
    // counting waves gives the same factor as the stretch
    checkRow('wavesRatio', wavesInWindow(uv.emittedNm) / wavesInWindow(uv.observedNm), stretchFactor(MOM_Z14.z)),
    // the page's sum for the earlier galaxy against NASA's graphic
    checkRow('jadesGraphic', jades.observedUm, JADES_GRAPHIC_BREAK_UM),
    // two methods, one galaxy
    checkRow('jadesTwoMethods', JADES_GS_Z14_0.zNasaEsa, JADES_GS_Z14_0.zAlma),
    // the paper's two redshifts for MoM-z14
    checkRow('momBreakVsLines', MOM_Z14_PAPER.fromBreak, MOM_Z14_PAPER.fromLines),
    // green's landing against the top of Hubble's stated range
    checkRow('greenVsHubble', green.observedUm, HUBBLE_RANGE.toUm),
    // a circle as wide as Webb's mirror against NASA's stated area
    checkRow('apertureCircle', circleAreaM2(WEBB_MIRROR_M), WEBB_TECH.clearApertureM2),
  ]
}

export interface LandingTableRow {
  id: 'ultraviolet' | 'violetEnd' | 'green' | 'redEnd'
  label: string
  emittedNm: number
  /** One landing for each galaxy value, in the order of LANDING_GALAXIES. */
  landings: Landing[]
}

/** The three redshift values of the landing table: MoM-z14, and the earlier galaxy by the two methods. */
export const LANDING_GALAXIES: readonly { id: string; label: string; z: number }[] = [
  { id: 'momz14', label: 'MoM-z14', z: MOM_Z14.z },
  { id: 'jades', label: 'JADES-GS-z14-0 (NASA and ESA)', z: JADES_GS_Z14_0.zNasaEsa },
  { id: 'jadesAlma', label: 'JADES-GS-z14-0 (later value)', z: JADES_GS_Z14_0.zAlma },
]

/** Table 2: where each of four colours lands for the three galaxy values. */
export function landingTable(): LandingTableRow[] {
  const colours: { id: LandingTableRow['id']; label: string; nm: number }[] = [
    { id: 'ultraviolet', label: 'The ultraviolet line (Lyman alpha)', nm: LYMAN_ALPHA_NM },
    { id: 'violetEnd', label: 'The violet end of visible light', nm: VISIBLE_NM.from },
    { id: 'green', label: 'Green', nm: GREEN_NM },
    { id: 'redEnd', label: 'The red end of visible light', nm: VISIBLE_NM.to },
  ]
  return colours.map((c) => ({ id: c.id, label: c.label, emittedNm: c.nm, landings: LANDING_GALAXIES.map((g) => landing(c.nm, g.z)) }))
}

export interface TrialValue {
  value: number
  start: number
  comparison: Comparison
  ratio: number
}

export interface TrialComparison {
  z: TrialValue
  emittedNm: TrialValue
  stretch: TrialValue
  observedUm: TrialValue
  landing: Landing
  startLanding: Landing
  /** True when both settings are on their starting values, so that every row reads "the same". */
  allStart: boolean
}

/** Table 3: the learner's trial redshift and colour beside the starting values (green light from MoM-z14, the same as Picture 1). */
export function trialComparison(z: number, emittedNm: number): TrialComparison {
  const l = landing(emittedNm, z)
  const l0 = landing(WEBB_PART_TWO_DEFAULTS.emittedNm, WEBB_PART_TWO_DEFAULTS.z)
  const v = (value: number, start: number): TrialValue => ({ value, start, comparison: compareValues(value, start), ratio: value / start })
  const zv = v(z, WEBB_PART_TWO_DEFAULTS.z)
  const cv = v(emittedNm, WEBB_PART_TWO_DEFAULTS.emittedNm)
  return { z: zv, emittedNm: cv, stretch: v(l.stretch, l0.stretch), observedUm: v(l.observedUm, l0.observedUm), landing: l, startLanding: l0, allStart: zv.comparison === 'the same' && cv.comparison === 'the same' }
}

// ---- The field guide's facts (build step 7), shown after the tutor's explanation ----
// From NASA's and ESA's releases of 28 Jan 2026 and 30 May 2024, the MoM-z14 paper, NASA's Early Universe page (16 Nov 2026), the Webb pages named in the introduction, and STScI's pages, read on 2026-12-23.
export const WEBB_RESULTS = {
  momZ14: { lightTravelBillionYears: 13.5, universeAgeBillionYears: 13.8, timesTheoryPredicted: 100, fiveLines: 5 },
  jades: { millionYearsAfterNasa: 'less than 300', millionYearsEsa: 290, nirspecHours: 'almost ten', nirspecWhen: 'January 2024' },
  cosmicDawn: { fromMillionYears: 50, toMillionYears: 1000 },
  nasaGraphicBreakUm: JADES_GRAPHIC_BREAK_UM,
} as const
