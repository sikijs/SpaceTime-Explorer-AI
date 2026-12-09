import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { LunarClocksExperiment } from './LunarClocksExperiment'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')

describe('Cosmic Horizons 10: Start over on the first screen', () => {
  const page = html(createElement(LunarClocksExperiment))

  it('shows a Start over button from the start, greyed out because there is nothing to clear', () => {
    expect(page).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })

  it('has no "Change prediction" button and no lock note before the first Run', () => {
    expect(page).not.toContain('Change prediction')
    expect(page).not.toContain('Your predictions are locked')
  })
})

import { LunarClocksFieldGuide, LUNAR_LINKS } from './LunarClocksFieldGuide'
import { HelloMoonFigure } from './LunarClocksFigures'
import { lunarGuidePlaces } from '../physics/lunarClocks'

describe('Cosmic Horizons 10: the re-audit hook, picture, dates and links', () => {
  const page = html(createElement(LunarClocksExperiment))
  const intro = page.slice(0, page.indexOf('Part 1: Predict, then watch'))

  it('opens with the hook, before "The question", and gives neither prediction\'s answer (§12)', () => {
    const hook = page.indexOf('People have just flown round the Moon, and the world’s timekeepers have just asked for a clock of its own for the Moon.')
    expect(hook).toBeGreaterThan(-1)
    expect(hook).toBeLessThan(page.indexOf('The question.'))
    const text = page.slice(hook, page.indexOf('ask you to guess.') + 20).replace(/<[^>]+>/g, '')
    expect(text.length).toBeGreaterThan(300)
    expect(text).not.toMatch(/faster|slower|microsecond|millisecond|nanosecond|\b56\b|58\.7/i)
  })

  it('shows the NASA picture with credit, terms, what is visible and the "Where the real picture comes from" line', () => {
    expect(page).toContain('hello-moon-artemis-ii-art002e004411.jpg')
    const fig = html(createElement(HelloMoonFigure)).replace(/<[^>]+>/g, '')
    expect(fig).toContain('Credit: NASA (JSC)')
    expect(fig).toContain('Media Usage Guidelines')
    expect(fig).toContain('How to read this picture')
    expect(fig).toContain('Look at')
    expect(fig).toContain('What it means')
    expect(fig).toContain('Why it matters')
    expect(fig).toContain('Where the real picture comes from')
  })

  it('uses December 2026 and no longer says "as of October 2026", "6 and 7 April" or a "plan" for lunar time', () => {
    expect(page).not.toContain('as of October 2026')
    expect(page).not.toContain('(October 2026).')
    expect(page).toContain('as of December 2026')
    expect(page).toContain('Where the question stands (December 2026).')
    expect(page).not.toContain('6 and 7 April')
    expect(intro).toContain('for a strategy for a Coordinated Lunar Time by 31 December 2026')
    expect(intro).toContain('Since October 2026 we have found no clock on the Moon')
  })

  it('lists the eight new plain pages before Part 1, and rewords the ACES line', () => {
    for (const id of ['nasaTime', 'esaTelling', 'bipmUtc', 'nistUtc', 'orbits', 'lunanet', 'moonlight', 'nistEinstein']) {
      expect(intro).toContain(LUNAR_LINKS[id].href)
    }
    expect(intro).not.toContain('when their results are expected')
    expect(intro).toContain('ESA’s page gives no date for results')
  })
})

describe('Cosmic Horizons 10: the field guide', () => {
  const guide = html(createElement(LunarClocksFieldGuide))
  const text = guide.replace(/<[^>]+>/g, '')

  it('has six sections and says it is as of December 2026', () => {
    for (const title of ['Myth, fact or still a mystery?', 'Which clock would you pick?', 'What has happened, and what has not', 'How sure are we?', 'What the bodies say', 'What this guide does not tell you']) {
      expect(text).toContain(title)
    }
    expect(text).toContain('December 2026')
  })

  it('opens the picker on the Moon\'s surface with the module\'s numbers, and has no 2022 timeline entry', () => {
    const moon = lunarGuidePlaces().find((p) => p.id === 'moonSurface')!
    expect(text).toContain(`+${moon.gainMicrosecondsPerDay.toFixed(2)} microseconds a day`)
    expect(text).toContain('2 April 2024')
    expect(text).not.toMatch(/2022\./)
    expect(text.match(/\(Not yet\.\)/g)).toHaveLength(2)
  })

  it('explains the 58.7 as a clock in space at the Moon\'s distance (the quiz answer is hidden until pressed, so the source is read), and no file still calls it a TCL against TT difference', () => {
    const source = (f: string) => readFileSync(`src/components/${f}`, 'utf8').replace(/\s+/g, ' ')
    expect(source('LunarClocksFieldGuide.tsx')).toContain('58.7 is how much faster a clock would tick out in space at the Moon’s distance')
    for (const f of ['LunarClocksFieldGuide.tsx', 'LunarClocksExperiment.tsx', 'LunarClocksTutor.tsx']) {
      expect(source(f)).not.toContain('compares two coordinate time scales')
    }
  })

  it('every link opens in a new tab', () => {
    const anchors = guide.match(/<a [^>]*>/g) ?? []
    expect(anchors.length).toBeGreaterThan(10)
    for (const a of anchors) expect(a).toContain('target="_blank"')
  })
})
