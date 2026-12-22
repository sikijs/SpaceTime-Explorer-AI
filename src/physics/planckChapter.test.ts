import { describe, it, expect } from 'vitest'
import {
  AFTERGLOW_K,
  BOLTZMANN_J_K,
  COOLING_STAGES,
  DETECTOR_CHOICES,
  detectorGuessK,
  ESA_AFTERGLOW_K,
  fluctuationMicroK,
  frequencyGHzFromMm,
  HFI_DETECTOR_K,
  HFI_RANGE_MM,
  hcOverK,
  LAMBDA_REDSHIFT,
  LFI_RANGE_MM,
  markGuesses,
  nearestChoiceId,
  PERSON_K,
  peakWavelengthMm,
  PLANCK_H_J_S,
  planckBandPlace,
  planckNumbers,
  relativeGlow,
  relativeGlowAtPeak,
  RELEASE_K,
  SKY_CHOICES,
  skyGuessK,
  stretchFactor,
  temperatureFromPeakMm,
  timesColderThanSky,
  WIEN_B_M_K,
  compareValues,
  PLANCK_TECH,
  planckExponent,
  stageGlowRows,
  GLOW_JUMPS,
  GLOW_SLIDER_K,
  DETECTOR_SLIDER_K,
  PART_TWO_DEFAULTS,
  glowReadout,
  detectorReadout,
  relativeSpectrum,
  peakFrequencyPerFrequencyGHz,
  checkUp,
  differsLessThan,
  peakInHfi,
  trialComparison,
  FIXSEN_K,
  HFI_COOLDOWN_MONTHS,
} from './planckChapter'

describe('constants as sourced', () => {
  it('uses the exact NIST values and the page figures', () => {
    expect(WIEN_B_M_K).toBe(2.897771955e-3)
    expect(PLANCK_H_J_S).toBe(6.62607015e-34)
    expect(BOLTZMANN_J_K).toBe(1.380649e-23)
    expect(AFTERGLOW_K).toBe(2.725)
    expect(ESA_AFTERGLOW_K).toBe(2.726)
    expect(RELEASE_K).toBe(3000)
    expect(LAMBDA_REDSHIFT).toBe(1100)
    expect(LFI_RANGE_MM).toEqual({ min: 3.9, max: 11.1 })
    expect(HFI_RANGE_MM).toEqual({ min: 0.3, max: 3.6 })
    expect(HFI_DETECTOR_K).toBe(0.1)
  })
  it('works hc/k out from the two exact constants (0.014388 m K)', () => {
    expect(hcOverK()).toBeCloseTo(0.014388, 5)
  })
  it('lists the cooling stages warm to cold, ending at the detectors', () => {
    expect(COOLING_STAGES.map((s) => s.kelvin)).toEqual([300, 50, 20, 4, 0.1])
  })
})

describe("Wien's law", () => {
  it('gives 1.063 mm for the afterglow, 0.966 micrometres for 3,000 K and 9.3 micrometres for a person', () => {
    expect(peakWavelengthMm(2.725)).toBeCloseTo(1.0634, 3)
    expect(peakWavelengthMm(3000) * 1000).toBeCloseTo(0.9659, 3)
    expect(peakWavelengthMm(PERSON_K) * 1000).toBeCloseTo(9.347, 2)
  })
  it('halves the wavelength when the temperature doubles', () => {
    expect(peakWavelengthMm(10) / peakWavelengthMm(20)).toBeCloseTo(2, 12)
  })
  it('round-trips between temperature and peak wavelength', () => {
    for (const t of [0.1, 2.725, 310, 3000]) expect(temperatureFromPeakMm(peakWavelengthMm(t))).toBeCloseTo(t, 9)
  })
  it('turns a wavelength into a frequency (1.063 mm is about 282 GHz)', () => {
    expect(frequencyGHzFromMm(peakWavelengthMm(2.725))).toBeCloseTo(281.9, 0)
    expect(frequencyGHzFromMm(1)).toBeCloseTo(299.79, 1)
  })
})

describe("where a wavelength falls against Planck's instruments", () => {
  it("puts the afterglow's peak inside HFI's range", () => {
    expect(planckBandPlace(peakWavelengthMm(AFTERGLOW_K))).toBe('hfi')
  })
  it('puts 5 mm inside LFI, 20 mm beyond it, 0.1 mm below HFI and 3.75 mm in the gap', () => {
    expect(planckBandPlace(5)).toBe('lfi')
    expect(planckBandPlace(20)).toBe('longer')
    expect(planckBandPlace(0.1)).toBe('shorter')
    expect(planckBandPlace(3.75)).toBe('between')
  })
  it('counts the edges as inside', () => {
    expect(planckBandPlace(0.3)).toBe('hfi')
    expect(planckBandPlace(3.6)).toBe('hfi')
    expect(planckBandPlace(3.9)).toBe('lfi')
    expect(planckBandPlace(11.1)).toBe('lfi')
  })
})

describe('the stretching', () => {
  it('is about 1,101, which fits LAMBDA\'s z of about 1,100', () => {
    expect(stretchFactor()).toBeCloseTo(1100.9, 0)
    expect(Math.abs(stretchFactor() - 1 - LAMBDA_REDSHIFT)).toBeLessThan(1.5)
  })
  it("agrees with Wien's law by the second route: the released glow's peak times the stretch is the afterglow's peak", () => {
    const releasePeakMm = peakWavelengthMm(RELEASE_K)
    expect(releasePeakMm * stretchFactor()).toBeCloseTo(peakWavelengthMm(AFTERGLOW_K), 12)
  })
})

describe("the detector's own glow (Planck's law, an illustration)", () => {
  it('is 1 when the body and the sky have the same temperature', () => {
    expect(relativeGlowAtPeak(AFTERGLOW_K)).toBeCloseTo(1, 12)
  })
  it('is far above 1 at 300 K, falls steadily as the body gets colder, and is never negative', () => {
    expect(relativeGlowAtPeak(300)).toBeGreaterThan(1000)
    let last = Infinity
    for (const t of [300, 50, 20, 4, 1, 0.1, 0.05]) {
      const g = relativeGlowAtPeak(t)
      expect(g).toBeGreaterThanOrEqual(0)
      expect(g).toBeLessThan(last)
      last = g
    }
  })
  it('gives the stage figures that the page works from: about 3,000, 150 and 5 times the sky at 300 K, 20 K and 4 K', () => {
    expect(relativeGlowAtPeak(300)).toBeGreaterThan(2500)
    expect(relativeGlowAtPeak(300)).toBeLessThan(3500)
    expect(relativeGlowAtPeak(20)).toBeGreaterThan(100)
    expect(relativeGlowAtPeak(20)).toBeLessThan(200)
    expect(relativeGlowAtPeak(4)).toBeGreaterThan(3)
    expect(relativeGlowAtPeak(4)).toBeLessThan(8)
  })
  it('is essentially nothing at 0.1 K (below 1e-30 of the sky)', () => {
    expect(relativeGlowAtPeak(HFI_DETECTOR_K)).toBeLessThan(1e-30)
  })
  it('follows the temperature on the Rayleigh-Jeans side (a long wavelength: the ratio is close to the temperature ratio)', () => {
    expect(relativeGlow(10, 1000)).toBeCloseTo(10 / AFTERGLOW_K, 1)
  })
  it('says how many times colder a detector is than the sky (about 27)', () => {
    expect(timesColderThanSky(0.1)).toBeCloseTo(27.25, 10)
  })
})

describe('the tiny differences', () => {
  it('is 27 micro-kelvin for one part in 100,000 of 2.725 K', () => {
    expect(fluctuationMicroK()).toBeCloseTo(27.25, 10)
    expect(fluctuationMicroK(2.725, 1000)).toBeCloseTo(2725, 6)
  })
})

describe('the guesses', () => {
  it('picks the nearest choice on a log scale for the real values', () => {
    expect(nearestChoiceId(SKY_CHOICES, 2.725)).toBe('s3')
    expect(nearestChoiceId(DETECTOR_CHOICES, 0.1)).toBe('d0_1')
    expect(nearestChoiceId(SKY_CHOICES, 0.9)).toBe('s0_3')
  })
  it('has the six choices each, in order', () => {
    expect(SKY_CHOICES.map((c) => c.factor)).toEqual([0.03, 0.3, 3, 30, 300, 3000])
    expect(DETECTOR_CHOICES.map((c) => c.factor)).toEqual([0.01, 0.1, 1, 10, 100, 300])
  })
  it('puts a different guess at a different place, and leaves the real marks where they are', () => {
    const skyPlaces = SKY_CHOICES.map((c) => skyGuessK(c.id))
    const detPlaces = DETECTOR_CHOICES.map((c) => detectorGuessK(c.id))
    expect(new Set(skyPlaces).size).toBe(SKY_CHOICES.length)
    expect(new Set(detPlaces).size).toBe(DETECTOR_CHOICES.length)
    const before = planckNumbers()
    markGuesses('s300', 'd10')
    expect(planckNumbers()).toEqual(before)
  })
  it('marks each guess against the nearest choice and nothing is marked without a guess', () => {
    const right = markGuesses('s3', 'd0_1')
    expect(right.sky.matched).toBe(true)
    expect(right.detector.matched).toBe(true)
    const wrong = markGuesses('s3000', 'd300')
    expect(wrong.sky.matched).toBe(false)
    expect(wrong.detector.matched).toBe(false)
    const none = markGuesses(null, null)
    expect(none.sky.matched).toBe(false)
    expect(none.sky.answer).toBe('s3')
    expect(none.detector.answer).toBe('d0_1')
  })
})

describe('the real numbers for the pictures', () => {
  it('collects them from the model', () => {
    const n = planckNumbers()
    expect(n.afterglowK).toBe(2.725)
    expect(n.peakWavelengthMm).toBeCloseTo(1.0634, 3)
    expect(n.peakFrequencyGHz).toBeCloseTo(281.9, 0)
    expect(n.peakBandPlace).toBe('hfi')
    expect(n.releasePeakMicrometres).toBeCloseTo(0.966, 3)
    expect(n.stretch).toBeCloseTo(1100.9, 0)
    expect(n.detectorK).toBe(0.1)
    expect(n.detectorTimesColder).toBeCloseTo(27.25, 10)
    expect(n.fluctuationMicroK).toBeCloseTo(27.25, 10)
    expect(n.skyChoice).toBe('s3')
    expect(n.detectorChoice).toBe('d0_1')
  })
  it('compares two numbers with the shared words, no cut-off', () => {
    expect(compareValues(2.725, 2.725)).toBe('the same')
    expect(compareValues(2.726, 2.725)).toBe('more')
    expect(compareValues(0.1, 2.725)).toBe('less')
  })
})

describe("Planck's technical facts (for the introduction)", () => {
  it('are stated as the pages state them', () => {
    const t = PLANCK_TECH
    expect(t.launchDate).toBe('14 May 2009')
    expect(t.distanceToL2MillionKm).toBe(1.5)
    expect(t.orbitAmplitudeKm).toBe(400_000)
    expect(t.primaryMirrorM).toEqual({ long: 1.9, short: 1.5 })
    expect(t.lfi.receivers).toBe(22)
    expect(t.hfi.bolometers).toBe(52)
    expect(t.lfi.bandsGHz.length + t.hfi.bandsGHz.length).toBe(9)
    expect(t.surveysBothInstruments).toBe(5)
    expect(t.finalCommand).toBe('23 October 2013')
  })
  it("agrees with the module's own instrument ranges, and the band centres fall inside them", () => {
    expect(PLANCK_TECH.lfi.fromMm).toBe(LFI_RANGE_MM.max)
    expect(PLANCK_TECH.lfi.toMm).toBe(LFI_RANGE_MM.min)
    expect(PLANCK_TECH.hfi.fromMm).toBe(HFI_RANGE_MM.max)
    expect(PLANCK_TECH.hfi.toMm).toBe(HFI_RANGE_MM.min)
    for (const f of PLANCK_TECH.lfi.bandsGHz) expect(f >= PLANCK_TECH.lfi.fromGHz && f <= PLANCK_TECH.lfi.toGHz).toBe(true)
    for (const f of PLANCK_TECH.hfi.bandsGHz) expect(f >= PLANCK_TECH.hfi.fromGHz && f <= PLANCK_TECH.hfi.toGHz).toBe(true)
  })
  it('gives neither answer: no number equal to the afterglow\'s temperature or wavelength, the release temperature, or any cooling stage, and no temperature in words', () => {
    const values: (string | number)[] = []
    const walk = (x: unknown): void => {
      if (typeof x === 'string' || typeof x === 'number') values.push(x)
      else if (Array.isArray(x)) x.forEach(walk)
      else if (x && typeof x === 'object') Object.values(x).forEach(walk)
    }
    walk(PLANCK_TECH)
    for (const banned of [2.7, 2.725, 2.726, 1.06, 1.063, 3000, 0.1, 300]) expect(values).not.toContain(banned)
    expect(values.filter((v) => typeof v === 'string').join(' ')).not.toMatch(/kelvin|temperature/i)
  })
})

describe("the stages' glow (for Picture 2)", () => {
  it('lists the five stages warm to cold, each with its glow as a multiple of the sky’s, falling as the stage gets colder', () => {
    const rows = stageGlowRows()
    expect(rows.map((r) => r.kelvin)).toEqual([300, 50, 20, 4, 0.1])
    for (let i = 1; i < rows.length; i++) expect(rows[i].times).toBeLessThan(rows[i - 1].times)
    expect(rows[0].times).toBeGreaterThan(1000)
    expect(rows[4].times).toBeLessThan(1e-30)
    expect(rows[4].times).toBeGreaterThan(0)
  })
  it('agrees with the exponent form worked by hand: (e^x_sky - 1) / (e^x_body - 1)', () => {
    const peak = peakWavelengthMm(AFTERGLOW_K)
    const byHand = (k: number) => Math.expm1(planckExponent(AFTERGLOW_K, peak)) / Math.expm1(planckExponent(k, peak))
    for (const r of stageGlowRows().slice(0, 4)) expect(r.times / byHand(r.kelvin)).toBeCloseTo(1, 9)
    expect(planckExponent(AFTERGLOW_K, peak)).toBeCloseTo(4.97, 1)
  })
  it('gives every stage a short name', () => {
    for (const r of stageGlowRows()) expect(r.short.length).toBeGreaterThan(2)
  })
})

describe('Part 2: the learner\'s trial values', () => {
  it('starts on the same glow and the same detector as the pictures, inside the slider ranges', () => {
    expect(PART_TWO_DEFAULTS).toEqual({ glowK: 2.725, detectorK: 0.1 })
    expect(PART_TWO_DEFAULTS.glowK >= GLOW_SLIDER_K.min && PART_TWO_DEFAULTS.glowK <= GLOW_SLIDER_K.max).toBe(true)
    expect(PART_TWO_DEFAULTS.detectorK >= DETECTOR_SLIDER_K.min && PART_TWO_DEFAULTS.detectorK <= DETECTOR_SLIDER_K.max).toBe(true)
    for (const j of GLOW_JUMPS) expect(j.kelvin >= GLOW_SLIDER_K.min && j.kelvin <= GLOW_SLIDER_K.max).toBe(true)
    expect(GLOW_JUMPS.map((j) => j.kelvin)).toEqual([2.725, 3000, 310])
  })
  it('reads out a glow temperature: its brightest wavelength and frequency, and where Planck covers it', () => {
    const a = glowReadout(2.725)
    expect(a.peakWavelengthMm).toBeCloseTo(1.0634, 3)
    expect(a.peakFrequencyGHz).toBeCloseTo(281.9, 0)
    expect(a.place).toBe('hfi')
    expect(glowReadout(3000).place).toBe('shorter')
    expect(glowReadout(310).place).toBe('shorter')
    expect(glowReadout(0.5).place).toBe('lfi')
    expect(glowReadout(0.1).place).toBe('longer')
  })
  it('reads out a detector temperature: its glow beside the sky’s and how many times colder than the sky it is', () => {
    expect(detectorReadout(0.1).times).toBeLessThan(1e-30)
    expect(detectorReadout(0.1).timesColderThanSky).toBeCloseTo(27.25, 10)
    expect(detectorReadout(300).times).toBeGreaterThan(1000)
    expect(detectorReadout(AFTERGLOW_K).times).toBeCloseTo(1, 12)
    expect(detectorReadout(300).timesColderThanSky).toBeLessThan(1)
  })
  it('draws the curves from Planck’s law: the sky’s curve is 1 at its peak, each curve peaks at Wien’s wavelength, and at one wavelength the ratio of two curves is the glow ratio', () => {
    expect(relativeSpectrum(AFTERGLOW_K, peakWavelengthMm(AFTERGLOW_K))).toBeCloseTo(1, 12)
    for (const t of [0.1, 20, 300, 3000]) {
      const peak = peakWavelengthMm(t)
      const at = (f: number) => relativeSpectrum(t, peak * f)
      expect(at(1)).toBeGreaterThan(at(0.9))
      expect(at(1)).toBeGreaterThan(at(1.1))
      expect(at(1)).toBeGreaterThan(at(0.98) - 1e-300)
    }
    for (const mm of [0.3, 1.063, 3]) {
      const ratio = relativeSpectrum(20, mm) / relativeSpectrum(AFTERGLOW_K, mm)
      expect(ratio / relativeGlow(20, mm)).toBeCloseTo(1, 9)
    }
    expect(relativeSpectrum(0.1, 0.0001)).toBe(0)
  })
})

describe('Part 3: the check-up', () => {
  const rows = checkUp()
  const row = (id: string) => rows.find((r) => r.id === id)!
  it('sets the page’s temperature beside Fixsen’s and ESA’s, and both differences are smaller than Fixsen’s quoted uncertainty', () => {
    expect(row('usedVsFixsen').comparison).toBe('less')
    expect(row('esaVsFixsen').comparison).toBe('more')
    expect(differsLessThan(AFTERGLOW_K, FIXSEN_K.value, FIXSEN_K.uncertainty)).toBe(true)
    expect(differsLessThan(ESA_AFTERGLOW_K, FIXSEN_K.value, FIXSEN_K.uncertainty)).toBe(true)
    expect(differsLessThan(3, FIXSEN_K.value, FIXSEN_K.uncertainty)).toBe(false)
  })
  it('sets the peak beside ESA’s rounded 1 mm, and inside HFI’s range with the multiples of its two edges', () => {
    expect(row('peakVsEsa').comparison).toBe('more')
    expect(row('peakVsEsa').ratio).toBeCloseTo(1.0634, 3)
    const p = peakInHfi()
    expect(p.place).toBe('hfi')
    expect(p.ratioToShortest).toBeCloseTo(3.545, 2)
    expect(p.ratioToLongest).toBeCloseTo(0.2954, 3)
  })
  it('sets the detector beside the sky (about 27 times colder) and beside the wiki’s 101 mK', () => {
    expect(row('detectorVsSky').comparison).toBe('less')
    expect(1 / row('detectorVsSky').ratio).toBeCloseTo(27.25, 10)
    expect(row('detectorVsPla').comparison).toBe('less')
    expect(row('detectorVsPla').ratio).toBeCloseTo(0.990, 3)
  })
  it('sets the stretch beside LAMBDA’s 1 + z (almost the same) and HFI’s coolant life beside the plan (more)', () => {
    expect(row('stretchVsLambda').comparison).toBe('less')
    expect(row('stretchVsLambda').ratio).toBeGreaterThan(0.999)
    expect(row('coolantLife').comparison).toBe('more')
    expect(row('coolantLife').ratio).toBeCloseTo(HFI_COOLDOWN_MONTHS.actual / HFI_COOLDOWN_MONTHS.nominal, 12)
  })
})

describe('Part 3: Table 2 follows the trial values', () => {
  it('says "the same" in every row at the starting values', () => {
    const t = trialComparison(PART_TWO_DEFAULTS.glowK, PART_TWO_DEFAULTS.detectorK)
    expect(t.allStart).toBe(true)
    for (const v of [t.glowK, t.peakMm, t.detectorK, t.glow, t.colder]) expect(v.comparison).toBe('the same')
    expect(t.place).toBe(t.startPlace)
  })
  it('still says "the same" for the starting values as the slider hands them over (a log round trip)', () => {
    const t = trialComparison(Math.pow(10, Math.log10(PART_TWO_DEFAULTS.glowK)), Math.pow(10, Math.log10(PART_TWO_DEFAULTS.detectorK)))
    expect(t.allStart).toBe(true)
  })
  it('moves with each setting: a hotter glow has a shorter brightest wavelength in the same proportion, and a warmer detector glows more', () => {
    const t = trialComparison(310, 20)
    expect(t.allStart).toBe(false)
    expect(t.glowK.comparison).toBe('more')
    expect(t.peakMm.comparison).toBe('less')
    expect(t.peakMm.ratio * t.glowK.ratio).toBeCloseTo(1, 12)
    expect(t.place).toBe('shorter')
    expect(t.startPlace).toBe('hfi')
    expect(t.detectorK.comparison).toBe('more')
    expect(t.glow.comparison).toBe('more')
    expect(t.colder.comparison).toBe('less')
  })
  it('does not depend on the guesses (it takes none)', () => {
    expect(trialComparison.length).toBe(2)
  })
})

describe("the field guide's facts", () => {
  it('lists the glow examples within the slider range, with a page statement only where a page makes one', async () => {
    const { GLOW_EXAMPLES } = await import('./planckChapter')
    for (const g of GLOW_EXAMPLES) expect(g.kelvin >= GLOW_SLIDER_K.min && g.kelvin <= GLOW_SLIDER_K.max).toBe(true)
    expect(GLOW_EXAMPLES.find((g) => g.id === 'hottest')!.says).toContain('ultraviolet')
    expect(GLOW_EXAMPLES.find((g) => g.id === 'sun')!.says).toContain('visible')
    expect(GLOW_EXAMPLES.find((g) => g.id === 'person')!.says).toBeNull()
    expect(GLOW_EXAMPLES.find((g) => g.id === 'afterglow')!.says).toBeNull()
    expect(peakWavelengthMm(6000) * 1000).toBeCloseTo(0.483, 3)
  })
  it('lists the cooling chain from warm to cold, with only HFI’s bolometers marked as heat sensors', async () => {
    const { COOLING_CHAIN } = await import('./planckChapter')
    const ks = COOLING_CHAIN.map((c) => c.kelvin)
    for (let i = 1; i < ks.length; i++) expect(ks[i]).toBeLessThan(ks[i - 1])
    expect(ks).toEqual([300, 50, 20, 4, 1.4, 0.1])
    expect(COOLING_CHAIN.filter((c) => c.heatSensor).map((c) => c.id)).toEqual(['hfi'])
    expect(COOLING_CHAIN.find((c) => c.id === 'lfi')!.says).toContain('no page read says how they cope')
  })
  it('states the results as the pages state them', async () => {
    const { PLANCK_RESULTS } = await import('./planckChapter')
    expect(PLANCK_RESULTS.y2013).toMatchObject({ ageBillionYears: 13.82, hubbleKmSMpc: 67.15, normalMatterPercent: 4.9, darkMatterPercent: 26.8 })
    expect(PLANCK_RESULTS.y2018).toMatchObject({ hubbleKmSMpc: 67.4, hubbleError: 0.5, matterDensity: 0.315 })
  })
})

describe('the two ways to name the peak of a glow', () => {
  it('gives 160 GHz when brightness is counted per unit frequency, and 282 GHz for the wavelength peak, both inside HFI’s range and different', () => {
    expect(peakFrequencyPerFrequencyGHz(AFTERGLOW_K)).toBeCloseTo(160.2, 1)
    expect(frequencyGHzFromMm(peakWavelengthMm(AFTERGLOW_K))).toBeCloseTo(281.9, 0)
    expect(peakFrequencyPerFrequencyGHz(AFTERGLOW_K)).toBeLessThan(frequencyGHzFromMm(peakWavelengthMm(AFTERGLOW_K)))
    for (const f of [160.2, 281.9]) expect(f >= 84 && f <= 1000).toBe(true)
  })
})
