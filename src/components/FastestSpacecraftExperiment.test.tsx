import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { FastestSpacecraftExperiment } from './FastestSpacecraftExperiment'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')

describe('Cosmic Horizons 11: Start over on the first screen', () => {
  const page = html(createElement(FastestSpacecraftExperiment))

  it('shows a Start over button from the start, greyed out because there is nothing to clear', () => {
    expect(page).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })

  it('has no "Change prediction" button and no lock note before the first Run', () => {
    expect(page).not.toContain('Change prediction')
    expect(page).not.toContain('Your predictions are locked')
  })
})

describe('Cosmic Horizons 11: the re-audit hook, picture, dates and links', () => {
  const page = html(createElement(FastestSpacecraftExperiment))
  const intro = page.slice(0, page.indexOf('Part 1: Predict, then watch'))

  it('opens with the hook, before "The question", and gives no answer to either prediction (§12)', () => {
    const hook = page.indexOf('A spacecraft has now flown past the Sun thirty times')
    expect(hook).toBeGreaterThan(-1)
    expect(hook).toBeLessThan(page.indexOf('The question.'))
    const text = page.slice(hook, page.indexOf('Where this stands')).replace(/<[^>]+>/g, '')
    expect(text).toContain('guess what that does to the probe’s clock')
    expect(text).not.toMatch(/slow|\blag|tick|clock[^.]*(faster|slower)|microsecond|millisecond|\b35\b|a day/i)
  })

  it('uses December 2026, names the 30th close approach and does not claim the speed was matched on it', () => {
    expect(page).not.toContain('October 2026')
    expect(page).toContain('as of December 2026')
    expect(intro).toContain('30th close approach')
    expect(intro).toContain('1 December 2026')
    expect(intro).toContain('NASA’s post gives no speed for it')
    expect(intro).not.toContain('matched both records on every close approach')
  })

  it('shows the NASA photograph with credit, terms, how to read it, Look at / What it means / Why it matters and the source line', () => {
    expect(page).toContain('psp-clean-room-5D1_9384.jpg')
    const text = intro.replace(/<[^>]+>/g, '')
    for (const w of ['Credit: NASA/Johns Hopkins APL/Ed Whitman', 'Media Usage Guidelines', 'How to read this picture', 'Look at', 'What it means', 'Why it matters', 'Where the real picture comes from']) {
      expect(text).toContain(w)
    }
  })

  it('adds the 30th-encounter and Beauty Images links before Part 1, labels the older NASA page, and every link opens in a new tab', () => {
    expect(intro).toContain('2026/12/09/nasas-parker-solar-probe-marks-30th-solar-encounter')
    expect(intro).toContain('svs.gsfc.nasa.gov/12997')
    expect(intro).toContain('an older page (last updated in 2023)')
    for (const a of intro.match(/<a [^>]*>/g) ?? []) expect(a).toContain('target="_blank"')
  })
})

import { readFileSync } from 'node:fs'
import { FastestSpacecraftFieldGuide, FASTEST_LINKS } from './FastestSpacecraftFieldGuide'

describe('Cosmic Horizons 11: the field guide', () => {
  const guide = html(createElement(FastestSpacecraftFieldGuide))
  const text = guide.replace(/<[^>]+>/g, '')

  it('is not on the page before the tutor has explained, and is wired to appear after it', () => {
    expect(html(createElement(FastestSpacecraftExperiment))).not.toContain('The fastest-spacecraft field guide')
    const src = readFileSync('src/components/FastestSpacecraftExperiment.tsx', 'utf8')
    expect(src).toContain('{done && explained && <FastestSpacecraftFieldGuide />}')
  })

  it('has six sections and says it is as of December 2026', () => {
    for (const t of ['Myth, fact or still a mystery?', 'A ladder of clocks', 'What has happened, and what has not', 'How sure are we?', 'What the bodies say', 'What this guide does not tell you']) {
      expect(text).toContain(t)
    }
    expect(text).toContain('December 2026')
  })

  it('opens the ladder on the probe at its closest point with the module\'s numbers', () => {
    expect(text).toContain('−35,009 microseconds a day')
    expect(text).toContain('about 625.5')
  })

  it('never says the probe\'s clock has been measured, and every link opens in a new tab', () => {
    expect(text).not.toMatch(/has been measured|was measured/i)
    const anchors = guide.match(/<a [^>]*>/g) ?? []
    expect(anchors.length).toBeGreaterThan(10)
    for (const a of anchors) expect(a).toContain('target="_blank"')
    expect(Object.keys(FASTEST_LINKS)).toHaveLength(8)
  })
})
