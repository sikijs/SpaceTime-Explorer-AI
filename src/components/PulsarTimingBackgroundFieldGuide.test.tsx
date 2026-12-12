import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { PulsarTimingBackgroundFieldGuide } from './PulsarTimingBackgroundFieldGuide'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')

describe('Cosmic Horizons 22 (learner 21): the field guide', () => {
  const guide = html(createElement(PulsarTimingBackgroundFieldGuide))
  const text = guide.replace(/<[^>]+>/g, '')

  it('has its eight sections', () => {
    for (const title of ['Where the pulses are timed', 'Myth, fact or still open?', 'The size of the shift: a worked sum', 'What has happened, and when', 'How sure are we?', 'Where the sources differ', 'Before a pair can hum: two black holes still far apart', 'What this guide does not tell you']) {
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

  it('shows NASA\'s picture of the wide pair with the full credit, alt text, the unaltered labels and the measured, calculated and imagined line', () => {
    expect(guide).toContain('images/cosmic-horizons-22/chandra-two-black-holes.jpg')
    expect(text).toContain('Illustration: NASA/CXC/SAO/M.Weiss')
    expect(text).toContain('X-ray: NASA/CXC/SAO/D. Schwartz et al.')
    expect(text).toContain('ARTIST’S CONCEPT')
    expect(text).toContain('Imagined: the whole drawing')
    expect((guide.match(/<img[^>]*alt="[^"]{60,}"/g) ?? []).length).toBe(2)
  })

  it('says the pair is not yet bound and gives the orbit sum from the module: 48 million years, a wave 1.6 million times below the array\'s lowest frequency', () => {
    expect(text).toContain('not yet bound to each other')
    expect(text).toContain('about 48 million years')
    expect(text).toContain('about 24 million years')
    expect(text).toContain('1.6 million times higher')
    expect(text).toContain('1.3 × 10⁻¹⁵ hertz')
    expect(text).toContain('2.1 × 10⁻⁹ hertz')
    const section7 = text.slice(text.indexOf('7. Before a pair can hum'), text.indexOf('8. What this guide does not tell you'))
    expect(section7).not.toMatch(/\de-\d/)
    expect(text).toContain('Our own explanation, not a source’s')
  })

  it('names the three things to look at in three parts, and quotes NASA\'s own limits', () => {
    expect(text).toContain('much less than 100 light-years')
    expect(text).toContain('may take about two billion years')
    expect(text).toContain('about 17,500 times')
  })

  it('links NASA\'s release in a new tab and says the two papers were not read', () => {
    expect(guide).toContain('https://science.nasa.gov/missions/chandra/nasas-chandra-confirms-record-breaking-black-hole-pair/')
    expect(text).toContain('The two papers behind it were not read for this page')
  })

  it('writes every number in section 3 as "2.4 × 10⁻¹⁵", not "2.4e-15"', () => {
    const section3 = text.slice(text.indexOf('3. The size of the shift'), text.indexOf('4. What has happened'))
    expect(section3).not.toMatch(/\de-\d/)
    expect(section3).toContain('2.4 × 10⁻¹⁵')
    expect(section3).toContain('about 12 nanoseconds')
  })
})
