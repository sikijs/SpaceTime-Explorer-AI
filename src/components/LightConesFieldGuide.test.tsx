import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { PLACES, REACH_TIME_BUTTONS } from '../physics/lightCones'
import { LightConesExperiment } from './LightConesExperiment'
import { LightConesFieldGuide, durationText, sciText } from './LightConesFieldGuide'

// Render checks only (no browser): the opening hook and the field guide of Step 10 (2026-12-19). The guide's place after the tutor's explanation cannot be reached by a static
// render and is checked in Chrome (CLAUDE.md §28.4).
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const render = (el: Parameters<typeof renderToStaticMarkup>[0]) => clean(renderToStaticMarkup(el))
const occurrences = (h: string, text: string) => h.split(text).length - 1

const page = render(createElement(LightConesExperiment, {}))
const hook = page.slice(page.indexOf('data-testid="light-cone-hook"'), page.indexOf('<strong>The question.</strong>'))
const hookText = hook.replace(/^[^>]*>/, '').replace(/<[^>]*>/g, ' ')
const guide = render(createElement(LightConesFieldGuide))
const guideText = guide.replace(/<[^>]*>/g, ' ')

describe('opening hook (Step 10, 2026-12-19)', () => {
  it('opens with the hook above "The question", from NASA, with the figures as published', () => {
    expect(page.indexOf('light-cone-hook')).toBeGreaterThan(-1)
    expect(page.indexOf('light-cone-hook')).toBeLessThan(page.indexOf('The question.'))
    for (const part of ['On 18 November 2026 a spacecraft became the first human-made object', 'about 16.1 billion miles', 'signals now take 24 hours to reach the spacecraft and 24 hours to reach us', 'two days later (our sum)', '19 November 2026']) expect(hook).toContain(part)
  })

  it('does not name the cone\'s regions, the test or the answer (CLAUDE.md §12)', () => {
    for (const word of ['reachable', 'unreachable', 'speed needed', 'light only', 'only light', 'inside', 'outside', 'interval', 'light cone']) expect(hookText.toLowerCase()).not.toContain(word)
  })
})

describe('field guide (Step 10, 2026-12-19)', () => {
  it('is not on the page before the explanation, and has seven sections', () => {
    expect(page).not.toContain('The light cone field guide')
    expect(guide.match(/<h4/g)?.length).toBe(7)
  })

  it('shows the NASA picture with credit, the rules it follows, caption and three-part look-fors', () => {
    expect(guide).toContain('images/spacetime-geometry/voyager-1-light-day-nasa-jpl-caltech.jpg')
    expect(guide).toContain('Credit: NASA/JPL-Caltech.')
    expect(guide).toContain('generally not subject to copyright in the United States')
    expect(occurrences(guide, '<img ')).toBe(1)
    expect(guide).toContain('What it means:')
    expect(guide).toContain('Why it matters:')
    expect(occurrences(guide, 'Where the real picture comes from.')).toBeGreaterThanOrEqual(2)
    expect(guide).toContain('is our guess')
  })

  it('the picture, slider, buttons and table carry the module numbers, and nothing is NaN', () => {
    expect(guide).toContain('Real places on the light cone')
    expect(guide).toContain('Try a time (trial values)')
    for (const b of REACH_TIME_BUTTONS) expect(guide).toContain(b.label)
    for (const p of PLACES) expect(guide).toContain(p.label)
    expect(guide).toContain('86,400')
    expect(guide).toContain('Reachable: a signal slower than light could do it')
    expect(guide).toContain('Unreachable: nothing could do it')
    expect(guide).not.toContain('NaN')
    expect(guide).not.toContain('undefined')
    expect(guide).not.toContain('Infinity')
  })

  it('the worked moment gives Voyager 1 at 1 hour, 1 day and 2 days', () => {
    expect(guideText).toContain('86,400 ÷ 3,600 = 24 times the speed of light')
    expect(guideText).toContain('86,400 ÷ 86,400 = 1')
    expect(guideText).toContain('In 2 days it needs 0.5')
  })

  it('draws nothing in white (white is the learner\'s guess only) and gives no verdict on a guess', () => {
    expect(guide.toLowerCase()).not.toMatch(/#fff\b|#ffffff|"white"/)
    expect(guideText).not.toMatch(/\b(wrong|matched|correct|incorrect)\b|your guess/i)
  })

  it('gives four new links that open in a new tab, and names the missing plain page', () => {
    expect(occurrences(guide, 'target="_blank"')).toBe(4)
    for (const href of ['nasa.gov/news-release/nasas-voyager-1-makes-history', 'voyager-1-what-is-a-light-day/', 'nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html', 'nasa-brand-center/images-and-media']) expect(guide).toContain(href)
    expect(guideText).toContain('No plain official page on the light cone itself has been found')
  })

  it('keeps to its scope: nothing on the order of events or seeing the past beyond a pointer', () => {
    expect(guideText).not.toMatch(/different order|which came first|simultaneity/i)
    expect(guideText).toContain('Spacetime Geometry 3')
  })

  it('formats durations and powers of ten', () => {
    expect(durationText(1)).toBe('1 second')
    expect(durationText(1.28)).toBe('1.3 seconds')
    expect(durationText(499)).toBe('8.3 minutes')
    expect(durationText(86_400)).toBe('1 day')
    expect(durationText(172_800)).toBe('2 days')
    expect(sciText(5.7e-5)).toBe('5.7 × 10⁻⁵')
  })
})
