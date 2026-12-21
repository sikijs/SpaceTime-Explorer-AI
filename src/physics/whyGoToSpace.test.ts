import { describe, it, expect } from 'vitest'
import {
  TELESCOPE_INTRO_ROWS,
  LAGRANGE_POINTS,
  aboveAtmosphereOpacity,
  bandAtWavelength,
  bandSpanDecades,
  bandById,
  bandOpacityRange,
  bandShareThrough,
  bandVerdict,
  CHART_MAX_WAVELENGTH_M,
  CHART_MIN_WAVELENGTH_M,
  energyToWavelengthM,
  FAR_INFRARED_STRETCH,
  frequencyToWavelengthM,
  GROUND_OPACITY,
  groundOpacityAt,
  guessesComplete,
  guessLines,
  guessResults,
  guessesMatchedCount,
  guessMarkerLane,
  LIGHT_BANDS,
  lightBands,
  OPACITY_LOG_START,
  OPACITY_LOG_STEP,
  rangeShareThrough,
  resultRows,
  TELESCOPE_BANDS,
  telescopeMiddleWavelengthM,
  TELESCOPE_FACTS,
  telescopeRows,
  telescopeShareThroughOnGround,
  verdictFromShare,
  wavelengthToEnergyEV,
  wavelengthToFrequencyHz,
  verdictMarginPoints,
  verdictLane,
  VERDICT_LANES,
  type Guesses,
  type LightBandId,
  type Verdict,
} from './whyGoToSpace'

const BAND_IDS: LightBandId[] = ['gamma', 'xray', 'ultraviolet', 'visible', 'infrared', 'microwave', 'radio']

describe('Why go to space: the traced curve', () => {
  it('has 131 values from 0.1 nm to 1 km in steps of 0.1 in log wavelength', () => {
    expect(GROUND_OPACITY).toHaveLength(131)
    expect(OPACITY_LOG_START).toBe(-10)
    expect(OPACITY_LOG_STEP).toBeCloseTo(0.1, 12)
    expect(OPACITY_LOG_START + OPACITY_LOG_STEP * 130).toBeCloseTo(3, 9)
    expect(CHART_MIN_WAVELENGTH_M).toBeCloseTo(1e-10, 20)
    expect(CHART_MAX_WAVELENGTH_M).toBe(1e3)
  })

  it('keeps every opacity between 0 and 1', () => {
    for (const value of GROUND_OPACITY) {
      expect(value).toBeGreaterThanOrEqual(0)
      expect(value).toBeLessThanOrEqual(1)
    }
  })

  it('is fully blocked at 0.1 nm, 10 nm and 100 micrometres, and nearly clear at 10 cm', () => {
    expect(groundOpacityAt(1e-10)).toBeGreaterThan(0.99)
    expect(groundOpacityAt(10e-9)).toBeGreaterThan(0.99)
    expect(groundOpacityAt(100e-6)).toBeGreaterThan(0.99)
    expect(groundOpacityAt(0.1)).toBeLessThan(0.02)
  })

  it('is mostly clear in the middle of the visible range and blocked beyond 100 m', () => {
    expect(groundOpacityAt(550e-9)).toBeLessThan(0.2)
    expect(groundOpacityAt(300)).toBeGreaterThan(0.99)
  })
})

describe('Why go to space: groundOpacityAt', () => {
  it('returns the stored value at a grid point', () => {
    for (const index of [0, 17, 64, 100, 130]) {
      const wavelength = Math.pow(10, OPACITY_LOG_START + OPACITY_LOG_STEP * index)
      expect(groundOpacityAt(wavelength)).toBeCloseTo(GROUND_OPACITY[index], 9)
    }
  })

  it('interpolates halfway between two grid points', () => {
    const index = 62 // 0.7 micrometre region: a place where neighbours differ
    const middle = Math.pow(10, OPACITY_LOG_START + OPACITY_LOG_STEP * (index + 0.5))
    const expected = (GROUND_OPACITY[index] + GROUND_OPACITY[index + 1]) / 2
    expect(groundOpacityAt(middle)).toBeCloseTo(expected, 9)
  })

  it('holds the end values outside the chart range', () => {
    expect(groundOpacityAt(1e-14)).toBe(GROUND_OPACITY[0])
    expect(groundOpacityAt(1e6)).toBe(GROUND_OPACITY[130])
  })
})

describe('Why go to space: the seven bands', () => {
  it('lists seven bands in order from gamma ray to radio', () => {
    expect(lightBands().map((b) => b.id)).toEqual(BAND_IDS)
  })

  it('uses the chosen boundaries, exactly', () => {
    expect(bandById('gamma').minM).toBeNull()
    expect(bandById('gamma').maxM).toBeCloseTo(0.03e-9, 20)
    expect(bandById('xray').minM).toBeCloseTo(0.03e-9, 20)
    expect(bandById('xray').maxM).toBeCloseTo(3e-9, 20)
    expect(bandById('ultraviolet').minM).toBeCloseTo(3e-9, 20)
    expect(bandById('ultraviolet').maxM).toBeCloseTo(380e-9, 20)
    expect(bandById('visible').minM).toBeCloseTo(380e-9, 20)
    expect(bandById('visible').maxM).toBeCloseTo(700e-9, 20)
    expect(bandById('infrared').minM).toBeCloseTo(0.7e-6, 20)
    expect(bandById('infrared').maxM).toBeCloseTo(100e-6, 20)
    expect(bandById('microwave').minM).toBeCloseTo(1e-3, 20)
    expect(bandById('microwave').maxM).toBe(1)
    expect(bandById('radio').minM).toBe(1)
    expect(bandById('radio').maxM).toBe(1e3)
  })

  it('leaves no gap or overlap between neighbours, except the far-infrared stretch', () => {
    for (let i = 1; i < LIGHT_BANDS.length; i++) {
      const lower = LIGHT_BANDS[i - 1]
      const upper = LIGHT_BANDS[i]
      if (lower.id === 'infrared' && upper.id === 'microwave') {
        // The stretch lies exactly between them.
        expect(lower.maxM).toBeCloseTo(FAR_INFRARED_STRETCH.minM, 20)
        expect(upper.minM).toBeCloseTo(FAR_INFRARED_STRETCH.maxM, 20)
      } else if (lower.id === 'visible' && upper.id === 'infrared') {
        // NASA's visible range ends at 700 nm, and infrared starts at 0.7 micrometres: the same wavelength.
        expect(lower.maxM).toBeCloseTo(upper.minM as number, 20)
      } else {
        expect(lower.maxM).toBeCloseTo(upper.minM as number, 20)
      }
    }
  })

  it('has positive, ordered ranges', () => {
    for (const band of LIGHT_BANDS) {
      if (band.minM !== null) {
        expect(band.minM).toBeGreaterThan(0)
        expect(band.maxM).toBeGreaterThan(band.minM)
      }
    }
  })

  it('places the far-infrared stretch between 100 micrometres and 1 millimetre, fully blocked at its centre', () => {
    expect(FAR_INFRARED_STRETCH.minM).toBeCloseTo(100e-6, 20)
    expect(FAR_INFRARED_STRETCH.maxM).toBeCloseTo(1e-3, 20)
    const centre = Math.sqrt(FAR_INFRARED_STRETCH.minM * FAR_INFRARED_STRETCH.maxM)
    expect(groundOpacityAt(centre)).toBeGreaterThanOrEqual(0.99)
  })
})

describe('Why go to space: shares and verdicts', () => {
  it('gives the expected verdict for each band', () => {
    const expected: Record<LightBandId, Verdict> = {
      gamma: 'mostlyBlocked',
      xray: 'mostlyBlocked',
      ultraviolet: 'mostlyBlocked',
      visible: 'mostlyReaches',
      infrared: 'partly',
      microwave: 'partly',
      radio: 'partly',
    }
    for (const id of BAND_IDS) expect(bandVerdict(id)).toBe(expected[id])
  })

  it('computes the share of each band that gets through', () => {
    expect(bandShareThrough('gamma')).toBe(0) // from the source text
    expect(bandShareThrough('xray')).toBe(0)
    expect(bandShareThrough('ultraviolet')).toBeLessThan(0.02)
    expect(bandShareThrough('visible')).toBeGreaterThan(0.99)
    expect(bandShareThrough('infrared')).toBeGreaterThan(0.2)
    expect(bandShareThrough('infrared')).toBeLessThan(0.5)
    expect(bandShareThrough('microwave')).toBeGreaterThan(0.5)
    expect(bandShareThrough('microwave')).toBeLessThan(0.7)
    // Radio: the waves up to about 15 to 18 m get through, so roughly 1.2 of the 3 decades from 1 m to 1 km.
    expect(bandShareThrough('radio')).toBeGreaterThan(0.35)
    expect(bandShareThrough('radio')).toBeLessThan(0.5)
  })

  it('gives the lowest and highest opacity across a band (gamma rays are off the chart)', () => {
    expect(bandOpacityRange('gamma')).toBeNull()
    const visible = bandOpacityRange('visible')!
    expect(visible.min).toBeGreaterThan(0.05)
    expect(visible.min).toBeLessThan(0.1)
    expect(visible.max).toBeGreaterThan(0.4)
    expect(visible.max).toBeLessThan(0.5)
    expect(bandOpacityRange('xray')!.min).toBeGreaterThan(0.99)
    for (const id of BAND_IDS.filter((b) => b !== 'gamma')) {
      const range = bandOpacityRange(id)!
      expect(range.min).toBeLessThanOrEqual(range.max)
    }
  })

  it('applies the rule thresholds at their edges', () => {
    expect(verdictFromShare(0.8)).toBe('mostlyReaches')
    expect(verdictFromShare(0.7999)).toBe('partly')
    expect(verdictFromShare(0.2)).toBe('mostlyBlocked')
    expect(verdictFromShare(0.2001)).toBe('partly')
    expect(verdictFromShare(0)).toBe('mostlyBlocked')
    expect(verdictFromShare(1)).toBe('mostlyReaches')
  })

  it('measures a share on the log scale: a range that is wholly clear has share 1 and wholly blocked has share 0', () => {
    expect(rangeShareThrough(0.1, 10)).toBe(1) // 10 cm to 10 m
    expect(rangeShareThrough(1e-10, 1e-8)).toBe(0) // 0.1 nm to 10 nm
  })

  it('takes the gamma-ray verdict from the source text, not from the curve', () => {
    expect(bandById('gamma').verdictFrom).toBe('sourceText')
    for (const id of BAND_IDS.filter((b) => b !== 'gamma')) expect(bandById(id).verdictFrom).toBe('curve')
  })

  it('never gets worse for a verdict if the share rises (monotonic)', () => {
    const order: Verdict[] = ['mostlyBlocked', 'partly', 'mostlyReaches']
    let last = -1
    for (let share = 0; share <= 1; share += 0.01) {
      const rank = order.indexOf(verdictFromShare(share))
      expect(rank).toBeGreaterThanOrEqual(last)
      last = rank
    }
  })
})

describe('Why go to space: above the atmosphere', () => {
  it('blocks nothing at any wavelength', () => {
    for (let log = -11; log <= 4; log += 0.25) expect(aboveAtmosphereOpacity(Math.pow(10, log))).toBe(0)
  })
})

describe('Why go to space: the telescope bands', () => {
  it('converts Chandra\'s 0.2 to 10 keV to about 6.2 nm to 0.124 nm', () => {
    const chandra = TELESCOPE_BANDS.find((t) => t.id === 'chandra')!
    expect(chandra.maxM * 1e9).toBeCloseTo(6.199, 2)
    expect(chandra.minM * 1e9).toBeCloseTo(0.124, 3)
    expect(energyToWavelengthM(1) * 1e9).toBeCloseTo(1.239842, 5)
  })

  it('converts Planck\'s 27 GHz to 1 THz to about 11.1 mm to 0.3 mm', () => {
    const planck = TELESCOPE_BANDS.find((t) => t.id === 'planck')!
    expect(planck.maxM * 1e3).toBeCloseTo(11.1, 1)
    expect(planck.minM * 1e3).toBeCloseTo(0.2998, 3)
    expect(frequencyToWavelengthM(1e9) * 1e3).toBeCloseTo(299.792, 2)
  })

  it('uses the sourced ranges for Hubble, Webb and Roman', () => {
    const range = (id: string) => {
      const t = TELESCOPE_BANDS.find((b) => b.id === id)!
      return [t.minM, t.maxM]
    }
    expect(range('hubble')[0]).toBeCloseTo(115e-9, 20)
    expect(range('hubble')[1]).toBeCloseTo(2500e-9, 20)
    expect(range('webb')[0]).toBeCloseTo(0.6e-6, 20)
    expect(range('webb')[1]).toBeCloseTo(28e-6, 20)
    expect(range('roman')[0]).toBeCloseTo(0.48e-6, 20)
    expect(range('roman')[1]).toBeCloseTo(2.3e-6, 20)
  })

  it('keeps each telescope inside the chart\'s wavelength range', () => {
    for (const t of TELESCOPE_BANDS) {
      expect(t.minM).toBeGreaterThanOrEqual(CHART_MIN_WAVELENGTH_M)
      expect(t.maxM).toBeLessThanOrEqual(CHART_MAX_WAVELENGTH_M)
      expect(t.maxM).toBeGreaterThan(t.minM)
      expect(t.source.length).toBeGreaterThan(10)
    }
  })

  it('gives each telescope a share between 0 and 1, and Chandra and Planck almost none', () => {
    for (const t of TELESCOPE_BANDS) {
      const share = telescopeShareThroughOnGround(t.id)
      expect(share).toBeGreaterThanOrEqual(0)
      expect(share).toBeLessThanOrEqual(1)
    }
    expect(telescopeShareThroughOnGround('chandra')).toBe(0)
    expect(telescopeShareThroughOnGround('planck')).toBeLessThan(0.1)
  })

  it('puts the jump wavelength inside the telescope\'s range', () => {
    for (const t of TELESCOPE_BANDS) {
      const middle = telescopeMiddleWavelengthM(t.id)
      expect(middle).toBeGreaterThan(t.minM)
      expect(middle).toBeLessThan(t.maxM)
    }
  })
})

describe('Why go to space: the learner\'s guess', () => {
  const full: Guesses = {
    gamma: 'mostlyBlocked',
    xray: 'mostlyBlocked',
    ultraviolet: 'partly',
    visible: 'mostlyReaches',
    infrared: 'partly',
    microwave: 'mostlyReaches',
    radio: 'mostlyReaches',
  }

  it('is complete only when all seven bands have a guess', () => {
    expect(guessesComplete({})).toBe(false)
    expect(guessesComplete({ ...full, radio: undefined })).toBe(false)
    expect(guessesComplete(full)).toBe(true)
  })

  it('draws the guess in the lane of the choice, and nothing if there is no guess', () => {
    expect(VERDICT_LANES).toEqual(['mostlyReaches', 'partly', 'mostlyBlocked'])
    expect(guessMarkerLane(full, 'visible')).toBe(0)
    expect(guessMarkerLane(full, 'infrared')).toBe(1)
    expect(guessMarkerLane(full, 'xray')).toBe(2)
    expect(guessMarkerLane({}, 'visible')).toBeNull()
  })

  it('gives different markers for different guesses (a different guess, a visibly different mark)', () => {
    const lanes = new Set(VERDICT_LANES.map((v) => guessMarkerLane({ visible: v }, 'visible')))
    expect(lanes.size).toBe(3)
    expect(verdictLane('mostlyReaches')).not.toBe(verdictLane('mostlyBlocked'))
  })

  it('never changes any result: verdicts, shares, curve and telescope shares are the same whatever the guesses', () => {
    const snapshot = () => ({
      verdicts: BAND_IDS.map((id) => bandVerdict(id)),
      shares: BAND_IDS.map((id) => bandShareThrough(id)),
      curve: [...GROUND_OPACITY],
      telescopes: TELESCOPE_BANDS.map((t) => telescopeShareThroughOnGround(t.id)),
    })
    const before = snapshot()
    const guessesA: Guesses = { ...full }
    const guessesB: Guesses = {
      gamma: 'mostlyReaches',
      xray: 'mostlyReaches',
      ultraviolet: 'mostlyReaches',
      visible: 'mostlyBlocked',
      infrared: 'mostlyBlocked',
      microwave: 'mostlyBlocked',
      radio: 'mostlyBlocked',
    }
    // Make the markers for both sets of guesses, then recompute everything.
    for (const id of BAND_IDS) {
      guessMarkerLane(guessesA, id)
      guessMarkerLane(guessesB, id)
    }
    guessesComplete(guessesA)
    guessesComplete(guessesB)
    expect(snapshot()).toEqual(before)
  })
})

describe('Why go to space: which band a wavelength is in', () => {
  it('finds the band for a wavelength in the middle of each range', () => {
    expect(bandAtWavelength(0.01e-9)).toBe('gamma')
    expect(bandAtWavelength(1e-9)).toBe('xray')
    expect(bandAtWavelength(100e-9)).toBe('ultraviolet')
    expect(bandAtWavelength(550e-9)).toBe('visible')
    expect(bandAtWavelength(10e-6)).toBe('infrared')
    expect(bandAtWavelength(1e-3 * 0.3)).toBe('farInfrared')
    expect(bandAtWavelength(0.01)).toBe('microwave')
    expect(bandAtWavelength(50)).toBe('radio')
  })

  it('puts a boundary wavelength in the band that starts there, and returns null beyond 1 km', () => {
    expect(bandAtWavelength(380e-9)).toBe('visible')
    expect(bandAtWavelength(700e-9)).toBe('infrared')
    expect(bandAtWavelength(100e-6)).toBe('farInfrared')
    expect(bandAtWavelength(1e-3)).toBe('microwave')
    expect(bandAtWavelength(1)).toBe('radio')
    expect(bandAtWavelength(1e3)).toBe('radio')
    expect(bandAtWavelength(2e3)).toBeNull()
  })

  it('finds exactly one band for every wavelength on the chart', () => {
    for (let log = -10; log <= 3; log += 0.05) expect(bandAtWavelength(Math.pow(10, log))).not.toBeNull()
  })
})

describe('Why go to space: the results tables', () => {
  it('lists eight rows in axis order: the seven bands, with the far-infrared stretch between infrared and microwave', () => {
    const rows = resultRows()
    expect(rows.map((r) => r.id)).toEqual(['gamma', 'xray', 'ultraviolet', 'visible', 'infrared', 'farInfrared', 'microwave', 'radio'])
    expect(rows.filter((r) => r.guessed)).toHaveLength(7)
    expect(rows.find((r) => r.id === 'farInfrared')!.guessed).toBe(false)
  })

  it('takes each row’s share and verdict from the same functions as the pictures', () => {
    for (const row of resultRows()) {
      if (row.id === 'farInfrared') continue
      expect(row.verdict).toBe(bandVerdict(row.id))
      expect(row.share).toBe(row.id === 'gamma' ? null : bandShareThrough(row.id))
    }
    expect(resultRows().find((r) => r.id === 'gamma')!.fromSourceText).toBe(true)
  })

  it('shows the far-infrared stretch as blocked', () => {
    const stretch = resultRows().find((r) => r.id === 'farInfrared')!
    expect(stretch.share!).toBeLessThan(0.05)
    expect(stretch.verdict).toBe('mostlyBlocked')
  })

  it('works out the span of each band in steps of ten, as the worked calculation uses', () => {
    expect(bandSpanDecades('gamma')).toBeNull()
    expect(bandSpanDecades('infrared')!).toBeCloseTo(Math.log10(100 / 0.7), 6)
    expect(bandSpanDecades('visible')!).toBeCloseTo(Math.log10(700 / 380), 6)
    expect(bandSpanDecades('radio')!).toBeCloseTo(3, 9)
    // The share times the span is the length (in steps of ten) that gets through; it never exceeds the span.
    for (const id of ['xray', 'ultraviolet', 'visible', 'infrared', 'microwave', 'radio'] as const) expect(bandShareThrough(id) * bandSpanDecades(id)!).toBeLessThanOrEqual(bandSpanDecades(id)! + 1e-9)
  })

  it('measures how far each verdict is from the nearest line, and infrared is the closest', () => {
    expect(verdictMarginPoints('gamma')).toBeNull()
    const ids = ['xray', 'ultraviolet', 'visible', 'infrared', 'microwave', 'radio'] as const
    const margins = ids.map((id) => verdictMarginPoints(id)!)
    for (const m of margins) expect(m).toBeGreaterThan(10)
    expect(Math.min(...margins)).toBe(verdictMarginPoints('infrared'))
  })

  it('lists the eight telescopes in launch order with their ranges and shares, the same as telescopeShareThroughOnGround', () => {
    const rows = telescopeRows()
    expect(rows.map((r) => r.id)).toEqual(['hubble', 'chandra', 'planck', 'gaia', 'tess', 'webb', 'euclid', 'roman'])
    for (const r of rows) {
      expect(r.share).toBe(telescopeShareThroughOnGround(r.id))
      expect(r.maxM).toBeGreaterThan(r.minM)
    }
  })

  it('lists the guesses in axis order and carries the guess only, never the real verdict', () => {
    const guesses: Guesses = { gamma: 'partly', xray: 'mostlyReaches' }
    const lines = guessLines(guesses)
    expect(lines.map((l) => l.id)).toEqual(['gamma', 'xray', 'ultraviolet', 'visible', 'infrared', 'microwave', 'radio'])
    expect(lines[0].guess).toBe('partly')
    expect(lines[1].guess).toBe('mostlyReaches')
    expect(lines[2].guess).toBeNull()
    expect(Object.keys(lines[0]).sort()).toEqual(['guess', 'id', 'name'])
  })

  it('never changes with the guesses', () => {
    const before = JSON.stringify([resultRows(), telescopeRows()])
    guessLines({ gamma: 'mostlyReaches', radio: 'mostlyBlocked' })
    guessLines({})
    expect(JSON.stringify([resultRows(), telescopeRows()])).toBe(before)
  })
})

describe('Why go to space: marking the guesses (the tutor only)', () => {
  const perfect: Guesses = { gamma: 'mostlyBlocked', xray: 'mostlyBlocked', ultraviolet: 'mostlyBlocked', visible: 'mostlyReaches', infrared: 'partly', microwave: 'partly', radio: 'partly' }

  it('marks a guess as matched exactly when it is the real verdict', () => {
    const results = guessResults(perfect)
    expect(results.every((r) => r.matched)).toBe(true)
    expect(guessesMatchedCount(perfect)).toBe(7)
    expect(guessesMatchedCount({ ...perfect, visible: 'mostlyBlocked' })).toBe(6)
    expect(guessResults({ ...perfect, visible: 'mostlyBlocked' }).find((r) => r.id === 'visible')!.matched).toBe(false)
  })

  it('has no match for a missing guess and carries the real verdict for every band', () => {
    const results = guessResults({})
    expect(results.every((r) => !r.matched && r.guess === null)).toBe(true)
    expect(results.map((r) => r.real)).toEqual(LIGHT_BANDS.map((b) => bandVerdict(b.id)))
    expect(guessesMatchedCount({})).toBe(0)
  })

  it('counts from zero to seven and every wrong set differs from the right one', () => {
    const wrong: Guesses = Object.fromEntries(LIGHT_BANDS.map((b) => [b.id, bandVerdict(b.id) === 'partly' ? 'mostlyBlocked' : 'partly'])) as Guesses
    expect(guessesMatchedCount(wrong)).toBe(0)
  })
})

describe('Why go to space: Gaia, TESS and Euclid (sourced 2026-12-21)', () => {
  const range = (id: string) => {
    const t = TELESCOPE_BANDS.find((b) => b.id === id)!
    return [t.minM, t.maxM]
  }

  it('uses the ranges the mission pages give', () => {
    expect(range('gaia')[0]).toBeCloseTo(330e-9, 20)
    expect(range('gaia')[1]).toBeCloseTo(1050e-9, 20)
    expect(range('tess')[0]).toBeCloseTo(600e-9, 20)
    expect(range('tess')[1]).toBeCloseTo(1000e-9, 20)
    expect(range('euclid')[0]).toBeCloseTo(550e-9, 20)
    expect(range('euclid')[1]).toBeCloseTo(2000e-9, 20)
  })

  it('finds that most of what these three, and Roman, look at gets through to the ground', () => {
    expect(telescopeShareThroughOnGround('tess')).toBeGreaterThan(0.95)
    expect(telescopeShareThroughOnGround('gaia')).toBeGreaterThan(0.8)
    expect(telescopeShareThroughOnGround('euclid')).toBeGreaterThan(0.8)
  })
})

describe('Why go to space: the telescope facts', () => {
  it('has one entry for each telescope, in the same order as the ranges, each with a launch date, an orbit, a mirror, a status and a source', () => {
    expect(TELESCOPE_FACTS.map((f) => f.id)).toEqual(TELESCOPE_BANDS.map((t) => t.id))
    for (const f of TELESCOPE_FACTS) {
      for (const field of [f.launched, f.where, f.mirror, f.status, f.source]) expect(field.length).toBeGreaterThan(5)
    }
  })

  it('lists the telescopes in the order they were launched', () => {
    const years = TELESCOPE_FACTS.map((f) => Number(f.launched.match(/\d{4}/)![0]))
    expect(years).toEqual([1990, 1999, 2009, 2013, 2018, 2021, 2023, 2026])
    expect([...years].sort((a, b) => a - b)).toEqual(years)
  })

  it('states the facts the sources gave (a few spot checks)', () => {
    const facts = (id: string) => TELESCOPE_FACTS.find((f) => f.id === id)!
    expect(facts('hubble').launched).toBe('24 April 1990')
    expect(facts('webb').mirror).toContain('6.5 m')
    expect(facts('webb').status).toContain('MoM-z14')
    expect(facts('roman').launched).toBe('30 August 2026')
    expect(facts('gaia').status).toContain('27 March 2025')
    expect(facts('euclid').status).toContain('12 November 2026')
  })
})

describe('Why go to space: wavelength to frequency and energy', () => {
  it('gives about 545 THz and 2.25 eV for light of 550 nm', () => {
    expect(wavelengthToFrequencyHz(550e-9) / 1e12).toBeCloseTo(545.08, 1)
    expect(wavelengthToEnergyEV(550e-9)).toBeCloseTo(2.254, 3)
  })

  it('undoes the two conversions used for the telescope buttons', () => {
    expect(wavelengthToFrequencyHz(frequencyToWavelengthM(27e9))).toBeCloseTo(27e9, 0)
    expect(wavelengthToEnergyEV(energyToWavelengthM(0.2)) / 1000).toBeCloseTo(0.2, 9)
  })

  it('makes a shorter wavelength a higher frequency and a higher energy', () => {
    expect(wavelengthToFrequencyHz(1e-9)).toBeGreaterThan(wavelengthToFrequencyHz(1e-6))
    expect(wavelengthToEnergyEV(1e-9)).toBeGreaterThan(wavelengthToEnergyEV(1e-6))
  })
})

describe('the introduction\'s telescope and Lagrange-point tables', () => {
  it('lists the same eight telescopes as the facts, in launch order', () => {
    expect(TELESCOPE_INTRO_ROWS.map((r) => r.id)).toEqual(TELESCOPE_FACTS.map((f) => f.id))
  })

  it('puts five of the eight telescopes at L2, matching the facts', () => {
    expect(TELESCOPE_INTRO_ROWS.filter((r) => r.atL2)).toHaveLength(5)
    for (const row of TELESCOPE_INTRO_ROWS) {
      const fact = TELESCOPE_FACTS.find((f) => f.id === row.id)!
      expect(row.atL2).toBe(fact.where.includes('L2'))
    }
  })

  it('gives kinds of light in words only, with no number and no word about what the air does', () => {
    for (const row of TELESCOPE_INTRO_ROWS) {
      expect(row.looksAt).not.toMatch(/\d/)
      expect(row.looksAt).not.toMatch(/block|absorb|reach|ground|atmosphere|air/i)
    }
  })

  it('lists the five Lagrange points in order, each with a source line', () => {
    expect(LAGRANGE_POINTS.map((p) => p.id)).toEqual(['L1', 'L2', 'L3', 'L4', 'L5'])
    for (const p of LAGRANGE_POINTS) expect(p.source.length).toBeGreaterThan(0)
  })
})
