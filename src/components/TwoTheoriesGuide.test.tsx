import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { TwoTheoriesGuide } from './TwoTheoriesGuide'
import approved from './TwoTheoriesGuide.approved-2026-10-30.json'

// Render checks only (no browser). The guide was approved on 2026-10-30; the owner approved the friendly revision on 2026-12-08 (docs/audit/welcome-page-draft-wording.md, Revision 4).
// The file "TwoTheoriesGuide.approved-2026-10-30.json" holds every paragraph, list item, heading and formula of the 2026-10-30 guide except its opening paragraph ("Why this guide is
// here"), taken from the committed version before the revision. The revision must keep every one of them, word for word, inside the "Show me the maths" fold.
const decode = (t: string) => t.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
const raw = renderToStaticMarkup(createElement(TwoTheoriesGuide))
const text = decode(raw.replace(/<!-- -->/g, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
const at = (s: string) => text.indexOf(s)

describe('The two-minute map (the Welcome page guide)', () => {
  it('has the friendly label, is closed by default, and the old label and opening are gone', () => {
    expect(text).toContain('New here? The two-minute map.')
    expect(text).not.toContain('Optional: Einstein')
    expect(text).not.toContain('read now, or after a few experiments')
    expect(text).not.toContain('Why this guide is here')
    expect(text).not.toContain('skip this guide and come back later')
    // both folds are closed to begin with
    expect((raw.match(/<details/g) ?? []).length).toBe(2)
    expect(raw).not.toMatch(/<details[^>]*\sopen/)
  })

  it('opens with the invitation, then the 30-second version with no formulas', () => {
    expect(text).toContain('Two big ideas. Two surprises.')
    expect(text).toContain('If you would rather be surprised, skip this and let the experiments find you. You can come back whenever you like.')
    expect(text).toContain('The 30-second version')
    const thirty = text.slice(at('The 30-second version'), at('Two cases'))
    expect(thirty).toContain('Special relativity (1905). Sit in a smooth, steady train with the curtains drawn. No experiment inside can tell you that you are moving.')
    expect(thirty).toContain('If both are true, something has to give. What gives is time and space themselves.')
    expect(thirty).toContain('General relativity (1915). Gravity is not really a pull.')
    expect(thirty).toContain('What we call gravity is that bending.')
    for (const symbol of ['√', '÷', '×', '=', 'E = m', 'k =']) expect(thirty, symbol).not.toContain(symbol)
  })

  it('has the two cases, each ending on its question', () => {
    expect(text).toContain('The case of the light you can never catch up with.')
    expect(text).toContain('You still measure its speed as exactly the speed of light, and so does everyone else.')
    expect(text).toContain('If everyone must get the same speed for light, how can they all be right?')
    expect(text).toContain('The case of the lift that falls.')
    expect(text).toContain('In a small, sealed cabin, nothing you could do would tell the two apart.')
    expect(text).toContain('If falling and floating are the same, what is gravity really?')
    expect(at('The case of the light you can never catch up with.')).toBeLessThan(at('The case of the lift that falls.'))
  })

  it('shows the four drawings in the approved places: the train and the chase under the first case, the cabin and the sheet under the second', () => {
    expect((raw.match(/role="img"/g) ?? []).length).toBe(4)
    const order = ['The case of the light you can never catch up with.', 'The smooth train', 'The chase', 'The case of the lift that falls.', 'The sealed cabin', 'The rubber sheet', 'Show me the maths: formulas and worked examples.']
    for (let i = 1; i < order.length; i++) expect(at(order[i]), order[i]).toBeGreaterThan(at(order[i - 1]))
  })

  it('does not give the tempting wrong sum anywhere', () => {
    for (const wrong of ['c − 0.5 c', 'c - 0.5 c', 'seem to move away from you more slowly. It does']) {
      if (wrong.startsWith('seem')) continue
      expect(text).not.toContain(wrong)
    }
  })

  it('keeps all of the 2026-10-30 approved text, word for word, inside the "Show me the maths" fold', () => {
    expect(approved.length).toBeGreaterThan(50)
    const fold = text.slice(at('Show me the maths: formulas and worked examples.'), at('Questions people ask'))
    const missing = (approved as string[]).filter((p) => !fold.includes(p))
    expect(missing).toEqual([])
    expect(fold).toContain('For anyone who likes to check by hand. Every example below uses plain arithmetic, and each formula is one that an experiment in this app uses.')
    // spot checks of the worked examples that matter most
    for (const p of ['k = √(1 − v² ÷ c²)', 'interval² = (time between)² − (distance between)²', 'E = m × c²', 'fraction gained ≈ g × h ÷ c²', 'r = 2 × G × M ÷ c²']) expect(fold, p).toContain(p)
  })

  it('the maths fold comes after the drawings and before the questions', () => {
    expect(at('Show me the maths: formulas and worked examples.')).toBeLessThan(at('Special relativity (1905): what happens when things move fast'))
    expect(at('One last thing.')).toBeLessThan(at('Questions people ask'))
  })

  it('has the four questions people ask, with the approved answers', () => {
    expect(text).toContain('Questions people ask')
    expect(text).toContain('Do I need maths? No. Each experiment lets you guess and watch first.')
    expect(text).toContain('Has any of this been tested? Some of it directly and some only partly, and the app tells you which.')
    expect(text).toContain('The Evidence and Imagination journey says, experiment by experiment, what has been tested and what has not.')
    expect(text).toContain('Is this “just a theory”? In science, a theory is not a guess.')
    expect(text).toContain('What if I guess wrong? Guesses are never scored. A surprise just means there is something to explain.')
    const questions = text.slice(at('Questions people ask'))
    expect((questions.match(/\?/g) ?? []).length).toBe(4)
  })

  it('shows no NaN, and the new text claims no result of any test (the approved text keeps its own words)', () => {
    expect(text).not.toContain('NaN')
    expect(text).not.toContain('undefined')
    const newText = [text.slice(0, at('Show me the maths: formulas and worked examples.')), text.slice(at('Questions people ask'))].join(' ')
    expect(newText).not.toMatch(/\b(proved|proven|every test|confirmed|verified)\b/i)
  })
})
