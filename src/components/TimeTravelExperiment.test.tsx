import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { TimeTravelExperiment } from './TimeTravelExperiment'
import { TimeTravelFoldedSheetFigure, TimeTravelGpsFigure } from './TimeTravelImages'
import { TimeTravelResults } from './TimeTravelResults'
import { TimeTravelFieldGuide } from './TimeTravelFieldGuide'
import { TimeTravelTutor } from './TimeTravelTutor'
import { BEFORE_CHOICES, CLOCK_CHOICES, buildUpTimeFigures, friendlyDuration } from '../physics/timeTravel'

const CLOCK_ID = CLOCK_CHOICES[0].id
const BEFORE_ID = BEFORE_CHOICES[0].id
import { TimeTravelWordsBox } from './TimeTravelWordsBox'
import { gpsClockFigures } from '../physics/timeTravel'
import { TimeTravelOpeningBlock, TimeTravelRealClocksBlock, TimeTravelStoriesBlock } from './TimeTravelIntroBlocks'

// Render checks only (no browser): the audit's Stage 1 additions (the two credited pictures, the always-visible Start over). They do not check how the page looks.
const clean = (html: string) => html.replace(/<!-- -->/g, '')

describe('Evidence 2 renders at rest (audit, Stage 1)', () => {
  const html = clean(renderToStaticMarkup(createElement(TimeTravelExperiment, {})))

  it('shows the NASA GPS orbits picture with its credit, guidelines link and a "Where the real picture comes from" line, and says no clock is drawn', () => {
    expect(html).toContain('images/evidence-time-travel/nasa-gps-orbits.jpg')
    expect(html).toContain('Kel Elkins')
    expect(html).toContain('svs.gsfc.nasa.gov/5627')
    expect(html).toContain('nasa.gov/multimedia/guidelines')
    expect(html).toContain('are not drawn')
    expect(html).toContain('Where the real picture comes from')
  })

  it('shows the ESO folded sheet with its CC BY 4.0 credit, marked imagined, and no answer to either prediction', () => {
    expect(html).toContain('images/evidence-wormhole/eso-wormhole.jpg')
    expect(html).toContain('ESO/L. Calçada')
    expect(html).toContain('creativecommons.org/licenses/by/4.0')
    expect(html).toContain('No wormhole has ever been seen')
    // The prediction buttons legitimately read "6 years" and "4 years", so check the two captions on their own (CLAUDE.md §12).
    const captions = clean(renderToStaticMarkup(createElement('div', null, createElement(TimeTravelGpsFigure), createElement(TimeTravelFoldedSheetFigure))))
    expect(captions).not.toMatch(/\b(6|4) years|4-year|before they left/)
  })

  it('places the pictures before Part 1', () => {
    const part1 = html.indexOf('Part 1: Predict, then watch')
    expect(html.indexOf('nasa-gps-orbits.jpg')).toBeLessThan(part1)
    expect(html.indexOf('eso-wormhole.jpg')).toBeLessThan(part1)
  })

  it('shows Start over from the first screen, greyed out, and no locked note yet', () => {
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
    expect(html).not.toContain('Your prediction is locked')
  })

  it('does not show Part 2, 3 or 4 before the first run', () => {
    expect(html).not.toContain('Part 2: Now try it yourself')
    expect(html).not.toContain('Part 3: The results')
    expect(html).not.toContain('Part 4: The tutor')
  })
})

describe('Evidence 2 added introduction (audit, Stage 1b)', () => {
  const html = clean(renderToStaticMarkup(createElement(TimeTravelExperiment, {})))
  const blocks = clean(renderToStaticMarkup(createElement('div', null, createElement(TimeTravelOpeningBlock), createElement(TimeTravelStoriesBlock), createElement(TimeTravelRealClocksBlock))))

  it('has the five approved blocks, before Part 1', () => {
    const part1 = html.indexOf('Part 1: Predict, then watch')
    for (const heading of ['Start with a strange fact', 'A universe that spins', 'A novel asked for a shortcut', 'The puzzle everyone asks about', 'Forward time travel is real, and very small']) {
      expect(html).toContain(heading)
      expect(html.indexOf(heading)).toBeLessThan(part1)
    }
  })

  it('keeps the approved order of the blocks and pictures', () => {
    const order = ['Start with a strange fact', 'The question.', 'eso-wormhole.jpg', 'A universe that spins', 'A novel asked for a shortcut', 'The puzzle everyone asks about', 'What is known today', 'nasa-gps-orbits.jpg', 'Forward time travel is real', 'What you will do']
    const at = order.map((x) => html.indexOf(x))
    expect(at.every((i) => i >= 0)).toBe(true)
    expect([...at].sort((a, b) => a - b)).toEqual(at)
  })

  it('states the verified figures in the clock table', () => {
    for (const fact of ['59 ± 10', '273 ± 7', '40 ± 23', '275 ± 21', '0.007 seconds', '28,800 km/h', '33 cm', '90 billionths', '38 millionths', 'about 7 millionths slow', '45 millionths fast', 'about 11 km', 'about 0.014 seconds']) {
      expect(blocks).toContain(fact)
    }
  })

  it('says the Contact link to the 1988 paper is not claimed, and that the page does not say our universe is like Gödel\'s', () => {
    expect(blocks).toContain('Neither says that the novel led to the 1988 paper')
    expect(blocks).toContain('this page does not either')
    expect(blocks).toContain('It does not say our universe is built like this')
  })

  it('does not give either prediction\'s answer, draw a traveller, or mention chronology protection (CLAUDE.md §12)', () => {
    expect(blocks).not.toMatch(/\b(6|4) years|4-year|0\.8 ?c|before they left|chronology protection|Hawking/i)
    expect(blocks).toContain('say that a path back in time exists, and it does not resolve the grandfather paradox')
  })

  it('lists the new links before Part 1, each opening in a new tab', () => {
    const part1 = html.indexOf('Part 1: Predict, then watch')
    for (const href of ['esa.int/ESA_Multimedia/Images/2019/02/Timing_is_everything', 'nist.gov/atomic-clocks/a-powerful-tool-for-science/putting-einstein-test"', 'dvidshub.net/news/printable/407785', 'physicstoday.aip.org/features/relativity-and-the-global-positioning-system', 'paw.princeton.edu/article/physicist-hollywood', 'lindahall.org/about/news/scientist-of-the-day/kip-thorne', 'plato.stanford.edu/entries/Time-travel-phys']) {
      const i = html.indexOf(href)
      expect(i).toBeGreaterThan(-1)
      expect(i).toBeLessThan(part1)
    }
    expect(html).toContain('Seeing none does not prove none can exist')
  })
})

describe('Evidence 2 Words and formulas box, links and sources line (audit, Stage 2)', () => {
  const html = clean(renderToStaticMarkup(createElement(TimeTravelExperiment, {})))
  const before = clean(renderToStaticMarkup(createElement(TimeTravelWordsBox, { afterRun: false })))
  const after = clean(renderToStaticMarkup(createElement(TimeTravelWordsBox, { afterRun: true })))
  const part1 = html.indexOf('Part 1: Predict, then watch')

  it('is a collapsed box above Part 1, with its words from the start', () => {
    const i = html.indexOf('<details')
    expect(i).toBeGreaterThan(-1)
    expect(i).toBeLessThan(part1)
    expect(html.slice(i, i + 200)).not.toContain(' open')
    for (const word of ['Time dilation', 'Atomic clock', '9,192,631,770', 'Microsecond', 'Spacetime diagram', 'Worldline', 'Gödel’s universe', 'Grandfather paradox', 'idealisation']) expect(before).toContain(word)
  })

  it('holds the page\'s own formulas, the run\'s numbers and chronology protection back until after the run (CLAUDE.md §12)', () => {
    for (const held of ['Moving clock.', 'The closed-path test', 'Time gained, at best', 'Smallest speed for a path back', '0.436', '6 years', '4 years', '3 years', 'Chronology protection']) {
      expect(before).not.toContain(held)
      expect(after).toContain(held)
    }
    expect(html).not.toContain('Smallest speed for a path back')
    expect(html).not.toContain('Time gained, at best.')
  })

  it('takes the GPS and light-distance numbers from the physics module', () => {
    const g = gpsClockFigures()
    expect(before).toContain(String(Math.round(g.positionErrorKmAfterOneDay)) + ' km')
    expect(before).toContain('38 millionths')
    expect(before).toContain('about 300 metres in a microsecond')
  })

  it('names the "Some new words" and lists the two new links before Part 1', () => {
    expect(html).toContain('Some new words')
    for (const href of ['nist.gov/how-do-you-measure-it/how-do-you-measure-second', 'science.nasa.gov/solar-system/10-things-einstein-got-right']) {
      const i = html.indexOf(href)
      expect(i).toBeGreaterThan(-1)
      expect(i).toBeLessThan(part1)
    }
  })

  it('records the four gaps under rule 3(c) with the search date', () => {
    for (const gap of ['light cones and spacetime diagrams', 'the twin paradox', 'a microsecond or a nanosecond', 'Searched on 3 December 2026']) expect(html).toContain(gap)
  })

  it('shows the updated sources line, the Hawking and Gödel record links and the Hafele and Keating note in the results', () => {
    const results = clean(renderToStaticMarkup(createElement(TimeTravelResults, { clockGuess: null, beforeGuess: null })))
    expect(results).toContain('which were read by a helper and not by the author in full detail')
    expect(results).not.toContain('search results and summaries. NASA')
    expect(results).toContain('inspirehep.net/literature/319817')
    expect(results).toContain('journals.aps.org/rmp/abstract/10.1103/RevModPhys.21.447')
    expect(results).toContain('Hafele and Keating')
    expect(results).toContain('refused our check on 3 December 2026')
  })
})

describe('Evidence 2 field guide (audit, Stage 3)', () => {
  const guide = clean(renderToStaticMarkup(createElement(TimeTravelFieldGuide)))

  it('has its seven sections, the source note and no picture', () => {
    for (const h of ['What the 1988 paper does and does not say', 'Try it: how long must the moving mouth travel?', 'spinning universe', 'What might stop a time machine', 'Quantum mechanics and the loop', 'How to read a time-travel headline', 'Where next', 'Where this guide comes from']) expect(guide).toContain(h)
    expect(guide).not.toContain('<img')
  })

  it('starts the slider at 0.8 c with the module\'s number (2.5 years), and says the arithmetic is the page\'s own', () => {
    expect(guide).toContain('At 0.80 c')
    expect(guide).toContain(friendlyDuration(buildUpTimeFigures(0.8).yearsNeeded))
    expect(guide).toContain('this page’s own arithmetic')
    expect(guide).toContain('they do not change the real pictures and tables')
  })

  it('says what the 1988 paper does not give, and does not state Kim and Thorne\'s verdict', () => {
    expect(guide).toContain('It gives no rule that compares the gap between the clocks with the light-travel time')
    expect(guide).toContain('the two sources we could read about it do not agree')
    expect(guide).not.toMatch(/Kim and Thorne (found|showed|argue|conclude)/)
  })

  it('links the sources read, each opening in a new tab', () => {
    for (const href of ['authors.library.caltech.edu/9262', 'journals.aps.org/rmp/abstract/10.1103/RevModPhys.21.447', 'inspirehep.net/literature/319817', 'arxiv.org/abs/hep-th/9202090', 'arxiv.org/abs/2101.08592', 'arxiv.org/abs/2408.06023', 'arxiv.org/abs/2509.19744', 'arxiv.org/abs/2607.27473', 'plato.stanford.edu/entries/Time-travel-phys']) expect(guide).toContain(href)
    expect((guide.match(/target="_blank"/g) ?? []).length).toBe(13)
  })

  it('is hidden while the tutor is still asking questions (CLAUDE.md §12)', () => {
    const tutor = clean(renderToStaticMarkup(createElement(TimeTravelTutor, { clockPrediction: CLOCK_ID, beforePrediction: BEFORE_ID })))
    expect(tutor).not.toContain('Field guide')
    expect(tutor).not.toContain('What the 1988 paper says, step by step')
    expect(tutor).toContain('Look at')
  })
})
