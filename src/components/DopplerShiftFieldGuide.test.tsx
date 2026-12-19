import { createElement } from 'react'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { DopplerFieldGuide, DopplerHook, wavelengthText } from './DopplerShiftFieldGuide'
import { DopplerShiftTutor } from './DopplerShiftTutor'
import { DopplerShiftExperiment } from './DopplerShiftExperiment'

// Render and source checks (no browser) for the opening hook and field guide of 19 December 2026 (docs/audit/spacetime-geometry/08-fieldguide-draft-wording.md).
const source = (name: string) => readFileSync(new URL(`./${name}`, import.meta.url), 'utf8')
const flat = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/\s+/g, ' ')

describe('The opening hook', () => {
  const hook = renderToStaticMarkup(createElement(DopplerHook))
  const text = flat(hook)

  it('opens with Physics Today\'s and ESA\'s facts and a question', () => {
    expect(text).toContain('In October 1852, an academy in Vienna ruled that a theory must be abandoned as false.')
    expect(text).toContain('a meager assembly of only five regular members of the society')
    expect(text).toContain('abandoned, since it is false, as has been demonstrated')
    expect(text).toContain('25 May 1842')
    expect(text).toContain('Guess first')
  })

  it('does not say which way the colour moves, nor anything about the sideways star (§12)', () => {
    for (const banned of [/\bblue/i, /\bred\b/i, /redder/i, /toward/i, /approach/i, /reced/i, /sideways/i, /ahead/i, /behind/i, /shifted/i, /1\.25/, /time dilation/i, /Prague/]) {
      expect(text).not.toMatch(banned)
    }
  })

  it('is the first thing in the introduction', () => {
    expect(source('DopplerShiftIntro.tsx')).toMatch(/<DopplerHook \/>\s*<p style=\{para\}>\s*<strong>The question\.<\/strong>/)
  })
})

describe('The field guide', () => {
  const guide = renderToStaticMarkup(createElement(DopplerFieldGuide))
  const text = flat(guide)

  it('has its title and seven numbered sections', () => {
    expect(text).toContain('The history and the size of the shift field guide')
    for (const t of ['1. Myth, fact or still a mystery?', '2. Where does the light land?', '3. Published figures', '4. A timeline, and the man', '5. How sure are we?', '6. Where the sources differ', '7. Going further']) {
      expect(text).toContain(t)
    }
  })

  it('draws its own labelled ruler with a caption of three-part look-fors and a where-from line', () => {
    expect(guide).toContain('<svg')
    expect(text).toContain('Where does the light land? A 550 nm star, seen by a traveler')
    expect(text).toContain('How to read this picture.')
    expect(text).toContain('Where the real picture comes from.')
    expect(text).toContain('Look at')
    expect(text).toContain('Why it matters')
    expect(text).toContain('A worked moment.')
  })

  it('shows the module\'s numbers: 275, 440 and 1100 nm at 0.6c, the 49,600 km/s to turn 650 nm into 550 nm, and the proton\'s X-rays and microwaves', () => {
    expect(text).toContain('275 nm')
    expect(text).toContain('440 nm')
    expect(text).toContain('1100 nm')
    expect(text).toContain('49,621 km/s')
    expect(text).toContain('0.0379 nm')
    expect(text).toContain('X-rays')
    expect(text).toContain('microwaves')
    expect(text).toContain('1.0595')
  })

  it('formats wavelengths in nanometres and millimetres', () => {
    expect(wavelengthText(275)).toBe('275 nm')
    expect(wavelengthText(0.0379)).toBe('0.0379 nm')
    expect(wavelengthText(7_970_000)).toBe('7.97 mm')
  })

  it('has the buttons and sliders, and calls the settings trial values', () => {
    expect(text).toContain('Earth around the Sun')
    expect(text).toContain('A proton in an LHC beam')
    expect((guide.match(/type="range"/g) ?? []).length).toBe(3)
    expect(text).toContain('trial values')
    expect(text).toContain('How fast to turn one colour into another?')
  })

  it('gives both sides where the sources differ, and says what was not read', () => {
    expect(text).toContain('This guide does not decide')
    expect(text).toContain('ESA’s page says Doppler used two sets of trumpeters')
    expect(text).toContain('Physics Today credits Buys Ballot')
    expect(text).toContain('general knowledge, not from a page read')
    expect(text).toContain('Not read.')
  })

  it('embeds exactly one image, Doppler\'s portrait, with its credit and licence position', () => {
    expect((guide.match(/<img/g) ?? []).length).toBe(1)
    expect(guide).toContain('christian-doppler-portrait.jpg')
    expect(text).toContain('Author unknown')
    expect(text).toContain('life plus 70 years or fewer')
    expect(text).toContain('carries no United States tag')
    expect(text).toContain('date and photographer unknown')
    expect(guide).toMatch(/<img[^>]* alt="A grainy black and white photographic portrait/)
    const path = new URL('../../public/images/spacetime-doppler/christian-doppler-portrait.jpg', import.meta.url)
    expect(existsSync(path)).toBe(true)
    expect(statSync(path).size).toBeGreaterThan(50_000)
  })

  it('links four pages, each in a new tab', () => {
    expect(guide).toContain('https://physicstoday.aip.org/features/the-fall-and-rise-of-the-doppler-effect')
    expect(guide).toContain('https://history.aip.org/exhibits/cosmology/tools/tools-measure-velocities.htm')
    expect(guide).toContain('https://www.astronomy.com/science/how-william-huggins-shaped-astrophysics/')
    expect(guide).toContain('https://sci.esa.int/web/home/-/28594-christian-doppler')
    expect((guide.match(/target="_blank"/g) ?? []).length).toBe(4)
  })
})

describe('Placement (§12)', () => {
  it('is wired after the tutor\'s added detail, and not in the first steps of the tutor or the experiment', () => {
    expect(source('DopplerShiftTutor.tsx')).toMatch(/<MoreOnDoppler \/>\s*<DopplerFieldGuide \/>/)
    const a = renderToStaticMarkup(createElement(DopplerShiftExperiment, {}))
    expect(a).not.toContain('doppler-field-guide')
    const b = renderToStaticMarkup(createElement(DopplerShiftTutor, { speed: 0.6, predictedAhead: 'bluer', predictedSideways: 'same' }))
    expect(b).not.toContain('doppler-field-guide')
  })
})
