import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import experimentSource from './QuasarBrightnessExperiment.tsx?raw'
import { massSnapshot, objectSnapshots } from '../physics/blackHolesFieldGuide'
import { BlackHolesFieldGuide, formationText, kmText, massText, sciText, secondsText } from './BlackHolesFieldGuide'
import { QuasarBrightnessExperiment } from './QuasarBrightnessExperiment'

// Render checks only (no browser): the Black Holes group's own field guide, after the closing synthesis (Step 10, 2026-12-18). Showing it only after the tutor's
// explanation cannot be reached by a static render and was checked in Chrome (CLAUDE.md §28.4).
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'")
const render = (el: Parameters<typeof renderToStaticMarkup>[0]) => clean(renderToStaticMarkup(el))
const VERDICT = /\b(wrong|matches|matched|correct|incorrect)\b|\b(is|was|were|are) right\b|\bright (answer|guess)\b|off this time/i
const noOwnWords = (h: string) => h.replace(/says whether they are right|marked right or wrong|turned right around|right-hand|right edge|right of|to the right|right hand/g, '')
const occurrences = (h: string, text: string) => h.split(text).length - 1

const guide = render(createElement(BlackHolesFieldGuide))
const page = render(createElement(QuasarBrightnessExperiment, {}))

describe('the Black Holes field guide (Step 10, 2026-12-18)', () => {
  it('is mounted after the closing synthesis, only once the tutor has been reached, and is not on the page before', () => {
    expect(page).not.toContain('The Black Holes field guide: one mass, eleven chapters')
    const mount = experimentSource.indexOf('{tutorExplained && <BlackHolesFieldGuide />}')
    expect(mount).toBeGreaterThan(experimentSource.indexOf('{tutorExplained && <BlackHolesSynthesis />}'))
    expect(guide.match(/<h4/g)?.length).toBe(7)
  })

  it('has the heading, the chart, the slider and one row for each of the eleven chapters', () => {
    expect(guide).toContain('The Black Holes field guide: one mass, eleven chapters')
    expect(guide).toContain('What changes with a black hole’s mass, and what does not?')
    expect(guide).toContain('Try a black hole (trial values): every chapter, for one mass')
    for (const name of ['1. How small is a black hole?', '2. Time near a black hole', '3. Orbits near a black hole', '4. Light near a black hole', '5. Falling in', '6. Seeing the fall', '7. The color of the fall', '8. Spinning black holes', '9. How a black hole forms', '10. Hawking radiation', '11. Why quasars outshine galaxies']) expect(guide).toContain(name)
    expect(guide).toContain('Five black holes, and what the mass-dependent chapters say for each')
  })

  it('the table and the text carry the module numbers for the five black holes, and nothing is NaN', () => {
    for (const { object, snapshot } of objectSnapshots()) {
      expect(guide).toContain(object.label)
      expect(guide).toContain(kmText(snapshot.horizonRadiusKm))
      expect(guide).toContain(sciText(snapshot.stretchAtHorizonInG))
    }
    expect(guide).toContain('2.1 × 10⁷')
    expect(guide).toContain('4.8 thousandths of a second')
    expect(guide).not.toContain('NaN')
    expect(guide).not.toContain('Infinity')
  })

  it('shows the three real pictures with credits, a caption and three-part look-fors', () => {
    expect(guide).toContain('images/black-holes/m87-eht-eso1907a.jpg')
    expect(guide).toContain('images/black-holes/sgra-eht-eso2208.jpg')
    expect(guide).toContain('images/black-holes/gaia-bh3-eso2408a.jpg')
    expect(guide).toContain('Credit: EHT Collaboration (CC BY 4.0), via ESO, for both pictures, unaltered.')
    expect(guide).toContain('Credit: ESO/L. Calçada/Space Engine (spaceengine.org).')
    expect(occurrences(guide, '<img ')).toBe(3)
    expect(guide).toContain('What it means:')
    expect(guide).toContain('Why it matters:')
    expect(occurrences(guide, 'Where the real picture comes from.')).toBeGreaterThanOrEqual(3)
  })

  it('has the myth-buster from NASA and the source differences gathered from the eleven chapters', () => {
    expect(guide).toContain('Black holes don’t suck in other matter. From far enough away, their gravitational effects are just like those of other objects of the same mass.')
    for (const part of ['When a dead star becomes a black hole.', 'Sagittarius A*’s mass.', 'The 1-Sun black hole’s temperature.', 'How safe a fall would be.', 'The share of mass that becomes light.', 'Where visible light ends.', 'Not covered']) expect(guide).toContain(part)
    expect(guide).toContain('a 1995 Usenet FAQ reposted by NASA, so not a modern NASA explainer')
  })

  it('the number formatters read well', () => {
    expect(sciText(2.1e7)).toBe('2.1 × 10⁷')
    expect(sciText(0.44)).toBe('0.44')
    expect(massText(6.5e9)).toBe('6.5 billion')
    expect(massText(4.3e6)).toBe('4.3 million')
    expect(massText(33)).toBe('33')
    expect(kmText(29.5)).toBe('29.5 km')
    expect(kmText(1.27e7)).toBe('1.3 × 10⁷ km')
    expect(secondsText(0.0048)).toBe('4.8 thousandths of a second')
    expect(secondsText(2076)).toBe('35 minutes')
    expect(secondsText(3.1e6)).toBe('36 days')
    expect(formationText(massSnapshot(10).formation)).toBe('nothing known holds it up: a black hole')
  })

  it('has its source note and three plain links that open in a new tab', () => {
    expect(guide).toContain('Source note.')
    expect(occurrences(guide, 'target="_blank"')).toBe(3)
    for (const u of ['science.nasa.gov/universe/black-holes/', 'science.nasa.gov/universe/black-holes/types/', 'esa.int/articles/about-us/directorates/science/black-holes']) expect(guide).toContain(u)
  })

  it('gives no verdict on a guess', () => {
    expect(guide).not.toMatch(/That (matches|differs from) the model/)
    expect(noOwnWords(guide)).not.toMatch(VERDICT)
  })
})
