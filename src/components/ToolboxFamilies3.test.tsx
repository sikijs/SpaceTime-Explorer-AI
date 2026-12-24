import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { ToolboxFamiliesThree } from './ToolboxFamilies3'
import { ToolboxLinksList, ToolboxWhatThisPageIs, ToolboxWordsBox } from './ToolboxExtras'
import { ToolboxChapter } from './ToolboxChapter'
import { TECHNIQUES } from '../physics/techniqueToolbox'
import {
  DrawingBullet, DrawingComponents, DrawingDeformable, DrawingNestedMirrors, DrawingPlanckDetectors, DrawingSz,
  drawingBulletCaption, drawingComponentsCaption, drawingDeformableCaption, drawingNestedMirrorsCaption, drawingPlanckDetectorsCaption, drawingSzCaption,
} from './ToolboxChapterPictures4'

// Render checks only (no browser): Chapter 10, build step 6: families 9 to 12, the Words box, the links list and the closing note.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')
const BANNED = /\b(best|most capable|greatest|unique|unmatched|leading|first-class|world-class)\b/i

describe('The Toolbox, step 6: families 9 to 12', () => {
  const html = clean(renderToStaticMarkup(createElement(ToolboxFamiliesThree, {})))
  const t = text(html)
  const usedBy = (id: string) => text(html.slice(html.indexOf(`used-by-${id}`), html.indexOf(`used-by-${id}`) + 700)).split('Why it matters')[0]

  it('has the four family headings and the eleven cards', () => {
    for (const h of ['9. The oldest light', '10. X-ray tricks', '11. Putting two kinds of evidence together', '12. The craft inside the telescope']) expect(t).toContain(h)
    for (const id of ['microwave-detectors', 'polarisation', 'component-separation', 'sz-clusters', 'dipole-calibration', 'nested-mirrors', 'gas-vs-lensing', 'multi-messenger', 'mirror-alignment', 'deformable-mirrors', 'cooled-detectors']) {
      expect(html).toContain(`data-testid="card-${id}"`)
    }
  })

  it('names the telescopes as the module has them: Planck for the oldest light, Chandra and Webb for the Bullet Cluster, Roman planned', () => {
    expect(usedBy('microwave-detectors')).toContain('Planck (Chapter 3)')
    expect(usedBy('nested-mirrors')).toContain('Chandra (Chapter 2)')
    const bullet = usedBy('gas-vs-lensing')
    expect(bullet).toContain('Chandra (Chapter 2)')
    expect(bullet).toContain('Webb (Chapter 6)')
    expect(bullet).not.toContain('Hubble')
    expect(usedBy('multi-messenger')).toContain('Hubble (Chapter 1)')
    expect(usedBy('deformable-mirrors')).toContain('Roman (Chapter 8, planned)')
    expect(usedBy('mirror-alignment')).toContain('Webb (Chapter 6)')
  })

  it('takes Planck\'s numbers from Chapter 3: 22 receivers, 52 bolometers, -273.05 °C, about 27 times colder, 217 GHz', () => {
    expect(t).toContain('22 tuned radio receivers')
    expect(t).toContain('52 bolometric detectors')
    expect(t).toContain('-273.05 °C')
    expect(t).toContain('about 27 times colder')
    expect(t).toContain('217 GHz')
    expect(t).toContain('about 3.4 thousandths of a degree')
  })

  it('keeps the source check\'s cautions: no cluster count, ground-only mirror alignment, the Bullet Cluster layers, no first-look date', () => {
    expect(t).toContain('This card gives no count of the clusters Planck found')
    expect(t).toContain('it does not describe how the mirror was lined up in orbit')
    expect(t).toContain('the blue represents the dark matter, which was precisely mapped by researchers with Webb’s detailed imaging')
    expect(t).toContain('Chandra does not make the lensing map itself')
    expect(t).toContain('The page does not say when Hubble first looked')
    expect(t).toContain('The phrase “grazing incidence” is NASA Imagine’s, not Chandra’s')
    expect(t).toContain('so its use is planned')
    expect(t).not.toMatch(/1,?600 clusters/)
    expect(t).not.toMatch(/hard to explain/i)
  })

  it('has no ranking word and every link opens in a new tab on https', () => {
    expect(t).not.toMatch(BANNED)
    const links = html.match(/<a [^>]*href="http[^"]*"[^>]*>/g) ?? []
    expect(links.length).toBeGreaterThan(10)
    for (const a of links) {
      expect(a).toContain('https://')
      expect(a).toContain('target="_blank"')
    }
  })
})

describe('the Words box, the links list and the closing note', () => {
  const words = clean(renderToStaticMarkup(createElement(ToolboxWordsBox, {})))
  const links = clean(renderToStaticMarkup(createElement(ToolboxLinksList, {})))
  const end = clean(renderToStaticMarkup(createElement(ToolboxWhatThisPageIs, {})))

  it('has a collapsed "Words and formulas" box with the new words and seven formulas with worked numbers from the modules', () => {
    expect(words).toContain('<details')
    expect(words).not.toContain('<details open')
    const t = text(words)
    expect(t).toContain('Words and formulas')
    for (const w of ['technique', 'spectrum', 'light curve', 'redshift (z)', 'parallax', 'coronagraph', 'transit', 'grism', 'candidate', 'planned']) expect(t).toContain(`${w}:`)
    expect(t).toContain('about 1.056 percent')
    expect(t).toContain('0.1 arcsecond')
    expect(t).toContain('972.8 nm')
    expect(t).toContain('4 times dimmer')
    expect(t).toContain('about 1,031 km')
    expect(t).toContain('one part in every 10,000,000,000')
    expect(t).toContain('81 days')
  })

  it('has a "Want to know more?" list of pages that were read, each in a new tab, and says plainly where no plain page was found', () => {
    expect(text(links)).toContain('Want to know more?')
    const anchors = links.match(/<a [^>]*href="[^"]*"[^>]*>/g) ?? []
    expect(anchors.length).toBeGreaterThanOrEqual(10)
    for (const a of anchors) {
      expect(a).toContain('https://')
      expect(a).toContain('target="_blank"')
    }
    expect(text(links)).toContain('link nothing that was not read')
  })

  it('has a closing note that says it is a snapshot of December 2026 and that an empty cell means nothing was found', () => {
    const t = text(end)
    expect(t).toContain('snapshot of December 2026')
    expect(t).toContain('an empty cell in the grid means that nothing was found')
    expect(t).toContain('The entries for Roman are all planned')
  })
})

describe('the whole chapter, now that all twelve families are built', () => {
  const html = clean(renderToStaticMarkup(createElement(ToolboxChapter, {})))
  const t = text(html)

  it('has a card for every named technique in the module and the lensing overview card', () => {
    for (const tech of TECHNIQUES) expect(html, tech.id).toContain(`data-testid="card-${tech.id}"`)
  })

  it('has the Words box and the links before the grid, and the closing note after the last card', () => {
    const i = (s: string) => html.indexOf(s)
    expect(i('data-testid="words-box"')).toBeGreaterThan(0)
    expect(i('data-testid="words-box"')).toBeLessThan(i('id="toolbox-grid"'))
    expect(i('data-testid="toolbox-links"')).toBeLessThan(i('id="toolbox-grid"'))
    expect(i('data-testid="toolbox-what-this-page-is"')).toBeGreaterThan(i('data-testid="card-cooled-detectors"'))
    expect(t).not.toMatch(BANNED)
  })
})

describe('Drawings 19 to 24 and their captions', () => {
  const draw = [
    ['Drawing 19', DrawingPlanckDetectors, drawingPlanckDetectorsCaption],
    ['Drawing 20', DrawingComponents, drawingComponentsCaption],
    ['Drawing 21', DrawingSz, drawingSzCaption],
    ['Drawing 22', DrawingNestedMirrors, drawingNestedMirrorsCaption],
    ['Drawing 23', DrawingBullet, drawingBulletCaption],
    ['Drawing 24', DrawingDeformable, drawingDeformableCaption],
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
