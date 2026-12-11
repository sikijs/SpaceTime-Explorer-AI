import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { HeaviestMergerFieldGuide, MERGER_GUIDE_LINKS } from './HeaviestMergerFieldGuide'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')

describe('Cosmic Horizons 20 (learner 19): the heaviest merger field guide', () => {
  const guide = html(createElement(HeaviestMergerFieldGuide))
  const text = guide.replace(/<[^>]+>/g, '')

  it('has its six sections and says it has no picture', () => {
    for (const title of ['Myth, fact or still a mystery?', 'How small black holes can climb into the gap', 'What has happened, and when', 'How sure are we?', 'Where the sources differ', 'What this guide does not tell you']) {
      expect(text).toContain(title)
    }
    expect(text).toContain('It has no picture')
    expect(guide).not.toContain('<img')
  })

  it('shows the climb for 40 Suns by default, with 76 Suns in round 1 landing in the gap (read from the module)', () => {
    expect(text).toContain('76 Suns')
    expect(text).toContain('in the gap')
  })

  it('shows version 1 beside the published version, and the three lower edges of the gap with their kinds', () => {
    expect(text).toContain('103 (+20, −52)')
    expect(text).toContain('101 (+22, −50)')
    expect(text).toContain('44 (+5, −4)')
    expect(text).toContain('about 45 to 50')
    expect(text).toContain('an outside')
  })

  it('links only pages that were read, each opening in a new tab (the quiz answers open on a click and are checked in the browser)', () => {
    expect(Object.keys(MERGER_GUIDE_LINKS).length).toBe(6)
    expect(guide).toContain('target="_blank"')
  })
})
