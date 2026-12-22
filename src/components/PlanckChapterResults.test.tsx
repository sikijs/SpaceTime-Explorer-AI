import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { PlanckChapterResults } from './PlanckChapterResults'
import type { DetectorChoiceId, SkyChoiceId } from '../physics/planckChapter'

// Render checks only (no browser): Our Eyes in Space, Chapter 3 (Planck), build step 5: Part 3, the results.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')
const render = (sky: SkyChoiceId | null, det: DetectorChoiceId | null, glowK = 2.725, detectorK = 0.1) => clean(renderToStaticMarkup(createElement(PlanckChapterResults, { skyGuess: sky, detectorGuess: det, glowK, detectorK })))
const tables = (html: string) => html.split('<table').slice(1).map((t) => t.slice(0, t.indexOf('</table>')))
const stripTags = (html: string) => html.replace(/ \[your guess for Prediction \d: [^\]]*\]/g, '')

describe('Planck chapter, Part 3 at the starting values', () => {
  const html = render('s3', 'd0_1')
  const t = text(html)

  it('has its teal heading, its lead and a "Where this stands" box that separates measured, worked out, disagreeing and not checked', () => {
    expect(html).toContain('data-testid="planck-results"')
    expect(html).toContain('border-top:6px solid #0f766e')
    expect(t).toContain('Part 3: The results')
    expect(t).toContain('What we are about to do.')
    for (const s of ['Where this stands (as of December 2026).', 'Measured or stated:', 'Worked out on this page, not stated by any official page:', 'Pages disagree or round:', 'Not checked:']) expect(t).toContain(s)
    expect(t).toContain('Planck measured the tiny differences across the sky, not the temperature itself')
    expect(t).toContain('just 400,000 years')
  })

  it('has a reading guide: how to read, a note under each table, with "What it is", "What it means", "Why it matters" and how sure', () => {
    expect(t).toContain('How to read these results.')
    expect(t).toContain('Table 1. Check-up')
    expect(t).toContain('Table 2. Your trial values beside the starting values')
    expect((t.match(/What this table tells us\./g) ?? []).length).toBe(2)
    for (const s of ['What it is:', 'What it means:', 'Why it matters:', 'How sure the numbers are:', 'What your numbers show:']) expect(t).toContain(s)
    expect((t.match(/On a narrow screen, slide the table sideways/g) ?? []).length).toBe(2)
  })

  it('has Table 1 with 14 rows (9 comparisons and 5 glow rows) and four columns', () => {
    const [t1] = tables(html)
    expect((t1.match(/<tr/g) ?? []).length).toBe(15)
    for (const h of ['What we compare', 'Worked out here, or stated', 'Set beside', 'How to read it']) expect(t1).toContain(h)
  })

  it('sets the numbers beside their references with "inside", "more", "less" or "the same", and the error bar where a source gives one', () => {
    const [t1] = tables(html)
    const c = text(t1)
    expect(c).toContain('Fixsen 2009, COBE’s FIRAS: 2.72548 ± 0.00057 K (measured)')
    expect(c).toContain('Less: 0.99982 times. The difference, 0.00048 K, is smaller than Fixsen’s quoted uncertainty, 0.00057 K.')
    expect(c).toContain('More: 1.00019 times. The difference, 0.00052 K, is smaller than Fixsen’s quoted uncertainty')
    expect(c).toContain('1.06 mm (Wien’s law)')
    expect(c).toContain('ESA: the waves are “roughly 1 millimetre”')
    expect(c).toContain('Inside: 0.30 times the longest wavelength HFI looks at, and 3.5 times the shortest.')
    expect(c).toContain('Less: 27.3 times colder than the sky (worked out here).')
    expect(c).toContain('Less: 0.99 times. ESA’s 0.1 K is the rounded figure.')
    expect(c).toContain('1,101 times (3,000 K ÷ 2.725 K)')
    expect(c).toContain('LAMBDA: redshift z ~ 1100, so 1 + z = 1,101')
    expect(c).toContain('27 micro-kelvin (worked out here)')
    expect(c).toContain('Not compared: ESA gives no number')
    expect(c).toContain('30.5 months (Planck wiki)')
    expect(c).toContain('More: 1.9 times as long.')
    for (const s of ['3,085 times the sky’s glow', '458 times the sky’s glow', '147 times the sky’s glow', '5.0 times the sky’s glow', '× 10⁻⁵⁷ times the sky’s glow']) expect(c).toContain(s)
    expect(c).toContain('So small that it is nothing at all in practice.')
    expect(c).toContain('the temperature of LFI, which is not a heat sensor: see the note')
    expect(text(html)).toContain('LFI ran at 20 K, warmer than the sky, because its receivers are radio receivers that work differently')
    expect(c).not.toMatch(/close enough|healthy|abnormal|normal range/i)
  })

  it('shows the predictions beside the results as guesses only, with a small tag on the row where each number appears, and no verdict', () => {
    expect(t).toContain('Your predictions, beside the results.')
    expect(t).toContain('you guessed about 3 K')
    expect(t).toContain('you guessed about 0.1 K')
    expect(t).toContain('[your guess for Prediction 1: about 3 K]')
    expect(t).toContain('[your guess for Prediction 2: about 0.1 K]')
    const [t1] = tables(html)
    const rows = t1.split('<tr').slice(2)
    expect(text(rows[0])).toContain('[your guess for Prediction 1')
    expect(text(rows[4])).toContain('[your guess for Prediction 2')
    expect(text(rows[4])).toContain('HFI’s detectors, 0.1 K, beside the sky’s 2.725 K')
    expect(t).not.toMatch(/\b(matched|correct|wrong)\b/i)
    expect(t).toContain('They are not marked here.')
  })

  it('reads "the same" in every row of Table 2 at the starting values, and says so', () => {
    const [, t2] = tables(html)
    const rows = t2.split('<tr').slice(2).map((r) => text(r))
    expect(rows).toHaveLength(6)
    for (const r of rows) expect(r).toMatch(/The same\./)
    expect(t).toContain('so every row of Table 2 reads “the same”')
  })
})

describe('Planck chapter, Part 3 follows the right things', () => {
  it('never changes Table 1 with the guesses or the settings, except for the two small guess tags', () => {
    const base = stripTags(tables(render(null, null))[0])
    for (const [s, d, g, k] of [['s3', 'd0_1', 2.725, 0.1], ['s30', 'd300', 2.725, 0.1], ['s0_03', 'd10', 310, 20], ['s3000', 'd1', 3000, 300]] as const) {
      expect(stripTags(tables(render(s, d, g, k))[0])).toBe(base)
    }
  })

  it('draws no guess tag before a guess is made', () => {
    expect(render(null, null)).not.toContain('[your guess for Prediction')
    expect(text(render(null, null))).toContain('you guessed …')
  })

  it('moves Table 2 with the settings only, and not with the guesses', () => {
    const a = tables(render('s3', 'd0_1', 310, 20))[1]
    const b = tables(render('s3000', 'd300', 310, 20))[1]
    expect(a).toBe(b)
    const c = text(a)
    expect(c).toContain('310 K')
    expect(c).toContain('9.35 µm')
    expect(c).toContain('Less: 0.0088 times.')
    expect(c).toContain('Shorter than any wave Planck’s instruments look at')
    expect(c).toContain('Not the same.')
    expect(c).toContain('147 times the sky’s glow')
    expect(c).toContain('More: 114 times.')
    expect(c).not.toMatch(/The same\./)
  })

  it('says in "What your numbers show" what changed, and whether each earlier check still holds', () => {
    const t = text(render('s3', 'd0_1', 310, 20))
    expect(t).toContain('Your glow, at 310 K, is brightest at 9.35 µm')
    expect(t).toContain('a glow twice as hot is brightest at half the wavelength')
    expect(t).toContain('does not hold for it')
    expect(t).toContain('Your detector, at 20 K, glows 147 times the sky’s glow')
    expect(t).toContain('It is 7.34 times hotter than the sky, so it is not colder than the sky, unlike HFI’s detectors (Table 1)')
    expect(t).toContain('These are trial values: they do not say that any real glow, or any real detector, is like this.')
    const cold = text(render('s3', 'd0_1', 2.725, 0.05))
    expect(cold).toContain('so it is colder than the sky, as HFI’s detectors are (Table 1)')
    const warm = text(render('s3', 'd0_1', 2.725, 300))
    expect(warm).toContain('times hotter than the sky, so it is not colder than the sky')
  })
})
