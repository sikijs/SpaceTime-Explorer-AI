import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { CatchingASupernovaExperiment } from './CatchingASupernovaExperiment'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')

describe('Cosmic Horizons 13: Start over on the first screen', () => {
  const page = html(createElement(CatchingASupernovaExperiment))

  it('shows a Start over button from the start, greyed out because there is nothing to clear', () => {
    expect(page).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })

  it('has no "Change prediction" button and no lock note before the first Run', () => {
    expect(page).not.toContain('Change prediction')
    expect(page).not.toContain('Your predictions are locked')
  })
})

import { readFileSync } from 'node:fs'

describe('Cosmic Horizons 13: the re-audit hook, picture, dates and links', () => {
  const page = html(createElement(CatchingASupernovaExperiment))
  const intro = page.slice(0, page.indexOf('Part 1: Predict, then watch'))
  const text = page.replace(/<[^>]+>/g, '')

  it('opens with the hook, before "The question", and gives neither prediction\'s answer (§12)', () => {
    const hook = page.indexOf('A star was caught dying, and astronomers had its picture from before.')
    expect(hook).toBeGreaterThan(-1)
    expect(hook).toBeLessThan(page.indexOf('The question.'))
    const hookText = page.slice(hook, page.indexOf('Where this stands')).replace(/<[^>]+>/g, '')
    expect(hookText).toContain('where it still disagrees')
    expect(hookText).not.toMatch(/million|light-year|years ago|energy|neutrino|percent|visible light/i)
  })

  it('uses December 2026 and no longer says "as of October 2026" or "(October 2026)" anywhere on the page or in the results (read from the source)', () => {
    expect(text).not.toMatch(/October 2026/)
    expect(text).toContain('as of December 2026')
    const src = readFileSync('src/components/CatchingASupernovaExperiment.tsx', 'utf8')
    expect(src).not.toContain('as of October 2026')
    expect(src).not.toContain('(October 2026)')
    expect(src).toContain('as of December 2026')
  })

  it('shows the Pinwheel Galaxy portrait with credit, acknowledgements, licence, three-part item and source line, without the distance or the travel time (§12)', () => {
    expect(intro).toContain('pinwheel-galaxy-m101-hubble-heic0602a.jpg')
    const t = intro.replace(/<[^>]+>/g, '')
    for (const w of ['Image: European Space Agency &amp; NASA', 'Davide De Martin', 'Canada-France-Hawaii Telescope', 'NOAO / AURA / NSF', 'Creative Commons Attribution 4.0', 'It does not show SN 2023ixf', 'How to read this picture', 'Look at', 'What it means', 'Why it matters', 'Where the real picture comes from']) {
      expect(t).toContain(w)
    }
    const caption = t.slice(t.indexOf('The Pinwheel Galaxy, the home of the supernova'), t.indexOf('It shows no supernova, because it was taken years before.'))
    expect(caption).not.toMatch(/23 million|22 million|light-year|light year/i)
  })

  it('says the August 2026 analysis is an interpretation, and that the below-20 figure comes from light-based estimates (read from the source)', () => {
    const src = readFileSync('src/components/CatchingASupernovaExperiment.tsx', 'utf8').replace(/\s+/g, ' ')
    expect(src).toContain('An analysis posted in August 2026 (Aghaei Abchouyeh and others)')
    expect(src).toContain('the “below about 20 Suns” that light-based estimates give')
    expect(src).toContain('That is an interpretation, and it does not by itself weigh the star.')
  })

  it('adds the two links before the run, each opening in a new tab', () => {
    expect(intro).toContain('https://science.nasa.gov/universe/stars/')
    expect(intro).toContain('esahubble.org/images/heic0602a')
    for (const a of page.match(/<a [^>]*>/g) ?? []) expect(a).toContain('target="_blank"')
  })
})

import { CatchingASupernovaFieldGuide, SUPERNOVA_LINKS } from './CatchingASupernovaFieldGuide'

describe('Cosmic Horizons 13: the field guide', () => {
  const guide = html(createElement(CatchingASupernovaFieldGuide))
  const text = guide.replace(/<[^>]+>/g, '')

  it('is not on the page before the tutor has explained, and is wired to appear after it and be cleared by Start over', () => {
    expect(html(createElement(CatchingASupernovaExperiment))).not.toContain('The supernova field guide')
    const src = readFileSync('src/components/CatchingASupernovaExperiment.tsx', 'utf8')
    expect(src).toContain('{done && explained && <CatchingASupernovaFieldGuide />}')
    expect(src).toContain('setExplained(false)')
  })

  it('has seven sections and says it is as of December 2026', () => {
    for (const t of ['Myth, fact or still a mystery?', 'What each team found', 'The one supernova whose neutrinos we caught', 'What has happened, and what has not', 'How sure are we?', 'What the sources say', 'What this guide does not tell you']) {
      expect(text).toContain(t)
    }
    expect(text).toContain('December 2026')
  })

  it('draws nine mass ranges and opens the picker on the first with the module\'s numbers', () => {
    expect(text).toContain('Nine published ranges')
    expect(text).toContain('Pledger and Shara, 2023')
    expect(text).toContain('8 to 10 times the Sun’s mass')
    expect(text).toContain('The paper’s abstract, read as text.')
  })

  it('has the timeline with its two "Not yet" rows, and never says neutrinos were detected from this supernova', () => {
    expect(text.match(/\(Not yet\.\)/g)).toHaveLength(2)
    expect(text).toContain('18 May 2023')
    expect(text).toContain('19 May 2023')
    expect(text).not.toMatch(/neutrinos (were|have been) detected from (SN 2023ixf|this supernova)/i)
  })

  it('says plainly what was not read, and every link opens in a new tab', () => {
    expect(text).toContain('we saw only in a summary')
    expect(text).toContain('we did not read it')
    const anchors = guide.match(/<a [^>]*>/g) ?? []
    expect(anchors.length).toBeGreaterThan(10)
    for (const a of anchors) expect(a).toContain('target="_blank"')
    expect(Object.keys(SUPERNOVA_LINKS)).toHaveLength(12)
  })

  it('shows the two SN 1987A pictures with credit, licence, three-part items and the source line, and says they are not SN 2023ixf', () => {
    expect(guide).toContain('sn1987a-over-time-hubble-heic1704b.jpg')
    expect(guide).toContain('sn1987a-hubble-2017-heic1704a.jpg')
    for (const w of ['NASA, ESA, and R. Kirshner', 'P. Challis', 'Creative Commons Attribution 4.0', 'Look at', 'What it means', 'Why it matters', 'Where the real picture comes from', 'It is a different supernova, in a different galaxy']) {
      expect(text).toContain(w)
    }
    expect(text).toContain('These pictures are not of SN 2023ixf')
  })
})
