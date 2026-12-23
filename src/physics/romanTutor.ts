import { HUBBLE_IR, MIRROR, WFI, hubbleOverRomanPixelArea, nircamFieldDeg2, romanOverHubbleField } from './romanChapter'

// Our Eyes in Space, Chapter 8 (Roman): numbers that only the tutor's explanation uses (CLAUDE.md §9). No React. All sums are this page's own.

const RAD_TO_ARCSEC = (180 / Math.PI) * 3600

/** The smallest detail that a mirror of the given diameter can show at a wavelength, as an angle in arcseconds: 1.22 x wavelength / diameter (the diffraction limit, as in Chapter 1). */
export function diffractionLimitArcsec(wavelengthMicrometres: number, mirrorMetres: number): number {
  return ((1.22 * wavelengthMicrometres * 1e-6) / mirrorMetres) * RAD_TO_ARCSEC
}

/** The limit at the two ends of the Wide Field Instrument's light, for Roman's 2.4 m mirror. */
export function romanDiffractionRange(): { blue: number; red: number } {
  return { blue: diffractionLimitArcsec(WFI.band.fromUm, MIRROR.romanM), red: diffractionLimitArcsec(WFI.band.toUm, MIRROR.romanM) }
}

/** Roman's field as a multiple of two NIRCam modules' (NASA's STScI sheet says "roughly 100 times the area covered by ... JWST/NIRCam"): about 104.5. */
export function romanOverNircam(): number {
  return WFI.activeFieldDeg2 / nircamFieldDeg2()
}

/** One Hubble pixel's area over one Roman pixel's area: the page's own 1.40 (rounded sizes). */
export function pixelAreaRatio(): number {
  return hubbleOverRomanPixelArea()
}

/** The tutor's summary numbers in one place. */
export function tutorNumbers() {
  const range = romanDiffractionRange()
  return {
    fieldRatio: romanOverHubbleField(),
    pixelAreaRatio: pixelAreaRatio(),
    diffraction: range,
    pixelScaleArcsec: WFI.pixelScaleArcsec,
    hubblePixelScaleArcsec: HUBBLE_IR.pixelScaleArcsec,
    romanOverNircam: romanOverNircam(),
  }
}
