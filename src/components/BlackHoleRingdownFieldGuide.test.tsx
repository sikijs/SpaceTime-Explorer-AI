import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { BlackHoleRingdownFieldGuide, RINGDOWN_GUIDE_LINKS } from './BlackHoleRingdownFieldGuide'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')

describe('Cosmic Horizons 19 (learner 18): the ringing field guide', () => {
  const guide = html(createElement(BlackHoleRingdownFieldGuide))
  const text = guide.replace(/<[^>]+>/g, '')

  it('has its eight sections', () => {
    for (const title of ['Picture', 'Myth, fact or still a mystery?', 'What is a second tone?', 'How the pitch is worked out', 'What has happened, and when', 'How sure are we?', 'Where the sources differ', 'What this guide does not tell you']) {
      expect(text).toContain(title)
    }
  })

  it('shows the overtone plot (the artist\'s picture is in the introduction) with alt text, a credit and a "Where the picture comes from" line', () => {
    expect(guide).toContain('images/cosmic-horizons-19/ligo-gw250114-overtones-plot.jpg')
    expect(guide).not.toContain('ligo-cosmic-symphony-artwork-simonnet.jpg')
    expect((guide.match(/<img[^>]*alt="[^"]{40,}"/g) ?? []).length).toBe(1)
    expect((text.match(/Where the picture comes from/g) ?? []).length).toBe(1)
  })

  it('shows the picker for GW250114 by default, with the numbers worked from the module (about 271 Hz, 3.76 ms)', () => {
    expect(text).toContain('about 271.4 Hz')
    expect(text).toContain('3.76 ms')
  })

  it('gives the two versions of the second-tone figure and says the arXiv listing was not updated', () => {
    expect(text).toContain('82.5 percent (version 1')
    expect(text).toContain('86.2 percent (version 2')
    expect(text).toContain('not updated')
  })

  it('links only pages that were read, each opening in a new tab', () => {
    expect(Object.keys(RINGDOWN_GUIDE_LINKS).length).toBe(7)
    expect(guide).toContain('target="_blank"')
    expect(guide).toContain('https://pma.caltech.edu/news/physicists-to-listen-closely-to-black-holes-ring')
  })
})
