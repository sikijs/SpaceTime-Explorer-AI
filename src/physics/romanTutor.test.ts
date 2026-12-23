import { describe, expect, it } from 'vitest'
import { diffractionLimitArcsec, pixelAreaRatio, romanDiffractionRange, romanOverNircam, tutorNumbers } from './romanTutor'

describe('Roman tutor numbers', () => {
  it('works out the diffraction limit 1.22 x wavelength / diameter for a 2.4 m mirror', () => {
    expect(diffractionLimitArcsec(0.5, 2.4)).toBeCloseTo(0.0524, 4)
    const r = romanDiffractionRange()
    expect(r.blue).toBeCloseTo(0.0503, 4)
    expect(r.red).toBeCloseTo(0.24116, 4)
  })
  it('puts a Roman pixel of 0.11 arcsecond between the limit at the blue and red ends', () => {
    const r = romanDiffractionRange()
    expect(0.11).toBeGreaterThan(r.blue)
    expect(0.11).toBeLessThan(r.red)
  })
  it('gives the pixel area ratio, the field over two NIRCam modules and the field ratio', () => {
    expect(pixelAreaRatio()).toBeCloseTo(1.397, 3)
    expect(romanOverNircam()).toBeCloseTo(104.5, 1)
    expect(tutorNumbers().fieldRatio).toBeCloseTo(217.7, 1)
  })
})
