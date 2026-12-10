import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { BetelgeuseCompanionExperiment } from './BetelgeuseCompanionExperiment'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')

describe('Cosmic Horizons 12: Start over on the first screen', () => {
  const page = html(createElement(BetelgeuseCompanionExperiment))

  it('shows a Start over button from the start, greyed out because there is nothing to clear', () => {
    expect(page).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })

  it('has no "Change prediction" button and no lock note before the first Run', () => {
    expect(page).not.toContain('Change prediction')
    expect(page).not.toContain('Your predictions are locked')
  })
})

describe('Cosmic Horizons 12: the re-audit hook, picture, dates, mass wording and links', () => {
  const page = html(createElement(BetelgeuseCompanionExperiment))
  const intro = page.slice(0, page.indexOf('Part 1: Predict, then watch'))
  const text = page.replace(/<[^>]+>/g, '')

  it('opens with the hook, before "The question", and gives neither prediction\'s answer (§12)', () => {
    const hook = page.indexOf('Hidden in the glare of one of the brightest stars in the sky')
    expect(hook).toBeGreaterThan(-1)
    expect(hook).toBeLessThan(page.indexOf('The question.'))
    const hookText = page.slice(hook, page.indexOf('Where this stands')).replace(/<[^>]+>/g, '')
    expect(hookText).toContain('how sure anyone can be')
    expect(hookText).not.toMatch(/Jupiter|Mars|Earth’s orbit|sigma|1\.5|million|1 time in|AU\b/i)
  })

  it('uses December 2026 everywhere and no longer says "as of October 2026" or "(October 2026)"', () => {
    expect(text).not.toMatch(/October 2026/)
    expect(text).toContain('as of December 2026')
    expect(text).toContain('Where the question stands (December 2026)')
  })

  it('shows the artist\'s concept before the run with credit, the artist\'s-concept note, Look at / What it means / Why it matters and the source line, and not the later pictures', () => {
    expect(intro).toContain('betelgeuse-wake-artists-concept-opo2602.jpg')
    const t = intro.replace(/<[^>]+>/g, '')
    for (const w of ['Credit: NASA, ESA, E. Wheatley (STScI); science: A. Dupree (CfA)', 'This is an illustration, not a photograph', 'Creative Commons Attribution 4.0', 'How to read this picture', 'Look at', 'What it means', 'Why it matters', 'Where the real picture comes from']) {
      expect(t).toContain(w)
    }
    expect(page).not.toContain('opo9604')
    expect(page).not.toContain('eso2611b')
  })

  it('reports ESO\'s two to three solar masses beside the other claims and the ultraviolet limit, and no longer says the mass runs "from about 1.2 to 1.6" (the results render after a run, so the source is read)', () => {
    const src = readFileSync('src/components/BetelgeuseCompanionExperiment.tsx', 'utf8').replace(/\s+/g, ' ')
    expect(src).toContain('about two to three (ESO’s announcement of 28 July 2026)')
    expect(src).toContain('One analysis of ultraviolet light excludes masses above about 1.5')
    expect(src).not.toContain('estimates run from about 1.2 to 1.6')
    expect(src).toContain('around two to three times the mass of the Sun')
    expect(src).not.toContain('as of October 2026')
    expect(src).not.toContain('(October 2026)')
  })

  it('adds the ESA/Hubble link before the run, keeps the ESO release for after the results, all opening in a new tab', () => {
    expect(intro).toContain('esahubble.org/images/opo2602')
    expect(page).not.toContain('eso.org/public/news/eso2611') // it states a mass, so it waits until after the results (§12)
    expect(readFileSync('src/components/BetelgeuseCompanionExperiment.tsx', 'utf8')).toContain('https://www.eso.org/public/news/eso2611/')
    for (const a of page.match(/<a [^>]*>/g) ?? []) expect(a).toContain('target="_blank"')
  })
})

import { BetelgeuseCompanionFieldGuide, BETELGEUSE_LINKS } from './BetelgeuseCompanionFieldGuide'

describe('Cosmic Horizons 12: the field guide', () => {
  const guide = html(createElement(BetelgeuseCompanionFieldGuide))
  const text = guide.replace(/<[^>]+>/g, '')

  it('is not on the page before the tutor has explained, and is wired to appear after it', () => {
    expect(html(createElement(BetelgeuseCompanionExperiment))).not.toContain('The Betelgeuse field guide')
    const src = readFileSync('src/components/BetelgeuseCompanionExperiment.tsx', 'utf8')
    expect(src).toContain('{done && explained && <BetelgeuseCompanionFieldGuide />}')
    expect(src).toContain('setExplained(false)')
  })

  it('has six sections and says it is as of December 2026', () => {
    for (const t of ['Myth, fact or still a mystery?', 'What each sign shows', 'Two pictures kept for now', 'What has happened, and what has not', 'How sure are we?', 'What this guide does not tell you']) {
      expect(text).toContain(t)
    }
    expect(text).toContain('December 2026')
  })

  it('keeps the two pictures that would give away the predictions for here, with credit, licence, three-part items and the source line', () => {
    expect(guide).toContain('hubble-1996-atmosphere-of-betelgeuse-opo9604a.jpg')
    expect(guide).toContain('eso-sphere-betelgeuse-companion-eso2611b.jpg')
    for (const w of ['Credit: Andrea Dupree (Harvard-Smithsonian CfA), Ronald Gilliland (STScI), NASA and ESA', 'Credit: ESO/M. Montargès et al.', 'Creative Commons Attribution 4.0', 'Look at', 'What it means', 'Why it matters', 'Where the real picture comes from']) {
      expect(text).toContain(w)
    }
    expect(text).not.toContain('wider than Jupiter')
  })

  it('opens the sign picker on the 2025 picture with the module\'s numbers', () => {
    expect(text).toContain('52 milliarcseconds')
    expect(text).toContain('1 time in 15')
    expect(text).toContain('2 to 3')
  })

  it('never calls the companion confirmed, and every link opens in a new tab', () => {
    // the first quiz card quotes the myth "and it is confirmed"; everything else must not say so
    expect(text.replace(/“Astronomers have photographed[^”]*”/, '')).not.toMatch(/has been confirmed|is confirmed|it is confirmed/i)
    const anchors = guide.match(/<a [^>]*>/g) ?? []
    expect(anchors.length).toBeGreaterThan(12)
    for (const a of anchors) expect(a).toContain('target="_blank"')
    expect(Object.keys(BETELGEUSE_LINKS)).toHaveLength(11)
  })
})
