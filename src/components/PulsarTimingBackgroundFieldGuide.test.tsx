import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { PulsarTimingBackgroundFieldGuide } from './PulsarTimingBackgroundFieldGuide'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')

describe('Cosmic Horizons 22 (learner 21): the field guide', () => {
  const guide = html(createElement(PulsarTimingBackgroundFieldGuide))
  const text = guide.replace(/<[^>]+>/g, '')

  it('has its seven sections', () => {
    for (const title of ['Where the pulses are timed', 'Myth, fact or still open?', 'The size of the shift: a worked sum', 'What has happened, and when', 'How sure are we?', 'Where the sources differ', 'What this guide does not tell you']) {
      expect(text).toContain(title)
    }
  })

  it('shows the Green Bank photograph with credit, alt text and the measured, calculated and imagined line', () => {
    expect(guide).toContain('images/cosmic-horizons-22/green-bank-telescope.jpg')
    expect(guide).toMatch(/<img[^>]*alt="[^"]{40,}"/)
    expect(text).toContain('Jay Young for Green Bank Observatory')
    expect(text).toContain('Imagined: nothing.')
  })

  it('works the shift sum from the module as about 12 nanoseconds and says it is our own estimate', () => {
    expect(text).toContain('about 12 nanoseconds')
    expect(text).toContain('Our own explanation, not a source’s')
    expect(text).toContain('less than 100 nanoseconds')
  })

  it('checks four statements in details elements, with the sigma range from the module', () => {
    expect((guide.match(/<details/g) ?? []).length).toBe(4)
    expect(text).toContain('between about 2 and 4.8 sigma')
  })

  it('lists the strengths, the pulsar counts and a five-row timeline, each saying how it was read', () => {
    expect(text).toContain('2.4 (+0.7, −0.6)')
    expect(text).toContain('67 used (68 observed)')
    expect(text).toContain('6 December 2026')
    expect(text).toContain('page summary only')
  })

  it('links only NANOGrav\'s summary, opening in a new tab', () => {
    expect(guide).toContain('https://nanograv.org/15yr/Summary/Background')
    expect(guide).toContain('target="_blank"')
  })
})
