import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { GUIDE_SPEED_BUTTONS, imageSpeedRow } from '../physics/seeingThePast'
import { SeeingThePastExperiment } from './SeeingThePastExperiment'
import { SeeingThePastFieldGuide } from './SeeingThePastFieldGuide'

// Render checks only (no browser): the opening hook and the field guide of Step 10 (2026-12-19). The guide's place after the tutor's explanation cannot be reached by a static
// render and is checked in Chrome (CLAUDE.md §28.4).
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const render = (el: Parameters<typeof renderToStaticMarkup>[0]) => clean(renderToStaticMarkup(el))
const occurrences = (h: string, text: string) => h.split(text).length - 1

const page = render(createElement(SeeingThePastExperiment, {}))
const hook = page.slice(page.indexOf('data-testid="seeing-the-past-hook"'), page.indexOf('<strong>The question.</strong>'))
const hookText = hook.replace(/^[^>]*>/, '').replace(/<[^>]*>/g, ' ')
const guide = render(createElement(SeeingThePastFieldGuide))
const guideText = guide.replace(/<[^>]*>/g, ' ')

describe('opening hook (Step 10, 2026-12-19)', () => {
  it('opens with the hook above "The question", from NASA, with the figures as published', () => {
    expect(page.indexOf('seeing-the-past-hook')).toBeGreaterThan(-1)
    expect(page.indexOf('seeing-the-past-hook')).toBeLessThan(page.indexOf('The question.'))
    for (const part of ['Hubble watched the light of one star’s outburst reach Earth twice, months apart', 'about 20,000 light-years from Earth', 'travels to the dust and then is reflected to Earth', 'arrives at Earth months after light coming directly toward Earth from the star itself', '26 March 2003']) expect(hook).toContain(part)
  })

  it('says nothing about an image seeming faster or slower, or any speed (CLAUDE.md §12)', () => {
    for (const word of ['faster', 'slower', 'illusion', 'apparent', 'expanding', 'balloon', 'speed of light', '1.5', 'toward the lab', 'approach']) expect(hookText.toLowerCase()).not.toContain(word)
  })
})

describe('field guide (Step 10, 2026-12-19)', () => {
  it('is not on the page before the explanation, and has seven sections', () => {
    expect(page).not.toContain('The seeing the past field guide')
    expect(guide.match(/<h4/g)?.length).toBe(7)
  })

  it('shows the NASA photographs with credit, the licence position, caption and three-part look-fors', () => {
    expect(guide).toContain('images/spacetime-geometry/v838-mon-light-echo-nasa-esa-bond.jpg')
    expect(guide).toContain('Credit: NASA, ESA and H.E. Bond (STScI).')
    expect(guide).toContain('NASA’s page prints no licence')
    expect(guide).toContain('generally not subject to copyright in the United States')
    expect(occurrences(guide, '<img ')).toBe(1)
    expect(guide).toContain('What it means:')
    expect(guide).toContain('Why it matters:')
    expect(occurrences(guide, 'Where the real picture comes from.')).toBeGreaterThanOrEqual(2)
  })

  it('the picture, buttons, slider and table carry the module numbers, and nothing is NaN', () => {
    expect(guide).toContain('How fast does the image move, for every real speed?')
    expect(guide).toContain('Try a speed (trial values)')
    for (const v of GUIDE_SPEED_BUTTONS) expect(guide).toContain(`${v}c`)
    for (const v of GUIDE_SPEED_BUTTONS) expect(guide).toContain(`${Number(imageSpeedRow(v).approaching.toPrecision(3))}c`)
    expect(guide).not.toContain('NaN')
    expect(guide).not.toContain('undefined')
    expect(guide).not.toContain('Infinity')
  })

  it('the worked moments: 1.5c and 0.375c at 0.6c, 9c at 0.9c, an image at c for a real 0.5c, and about 2.6 times light for the echo from 211 days', () => {
    expect(guideText).toContain('0.6 ÷ (1 − 0.6) = 1.5c')
    expect(guideText).toContain('0.6 ÷ (1 + 0.6) = 0.375c')
    expect(guideText).toContain('0.9 ÷ 0.1 = 9c')
    expect(guideText).toContain('that is v = 0.5c')
    expect(guideText).toContain('211 days apart')
    expect(guideText).toContain('about 2.6 times the speed of light')
    expect(guideText).toContain('treat the figure as rough')
  })

  it('draws nothing in white (white is the learner\'s guess only) and gives no verdict on a guess', () => {
    expect(guide.toLowerCase()).not.toMatch(/#fff\b|#ffffff|"white"/)
    expect(guideText).not.toMatch(/\b(wrong|matched|correct|incorrect)\b|your guess/i)
  })

  it('gives three new links that open in a new tab, and says no plain page gives the page\'s formula', () => {
    expect(occurrences(guide, 'target="_blank"')).toBe(3)
    for (const href of ['hubble-watches-light-from-mysterious-erupting-star', 'asset/hubble/light-echo-from-star-v838-monocerotis', 'nasa-brand-center/images-and-media']) expect(guide).toContain(href)
    expect(guideText).toContain('No plain official page gives this page’s formula')
  })

  it('keeps to its scope: aberration, colour and the fast cube are only pointed to', () => {
    expect(guideText).toContain('Spacetime Geometry 7 and 8')
    expect(guideText).not.toMatch(/aberration|doppler|searchlight/i)
  })
})
