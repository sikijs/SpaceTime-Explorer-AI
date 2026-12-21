import { describe, it, expect } from 'vitest'
import {
  fastestTurnDegreesPerMinute,
  hubbleYearsSinceLaunch,
  infraredPixelGrowth,
  shadowShare,
  HUBBLE_TECH,
  orbitsPerDay,
  ARCSEC_PER_RADIAN,
  checkUp,
  blobProfile,
  compareValues,
  diameterImpliedByRatio,
  diffractionLimitArcsec,
  dipFraction,
  effectiveResolutionArcsec,
  GROUND_SEEING_ARCSEC,
  HUBBLE_MIRROR_M,
  HUBBLE_STORY,
  hubbleNumbers,
  isResolved,
  lightGatheredRatio,
  lightGuessFactor,
  markGuesses,
  LIGHT_CHOICES,
  MIRRORS,
  mirrorTable,
  nearestChoiceId,
  NASA_ACS_THEORETICAL_ARCSEC,
  NASA_HUBBLE_RESOLUTION_ARCSEC,
  NASA_LIGHT_TIMES_EYE,
  PUPIL_DARK_ADAPTED_M,
  sharpnessGuessArcsec,
  sharpnessRatio,
  SHARPNESS_CHOICES,
  TABLE_WAVELENGTH_M,
  TRIAL_PUPIL_CHOICES_M,
  TRIAL_SEEING_CHOICES_ARCSEC,
  TRIAL_WAVELENGTH_CHOICES_M,
  twoStars,
  VISIBLE_WAVELENGTH_M,
  MIRROR_SLIDER_M,
  PART_TWO_DEFAULTS,
  SEPARATION_SLIDER_ARCSEC,
  widerMirror,
  windowHalfWidthArcsec,
  widthAtDistanceMm,
} from './hubbleChapter'

describe('Hubble chapter: the sourced constants', () => {
  it('holds the values the sources give', () => {
    expect(HUBBLE_MIRROR_M).toBe(2.4)
    expect(PUPIL_DARK_ADAPTED_M).toBe(0.007)
    expect(VISIBLE_WAVELENGTH_M).toBeCloseTo(550e-9, 20)
    expect(GROUND_SEEING_ARCSEC).toBe(0.8)
    expect(NASA_LIGHT_TIMES_EYE).toBe(40_000)
    expect(NASA_HUBBLE_RESOLUTION_ARCSEC).toBe(0.05)
    expect(NASA_ACS_THEORETICAL_ARCSEC).toBe(0.08)
  })

  it('converts radians to arcseconds correctly: one degree is 3,600 arcseconds', () => {
    expect(ARCSEC_PER_RADIAN).toBeCloseTo((180 / Math.PI) * 3600, 4)
    expect((Math.PI / 180) * ARCSEC_PER_RADIAN).toBeCloseTo(3600, 4)
  })
})

describe('Hubble chapter: light gathered', () => {
  it('is the square of the ratio of the diameters: Hubble against a 7 mm pupil is about 117,551', () => {
    expect(lightGatheredRatio(2.4, 0.007)).toBeCloseTo(117_551.02, 1)
    expect(lightGatheredRatio(HUBBLE_MIRROR_M, PUPIL_DARK_ADAPTED_M)).toBeCloseTo(117_551.02, 1)
  })

  it('quadruples when the width doubles, and a mirror the same size as the eye gathers the same light', () => {
    expect(lightGatheredRatio(0.2, 0.1)).toBeCloseTo(4, 12)
    expect(lightGatheredRatio(0.007, 0.007)).toBe(1)
  })

  it('is the reciprocal when the two are swapped', () => {
    expect(lightGatheredRatio(0.007, 2.4)).toBeCloseTo(1 / lightGatheredRatio(2.4, 0.007), 12)
  })

  it('gives the pupil that NASA’s 40,000 would need: 12 mm', () => {
    expect(diameterImpliedByRatio(2.4, 40_000)).toBeCloseTo(0.012, 12)
    expect(diameterImpliedByRatio(2.4, lightGatheredRatio(2.4, 0.007))).toBeCloseTo(0.007, 12)
  })

  it('agrees with a 6 mm pupil giving 160,000 and an 8 mm pupil giving 90,000', () => {
    expect(lightGatheredRatio(2.4, 0.006)).toBeCloseTo(160_000, 6)
    expect(lightGatheredRatio(2.4, 0.008)).toBeCloseTo(90_000, 6)
  })

  it('answers the tutor’s question: a mirror four times wider gathers 16 times more light and is 4 times finer', () => {
    expect(widerMirror(4)).toEqual({ lightFactor: 16, finerFactor: 4 })
    expect(widerMirror(2)).toEqual({ lightFactor: 4, finerFactor: 2 })
  })
})

describe('Hubble chapter: sharpness', () => {
  it('gives Hubble’s diffraction limit at 550 nm as about 0.0577 arcseconds', () => {
    expect(diffractionLimitArcsec(2.4, 550e-9)).toBeCloseTo(0.0577, 4)
    expect(diffractionLimitArcsec(HUBBLE_MIRROR_M)).toBeCloseTo(0.0577, 4)
  })

  it('matches the textbook’s worked example: 2.80 x 10^-7 radians', () => {
    expect((1.22 * 550e-9) / 2.4).toBeCloseTo(2.796e-7, 10)
    expect(diffractionLimitArcsec(2.4, 550e-9) / ARCSEC_PER_RADIAN).toBeCloseTo(2.796e-7, 10)
  })

  it('halves when the width doubles and is proportional to the wavelength', () => {
    expect(diffractionLimitArcsec(4.8, 550e-9)).toBeCloseTo(diffractionLimitArcsec(2.4, 550e-9) / 2, 12)
    expect(diffractionLimitArcsec(2.4, 1100e-9)).toBeCloseTo(2 * diffractionLimitArcsec(2.4, 550e-9), 12)
  })

  it('is within 16 percent of NASA’s 0.05 and between the 0.05 and the 0.08', () => {
    const n = hubbleNumbers()
    expect(n.calculatedOverNasaResolution).toBeCloseTo(1.153, 3)
    expect(n.calculatedOverNasaResolution).toBeLessThan(1.16)
    expect(n.diffractionArcsec).toBeGreaterThan(NASA_HUBBLE_RESOLUTION_ARCSEC)
    expect(n.diffractionArcsec).toBeLessThan(NASA_ACS_THEORETICAL_ARCSEC)
  })

  it('gives Webb at 2 micrometres about 0.077 arcseconds, blurrier than Hubble at 550 nm', () => {
    expect(diffractionLimitArcsec(6.5, 2e-6)).toBeCloseTo(0.0774, 4)
    expect(diffractionLimitArcsec(6.5, 2e-6)).toBeGreaterThan(diffractionLimitArcsec(2.4, 550e-9))
  })

  it('takes the effective resolution as the larger of the diffraction limit and the seeing, and the diffraction limit in space', () => {
    expect(effectiveResolutionArcsec(0.0577, 0.8)).toBe(0.8)
    expect(effectiveResolutionArcsec(1.5, 0.8)).toBe(1.5)
    expect(effectiveResolutionArcsec(0.0577, 0)).toBe(0.0577)
  })

  it('finds how much finer Hubble is than the ground: 13.9 times (calculated), 16 (NASA’s 0.05) and 10 (the ACS’s 0.08)', () => {
    const n = hubbleNumbers()
    expect(n.sharpnessCalculated).toBeCloseTo(13.87, 2)
    expect(n.sharpnessNasa).toBeCloseTo(16, 12)
    expect(n.sharpnessAcs).toBeCloseTo(10, 12)
    expect(sharpnessRatio(0.8, 0.4)).toBe(2)
  })

  it('tells two points apart at and above the resolution, and not below', () => {
    expect(isResolved(0.1, 0.0577)).toBe(true)
    expect(isResolved(0.0577, 0.0577)).toBe(true)
    expect(isResolved(0.05, 0.0577)).toBe(false)
    expect(isResolved(0.5, 0.8)).toBe(false)
  })

  it('shows that 0.05 arcsecond at 138 km is about 33 mm, nearly twice a dime’s width, so NASA’s coin comparison is not used', () => {
    expect(widthAtDistanceMm(0.05, 138)).toBeCloseTo(33.45, 1)
    expect(hubbleNumbers().coinWidthAtNasaDistanceMm).toBeCloseTo(33.45, 1)
    expect(widthAtDistanceMm(0.05, 138)).toBeGreaterThan(30)
  })
})

describe('Hubble chapter: two stars (Part 2)', () => {
  it('gives the same diffraction limit in both panels, with the ground’s resolution held at the seeing', () => {
    const r = twoStars(0.3, 2.4, 550e-9, 0.8)
    expect(r.diffractionArcsec).toBeCloseTo(0.0577, 4)
    expect(r.space.resolutionArcsec).toBeCloseTo(0.0577, 4)
    expect(r.ground.resolutionArcsec).toBe(0.8)
  })

  it('separates two stars 0.3 arcseconds apart from space but not from the ground', () => {
    const r = twoStars(0.3, 2.4, 550e-9, 0.8)
    expect(r.space.resolved).toBe(true)
    expect(r.ground.resolved).toBe(false)
  })

  it('separates them from both when they are far enough apart, and from neither when they are too close', () => {
    expect(twoStars(1.5, 2.4, 550e-9, 0.8).ground.resolved).toBe(true)
    expect(twoStars(0.02, 2.4, 550e-9, 0.8).space.resolved).toBe(false)
  })

  it('gives the same picture from the ground as from space when the seeing is below the diffraction limit', () => {
    const r = twoStars(0.3, 0.1, 550e-9, 0.0001)
    expect(r.ground.resolutionArcsec).toBe(r.space.resolutionArcsec)
  })

  it('draws a visible dip exactly when the criterion says the stars are told apart (the drawing and the readout agree)', () => {
    for (const fwhm of [0.0577, 0.4, 0.8, 1.5]) {
      expect(dipFraction(fwhm, fwhm)).toBeGreaterThan(0.03) // at the resolution: a dip can be seen
      expect(dipFraction(2 * fwhm, fwhm)).toBeGreaterThan(0.8)
      expect(dipFraction(2 * fwhm, fwhm)).toBeCloseTo(1 - 2 * Math.exp(-(fwhm * fwhm) / (2 * ((fwhm / (2 * Math.sqrt(2 * Math.LN2))) ** 2))) / (1 + Math.exp(-((2 * fwhm) ** 2) / (2 * ((fwhm / (2 * Math.sqrt(2 * Math.LN2))) ** 2)))), 12) // two blobs a full width apart: a deep dip
      expect(dipFraction(0.8 * fwhm, fwhm)).toBe(0) // too close: one hump
      expect(dipFraction(0.01 * fwhm, fwhm)).toBe(0)
    }
  })

  it('sums bell-shaped blobs: highest at a star, symmetric, and falling away', () => {
    expect(blobProfile(0, [0], 1)).toBeCloseTo(1, 12)
    expect(blobProfile(0.5, [0], 1)).toBeCloseTo(0.5, 12) // half height at half the full width
    expect(blobProfile(-0.3, [0], 0.8)).toBeCloseTo(blobProfile(0.3, [0], 0.8), 12)
    expect(blobProfile(5, [0], 1)).toBeLessThan(1e-6)
  })
})

describe('Hubble chapter: the learner’s guesses', () => {
  it('offers five light choices and four sharpness choices, each with a distinct id and a rising factor', () => {
    expect(LIGHT_CHOICES.map((c) => c.factor)).toEqual([100, 1000, 10_000, 100_000, 1_000_000])
    expect(SHARPNESS_CHOICES.map((c) => c.factor)).toEqual([1, 2, 10, 100])
    expect(new Set(LIGHT_CHOICES.map((c) => c.id)).size).toBe(5)
    expect(new Set(SHARPNESS_CHOICES.map((c) => c.id)).size).toBe(4)
  })

  it('finds the nearest choice on the log scale: the calculation and NASA’s figure both land on 100,000; sharpness on 10', () => {
    const n = hubbleNumbers()
    expect(n.lightChoiceCalculated).toBe('x100000')
    expect(n.lightChoiceNasa).toBe('x100000')
    expect(n.sharpnessChoiceCalculated).toBe('x10')
    expect(nearestChoiceId(LIGHT_CHOICES, 3000)).toBe('x1000')
    expect(nearestChoiceId(LIGHT_CHOICES, 4000)).toBe('x10000')
    expect(nearestChoiceId(SHARPNESS_CHOICES, 1.2)).toBe('same')
    expect(nearestChoiceId(SHARPNESS_CHOICES, 50)).toBe('x100')
  })

  it('draws a different guess at a visibly different place', () => {
    const positions = LIGHT_CHOICES.map((c) => lightGuessFactor(c.id))
    expect(new Set(positions).size).toBe(5)
    const angles = SHARPNESS_CHOICES.map((c) => sharpnessGuessArcsec(c.id))
    expect(new Set(angles).size).toBe(4)
    expect(angles).toEqual([0.8, 0.4, 0.08, 0.008])
  })

  it('never changes a real number: the numbers are the same however the guesses are made', () => {
    const before = JSON.stringify(hubbleNumbers())
    for (const c of LIGHT_CHOICES) lightGuessFactor(c.id)
    for (const c of SHARPNESS_CHOICES) sharpnessGuessArcsec(c.id)
    expect(JSON.stringify(hubbleNumbers())).toBe(before)
  })
})

describe('Hubble chapter: the check-up numbers', () => {
  const n = hubbleNumbers()

  it('puts the calculation 2.9 times above NASA’s 40,000', () => {
    expect(n.lightRatio).toBeCloseTo(117_551, 0)
    expect(n.lightRatioNasa).toBe(40_000)
    expect(n.lightCalculatedOverNasa).toBeCloseTo(2.939, 3)
    expect(n.pupilNasaImpliesM).toBeCloseTo(0.012, 12)
  })

  it('says "more", "less" or "the same", with no cut-off', () => {
    expect(compareValues(117_551, 40_000)).toBe('more')
    expect(compareValues(0.0577, 0.08)).toBe('less')
    expect(compareValues(0.0577, 0.05)).toBe('more')
    expect(compareValues(0.05, 0.05)).toBe('the same')
    expect(compareValues(0.05, 0.0500001)).toBe('less')
  })
})

describe('Hubble chapter: the mirrors with a sourced size', () => {
  const table = mirrorTable()

  it('lists the eye, TESS’s camera, Euclid, Hubble, Roman and Webb in that order, each with a source', () => {
    expect(table.map((r) => r.id)).toEqual(['eye', 'tess', 'euclid', 'hubble', 'roman', 'webb'])
    for (const m of MIRRORS) expect(m.source.length).toBeGreaterThan(10)
  })

  it('gives the eye 1 and Hubble 117,551, with Roman the same as Hubble and Webb the most', () => {
    expect(table[0].lightVsEye).toBe(1)
    expect(table.find((r) => r.id === 'hubble')!.lightVsEye).toBeCloseTo(117_551.02, 1)
    expect(table.find((r) => r.id === 'roman')!.lightVsEye).toBe(table.find((r) => r.id === 'hubble')!.lightVsEye)
    expect(table.find((r) => r.id === 'webb')!.lightVsEye).toBeGreaterThan(8e5)
  })

  it('compares every mirror at 1 micrometre: a wider mirror is finer', () => {
    expect(TABLE_WAVELENGTH_M).toBe(1e-6)
    const finer = table.slice(1).map((r) => r.diffractionAt1MicronArcsec)
    expect(finer[0]).toBeGreaterThan(finer[1]) // TESS's camera is coarser than Euclid
    expect(table.find((r) => r.id === 'webb')!.diffractionAt1MicronArcsec).toBeLessThan(table.find((r) => r.id === 'hubble')!.diffractionAt1MicronArcsec)
  })
})

describe('Hubble chapter: the trial choices', () => {
  it('offer sensible trial values: pupils from 2 to 8 mm, seeing including NASA’s 0.8, and the two wavelengths', () => {
    expect(TRIAL_PUPIL_CHOICES_M[0]).toBe(0.002)
    expect(TRIAL_PUPIL_CHOICES_M).toContain(0.007)
    expect(TRIAL_SEEING_CHOICES_ARCSEC).toContain(GROUND_SEEING_ARCSEC)
    expect(TRIAL_WAVELENGTH_CHOICES_M[0]).toBeCloseTo(VISIBLE_WAVELENGTH_M, 20)
    expect(TRIAL_WAVELENGTH_CHOICES_M[1]).toBeCloseTo(2e-6, 20)
  })
})

describe('Hubble chapter: the shared window and the starting values of Part 2', () => {
  it('makes a window that holds both stars and a margin of one and a half of the wider blob on each side', () => {
    expect(windowHalfWidthArcsec(0.3, 0.0577, 0.8)).toBeCloseTo(0.15 + 1.2, 12)
    expect(windowHalfWidthArcsec(0.02, 0.0577, 0.0577)).toBeCloseTo(0.01 + 0.08655, 12)
    expect(windowHalfWidthArcsec(2, 0.1, 0.1)).toBeGreaterThan(1)
  })

  it('always shows both stars and the whole of the wider blob inside the window', () => {
    for (const sep of [0.02, 0.3, 2]) for (const w of [0.0577, 0.8, 2]) expect(windowHalfWidthArcsec(sep, w, 0.0577)).toBeGreaterThan(sep / 2 + w)
  })

  it('starts with Hubble, a 7 mm pupil, 0.8 arcsecond of seeing, 550 nm and two stars 0.3 arcsecond apart', () => {
    expect(PART_TWO_DEFAULTS).toEqual({ diameterM: 2.4, pupilM: 0.007, seeingArcsec: 0.8, wavelengthM: 550e-9, separationArcsec: 0.3 })
  })

  it('starts in the case the drawing is built to show: Hubble tells the two stars apart and the ground does not', () => {
    const d = PART_TWO_DEFAULTS
    const r = twoStars(d.separationArcsec, d.diameterM, d.wavelengthM, d.seeingArcsec)
    expect(r.space.resolved).toBe(true)
    expect(r.ground.resolved).toBe(false)
  })

  it('has slider ends that the telescope buttons all fit inside', () => {
    expect(MIRROR_SLIDER_M.min).toBe(PUPIL_DARK_ADAPTED_M)
    for (const m of MIRRORS) {
      expect(m.diameterM).toBeGreaterThanOrEqual(MIRROR_SLIDER_M.min)
      expect(m.diameterM).toBeLessThanOrEqual(MIRROR_SLIDER_M.max)
    }
    expect(SEPARATION_SLIDER_ARCSEC.min).toBeLessThan(SEPARATION_SLIDER_ARCSEC.max)
  })
})

describe('Hubble chapter: the check-up rows (Table 1)', () => {
  const rows = checkUp()
  const row = (id: string) => rows.find((r) => r.id === id)!

  it('lists seven rows in order', () => {
    expect(rows.map((r) => r.id)).toEqual(['light', 'pupil', 'sharpVsNasa', 'sharpVsAcs', 'groundVsCalculated', 'groundVsNasa', 'groundVsAcs'])
  })

  it('sets the calculated light gathered beside NASA’s 40,000: more, 2.9 times', () => {
    expect(row('light').value).toBeCloseTo(117_551, 0)
    expect(row('light').reference).toBe(40_000)
    expect(row('light').comparison).toBe('more')
    expect(row('light').ratio).toBeCloseTo(2.939, 3)
  })

  it('sets the pupil NASA’s figure would need (12 mm) beside the 7 mm used: more, 1.7 times', () => {
    expect(row('pupil').value).toBeCloseTo(0.012, 12)
    expect(row('pupil').reference).toBe(0.007)
    expect(row('pupil').comparison).toBe('more')
    expect(row('pupil').ratio).toBeCloseTo(1.714, 3)
  })

  it('sets the calculated sharpness beside NASA’s 0.05 (more) and the ACS’s 0.08 (less)', () => {
    expect(row('sharpVsNasa').comparison).toBe('more')
    expect(row('sharpVsNasa').ratio).toBeCloseTo(1.153, 3)
    expect(row('sharpVsAcs').comparison).toBe('less')
    expect(row('sharpVsAcs').ratio).toBeCloseTo(0.721, 3)
  })

  it('finds the ground 13.9, 16 and 10 times coarser than the three Hubble numbers', () => {
    expect(row('groundVsCalculated').ratio).toBeCloseTo(13.87, 2)
    expect(row('groundVsNasa').ratio).toBeCloseTo(16, 12)
    expect(row('groundVsAcs').ratio).toBeCloseTo(10, 12)
    for (const id of ['groundVsCalculated', 'groundVsNasa', 'groundVsAcs']) expect(row(id).comparison).toBe('more')
  })

  it('agrees with the numbers that the pictures use, and never changes', () => {
    const n = hubbleNumbers()
    expect(row('light').value).toBe(n.lightRatio)
    expect(row('sharpVsNasa').value).toBe(n.diffractionArcsec)
    expect(JSON.stringify(checkUp())).toBe(JSON.stringify(rows))
  })

  it('gives every row a ratio equal to value over reference and a comparison that agrees with it', () => {
    for (const r of rows) {
      expect(r.ratio).toBeCloseTo(r.value / r.reference, 12)
      expect(r.comparison).toBe(r.ratio > 1 ? 'more' : r.ratio < 1 ? 'less' : 'the same')
    }
  })
})

describe('Hubble chapter: marking the guesses (the tutor only)', () => {
  it('marks "about 100,000 times" as the nearest choice for the light, and "about 10 times finer" for the sharpness', () => {
    const m = markGuesses('x100000', 'x10')
    expect(m.light).toEqual({ guess: 'x100000', answer: 'x100000', matched: true })
    expect(m.sharpness).toEqual({ guess: 'x10', answer: 'x10', matched: true })
  })

  it('marks every other choice as not matched, for both guesses', () => {
    for (const c of LIGHT_CHOICES.filter((x) => x.id !== 'x100000')) expect(markGuesses(c.id, 'x10').light.matched).toBe(false)
    for (const c of SHARPNESS_CHOICES.filter((x) => x.id !== 'x10')) expect(markGuesses('x100000', c.id).sharpness.matched).toBe(false)
  })

  it('does not mark a missing guess as matched', () => {
    const m = markGuesses(null, null)
    expect(m.light.matched).toBe(false)
    expect(m.sharpness.matched).toBe(false)
    expect(m.light.guess).toBeNull()
  })

  it('gives the same answer whichever of the stated numbers is used: NASA’s 40,000, NASA’s 0.05 and the ACS’s 0.08 all land on the same choices', () => {
    const n = hubbleNumbers()
    expect(n.lightChoiceNasa).toBe(n.lightChoiceCalculated)
    expect(nearestChoiceId(SHARPNESS_CHOICES, n.sharpnessNasa)).toBe(n.sharpnessChoiceCalculated)
    expect(nearestChoiceId(SHARPNESS_CHOICES, n.sharpnessAcs)).toBe(n.sharpnessChoiceCalculated)
  })

  it('never changes a real number: marking leaves the numbers as they were', () => {
    const before = JSON.stringify(hubbleNumbers())
    for (const l of LIGHT_CHOICES) for (const s of SHARPNESS_CHOICES) markGuesses(l.id, s.id)
    expect(JSON.stringify(hubbleNumbers())).toBe(before)
  })
})

describe('Hubble chapter: the story and results facts (the field guide)', () => {
  it('holds the launch, the repair and the servicing facts from NASA’s pages', () => {
    expect(HUBBLE_STORY.launched).toBe('24 April 1990')
    expect(HUBBLE_STORY.servicingTrips).toBe(5)
    expect(HUBBLE_STORY.firstRepairFitted).toBe('December 1993')
    expect(HUBBLE_STORY.lastServicing).toBe('19 May 2009')
    expect(HUBBLE_STORY.lastServicingInstruments).toHaveLength(2)
  })

  it('holds the Deep Field numbers: about 3,000 galaxies from 342 exposures, and about 10,000 in the Ultra Deep Field', () => {
    expect(HUBBLE_STORY.deepField1995.galaxies).toBe(3000)
    expect(HUBBLE_STORY.deepField1995.exposures).toBe(342)
    expect(HUBBLE_STORY.deepField1995.timesFainterThanEye).toBe(4_000_000_000)
    expect(HUBBLE_STORY.ultraDeepField.galaxies).toBe(10_000)
    expect(HUBBLE_STORY.ultraDeepField.exposureSeconds).toBe(1_000_000)
  })

  it('holds the two expansion-rate numbers, 73 ± 1 and 67.5 ± 0.5, which differ by more than their combined give-or-take', () => {
    const e = HUBBLE_STORY.expansion
    expect(e.sh0es).toBe(73)
    expect(e.early).toBe(67.5)
    expect(e.sh0es - e.early).toBeGreaterThan(e.sh0esPlusMinus + e.earlyPlusMinus)
  })

  it('holds the totals and the 2026 status as NASA states them: a request for information, not a decision', () => {
    expect(HUBBLE_STORY.totals.observations).toBe(1_700_000)
    expect(HUBBLE_STORY.totals.papers).toBe(23_000)
    expect(HUBBLE_STORY.status.requestIssued).toBe('29 October 2026')
    expect(HUBBLE_STORY.status.missionNeededBy).toBeLessThan(2033)
    expect(HUBBLE_STORY.status.altitudeKm).toBe(480)
  })
})

describe('Hubble’s technical facts for the introduction', () => {
  it('holds NASA’s figures as stated', () => {
    expect(HUBBLE_TECH.lengthM).toBe(13.2)
    expect(HUBBLE_TECH.primaryMirrorM).toBe(HUBBLE_MIRROR_M)
    expect(HUBBLE_TECH.secondaryMirrorM).toBe(0.3)
    expect(HUBBLE_TECH.wavelengthRangeNm).toEqual({ min: 115, max: 2500 })
    expect(HUBBLE_TECH.pointingArcsec).toBe(0.007)
    expect(HUBBLE_TECH.polishBumpOnEarthCm).toBe(15)
  })

  it('goes round Earth about 15 times a day: 1,440 minutes divided by 95', () => {
    expect(orbitsPerDay()).toBeCloseTo(15.16, 2)
    expect(Math.round(orbitsPerDay())).toBe(15)
    expect(orbitsPerDay(1440)).toBe(1)
  })

  it('agrees with itself: 95 minutes at 27,000 km/h goes round a circle at about the stated altitude', () => {
    const circumferenceKm = HUBBLE_TECH.speedKmPerHour * (HUBBLE_TECH.orbitMinutes / 60)
    const altitudeKm = circumferenceKm / (2 * Math.PI) - 6371
    expect(altitudeKm).toBeGreaterThan(400)
    expect(altitudeKm).toBeLessThan(560)
  })
})

describe('Hubble’s technical facts for the "at a glance" table', () => {
  it('holds NASA’s additional figures as stated, with the choice made where pages differ', () => {
    expect(HUBBLE_TECH.widthM).toBe(4.3)
    expect(HUBBLE_TECH.orbitAltitudeKm).toBe(483)
    expect(HUBBLE_TECH.inclinationDeg).toBe(28.5)
    expect(HUBBLE_TECH.shadowMinutes).toBe(36)
    expect([HUBBLE_TECH.solarWattsLow, HUBBLE_TECH.solarPowerWatts]).toEqual([5000, 5500])
    expect(HUBBLE_TECH.averageUseWatts).toBe(2100)
    expect(HUBBLE_TECH.gyros - HUBBLE_TECH.gyrosFailed).toBe(3)
    expect(HUBBLE_TECH.servicingVisits).toBe(5)
    expect(HUBBLE_TECH.oneGyroSinceYear).toBe(2021)
  })

  it('spends about 38 percent of each lap in Earth’s shadow: 36 of 95 minutes', () => {
    expect(shadowShare()).toBeCloseTo(0.3789, 3)
    expect(Math.round(shadowShare() * 100)).toBe(38)
  })

  it('turns at most 6 degrees a minute, 90 degrees in 15 minutes', () => {
    expect(fastestTurnDegreesPerMinute()).toBe(6)
  })

  it('counts 36 whole years from launch to 21 December 2026, and 35 on 23 April 2026', () => {
    expect(hubbleYearsSinceLaunch(2026, 12, 21)).toBe(36)
    expect(hubbleYearsSinceLaunch(2026, 4, 23)).toBe(35)
    expect(hubbleYearsSinceLaunch(2026, 4, 24)).toBe(36)
  })

  it('has an infrared camera whose pixel count grew about 15 times', () => {
    expect(infraredPixelGrowth()).toBeCloseTo(15.38, 2)
  })

  it('gives neither prediction’s answer: no resolution, no "times more light", no "times fainter"', () => {
    const keys = Object.keys(HUBBLE_TECH).join(' ')
    expect(keys).not.toMatch(/resolution|lightRatio|times|fainter|nasa/i)
  })
})

