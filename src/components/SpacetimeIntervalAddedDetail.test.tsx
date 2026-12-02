import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import tutorSource from './SpacetimeIntervalTutor.tsx?raw'
import { SpacetimeIntervalExperiment, SpacetimeIntervalGoingFurther } from './SpacetimeIntervalExperiment'
import { SpacetimeIntervalMoreSure, SpacetimeIntervalTutor } from './SpacetimeIntervalTutor'

// Render checks only (no browser): the added detail of 2026-12-01 (tutor points 7 and 8, "Going further", the links clause). Showing "Going further" only after
// the tutor's explanation cannot be reached by a static render and was checked in Chrome (CLAUDE.md §28.4).
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const render = (el: Parameters<typeof renderToStaticMarkup>[0]) => clean(renderToStaticMarkup(el))
const count = (html: string, text: string) => html.split(text).length - 1
const points = render(createElement(SpacetimeIntervalMoreSure))
const text = points.replace(/<[^>]+>/g, '')
const page = render(createElement(SpacetimeIntervalExperiment, {}))

describe('tutor points 7 and 8', () => {
  it('point 7 gives the Fermi and LIGO figures from the module, and the arithmetic named as our own', () => {
    for (const part of ['7. How sure are we that this is how nature works?', 'light travels at the same speed for every observer', 'GRB 090510', 'about 7.3 billion light-years away', 'differed by a million times', 'nine-tenths of a second apart', 'to one part in 100 million billion', 'Our own arithmetic: 0.9 seconds out of 7.3 billion years is about 4 parts in a billion billion', 'the gamma rays arrived 1.7 seconds later', 'at most a few parts in a thousand trillion', 'two runners who race for seven billion years']) expect(text).toContain(part)
    expect(text).not.toContain('NaN')
  })
  it('point 7 says the tests are not a measurement of the interval, and points 7 and 8 give no reason for the minus sign', () => {
    for (const part of ['They did not measure the interval itself', 'calculations, not measurements', 'Neither test found a difference', 'cannot rule out a difference smaller than they could measure']) expect(text).toContain(part)
    expect(text).not.toMatch(/minus sign|because the|subtract(ing)? is|timelike|lightlike|spacelike|light cone/i)
  })
  it('point 8 names Spacetime Geometry 2 and the zero-or-negative question without answering it', () => {
    for (const part of ['8. Where next.', 'Spacetime Geometry 2', 'zero or negative', 'whether anything could travel from one event to the other']) expect(text).toContain(part)
  })
  it('keeps the new points out of the tutor until its explanation, and leaves points 1 to 6 and the guess marking as approved', () => {
    const start = render(createElement(SpacetimeIntervalTutor, { clockSpeed: 0.6, passingSpeed: 0.5, predicted: 'same' }))
    for (const part of ['How sure are we that this is how nature works', 'Where next']) expect(start).not.toContain(part)
    const six = tutorSource.indexOf('<strong>6. Space and time as one thing.</strong>')
    expect(six).toBeGreaterThan(-1)
    expect(tutorSource.indexOf('<SpacetimeIntervalMoreSure />')).toBeGreaterThan(six)
    for (const part of ['<strong>Your guess, marked.</strong>', '<strong>1. The time and the distance can change', '<strong>3. Where the example stops working.</strong>', '<strong>5. What was shown, and what was not.</strong>']) expect(tutorSource).toContain(part)
  })
})

describe('"Going further", the links clause and the unchanged parts', () => {
  it('"Going further" has three links that open in a new tab, each said to have been read, and names the missing plain page', () => {
    const html = render(createElement(SpacetimeIntervalGoingFurther))
    expect(count(html, 'target="_blank"')).toBe(3)
    expect(count(html, 'The page was read.')).toBe(3)
    for (const part of ['imagine.gsfc.nasa.gov/news/28oct09.html', 'ligo.org/science-summaries/GW170817GRB', 'mathshistory.st-andrews.ac.uk/Biographies/Minkowski', 'Fermi Telescope Caps Its First Year With A Glimpse of Space-Time', 'a little more technical than the NASA page', 'not an agency page', 'No plain page from NASA, ESA, CERN or an observatory']) expect(html).toContain(part)
  })
  it('the links paragraph has the new clause, and nothing new shows on the page at rest', () => {
    for (const part of ['After your run, the tutor’s last points name two real tests of the idea behind it', 'This page has no real experimental result of its own']) expect(page).toContain(part)
    for (const part of ['Going further', 'How sure are we that this is how nature works', 'GRB 090510']) expect(page).not.toContain(part)
  })
  it('the Minkowski quotation, the "mathematics teacher" sentence and the three existing links are unchanged', () => {
    for (const part of ['Henceforth, the old conception of space for itself, and time for itself shall reduce to a mere shadow, and some sort of union of the two will be found consistent with facts.', 'He had been Einstein’s mathematics teacher', 'en.wikisource.org/wiki/Space_and_Time_(Saha)', 'phys.libretexts.org', 'nist.gov/si-redefinition/meter']) expect(page).toContain(part)
  })
})
