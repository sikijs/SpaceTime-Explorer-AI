import { createElement } from 'react'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { SpacetimeGeometryFieldGuide } from './SpacetimeGeometryFieldGuide'
import { RotatedObjectExperiment } from './RotatedObjectExperiment'

// Render and source checks (no browser) for the Spacetime Geometry group's field guide of 19 December 2026 (docs/audit/spacetime-geometry/closing-fieldguide-draft-wording.md).
const source = (name: string) => readFileSync(new URL(`./${name}`, import.meta.url), 'utf8')
const flat = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/\s+/g, ' ')

describe('The group field guide', () => {
  const guide = renderToStaticMarkup(createElement(SpacetimeGeometryFieldGuide))
  const text = flat(guide)

  it('has its title and seven numbered sections', () => {
    expect(text).toContain('The Spacetime Geometry field guide: one speed, ten chapters')
    for (const t of ['1. Myth, fact or still a mystery?', '2. One speed, ten chapters', '3. Ten real figures', '4. A timeline, and the man behind the idea', '5. How sure are we?', '6. Where the sources differ, in one place', '7. Going further']) {
      expect(text).toContain(t)
    }
  })

  it('draws its own labelled chart with a caption of three-part look-fors and a where-from line', () => {
    expect(guide).toContain('<svg')
    expect(text).toContain('Agreed and different: the other observer’s number ÷ the lab’s')
    expect(text).toContain('How to read this picture.')
    expect(text).toContain('Where the real picture comes from.')
    expect(text).toContain('Look at')
    expect(text).toContain('Why it matters')
    expect(text).toContain('A worked moment.')
    expect(text).toContain('nothing in this picture')
  })

  it('shows the module\'s numbers at 0.6c: time 4 and distance 0 with the interval 4, frequency 2, brightness 4', () => {
    expect(text).toContain('4 seconds apart in time and 0 light-seconds apart in space')
    expect(text).toContain('= 4 seconds, the lab’s own 4')
    expect(text).toContain('2 times the lab’s and its brightness 4 times')
  })

  it('has a row for each of the ten chapters in the table, tagged as agree, differ or seen', () => {
    for (const k of ['everyone agrees', 'each measures differently', 'what is seen']) expect(text).toContain(k)
    expect(text).toContain('One speed, ten chapters, at 0.6c')
    for (const w of ['The interval of that pair of events', 'The speed of a ray of light', 'Speed of the image of a ship', 'System’s mass when a beam', 'Direction of the star the lab sees sideways', 'Width of the cube’s photograph']) expect(text).toContain(w)
  })

  it('has the buttons and slider, and calls the settings trial values', () => {
    for (const b of ['0.3c', '0.6c', '0.9c', '0.99c']) expect(text).toContain(b)
    expect(guide).toContain('type="range"')
    expect(text).toContain('trial values')
    expect(text).toContain('it flips above 0.6c')
  })

  it('shows the ten real figures from the modules: 5.4, 25.9 billion km, 0.33 m/s, 2.6, 3 × 10⁻⁷ J, 5.63 GeV, 20.5 arcseconds, 1.1 × 10⁻⁴ nm, 3.36 mK, 0.93 percent', () => {
    for (const piece of ['5.4 × 10⁻¹⁶', '25.9 billion kilometres', '0.33 m/s', 'about 2.6 times the speed of light', '3 × 10⁻⁷ joules', '5.63 GeV', '20.5 arcseconds', '1.1 × 10⁻⁴ nm', '3.36 millikelvin', '0.93 percent']) {
      expect(text).toContain(piece)
    }
  })

  it('quotes the official overview pages and Minkowski, and gives the sources\' disagreements with this group', () => {
    expect(text).toContain('Spacetime is absolute, space and time are not')
    expect(text).toContain('Every observer, regardless of their reference frame, will measure the spacetime interval between two events the same.')
    expect(text).toContain('space for itself, and time for itself shall completely reduce to a mere shadow')
    expect(text).toContain('squashed flat like a pancake')
    expect(text).toContain('its observed mass increases')
    expect(text).toContain('would still agree on the order of events')
    expect(text).toContain('Neither Einstein-Online page gives an interval or a formula')
    expect(text).toContain('Not read.')
  })

  it('has one entry for each chapter in the sources-differ list', () => {
    for (let n = 1; n <= 10; n++) expect(text).toContain(`Chapter ${n}.`)
  })

  it('embeds exactly one image, Minkowski\'s portrait, with its credit and exactly what the Commons page says', () => {
    expect((guide.match(/<img/g) ?? []).length).toBe(1)
    expect(guide).toContain('minkowski-portrait-smithsonian.jpg')
    expect(text).toContain('Smithsonian Institution Libraries')
    expect(text).toContain('No known copyright restrictions')
    expect(text).toContain('not a finding that the work is in the public domain')
    expect(text).toContain('Resized from 2,472 by 3,588 pixels to 551 by 800 pixels')
    expect(guide).toMatch(/<img[^>]* alt="A black and white portrait print of a man/)
    const path = new URL('../../public/images/spacetime-geometry-group/minkowski-portrait-smithsonian.jpg', import.meta.url)
    expect(existsSync(path)).toBe(true)
    expect(statSync(path).size).toBeGreaterThan(20_000)
  })

  it('links five pages, each in a new tab', () => {
    expect(guide).toContain('https://www.einstein-online.info/en/spacetime/')
    expect(guide).toContain('https://www.einstein-online.info/en/speed_of_light/')
    expect(guide).toContain('https://www.energy.gov/science/doe-explainsspacetime')
    expect(guide).toContain('https://www.energy.gov/science/doe-explainsrelativity')
    expect(guide).toContain('https://en.wikisource.org/wiki/Translation:Space_and_Time')
    expect((guide.match(/target="_blank"/g) ?? []).length).toBe(5)
  })

  it('has no prediction, no control that writes anything and no new term: only the speed buttons and the slider', () => {
    expect((guide.match(/<input/g) ?? []).length).toBe(1)
    expect(guide).not.toContain('YOUR GUESS')
    expect((guide.match(/<button/g) ?? []).length).toBe(4)
  })
})

describe('Placement (§12)', () => {
  it('is wired under the closing synthesis with the same condition, and not in the first render of Experiment 10', () => {
    expect(source('RotatedObjectExperiment.tsx')).toMatch(/explanationReached && <SpacetimeGeometrySynthesis \/>\}\s*\{partOneDone && guesses !== null && explanationReached && <SpacetimeGeometryFieldGuide \/>\}/)
    const a = renderToStaticMarkup(createElement(RotatedObjectExperiment, {}))
    expect(a).not.toContain('spacetime-geometry-field-guide')
  })
})
