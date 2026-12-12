import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { WormholeExperiment } from './WormholeExperiment'
import { WormholeArtFigure } from './WormholeImages'
import { WormholeFieldGuide } from './WormholeFieldGuide'
import { ECHO_SEARCHES, MASS_DEFINITIONS, bayesFactorFromLog, resultsCheckUp, surfaceFractionPhrase, throatRadiusFraction } from '../physics/wormholes'
import { WormholeTutor } from './WormholeTutor'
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
    for (const href of ['ligo.caltech.edu/page/what-are-gw', 'science.nasa.gov/universe/black-holes', 'spaceplace.nasa.gov/what-is-gravity', 'nist.gov/news-events/news/2013/10/reins-casimir']) expect(rest).toContain(href)
    // the two pages that hint at Prediction 2 are held back until after the run (re-audit 2026-12-12)
    for (const held of ['ntrs.nasa.gov/citations/20200000366', 'cosmicopia.gsfc.nasa.gov']) expect(rest).not.toContain(held)
    expect(rest).toContain('gravitational-wave echoes (as of 12 December 2026)')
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
      'The best-known negative energy we have measured: the Casimir effect',
      'Do the quantum rules allow it?',
      'What has been searched for: echoes',
      'A wormhole on a quantum computer',
      'How to read a wormhole headline',
      'Where to next',
      'Where the guide’s facts come from',
    ])
      expect(html).toContain(title)
  })

  it('every link opens in a new tab, and nothing links Morris and Thorne\'s paper, archive.org or a publisher\'s paywalled full text', () => {
    const anchors = [...html.matchAll(/<a [^>]*href="https?:[^"]*"[^>]*>/g)].map((m) => m[0])
    expect(anchors.length).toBeGreaterThan(20)
    for (const a of anchors) {
      expect(a).toContain('target="_blank"')
      expect(a).toContain('rel="noopener noreferrer"')
      expect(a).not.toContain('nature.com')
      expect(a).not.toContain('aip.org')
      expect(a).not.toContain('archive.org')
    }
    expect(html).toContain('The Nature paper’s page was fetched, but only its abstract is free')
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
    expect(html).toContain('This is a disagreement between researchers, not a settled verdict')
    expect(html).toContain('Morris and Thorne (1988) beyond its abstract')
    expect(html).toContain('This page’s own')
  })

  it('includes the art picture once, marked imagined, and no guess mark or white', () => {
    expect(html.match(/nasa-bossinas-wormhole-art\.jpg/g)).toHaveLength(1)
    expect(html).toContain('Imagined:')
    expect(html).not.toContain('YOUR GUESS')
  })
})

describe('Evidence 1 re-audit corrections (2026-12-12)', () => {
  const page = clean(renderToStaticMarkup(createElement(WormholeExperiment, {})))
  const results = clean(renderToStaticMarkup(createElement(WormholeResults, { crossGuess: 'no', massGuess: 'm27' })))
  const text = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').replace(/ ([;.,:])/g, '$1')
  const explained = clean(renderToStaticMarkup(createElement(WormholeTutor, { crossPrediction: 'no', massPrediction: 'm27', initialStep: 'explained' })))
  const guide = clean(renderToStaticMarkup(createElement(WormholeFieldGuide)))

  it('opens with the hook about the 2022 headlines, before "The question", and gives no answer to either prediction (§12)', () => {
    const hook = page.indexOf('A wormhole in a computer?')
    expect(hook).toBeGreaterThan(-1)
    expect(hook).toBeLessThan(page.indexOf('The question.'))
    const t = text(page.slice(hook, page.indexOf('The question.')))
    for (const needed of ['30 November 2022', 'Google, Caltech and Fermilab', 'has not created an actual wormhole', 'Make your guesses first']) expect(t).toContain(needed)
    for (const spoiler of ['pinches', 'closes', 'Jupiter', 'negative mass', 'kg', 'cannot cross', 'shut']) expect(t).not.toContain(spoiler)
  })

  it('says "December 2026" in the status line, the links paragraph and the results box, and no "October 2026" is left', () => {
    expect(page).toContain('Status as of December 2026: Open.')
    expect(page).toContain('The sources were last checked on 12 December 2026.')
    expect(page).not.toContain('October 2026')
    expect(results).toContain('Where this stands (as of December 2026): Open.')
    expect(results).not.toContain('October 2026')
  })

  it('the introduction says "subtitle", not "own words"', () => {
    expect(text(page)).toContain('wrote it up with the subtitle “a tool for teaching general relativity”')
    expect(page).not.toContain('own words, as')
  })

  it('"the only negative energy" is gone from every part of the page', () => {
    for (const html of [page, results, explained, guide]) {
      expect(text(html)).not.toMatch(/the only negative energy|only negative energy anyone|The one negative energy|the only direct measurement/)
    }
    // Control 2 is in Part 2, which appears only after the first run, so it is read from the source
    const source = readFileSync('src/components/WormholeExperiment.tsx', 'utf8')
    expect(source).toContain('best-known, most directly measured example of an energy below that of empty space')
    expect(source).not.toMatch(/the only negative energy|only negative energy anyone/)
    expect(readFileSync('src/components/WormholePictures.tsx', 'utf8')).toContain('the best-known negative energy we can measure is a tiny fraction')
    expect(text(explained)).toContain('a real negative energy, whose force has been measured')
  })

  it('Table 3 gives the Lai result as a LOG Bayes factor of 1.87 and the Bayes factor as about 6.5, and does not call 1.87 a Bayes factor', () => {
    const t = text(results)
    expect(t).toContain(`log Bayes factor of ${ECHO_SEARCHES[1].logBayesFactor}`)
    expect(t).toContain(`so the Bayes factor itself is about ${bayesFactorFromLog(1.87).toFixed(1)}`)
    expect(t).toContain('about 6.5')
    expect(t).not.toContain('a Bayes factor of 1.87')
  })

  it('Table 1 explains the two ways of adding up the mass with the module\'s numbers, and the check-up row no longer calls the other formula "a summary\'s"', () => {
    const t = text(results)
    expect(t).toContain('the proper volume')
    expect(t).toContain('the coordinate volume')
    expect(t).toContain(`${MASS_DEFINITIONS.properVolumeJupiters(1).toFixed(2)} Jupiters`)
    expect(t).toContain(`${MASS_DEFINITIONS.coordinateVolumeJupiters(1).toFixed(2)} Jupiters`)
    expect(t).toContain('π ÷ 2 = 1.57 times')
    expect(t).toContain('Maeda’s paper, comes to 1.88 Jupiters')
    expect(t).toContain('the same density added up over the coordinate volume')
    expect(t).not.toContain('a secondary summary’s formula')
    expect(t).toContain('a wormhole whose negative energy is cut off close to the throat needs less')
  })

  it('the plate area is said as a percent of the universe\'s surface at the check-up gap, from the module\'s phrase', () => {
    const c = resultsCheckUp()
    const phrase = surfaceFractionPhrase(c.fractionOfUniverseSurface)
    expect(phrase.kind).toBe('percent')
    expect(text(results)).toContain(`plates covering about ${phrase.value} percent of the surface of the observable universe`)
    expect(text(explained)).toContain(`plates covering about ${phrase.value} percent of the surface of the observable universe`)
    expect(text(results)).not.toMatch(/0\.18 times/)
  })

  it('the debate is the published Nature exchange, with Weinstein called a commentary; the held-back plain pages and Casimir precisions are in the list after the run', () => {
    const t = text(results)
    expect(results).toContain('doi.org/10.1038/s41586-025-08939-7')
    expect(results).toContain('doi.org/10.1038/s41586-025-08995-z')
    expect(t).toContain('one author’s commentary on the debate')
    expect(t).not.toContain('a 2023 paper debating it')
    expect(results).toContain('arxiv.org/abs/physics/9805038')
    expect(results).toContain('arxiv.org/abs/quant-ph/0203002')
    expect(results).toContain('arxiv.org/abs/2603.19021')
    expect(t).toContain('Plainer pages, held back until now')
    expect(results).toContain('cosmicopia.gsfc.nasa.gov')
    expect(results).toContain('ntrs.nasa.gov/citations/20200000366')
    expect(t).toContain('a conference paper (10 November 2019)')
    expect(t).toContain('“Generic wormhole throats”')
    expect(t).not.toContain('Geometric wormhole throats')
  })

  it('tutor points 2, 3, 5 and 7 carry the corrections: tension as the strict meaning, two mass formulas, Caltech\'s sentence, what was confirmed in open papers', () => {
    const t = text(explained)
    expect(t).toContain('what a throat needs is a tension, a pull along the radius, larger than the energy density')
    expect(t).toContain('Adding the energy up a second way (the coordinate volume) gives')
    expect(t).not.toContain('from a summary, gives')
    expect(t).toContain('Caltech’s own press release says it “has not created an actual wormhole”')
    expect(t).toContain('I read its abstract, and I read open papers that reproduce its equations')
    expect(t).toContain('the collaboration that runs the detectors reported in March 2026')
    expect(t).not.toContain('No paper was read in full.')
  })

  it('the field guide has the Casimir force precisions, squeezed light as a pointer, the new echo results and the Nature exchange, and says what was not read', () => {
    const t = text(guide)
    expect(t).toContain('What was measured was a force; the energy is worked out from theory')
    expect(t).toContain('found it within about 1 percent at the closest gap')
    expect(t).toContain('reached about 15 percent')
    expect(t).toContain('squeezed light')
    expect(t).toContain('We found no plain official page that says so')
    expect(t).toContain('We find no evidence for post-merger echoes in the events that were analyzed')
    expect(t).toContain('do not survive more than a few orbital periods')
    expect(t).toContain('for one particular model')
    expect(t).toContain('it is meaningful to ask only about the interpretation of particular processes')
    expect(t).toContain('has not created an actual wormhole')
    expect(t).toContain('Weinstein, which the guide links, is one author’s report of an earlier stage')
    expect(t).toContain('pages read 3 and 12 December 2026')
    expect(t).toContain('Morris and Thorne (1988) beyond its abstract')
    expect(guide).toContain('arxiv.org/abs/2610.13206')
  })

  it('the Words box says the Casimir force has been measured, gives the log Bayes factor, and after the run gives Morris and Thorne\'s own anchor', () => {
    const before = wormholeReferenceEntries(false).map((e) => `${e.term} ${e.meaning}`).join(' ')
    const after = wormholeReferenceEntries(true).map((e) => `${e.term} ${e.meaning}`).join(' ')
    expect(before).toContain('Its force has been measured.')
    expect(before).toContain('natural logarithm, written ln B or the log Bayes factor')
    expect(before).not.toContain('Morris and Thorne’s own anchor')
    expect(after).toContain('Morris and Thorne’s own anchor is the pressure at the centre of the most massive neutron stars, for a throat 20 kilometres round')
  })
})

