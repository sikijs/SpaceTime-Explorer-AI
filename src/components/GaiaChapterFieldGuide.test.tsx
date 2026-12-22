import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { GaiaChapterFieldGuide } from './GaiaChapterFieldGuide'
import { GaiaChapterTutor } from './GaiaChapterTutor'
import { GaiaChapterExperiment } from './GaiaChapterExperiment'

// Render checks only (no browser): Our Eyes in Space, Chapter 4 (Gaia), build step 7: the field guide (two try-its, two credited ESA pictures with full captions, the story, the findings, the status).
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')
const count = (s: string, t: string) => s.split(t).length - 1

describe('Gaia field guide', () => {
  const html = clean(renderToStaticMarkup(createElement(GaiaChapterFieldGuide)))
  const t = text(html)

  it('has its heading, six sections in order and the standing note about the page’s own sums', () => {
    expect(html).toContain('data-testid="gaia-field-guide"')
    expect(t).toContain('Field guide: Gaia')
    let last = -1
    for (const m of ['1. From a distance to a shift (try it)', '2. How good is good enough (try it)', '3. Gaia’s story', '4. What Gaia found', '5. Where Gaia stands in December 2026', '6. Next']) {
      const at = t.indexOf(m)
      expect(at).toBeGreaterThan(last)
      last = at
    }
    expect(t).toContain('Where this guide comes from.')
    expect(t).toContain('Facts that may change:')
    expect(t).toContain('as of 22 December 2026')
  })

  it('has the first try-it on a distance, with real cases from ESA’s distances and a worked moment', () => {
    expect(html).toContain('data-testid="gaia-guide-shift"')
    expect(html).toContain('id="gaia-guide-shift-slider"')
    for (const label of ['Proxima Centauri, the nearest star', 'The nearest of Release 4’s new dormant black holes', 'Gaia BH1', 'Gaia BH2']) expect(t).toContain(label)
    expect(t).toContain('A star at this distance shifts by')
    expect(t).toContain('1,560 ÷ 3.26 = 479 parsecs')
    expect(t).toContain('The shift is this page’s own sum')
  })

  it('has the second try-it on ESA’s predicted errors, nine brightness buttons and no cut-off', () => {
    expect(html).toContain('data-testid="gaia-guide-brightness"')
    expect(html).toContain('id="gaia-guide-brightness-slider"')
    expect(count(t, 'Brightness 1')).toBeGreaterThanOrEqual(6)
    expect(t).toContain('ESA predicted, before the release, an error of')
    expect(t).toContain('the edge, not a limit that can be used')
    expect(t).toContain('this page names no cut-off for a good measurement')
    for (const phrase of ['good enough if', 'at least ten times']) expect(t).not.toContain(phrase)
  })

  it('shows the two pictures unchanged, with ESA’s credit, the licence and its page, and the original sizes', () => {
    expect(count(html, '<img')).toBe(2)
    expect(html).toContain('images/our-eyes-gaia/gaia-dr4-full-colour-2000x1000.png')
    expect(html).toContain('images/our-eyes-gaia/gaia-dr4-dormant-black-holes.png')
    expect(html).toContain('width="2000" height="1000"')
    expect(html).toContain('width="2250" height="2250"')
    expect(count(t, 'Credit: ESA/Gaia/DPAC, CC BY-SA 3.0 IGO')).toBe(2)
    expect(count(t, 'CC BY-SA 3.0 IGO or ESA Standard Licence')).toBe(2)
    expect(count(html, 'Creative_Commons_Attribution-ShareAlike_3.0_IGO_CC_BY-SA_3.0_IGO_licence')).toBe(2)
    expect(t).toContain('with no change and nothing drawn on it by this page')
    expect(t).toContain('about 8.7 MB')
  })

  it('gives each picture a full caption: terms, a worked moment, three-part look-fors and where it comes from', () => {
    expect(t).toContain('How to read the Release 4 full-colour picture.')
    expect(t).toContain('How to read the dormant black holes picture.')
    expect(count(t, 'A worked moment.')).toBe(4)
    expect(count(t, 'Where the real picture comes from.')).toBe(4)
    expect(count(t, 'Look at:')).toBe(6)
    expect(count(t, 'What it means:')).toBe(6)
    expect(count(t, 'Why it matters:')).toBe(6)
    expect(t).toContain('this page’s own reading, which ESA’s caption does not state')
    expect(t).toContain('A model, not a photograph')
  })

  it('gives the findings with ESA’s numbers and dates, and the relativity link as an aim', () => {
    expect(t).toContain('23 + 3 = 26')
    expect(t).toContain('heaviest about 37 Suns')
    expect(t).toContain('about 650 light-years away')
    expect(t).toContain('announced on 16 April 2024')
    expect(t).toContain('about 33 Suns')
    expect(t).toContain('±33 cm/s')
    expect(t).toContain('400 terabytes, 40 times as much')
    expect(t).toContain('three counts')
    expect(t).toContain('These are aims set before launch; no page read gives a result.')
    expect(t).toContain('not before the end of 2030')
  })

  it('names no funding claim and no verdict between sources', () => {
    for (const phrase of ['Congress', 'budget', 'funding']) expect(t).not.toContain(phrase)
  })
})

describe('Gaia field guide shows only after the tutor’s explanation', () => {
  const tutor = (step: 'observe' | 'compare' | 'conceptual' | 'explained') => clean(renderToStaticMarkup(createElement(GaiaChapterTutor, { shiftGuess: 'p0_1', reachGuess: 'r100k', initialStep: step })))
  it('is not shown in the three questions', () => {
    for (const s of ['observe', 'compare', 'conceptual'] as const) expect(tutor(s)).not.toContain('data-testid="gaia-field-guide"')
  })
  it('is shown after the explanation, below “Where next?”', () => {
    const html = tutor('explained')
    expect(html.indexOf('8. Where next?')).toBeLessThan(html.indexOf('data-testid="gaia-field-guide"'))
  })
  it('is not in the page at rest', () => {
    expect(clean(renderToStaticMarkup(createElement(GaiaChapterExperiment, {})))).not.toContain('Field guide: Gaia')
  })
})
