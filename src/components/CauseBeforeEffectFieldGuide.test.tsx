import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { GAP_BUTTONS, ORDER_PLACES } from '../physics/causeBeforeEffect'
import { CauseBeforeEffectExperiment } from './CauseBeforeEffectExperiment'
import { CauseBeforeEffectFieldGuide, longTimeText, speedText } from './CauseBeforeEffectFieldGuide'

// Render checks only (no browser): the opening hook and the field guide of Step 10 (2026-12-19). The guide's place after the tutor's explanation cannot be reached by a static
// render and is checked in Chrome (CLAUDE.md §28.4).
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const render = (el: Parameters<typeof renderToStaticMarkup>[0]) => clean(renderToStaticMarkup(el))
const occurrences = (h: string, text: string) => h.split(text).length - 1

const page = render(createElement(CauseBeforeEffectExperiment, {}))
const hook = page.slice(page.indexOf('data-testid="cause-before-effect-hook"'), page.indexOf('<strong>The question.</strong>'))
const hookText = hook.replace(/^[^>]*>/, '').replace(/<[^>]*>/g, ' ')
const guide = render(createElement(CauseBeforeEffectFieldGuide))
const guideText = guide.replace(/<[^>]*>/g, ' ')

describe('opening hook (Step 10, 2026-12-19)', () => {
  it('opens with the hook above "The question", from ESO, with the figures as published', () => {
    expect(page.indexOf('cause-before-effect-hook')).toBeGreaterThan(-1)
    expect(page.indexOf('cause-before-effect-hook')).toBeLessThan(page.indexOf('The question.'))
    for (const part of ['A few hours before anyone noticed a star exploding', 'at a distance of 163,000 light-years', 'noticed early on 24 February', 'A few hours earlier, still on 23 February', 'high-energy neutrinos', 'eso0708', '24 February 2007']) expect(hook).toContain(part)
  })

  it('does not say whether observers can disagree about order, or anything about the cone (CLAUDE.md §12)', () => {
    for (const word of ['flip', 'cone', 'same moment', 'outside', 'inside', 'every observer', 'opposite', 'reverse', 'cause comes', 'interval', 'faster than light']) expect(hookText.toLowerCase()).not.toContain(word)
  })
})

describe('field guide (Step 10, 2026-12-19)', () => {
  it('is not on the page before the explanation, and has seven sections', () => {
    expect(page).not.toContain('The cause before effect field guide')
    expect(guide.match(/<h4/g)?.length).toBe(7)
  })

  it('shows the ESO photograph with credit, licence, caption and three-part look-fors', () => {
    expect(guide).toContain('images/spacetime-geometry/sn1987a-large-magellanic-cloud-eso0708a.jpg')
    expect(guide).toContain('Credit: ESO.')
    expect(guide).toContain('Creative Commons Attribution 4.0 International')
    expect(occurrences(guide, '<img ')).toBe(1)
    expect(guide).toContain('What it means:')
    expect(guide).toContain('Why it matters:')
    expect(occurrences(guide, 'Where the real picture comes from.')).toBeGreaterThanOrEqual(2)
    expect(guide).toContain('this guide does not teach it')
  })

  it('the picture, buttons, slider and table carry the module numbers, and nothing is NaN', () => {
    expect(guide).toContain('How slow can an observer be and still find the order flipped?')
    expect(guide).toContain('Try a gap (trial values)')
    for (const b of GAP_BUTTONS) expect(guide).toContain(b.label)
    for (const p of ORDER_PLACES) expect(guide).toContain(p.label)
    expect(guide).toContain('7.9 × 10¹³')
    expect(guide).toContain('>Yes<')
    expect(guide).toContain('>No<')
    expect(guide).toContain('“Yes” means the gap is shorter than light’s trip')
    expect(guide).not.toContain('NaN')
    expect(guide).not.toContain('undefined')
    expect(guide).not.toContain('Infinity')
  })

  it('the worked moment gives Andromeda at one day: 1.1 × 10⁻⁹ times light\'s speed, about 0.33 metres a second, a walker\'s shift of about 4.1 days', () => {
    expect(guideText).toContain('86,400 ÷ 7.9 × 10¹³ = 1.1 × 10⁻⁹ times the speed of light, about 0.33 metres a second')
    expect(guideText).toContain('moves by 4.1 days')
    expect(guideText).toContain('about 8.2 days apart')
  })

  it('draws nothing in white (white is the learner\'s guess only) and gives no verdict on a guess', () => {
    expect(guide.toLowerCase()).not.toMatch(/#fff\b|#ffffff|"white"/)
    expect(guideText).not.toMatch(/\b(wrong|matched|correct|incorrect)\b|your guess/i)
  })

  it('gives four new links that open in a new tab, and says the order-flip is not on the plain page read', () => {
    expect(occurrences(guide, 'target="_blank"')).toBe(4)
    for (const href of ['eso.org/public/news/eso0708/', 'eso.org/public/images/eso0708a/', 'hubble-messier-catalog/messier-31/', 'einstein-online.info/en/spotlight/now/']) expect(guide).toContain(href)
    expect(guideText).toContain('it does not say that the order of events can flip')
  })

  it('keeps to its scope: it says the neutrinos\' early arrival is not taught, and nothing about what the sky shows', () => {
    expect(guideText).toContain('does not teach why the neutrinos came first')
    expect(guideText).not.toMatch(/shock|opaque|trapped|the sky shows the past is because/i)
  })

  it('formats times and speeds', () => {
    expect(longTimeText(4.5e-9)).toBe('4.5 nanoseconds')
    expect(longTimeText(3.5e5)).toBe('4.1 days')
    expect(longTimeText(7.9e13)).toBe('2.5 million years')
    expect(speedText(0.33)).toBe('0.33 m/s')
    expect(speedText(2.3e8)).toBe('0.77 × the speed of light')
    expect(speedText(7_778)).toBe('7.8 km/s')
  })
})
