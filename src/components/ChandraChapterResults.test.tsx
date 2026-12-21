import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { ChandraChapterResults } from './ChandraChapterResults'
import { chandraNumbers, PART_TWO_DEFAULTS, type AngleChoiceId, type EnergyChoiceId } from '../physics/chandraChapter'

// Render checks only (no browser): Our Eyes in Space, Chapter 2 (Chandra), build step 5: Part 3, the results (Table 1, Table 2, the notes, the predictions block). They do not check how the page looks.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const count = (html: string, text: string) => html.split(text).length - 1
const render = (energyGuess: EnergyChoiceId | null, angleGuess: AngleChoiceId | null, temperatureK: number, widthM: number) =>
  clean(renderToStaticMarkup(createElement(ChandraChapterResults, { energyGuess, angleGuess, temperatureK, widthM })))
const tableOne = (html: string) => html.slice(html.indexOf('Table 1. Check-up'), html.indexOf('Table 2. Your trial values'))
const tableTwo = (html: string) => html.slice(html.indexOf('Table 2. Your trial values'))

describe('Chandra chapter: Part 3 at the starting values', () => {
  const n = chandraNumbers()
  const html = render('k3', 'a1', PART_TWO_DEFAULTS.temperatureK, PART_TWO_DEFAULTS.shellWidthM)

  it('has its heading and lead, and says which table follows what', () => {
    expect(html).toContain('Part 3: The results')
    expect(html).toContain('border-top:6px solid #0f766e')
    expect(html).toContain('Table 1 is the real numbers, so it never changes with your guesses or with the settings in Part 2. Table 2 follows the settings you chose in Part 2, and nothing else.')
    expect(html).toContain('Where this stands (as of December 2026).')
    expect(html).toContain('How to read these results.')
  })

  it('shows the predictions beside the results as guesses only, naming the table row where each real number is', () => {
    expect(html).toContain('Your predictions, beside the results.')
    expect(html).toContain('They are not marked here.')
    expect(html).toContain('you guessed <strong>about 3 keV per photon</strong>')
    expect(html).toContain('you guessed <strong>about 1 degree</strong>')
    expect(html).toContain('[your guess for Prediction 1: about 3 keV per photon]')
    expect(html).toContain('[your guess for Prediction 2: about 1 degree]')
    expect(html).not.toMatch(/\b(you were right|wrong|matched|correct|well done)\b/i) // (“close enough” appears once, in the reading guide's own sentence saying the page does not use it)
  })

  it('has no guess tag and an ellipsis when nothing was guessed', () => {
    const none = render(null, null, PART_TWO_DEFAULTS.temperatureK, PART_TWO_DEFAULTS.shellWidthM)
    expect(none).not.toContain('[your guess for')
    expect(none).toContain('you guessed <strong>…</strong>')
  })

  it('gives Table 1 with the real numbers from the physics module and a plain reading of each row', () => {
    const t = tableOne(html)
    for (const text of ['Typical photon energy of gas at 50 million degrees', '4.31 keV (E ≈ kT)', 'Chandra’s band: 0.2 to 10 keV (specifications page)', 'Inside: 21.5 times the lower edge and 0.43 times the upper edge.', '2.59 keV and 8.62 keV', 'Both inside', 'The Sun’s corona, 2 million degrees', '0.172 keV',
      'Below: 0.86 times the lower edge.', 'green light (550 nm): 0.00225 keV', 'More: 1,911 times as much energy.', 'The glancing angle of the outermost mirror shell (1.23 m wide)', '0.875 degrees (angle ≈ r ÷ 4f)', 'head-on: 90 degrees', `Less: about ${Math.round(n.headOnRatio)} times shallower.`,
      '0.855 to 0.875 degrees', 'More than the lower end (1.023 times) and less than the upper end (0.9998 times).', '1.95 mm across', 'Not compared: the pages do not say how big the text is.', 'stated, not worked out: 25 times (the Center) and 8 times (NASA)', 'More: 3.1 times. Neither page says what it compares with.']) {
      expect(t).toContain(text)
    }
    expect(count(t, '<tr')).toBe(9)
  })

  it('has a note under Table 1 with what it is, what it means with the numbers, why it matters and how sure, and a swipe hint', () => {
    const t = tableOne(html)
    expect(count(t, 'What this table tells us.')).toBe(1)
    for (const label of ['What it is:', 'What it means:', 'Why it matters:', 'How sure the numbers are:']) expect(t).toContain(label)
    expect(t).toContain('On a narrow screen, slide the table sideways to see all its columns.')
    expect(t).toContain('a rule of thumb that this page worked out')
  })

  it('gives Table 2 reading "the same" in every row while both settings are on their starting values, and says so', () => {
    const t = tableTwo(html)
    expect(t).toContain('Table 2. Your trial values beside the starting values (it follows the settings in Part 2)')
    expect(count(t, 'The same.')).toBe(4)
    expect(t).toContain('Inside Chandra’s band, as the starting gas is.')
    expect(t).toContain('every row says “the same”, so change a setting to see it move')
    expect(t).toContain('so every row of Table 2 reads “the same”. Change a setting in Part 2')
    for (const label of ['What it is:', 'What your numbers show:', 'Why it matters:', 'How sure the numbers are:']) expect(t).toContain(label)
    expect(t).toContain('These are trial values: they do not say that any real gas, or any real mirror, is like this.')
  })
})

describe('Chandra chapter: Part 3 follows the settings and the guesses only where it says it does', () => {
  it('moves Table 2 with a hotter gas and a narrower shell, and says what changed, in step and why', () => {
    const html = render('k3', 'a1', 100e6, 0.65)
    const t = tableTwo(html)
    expect(t).toContain('More: 2.00 times.')
    expect(t).toContain('Less: 0.53 times.')
    expect(t).toContain('More: 1.89 times.')
    expect(t).toContain('The energy goes in step with the temperature')
    expect(t).toContain('a shell half as wide is met at half the angle')
    expect(t).toContain('the real shell 6')
    expect(t).toContain('so the check in Table 1 that the gas gives photons Chandra’s main camera records still holds for it')
    expect(count(t, 'The same.')).toBe(0)
  })

  it('says when a trial gas is no longer inside the band', () => {
    const t = tableTwo(render(null, null, 2e6, 1.23))
    expect(t).toContain('Below Chandra’s band; the starting gas is inside Chandra’s band.')
    expect(t).toContain('does not hold for it')
    expect(t).toContain('The same.') // the shell row is still on its starting value
  })

  it('names an imagined shell width as imagined', () => {
    expect(tableTwo(render(null, null, 50e6, 0.5))).toContain('(imagined)')
    expect(tableTwo(render(null, null, 50e6, 0.5))).toContain('an imagined width')
  })

  it('keeps Table 1 the same whatever the settings, and changes it only by the guess tags when the guesses change', () => {
    const base = tableOne(render(null, null, 50e6, 1.23))
    expect(tableOne(render(null, null, 1e9, 0.3))).toBe(base)
    expect(tableOne(render(null, null, 2e6, 0.65))).toBe(base)
    const guessed = tableOne(render('k0_1', 'a90', 50e6, 1.23))
    expect(guessed.replace(/ \[your guess for Prediction [12]: [^\]]*\]/g, '')).toBe(base)
  })
})
