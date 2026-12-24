import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { ToolboxChapter } from './ToolboxChapter'
import { DrawingLensGeometry, DrawingMicrolensing, DrawingStrongWeak, DrawingTimeDelay, drawingLensGeometryCaption, drawingMicrolensingCaption, drawingStrongWeakCaption, drawingTimeDelayCaption, coinComparison } from './ToolboxChapterPictures'
import { TECHNIQUES, telescopesFor, usageGrid } from '../physics/techniqueToolbox'

// Render checks only (no browser): Chapter 10, build step 3: the introduction, the grid and the lensing family.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')
const BANNED = /\b(best|most capable|greatest|unique|unmatched|leading|first-class|world-class)\b/i

describe('The Toolbox, step 3', () => {
  const html = clean(renderToStaticMarkup(createElement(ToolboxChapter, {})))
  const t = text(html)

  it('has its heading and an introduction that explains a technique and says there is no experiment and no guess', () => {
    expect(t).toContain('The Toolbox: How the Eight Telescopes Look')
    expect(t).toContain('Each way of looking is called a technique')
    expect(t).toContain('It adds no experiment and asks for no guess')
  })

  it('says how a telescope comes to be named, what "planned" means and that it is a snapshot of December 2026', () => {
    expect(t).toContain('A telescope is named only where a page from NASA, ESA or the mission itself says that it does it')
    expect(t).toContain('“Planned” means')
    expect(t).toContain('snapshot of December 2026')
  })

  it('has the grid: one row for every named technique and one column for each of the eight telescopes', () => {
    const rows = usageGrid()
    expect(rows).toHaveLength(TECHNIQUES.filter((x) => !x.overview).length)
    for (const name of ['Hubble', 'Chandra', 'Planck', 'Gaia', 'TESS', 'Webb', 'Euclid', 'Roman']) expect(t).toContain(name)
    expect(html.split('<tr').length - 1).toBe(rows.length + 1)
  })

  it('links a grid row to its card for the all twelve families, now that all are built', () => {
    expect(html).toContain('href="#tb-strong-lensing"')
    expect(html).toContain('id="tb-strong-lensing"')
    expect(html).toContain('href="#tb-coronagraph"')
    expect(html).toContain('href="#tb-x-ray-gratings"')
    expect(html).toContain('href="#tb-deep-fields"')
    expect(html).toContain('href="#tb-nested-mirrors"')
    expect(html).toContain('href="#tb-sz-clusters"')
    expect(html).toContain('href="#tb-cooled-detectors"')
  })

  it('has the overview card, the six lensing cards and the cards of families 2 to 4', () => {
    for (const id of ['coronagraph', 'aperture-masking', 'transit', 'transmission-spectroscopy', 'phase-curve', 'direct-imaging', 'astrometric-wobble', 'eclipse-timing', 'slit-spectroscopy', 'multi-object-spectroscopy', 'integral-field-spectroscopy', 'grism-spectroscopy', 'uv-spectroscopy', 'radial-velocity-spectroscopy', 'colour-spectra', 'x-ray-gratings', 'x-ray-ccd-spectroscopy', 'prism-spectroscopy']) {
      expect(html).toContain(`data-testid="card-${id}"`)
    }
    for (const id of ['lens-overview', 'strong-lensing', 'weak-lensing', 'microlensing', 'astrometric-microlensing', 'cmb-lensing', 'time-delays']) {
      expect(html).toContain(`data-testid="card-${id}"`)
    }
  })

  it('names, on each card, the telescopes that the module lists, with their chapters, and Roman as planned', () => {
    const strong = text(html.slice(html.indexOf('used-by-strong-lensing'), html.indexOf('used-by-strong-lensing') + 600))
    expect(strong).toContain('Hubble (Chapter 1)')
    expect(strong).toContain('Gaia (Chapter 4)')
    expect(strong).toContain('Webb (Chapter 6)')
    expect(strong).toContain('Euclid (Chapter 7)')
    expect(strong).toContain('Roman (Chapter 8, planned)')
    expect(strong).not.toContain('Chandra')
    expect(telescopesFor('strong-lensing')).toEqual(['hubble', 'gaia', 'webb', 'euclid', 'roman'])
  })

  it('keeps the corrected numbers: 381 of 3,760,032 for Gaia, two Gaia microlensing counts and two Euclid counts that are not added', () => {
    expect(t).toContain('3,760,032')
    expect(t).toContain('381')
    expect(t).toContain('445')
    expect(t).toContain('363 events')
    expect(t).toContain('1,360')
    expect(t).toContain('about 15,000 strong-lens candidates')
    expect(t).toContain('about 500 lenses')
    expect(t).toContain('should not be added together')
  })

  it('words Roman\'s numbers as expectations and gives the Hubble constant with its give-or-take', () => {
    expect(t).toContain('That is an expectation, not a result')
    expect(t).toContain('These are expectations, and Roman is still being tested')
    expect(t).toContain('75.4 kilometres per second per megaparsec, plus 8.1 or minus 5.5')
  })

  it('does the coin sum from the module (a 1 cm coin, about 1,031 km, for 2 milliarcseconds)', () => {
    expect(coinComparison().km).toBeCloseTo(1031.2, 0)
    expect(t).toContain('about 1,031 kilometres away')
  })

  it('has no ranking word and no unsupported "first" or "best" claim', () => {
    expect(t).not.toMatch(BANNED)
  })

  it('opens every link in a new tab and links only to https pages', () => {
    const links = html.match(/<a [^>]*href="http[^"]*"[^>]*>/g) ?? []
    expect(links.length).toBeGreaterThan(10)
    for (const a of links) {
      expect(a).toContain('https://')
      expect(a).toContain('target="_blank"')
    }
  })

  it('has no prediction, no run button and no tutor', () => {
    expect(t).not.toMatch(/Run\b/)
    expect(t).not.toMatch(/Your guess|YOUR GUESS/)
  })
})

describe('the four lensing drawings and their captions', () => {
  const draw = [
    ['Drawing 1', DrawingLensGeometry, drawingLensGeometryCaption],
    ['Drawing 2', DrawingStrongWeak, drawingStrongWeakCaption],
    ['Drawing 3', DrawingMicrolensing, drawingMicrolensingCaption],
    ['Drawing 4', DrawingTimeDelay, drawingTimeDelayCaption],
  ] as const

  for (const [name, Drawing, caption] of draw) {
    it(`${name} is labelled, and its caption names every element, gives a worked moment, three-part "what to look for" items and where the picture comes from`, () => {
      const svg = clean(renderToStaticMarkup(createElement(Drawing)))
      expect(svg).toContain('role="img"')
      expect(svg).toContain(name)
      const c = text(clean(renderToStaticMarkup(createElement('div', null, caption()))))
      expect(c).toContain(`How to read ${name}`)
      expect(c).toContain('A worked moment')
      expect(c).toContain('What to look for')
      expect(c).toContain('Look at')
      expect(c).toContain('What it means')
      expect(c).toContain('Why it matters')
      expect(c).toContain('Where the real picture comes from')
      expect(c).toContain('Imagined for this page')
      expect(c).toContain('nothing is measured here')
      expect(c).not.toMatch(BANNED)
    })
  }

  it('uses no white, which is kept for a learner\'s guess in other chapters', () => {
    for (const [, Drawing] of draw) {
      const svg = renderToStaticMarkup(createElement(Drawing)).toLowerCase()
      expect(svg).not.toMatch(/#fff\b|#ffffff|white/)
    }
  })
})
