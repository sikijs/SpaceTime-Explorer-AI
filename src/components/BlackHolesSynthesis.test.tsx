import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import experimentSource from './QuasarBrightnessExperiment.tsx?raw'
import { blackHolesSynthesisFigures } from '../physics/blackHolesSynthesisFigures'
import { BlackHolesSynthesis } from './BlackHolesSynthesis'
import { QuasarBrightnessExperiment } from './QuasarBrightnessExperiment'
import { QuasarBrightnessIntro } from './QuasarBrightnessIntro'

// Render checks only (no browser): the closing section's wording and figures. Showing it only after the tutor's explanation cannot be reached by a static render and
// was checked in Chrome (CLAUDE.md §28.4).
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'")
const render = (el: Parameters<typeof renderToStaticMarkup>[0]) => clean(renderToStaticMarkup(el))
const html = render(createElement(BlackHolesSynthesis))
const text = html.replace(/<[^>]+>/g, '')

describe('Putting It All Together (Black Holes and Strong Gravity)', () => {
  it('has the heading, the one idea, seven steps in order and the table with one row for each of the eleven experiments', () => {
    expect(text).toContain('Putting It All Together: What Do We Know About Black Holes, and How Sure Are We?')
    expect(text).toContain('count distance in horizon radii')
    for (const part of ['the same for every black hole', 'The mass sets only the scale', 'A few things do depend on the mass']) expect(text).toContain(part)
    const steps = ['1. A black hole is a size, not a thing', '2. Near a black hole, clocks, orbits and light behave differently', '3. Falling in is two stories about one event', '4. Spin moves the safe orbit', '5. Black holes form when nothing can hold a core up', '6. A black hole is not perfectly black, but today it grows', '7. A black hole that is fed can outshine a galaxy']
    const at = steps.map((s) => text.indexOf(s))
    for (const i of at) expect(i).toBeGreaterThan(-1)
    expect([...at].sort((a, b) => a - b)).toEqual(at)
    expect(html.match(/<tr>/g)?.length).toBe(12)
    for (const n of ['1. How small is a black hole?', '6. Seeing the fall', '10. Hawking radiation', '11. Why quasars outshine galaxies']) expect(text).toContain(n)
    // Every experiment is named in a step's parentheses, such as "(Black Holes 2, 3 and 4)".
    for (let n = 1; n <= 11; n++) expect(text).toMatch(new RegExp(`\\(Black Holes[^)]*\\b${n}\\b`))
  })

  it('shows the figures the earlier experiments showed, all computed from their own code', () => {
    const f = blackHolesSynthesisFigures()
    expect(f.size.sunTimesTooBig).toBeGreaterThan(235_000)
    for (const part of ['about 3 kilometers', 'about 236,000 times', 'about 720 million times', 'about 3 times too big', 'last safe orbit is at the same 3 horizon radii', 'about 2.6 horizon radii', 'circle at 1.5 horizon radii', 'spin of 0.9', '1.16 reference radii', '4.36 against it', '15.6% with the spin', '5.7% with no spin and 3.9% against', 'up to 1.44 Suns', 'between about 2 and 3 Suns', '0.00000006 K', '2.725 K', '2 × 10⁶⁷ years', '1.4 × 10¹⁰ years', 'about 4 trillion Suns', 'about 160 times the Milky Way', '5.7 percent of its mass', 'up to about 42 percent', '0.71 percent', '1 part in 5.2 million']) expect(text).toContain(part)
    expect(text).not.toContain('NaN')
    expect(text).not.toContain('undefined')
    expect(text).not.toMatch(/\d\.\d*[1-9]\d{5,}/) // no floating-point noise such as 0.7100000000000001
    expect(text).toContain('5.7 to 42 percent against 0.71;')
  })

  it('separates what was seen, what was given and what is open, with the five open items', () => {
    for (const part of ['Seen in real black holes.', 'Given and not derived.', 'Still open:', 'Event Horizon Telescope', 'GW231123', 'Gaia BH3', 'Hawking radiation has never been seen from a real black hole', 'How heavy a neutron star can be', 'The spin of a real quasar', 'How a disk makes its light', 'information paradox', 'Gravity 2', 'Gravity 7', 'Gravity 8', 'Cosmology 3', 'Cosmic Horizons 22', 'Why we waited until now to say this']) expect(text).toContain(part)
    expect(text).not.toMatch(/\b(proven|proved|certain)\b/i)
  })

  it('has no prediction, text box, control or button, and no new term', () => {
    expect(html).not.toMatch(/<(textarea|input|button|select)/)
    expect(text).not.toMatch(/Continue|Run\b|YOUR GUESS/)
  })

  it('is mounted after the tutor and "Going further" and only once the explanation is reached, and the pointer is in the introduction', () => {
    const gf = experimentSource.indexOf('{tutorExplained && <QuasarBrightnessGoingFurther />}')
    const synth = experimentSource.indexOf('{tutorExplained && <BlackHolesSynthesis />}')
    expect(gf).toBeGreaterThan(-1)
    expect(synth).toBeGreaterThan(gf)
    const intro = render(createElement(QuasarBrightnessIntro))
    expect(intro).toContain('One more thing.')
    expect(intro).toContain('Putting It All Together')
    expect(intro).toContain('all eleven experiments fit into one story')
    const page = render(createElement(QuasarBrightnessExperiment, {}))
    expect(page).not.toContain('What Do We Know About Black Holes, and How Sure Are We?')
  })
})
