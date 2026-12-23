import { describe, it, expect } from 'vitest'
import {
  checkUp,
  circleAreaM2,
  JADES_GRAPHIC_BREAK_UM,
  landingTable,
  LANDING_GALAXIES,
  trialComparison,
  COLOUR_JUMPS,
  colourLandingAt,
  REDSHIFT_JUMPS,
  REDSHIFT_SLIDER,
  COLOUR_SLIDER_NM,
  WEBB_PART_TWO_DEFAULTS,
  trialWaveWindowNm,
  emittedWavelength,
  GREEN_NM,
  HUBBLE_MIRROR_M,
  HUBBLE_RANGE,
  insideRange,
  instrumentsCovering,
  JADES_GS_Z14_0,
  landing,
  LYMAN_ALPHA_NM,
  markGuesses,
  MOM_Z14,
  nearestChoiceId,
  nmToUm,
  observedWavelength,
  redshiftFromWavelengths,
  stretchFactor,
  umToNm,
  VISIBLE_NM,
  guessWavelengthNm,
  waveExceedsWindow,
  wavesInWindow,
  WAVE_WINDOW_NM,
  wavelengthGuessUm,
  WAVELENGTH_CHOICES,
  WEBB_INSTRUMENTS,
  WEBB_L2_KM,
  WEBB_MIRROR_M,
  WEBB_RANGE,
  WEBB_TECH,
  webbNumbers,
} from './webbChapter'

describe('the stretch', () => {
  it('stretches every wave by 1 + z: 15.44 times for MoM-z14', () => {
    expect(stretchFactor(MOM_Z14.z)).toBeCloseTo(15.44, 10)
    expect(stretchFactor(0)).toBe(1)
  })

  it('gives observed = emitted x (1 + z) for green and for the ultraviolet line', () => {
    expect(observedWavelength(GREEN_NM, MOM_Z14.z)).toBeCloseTo(8492, 6)
    expect(observedWavelength(LYMAN_ALPHA_NM, MOM_Z14.z)).toBeCloseTo(1877.504, 6)
  })

  it('leaves light unchanged at z = 0', () => {
    expect(observedWavelength(550, 0)).toBe(550)
  })

  it('inverts: the emitted wavelength from the observed one, and the round trip', () => {
    expect(emittedWavelength(8492, MOM_Z14.z)).toBeCloseTo(550, 8)
    for (const emitted of [121.6, 380, 550, 700]) {
      for (const z of [0.5, 6, 14.18, 14.32, 14.44]) {
        expect(emittedWavelength(observedWavelength(emitted, z), z)).toBeCloseTo(emitted, 8)
      }
    }
  })

  it('finds z from the two wavelengths by its definition (change over original)', () => {
    expect(redshiftFromWavelengths(550, 8492)).toBeCloseTo(14.44, 10)
    expect(redshiftFromWavelengths(500, 700)).toBeCloseTo(0.4, 10)
    expect(redshiftFromWavelengths(550, 550)).toBe(0)
    // the definition and the (1 + z) form agree
    const z = redshiftFromWavelengths(121.6, 1877.504)
    expect(observedWavelength(121.6, z)).toBeCloseTo(1877.504, 8)
  })

  it('converts nanometres and micrometres', () => {
    expect(nmToUm(8492)).toBeCloseTo(8.492, 10)
    expect(umToNm(2)).toBe(2000)
  })

  it('finds the colour that lands at 2 micrometres from MoM-z14: about 129.5 nm', () => {
    expect(colourLandingAt(2, MOM_Z14.z)).toBeCloseTo(129.53, 2)
  })
})

describe('where light lands, against the ranges the pages state', () => {
  it('lands green from MoM-z14 at 8.49 micrometres: beyond Hubble, inside Webb, MIRI only', () => {
    const l = landing(GREEN_NM, MOM_Z14.z)
    expect(l.observedUm).toBeCloseTo(8.492, 6)
    expect(l.insideHubble).toBe(false)
    expect(l.insideWebb).toBe(true)
    expect(l.instruments.map((i) => i.id)).toEqual(['miri'])
    expect(l.overHubbleUpperEnd).toBeCloseTo(3.3968, 4)
  })

  it('lands the ultraviolet line at 1.88 micrometres: inside both ranges, in the three near-infrared instruments', () => {
    const l = landing(LYMAN_ALPHA_NM, MOM_Z14.z)
    expect(l.observedUm).toBeCloseTo(1.8775, 4)
    expect(l.insideHubble).toBe(true)
    expect(l.insideWebb).toBe(true)
    expect(l.instruments.map((i) => i.id)).toEqual(['nircam', 'nirspec', 'niriss'])
  })

  it('agrees with the two other galaxy redshifts the pages give', () => {
    // NASA marks the break at about 1.9 micrometres for z = 14.32; this page's sum is 1.86.
    expect(landing(LYMAN_ALPHA_NM, JADES_GS_Z14_0.zNasaEsa).observedUm).toBeCloseTo(1.8629, 4)
    expect(landing(LYMAN_ALPHA_NM, JADES_GS_Z14_0.zAlma).observedUm).toBeCloseTo(1.8459, 4)
    expect(landing(GREEN_NM, JADES_GS_Z14_0.zNasaEsa).observedUm).toBeCloseTo(8.426, 3)
    expect(landing(GREEN_NM, JADES_GS_Z14_0.zAlma).observedUm).toBeCloseTo(8.349, 3)
  })

  it('checks ranges at their ends and outside', () => {
    expect(insideRange(0.1, HUBBLE_RANGE)).toBe(true)
    expect(insideRange(2.5, HUBBLE_RANGE)).toBe(true)
    expect(insideRange(2.6, HUBBLE_RANGE)).toBe(false)
    expect(insideRange(0.5, WEBB_RANGE)).toBe(false)
    expect(insideRange(28.5, WEBB_RANGE)).toBe(true)
    expect(insideRange(29, WEBB_RANGE)).toBe(false)
  })

  it('names the instruments whose own page range holds a wavelength', () => {
    expect(instrumentsCovering(0.55)).toEqual([])
    expect(instrumentsCovering(1).map((i) => i.id)).toEqual(['nircam', 'nirspec', 'niriss'])
    expect(instrumentsCovering(5).map((i) => i.id)).toEqual(['nircam', 'nirspec', 'niriss', 'miri'])
    expect(instrumentsCovering(10).map((i) => i.id)).toEqual(['miri'])
    expect(instrumentsCovering(30)).toEqual([])
  })

  it('keeps the other ranges the pages give beside the primary ones', () => {
    const miri = WEBB_INSTRUMENTS.find((i) => i.id === 'miri')!
    expect(miri.range).toEqual({ fromUm: 5, toUm: 28 })
    expect(miri.otherRanges.length).toBe(2)
    expect(WEBB_INSTRUMENTS.find((i) => i.id === 'nirspec')!.otherRanges).toEqual([{ fromUm: 0.6, toUm: 5.3 }])
  })

  it('lands the visible band, edge to edge, beyond the near-infrared for MoM-z14', () => {
    expect(VISIBLE_NM.from).toBeCloseTo(380, 6)
    expect(VISIBLE_NM.to).toBeCloseTo(700, 6)
    expect(landing(VISIBLE_NM.from, MOM_Z14.z).observedUm).toBeCloseTo(5.867, 3)
    expect(landing(VISIBLE_NM.to, MOM_Z14.z).observedUm).toBeCloseTo(10.808, 3)
  })
})

describe('the two guesses', () => {
  it('points each guess at its micrometre value', () => {
    expect(WAVELENGTH_CHOICES.map((c) => wavelengthGuessUm(c.id))).toEqual([0.55, 1, 2, 5, 10, 25])
  })

  it('uses the nearest choice on the log: green 8.49 is nearest to 10, ultraviolet 1.88 to 2', () => {
    const n = webbNumbers()
    expect(n.greenChoice).toBe('w10')
    expect(n.ultravioletChoice).toBe('w2')
    expect(nearestChoiceId(WAVELENGTH_CHOICES, 8.492)).toBe('w10')
    expect(nearestChoiceId(WAVELENGTH_CHOICES, 1.8775)).toBe('w2')
  })

  it('marks both guesses and only the matching ones as matched', () => {
    const m = markGuesses('w10', 'w2')
    expect(m.green.matched).toBe(true)
    expect(m.ultraviolet.matched).toBe(true)
    const wrong = markGuesses('w1', 'w25')
    expect(wrong.green).toEqual({ guess: 'w1', answer: 'w10', matched: false })
    expect(wrong.ultraviolet).toEqual({ guess: 'w25', answer: 'w2', matched: false })
    expect(markGuesses(null, null).green.matched).toBe(false)
  })

  it('has exactly one matching choice for each guess', () => {
    for (const id of WAVELENGTH_CHOICES.map((c) => c.id)) {
      expect(markGuesses(id, null).green.matched).toBe(id === 'w10')
      expect(markGuesses(null, id).ultraviolet.matched).toBe(id === 'w2')
    }
  })

  it('does not depend on a guess: the real numbers are the same whatever is chosen', () => {
    const before = JSON.stringify(webbNumbers())
    markGuesses('w0_55', 'w25')
    expect(JSON.stringify(webbNumbers())).toBe(before)
  })
})

describe('the constants against the pages', () => {
  it('holds the redshifts and dates the pages give', () => {
    expect(MOM_Z14.z).toBe(14.44)
    expect(MOM_Z14.millionYearsAfterBigBang).toBe(280)
    expect(JADES_GS_Z14_0.zNasaEsa).toBe(14.32)
    expect(JADES_GS_Z14_0.zAlma).toBe(14.18)
    expect(JADES_GS_Z14_0.zAlmaPrecise).toEqual([14.1793, 14.1796])
  })

  it('holds the telescopes: Webb 6.5 m and 0.6 to 28.5 micrometres, Hubble 2.4 m and 0.1 to 2.5, L2 at 1.5 million km', () => {
    expect(WEBB_MIRROR_M).toBe(6.5)
    expect(HUBBLE_MIRROR_M).toBe(2.4)
    expect(WEBB_RANGE).toEqual({ fromUm: 0.6, toUm: 28.5 })
    expect(HUBBLE_RANGE).toEqual({ fromUm: 0.1, toUm: 2.5 })
    expect(WEBB_L2_KM).toBe(1_500_000)
  })

  it('holds the technical facts of the introduction as the pages give them', () => {
    expect(WEBB_TECH.launchDate).toBe('25 December 2021')
    expect(WEBB_TECH.segments).toBe(18)
    expect(WEBB_TECH.sunshieldLayers).toBe(5)
    expect(WEBB_TECH.coldSideK).toBe(40)
    expect(WEBB_TECH.coldLimitK).toBe(50)
    expect(WEBB_TECH.miriK).toBe(7)
    expect(WEBB_TECH.cycle5).toEqual({ selected: '13 March 2026', programs: 254, hours: 8009, proposals: 2855 })
    expect(WEBB_TECH.clearApertureM2).toBe(25)
  })
})

describe('the two-wave picture', () => {
  it('fits about 19.7 waves of the ultraviolet line and 1.28 of the arriving wave in the 2,400 nm window', () => {
    expect(WAVE_WINDOW_NM).toBe(2400)
    expect(wavesInWindow(LYMAN_ALPHA_NM)).toBeCloseTo(19.737, 3)
    expect(wavesInWindow(observedWavelength(LYMAN_ALPHA_NM, MOM_Z14.z))).toBeCloseTo(1.2783, 4)
    // the ratio of the two counts is the stretch factor
    expect(wavesInWindow(LYMAN_ALPHA_NM) / wavesInWindow(observedWavelength(LYMAN_ALPHA_NM, MOM_Z14.z))).toBeCloseTo(15.44, 8)
  })

  it('says when a guess is a wave longer than the window', () => {
    expect(waveExceedsWindow(1877.5)).toBe(false)
    expect(waveExceedsWindow(guessWavelengthNm('w2'))).toBe(false)
    expect(waveExceedsWindow(guessWavelengthNm('w5'))).toBe(true)
    expect(guessWavelengthNm('w0_55')).toBeCloseTo(550, 8)
    expect(guessWavelengthNm('w25')).toBe(25000)
  })
})

describe('Part 2: the trial redshift and colour', () => {
  it('starts on green light from MoM-z14, the same as Picture 1', () => {
    expect(WEBB_PART_TWO_DEFAULTS).toEqual({ z: 14.44, emittedNm: 550 })
    expect(landing(WEBB_PART_TWO_DEFAULTS.emittedNm, WEBB_PART_TWO_DEFAULTS.z)).toEqual(webbNumbers().green)
  })

  it('has slider ranges that hold the starting values and every jump button', () => {
    expect(REDSHIFT_SLIDER).toEqual({ min: 0, max: 15 })
    expect(COLOUR_SLIDER_NM).toEqual({ min: 100, max: 800 })
    for (const j of REDSHIFT_JUMPS) {
      expect(j.z).toBeGreaterThanOrEqual(REDSHIFT_SLIDER.min)
      expect(j.z).toBeLessThanOrEqual(REDSHIFT_SLIDER.max)
    }
    for (const j of COLOUR_JUMPS) {
      expect(j.nm).toBeGreaterThanOrEqual(COLOUR_SLIDER_NM.min)
      expect(j.nm).toBeLessThanOrEqual(COLOUR_SLIDER_NM.max)
    }
    expect(WEBB_PART_TWO_DEFAULTS.z).toBeLessThanOrEqual(REDSHIFT_SLIDER.max)
  })

  it('gives the jump values the pages give: 14.44, 14.32, 14.18, no stretch; 121.6, 380, 550, 700 nm', () => {
    expect(REDSHIFT_JUMPS.map((j) => j.z)).toEqual([0, 14.18, 14.32, 14.44])
    expect(COLOUR_JUMPS.map((j) => j.nm)).toEqual([121.6, 380, 550, 700])
  })

  it('lands every colour of the visible band beyond 1 micrometre for the three record redshifts, and unchanged at z = 0', () => {
    for (const z of [14.18, 14.32, 14.44]) {
      expect(landing(380, z).observedUm).toBeGreaterThan(5)
      expect(landing(700, z).observedUm).toBeLessThan(11)
    }
    expect(landing(550, 0).observedUm).toBeCloseTo(0.55, 12)
    expect(landing(550, 0).insideHubble).toBe(true)
    expect(landing(550, 0).instruments.map((i) => i.id)).toEqual([])
  })

  it('keeps the largest trial landing inside the picture’s line (up to 30 micrometres)', () => {
    expect(landing(COLOUR_SLIDER_NM.max, REDSHIFT_SLIDER.max).observedUm).toBeCloseTo(12.8, 10)
  })

  it('draws 1.25 arriving waves and 1.25 x (1 + z) starting waves in the window of Drawing B', () => {
    const l = landing(550, 14.44)
    const w = trialWaveWindowNm(l.observedNm)
    expect(w / l.observedNm).toBeCloseTo(1.25, 12)
    expect(w / l.emittedNm).toBeCloseTo(1.25 * 15.44, 10)
    expect(wavesInWindow(l.observedNm, w)).toBeCloseTo(1.25, 12)
  })
})

describe('the results', () => {
  it('has a seven-row check-up, each with a real reference and a reading in words only', () => {
    const rows = checkUp()
    expect(rows.map((r) => r.id)).toEqual(['zFromWavelengths', 'wavesRatio', 'jadesGraphic', 'jadesTwoMethods', 'momBreakVsLines', 'greenVsHubble', 'apertureCircle'])
    for (const r of rows) expect(['the same', 'more', 'less']).toContain(r.comparison)
  })

  it('reads "the same" where one route is worked two ways, and gives the readings for the rest', () => {
    const row = (id: string) => checkUp().find((r) => r.id === id)!
    expect(row('zFromWavelengths').comparison).toBe('the same')
    expect(row('zFromWavelengths').value).toBeCloseTo(14.44, 10)
    expect(row('wavesRatio').comparison).toBe('the same')
    expect(row('wavesRatio').value).toBeCloseTo(15.44, 10)
    expect(row('jadesGraphic').value).toBeCloseTo(1.8629, 4)
    expect(row('jadesGraphic').reference).toBe(JADES_GRAPHIC_BREAK_UM)
    expect(row('jadesGraphic').comparison).toBe('less')
    expect(row('jadesGraphic').ratio).toBeCloseTo(0.9805, 4)
    expect(row('jadesTwoMethods').comparison).toBe('more')
    expect(row('jadesTwoMethods').ratio).toBeCloseTo(1.0099, 4)
    expect(row('momBreakVsLines').comparison).toBe('less')
    expect(row('momBreakVsLines').ratio).toBeCloseTo(0.9986, 4)
    expect(row('greenVsHubble').comparison).toBe('more')
    expect(row('greenVsHubble').ratio).toBeCloseTo(3.3968, 4)
    expect(row('apertureCircle').comparison).toBe('more')
    expect(row('apertureCircle').value).toBeCloseTo(33.183, 3)
    expect(circleAreaM2(6.5)).toBeCloseTo(33.183, 3)
  })

  it('tables four colours against three galaxy values, with MoM-z14 first', () => {
    const t = landingTable()
    expect(t.map((r) => r.id)).toEqual(['ultraviolet', 'violetEnd', 'green', 'redEnd'])
    expect(LANDING_GALAXIES.map((g) => g.z)).toEqual([14.44, 14.32, 14.18])
    const green = t.find((r) => r.id === 'green')!
    expect(green.landings.map((l) => Number(l.observedUm.toFixed(3)))).toEqual([8.492, 8.426, 8.349])
    const uv = t.find((r) => r.id === 'ultraviolet')!
    expect(uv.landings[0].observedUm).toBeCloseTo(1.8775, 4)
    expect(uv.landings.every((l) => l.insideHubble && l.insideWebb)).toBe(true)
    const red = t.find((r) => r.id === 'redEnd')!
    expect(red.landings[0].observedUm).toBeCloseTo(10.808, 3)
  })

  it('compares the trial values with the starting values: the same at the start, and moving when a setting changes', () => {
    const start = trialComparison(14.44, 550)
    expect(start.allStart).toBe(true)
    for (const v of [start.z, start.emittedNm, start.stretch, start.observedUm]) expect(v.comparison).toBe('the same')
    const moved = trialComparison(5, 550)
    expect(moved.allStart).toBe(false)
    expect(moved.z.comparison).toBe('less')
    expect(moved.stretch.ratio).toBeCloseTo(6 / 15.44, 10)
    expect(moved.observedUm.value).toBeCloseTo(3.3, 10)
    expect(moved.emittedNm.comparison).toBe('the same')
    const uv = trialComparison(14.44, 121.6)
    expect(uv.emittedNm.comparison).toBe('less')
    expect(uv.stretch.comparison).toBe('the same')
    expect(uv.observedUm.ratio).toBeCloseTo(121.6 / 550, 10)
  })
})
