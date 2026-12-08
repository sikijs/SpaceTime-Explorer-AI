import { describe, it, expect } from 'vitest'
import {
  H0DN_PUBLISHED_TENSION,
  HUBBLE_TIMELINE,
  LADDER_LANDMARKS,
  DISTANCE_LADDER,
  ladderChain,
  ladderDistanceFromSlider,
  rungForDistance,
  combinedUncertainty,
  combinedUncertaintySteps,
  EARLY_MEASUREMENT,
  hubbleTensionCheckUp,
  hubbleTimeBillionYears,
  LATE_MEASUREMENTS,
  MEASUREMENTS,
  runTensionExperiment,
  sigmaBandOnLine,
  stretchedBar,
  stretchedBarsTouch,
  sigmaGuessBand,
  sigmaRange,
  stretchNeeded,
  tensionSigma,
  WEBB_CEPHEID_RESULT,
  WEBB_GUESS_SLOTS,
  webbGuessSlot,
  webbPanelPoint,
  webbEffect,
} from './hubbleTension'
import { hubbleTimeYears } from './bigBangExperiment'

// Tests for Cosmic Horizons Experiment 1 (docs/experiments/cosmic-horizons/01-hubble-tension.md, "Required Physics Tests").
// The numbers in the specification's table are written out here by hand, so a wrong formula in the module cannot make a test pass.

const planck = EARLY_MEASUREMENT
const byName = (name: string) => MEASUREMENTS.find((m) => m.name === name)!
const shoes = byName('SH0ES 2022')
const h0dn = byName('H0DN 2026')
const cchp = byName('CCHP 2024')

describe('table values (test 1)', () => {
  it('gives the tension of each nearby-universe measurement against Planck', () => {
    expect(tensionSigma(planck, shoes)).toBeCloseTo(4.89, 2)
    expect(tensionSigma(planck, h0dn)).toBeCloseTo(6.41, 2)
    expect(tensionSigma(planck, cchp)).toBeCloseTo(1.5, 2)
  })

  it('gives the Hubble times in billions of years', () => {
    expect(hubbleTimeBillionYears(67.4)).toBeCloseTo(14.51, 2)
    expect(hubbleTimeBillionYears(73.04)).toBeCloseTo(13.39, 2)
    expect(hubbleTimeBillionYears(73.5)).toBeCloseTo(13.3, 2)
    expect(hubbleTimeBillionYears(70.39)).toBeCloseTo(13.89, 2)
  })

  it('gives the gaps and combined uncertainties of the table', () => {
    expect(runTensionExperiment(shoes).gap).toBeCloseTo(5.64, 2)
    expect(runTensionExperiment(h0dn).gap).toBeCloseTo(6.1, 2)
    expect(runTensionExperiment(cchp).gap).toBeCloseTo(2.99, 2)
    expect(runTensionExperiment(shoes).combinedUncertainty).toBeCloseTo(1.15, 2)
    expect(runTensionExperiment(h0dn).combinedUncertainty).toBeCloseTo(0.95, 2)
    expect(runTensionExperiment(cchp).combinedUncertainty).toBeCloseTo(2.0, 2)
  })
})

describe('combined uncertainty (test 2)', () => {
  it('is the square root of the sum of squares', () => {
    expect(combinedUncertainty(0.5, 1.04)).toBeCloseTo(1.154, 3)
    expect(combinedUncertainty(3, 4)).toBe(5)
  })

  it('reproduces CCHP total of 1.22, 1.33 and 0.70 in quadrature', () => {
    expect(Math.sqrt(1.22 ** 2 + 1.33 ** 2 + 0.7 ** 2)).toBeCloseTo(1.94, 2)
    expect(cchp.uncertainty).toBeCloseTo(1.94, 2)
  })
})

describe('symmetry and zero (tests 3 and 4)', () => {
  it('has the same tension of A against B as of B against A', () => {
    for (const a of MEASUREMENTS) {
      for (const b of MEASUREMENTS) {
        expect(tensionSigma(a, b)).toBeCloseTo(tensionSigma(b, a), 12)
      }
    }
  })

  it('gives 0 sigma for a measurement against itself', () => {
    for (const m of MEASUREMENTS) {
      expect(tensionSigma(m, m)).toBe(0)
    }
  })
})

describe('stretching the error bars (tests 5 and 6)', () => {
  it('divides the tension by the stretch', () => {
    for (const late of LATE_MEASUREMENTS) {
      const base = tensionSigma(planck, late)
      for (const k of [1, 1.5, 2, 3, 5]) {
        expect(tensionSigma(planck, late, k)).toBeCloseTo(base / k, 10)
      }
    }
  })

  it('gives the stretches of the table: SH0ES 1.63, 2.44, 4.89 and H0DN 2.14, 3.20', () => {
    expect(stretchNeeded(planck, shoes, 3)).toBeCloseTo(1.63, 2)
    expect(stretchNeeded(planck, shoes, 2)).toBeCloseTo(2.44, 2)
    expect(stretchNeeded(planck, shoes, 1)).toBeCloseTo(4.89, 2)
    expect(stretchNeeded(planck, h0dn, 3)).toBeCloseTo(2.14, 2)
    expect(stretchNeeded(planck, h0dn, 2)).toBeCloseTo(3.2, 2)
  })

  it('returns the target when the needed stretch is applied', () => {
    for (const late of [shoes, h0dn]) {
      for (const target of [1, 2, 3, 4]) {
        expect(tensionSigma(planck, late, stretchNeeded(planck, late, target))).toBeCloseTo(target, 10)
      }
    }
  })
})

describe('monotonic (test 7)', () => {
  const at = (value: number, uncertainty: number) => ({ name: 'x', side: 'late' as const, value, uncertainty, source: '' })

  it('rises with a larger gap at the same uncertainties', () => {
    expect(tensionSigma(planck, at(72, 1))).toBeGreaterThan(tensionSigma(planck, at(71, 1)))
  })

  it('falls with larger uncertainties at the same gap', () => {
    expect(tensionSigma(planck, at(72, 2))).toBeLessThan(tensionSigma(planck, at(72, 1)))
  })
})

describe('Hubble time (test 8)', () => {
  it('falls as H0 rises', () => {
    expect(hubbleTimeBillionYears(73)).toBeLessThan(hubbleTimeBillionYears(67))
  })

  it('equals Cosmology Experiment 2 at H0 = 70', () => {
    expect(hubbleTimeBillionYears(70)).toBeCloseTo(hubbleTimeYears() / 1e9, 10)
  })
})

describe('the module data (test 9)', () => {
  it('has exactly one early measurement, Planck, and the three nearby-universe ones', () => {
    expect(MEASUREMENTS.filter((m) => m.side === 'early').map((m) => m.name)).toEqual(['Planck 2018'])
    expect(LATE_MEASUREMENTS.map((m) => m.name)).toEqual(['SH0ES 2022', 'H0DN 2026', 'CCHP 2024'])
  })

  it('has positive values and uncertainties, and a source for each', () => {
    for (const m of MEASUREMENTS) {
      expect(m.value).toBeGreaterThan(0)
      expect(m.uncertainty).toBeGreaterThan(0)
      expect(m.source.length).toBeGreaterThan(0)
    }
  })
})

describe('the between result (test 10)', () => {
  it('puts CCHP below 2 sigma from both SH0ES and H0DN', () => {
    expect(tensionSigma(cchp, shoes)).toBeCloseTo(1.21, 2)
    expect(tensionSigma(cchp, h0dn)).toBeCloseTo(1.48, 2)
    expect(tensionSigma(cchp, shoes)).toBeLessThan(2)
    expect(tensionSigma(cchp, h0dn)).toBeLessThan(2)
  })

  it('puts CCHP between Planck and the other two', () => {
    expect(cchp.value).toBeGreaterThan(planck.value)
    expect(cchp.value).toBeLessThan(shoes.value)
  })
})

describe('result record (test 11)', () => {
  it('matches the individual functions', () => {
    const result = runTensionExperiment(shoes, 2)
    expect(result.early).toBe(planck)
    expect(result.late).toBe(shoes)
    expect(result.stretch).toBe(2)
    expect(result.tension).toBeCloseTo(tensionSigma(planck, shoes, 2), 12)
    expect(result.combinedUncertainty).toBeCloseTo(combinedUncertainty(1, 2.08), 12)
    expect(result.earlyHubbleTimeBillionYears).toBeCloseTo(hubbleTimeBillionYears(67.4), 12)
    expect(result.lateHubbleTimeBillionYears).toBeCloseTo(hubbleTimeBillionYears(73.04), 12)
  })

  it('lists every other nearby-universe measurement, and not the chosen one', () => {
    const result = runTensionExperiment(shoes, 3)
    expect(result.otherLateTensions.map((o) => o.measurement.name)).toEqual(['H0DN 2026', 'CCHP 2024'])
    for (const o of result.otherLateTensions) {
      expect(o.tension).toBeCloseTo(tensionSigma(planck, o.measurement, 3), 12)
    }
  })
})

describe('out-of-range inputs (test 12)', () => {
  const at = (uncertainty: number) => ({ name: 'x', side: 'late' as const, value: 70, uncertainty, source: '' })

  it('throws RangeError for a non-positive uncertainty', () => {
    expect(() => combinedUncertainty(0, 1)).toThrow(RangeError)
    expect(() => combinedUncertainty(1, -1)).toThrow(RangeError)
    expect(() => tensionSigma(planck, at(0))).toThrow(RangeError)
  })

  it('throws RangeError for a non-positive Hubble constant', () => {
    expect(() => hubbleTimeBillionYears(0)).toThrow(RangeError)
    expect(() => hubbleTimeBillionYears(-70)).toThrow(RangeError)
  })

  it('throws RangeError for a stretch below 1', () => {
    expect(() => tensionSigma(planck, shoes, 0.5)).toThrow(RangeError)
    expect(() => runTensionExperiment(shoes, 0.9)).toThrow(RangeError)
  })

  it('throws RangeError for a non-positive target sigma', () => {
    expect(() => stretchNeeded(planck, shoes, 0)).toThrow(RangeError)
    expect(() => stretchNeeded(planck, shoes, -1)).toThrow(RangeError)
  })
})

describe('the prediction answers (tutor marking)', () => {
  it('puts each tension of the table in the range the specification names', () => {
    expect(sigmaRange(tensionSigma(planck, shoes))).toBe('fourToSix')
    expect(sigmaRange(tensionSigma(planck, h0dn))).toBe('over6')
    expect(sigmaRange(tensionSigma(planck, cchp))).toBe('under2')
  })

  it('puts the boundaries in exactly one range: 2 and 4 and 6 belong to the lower range of the pair, and 0 to under 2', () => {
    expect(sigmaRange(0)).toBe('under2')
    expect(sigmaRange(1.999)).toBe('under2')
    expect(sigmaRange(2)).toBe('twoToFour')
    expect(sigmaRange(4)).toBe('twoToFour')
    expect(sigmaRange(4.001)).toBe('fourToSix')
    expect(sigmaRange(6)).toBe('fourToSix')
    expect(sigmaRange(6.001)).toBe('over6')
  })

  it('throws RangeError for a negative tension', () => {
    expect(() => sigmaRange(-1)).toThrow(RangeError)
  })

  it('records the Webb result as written in the source: -0.01 +/- 0.03 magnitudes, crowding rejected at 8.2 sigma, so about the same', () => {
    expect(WEBB_CEPHEID_RESULT.differenceMagnitudes).toBe(-0.01)
    expect(WEBB_CEPHEID_RESULT.uncertaintyMagnitudes).toBe(0.03)
    expect(WEBB_CEPHEID_RESULT.crowdingRejectedAtSigma).toBe(8.2)
    expect(webbEffect()).toBe('same')
  })
})

// Audit update: numbers for the guess marks and the check-up. Expected values are written out by hand.
describe('guess marks and check-up (audit update)', () => {
  it('gives each Prediction 1 range its band in sigma, and the last has no upper end', () => {
    expect(sigmaGuessBand('under2')).toEqual({ lo: 0, hi: 2 })
    expect(sigmaGuessBand('twoToFour')).toEqual({ lo: 2, hi: 4 })
    expect(sigmaGuessBand('fourToSix')).toEqual({ lo: 4, hi: 6 })
    expect(sigmaGuessBand('over6')).toEqual({ lo: 6, hi: null })
  })

  it('bands join end to end, so the ranges do not overlap or leave a gap', () => {
    expect(sigmaGuessBand('under2').hi).toBe(sigmaGuessBand('twoToFour').lo)
    expect(sigmaGuessBand('twoToFour').hi).toBe(sigmaGuessBand('fourToSix').lo)
    expect(sigmaGuessBand('fourToSix').hi).toBe(sigmaGuessBand('over6').lo)
  })

  it('turns a band into km/s/Mpc along the gap: one sigma is one combined give-or-take', () => {
    // SH0ES against Planck: combined = sqrt(0.5^2 + 1.04^2) = sqrt(1.3316) = 1.15400...
    const combined = Math.sqrt(0.25 + 1.0816)
    const band = sigmaBandOnLine('twoToFour', combined)
    expect(band.from).toBeCloseTo(2.308, 3)
    expect(band.to).toBeCloseTo(4.616, 3)
    expect(sigmaBandOnLine('over6', combined).to).toBeNull()
    expect(sigmaBandOnLine('over6', combined).from).toBeCloseTo(6.924, 3)
  })

  it('a different guess gives a different band', () => {
    const c = 1.154
    expect(sigmaBandOnLine('under2', c).from).not.toBe(sigmaBandOnLine('fourToSix', c).from)
  })

  it('refuses a combined give-or-take that is not positive', () => {
    expect(() => sigmaBandOnLine('under2', 0)).toThrow(RangeError)
  })

  it('draws the Webb panel point at -0.01 with a bar from -0.04 to 0.02', () => {
    const p = webbPanelPoint()
    expect(p.value).toBe(-0.01)
    expect(p.low).toBeCloseTo(-0.04, 10)
    expect(p.high).toBeCloseTo(0.02, 10)
  })

  it('puts each Webb guess in its own marker slot, left to right: lower, about the same, higher', () => {
    expect(WEBB_GUESS_SLOTS).toEqual(['lower', 'same', 'higher'])
    expect(webbGuessSlot('lower')).toBe(0)
    expect(webbGuessSlot('same')).toBe(1)
    expect(webbGuessSlot('higher')).toBe(2)
  })

  it('the check-up has four rows with the expected and found numbers', () => {
    const rows = hubbleTensionCheckUp()
    expect(rows).toHaveLength(4)
    expect(rows[0]).toMatchObject({ expected: 67.4, found: 67.4, reading: 'the same' })
    expect(rows[1]).toMatchObject({ expected: 73.04, found: 73.04, reading: 'the same' })
    // 5.64 / 1.15400 = 4.8876, which rounds to 4.89, less than the 5 the SH0ES paper quotes
    expect(rows[2].expected).toBe(5)
    expect(rows[2].found).toBeCloseTo(4.89, 2)
    expect(rows[2].reading).toBe('less')
    expect(rows[3]).toMatchObject({ expected: 0, found: -0.01, reading: 'smaller than its own uncertainty' })
  })

  it('the check-up sigma equals the module sigma, and is the same whatever trial stretch the page shows', () => {
    expect(hubbleTensionCheckUp()[2].found).toBe(tensionSigma(planck, shoes))
    expect(hubbleTensionCheckUp()).toEqual(hubbleTensionCheckUp())
  })

  it('the other two nearby sigmas written in Draft 2 are right: H0DN 6.41 and CCHP 1.50', () => {
    expect(tensionSigma(planck, h0dn)).toBeCloseTo(6.41, 2)
    expect(tensionSigma(planck, cchp)).toBeCloseTo(1.5, 2)
  })

  it('the Hubble times in Draft 2 are right: 14.51 for Planck, 13.39 for SH0ES, a difference of 1.12', () => {
    const a = hubbleTimeBillionYears(planck.value)
    const b = hubbleTimeBillionYears(shoes.value)
    expect(a).toBeCloseTo(14.51, 2)
    expect(b).toBeCloseTo(13.39, 2)
    expect(a - b).toBeCloseTo(1.12, 2)
  })

  it('shows the working of the combined give-or-take: 0.5 squared 0.25, 1.04 squared 1.0816, sum 1.3316, root 1.154', () => {
    const w = combinedUncertaintySteps(0.5, 1.04)
    expect(w.aSquared).toBeCloseTo(0.25, 10)
    expect(w.bSquared).toBeCloseTo(1.0816, 10)
    expect(w.sum).toBeCloseTo(1.3316, 10)
    expect(w.combined).toBeCloseTo(1.154, 3)
    expect(w.combined).toBe(combinedUncertainty(0.5, 1.04))
  })

  it('stretches an error bar about its best value: SH0ES 73.04 +/- 1.04 at x2 runs from 70.96 to 75.12', () => {
    const b = stretchedBar(shoes, 2)
    expect(b.value).toBe(73.04)
    expect(b.uncertainty).toBeCloseTo(2.08, 10)
    expect(b.low).toBeCloseTo(70.96, 10)
    expect(b.high).toBeCloseTo(75.12, 10)
    expect(stretchedBar(shoes, 1).low).toBeCloseTo(72, 10)
    expect(() => stretchedBar(shoes, 0.5)).toThrow(RangeError)
  })

  it('says when the stretched bars touch: SH0ES and Planck do not at x1, still do not at x3, and do at x5', () => {
    // x1: 72.00 vs 67.9 apart. x3: SH0ES low 73.04-3.12=69.92, Planck high 67.4+1.5=68.9: apart. x5: SH0ES low 73.04-5.2=67.84, Planck high 67.4+2.5=69.9: touch.
    expect(stretchedBarsTouch(planck, shoes, 1)).toBe(false)
    expect(stretchedBarsTouch(planck, shoes, 3)).toBe(false)
    expect(stretchedBarsTouch(planck, shoes, 5)).toBe(true)
    // the trial stretch never moves a best value, and the order of the two does not matter
    expect(stretchedBarsTouch(shoes, planck, 5)).toBe(true)
  })
})

describe('the distance ladder (NASA 2016 illustration, 3 steps)', () => {
  it('has the three steps and the ranges written on the picture', () => {
    expect(DISTANCE_LADDER.map((r) => [r.id, r.fromLightYears, r.toLightYears])).toEqual([
      ['parallax', 0, 10_000],
      ['cepheids', 10_000, 100_000_000],
      ['supernovae', 100_000_000, 1_000_000_000],
    ])
  })

  it('puts a distance on the right rung, with each lower end included and each upper end excluded', () => {
    expect(rungForDistance(1_000)?.id).toBe('parallax')
    expect(rungForDistance(9_999)?.id).toBe('parallax')
    expect(rungForDistance(10_000)?.id).toBe('cepheids')
    expect(rungForDistance(56_000_000)?.id).toBe('cepheids') // M100, about 56 million light-years (NASA StarChild)
    expect(rungForDistance(72_000_000)?.id).toBe('cepheids') // NGC 5584, 72 million (NASA, 2023)
    expect(rungForDistance(100_000_000)?.id).toBe('supernovae')
    expect(rungForDistance(130_000_000)?.id).toBe('supernovae') // NGC 5468, 130 million (NASA, 2024)
    expect(rungForDistance(1_000_000_000)?.id).toBe('supernovae') // the last rung includes its upper end
  })

  it('says a distance beyond the drawn ladder, or a nonsense one, is on no rung', () => {
    expect(rungForDistance(1_000_000_001)).toBeNull()
    expect(rungForDistance(-1)).toBeNull()
    expect(rungForDistance(Number.NaN)).toBeNull()
  })

  it('maps a slider from 1 thousand to 1 billion light-years in equal powers of ten', () => {
    expect(ladderDistanceFromSlider(0)).toBeCloseTo(1_000, 6)
    expect(ladderDistanceFromSlider(1)).toBeCloseTo(1_000_000_000, 0)
    expect(ladderDistanceFromSlider(0.5)).toBeCloseTo(1_000_000, 3) // halfway in powers of ten is 1 million
    expect(() => ladderDistanceFromSlider(1.1)).toThrow(RangeError)
    expect(() => ladderDistanceFromSlider(-0.1)).toThrow(RangeError)
  })

  it('lists the rungs a distance depends on, from its own rung down to parallax', () => {
    expect(ladderChain(5_000).map((r) => r.id)).toEqual(['parallax'])
    expect(ladderChain(50_000_000).map((r) => r.id)).toEqual(['cepheids', 'parallax'])
    expect(ladderChain(500_000_000).map((r) => r.id)).toEqual(['supernovae', 'cepheids', 'parallax'])
    expect(ladderChain(2_000_000_000)).toEqual([])
  })
})

describe('the field guide numbers (re-audit step 3)', () => {
  it('records the community report\'s own two tensions and keeps them apart from this page\'s sigma against Planck alone', () => {
    expect(H0DN_PUBLISHED_TENSION.flatLcdmWithCmb).toBe(7.1)
    expect(H0DN_PUBLISHED_TENSION.withBbnAndBao).toBe(5.0)
    const h0dn = MEASUREMENTS.find((m) => m.name === 'H0DN 2026')!
    // 73.50 - 67.4 = 6.10; sqrt(0.5^2 + 0.81^2) = 0.9519; sigma = 6.41, which is neither published figure
    expect(tensionSigma(EARLY_MEASUREMENT, h0dn)).toBeCloseTo(6.41, 2)
  })

  it('puts the real landmark distances on the rungs the pages imply', () => {
    const rung = (name: string) => rungForDistance(LADDER_LANDMARKS.find((l) => l.name.startsWith(name))!.lightYears)?.id
    expect(rung('The galaxy M100')).toBe('cepheids')
    expect(rung('NGC 4526')).toBe('cepheids')
    expect(rung('NGC 5584')).toBe('cepheids')
    expect(rung('NGC 5468')).toBe('supernovae')
  })

  it('lists the timeline oldest first, and every measurement it names exists with its value', () => {
    const keys = HUBBLE_TIMELINE.map((e) => e.year * 100 + e.month)
    expect(keys).toEqual([...keys].sort((a, b) => a - b))
    expect(HUBBLE_TIMELINE).toHaveLength(9)
    const named = HUBBLE_TIMELINE.filter((e) => e.measurement)
    expect(named.map((e) => e.measurement)).toEqual(['Planck 2018', 'SH0ES 2022', 'CCHP 2024', 'H0DN 2026'])
    for (const e of named) expect(MEASUREMENTS.some((m) => m.name === e.measurement)).toBe(true)
    for (const e of HUBBLE_TIMELINE) expect(e.source.length).toBeGreaterThan(0)
  })
})
