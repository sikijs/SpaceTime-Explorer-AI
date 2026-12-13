import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { AddingSpeedsFieldGuide } from './AddingSpeedsFieldGuide'
import { AddingSpeedsTutor } from './AddingSpeedsTutor'

// Render checks only (no browser): the audit's Stage 3 additions (the field guide, tutor points 8 to 10 and the changed source notes). They do not check how the page looks.
const clean = (html: string) => html.replace(/<!-- -->/g, '')

describe('Evidence 3 field guide (audit, Stage 3)', () => {
  const guide = clean(renderToStaticMarkup(createElement(AddingSpeedsFieldGuide)))

  it('has the nine sections, in order', () => {
    const titles = ['The rule, step by step', 'Fizeau’s water, in his own numbers', 'The 1964 test, as its authors set it up', 'The metre is built from the speed of light', 'A test from space: the photon race', 'Particles today', 'What these tests do and do not show', 'How to read a “faster than light” headline', 'Next']
    const at = titles.map((t) => guide.indexOf(t))
    expect(at.every((i) => i >= 0)).toBe(true)
    expect([...at].sort((a, b) => a - b)).toEqual(at)
  })

  it('has two sliders from the physics module\u2019s ranges, starting at 0.5 c and 0.5 c, and shows the rule\u2019s working', () => {
    expect((guide.match(/type="range"/g) ?? []).length).toBe(2)
    expect(guide).toMatch(/id="adding-speeds-guide-ship"[^>]*max="0\.99"/)
    expect(guide).toMatch(/id="adding-speeds-guide-probe"[^>]*max="1"/)
    expect(guide).toContain('top 0.50 + 0.50 = 1.0; bottom 1 + 0.50 × 0.50 = 1.25; result 1.0 ÷ 1.25 = 0.8 c')
    expect(guide).toContain('the everyday sum: 1.0 c')
    expect(guide).toContain('what the lab measures, by the rule: 0.8 c')
  })

  it('shows 0.99 c and 0.99 c as 0.99995 c, a little below c, and never as 1.000 c (the point of the guide)', () => {
    expect(guide).toContain('the rule gives 0.99995 c, a little below c')
    expect(guide).toContain('the everyday sum is 1.98 c, almost twice c')
    expect(guide).not.toMatch(/= 1\.000 c/)
  })

  it('gives Fizeau\u2019s printed figures, with the divisions marked as ours', () => {
    for (const f of ['1.487 metres', '5.3 millimetres', '7.069 metres a second', '0.92', '0.46', '0.40', '19 observations', '0.23', '25 metres a second', '0.82', '0.000465', 'appears to demonstrate', '0.50', '0.435', 'the two divisions are ours']) expect(guide).toContain(f)
  })

  it('gives the 1964 paper\u2019s figures and the authors\u2019 own worry, from the page images', () => {
    for (const f of ['31.450 metres', '9.53220 MHz', '104.9 billionths', '0.005 ± 0.013', '2.9977 ± 0.0004', '4.5 metres', '15 billionths', 'is well verified', '60 metres of air', '5 kilometres', '1.2 percent', 'according to special relativity', 'all three pages of the scan as pictures']) expect(guide).toContain(f)
  })

  it('gives the metre, Fermi and accelerator figures', () => {
    for (const f of ['299,792,458', '3.3356 billionths', '7.3 billion light-years', '1,000,000 times', '0.9 of a second', '7 billion years', '99.99999896', '0.9999999896', '1.04e-8', '1.08e-16', '5.4e-17', '1.9999999792']) expect(guide).toContain(f)
  })

  it('shows the NASA photon-race picture with its credit, licence line and "Where the real picture comes from", marked imagined', () => {
    expect(guide).toContain('images/evidence-adding-speeds/nasa-photon-race.jpg')
    expect(guide).toContain('NASA/Sonoma State University/Aurore Simonnet')
    expect(guide).toContain('nasa.gov/multimedia/guidelines')
    expect(guide).toContain('Where the real picture comes from')
    expect(guide).toContain('Imagined:')
  })

  it('links the sources read, each in a new tab, and names what was and was not read', () => {
    for (const href of ['academie-sciences.fr/pdf/dossiers/Fizeau', 'wikisource.org/wiki/Influence_of_Motion', 'docente.unife.it/guido.zavattini/allegati/alvaeger-pl1964.pdf', 'doi.org/10.1016/0031-9163(64)91095-9', 'nist.gov/pml/owm/si-units-length', 'bipm.org/en/si-base-units/metre', 'nasa.gov/universe/fermi-telescope', 'arxiv.org/abs/0908.1832', 'nasa.gov/solar-system/three-ways-to-travel', 'home.cern/science/accelerators/how-accelerator-works', 'home.cern/science/accelerators/large-hadron-collider', 'science.nasa.gov/solar-system/10-things-einstein-got-right', 'energy.gov/science/doe-explainsrelativity']) expect(guide).toContain(href)
    expect(guide).toContain('Not read:')
    expect(guide).toContain('Partly read:')
    expect(guide).toContain('Abstract only:')
    expect(guide).toContain('Our own:')
    expect(guide).toContain('this page’s own summary')
    expect(guide).not.toMatch(/machine-read|machine read/)
  })

  it('draws nothing in white and has no "YOUR GUESS" (the guide marks no prediction)', () => {
    expect(guide).not.toMatch(/YOUR GUESS|#fff\b|#ffffff|fill="white"/i)
  })
})

describe('Evidence 3 tutor (audit, Stage 3)', () => {
  const asking = clean(renderToStaticMarkup(createElement(AddingSpeedsTutor, { shipPrediction: 'point8', flashPrediction: 'about-c' })))
  const explained = clean(renderToStaticMarkup(createElement(AddingSpeedsTutor, { shipPrediction: 'point8', flashPrediction: 'about-c', initialStep: 'explained' })))

  it('keeps the field guide and the new points hidden while the tutor is still asking questions (CLAUDE.md §12)', () => {
    expect(asking).not.toContain('Field guide')
    expect(asking).not.toContain('Why they ran the 1964 test')
    expect(asking).toContain('Look at')
  })

  it('adds points 8, 9 and 10 after point 7, then the field guide', () => {
    const at = ['7. What is settled', '8. Why they ran the 1964 test', '9. What they checked, and a worry they raised themselves', '10. Today’s check on the same idea', 'Field guide: adding speeds, then and now'].map((x) => explained.indexOf(x))
    expect(at.every((i) => i >= 0)).toBe(true)
    expect([...at].sort((a, b) => a - b)).toEqual(at)
  })

  it('gives the paper\u2019s figures in points 8 and 9 and NASA\u2019s in point 10', () => {
    for (const f of ['below about 0.1', 'k = -3 ± 13 in a hundred thousand', '“either of low accuracy or subject to different theoretical doubts”', '31.45 metres', 'about 105 billionths', '15 billionths of a second', 'about 60 metres of air', 'about 5 kilometres', '1.2 percent', '7.3 billion light-years', '1,000,000 times', 'within about 0.9 of a second', 'under 0.859 seconds', 'about 7 billion years']) expect(explained).toContain(f)
  })

  it('says what was read: page images of the 1964 paper and part of Fizeau\u2019s, and no longer says "machine-read"', () => {
    expect(explained).toContain('read from the page images of the 1964 paper')
    expect(explained).toContain('Fizeau’s own paper, which I read as page images in French, prints a shift of 0.46 for water at 7.069 metres a second, where complete carrying of the light would give 0.92')
    expect(explained).toContain('the page read Fizeau’s paper and the 1964 paper as scans, and Michelson and Morley’s as a typed copy')
    expect(explained).not.toMatch(/machine-read|Wikipedia account and/)
  })

  it('still marks the predictions in the explanation and keeps the approved points 1 to 7', () => {
    expect(explained).toContain('Your predictions.')
    for (const n of ['1. Why the everyday sum works so well on a train', '2. How the rule keeps the result below c', '3. Why a flash of light comes out at c', '4. What Fizeau’s water tells us', '5. What the 1964 test adds', '6. About the question you were asked']) expect(explained).toContain(n)
  })
})

describe('Evidence 3 re-audit, guide and tutor (Step 7c, 13 December 2026)', () => {
  const guide = clean(renderToStaticMarkup(createElement(AddingSpeedsFieldGuide)))
  const explained = clean(renderToStaticMarkup(createElement(AddingSpeedsTutor, { shipPrediction: 'point8', flashPrediction: 'about-c', initialStep: 'explained' })))

  it('describes Fizeau’s air test as an earlier test reported in his paper', () => {
    expect(guide).toContain('He reports an earlier test with moving air')
    expect(guide).not.toContain('He also tried moving air')
    expect(guide).toContain('pages 2 to 8')
  })

  it('gives NASA’s 0.9 s as NASA’s figure and the paper’s own upper limit, and says the paper was partly read', () => {
    expect(guide).toContain('NASA says, within about 0.9 of a second of each other')
    expect(guide).toContain('under 0.859 seconds')
    expect(guide).toContain('0.903')
    expect(guide).toContain('0.829 seconds')
    expect(guide).toContain('Partly read:')
    const point10 = explained.slice(explained.indexOf('10. Today’s check on the same idea'), explained.indexOf('Field guide: adding speeds, then and now'))
    expect(point10).toContain('under 0.859 seconds')
    expect(point10).toContain('are NASA’s own and are not in the paper')
    expect(explained).not.toContain('the paper’s own delay figures were not read')
  })

  it('adds the LHAASO sentence and link, and the OpenStax link in section 1', () => {
    expect(guide).toContain('GRB 221009A')
    expect(guide).toContain('arxiv.org/abs/2402.06009')
    expect(guide).toContain('openstax.org/books/university-physics-volume-3/pages/5-6-relativistic-velocity-transformation')
  })

  it('credits the two-beams statement to CERN’s LHC page, not to general knowledge', () => {
    expect(guide).toContain('travel in opposite directions in separate beam pipes')
    expect(guide).not.toContain('general knowledge')
  })

  it('says the earlier terrestrial tests carry the “theoretical doubts” in the paper’s words', () => {
    expect(explained).toContain('either of low accuracy or subject to different theoretical doubts')
  })
})
