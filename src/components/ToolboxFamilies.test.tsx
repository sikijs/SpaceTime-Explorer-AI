import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { ToolboxFamilies } from './ToolboxFamilies'
import {
  DrawingCoronagraph, DrawingPhaseCurve, DrawingSpectraModes, DrawingSpectrum, DrawingTransit, DrawingWobble,
  drawingCoronagraphCaption, drawingPhaseCurveCaption, drawingSpectraModesCaption, drawingSpectrumCaption, drawingTransitCaption, drawingWobbleCaption,
} from './ToolboxChapterPictures2'

// Render checks only (no browser): Chapter 10, build step 4: families 2 to 4 (glare, planets, spectroscopy).
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')
const BANNED = /\b(best|most capable|greatest|unique|unmatched|leading|first-class|world-class)\b/i

describe('The Toolbox, step 4: families 2 to 4', () => {
  const html = clean(renderToStaticMarkup(createElement(ToolboxFamilies, {})))
  const t = text(html)
  const usedBy = (id: string) => text(html.slice(html.indexOf(`used-by-${id}`), html.indexOf(`used-by-${id}`) + 700)).split('Why it matters')[0]

  it('has the three family headings', () => {
    expect(t).toContain('2. Blocking a star’s glare')
    expect(t).toContain('3. Finding and studying planets')
    expect(t).toContain('4. Splitting light into colours')
  })

  it('names the telescopes of the coronagraph card as the module has them, with Roman planned and Chandra absent', () => {
    const u = usedBy('coronagraph')
    expect(u).toContain('Hubble (Chapter 1)')
    expect(u).toContain('Webb (Chapter 6)')
    expect(u).toContain('Roman (Chapter 8, planned)')
    expect(u).not.toContain('Chandra')
  })

  it('names the other cards\' telescopes correctly (spot checks)', () => {
    expect(usedBy('transit')).toContain('TESS (Chapter 5)')
    expect(usedBy('transit')).toContain('Roman (Chapter 8, planned)')
    expect(usedBy('transmission-spectroscopy')).toMatch(/Hubble \(Chapter 1\) ?, ?Webb \(Chapter 6\)/)
    expect(usedBy('phase-curve')).toContain('Webb (Chapter 6)')
    expect(usedBy('astrometric-wobble')).toContain('Gaia (Chapter 4, planned)')
    expect(usedBy('x-ray-gratings')).toContain('Chandra (Chapter 2)')
    expect(usedBy('grism-spectroscopy')).toContain('Euclid (Chapter 7)')
    expect(usedBy('grism-spectroscopy')).toContain('Roman (Chapter 8, planned)')
    expect(usedBy('radial-velocity-spectroscopy')).toContain('Gaia (Chapter 4)')
  })

  it('keeps the source check\'s cautions in the wording', () => {
    expect(t).toContain('so it is a candidate and not yet a confirmed planet')
    expect(t).toContain('seven small hexagonal holes')
    expect(t).toContain('The page does not say that the mode finds planets')
    expect(t).toContain('up to 100 individual objects')
    expect(t).toContain('up to 200 targets at once')
    expect(t).toContain('do not use the word “slitless”')
    expect(t).toContain('That is an expectation, not a count of planets found')
    expect(t).toContain('so Roman’s use is planned')
  })

  it('has the starshade only as a "not used by these eight" note, with its page', () => {
    expect(html).toContain('data-testid="not-used-note"')
    expect(t).toContain('None of the eight telescopes uses one')
    expect(html).toContain('href="https://science.nasa.gov/science-research/science-enabling-technology/technology-highlights/starshade-enable-first-images-earth-sized-exoplanets/"')
  })

  it('takes its numbers from the module: Chapter 5\'s dips and NASA\'s 99.99999999 percent as one part in ten billion', () => {
    expect(t).toContain('about 1.056 percent')
    expect(t).toContain('about 0.0084 percent')
    expect(t).toContain('99.99999999 percent of a star’s light')
    expect(t).toContain('one part in every 10,000,000,000')
  })

  it('leaves out what the source check leaves out', () => {
    expect(t).not.toMatch(/radial[- ]velocity (method|planet)/i)
    expect(t).not.toContain('continuous')
    expect(t).not.toMatch(/difference imaging/i)
    expect(t).not.toMatch(/flares/i)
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

describe('Drawings 5 to 10 and their captions', () => {
  const draw = [
    ['Drawing 5', DrawingCoronagraph, drawingCoronagraphCaption],
    ['Drawing 6', DrawingTransit, drawingTransitCaption],
    ['Drawing 7', DrawingPhaseCurve, drawingPhaseCurveCaption],
    ['Drawing 8', DrawingWobble, drawingWobbleCaption],
    ['Drawing 9', DrawingSpectrum, drawingSpectrumCaption],
    ['Drawing 10', DrawingSpectraModes, drawingSpectraModesCaption],
  ] as const

  for (const [name, Drawing, caption] of draw) {
    it(`${name} is labelled and its caption is complete: elements, worked moment, three-part items, where it comes from`, () => {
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
