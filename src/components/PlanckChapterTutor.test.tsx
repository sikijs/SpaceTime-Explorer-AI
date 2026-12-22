import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { PlanckChapterTutor } from './PlanckChapterTutor'
import { PlanckChapterExperiment } from './PlanckChapterExperiment'
import type { DetectorChoiceId, SkyChoiceId } from '../physics/planckChapter'

// Render checks only (no browser): Our Eyes in Space, Chapter 3 (Planck), build step 6: Part 4, the tutor (three questions, then the explanation). They do not check how the page looks.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')
type Step = 'observe' | 'compare' | 'conceptual' | 'explained'
const render = (step: Step, sky: SkyChoiceId | null = 's3', det: DetectorChoiceId | null = 'd0_1') => clean(renderToStaticMarkup(createElement(PlanckChapterTutor, { skyGuess: sky, detectorGuess: det, initialStep: step })))

describe('Planck chapter: the tutor’s three questions', () => {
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

  it('then names the white guess marks (the box in each picture and the white bar) and Table 1, and says no verdict yet', () => {
    const html = render('compare')
    expect(html).toContain('YOUR GUESS (Prediction 1)')
    expect(html).toContain('YOUR GUESS (Prediction 2)')
    expect(html).toContain('the white bar at the bottom of panel B')
    expect(html).toContain('<strong>Table 1</strong>')
    expect(html).toContain('I won’t say yet whether your guesses were close')
    expect(html).not.toContain('Your predictions.')
    expect(html).not.toMatch(/matched/)
  })

  it('then asks the conceptual question about the shade and a heat-sensing detector, and still marks nothing', () => {
    const html = render('conceptual')
    expect(html).toContain('Space is cold, so just put Planck’s heat-sensing detectors in the shade of the Sun')
    expect(html).toContain('What would go wrong')
    expect(html).toContain('panel B in Picture 2')
    expect(html).not.toContain('Your predictions.')
    expect(html).not.toMatch(/matched/)
  })
})

describe('Planck chapter: the tutor’s explanation', () => {
  const html = render('explained')
  const t = text(html)

  it('marks both guesses first, against the nearest choice, and says nothing is graded', () => {
    expect(t).toContain('Your predictions.')
    expect(t).toContain('For Prediction 1 you answered about 3 K')
    expect(t).toContain('The afterglow’s temperature is 2.725 K, which is nearest to about 3 K , so your prediction matched.')
    expect(t).toContain('For Prediction 2 you answered about 0.1 K')
    expect(t).toContain('HFI’s detectors were at 0.1 K, which is nearest to about 0.1 K , so your prediction matched.')
    expect(t).toContain('Nothing here is graded.')
    expect(html.indexOf('Your predictions.')).toBeLessThan(html.indexOf('1. The afterglow and its temperature.'))
  })

  it('marks a guess that is not the nearest choice as "did not match", and a missing guess as nothing', () => {
    const wrong = text(render('explained', 's3000', 'd300'))
    expect(wrong.match(/your prediction did not match\./g)?.length).toBe(2)
    expect(wrong).not.toMatch(/your prediction matched\./)
    expect(text(render('explained', null, null))).toContain('you answered nothing')
  })

  it('has the eight points in order, with the tutor’s limit on the glow picture after the fourth', () => {
    const order = ['1. The afterglow and its temperature.', '2. Why the glow is microwaves.', '3. Why it is so cold.', '4. Why a detector that senses heat must be colder than the signal.', 'A limit on that picture.', '5. How Planck got so cold.', '6. About the question you were asked.', '7. How sure are we?', '8. Where next?']
    let last = -1
    for (const marker of order) {
      const at = html.indexOf(marker)
      expect(at).toBeGreaterThan(last)
      last = at
    }
  })

  it('credits the temperature to COBE and ESA, and says that Planck measured the tiny differences and not the temperature', () => {
    expect(t).toContain('2.72548 ± 0.00057 K (Fixsen 2009)')
    expect(t).toContain('Planck did not measure that number.')
    expect(t).toContain('“on the order of 1 part in 100,000” (ESA)')
    expect(t).toContain('27 micro-kelvin')
  })

  it('works Wien’s law and the stretching with real numbers, and says which sums are this page’s own', () => {
    expect(t).toContain('2.898 × 10⁻³ ÷ 2.725 = 1.06 mm')
    expect(t).toContain('2.898 × 10⁻³ ÷ 310 = 9.35 µm')
    expect(t).toContain('3,000 ÷ 2.725 = 1,101')
    expect(t).toContain('0.966 µm; times 1,101 is 1.06 mm')
    expect(t).toContain('the subject of the Cosmology chapters')
    expect(t).toContain('this sum is this page’s own')
  })

  it('gives ESA’s reason for the cooling, the glow multiples for each stage, and says the picture is a simplified illustration', () => {
    expect(t).toContain('“their own heat did not swamp the signal from the sky”')
    expect(t).toContain('rabbit sitting on the Moon')
    expect(t).toContain('3,085 times the sky’s glow')
    expect(t).toContain('458 times the sky’s glow')
    expect(t).toContain('147 times the sky’s glow')
    expect(t).toContain('5.0 times the sky’s glow')
    expect(t).toContain('nothing at all')
    expect(t).toContain('about 27 times colder than the sky itself')
    expect(t).toContain('it does not explain why exactly 0.1 K was needed')
    expect(t).toContain('not a model of Planck’s real detectors')
  })

  it('says that LFI ran at 20 K, warmer than the sky, that its receivers work differently, and that no page read says how it copes', () => {
    expect(t).toContain('The Low Frequency Instrument (LFI) ran at 20 K, which is warmer than the sky, and it worked.')
    expect(t).toContain('No page read says how they cope with their own glow, so this page does not say.')
    expect(t).toContain('for a detector that senses heat, like HFI’s')
    expect(t).not.toMatch(/every detector|all of Planck’s detectors|all detectors/i)
  })

  it('gives the passive stage’s several figures and does not choose between them', () => {
    expect(t).toContain('about −223 °C (or 50 K)')
    expect(t).toContain('about −230 °C')
    expect(t).toContain('35.9 K')
    expect(t).toContain('42.3 K')
    expect(t).toContain('depends on the part and the page')
    expect(t).toContain('30.5 months, against a plan of 16')
  })

  it('answers the friend’s question in two reasons, and says the second is this page’s own reasoning', () => {
    expect(t).toContain('The shade is not enough, for two reasons.')
    expect(t).toContain('a body at 50 K glows 458 times the sky’s glow')
    expect(t).toContain('space itself is not colder than the afterglow')
    expect(t).toContain('this is this page’s own reasoning, not a statement from a page')
  })

  it('says how sure we are, and points to Gaia next', () => {
    expect(t).toContain('The afterglow’s temperature is a measurement, and the two figures in use agree to within its error bar.')
    expect(t).toContain('it does not apply to LFI’s receivers')
    expect(t).toContain('The next chapter looks at Gaia')
    expect(t).toContain('Field guide: Planck')
  })
})

describe('Planck chapter: the tutor is the last part, shown only after the first run', () => {
  it('is not on the page at rest', () => {
    const page = clean(renderToStaticMarkup(createElement(PlanckChapterExperiment, {})))
    expect(page).not.toContain('Part 4: The tutor')
    expect(page).not.toContain('data-testid="planck-tutor"')
  })
})
