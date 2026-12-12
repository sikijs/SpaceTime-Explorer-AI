import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { InterstellarVisitorExperiment } from './InterstellarVisitorExperiment'
import { InterstellarVisitorFieldGuide } from './InterstellarVisitorFieldGuide'
import { InterstellarVisitorResults } from './InterstellarVisitorResults'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')
const plain = (s: string) => s.replace(/<[^>]+>/g, '')

describe('Cosmic Horizons 24 (learner 23): the first screen', () => {
  const page = html(createElement(InterstellarVisitorExperiment))
  const text = plain(page)

  it('shows a Start over button from the start, greyed out because there is nothing to clear', () => {
    expect(page).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })

  it('has no "Change prediction" button and no lock note before the first Run', () => {
    expect(page).not.toContain('Change prediction')
    expect(page).not.toContain('Your prediction is locked')
  })

  it('opens with the hook and Hubble’s credited picture, and gives neither prediction away', () => {
    expect(text).toContain('In July 2025 a telescope in Chile spotted a comet that did not belong to our solar system')
    expect(page).toContain('hubble-3i-atlas-2025-07-21.jpg')
    expect(text).toContain('NASA, ESA, David Jewitt (UCLA); Image Processing: Joseph DePasquale (STScI)')
    expect(text).toContain('Where the picture comes from')
    expect(text).toContain('Imagined: nothing, but the colour is a choice')
    expect(page).toMatch(/<img[^>]*alt="[^"]{60,}"/)
    for (const giveaway of ['18.7', '68.3', '153,000', '209,000', '130,000', '36.2']) expect(text).not.toContain(giveaway)
  })

  it('says the page is as of December 2026, never October', () => {
    expect(text).toContain('as of December 2026')
    expect(text).not.toContain('as of October 2026')
  })

  it('lists ESA’s “Types of orbits” before the run, and no page that gives the answers or says no paper was read', () => {
    expect(page).toContain('https://www.esa.int/Enabling_Support/Space_Transportation/Types_of_orbits')
    expect(page).toContain('https://science.nasa.gov/solar-system/comets/"')
    expect(page).not.toContain('3i-atlas-facts-and-faqs')
    expect(page).not.toContain('Wikipedia: 3I/ATLAS')
    expect(text).not.toContain('No paper was read')
  })

  it('shows no results, tutor or field guide before the first Run', () => {
    expect(text).not.toContain('Part 3: The results')
    expect(text).not.toContain('Part 4: The tutor')
    expect(text).not.toContain('Field guide:')
  })
})

describe('Cosmic Horizons 24 (learner 23): the re-audited results and tutor', () => {
  const results = html(createElement(InterstellarVisitorResults, { bendGuess: null, speedGuess: null }))
  const rText = plain(results)

  it('says which orbit the page shows and that JPL’s later fit differs', () => {
    expect(rText).toContain('Where this stands (as of December 2026)')
    expect(rText).toContain('The orbit has two versions')
    expect(rText).toContain('Spada and others')
    expect(rText).toContain('6.12')
  })

  it('no longer sources the orbit to Wikipedia or says no paper was read in full', () => {
    expect(results).not.toContain('en.wikipedia.org/wiki/3I/ATLAS')
    expect(rText).not.toContain('Wikipedia’s table')
    expect(rText).not.toContain('No paper was read')
    expect(rText).not.toContain('Only its abstract was read')
  })

  it('lists Spada and others’ paper, ESA’s FAQ at its new address and says how each source was read', () => {
    expect(results).toContain('https://arxiv.org/abs/2603.00782')
    expect(results).toContain('https://www.esa.int/articles/about-us/directorates/science/comet-3i-atlas-frequently-asked-questions')
    expect(results).not.toContain('Science_Exploration/Space_Science/Comet_3I_ATLAS_frequently_asked_questions')
    expect(rText).toContain('Read in full.')
    expect(rText).toContain('not the speed far from the Sun (58 km/s)')
  })

  it('holds the orbit at the new sourced numbers and the earlier visitors at JPL’s', () => {
    expect(rText).toContain('6.14136')
    expect(rText).toContain('1.35649')
    expect(rText).toContain('1.2011')
    expect(rText).toContain('3.3565')
  })
})

describe('Cosmic Horizons 24 (learner 23): the field guide', () => {
  const guide = html(createElement(InterstellarVisitorFieldGuide))
  const text = plain(guide)

  it('has seven sections', () => {
    for (let n = 1; n <= 7; n++) expect(text).toContain(`${n}. `)
  })

  it('credits the Gemini picture with its full line and licence and says how the picture was made', () => {
    expect(guide).toContain('gemini-north-3i-atlas.jpg')
    expect(text).toContain('International Gemini Observatory/NOIRLab/NSF/AURA/Shadow the Scientist')
    expect(text).toContain('CC BY 4.0')
    expect(text).toContain('four filters (red, green, blue and ultraviolet)')
    expect(text).toContain('Where the picture comes from')
    expect(guide).toMatch(/<img[^>]*alt="[^"]{60,}"/)
  })

  it('gives each “what to look for” item in three parts', () => {
    expect((guide.match(/Look at<\/strong>/g) ?? []).length).toBeGreaterThanOrEqual(3)
    expect((guide.match(/What it means:<\/strong>/g) ?? []).length).toBeGreaterThanOrEqual(3)
    expect((guide.match(/Why it matters:<\/strong>/g) ?? []).length).toBeGreaterThanOrEqual(3)
  })

  it('works the sum from the module: 58.0 and 36.2 give 68.3 km/s, the bend is 18.7 degrees and the asymptote angle 198.7', () => {
    expect(text).toContain('68.3 km/s')
    expect(text).toContain('18.7 degrees')
    expect(text).toContain('198.7')
    expect(text).toContain('112.7')
    expect(text).toContain('34.7')
  })

  it('checks NASA’s discovery speed against the Sun’s gravity, and says the later fit differs', () => {
    expect(text).toContain('61.4 km/s')
    expect(text).toContain('Two versions of the orbit')
    expect(text).toContain('6.123')
    expect(text).toContain('Our own explanation, not a source’s')
  })

  it('has no number in computer notation and never says no paper was read in full', () => {
    expect(text).not.toMatch(/\de-\d/)
    expect(text).not.toContain('No paper was read')
  })
})
