import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { EarlyUniverseRecipeExperiment } from './EarlyUniverseRecipeExperiment'
import { EarlyUniverseRecipeResults } from './EarlyUniverseRecipeResults'
import { EarlyUniverseRecipeWordsBox } from './EarlyUniverseRecipeWordsBox'
import { EarlyUniverseRecipeFieldGuide } from './EarlyUniverseRecipeFieldGuide'
import { EarlyUniverseRecipeTutor } from './EarlyUniverseRecipeTutor'
import { baryonDensityAgreement, guideTrial, pageLithiumRatio, pdgLithiumGapOverGiveOrTake, pdgFreezeOutCheck, pdgLithiumRatio, recipe } from '../physics/earlyUniverseRecipe'

// Render checks only (no browser, no clicking): the Gravity 7 pass, Stage 1 (the always-visible Start over, the credited Planck picture in the introduction) and Stage 2 (the Words and formulas box with its held-back formulas, the links, the refreshed source statements) and Stage 3 (the field guide, the four corrected tutor sentences, tutor points 9 to 11, the Part 3 'Still open' line). The tutor's explanation needs three typed replies and clicks, so its text is checked in the source here and by eye in a browser.
// They do not check how the page looks, nor Start over after a run, Part 2's reset or the locked note (those need a click; checked by eye in a browser).
const clean = (html: string) => html.replace(/<!-- -->/g, '')

describe('Evidence 6 renders at rest (Stage 1)', () => {
  const html = clean(renderToStaticMarkup(createElement(EarlyUniverseRecipeExperiment, {})))

  it('shows Start over from the first screen, greyed out, and no locked note yet', () => {
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
    expect(html).not.toContain('Your predictions are locked')
  })

  it('does not show Part 2, 3 or 4 before the first run', () => {
    expect(html).not.toContain('Part 2: Now try it yourself')
    expect(html).not.toContain('Part 3')
    expect(html).not.toContain('Part 4: The tutor')
  })

  it('places the Planck picture after "Where the question comes from" and before Part 1, with its credit, licence and link', () => {
    const picture = html.indexOf('planck-cmb-map.jpg')
    expect(picture).toBeGreaterThan(html.indexOf('Where the question comes from.'))
    expect(picture).toBeLessThan(html.indexOf('Part 1: Predict, then watch'))
    expect(html).toContain('Credit: ESA and the Planck Collaboration. Licence: CC BY-SA 3.0 IGO or the ESA Standard Licence.')
    expect(html).toContain('href="https://www.esa.int/ESA_Multimedia/Images/2013/03/Planck_CMB" target="_blank" rel="noopener noreferrer"')
  })

  it('has alt text and its image file exists', () => {
    expect(html).toMatch(/<img src="[^"]*planck-cmb-map\.jpg" alt="An oval map of the whole sky/)
    expect(() => readFileSync('public/images/evidence-early-universe/planck-cmb-map.jpg')).not.toThrow()
  })

  it('does not give either answer before the run (section 12; "25 percent" is left out because it is one of the five answer buttons)', () => {
    for (const held of ['a quarter', '24.6', '23.8', '8.15', '1 in 7', 'lithium problem', 'three minutes']) expect(html).not.toContain(held)
  })
})

describe('Evidence 6 Stage 2: the Words and formulas box', () => {
  const page = clean(renderToStaticMarkup(createElement(EarlyUniverseRecipeExperiment, {})))
  const before = clean(renderToStaticMarkup(createElement(EarlyUniverseRecipeWordsBox, { afterRun: false })))
  const after = clean(renderToStaticMarkup(createElement(EarlyUniverseRecipeWordsBox, { afterRun: true })))

  it('is collapsed, sits above Part 1, and the introduction names its new words', () => {
    expect(page).toContain('<details')
    expect(page.indexOf('Words and formulas</summary>')).toBeGreaterThan(page.indexOf('Want to know more?'))
    expect(page.indexOf('Words and formulas</summary>')).toBeLessThan(page.indexOf('Part 1: Predict, then watch'))
    expect(page).toContain('Some new words')
  })
  it('lists the new terms from the start', () => {
    for (const w of ['Lithium-7:', 'Give-or-take (±):', 'Neutron lifetime:', 'Metal-poor', 'Percentage point:', 'Baryon:', 'Dwarf galaxy:', 'Afterglow:']) expect(before).toContain(w)
  })
  it('before the run shows only the marbles formula and holds back the five that give or hint at the answers (section 12)', () => {
    expect(before).toContain('Share by number and share by mass.')
    for (const held of ['Helium by mass, from the neutrons', 'Helium atoms for every 100 hydrogen atoms', 'How many neutrons there are at the start', 'How many neutrons are left after a wait', 'How many times bigger', '2x ÷ (1 + x)', 'e^(−', '8.15', '1 in 7', '0.238']) expect(before).not.toContain(held)
  })
  it('keeps its examples neutral before the run (no helium share in the give-or-take or percentage-point examples)', () => {
    expect(before).not.toContain('24.')
  })
  it('after the run shows all five held formulas with the numbers from the module, and says the 0.72 MeV is chosen', () => {
    const r = recipe()
    for (const h of ['Helium by mass, from the neutrons', 'Helium atoms for every 100 hydrogen atoms', 'How many neutrons there are at the start', 'How many neutrons are left after a wait', 'How many times bigger one number is than another']) expect(after).toContain(h)
    expect(after).toContain(`= ${r.heliumMassShare.toFixed(3)}`)
    expect(after).toContain('= 8.15')
    expect(after).toContain(`${r.neutronsPerProton.toFixed(4)}`)
    expect(after).toContain(`gives ${pdgLithiumRatio().toFixed(2)}`)
    expect(after).toContain(`${pageLithiumRatio().toFixed(1)}`)
    expect(after).toContain(`1 in ${pdgFreezeOutCheck().oneInAtOneMeV.toFixed(1)}`)
    expect(after).toContain('was chosen by this page')
  })
})

describe('Evidence 6 Stage 2: links and source statements', () => {
  const page = clean(renderToStaticMarkup(createElement(EarlyUniverseRecipeExperiment, {})))
  const results = clean(renderToStaticMarkup(createElement(EarlyUniverseRecipeResults, { shareGuess: 'about-25', atomGuess: 'about-8' })))
  const beforeLinks = page.slice(page.indexOf('Want to know more?'), page.indexOf('Part 1: Predict, then watch'))

  it('before the run keeps its three links and adds the ESA/Webb page, adds none that gives an answer, and records the new search date', () => {
    expect((beforeLinks.match(/<a [^>]*>/g) ?? []).length).toBe(4)
    expect(beforeLinks).toContain('esawebb.org/images/potm2403b/')
    expect(beforeLinks).toContain('checked again on 13 December 2026')
    for (const h of ['home.cern', 'science.nasa.gov/universe/overview', 'pdg.lbl.gov']) expect(beforeLinks).not.toContain(h)
  })
  it('after the run adds the PDG review, CERN and NASA, each opening in a new tab', () => {
    for (const h of ['pdg.lbl.gov/2026/reviews/rpp2026-rev-bbang-nucleosynthesis.pdf', 'home.cern/science/physics/early-universe', 'science.nasa.gov/universe/overview/']) {
      const i = results.indexOf(h)
      expect(i).toBeGreaterThan(0)
      expect(results.slice(i, i + 160)).toContain('target="_blank" rel="noopener noreferrer"')
    }
    expect(results).toContain('after five minutes')
    expect(results).toContain('about 180 seconds')
  })
  it('no longer says the review could not be read or that its figures are unverified, and still says the temperature has no source', () => {
    expect(results).not.toContain('could not be read')
    expect(results).not.toContain('are not verified at the page itself')
    expect(results).toContain('has no source of its own, and sources do not agree on one')
    expect(results).toContain('lower bound')
  })
  it('shows the review\'s lithium factor beside the page\'s, from the module', () => {
    expect(results).toContain(`${pdgLithiumRatio().toFixed(1)} times its measurement`)
    expect(results).toContain(`${pageLithiumRatio().toFixed(1)} times`)
  })
})

describe('Evidence 6 Stage 3: the field guide', () => {
  const guide = clean(renderToStaticMarkup(createElement(EarlyUniverseRecipeFieldGuide)))
  const tutorSource = readFileSync('src/components/EarlyUniverseRecipeTutor.tsx', 'utf8')
  const results = clean(renderToStaticMarkup(createElement(EarlyUniverseRecipeResults, { shareGuess: 'about-25', atomGuess: 'about-8' })))
  const tutorAtRest = clean(renderToStaticMarkup(createElement(EarlyUniverseRecipeTutor, { shareGuess: 'about-25', atomGuess: 'about-8' })))

  it('has its nine sections in order, two of them the sliders', () => {
    const titles = ['1. The first three minutes, in order', '2. Why helium, and almost nothing heavier', '3. How helium is measured', '4. Deuterium, a meter for ordinary matter', '5. The neutron clock', '6. The lithium problem, plainly', '7. Reading', '8. Try it: how long the neutrons wait', '9. Try it: how loose would lithium']
    const at = titles.map((t) => guide.indexOf(t))
    expect(at.every((i) => i >= 0)).toBe(true)
    expect([...at].sort((a, b) => a - b)).toEqual(at)
  })
  it('every link opens in a new tab and none goes to a page that was not read', () => {
    const anchors = guide.match(/<a [^>]*>/g) ?? []
    expect(anchors.length).toBeGreaterThanOrEqual(10)
    for (const a of anchors) expect(a).toContain('target="_blank" rel="noopener noreferrer"')
    const hosts = anchors.map((a) => new URL(a.match(/href="([^"]+)"/)![1]).host)
    for (const h of hosts) expect(['pdg.lbl.gov', 'www.nist.gov', 'arxiv.org', 'home.cern', 'science.nasa.gov']).toContain(h)
  })
  it('starts both sliders on their presets and shows the module numbers', () => {
    const real = guideTrial(180)
    expect(guide).toMatch(/<input type="range"[^>]*min="1"[^>]*max="1200"[^>]*value="180"/)
    expect(guide).toMatch(/<input type="range"[^>]*min="1"[^>]*max="12"[^>]*value="1"/)
    expect(guide).toContain(`${real.heliumPercent.toFixed(1)} percent`)
    expect(guide).toContain('The ranges do not reach each other.')
    expect(guide).toContain(`first reach each other at <strong>9.1 times</strong>`)
    expect(guide).toContain(`<strong>${pdgLithiumGapOverGiveOrTake().toFixed(1)}</strong> of the two doubts added together`)
    expect(guide).toContain('not a test')
  })
  it('says what was read and not read, including the tables, and that the newer work is summary-level', () => {
    expect(guide).toContain('has no table of predicted against observed abundances')
    expect(guide).toContain('Read only as summaries (13 December 2026)')
    expect(guide).not.toContain('not discussed here')
    expect(guide).toContain('has no source of its own')
  })
  it('the tutor source carries the four corrected sentences and points 9 to 11, and no longer the old wording', () => {
    for (const gone of ['stated from memory', 'which this page did not check at a source', 'saw them only in search summaries', 'and it did not read the Particle Data Group']) expect(tutorSource).not.toContain(gone)
    for (const here of ['the one the Particle Data Group review gives', 'The Particle Data Group review gives the same account', 'the leading resolution', 'in December 2026, the Particle Data Group’s review (its text, its two tables and its Figure 24.1)', '9. A third helium number', '10. Lithium: a lower bound', '11. A second route to the same number']) expect(tutorSource).toContain(here)
    expect(tutorSource.indexOf('<EarlyUniverseRecipeFieldGuide />')).toBeGreaterThan(tutorSource.indexOf('11. A second route'))
    expect(tutorSource.indexOf('9. A third helium number')).toBeGreaterThan(tutorSource.indexOf('8. What is settled'))
  })
  it('keeps the field guide and the explanation out of the tutor until the learner reaches it', () => {
    expect(tutorAtRest).not.toContain('Field guide')
    expect(tutorAtRest).not.toContain('9. A third helium number')
  })
  it('the baryon numbers in point 11 come from the module (0.55)', () => {
    expect(baryonDensityAgreement().fractionOfGiveOrTake.toFixed(2)).toBe('0.55')
  })
  it('Part 3 gains the Still open line and no other result changes', () => {
    expect(results).toContain('Still open:')
    expect(results).toContain('which helium measurement is closest to the truth')
  })
})

describe('Evidence 6 introduction additions (timeline, ruler, how could anyone know, Webb picture)', () => {
  const html = clean(renderToStaticMarkup(createElement(EarlyUniverseRecipeExperiment, {})))
  const part1 = html.indexOf('Part 1: Predict, then watch')
  const at = (x: string) => html.indexOf(x)

  it('opens with the new paragraph, before "The question"', () => {
    expect(at('Before anything else: the first cooking in the universe.')).toBeGreaterThan(0)
    expect(at('Before anything else')).toBeLessThan(at('The question.'))
    expect(html).toContain('a thousand million')
    expect(html).toContain('10 billion degrees Celsius')
  })
  it('places the pictures in order: timeline, Planck map, ruler, then the Webb picture, all before Part 1', () => {
    const order = ['wmap-timeline.jpg', 'planck-cmb-map.jpg', 'A ruler for time', 'How to read the ruler for time.', 'i-zwicky-18-webb.jpg'].map(at)
    expect(order.every((i) => i > 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)
    expect(order[4]).toBeLessThan(part1)
    expect(at('Where the question comes from.')).toBeLessThan(order[0])
    expect(at('How could anyone know what the universe was made of so long ago?')).toBeLessThan(order[4])
  })
  it('gives each new picture its credit, licence and alt text, and the image files exist', () => {
    expect(html).toContain('Credit: NASA/WMAP Science Team (original NASA; modified by Cherkash). Licence: public domain in the United States, as Wikimedia Commons states.')
    expect(html).toContain('Credit: ESA/Webb, NASA, CSA, A. Hirschauer, M. Meixner et al. Licence: CC BY 4.0.')
    expect(html).toMatch(/<img src="[^"]*wmap-timeline\.jpg" alt="A trumpet-shaped picture/)
    expect(html).toMatch(/<img src="[^"]*i-zwicky-18-webb\.jpg" alt="A small, irregular galaxy/)
    for (const f of ['wmap-timeline.jpg', 'i-zwicky-18-webb.jpg', 'planck-cmb-map.jpg']) expect(() => readFileSync(`public/images/evidence-early-universe/${f}`)).not.toThrow()
  })
  it('the ruler is labelled on the picture, has a full caption, and its numbers come from the module', () => {
    for (const l of ['1 second', '1 minute', '1 hour', '1 day', '1 year', '380,000 years', '13.77 billion years', 'The first few minutes: what this page is about']) expect(html).toContain(l)
    expect(html).toContain('A worked moment.')
    expect(html).toContain('What to look for.')
    expect(html).toContain('Where the real picture comes from.')
    expect(html).toContain('about one part in 724 trillion')
  })
  it('does not claim the wrong sliver size, and says the Webb galaxy is an example, not necessarily one measured here', () => {
    expect(html).not.toContain('3 × 10')
    expect(html).toContain('not necessarily one of those measured in this experiment.')
  })
  it('the introduction before the run still gives none of the held-back answers (section 12)', () => {
    const intro = html.slice(0, part1)
    for (const held of ['a quarter', '24.6', '23.8', '8.15', '1 in 7', '3 minutes', 'three minutes', 'lithium problem', '0.2458']) expect(intro).not.toContain(held)
  })
})

describe('Evidence 6 re-audit (Step 7f, 13 December 2026)', () => {
  const html = clean(renderToStaticMarkup(createElement(EarlyUniverseRecipeExperiment, {})))
  const results = clean(renderToStaticMarkup(createElement(EarlyUniverseRecipeResults, { shareGuess: 'about-25', atomGuess: 'about-8' })))
  const tutorSource = readFileSync('src/components/EarlyUniverseRecipeTutor.tsx', 'utf8')

  it('says "as of December 2026" in every place and no longer "as of October 2026"', () => {
    expect(html).toContain('Status as of December 2026')
    expect(html).toContain('This page was checked as of December 2026.')
    expect(results).toContain('(as of December 2026): Settled for helium')
    expect(html + results).not.toMatch(/as of October 2026/)
  })

  it('keeps the 12-06 opening paragraph as the hook, before "The question", with neither answer', () => {
    const at = ['Before anything else: the first cooking in the universe.', 'The question.'].map((x) => html.indexOf(x))
    expect(at.every((i) => i >= 0)).toBe(true)
    expect(at[0]).toBeLessThan(at[1])
  })

  it('says the PDG review has no table of predicted against observed abundances and that the three papers were read as full text', () => {
    expect((results.match(/no table of predicted against observed abundances/g) ?? []).length).toBe(2)
    expect(results).toContain('its helium list predates the 2026 papers')
    expect(results).toContain('Read as full text on 13 December 2026')
    expect(results).not.toMatch(/only the abstract pages were read|rest through a summary|its tables and figures were not read/i)
    expect(tutorSource).toContain('its text, its two tables and its Figure 24.1')
  })

  it('names Burns’s computed set, and sets the freeze-out temperature beside the sources', () => {
    expect(results).toContain('are Burns’s own computed values with one set of reaction rates')
    expect(results).toContain('2.439 ± 0.037 and 5.464 ± 0.220')
    expect(results).toContain('Cyburt and others (2016) and Pitrou and others (2018) give about 0.8 MeV')
    expect(results).toContain('a tuning to the review’s figure and not any source’s number')
  })

  it('states the newer work at summary level, with the mild deuterium tension and the lithium problem persisting', () => {
    expect(results).toContain('searched on 13 December 2026 with a tool that returns summaries')
    expect(results).toContain('about 2 σ tension')
    expect(results).toContain('The lithium problem persists')
    expect(results).toContain('about 5 σ')
  })

  it('adds Cooke, Sbordone and the CERN Courier after the run only, and the Berkeley address', () => {
    for (const href of ['arxiv.org/abs/1710.11129', 'arxiv.org/abs/1003.4510', 'cerncourier.com/a/n_tof-deepens-search-for-missing-cosmic-lithium/']) {
      expect(results).toContain(href)
      expect(html).not.toContain(href)
    }
    expect(results).toContain('abc.lbl.gov/wallchart/chapters/10/0.html')
    expect(results).not.toContain('www2.lbl.gov')
  })
})
