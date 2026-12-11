import { describe, expect, it } from 'vitest'
import { GAP_MEASURED_LOW_SOLAR, GAP_THEORY_SOLAR, GW231123, MASS_CHOICES_SOLAR, ORIGIN_FIGURES, merge, trial, zoneOf } from './heaviestMerger'
import { GUIDE_FIGURES, GUIDE_TIMELINE, VERSION_ROWS, climbPickerRows, gapEdgeRows } from './heaviestMergerGuide'

describe('Cosmic Horizons 19 (specification 20) field guide: the climb picker', () => {
  const rows = climbPickerRows()
  it('has the page\'s four starting masses, in order, taken from the page\'s own list', () => {
    expect(rows.map((r) => r.startSolar)).toEqual([...MASS_CHOICES_SOLAR])
  })
  it('takes each row from trial(), not retyped', () => {
    expect(rows[2].trial).toEqual(trial(40, 4))
  })
  it('agrees with a separate calculation: two of 40 Suns make 76 (5 percent lost), landing in the gap', () => {
    expect(merge(40, 40)).toBeCloseTo(76, 9)
    expect(zoneOf(76)).toBe('in')
    expect(rows[2].trial.firstInGapGeneration).not.toBeNull()
  })
  it('has a heavier start reach the gap in no more rounds than a lighter one', () => {
    const gen = (i: number) => rows[i].trial.firstInGapGeneration ?? 99
    for (let i = 1; i < rows.length; i++) expect(gen(i)).toBeLessThanOrEqual(gen(i - 1))
  })
})

describe('Cosmic Horizons 19 (specification 20) field guide: published figures', () => {
  it('shows the published version\'s numbers from the module beside version 1\'s', () => {
    const lighter = VERSION_ROWS.find((r) => r.what.startsWith('The lighter'))!
    expect(lighter.v1).toBe('103 (+20, −52)')
    expect(lighter.v3).toBe('101 (+22, −50)')
    expect(VERSION_ROWS.find((r) => r.what.startsWith('The black hole they made'))!.v3).toContain(String(GW231123.finalBestFitSolar))
    expect(VERSION_ROWS.find((r) => r.what.startsWith('Chance'))!.v3).toBe('28 percent')
  })
  it('keeps the gap\'s three lower edges apart: theory 60, LIGO\'s prediction 45 to 50, the outside measurement 44', () => {
    const rows = gapEdgeRows()
    expect(rows).toHaveLength(3)
    expect(rows[0].lowSolar).toContain(String(GAP_THEORY_SOLAR.low))
    expect(rows[1].lowSolar).toBe('about 45 to 50')
    expect(rows[2].lowSolar).toBe(`${GAP_MEASURED_LOW_SOLAR.value} (+${GAP_MEASURED_LOW_SOLAR.plus}, −${GAP_MEASURED_LOW_SOLAR.minus})`)
    expect(rows[2].source).toContain('Nature')
    expect(rows[2].source).not.toMatch(/LIGO/)
  })
  it('has the heavier black hole 28 percent in the gap and 72 percent above it (they sum to 100 with nothing below)', () => {
    expect(GUIDE_FIGURES.heavierInGapPercent + GUIDE_FIGURES.heavierAboveGapPercent).toBe(100)
    expect(GUIDE_FIGURES.lighterInGapPercent).toBe(83)
  })
  it('keeps the hierarchical figure with its caveat (about 5 percent with one model, under 1 percent with the other) and the lensing sigmas', () => {
    expect(GUIDE_FIGURES.hierarchicalPercentOneModel).toBe(5)
    expect(GUIDE_FIGURES.hierarchicalBelowPercentOtherModel).toBe(ORIGIN_FIGURES.hierarchicalOtherModelBelowPercent)
    expect(GUIDE_FIGURES.hierarchicalBelowPercentOtherModel).toBeLessThan(GUIDE_FIGURES.hierarchicalPercentOneModel)
    expect(GUIDE_FIGURES.lensingLaterSigma).toBe(3.96)
    expect(GUIDE_FIGURES.lensingLaterSigma).toBeLessThan(GUIDE_FIGURES.lensingDingoBelowSigma)
  })
})

describe('Cosmic Horizons 19 (specification 20) field guide: the timeline', () => {
  it('is in date order, every row naming a source and how it was read', () => {
    const keys = GUIDE_TIMELINE.map((e) => e.sortKey)
    expect(keys).toEqual([...keys].sort())
    GUIDE_TIMELINE.forEach((e) => {
      expect(e.source.length).toBeGreaterThan(0)
      expect(e.readHow.length).toBeGreaterThan(0)
    })
  })
  it('records the version change (101 rather than 103) and the unpublished November re-analysis', () => {
    const all = GUIDE_TIMELINE.map((e) => e.what).join(' ')
    expect(all).toContain('101 rather than 103')
    expect(all).toContain('not yet published')
  })
})
