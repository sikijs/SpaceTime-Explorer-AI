import { readFileSync } from 'node:fs'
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
import { gpsClockFigures, HAFELE_KEATING, TESTED } from '../physics/timeTravel'
import { TimeTravelOpeningBlock, TimeTravelRealClocksBlock, TimeTravelStoriesBlock } from './TimeTravelIntroBlocks'

// Render checks only (no browser): the audit's Stage 1 additions (the two credited pictures, the always-visible Start over). They do not check how the page looks.
const clean = (html: string) => html.replace(/<!-- -->/g, '')

describe('Evidence 2 renders at rest (audit, Stage 1)', () => {
  const html = clean(renderToStaticMarkup(createElement(TimeTravelExperiment, {})))

  it('shows the NASA GPS orbits picture with its credit, guidelines link and a "Where the real picture comes from" line, and says no clock is drawn', () => {
    expect(html).toContain('images/evidence-time-travel/nasa-gps-orbits.jpg')
    expect(html).toContain('Kel Elkins')
    expect(html).toContain('svs.gsfc.nasa.gov/5627')
    expect(html).toContain('nasa.gov/nasa-brand-center/images-and-media')
    expect(html).toContain('calls the colour of the US satellites cyan')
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
    for (const href of ['esa.int/media/timing-is-everything', 'astro.ucla.edu/~wright/st_diags.htm', 'nasa.gov/missions/tdm/what-is-an-atomic-clock', 'nist.gov/atomic-clocks/a-powerful-tool-for-science/putting-einstein-test"', 'dvidshub.net/news/printable/407785', 'physicstoday.aip.org/features/relativity-and-the-global-positioning-system', 'paw.princeton.edu/article/physicist-hollywood', 'lindahall.org/about/news/scientist-of-the-day/kip-thorne', 'plato.stanford.edu/entries/Time-travel-phys']) {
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
    for (const gap of ['closed timelike curves, a wormhole used as a time machine, or chronology protection', 'UCLA’s page covers light cones and spacetime diagrams', 'defines a microsecond (NASA’s defines the nanosecond)', 'searched on 3 and 12 December 2026']) expect(html).toContain(gap)
  })

  it('shows the updated sources line, the Hawking and Gödel record links and the Hafele and Keating note in the results', () => {
    const results = clean(renderToStaticMarkup(createElement(TimeTravelResults, { clockGuess: null, beforeGuess: null })))
    expect(results).toContain('all read in full on 12 December 2026')
    expect(results).not.toContain('read by a helper and not by the author in full detail')
    expect(results).not.toContain('search results and summaries. NASA')
    expect(results).toContain('inspirehep.net/literature/319817')
    expect(results).toContain('journals.aps.org/rmp/abstract/10.1103/RevModPhys.21.447')
    expect(results).toContain('Hafele and Keating')
    expect(results).toContain('refused our check on 3 December 2026')
    expect(results).toContain('come from the US Navy’s article.')
    expect(results).not.toContain('US Navy’s article and NIST')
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
    expect(guide).toContain('that rule is stated by Visser (1993)')
    expect(guide).not.toContain('this page’s own working')
    expect(guide).not.toContain('the two sources we could read about it do not agree')
  })

  it('links the sources read, each opening in a new tab', () => {
    for (const href of ['authors.library.caltech.edu/9262', 'journals.aps.org/rmp/abstract/10.1103/RevModPhys.21.447', 'inspirehep.net/literature/319817', 'arxiv.org/abs/hep-th/9202090', 'arxiv.org/abs/2101.08592', 'arxiv.org/abs/2408.06023', 'arxiv.org/abs/2509.19744', 'arxiv.org/abs/2607.27473', 'plato.stanford.edu/entries/Time-travel-phys']) expect(guide).toContain(href)
    expect((guide.match(/target="_blank"/g) ?? []).length).toBe(15)
  })

  it('is hidden while the tutor is still asking questions (CLAUDE.md §12)', () => {
    const tutor = clean(renderToStaticMarkup(createElement(TimeTravelTutor, { clockPrediction: CLOCK_ID, beforePrediction: BEFORE_ID })))
    expect(tutor).not.toContain('Field guide')
    expect(tutor).not.toContain('What the 1988 paper says, step by step')
    expect(tutor).toContain('Look at')
  })
})

describe('Evidence 2 re-audit corrections (2026-12-12)', () => {
  const page = clean(renderToStaticMarkup(createElement(TimeTravelExperiment, {})))
  const results = clean(renderToStaticMarkup(createElement(TimeTravelResults, { clockGuess: null, beforeGuess: null })))
  const guide = clean(renderToStaticMarkup(createElement(TimeTravelFieldGuide)))
  const intro = clean(renderToStaticMarkup(createElement(TimeTravelStoriesBlock)))
  const clocks = clean(renderToStaticMarkup(createElement(TimeTravelRealClocksBlock)))
  const explained = clean(renderToStaticMarkup(createElement(TimeTravelTutor, { clockPrediction: CLOCK_ID, beforePrediction: BEFORE_ID, initialStep: 'explained' })))
  const text = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').replace(/ ([;.,:])/g, '$1')

  it('says "December 2026" in the status line, the opening sentence, the links paragraph and Part 3, and no "October 2026" is left on the page', () => {
    expect(page).toContain('Status as of December 2026: Settled')
    // the opening sentence is in the run's stage list, shown only during a run, so it is read from the source
    expect(readFileSync('src/components/TimeTravelExperiment.tsx', 'utf8')).toContain('As of December 2026 no path back in time has been seen')
    expect(readFileSync('src/components/TimeTravelExperiment.tsx', 'utf8')).not.toContain('October 2026')
    expect(page).toContain('The sources were last checked on 12 December 2026.')
    expect(page).not.toContain('October 2026')
    expect(results).toContain('Where this stands (as of December 2026)')
    expect(results).not.toContain('October 2026')
  })

  it('holds NASA Cosmicopia back until after the run, keeps Space Place before it, and the plain pages added are before it', () => {
    const part1 = page.indexOf('Part 1: Predict, then watch')
    expect(page.indexOf('cosmicopia.gsfc.nasa.gov')).toBe(-1)
    expect(page.indexOf('spaceplace.nasa.gov/time-travel')).toBeLessThan(part1)
    for (const href of ['astro.ucla.edu/~wright/st_diags.htm', 'nasa.gov/missions/tdm/what-is-an-atomic-clock']) expect(page.indexOf(href)).toBeGreaterThan(-1)
    expect(results).toContain('Plainer pages, held back until now')
    expect(results).toContain('cosmicopia.gsfc.nasa.gov')
    expect(results).toContain('www1.phys.vt.edu/~jhs/faq/twins.html')
    expect(text(results)).toContain('there is certainly no known way for time travel')
    expect(text(results)).toContain('way beyond our ability to test')
  })

  it('tutor point 3 credits the closed-path rule to Visser with his sentence, and point 9 says the 1988 paper does not state it', () => {
    const t = text(explained)
    expect(t).toContain('a time machine forms once the physical distance between the wormhole mouths ℓ is less than the time-shift T')
    expect(t).toContain('arXiv:hep-th/9202090, section II.C')
    expect(t).toContain('it does not state the rule that the gap must beat the light-travel time. That rule is in Visser’s 1993 paper')
    expect(t).not.toContain('it does not give the rule that the gap must beat')
    expect(t).toContain('described in Lobo’s 2007 review')
    expect(t).toContain('arXiv:0710.4474, section IV')
    expect(t).toContain('The gap is worked out for a trip at one steady speed')
    expect(t).toContain('do not have the magical ability to transport the would-be time traveler to the past')
  })

  it('tutor point 10 and the introduction use the Encyclopedia\'s own wording: "some circumstance", "as yet unclear" about over- and under-constraint, and the jammed pistol is ours', () => {
    const t = text(explained)
    expect(t).toContain('in which some circumstance always makes the attempt fail')
    expect(t).toContain('How far realistic models over-constrain or under-constrain the story is, in its words, “as yet unclear”')
    expect(t).not.toContain('Whether realistic models are like that')
    const i = text(intro)
    expect(i).toContain('some circumstance will have to occur that makes the attempt fail (the Encyclopedia’s wording). A jammed pistol would be one; that example is ours.')
    expect(i).not.toContain('something always makes the attempt fail')
    expect(i).toContain('largely reversed')
    expect(i).toContain('conclusions')
    expect(i).not.toContain('read only in summary')
  })

  it('the real-clocks table credits the numbers to the US Navy article and NIST for the agreement, and Table 3\'s first row carries both measured numbers', () => {
    const c = text(clocks)
    expect(c).toContain('US Navy / USNO 50th-anniversary article (the numbers)')
    expect(c).toContain('NIST (says the results agreed with the predictions within the margin of error)')
    expect(c).toContain(`${-HAFELE_KEATING.eastward.measuredNs} ± ${HAFELE_KEATING.eastward.measuredPlusMinus}`)
    expect(c).toContain(`${HAFELE_KEATING.westward.measuredNs} ± ${HAFELE_KEATING.westward.measuredPlusMinus}`)
    expect(TESTED[0].what).toContain('as predicted within the uncertainties')
    expect(text(results)).toContain('the eastward clocks lost 59 billionths of a second and the westward clocks gained 273')
  })

  it('the Stanford Encyclopedia is described one accurate way in the link text, the introduction and the guide\'s source note', () => {
    expect(text(page)).toContain('About three quarters of it was read word for word on 3 December, and its conclusions and every statement we quote again on 12 December')
    expect(text(page)).not.toContain('we read its last section only in summary')
    expect(text(guide)).toContain('(most of it on 3 December, and every statement we quote again on 12 December): the Stanford Encyclopedia of Philosophy entry')
  })

  it('the guide gives what Hawking, Kim and Thorne and Visser each say, the 2026 papers, and the Linda Hall blurb says "describing"', () => {
    const g = text(guide)
    expect(g).toContain('conjectured the opposite')
    expect(g).toContain('extremely weak')
    expect(g).toContain('develops closed timelike curves without difficulty')
    expect(g).toContain('radically different from that of Kim and Thorne')
    expect(g).toContain('thus supporting Hawking’s conjecture')
    expect(g).toContain('contested by Kim and Thorne’s conjecture')
    expect(g).toContain('arXiv:2610.33706')
    expect(g).toContain('arXiv:2612.10509')
    expect(g).toContain('Neither settles the general question')
    expect(g).toContain('describing Sagan’s letter and Thorne’s answer')
    expect(guide).toContain('doi.org/10.1103/PhysRevD.43.3929')
    expect(guide).toContain('arxiv.org/abs/0710.4474')
    expect(g).toContain('Read in the text, in part: Visser (sections I and II) and Lobo (section IV)')
  })

  it('the papers list after the run adds Lobo and Kim and Thorne, calls Visser\'s paper 1993, and says which passages were read in the text', () => {
    const r = text(results)
    expect(results).toContain('arxiv.org/abs/0710.4474')
    expect(results).toContain('doi.org/10.1103/PhysRevD.43.3929')
    expect(r).toContain('Physical Review D 47, 554 (1993)')
    expect(r).toContain('except Visser’s closed-path statement and Lobo’s section IV, which were read in the text')
    expect(r).toContain('Only the abstract was read, through INSPIRE')
  })
})

