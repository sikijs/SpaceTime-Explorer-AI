import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { SunDelayExperiment } from './SunDelayExperiment'
import { SunDelayWordsBox } from './SunDelayWordsBox'
import { PictureTwo, pictureTwoCaption } from './SunDelayPictures'
import { readFileSync } from 'node:fs'
import { SunDelayResults } from './SunDelayResults'
import { SunDelayFieldGuide } from './SunDelayFieldGuide'
import { guideTrial, marsAgainstVikingAbstract } from '../physics/sunDelay'
import { SunDelayCassiniFigure, SunDelayGoldstoneFigure, SunDelaySunFigure, SunDelayVenusFigure, SunDelayVikingFigure } from './SunDelayImages'

// Render checks only (no browser, no clicking): the Gravity 7 pass, Stage 1 (the always-visible Start over, four credited pictures in the introduction, the Viking picture held until the results).
// They do not check how the page looks, nor Start over after a run, Part 2's reset or the locked note (those need a click; checked by eye in a browser).
const clean = (html: string) => html.replace(/<!-- -->/g, '')

describe('Evidence 5 renders at rest (Stage 1)', () => {
  const html = clean(renderToStaticMarkup(createElement(SunDelayExperiment, {})))

  it('shows Start over from the first screen, greyed out, and no locked note yet', () => {
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
    expect(html).not.toContain('Your predictions are locked')
  })

  it('does not show Part 2, 3 or 4 before the first run', () => {
    expect(html).not.toContain('Part 2: Now try it yourself')
    expect(html).not.toContain('Part 3')
    expect(html).not.toContain('Part 4: The tutor')
  })

  it('places the four introduction pictures in order, all before Part 1', () => {
    const at = ['How a trip is timed.', 'goldstone-dishes.jpg', 'The question.', 'sun-sdo-2010-08-01.jpg', 'Part 1: Predict, then watch'].map((x) => html.indexOf(x))
    expect(at.every((i) => i >= 0)).toBe(true)
    const venus = html.indexOf('venus-magellan-radar.jpg')
    const cassini = html.indexOf('cassini-saturn-orbit-insertion.jpg')
    expect(venus).toBeGreaterThan(html.indexOf('The trip this page asks about.'))
    expect(cassini).toBeGreaterThan(html.indexOf('Where the question comes from.'))
    expect(cassini).toBeLessThan(html.indexOf('Part 1: Predict, then watch'))
    expect(venus).toBeLessThan(html.indexOf('Part 1: Predict, then watch'))
  })

  it('does not show the Viking picture before the run (it points at a test)', () => {
    expect(html).not.toContain('viking-2-lander.jpg')
  })
})

describe('Evidence 5 pictures: credit, licence and what they do not claim (Stage 1)', () => {
  const figures = {
    goldstone: clean(renderToStaticMarkup(createElement(SunDelayGoldstoneFigure))),
    sun: clean(renderToStaticMarkup(createElement(SunDelaySunFigure))),
    venus: clean(renderToStaticMarkup(createElement(SunDelayVenusFigure))),
    cassini: clean(renderToStaticMarkup(createElement(SunDelayCassiniFigure))),
    viking: clean(renderToStaticMarkup(createElement(SunDelayVikingFigure))),
  }

  it('gives every picture a credit, "Public domain", a Commons link, NASA usage link, alt text and a "Where the real picture comes from" line', () => {
    for (const html of Object.values(figures)) {
      expect(html).toContain('Credit: ')
      expect(html).toContain('Public domain')
      expect(html).toContain('commons.wikimedia.org/wiki/File:')
      expect(html).toContain('nasa.gov/nasa-brand-center/images-and-media')
      expect(html).toMatch(/alt="[^"]{40,}"/)
      expect(html).toContain('Where the real picture comes from')
    }
  })

  it('credits the right owner for each', () => {
    expect(figures.sun).toContain('NASA/SDO/AIA')
    expect(figures.venus).toContain('NASA/JPL')
    expect(figures.cassini).toContain('NASA/JPL')
    expect(figures.goldstone).toContain('Credit: NASA.')
    expect(figures.viking).toContain('Credit: NASA.')
  })

  it('says the Cassini picture is an artist’s picture, not a photograph', () => {
    expect(figures.cassini).toContain('artist’s')
    expect(figures.cassini).toContain('not a photograph')
  })

  it('says the Sun’s and Venus’s colours were added, and that Venus is not the trip', () => {
    expect(figures.sun).toContain('colours were added')
    expect(figures.venus).toContain('simulated')
    expect(figures.venus).toContain('This is not the trip in this experiment')
  })

  it('claims no result: none mentions a delay figure, "twice" or a test outcome', () => {
    for (const [name, html] of Object.entries(figures)) {
      if (name === 'viking') continue
      expect(html).not.toMatch(/232|parts per million|twice|doubl|confirm/i)
    }
  })
})

describe('Evidence 5 Words and formulas box (Stage 2)', () => {
  const before = clean(renderToStaticMarkup(createElement(SunDelayWordsBox, { afterRun: false })))
  const after = clean(renderToStaticMarkup(createElement(SunDelayWordsBox, { afterRun: true })))
  const page = clean(renderToStaticMarkup(createElement(SunDelayExperiment, {})))

  it('sits above Part 1, collapsed, and the introduction names its new words', () => {
    expect(page.indexOf('Words and formulas</summary>')).toBeGreaterThan(0)
    expect(page.indexOf('Words and formulas</summary>')).toBeLessThan(page.indexOf('Part 1: Predict, then watch'))
    expect(page).toMatch(/<details[^>]*>(?:(?!<\/details>).)*Words and formulas/)
    expect(page).not.toMatch(/<details[^>]* open/)
    expect(page).toContain('ranging, corona, superior conjunction, Shapiro delay and give-or-take')
  })

  it('before the run lists the words and the first three formulas, with the page\'s own numbers', () => {
    for (const w of ['Radio wave', 'Ranging', 'Corona', 'Superior conjunction', 'Shapiro delay', 'Deep Space Network', 'Give-or-take']) expect(before).toContain(w)
    expect(before).toContain('499 seconds')
    expect(before).toContain('about 300 metres')
    expect(before).toContain('More formulas appear here after you run')
  })

  it('holds back the delay formula, gamma, the ordinary picture, 232.5 µs, 233.4 µs and the ppm line until after the run (§12)', () => {
    for (const x of ['GM ÷ c³', 'Gamma (γ)', 'Newtonian', '232.5', '233.4', '4.9255', 'Worked example', 'Will’s rounded form', 'billionths of a second', '½ (1 + γ)']) expect(before).not.toContain(x)
    expect(before).not.toContain('Clifford Will')
  })

  it('after the run shows the formula with the module\'s numbers and both equation numbers', () => {
    expect(after).toContain('4.9255 µs')
    expect(after).toContain('232.5 µs')
    expect(after).toContain('233.4 µs')
    expect(after).toContain('numbered 62 in the arXiv version and 64 in the journal')
    expect(after).toContain('Gamma (γ)')
    expect(after).toContain('4.65 billionths of a second')
    expect(after).toContain('about 1.4 metres')
  })
})

describe('Evidence 5 corrected wording on how the real tests find the delay (Stage 2)', () => {
  const caption = clean(renderToStaticMarkup(createElement('div', null, pictureTwoCaption())))
  // The tutor's explanation only draws after the learner has answered its questions (a click), so its source text is checked instead.
  const tutor = readFileSync('src/components/SunDelayTutor.tsx', 'utf8')

  it('Picture 2\'s caption no longer says the real tests compare with a time worked out for no Sun effect', () => {
    expect(caption).not.toContain('This is how it is found in the real tests too')
    expect(caption).toContain('nobody can time a trip with the Sun’s gravity switched off')
    expect(caption).toContain('Clifford Will’s review')
  })

  it('the tutor\'s item 1 says the delay could not be found from one timing and follows how the trip time changed', () => {
    expect(tutor).not.toContain('it was found by timing the real trip and comparing it with the time worked out')
    expect(tutor).toContain('could not be found from one timing alone')
    expect(tutor).toContain('how the trip time changed as the target moved behind the Sun')
  })
  it('keeps Picture 2 exported', () => {
    expect(typeof PictureTwo).toBe('function')
  })
})

describe('Evidence 5 links (Stage 2)', () => {
  const page = clean(renderToStaticMarkup(createElement(SunDelayExperiment, {})))
  const results = clean(renderToStaticMarkup(createElement(SunDelayResults, { delayGuess: 'about-200', distanceGuess: 'about-2-times-smaller' })))
  const beforeLinks = page.slice(page.indexOf('Want to know more?'), page.indexOf('Part 1: Predict, then watch'))

  it('before the run lists the new background pages and keeps the five old ones, every one opening in a new tab', () => {
    for (const h of ['public.nrao.edu/news/astronomical-radar', 'jpl.nasa.gov/news/whats-mars-solar-conjunction', 'black-holes.org/the-science/relativity/warped-point-of-view', 'science.nasa.gov/ems/05_radiowaves', 'ssd.jpl.nasa.gov/glossary/au.html', 'esa.int/ESA_Multimedia/Images/2015/09/Spacetime_curvature']) expect(beforeLinks).toContain(h)
    const anchors = beforeLinks.match(/<a [^>]*>/g) ?? []
    expect(anchors.length).toBeGreaterThanOrEqual(8)
    for (const a of anchors) {
      expect(a).toContain('target="_blank"')
      expect(a).toContain('rel="noopener noreferrer"')
    }
  })

  it('holds back every page that says what the tests found until after the run (§12)', () => {
    for (const h of ['einstein-online.info', 'saturn-bound-spacecraft', 'insiders-cassini-radio-science', 'lrr-2014-4', 'ntrs.nasa.gov/citations/19780027515', 'einsteins-general-relativity-theory-upheld', 'nature.com/articles/nature01997', 'wikipedia.org/wiki/Shapiro_time_delay']) {
      expect(page).not.toContain(h)
      expect(results).toContain(h)
    }
  })

  it('says after the run which pages were not linked and why, and that Will is the formula\'s source', () => {
    expect(results).toContain('Not linked and not read')
    expect(results).toContain('read in full on 13 December 2026')
    expect(results).toContain('Shapiro’s 1968 and 1971 papers were not read')
    expect(results).toContain('Section 4.1.2')
    expect(results).toContain('Creative Commons Attribution 4.0')
  })

  it('no longer says there is no plain page on the Shapiro delay itself', () => {
    expect(page).not.toContain('No plain page from NASA, ESA or another official source was found that explains the Shapiro delay itself')
    expect(page).toContain('Einstein-Online')
  })
})

describe('Evidence 5 field guide (Stage 3)', () => {
  const guide = clean(renderToStaticMarkup(createElement(SunDelayFieldGuide)))
  const page = clean(renderToStaticMarkup(createElement(SunDelayExperiment, {})))
  const tutorSource = readFileSync('src/components/SunDelayTutor.tsx', 'utf8')

  it('is not on the page at rest, and the tutor puts it inside its explanation, after items 8 to 10', () => {
    expect(page).not.toContain('Field guide')
    const explained = tutorSource.indexOf("tutorStep === 'explained'")
    const item10 = tutorSource.indexOf('10. How sure, and what is open.')
    const use = tutorSource.indexOf('<SunDelayFieldGuide />')
    expect(explained).toBeGreaterThan(0)
    expect(item10).toBeGreaterThan(explained)
    expect(use).toBeGreaterThan(item10)
  })

  it('has its seven numbered sections in order, and the struck Jupiter section is absent', () => {
    const titles = ['1. Five tests in a row', '2. How the real tests worked', '3. The Sun’s atmosphere gets in the way', '4. A rival theory in 1970', '5. The same delay, used to weigh a star', '6. Today, as of December 2026', '7. Try it', '8. What was read']
    const at = titles.map((x) => guide.indexOf(x))
    expect(at.every((i) => i >= 0)).toBe(true)
    expect([...at].sort((a, b) => a - b)).toEqual(at)
    expect(guide).not.toMatch(/speed of gravity|quasar|Fomalont|Jupiter’s gravity/)
  })

  it('opens every link in a new tab and links the pages the draft names', () => {
    for (const a of guide.match(/<a [^>]*>/g) ?? []) {
      expect(a).toContain('target="_blank"')
      expect(a).toContain('rel="noopener noreferrer"')
    }
    for (const h of ['einstein-online.info', 'news.mit.edu/2005/einstein', 'einsteins-general-relativity-theory-upheld', 'ntrs.nasa.gov/citations/19780027515', 'saturn-bound-spacecraft', 'nature.com/articles/nature01997', 'lrr-2014-4', 'insiders-cassini', 'whats-mars-solar-conjunction', 'most-massive-neutron-star-discovered', 'cosmos.esa.int/web/bepicolombo/more', 'cassini/quick-facts']) expect(guide).toContain(h)
  })

  it('the table and text carry the quoted figures and the module\'s cross-check', () => {
    expect(guide).toContain('204 µs, against 200 µs expected')
    expect(guide).toContain('up to approximately 250 µs')
    expect(guide).toContain('8.43 AU')
    expect(guide).toContain('1.6 solar radii')
    expect(guide).toContain(`${marsAgainstVikingAbstract().modelUs.toFixed(1)} µs for Mars`)
    expect(guide).toContain('ω above 40,000')
  })

  it('says plainly what is the author\'s own wording and what was only read by a helper', () => {
    expect(guide).toContain('That reading of “dispersive” is the author’s')
    expect(guide).toContain('Read as abstracts only')
    expect(guide).toContain('Not read:')
  })

  it('Try it opens on Venus, 1 radius and Cassini with the module\'s numbers', () => {
    const r = guideTrial('venus', 1, 'cassini')
    expect(guide).toContain('Venus, 1 solar radius.')
    expect(guide).toContain(`${r.fullUs.toFixed(1)} µs`)
    expect(guide).toContain(`${r.halfUs.toFixed(1)} µs`)
    expect(guide).toContain(r.giveOrTakeUs.toFixed(5))
    expect(guide).toContain(String(Math.round(r.gapOverGiveOrTake)).replace(/\B(?=(\d{3})+(?!\d))/g, ','))
    expect(guide).toContain('could tell the full value from half of it')
    expect(guide).toContain('These are your own trial values.')
  })
})

describe('Evidence 5 re-audit (Step 7e, 13 December 2026)', () => {
  const html = clean(renderToStaticMarkup(createElement(SunDelayExperiment, {})))
  const results = clean(renderToStaticMarkup(createElement(SunDelayResults, { delayGuess: 'about-200', distanceGuess: 'about-2-times-smaller' })))
  const guide = clean(renderToStaticMarkup(createElement(SunDelayFieldGuide)))
  const tutorSource = readFileSync(new URL('./SunDelayTutor.tsx', import.meta.url), 'utf8')

  it('opens with the hook, before "The question", and gives neither prediction’s answer', () => {
    const at = ['Status as of December 2026', 'A half-hour trip, timed to a millionth of a second.', 'The question.'].map((x) => html.indexOf(x))
    expect(at.every((i) => i >= 0)).toBe(true)
    expect([...at].sort((a, b) => a - b)).toEqual(at)
    const hook = html.slice(html.indexOf('A half-hour trip, timed to a millionth of a second.'), html.indexOf('The question.'))
    expect(hook).toContain('Irwin Shapiro')
    expect(hook).toContain('28.6 minutes')
    expect(hook).not.toMatch(/232|hundred|microseconds longer|logarithm|10 times|tenth/i)
  })

  it('says "as of December 2026" in every place and no longer "as of October 2026"', () => {
    expect(html).toContain('This page was checked as of December 2026.')
    expect(results).toContain('(as of December 2026): Settled.')
    expect(guide).toContain('6. Today, as of December 2026')
    expect(html + results + guide).not.toMatch(/as of October 2026/)
  })

  it('explains the 232.5 versus 200 µs difference from Shapiro’s own formula and no longer calls the second term "remembered"', () => {
    expect(results).toContain('Explained, with one question left open')
    expect(results).toContain('subtracts about 37 µs')
    expect(results).not.toMatch(/about 20 µs” fuller term|remembered, not read/)
    expect(guide).toContain('195.8 µs for the same trip')
    expect(tutorSource).toContain('shapiroEq2.secondTermUs')
    expect(tutorSource).not.toContain('fullerTermUs')
    expect(tutorSource).toContain('We did not find a source that says why')
  })

  it('names the Einstein-Online archive copy, NRAO’s Mercury and the Ka frequencies', () => {
    expect(html).toContain('it does mention Mercury')
    expect(html).not.toContain('Venus or Mercury, or relativity')
    expect(results).toContain('web.archive.org/web/20260414221053/https://www.einstein-online.info/en/explandict/shapiro-delay/')
    expect(guide).toContain('34,316 MHz up, 32,028 MHz down')
    expect(guide).not.toContain('Ka-band downlink (34,316 MHz)')
  })

  it('links the three papers now read and the two NASA pages after the run only', () => {
    for (const href of ['lweb.cfa.harvard.edu/~loeb/Shapiro_D.pdf', 'lorentz.leidenuniv.nl/research/vanbaal/DECEASED/ART/gr-test.pdf', 'articles.adsabs.harvard.edu/pdf/1979ApJ...234L.219R', 'science.nasa.gov/universe/10-things-einstein-got-right/', 'nasa.gov/universe/eclipsing-pulsar-promises-clues-to-crushed-matter/']) {
      expect(results).toContain(href)
      expect(html).not.toContain(href)
    }
  })

  it('says in the guide what was found on new tests, and the Fizeau-style "not read" list is current', () => {
    expect(guide).toContain('no published measurement of this delay after Cassini’s')
    expect(guide).toContain('6 and 13 parts in a million')
    expect(guide).toContain('Juno')
    expect(guide).toContain('Why the later papers drop the second term in Shapiro’s formula')
  })
})
