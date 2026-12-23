import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { TelescopeMap } from './TelescopeMap'
import { RomanChapterExperiment } from './RomanChapterExperiment'
import { MAP_ROWS, rangeBars } from '../physics/telescopeMap'
import { DrawingLight, drawingLightCaption, DrawingOrbits, drawingOrbitsCaption } from './TelescopeMapPictures'

// Render checks only (no browser): the closing recap, build step 2: the heading, the opening, the table of the eight and its note, the pointer line in Chapter 8's introduction, and that the map is not on the page before the tutor's explanation.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')

describe('the telescope map, step 2', () => {
  const html = clean(renderToStaticMarkup(createElement(TelescopeMap, {})))
  const t = text(html)

  it('has its heading and opening, and says it adds nothing new', () => {
    expect(t).toContain('The Telescope Map: Eight Eyes, One Sky')
    expect(t).toContain('You have met eight telescopes.')
    expect(t).toContain('It adds no new experiment and no new idea')
  })

  it('has a table with one row for each of the eight, in launch order, with the chapter, the status and a headline with its page', () => {
    expect(html.split('<tr').length - 1).toBe(9) // the header row and eight rows
    let at = 0
    for (const r of MAP_ROWS) {
      const next = t.indexOf(`${r.name} (Chapter ${r.chapter})`, at)
      expect(next).toBeGreaterThan(at - 1)
      at = next
      expect(t).toContain(r.launched)
      expect(t).toContain(r.headlineSource!)
    }
    expect(t).toContain('Status, December 2026')
    expect(t).toContain('On a narrow screen, slide the table sideways')
  })

  it('shows both pages’ wording where they differ, and no ranking or unsourced claim', () => {
    expect(t).toContain('MIT’s page says 20 April')
    expect(t).toContain('28.5 and 28.8')
    expect(t).toContain('pending one final update')
    expect(t).toContain('this page takes no side')
    expect(t).not.toMatch(/most capable|the best|wide and deep|next great observatory/i)
  })

  it('shows Planck and Gaia as finished and Roman as just arrived', () => {
    expect(t).toContain('Finished. Switched off on 23 October 2013')
    expect(t).toContain('Finished observing on 15 January 2025')
    expect(t).toContain('Reached L2 on 8 December 2026')
  })
})

describe('the telescope map on Chapter 8’s page', () => {
  it('has the pointer line in the introduction and no map before the tutor’s explanation', () => {
    const page = clean(renderToStaticMarkup(createElement(RomanChapterExperiment, {})))
    expect(text(page)).toContain('Roman is the last of the eight telescopes in this group.')
    expect(text(page)).toContain('scroll down to “The Telescope Map” below')
    expect(page).not.toContain('data-testid="telescope-map"')
  })

  it('renders the map only when the tutor has explained (read from the code)', () => {
    const src = readFileSync('src/components/RomanChapterExperiment.tsx', 'utf8')
    expect(src).toMatch(/\{explained && <TelescopeMap \/>\}/)
    expect(src).toContain('setExplained(false)')
  })

  it('has the changed "What’s next" line in the chapter summary', () => {
    expect(readFileSync('src/App.tsx', 'utf8')).toContain('“The Telescope Map”, below on this page, puts all eight telescopes side by side.')
  })
})

describe('the telescope map, Drawing 1 (build step 3)', () => {
  const drawing = clean(renderToStaticMarkup(createElement(DrawingLight, {})))
  const d = text(drawing)
  const caption = text(clean(renderToStaticMarkup(drawingLightCaption() as never)))

  it('has one labelled bar for each of the eight, with its range and the share that gets through the air', () => {
    for (const b of rangeBars()) expect(d).toContain(`${b.name} · ${b.short} ·`)
    expect(d).toContain('0% of this range gets through the air')
    expect((d.match(/of this range gets through the air/g) ?? []).length).toBe(8)
    expect(d).toContain('gamma rays are even shorter than this chart goes')
    expect(d).toContain('Chapter 0’s curve')
    for (const unit of ['0.1 nm', '1 µm', '1 mm', '1 km']) expect(d).toContain(unit)
  })

  it('has the strip of kinds of light and the grey curve, and no guess mark', () => {
    for (const k of ['X-ray', 'Ultraviolet', 'Visible', 'Infrared', 'Microwave', 'Radio']) expect(d).toContain(k)
    expect(drawing).toContain('<polygon')
    expect(d).not.toContain('YOUR GUESS')
    expect(drawing).not.toContain('#ffffff')
  })

  it('has the caption in the group’s form, with the conversions worked out and no verdict or ranking', () => {
    expect(caption).toContain('How to read Drawing 1.')
    expect(caption).toContain('Where the real picture comes from.')
    expect(caption).toContain('Look at:')
    expect(caption).toContain('What it means:')
    expect(caption).toContain('Why it matters:')
    expect(caption).toContain('1.239842 ÷ 0.2 = 6.2 nm')
    expect(caption).toContain('299,792,458 ÷ 27,000,000,000 = 11.1 mm')
    expect(caption).toContain('Chandra (0%)')
    expect(caption).not.toMatch(/\bwrong\b|matched|most capable|the best/i)
  })

  it('is on the page between the opening and the table', () => {
    const page = clean(renderToStaticMarkup(createElement(TelescopeMap, {})))
    expect(page.indexOf('1. Which light each one sees')).toBeLessThan(page.indexOf('3. The eight at a glance'))
    expect(page).toContain('aria-label="Drawing 1:')
  })
})

describe('the telescope map, Drawing 2 (build step 4)', () => {
  const drawing = clean(renderToStaticMarkup(createElement(DrawingOrbits, {})))
  const d = text(drawing)
  const caption = text(clean(renderToStaticMarkup(drawingOrbitsCaption() as never)))

  it('has one labelled mark or stretch for each of the eight, and the three yardsticks', () => {
    for (const name of ['Hubble', 'Chandra', 'Planck', 'Gaia', 'TESS', 'Webb', 'Euclid', 'Roman']) expect(d).toContain(`${name} · `)
    expect(d).toContain('483 km up (an altitude)')
    expect(d).toContain('10,000 to 140,161 km (the pages do not say from where)')
    expect(d).toContain('108,426 to 376,302 km (17 to 59 Earth radii)')
    expect((d.match(/L2, 1\.5 million km/g) ?? []).length).toBeGreaterThanOrEqual(5)
    for (const yardstick of ['Earth', '12,756 km across', 'The Moon', 'about 385,000 km']) expect(d).toContain(yardstick)
    expect(d).toContain('distance only')
    expect(d).not.toContain('YOUR GUESS')
  })

  it('draws five diamonds and one stretch for Chandra and one for TESS', () => {
    expect((drawing.match(/<polygon/g) ?? []).length).toBeGreaterThanOrEqual(6) // Hubble + 5 at L2 + one in the legend
    expect(drawing).toContain('<rect')
  })

  it('has the caption in the group’s form, with the sums worked out and only sourced claims', () => {
    expect(caption).toContain('How to read Drawing 2.')
    expect(caption).toContain('Where the real picture comes from.')
    expect(caption).toContain('Look at:')
    expect(caption).toContain('Why it matters:')
    expect(caption).toContain('17 × 6,378 = 108,426 km')
    expect(caption).toContain('59 × 6,378 = 376,302 km')
    expect(caption).toContain('3.9 Moon distances')
    expect(caption).toContain('about four times further away from the Earth than the Moon ever gets')
    expect(caption).toContain('do not say whether these are heights')
    expect(caption).not.toMatch(/\bwrong\b|matched|most capable|the best|astronauts/i)
  })

  it('is on the page, after Drawing 1 and before the table', () => {
    const page = clean(renderToStaticMarkup(createElement(TelescopeMap, {})))
    expect(page.indexOf('1. Which light each one sees')).toBeLessThan(page.indexOf('2. Where each one flies'))
    expect(page.indexOf('2. Where each one flies')).toBeLessThan(page.indexOf('3. The eight at a glance'))
  })
})

describe('the telescope map, "Looking across them" and the closing paragraph (build step 5)', () => {
  const page = clean(renderToStaticMarkup(createElement(TelescopeMap, {})))
  const t = text(page)
  const across = text(page.slice(page.indexOf('data-testid="telescope-map-across"'), page.indexOf('5. What this page is')))

  it('has four comparisons with numbers from the chapters and the drawings', () => {
    expect((page.match(/data-testid="telescope-map-across"[\s\S]*?<\/ul>/)?.[0].match(/<li/g) ?? []).length).toBe(4)
    expect(across).toContain('218 times the area of one picture from Hubble’s infrared camera (Chapter 8)')
    expect(across).toContain('0.28 square degrees')
    expect(across).toContain('0.5 square degrees (Chapter 7)')
    expect(across).toContain('0.0013')
    expect(across).toContain('1,811,709,771')
    expect(across).toContain('redshift 14.44')
    expect(across).toContain('280 million years after the Big Bang')
    expect(across).toContain('0% of Chandra’s range and 4% of Planck’s')
    expect(across).toContain('Roman will cast a wide net and see an enormous number of objects, and Webb will see fewer things in greater detail')
    expect(across).toContain('Planck (switched off in 2013) and Gaia (finished observing in January 2025)')
  })

  it('says what the page is, a snapshot of December 2026, and carries no ranking or unsourced claim', () => {
    expect(t).toContain('5. What this page is')
    expect(t).toContain('A snapshot of December 2026.')
    expect(t).not.toMatch(/most capable|the best|wide and deep|next great observatory/i)
  })

  it('has the three daily-life comparisons, each marked as this page’s own, with numbers from the module', () => {
    expect(t).toContain('shrink the Earth to a ball 25 centimetres across')
    expect(t).toContain('Hubble hovers about 1 centimetre above the ball, the Moon is about 7.5 metres away, and L2, where five of the eight fly, is about 29 metres away')
    expect(t).toContain('a little longer than a 25-metre swimming pool')
    expect(t).toContain('a wide-angle lens takes in a whole room at once')
    expect(t).toContain('the air is like a window that is clear for some colours and painted over for others')
    expect((t.match(/this page’s own/g) ?? []).length).toBeGreaterThanOrEqual(3)
  })
})
