import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { GUIDE_OBSERVER_SPEEDS, readingsForObservers } from '../physics/spacetimeInterval'
import { SpacetimeIntervalExperiment } from './SpacetimeIntervalExperiment'
import { SpacetimeIntervalFieldGuide, sciText } from './SpacetimeIntervalFieldGuide'

// Render checks only (no browser): the opening hook and the field guide of Step 10 (2026-12-19). The guide's place after the tutor's explanation cannot be reached by a static
// render and is checked in Chrome (CLAUDE.md §28.4).
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const render = (el: Parameters<typeof renderToStaticMarkup>[0]) => clean(renderToStaticMarkup(el))
const occurrences = (h: string, text: string) => h.split(text).length - 1

const page = render(createElement(SpacetimeIntervalExperiment, {}))
const hook = page.slice(page.indexOf('data-testid="interval-hook"'), page.indexOf('<strong>The question.</strong>'))
const hookText = hook.replace(/^[^>]*>/, '').replace(/<[^>]*>/g, ' ')
const guide = render(createElement(SpacetimeIntervalFieldGuide))
const guideText = guide.replace(/<[^>]*>/g, ' ')

describe('opening hook (Step 10, 2026-12-19)', () => {
  it('opens with the hook above "The question", from ESO, with the figures from the module', () => {
    expect(page.indexOf('interval-hook')).toBeGreaterThan(-1)
    expect(page.indexOf('interval-hook')).toBeLessThan(page.indexOf('The question.'))
    for (const part of ['Two kinds of signal from one source', '130 million years', 'reached Earth about two seconds apart', '17 August 2017', 'About two seconds later', 'about 130 million light-years from Earth', 'eso1733']) expect(hook).toContain(part)
  })

  it('says nothing about what stays the same, the interval, the recipe or the reason (CLAUDE.md §12)', () => {
    for (const word of ['interval', 'same number', 'agree', 'squared', 'subtract', 'invariant', 'same speed', 'time²']) expect(hookText.toLowerCase()).not.toContain(word)
  })
})

describe('field guide (Step 10, 2026-12-19)', () => {
  it('is not on the page before the explanation, and has seven sections', () => {
    expect(page).not.toContain('The interval field guide')
    expect(guide.match(/<h4/g)?.length).toBe(7)
  })

  it('shows the ESO picture with credit, licence, caption and three-part look-fors', () => {
    expect(guide).toContain('images/spacetime-geometry/gw170817-merging-neutron-stars-eso1733a.jpg')
    expect(guide).toContain('Credit: ESO/L. Calçada/M. Kornmesser.')
    expect(guide).toContain('Creative Commons Attribution 4.0 International')
    expect(occurrences(guide, '<img ')).toBe(1)
    expect(guide).toContain('What it means:')
    expect(guide).toContain('Why it matters:')
    expect(occurrences(guide, 'Where the real picture comes from.')).toBeGreaterThanOrEqual(2)
    expect(guide).toContain('our own guess, not ESO’s')
  })

  it('the picture, slider and table carry the module numbers, and nothing is NaN', () => {
    expect(guide).toContain('Every observer’s two readings sit on one curve')
    expect(guide).toContain('Try an observer (trial values)')
    expect(guide).toContain('Five observers, one clock at 0.6c')
    for (const r of readingsForObservers(0.6, GUIDE_OBSERVER_SPEEDS)) {
      expect(guide).toContain(r.timeBetween.toFixed(2))
      expect(r.intervalSquared.toFixed(2)).toBe('1.00')
    }
    expect(guide).toContain('1.25')
    expect(guide).toContain('0.75')
    expect(guide).not.toContain('NaN')
    expect(guide).not.toContain('undefined')
  })

  it('draws nothing in white (white is the learner\'s guess only) and gives no verdict on a guess', () => {
    expect(guide.toLowerCase()).not.toMatch(/#fff\b|#ffffff|"white"/)
    expect(guideText).not.toMatch(/\b(wrong|matched|correct|incorrect)\b|your guess/i)
  })

  it('gives four new links that open in a new tab, and names the missing plain page', () => {
    expect(occurrences(guide, 'target="_blank"')).toBe(4)
    for (const href of ['eso.org/public/news/eso1733/', 'eso.org/public/images/eso1733a/', 'nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html', 'einstein-online.info/en/spotlight/time_dilation_road/']) expect(guide).toContain(href)
    expect(guideText).toContain('No plain official page on the interval itself has been found')
  })

  it('keeps to its scope: no reason for the minus sign, no light cones, no zero-or-negative answer', () => {
    expect(guideText).not.toMatch(/timelike|lightlike|spacelike|light cone|because the minus/i)
  })

  it('formats powers of ten', () => {
    expect(sciText(4.9e-16)).toBe('4.9 × 10⁻¹⁶')
  })
})
