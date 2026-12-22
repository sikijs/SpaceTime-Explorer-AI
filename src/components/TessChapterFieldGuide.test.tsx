import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { TessChapterFieldGuide } from './TessChapterFieldGuide'
import { TessChapterTutor } from './TessChapterTutor'
import { TessChapterExperiment } from './TessChapterExperiment'

// Render checks only (no browser): Our Eyes in Space, Chapter 5 (TESS), build step 7: the field guide (two try-its, two credited NASA pictures with full captions, the story, the findings, the status).
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')
const count = (s: string, t: string) => s.split(t).length - 1

describe('TESS field guide', () => {
  const html = clean(renderToStaticMarkup(createElement(TessChapterFieldGuide)))
  const t = text(html)

  it('has its heading, six sections in order and the standing note about the page’s own sums', () => {
    expect(html).toContain('data-testid="tess-field-guide"')
    expect(t).toContain('Field guide: TESS')
    let last = -1
    for (const m of ['1. How big is the dip (try it)', '2. How many dips in a sector (try it)', '3. TESS’s story', '4. What TESS found', '5. Where TESS stands in December 2026', '6. Next']) {
      const at = t.indexOf(m)
      expect(at).toBeGreaterThan(last)
      last = at
    }
    expect(t).toContain('Where this guide comes from.')
    expect(t).toContain('Facts that may change:')
    expect(t).toContain('as of 22 December 2026')
  })

  it('has the first try-it on a planet’s and a star’s size, with NASA’s real planets and a worked moment', () => {
    expect(html).toContain('data-testid="tess-guide-dip"')
    expect(html).toContain('id="tess-guide-planet-slider"')
    expect(html).toContain('id="tess-guide-star-slider"')
    for (const label of ['Earth (1 Earth radii)', 'Jupiter (11.2 Earth radii)', 'TOI-700 b', 'TOI-700 d', 'TOI-700 c']) expect(t).toContain(label)
    expect(t).toContain('TOI-700 d is 1.2 times Earth’s radius, so its dip in front of the Sun would be 1.2 × 1.2 = 1.44 times Earth’s')
    expect(t).toContain('The dip is this page’s own sum from the area rule.')
    expect(t).toMatch(/The dip is 0\.0084 percent.*84 parts per million.*1 times the dip of an Earth-size planet/)
  })

  it('has the second try-it on the dips in a sector, with TOI-700’s orbit times and no claim about how many are enough', () => {
    expect(html).toContain('data-testid="tess-guide-sector"')
    expect(html).toContain('id="tess-guide-period-slider"')
    for (const label of ['TOI-700 b (10 days)', 'TOI-700 c (16 days)', 'TOI-700 d (37 days)']) expect(t).toContain(label)
    expect(t).toContain('27.4 ÷ 16 = 1.71, so a sector holds 1 to 2 of its dips')
    expect(t).toContain('No page read says how many dips are enough to call a planet real.')
    expect(t).toMatch(/In one 27\.4-day sector this planet shows 2 to 3 dips/)
  })

  it('shows the two NASA pictures at a reduced size, with the credit as printed, NASA’s guidelines, the original sizes and nothing changed but the size', () => {
    expect(count(html, '<img')).toBe(2)
    expect(html).toContain('images/our-eyes-tess/tess-all-sky-2026-2400.jpg')
    expect(html).toContain('images/our-eyes-tess/tess-artist-concept-1800.jpg')
    expect(html).toContain('width="2400" height="1209"')
    expect(html).toContain('width="1800" height="1358"')
    expect(t).toContain('Credit: NASA/MIT/TESS and Veselin Kostov (University of Maryland College Park)')
    expect(t).toContain('Credit: NASA’s Goddard Space Flight Center (an artist’s concept')
    expect(count(html, 'nasa-brand-center/images-and-media')).toBe(2)
    expect(t).toContain('NASA’s page gives no licence line of its own')
    expect(t).toContain('the original is 7,740 × 3,900')
    expect(t).toContain('the original is 6,000 × 4,529')
    expect(count(t, 'with nothing else changed and nothing drawn on it by this page')).toBe(2)
  })

  it('gives each picture a full caption: terms, a worked moment, three-part look-fors and where it comes from, with the artist’s picture said to be a drawing', () => {
    expect(t).toContain('How to read the all-sky picture.')
    expect(t).toContain('How to read the artist concept.')
    expect(count(t, 'A worked moment.')).toBe(4)
    expect(count(t, 'Where the real picture comes from.')).toBe(4)
    expect(count(t, 'Look at:')).toBe(5)
    expect(count(t, 'What it means:')).toBe(5)
    expect(count(t, 'Why it matters:')).toBe(5)
    expect(t).toContain('This is an artist’s drawing, not a photograph.')
    expect(t).toContain('This is this page’s reading of the picture; NASA’s caption gives no labels.')
    expect(t).toContain('about 7.6 candidates for each confirmed planet')
  })

  it('gives the findings with NASA’s words, dates and counts, and leaves out the story it did not read in full', () => {
    expect(t).toContain('its first Earth-size planet in its star’s habitable zone')
    expect(t).toContain('just over 100 light-years away')
    expect(t).toContain('“86% of the energy that the Sun provides to Earth”')
    expect(t).toContain('a prime candidate for precise mass measurements')
    expect(t).toContain('The distance from a star at which liquid water could exist on orbiting planets’ surfaces.')
    expect(t).toContain('its first circumbinary planetary system')
    expect(t).toContain('679 confirmed planets and 5,165 candidates as of 9 September 2025')
    expect(t).toContain('On 8 October 2026 the NASA Exoplanet Archive said that 1,000 planets')
    expect(t).toContain('No page read gives the dates or the status of a third extended mission')
    expect(t).toContain('was seen but not read in full, so it is not used')
    expect(t).toContain('Sector 109')
  })

  it('names no funding claim, no precision of TESS and no number of dips that is enough', () => {
    for (const phrase of ['Congress', 'budget', 'funding', 'TESS can see', 'at least two dips', 'at least three dips']) expect(t).not.toContain(phrase)
  })
})

describe('TESS field guide shows only after the tutor’s explanation', () => {
  const tutor = (step: 'observe' | 'compare' | 'conceptual' | 'explained') => clean(renderToStaticMarkup(createElement(TessChapterTutor, { jupiterGuess: 'd1', earthGuess: 'd0_01', initialStep: step })))
  it('is not shown in the three questions', () => {
    for (const s of ['observe', 'compare', 'conceptual'] as const) expect(tutor(s)).not.toContain('data-testid="tess-field-guide"')
  })
  it('is shown after the explanation, below “Where next?”', () => {
    const html = tutor('explained')
    expect(html.indexOf('8. Where next?')).toBeLessThan(html.indexOf('data-testid="tess-field-guide"'))
  })
  it('is not in the page at rest', () => {
    expect(clean(renderToStaticMarkup(createElement(TessChapterExperiment, {})))).not.toContain('Field guide: TESS')
  })
})
