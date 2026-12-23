// Our Eyes in Space, Chapter 8 (Roman): the numbers behind the field guide's two "try it" tools (cover a patch of sky; pick two telescopes). No React (CLAUDE.md §9). Every number is built from the chapter's
// module and the Euclid module; the sums are this page's own and say so in the interface. Webb's pixel count was not found on a page read (the source check lists it as a gap), so it is null and the interface says so.
import { EUCLID_FIELD_DEG2, HUBBLE_IR, MIRROR, NASA_FIELD, WFI, WIDE_SURVEY_INFOGRAPHIC, cameraPixels, hubbleIrFieldDeg2, moonAreaDeg2, moonsIn, nircamFieldDeg2, SKY_AREA_DEG2 } from './romanChapter'
import { EUCLID_TECH, FIRST_RELEASE } from './euclidChapter'

export type TelescopeId = 'hubble' | 'webb' | 'euclid' | 'roman'

export interface TelescopeRow {
  id: TelescopeId
  name: string
  /** The camera that the row's field and pixels belong to. */
  camera: string
  mirrorM: number
  fieldDeg2: number
  /** Pixels, or null where no page read gives them. */
  pixels: number | null
  /** Where the pixels come from, in a few words. */
  pixelsNote: string
  fieldNote: string
}

export const TELESCOPES: readonly TelescopeRow[] = [
  { id: 'hubble', name: 'Hubble', camera: 'WFC3 infrared camera', mirrorM: MIRROR.hubbleM, fieldDeg2: hubbleIrFieldDeg2(), pixels: cameraPixels(HUBBLE_IR.detectors, HUBBLE_IR.pixelsPerSide), pixelsNote: '1,014 × 1,014 light-sensitive pixels (this page’s own sum)', fieldNote: '136″ × 123″ (STScI’s handbook)' },
  { id: 'webb', name: 'Webb', camera: 'NIRCam, both modules', mirrorM: MIRROR.webbM, fieldDeg2: nircamFieldDeg2(), pixels: null, pixelsNote: 'no page read gives the pixel count', fieldNote: 'two modules of 2.2′ × 2.2′ (NASA)' },
  { id: 'euclid', name: 'Euclid', camera: 'VIS camera', mirrorM: EUCLID_TECH.mirrorM, fieldDeg2: EUCLID_FIELD_DEG2, pixels: EUCLID_TECH.visMegapixels * 1e6, pixelsNote: 'about 600 million (ESA)', fieldNote: '0.5 square degrees (ESA)' },
  { id: 'roman', name: 'Roman', camera: 'Wide Field Instrument', mirrorM: MIRROR.romanM, fieldDeg2: WFI.activeFieldDeg2, pixels: cameraPixels(WFI.detectors, WFI.pixelsPerSide), pixelsNote: '18 × 4,096² (this page’s own sum; NASA says 300 megapixels)', fieldNote: '0.281 square degrees (NASA)' },
]

export function telescope(id: TelescopeId): TelescopeRow {
  return TELESCOPES.find((t) => t.id === id)!
}

/** a ÷ b for each quantity of two telescopes; a quantity that either lacks is null (never guessed). */
export interface TelescopeRatios {
  mirrorDiameter: number
  mirrorArea: number
  field: number
  pixels: number | null
}
export function compareTelescopes(a: TelescopeId, b: TelescopeId): TelescopeRatios {
  const x = telescope(a)
  const y = telescope(b)
  return {
    mirrorDiameter: x.mirrorM / y.mirrorM,
    mirrorArea: (x.mirrorM / y.mirrorM) ** 2,
    field: x.fieldDeg2 / y.fieldDeg2,
    pixels: x.pixels === null || y.pixels === null ? null : x.pixels / y.pixels,
  }
}

/** How many pictures of each of the four telescopes' cameras cover an area, with no overlap and no gaps, and how many full Moons. */
export interface PatchReadout {
  areaDeg2: number
  moons: number
  sharePercent: number
  pictures: Record<TelescopeId, number>
}
export function patchReadout(areaDeg2: number): PatchReadout {
  const pictures = {} as Record<TelescopeId, number>
  for (const t of TELESCOPES) pictures[t.id] = areaDeg2 / t.fieldDeg2
  return { areaDeg2, moons: moonsIn(areaDeg2), sharePercent: (areaDeg2 / SKY_AREA_DEG2) * 100, pictures }
}

/** The area slider, in square degrees (log scale): from a patch smaller than one Hubble picture to a little over the wide survey. */
export const PATCH_SLIDER = { min: 0.001, max: 10000 } as const

/** The jump buttons. NASA's Andromeda comparison is 432 Hubble pointings (NASA); the area is this page's sum, 432 × Hubble's infrared field. */
export const PATCH_JUMPS: readonly { id: string; label: string; areaDeg2: number }[] = [
  { id: 'moon', label: 'The full Moon', areaDeg2: moonAreaDeg2() },
  { id: 'andromeda', label: 'NASA’s Andromeda comparison (432 Hubble pictures)', areaDeg2: NASA_FIELD.andromeda.hubblePointings * hubbleIrFieldDeg2() },
  { id: 'release', label: 'Euclid’s first big release', areaDeg2: FIRST_RELEASE.areaDeg2 },
  { id: 'wide', label: 'Roman’s wide survey (NASA’s infographic)', areaDeg2: WIDE_SURVEY_INFOGRAPHIC.areaDeg2 },
]
