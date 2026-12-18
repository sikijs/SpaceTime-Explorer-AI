import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { censusRows } from '../physics/quasarBrightness'
import { QuasarBrightnessExperiment } from './QuasarBrightnessExperiment'
import { QuasarBrightnessFieldGuide, everyText, sciText, sunsText } from './QuasarBrightnessFieldGuide'

// Render checks only (no browser): the opening hook and the field guide of Step 10 (2026-12-18). The guide's place after tutor point 9 was checked in Chrome
// (a static render cannot reach the explanation step, CLAUDE.md §28.4).
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'")
const render = (el: Parameters<typeof renderToStaticMarkup>[0]) => clean(renderToStaticMarkup(el))
const VERDICT = /\b(wrong|matches|matched|correct|incorrect)\b|\b(is|was|were|are) right\b|\bright (answer|guess)\b|off this time/i
const noOwnWords = (h: string) => h.replace(/says whether they are right|marked right or wrong|turned right around|right-hand|right edge|right of|to the right|right hand/g, '')
const occurrences = (h: string, text: string) => h.split(text).length - 1

const page = render(createElement(QuasarBrightnessExperiment, {}))
const hook = page.slice(page.indexOf('data-testid="quasar-hook"'), page.indexOf('<strong>The question.</strong>'))
const hookText = hook.replace(/^[^>]*>/, '').replace(/<[^>]*>/g, ' ')
const guide = render(createElement(QuasarBrightnessFieldGuide))

describe('opening hook (Step 10, 2026-12-18)', () => {
  it('opens with the hook above "The question", from ESO and ESA, with the subtraction from the module', () => {
    expect(page.indexOf('quasar-hook')).toBeGreaterThan(-1)
    expect(page.indexOf('quasar-hook')).toBeLessThan(page.indexOf('The question.'))
    expect(hook).toContain('The light of the most luminous object ever observed set out when the universe was less than two billion years old.')
    expect(hook).toContain('not only the brightest of its kind, but also the most luminous object ever observed')
    expect(hook).toContain('its light took over 12 billion years to reach us')
    expect(hook).toContain('13.82 billion years')
    expect(hook).toContain('less than about 1.8 billion years old')
    expect(hook).toContain('19 February 2024')
  })

  it('the hook names no quasar (the page holds J0529-4351 back until the first Run) and says nothing about how many times brighter, how small, or how much matter (CLAUDE.md §12)', () => {
    expect(hookText).not.toContain('J0529')
    for (const word of ['trillion', 'times brighter', 'light-week', 'per day', 'a sun a year', 'efficien', 'fuel']) expect(hookText.toLowerCase()).not.toContain(word)
  })
})

describe('field guide (Step 10, 2026-12-18)', () => {
  it('is not on the page before the explanation, and has seven sections', () => {
    expect(page).not.toContain('The Why Do Quasars Outshine Galaxies? field guide')
    expect(guide.match(/<h4/g)?.length).toBe(7)
  })

  it('shows the ESO picture with credit, licence, caption and three-part look-fors', () => {
    expect(guide).toContain('images/quasars/j0529-4351-artist-impression-eso2402a.jpg')
    expect(guide).toContain('Credit: ESO/M. Kornmesser.')
    expect(guide).toContain('Creative Commons Attribution 4.0 International')
    expect(occurrences(guide, '<img ')).toBe(1)
    expect(guide).toContain('What it means:')
    expect(guide).toContain('Why it matters:')
    expect(occurrences(guide, 'Where the real picture comes from.')).toBeGreaterThanOrEqual(2)
  })

  it('the chart, buttons, slider and table carry the module numbers, and nothing is NaN', () => {
    expect(guide).toContain('How much matter must fall in each year to make a quasar’s light?')
    expect(guide).toContain('Try a quasar (trial values)')
    expect(guide).toContain('Four objects: the mass that must fall in each year')
    for (const r of censusRows()) {
      expect(guide).toContain(r.object.label)
      expect(guide).toContain(sciText(r.byEfficiency[1].solarMassesPerYear))
    }
    expect(guide).toContain('just over a Sun a day')
    expect(guide).toContain('about 9.3%')
    expect(guide).not.toContain('NaN')
    expect(guide).not.toContain('Infinity')
  })

  it('the number formatters read well', () => {
    expect(sciText(4.7)).toBe('4.7')
    expect(sciText(338)).toBe('338')
    expect(sciText(5e14)).toBe('5 × 10¹⁴')
    expect(sunsText(4e12)).toBe('4 trillion Suns')
    expect(sunsText(2.5e10)).toBe('25 billion Suns')
    expect(everyText(19.8)).toBe('one Earth mass every 20 seconds')
    expect(everyText(300)).toBe('one Earth mass every 5 minutes')
    expect(everyText(0.5)).toBe('2 Earth masses every second')
  })

  it('names the disagreements and the gaps, and does not teach the Eddington limit or how long a quasar lasts', () => {
    for (const part of ['Seven light-years or one light-week?', 'Lensed or not.', 'Which efficiency.', 'Euclid’s dates.', 'Not covered']) expect(guide).toContain(part)
    expect(guide).toContain('600 trillion Suns')
    expect(guide).toContain('11 trillion Suns')
    expect(guide).not.toMatch(/how long a quasar lasts for|Eddington limit is/i)
  })

  it('has its source note and three new links that open in a new tab', () => {
    expect(guide).toContain('Source note.')
    expect(occurrences(guide, 'target="_blank"')).toBe(3)
    for (const u of ['eso.org/public/images/eso2402a/', 'Planck_reveals_an_almost_perfect_Universe', 'nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html']) expect(guide).toContain(u)
  })

  it('gives no verdict on a guess', () => {
    expect(guide).not.toMatch(/That (matches|differs from) the model/)
    expect(noOwnWords(guide)).not.toMatch(VERDICT)
  })
})
