import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { WormholeExperiment } from './WormholeExperiment'
import { WormholeArtFigure } from './WormholeImages'
import { WormholeFieldGuide } from './WormholeFieldGuide'
import { throatRadiusFraction } from '../physics/wormholes'
import { WormholeResults } from './WormholeResults'
import { wormholeReferenceEntries } from './WormholeWordsBox'

// Render checks only (no browser): the audit's Stage 1 additions (the ESO picture with its credit, the always-visible Start over). They do not check how the page looks.
const clean = (html: string) => html.replace(/<!-- -->/g, '')

describe('Evidence 1 renders at rest (audit, Stage 1)', () => {
  const html = clean(renderToStaticMarkup(createElement(WormholeExperiment, {})))

  it('shows the ESO picture with its full credit, licence and a "Where the real picture comes from" line, marked imagined', () => {
    expect(html).toContain('images/evidence-wormhole/eso-wormhole.jpg')
    expect(html).toContain('ESO/L. Calçada')
    expect(html).toContain('creativecommons.org/licenses/by/4.0')
    expect(html).toContain('supernova.eso.org/exhibition/images/1209b-wormhole_cc')
    expect(html).toContain('A resized copy')
    expect(html).toContain('Where the real picture comes from')
    expect(html).toContain('No wormhole has ever been seen')
  })

  it('shows Start over from the first screen, greyed out, and no locked note yet', () => {
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
    expect(html).not.toContain('Your prediction is locked')
  })

  it('does not show Part 2, 3 or 4 before the first run', () => {
    expect(html).toContain('Part 1: Predict, then watch')
    expect(html).not.toContain('Part 2: Now try it yourself')
    expect(html).not.toContain('Part 3: The results')
    expect(html).not.toContain('Part 4: The tutor')
  })
})

describe('Evidence 1 art picture (Part 4, audit)', () => {
  const html = clean(renderToStaticMarkup(createElement(WormholeArtFigure)))
  it('shows the Bossinas art with credit, public-domain and NASA wording, and marks it imagined and not in the model', () => {
    expect(html).toContain('images/evidence-wormhole/nasa-bossinas-wormhole-art.jpg')
    expect(html).toContain('Les Bossinas (Cortez III Service Corp.), 1998, for NASA')
    expect(html).toContain('Public domain')
    expect(html).toContain('NASA’s media usage guidelines')
    expect(html).toContain('not</em> what this page')
    expect(html).toContain('Where the real picture comes from')
  })
})

describe('Evidence 1 words box and links (audit, Stage 2)', () => {
  const rest = clean(renderToStaticMarkup(createElement(WormholeExperiment, {})))
  const before = wormholeReferenceEntries(false)
  const after = wormholeReferenceEntries(true)
  const text = (e: { term: string; meaning: string }[]) => e.map((x) => `${x.term} ${x.meaning}`).join(' ')

  it('shows the Words and formulas box and the Some new words line from the first screen', () => {
    expect(rest).toContain('Words and formulas')
    expect(rest).toContain('Some new words')
    expect(rest).toContain('Null energy condition')
    expect(rest).toContain('Bayes factor')
  })

  it('holds every formula and worked number back until the first Run has finished (CLAUDE.md §12)', () => {
    const t = text(before)
    expect(t).toContain('appear here after the run')
    for (const giveaway of ['2.1 × 10²⁷', '1.11', '4.8 × 10⁴²', '4.3 × 10⁻¹⁰', 'π × b₀ × c²', 'Formula 1']) expect(t).not.toContain(giveaway)
    expect(rest).not.toContain('Formula 1: the mass')
  })

  it('shows the five formulas after the run, with the physics module’s numbers', () => {
    const t = text(after)
    for (const piece of ['Formula 1', 'Formula 2', 'Formula 3', 'Formula 4', 'Formula 5']) expect(t).toContain(piece)
    expect(t).toContain('2.1 × 10²⁷ kg')
    expect(t).toContain('1.11 Jupiters')
    expect(t).toContain('0.71 Jupiters')
    expect(t).toContain('4.8 × 10⁴² Pa')
    expect(t).toContain('5.4 × 10³⁵ Pa')
    expect(t).toContain('4.3 × 10⁻¹⁰ J per m²')
  })

  it('lists the new links before Part 1 and the no-plain-page note, each link opening in a new tab', () => {
    for (const href of ['ligo.caltech.edu/page/what-are-gw', 'ntrs.nasa.gov/citations/20200000366']) expect(rest).toContain(href)
    expect(rest).toContain('gravitational-wave echoes (as of 3 December 2026)')
    for (const m of rest.matchAll(/<a [^>]*href="https?:[^"]*"[^>]*>/g)) {
      expect(m[0]).toContain('target="_blank"')
      expect(m[0]).toContain('rel="noopener noreferrer"')
    }
  })

  it('lists the two APS abstract pages after the run and names Morris and Thorne without a link', () => {
    const html = clean(renderToStaticMarkup(createElement(WormholeResults, { crossGuess: 'no', massGuess: 'm27' })))
    expect(html).toContain('journals.aps.org/pr/abstract/10.1103/PhysRev.128.919')
    expect(html).toContain('journals.aps.org/pr/abstract/10.1103/PhysRev.48.73')
    expect(html).toContain('Only the abstract is free')
    expect(html).toContain('Morris and Thorne')
    expect(html).not.toMatch(/<a [^>]*>[^<]*Morris and Thorne, /)
    expect(html).toContain('The full text could not be read for this page')
  })
})

describe('Evidence 1 field guide (audit, Stage 3)', () => {
  const html = clean(renderToStaticMarkup(createElement(WormholeFieldGuide)))

  it('has the eight sections, Where to next and the source note', () => {
    for (const title of [
      'A tunnel, a particle, a pinch',
      'Watch the simplest throat close',
      'Why holding a tunnel open needs negative energy',
      'The one negative energy we have measured: the Casimir effect',
      'Do the quantum rules allow it?',
      'What has been searched for: echoes',
      'A wormhole on a quantum computer',
      'How to read a wormhole headline',
      'Where to next',
      'Where the guide’s facts come from',
    ])
      expect(html).toContain(title)
  })

  it('every link opens in a new tab, and nothing links Morris and Thorne or the Nature paper (not read)', () => {
    const anchors = [...html.matchAll(/<a [^>]*href="https?:[^"]*"[^>]*>/g)].map((m) => m[0])
    expect(anchors.length).toBeGreaterThan(20)
    for (const a of anchors) {
      expect(a).toContain('target="_blank"')
      expect(a).toContain('rel="noopener noreferrer"')
      expect(a).not.toContain('nature.com')
      expect(a).not.toContain('aip.org')
      expect(a).not.toContain('archive.org')
    }
    expect(html).toContain('The Nature paper’s own page could not be fetched')
  })

  it('the slider starts at T = 0.5 and shows the physics module’s value for it', () => {
    expect(html).toContain('type="range"')
    expect(html).toContain(`T = 0.50: the throat is ${throatRadiusFraction(0.5).toFixed(2)} of its opening size`)
    expect(html).toContain('max="0.99"')
  })

  it('states the sourced figures from the module: 7 plus 2 qubits, 9 in all, 5%, 0.6 to 6 micrometres, 1.87, 50 percent more noise', () => {
    expect(html).toContain('7 qubits plus 2 more')
    expect(html).toContain('9 in all')
    expect(html).toContain('at the level of 5%')
    expect(html).toContain('0.6 to 6 micrometres')
    expect(html).toContain('natural logarithm is 1.87')
    expect(html).toContain('with 50 percent more noise')
    expect(html).toContain('4.3 × 10⁻¹⁰ joules per square metre')
  })

  it('says plainly that the Caltech team answered “No”, flags the debate as one author’s report and names what was not read', () => {
    expect(html).toContain('“No.”')
    expect(html).toContain('one author’s report of a debate')
    expect(html).toContain('Morris and Thorne (1988) in any form')
    expect(html).toContain('This page’s own')
  })

  it('includes the art picture once, marked imagined, and no guess mark or white', () => {
    expect(html.match(/nasa-bossinas-wormhole-art\.jpg/g)).toHaveLength(1)
    expect(html).toContain('Imagined:')
    expect(html).not.toContain('YOUR GUESS')
  })
})
