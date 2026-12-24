import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { ToolboxFamiliesTwo } from './ToolboxFamilies2'
import {
  DrawingBao, DrawingFunnel, DrawingLadder, DrawingRedshift, DrawingScanning, DrawingSeismology, DrawingStacking, DrawingWideDeep,
  drawingBaoCaption, drawingFunnelCaption, drawingLadderCaption, drawingRedshiftCaption, drawingScanningCaption, drawingSeismologyCaption, drawingStackingCaption, drawingWideDeepCaption,
} from './ToolboxChapterPictures3'

// Render checks only (no browser): Chapter 10, build step 5: families 5 to 8 (distance, position and motion, watching things change, big surveys).
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')
const BANNED = /\b(best|most capable|greatest|unique|unmatched|leading|first-class|world-class)\b/i

describe('The Toolbox, step 5: families 5 to 8', () => {
  const html = clean(renderToStaticMarkup(createElement(ToolboxFamiliesTwo, {})))
  const t = text(html)
  const usedBy = (id: string) => text(html.slice(html.indexOf(`used-by-${id}`), html.indexOf(`used-by-${id}`) + 700)).split('Why it matters')[0]

  it('has the four family headings and the fifteen cards', () => {
    for (const h of ['5. Measuring distance', '6. Position and motion', '7. Watching things change', '8. Big surveys and deep looks']) expect(t).toContain(h)
    for (const id of ['parallax', 'standard-candles', 'redshift', 'bao', 'astrometry', 'scanning-law', 'light-curves', 'alerts', 'transient-surveys', 'asteroseismology', 'wide-surveys', 'galaxy-clustering', 'deep-fields', 'stacking', 'ai-and-volunteers']) {
      expect(html).toContain(`data-testid="card-${id}"`)
    }
  })

  it('names the telescopes as the module has them (spot checks), with Roman planned and Webb absent from the distance ladder', () => {
    expect(usedBy('parallax')).toMatch(/Hubble \(Chapter 1\) ?, ?Gaia \(Chapter 4\)/)
    const ladder = usedBy('standard-candles')
    expect(ladder).toContain('Hubble (Chapter 1)')
    expect(ladder).toContain('Roman (Chapter 8, planned)')
    expect(ladder).not.toContain('Webb')
    expect(usedBy('redshift')).not.toContain('Euclid')
    expect(usedBy('redshift')).not.toContain('Roman')
    expect(usedBy('bao')).toContain('Euclid (Chapter 7)')
    expect(usedBy('light-curves')).toContain('TESS (Chapter 5)')
    expect(usedBy('alerts')).toContain('Gaia (Chapter 4)')
    expect(usedBy('stacking')).toContain('Chandra (Chapter 2)')
    expect(usedBy('ai-and-volunteers')).toContain('Euclid (Chapter 7)')
  })

  it('takes its numbers from the modules: Chapter 4, Chapter 6, Chapter 7 and the pages\' own figures', () => {
    expect(t).toContain('a star at 10 parsecs shifts by 0.1 arcsecond')
    expect(t).toContain('about 0.77 arcsecond')
    expect(t).toContain('lands at 972.8 nanometres')
    expect(t).toContain('33.9 percent of the whole sky')
    expect(t).toContain('11,664 full-frame pictures')
    expect(t).toContain('146 visits')
    expect(t).toContain('81 days of looking')
    expect(t).toContain('254 years')
    expect(t).toContain('4 times dimmer')
    expect(t).toContain('9 times dimmer')
    expect(t).toContain('0.0005 arcsecond a year')
  })

  it('keeps the source check\'s cautions in the wording', () => {
    expect(t).toContain('Roman’s use is planned')
    expect(t).toContain('That is a planned target and not a result')
    expect(t).toContain('No page read says whether alerts continued')
    expect(t).toContain('~ 2000 deg2')
    expect(t).toContain('above 5,000')
    expect(t).toContain('The page uses the future tense')
    expect(t).toContain('close to NASA’s rounding')
    expect(t).not.toMatch(/photometric redshifts? (for|from) Euclid/i)
  })

  it('has no ranking word and every link opens in a new tab on https', () => {
    expect(t).not.toMatch(BANNED)
    const links = html.match(/<a [^>]*href="http[^"]*"[^>]*>/g) ?? []
    expect(links.length).toBeGreaterThan(25)
    for (const a of links) {
      expect(a).toContain('https://')
      expect(a).toContain('target="_blank"')
    }
  })
})

describe('Drawings 11 to 18 and their captions', () => {
  const draw = [
    ['Drawing 11', DrawingLadder, drawingLadderCaption],
    ['Drawing 12', DrawingRedshift, drawingRedshiftCaption],
    ['Drawing 13', DrawingBao, drawingBaoCaption],
    ['Drawing 14', DrawingScanning, drawingScanningCaption],
    ['Drawing 15', DrawingSeismology, drawingSeismologyCaption],
    ['Drawing 16', DrawingWideDeep, drawingWideDeepCaption],
    ['Drawing 17', DrawingStacking, drawingStackingCaption],
    ['Drawing 18', DrawingFunnel, drawingFunnelCaption],
  ] as const

  for (const [name, Drawing, caption] of draw) {
    it(`${name} is labelled and its caption is complete`, () => {
      const svg = clean(renderToStaticMarkup(createElement(Drawing)))
      expect(svg).toContain('role="img"')
      expect(svg).toContain(name)
      const c = text(clean(renderToStaticMarkup(createElement('div', null, caption()))))
      expect(c).toContain(`How to read ${name}`)
      expect(c).toContain('A worked moment')
      expect(c).toContain('Look at')
      expect(c).toContain('What it means')
      expect(c).toContain('Why it matters')
      expect(c).toContain('Where the real picture comes from')
      expect(c).toContain('Imagined for this page')
      expect(c).toContain('nothing is measured here')
      expect(c).not.toMatch(BANNED)
    })
  }

  it('uses no white', () => {
    for (const [, Drawing] of draw) expect(renderToStaticMarkup(createElement(Drawing)).toLowerCase()).not.toMatch(/#fff\b|#ffffff|white/)
  })
})
