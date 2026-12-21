import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { ChandraChapterTutor } from './ChandraChapterTutor'
import { ChandraChapterExperiment } from './ChandraChapterExperiment'
import { chandraNumbers, SHELLS, shellGrazingAngleDeg, type AngleChoiceId, type EnergyChoiceId } from '../physics/chandraChapter'

// Render checks only (no browser): Our Eyes in Space, Chapter 2 (Chandra), build step 6: Part 4, the tutor (three questions, then the explanation). They do not check how the page looks.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const count = (html: string, text: string) => html.split(text).length - 1
type Step = 'observe' | 'compare' | 'conceptual' | 'explained'
const render = (step: Step, energyGuess: EnergyChoiceId | null = 'k3', angleGuess: AngleChoiceId | null = 'a1') => clean(renderToStaticMarkup(createElement(ChandraChapterTutor, { energyGuess, angleGuess, initialStep: step })))

describe('Chandra chapter: the tutor’s three questions', () => {
  it('first asks the learner to observe Pictures 1 and 2, and marks nothing', () => {
    const html = render('observe')
    expect(html).toContain('Look at <strong>Picture 1</strong>')
    expect(html).toContain('what is it measuring?')
    expect(html).toContain('Then look at <strong>Picture 2</strong>')
    expect(html).toContain('There is no wrong answer here.')
    expect(html).toContain('<textarea')
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Continue<\/button>/)
    expect(html).not.toContain('Your predictions.')
    expect(html).not.toMatch(/matched/)
  })

  it('then names the two white guess marks and Table 1, and says no verdict yet', () => {
    const html = render('compare')
    expect(html).toContain('YOUR GUESS (Prediction 1)')
    expect(html).toContain('YOUR GUESS (Prediction 2)')
    expect(html).toContain('<strong>Table 1</strong>')
    expect(html).toContain('I won’t say yet whether your guesses were close')
    expect(html).not.toContain('Your predictions.')
    expect(html).not.toMatch(/matched/)
  })

  it('then asks the conceptual question about a dish like Hubble’s, and still marks nothing', () => {
    const html = render('conceptual')
    expect(html).toContain('Why not make Chandra’s mirror a big dish, like the one on Hubble')
    expect(html).toContain('What would go wrong with X-rays')
    expect(html).toContain('Drawing B in Part 2')
    expect(html).not.toContain('Your predictions.')
    expect(html).not.toMatch(/matched/)
  })
})

describe('Chandra chapter: the tutor’s explanation', () => {
  const n = chandraNumbers()
  const html = render('explained')

  it('marks both guesses first, against the nearest choice, and says nothing is graded', () => {
    expect(html).toContain('Your predictions.')
    expect(html).toContain('For Prediction 1 you answered <em>about 3 keV per photon</em>')
    expect(html).toContain('4.31 keV, which is nearest to <em>about 3 keV</em>, so your prediction matched.')
    expect(html).toContain('For Prediction 2 you answered <em>about 1 degree</em>')
    expect(html).toContain('0.875 degrees, which is nearest to <em>about 1 degree</em>, so your prediction matched.')
    expect(html).toContain('Nothing here is graded.')
    expect(html.indexOf('Your predictions.')).toBeLessThan(html.indexOf('1. What gives off X-rays.'))
  })

  it('says "did not match" for a guess that is not the nearest choice, and "nothing" for no guess', () => {
    const off = render('explained', 'k100', 'a90')
    expect(off).toContain('so your prediction did not match.')
    expect(count(off, 'your prediction did not match')).toBe(2)
    expect(off).toContain('about 100 keV per photon')
    expect(off).toContain('head-on, 90 degrees')
    expect(render('explained', null, null)).toContain('you answered <em>nothing per photon</em>')
  })

  it('gives the eight points with their numbers from the physics module', () => {
    for (const text of ['1. What gives off X-rays.', '2. The gas that outweighs the galaxies.', '3. Why X-rays need barrels.', '4. The angle, worked out.', '5. About the question you were asked.', '6. The price of sharpness.', '7. How sure are we?', '8. Where next?']) expect(html).toContain(text)
    expect(html).toContain('8.617 × 10⁻⁵ × 50,000,000 = 4,309 eV')
    expect(html).toContain('which is 4.31 keV')
    expect(html).toContain('about 1,911 times as much')
    expect(html).toContain('2.59 keV to 8.62 keV')
    expect(html).toContain('0.172 keV, a little below the band')
    expect(html).toContain('bullets slam into a wall')
    expect(html).toContain('0.615 ÷ 40.28 = 0.0153 radians, which is 0.875 degrees')
    expect(html).toContain(`about ${Math.round(n.headOnRatio)} times shallower than a head-on beam`)
    for (const s of SHELLS) expect(html).toContain(`${shellGrazingAngleDeg(s.id).toFixed(3)} degrees`)
    expect(html).toContain('3.50 degrees toward the axis')
    expect(html).toContain('3.42 and 3.50 degrees')
    expect(html).toContain('0.855 to 0.875')
    expect(html).toContain('400 cm² for X-rays of 1 keV, less than one sheet of A4 paper')
    expect(html).toContain('less than two metres tall')
    expect(html).toContain('1.95 mm')
    expect(html).toContain('25 against 8')
    expect(html).toContain('The next chapter looks at Planck')
  })

  it('answers the conceptual question: a head-on dish catches almost nothing, and the barrels nest to add up at one focus', () => {
    expect(html).toContain('A big dish would face the X-rays head-on')
    expect(html).toContain('nested four pairs')
  })

  it('says what is known and what is this page’s own, and takes no side between the two sharpness figures', () => {
    for (const text of ['No official page states this link between temperature and energy', 'a rule of thumb for one typical number', 'the ring picture is this page’s own explanation', 'standard physics, not from a page', 'this page’s own reading of the guide’s numbers',
      'no page says why each pair has two mirrors', 'neither page says which telescope it compares with, and this page does not know why they differ', 'What this says about dark matter is the subject of later chapters, and this one does not claim it.', 'the cross-check in Table 1']) {
      expect(html).toContain(text)
    }
    expect(html).not.toMatch(/\b(wrong|incorrect|well done)\b/i)
  })

  it('is followed by the field guide, and shows no questions or text box', () => {
    expect(html).toContain('data-testid="chandra-field-guide"')
    expect(html.indexOf('8. Where next?')).toBeLessThan(html.indexOf('data-testid="chandra-field-guide"'))
    expect(html).not.toContain('<textarea')
  })

  it('shows no field guide while the questions are being asked', () => {
    for (const step of ['observe', 'compare', 'conceptual'] as const) expect(render(step)).not.toContain('chandra-field-guide')
  })
})

describe('Chandra chapter: Part 4 on the page', () => {
  it('is not shown before the first run, so no tutor and no marks appear at rest', () => {
    const page = clean(renderToStaticMarkup(createElement(ChandraChapterExperiment, {})))
    expect(page).not.toContain('Part 4: The tutor')
    expect(page).not.toContain('data-testid="chandra-tutor"')
  })
})
