import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { LocalGroupCollisionExperiment } from './LocalGroupCollisionExperiment'
import { LocalGroupCollisionFieldGuide } from './LocalGroupCollisionFieldGuide'
import { LocalGroupCollisionResults } from './LocalGroupCollisionResults'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')
const plain = (s: string) => s.replace(/<[^>]+>/g, '')

describe('Cosmic Horizons 25 (learner 24): the first screen', () => {
  const page = html(createElement(LocalGroupCollisionExperiment))
  const text = plain(page)

  it('shows a Start over button from the start, greyed out because there is nothing to clear', () => {
    expect(page).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })

  it('has no "Change prediction" button and no lock note before the first Run', () => {
    expect(page).not.toContain('Change prediction')
    expect(page).not.toContain('Your prediction is locked')
  })

  it('opens with the hook and Hubble’s credited picture, and gives neither prediction away', () => {
    expect(text).toContain('For years the answer was “certainly”')
    expect(page).toContain('hubble-andromeda-phat.jpg')
    expect(text).toContain('NASA, ESA, J. Dalcanton (University of Washington, USA)')
    expect(text).toContain('Licence: CC BY 4.0 (ESA/Hubble)')
    expect(text).toContain('Where the picture comes from')
    expect(page).toMatch(/<img[^>]*alt="[^"]{60,}"/)
    for (const giveaway of ['3.8 billion', '3.81', '66 kpc', '66.5', '183 kpc', 'four billion']) expect(text).not.toContain(giveaway)
  })

  it('says the page is as of December 2026 and mentions Gaia’s new release, never October', () => {
    expect(text).toContain('as of December 2026')
    expect(text).toContain('Data Release 4')
    expect(text).not.toContain('as of October 2026')
    expect(text).not.toContain('Status as of October 2026')
  })

  it('says just over 50 percent for the 2025 study, uses the paper’s 50,000 runs, and says the 2026 paper says about 110 km/s', () => {
    expect(text).toContain('just over a 50 percent chance')
    expect(text).toContain('50,000 such runs')
    expect(text).not.toContain('100,000')
    expect(text).toContain('the 2026 paper itself says about 110 km/s')
  })

  it('lists the five plain pages before the run: none that says “about five billion years”, and no dead ESA Gaia link', () => {
    expect(page).toContain('https://science.nasa.gov/universe/galaxies/"')
    expect(page).toContain('https://science.nasa.gov/universe/galaxies/andromeda/')
    expect(page).not.toContain('spaceplace.nasa.gov')
    expect(page).not.toContain('what-happens-when-galaxies-collide')
    expect(page).not.toContain('esa.int/Science_Exploration/Space_Science/Gaia"')
  })

  it('shows no results, tutor, field guide or recap before the first Run', () => {
    expect(text).not.toContain('Part 3: The results')
    expect(text).not.toContain('Part 4: The tutor')
    expect(text).not.toContain('Field guide:')
  })
})

describe('Cosmic Horizons 25 (learner 24): the re-audited results', () => {
  const results = html(createElement(LocalGroupCollisionResults, { fallGuess: null, passGuess: null }))
  const text = plain(results)

  it('names Gaia’s new release and the two papers that disagree, unreviewed, without choosing', () => {
    expect(text).toContain('Where this stands (as of December 2026): Contested.')
    expect(text).toContain('came out on 2 December 2026')
    expect(text).toContain('19.4 ± 7.8 km/s')
    expect(text).toContain('94.3 percent')
    expect(text).toContain('181 km/s')
    expect(text).toContain('Neither paper has been through peer review')
    expect(text).toContain('does not choose between them')
  })

  it('explains the 64.7 to 100 percent as an input range and the paper’s 54 percent as the figure’s', () => {
    expect(text).toContain('this is not an error on the 90 percent')
    expect(text).toContain('54 percent in the paper’s figure')
  })

  it('says how each source was read, and neither says no paper was read in full nor sources the counts to ESA', () => {
    expect(text).toContain('Read in full.')
    expect(text).toContain('Abstract only; not yet peer reviewed.')
    expect(text).not.toContain('No paper was read')
    expect(text).not.toContain('from the abstract of the 2026 paper')
    expect(text).toContain('50,000 samples for the main model')
  })

  it('links NASA’s 2012 page with the editor’s note, the two Data Release 4 papers and ESA’s new Gaia address', () => {
    expect(results).toContain('head-on-collision-with-andromeda-galaxy/')
    expect(results).toContain('https://arxiv.org/abs/2612.10982')
    expect(results).toContain('https://arxiv.org/abs/2612.07969')
    expect(results).toContain('https://www.cosmos.esa.int/web/gaia/dr4')
    expect(results).toContain('esa.int/articles/about-us/directorates/science/gaia/gaia-clocks-new-speeds')
    expect(results).not.toContain('Science_Exploration/Space_Science/Gaia/Gaia_clocks')
  })
})

describe('Cosmic Horizons 25 (learner 24): the field guide', () => {
  const guide = html(createElement(LocalGroupCollisionFieldGuide))
  const text = plain(guide)

  it('has eight sections', () => {
    for (let n = 1; n <= 8; n++) expect(text).toContain(`${n}. `)
  })

  it('credits the NOIRLab panorama and NASA’s 2012 sequence with their full lines and gives each picture a caption', () => {
    expect(guide).toContain('noirlab-andromeda-panorama.jpg')
    expect(text).toContain('Local Group Survey Team and T.A. Rector (University of Alaska Anchorage)')
    expect(guide).toContain('nasa-2012-collision-sequence.jpg')
    expect(text).toContain('NASA, ESA, Z. Levay and R. van der Marel (STScI), T. Hallas, and A. Mellinger')
    expect((text.match(/Where the picture comes from/g) ?? []).length).toBeGreaterThanOrEqual(3)
    expect((guide.match(/<img[^>]*alt="[^"]{60,}"/g) ?? []).length).toBe(2)
  })

  it('draws an original diagram of the two paths with every box labelled, and no third-party text', () => {
    expect(guide).toContain('role="img"')
    expect(guide).toContain('PATH A: a wide flyby')
    expect(guide).toContain('PATH B: a closer pass')
    expect(guide).toContain('AFTER 10 BILLION YEARS')
    expect(guide).toContain('WITHIN 10 BILLION YEARS')
    expect(text).toContain('a sketch drawn for this page')
    expect(text).not.toContain('FRONTIER AND BEYOND')
  })

  it('gives each “what to look for” item in three parts', () => {
    expect((guide.match(/Look at<\/strong>/g) ?? []).length).toBeGreaterThanOrEqual(6)
    expect((guide.match(/What it means:<\/strong>/g) ?? []).length).toBeGreaterThanOrEqual(6)
    expect((guide.match(/Why it matters:<\/strong>/g) ?? []).length).toBeGreaterThanOrEqual(6)
  })

  it('gives the 2025 numbers from the paper: just over 50 and 54, 44 to 63 and 37, 7.6 billion years, 50,000 runs', () => {
    expect(text).toContain('54 percent in the paper’s main figure')
    expect(text).toContain('just over 50%')
    expect(text).toContain('44 percent merge; adding M33 raises it to 63 percent')
    expect(text).toContain('lowers it to 37 percent')
    expect(text).toContain('7.6 billion years')
    expect(text).toContain('50,000 random cases')
  })

  it('shows the two new Data Release 4 papers as unreviewed abstracts that differ by nearly a factor of ten, and a table of the two-body model for five speeds', () => {
    expect(text).toContain('neither has been through peer review')
    expect(text).toContain('differ by nearly a factor of ten')
    expect(text).toContain('19.4 km/s')
    expect(text).toContain('181.0 km/s')
    expect(text).toContain('not bound: it passes once and does not return')
    expect(text).toContain('66.5 kpc, and the pair swings back')
    expect(text).toContain('It is not the papers’ result')
  })

  it('has the straight fall as 3.8 against 6.8 and never says no paper was read', () => {
    expect(text).toContain('about 3.8 billion years, not the 6.8')
    expect(text).not.toContain('No paper was read')
  })
})
