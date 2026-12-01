import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import tutorSource from './QuasarBrightnessTutor.tsx?raw'
import { j0529RateCheck } from '../physics/quasarBrightness'
import { QuasarBrightnessExperiment } from './QuasarBrightnessExperiment'
import { formatNumber } from './QuasarBrightnessFormat'
import { QuasarBrightnessGoingFurther, QuasarBrightnessHeldBack, QuasarBrightnessHeldBackLinks, QuasarBrightnessIntro, QuasarBrightnessLinks } from './QuasarBrightnessIntro'
import { QuasarBrightnessMoreSure, QuasarBrightnessTutor } from './QuasarBrightnessTutor'

// Render checks only (no browser): the added detail of 2026-12-01 (tutor points 8 and 9, "Going further", the July 2026 Euclid bullet). Showing "Going further"
// only after the explanation cannot be reached by a static render and was checked in Chrome (CLAUDE.md §28.4).
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'")
const render = (el: Parameters<typeof renderToStaticMarkup>[0]) => clean(renderToStaticMarkup(el))
const count = (html: string, text: string) => html.split(text).length - 1

const points = render(createElement(QuasarBrightnessMoreSure))
const heldBack = render(createElement(QuasarBrightnessHeldBack))
const heldBackLinks = render(createElement(QuasarBrightnessHeldBackLinks))
const links = render(createElement(QuasarBrightnessLinks))

describe('tutor points 8 and 9', () => {
  it('point 8 gives the theory range, the two measured averages and the J0529-4351 rates, all from the module', () => {
    const at10 = j0529RateCheck(0.1)
    const at20 = j0529RateCheck(0.2)
    for (const text of ['8. How sure is the share of mass that becomes light?', 'about 5.7 percent with no spin, up to about 42 percent', 'Yu and Tremaine', 'about 10 percent of the mass became light', 'about 20 percent', 'Marconi and others', 'from 4 to 16 percent', 'or, in the second study’s case, overlaps it', 'partly hidden by dust', 'about 9.3 percent', `about ${formatNumber(at20.modelSolarMassesPerYear)} Suns a year instead of ${formatNumber(at10.modelSolarMassesPerYear)}`, 'the cars in a town']) expect(points).toContain(text)
    expect(points).not.toContain('NaN')
  })
  it('point 9 gives the spin mass, J0529-4351\'s mass over it, the December 2026 check and the pointer to Cosmic Horizons 22', () => {
    for (const text of ['9. What do we know about spin, and where next?', 'about 30 million Suns', '17 billion Suns', 'about 567 times that', 'makes no claim about its spin', 'As of December 2026 we found no report of a quasar brighter than J0529-4351', 'for distance, not brightness', 'Cosmic Horizons 22']) expect(points).toContain(text)
  })
  it('teaches neither the Eddington limit nor the little red dots, and claims no spin for a named object or a measured efficiency for J0529-4351', () => {
    expect(points).not.toMatch(/Eddington|little red dot|rapidly spinning quasar/i)
    expect(points).not.toMatch(/3C 273 (is|has) (spinning|a spin)|J0529-4351 (is spinning|spins)/i)
    expect(points).not.toMatch(/efficiency (of|is) (known|measured)/i)
  })
  it('keeps the new points out of the tutor until its explanation, and leaves points 1 to 7 as approved', () => {
    const start = render(createElement(QuasarBrightnessTutor, { ratioGuess: 'same', widthGuess: 'tenth', fuelGuess: 'twentieth', matches: { ratio: true, width: true, fuel: true } }))
    for (const text of ['How sure is the share of mass', 'What do we know about spin']) expect(start).not.toContain(text)
    const point7 = tutorSource.indexOf('<strong>7. The honest limits.</strong>')
    expect(point7).toBeGreaterThan(-1)
    expect(tutorSource.indexOf('<QuasarBrightnessMoreSure />')).toBeGreaterThan(point7)
    for (const text of ['1. One point of light, many galaxies.', '5. A check on a real record-holder.', '6. What is settled, and what is not.']) expect(tutorSource).toContain(text)
  })
})

describe('"Going further" and the news', () => {
  it('"Going further" has three links that open in a new tab, each said not to be a plain page, and names the missing plain page', () => {
    const html = render(createElement(QuasarBrightnessGoingFurther))
    expect(count(html, 'target="_blank"')).toBe(3)
    expect(count(html, 'Not a plain page') + count(html, 'not a plain page')).toBe(3)
    for (const text of ['arxiv.org/abs/astro-ph/0203082', 'arxiv.org/abs/astro-ph/0311619', 'arxiv.org/abs/2011.08948', 'Monthly Notices of the Royal Astronomical Society</em> 335, 965 (2002)', '351, 169 (2004)', 'No plain page from NASA, ESA, Chandra or an observatory']) expect(html).toContain(text)
  })
  it('the July 2026 Euclid bullet is in the news before the November one, with ESA\'s own words, and its link is only in the after-run list', () => {
    const july = heldBack.indexOf('6 July 2026, ESA/Euclid.')
    const november = heldBack.indexOf('24 November 2026, ESA/Euclid.')
    expect(july).toBeGreaterThan(-1)
    expect(november).toBeGreaterThan(july)
    for (const text of ['31 new quasars', '7.77 and 7.69', 'shone with the light of a trillion Suns back when the Universe was 670 million years old']) expect(heldBack).toContain(text)
    expect(heldBackLinks).toContain('euclid-discovers-the-most-ancient-quasar-in-the-universe')
    expect(links).not.toContain('euclid-discovers-the-most-ancient-quasar-in-the-universe')
    expect((links.match(/<li/g) ?? []).length).toBe(22)
  })
  it('the news heading is not re-dated, and the spin sentence is unchanged', () => {
    expect(heldBack).toContain('What astronomers have found lately')
    expect(heldBack).not.toContain('As of December 2026')
    expect(render(createElement(QuasarBrightnessIntro))).toContain('The black hole itself usually spins too, because the gas that falls in is circling and passes some of that motion on')
  })
  it('nothing new appears on the page at rest', () => {
    const page = render(createElement(QuasarBrightnessExperiment, {}))
    for (const text of ['Going further', 'How sure is the share of mass', 'What do we know about spin', 'euclid-discovers-the-most-ancient-quasar', '6 July 2026']) expect(page).not.toContain(text)
  })
})
