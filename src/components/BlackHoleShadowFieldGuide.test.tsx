import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { BlackHoleShadowFieldGuide } from './BlackHoleShadowFieldGuide'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')

describe('Cosmic Horizons 21 (learner 20): the field guide', () => {
  const guide = html(createElement(BlackHoleShadowFieldGuide))
  const text = guide.replace(/<[^>]+>/g, '')

  it('has its seven sections', () => {
    for (const title of ['The two pictures, on one scale', 'Myth, fact or still open?', 'From ring to shadow: a worked sum', 'What has happened, and when', 'How sure are we?', 'Where the sources differ', 'What this guide does not tell you']) {
      expect(text).toContain(title)
    }
  })

  it('shows the same-scale picture with credit, alt text and the measured, calculated and imagined line', () => {
    expect(guide).toContain('eso2208-m87-and-sgra-side-by-side.jpg')
    expect(guide).toMatch(/<img[^>]*alt="[^"]{40,}"/)
    expect(text).toContain('EHT Collaboration')
    expect(text).toContain('Calculated here: nothing.')
    expect(text).toContain('1,600 times heavier')
    expect(text).toContain('2,100 times farther')
  })

  it('works the ring-to-shadow sum from the module: 43.9 ÷ 11 is about 4.0, against 3.8', () => {
    expect(text).toContain('Ring 43.9 µas ÷ factor 11 = about 4.0 µas')
    expect(text).toContain('3.8 µas')
  })

  it('checks four statements, answered in details elements, and gives the exact shadow-to-edge ratio', () => {
    expect((guide.match(/<details/g) ?? []).length).toBe(4)
    expect(text).toContain('2.60 times as wide as the event horizon')
  })

  it('lists the timeline with how each row was read and the four source differences', () => {
    expect(text).toContain('How it was read')
    expect(text).toContain('read through page summaries only')
    expect(text).toContain('around 2.5 times smaller than the shadow')
    expect(text).toContain('37.6 (+3.5, −6.2)')
  })

  it('links only the ESO release it names, opening in a new tab', () => {
    expect(guide).toContain('https://www.eso.org/public/news/eso1907/')
    expect(guide).toContain('target="_blank"')
  })
})
