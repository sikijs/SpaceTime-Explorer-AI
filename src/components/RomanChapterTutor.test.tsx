import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { RomanChapterTutor } from './RomanChapterTutor'
import { FIELD_CHOICES, markGuesses, PIXEL_CHOICES, romanNumbers, type FieldChoiceId, type PixelChoiceId } from '../physics/romanChapter'

// Render checks only (no browser): Our Eyes in Space, Chapter 8 (Roman), build step 6: Part 4, the tutor. Three questions in order, no verdict until the explanation, and both guesses marked
// correctly for every one of the 36 sets of guesses.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')
type Step = 'observe' | 'compare' | 'conceptual' | 'explained'
const tutor = (f: FieldChoiceId | null, p: PixelChoiceId | null, step: Step = 'observe') => clean(renderToStaticMarkup(createElement(RomanChapterTutor, { fieldGuess: f, pixelGuess: p, initialStep: step })))
const everySet: [FieldChoiceId, PixelChoiceId][] = FIELD_CHOICES.flatMap((f) => PIXEL_CHOICES.map((p): [FieldChoiceId, PixelChoiceId] => [f.id, p.id]))

describe('Roman tutor: the three questions come in order, with a disabled Continue and no verdict', () => {
  it('asks the observe question first, with Continue disabled and no explanation', () => {
    const html = tutor('f100', 'p100')
    const t = text(html)
    expect(t).toContain('How many of Hubble’s infrared pictures does it take to fill just one of Roman’s 18 detectors')
    expect(t).toContain('how do the two blocks of squares in Picture 2 compare')
    expect(html).toMatch(/<button[^>]*disabled[^>]*>Continue<\/button>/)
    expect(t).not.toContain('Your predictions.')
  })
  it('asks the compare question second, naming the white marks and saying nothing is marked yet', () => {
    const t = text(tutor('f100', 'p100', 'compare'))
    expect(t).toContain('YOUR GUESS (Prediction 1)')
    expect(t).toContain('YOUR GUESS (Prediction 2)')
    expect(t).toContain('white dashed patch')
    expect(t).toContain('white dashed block of squares')
    expect(t).toContain('Table 2')
    expect(t).toContain('I won’t say yet whether your guesses were close')
    expect(t).not.toContain('Your predictions.')
  })
  it('asks the conceptual question third, and the explanation is still absent', () => {
    const t = text(tutor('f100', 'p100', 'conceptual'))
    expect(t).toContain('How can it then see a patch of sky about two hundred times wider?')
    expect(t).not.toContain('Your predictions.')
  })
  it('says no verdict word before the explanation, for every set of guesses', () => {
    for (const [f, p] of everySet) {
      for (const step of ['observe', 'compare', 'conceptual'] as const) {
        const t = text(tutor(f, p, step))
        expect(t).not.toMatch(/matched|did not match|\bcorrect\b|\bincorrect\b|your prediction was/i)
        expect(t).not.toContain('Your predictions.')
      }
    }
  })
})

describe('Roman tutor: the explanation marks both guesses, for all 36 sets', () => {
  it('has its ten numbered points, the sums from the module and the field guide after them', () => {
    const t = text(tutor('f300', 'p300', 'explained'))
    const n = romanNumbers()
    for (let k = 1; k <= 10; k++) expect(t).toContain(`${k}. `)
    expect(t).toContain(`= ${n.fieldRatio.toFixed(1)}`)
    expect(t).toContain(`= ${n.pixelRatio.toFixed(1)}`)
    expect(t).toContain('1.22 × λ ÷ D')
    expect(t).toContain('0.050″')
    expect(t).toContain('0.241″')
    expect(t).toContain('12.09 Hubble infrared pictures')
    expect(t).toContain('Nothing here is graded.')
    expect(t).toContain('the closing recap')
    expect(clean(renderToStaticMarkup(createElement(RomanChapterTutor, { fieldGuess: 'f300', pixelGuess: 'p300', initialStep: 'explained' })))).toContain('roman-tutor')
  })
  it('marks each guess matched only when it is the nearest choice to the real number (300 for both), for every set', () => {
    expect(romanNumbers().fieldChoice).toBe('f300')
    expect(romanNumbers().pixelChoice).toBe('p300')
    for (const [f, p] of everySet) {
      const marks = markGuesses(f, p)
      const t = text(tutor(f, p, 'explained'))
      const fieldLabel = FIELD_CHOICES.find((c) => c.id === f)!.label
      const pixelLabel = PIXEL_CHOICES.find((c) => c.id === p)!.label
      expect(t).toContain(fieldLabel.charAt(0).toLowerCase() + fieldLabel.slice(1))
      expect(t).toContain(pixelLabel.charAt(0).toLowerCase() + pixelLabel.slice(1))
      const matches = (t.match(/your prediction matched\./g) ?? []).length
      const misses = (t.match(/your prediction did not match\./g) ?? []).length
      expect(matches).toBe((marks.field.matched ? 1 : 0) + (marks.pixels.matched ? 1 : 0))
      expect(misses).toBe(2 - matches)
      expect(marks.field.matched).toBe(f === 'f300')
      expect(marks.pixels.matched).toBe(p === 'p300')
    }
  })
  it('says no unsourced superlative', () => {
    const t = text(tutor('f100', 'p100', 'explained'))
    expect(t).not.toMatch(/wide and deep|next great observatory|first flagship/i)
    // "most capable" appears once, only to say that no page says it
    expect(t.match(/most capable/gi) ?? []).toHaveLength(1)
    expect(t).toContain('none says Roman is “the most capable” telescope')
  })
})
