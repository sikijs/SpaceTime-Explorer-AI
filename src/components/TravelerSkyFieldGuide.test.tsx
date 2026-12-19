import { createElement } from 'react'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { TravelerSkyFieldGuide, TravelerSkyHook, temperatureDifferenceText } from './TravelerSkyFieldGuide'
import { TravelerSkyTutor } from './TravelerSkyTutor'
import { TravelerSkyExperiment } from './TravelerSkyExperiment'

// Render and source checks (no browser) for the opening hook and field guide of 19 December 2026 (docs/audit/spacetime-geometry/09-fieldguide-draft-wording.md).
const source = (name: string) => readFileSync(new URL(`./${name}`, import.meta.url), 'utf8')
const flat = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/\s+/g, ' ')

describe('The opening hook', () => {
  const hook = renderToStaticMarkup(createElement(TravelerSkyHook))
  const text = flat(hook)

  it('opens with Brandeker\'s Physics FAQ and a question', () => {
    expect(text).toContain('In science fiction, a starship speeds up and the stars turn into long lines.')
    expect(text).toContain('Not exactly as seen on TV (surprise!)')
    expect(text).toContain('we see the stars turn into lines sweeping by the ship')
    expect(text).toContain('on the order of light years per experienced ship second')
    expect(text).toContain('0.9999999999999994c')
    expect(text).toContain('Guess first')
  })

  it('gives nothing away about which stars are brighter, dimmer, bluer or redder, or about directions (§12)', () => {
    for (const banned of [/brighter/i, /dimmer/i, /bunch/i, /crowd/i, /shrink/i, /bluer/i, /redder/i, /sideways/i, /ahead/i, /10 degrees/i, /almost all/i, /confined/i, /forward/i]) {
      expect(text).not.toMatch(banned)
    }
  })

  it('is the first thing in the introduction', () => {
    expect(source('TravelerSkyIntro.tsx')).toMatch(/<TravelerSkyHook \/>\s*<p style=\{para\}>\s*<strong>The question\.<\/strong>/)
  })
})

describe('The field guide', () => {
  const guide = renderToStaticMarkup(createElement(TravelerSkyFieldGuide))
  const text = flat(guide)

  it('has its title and seven numbered sections', () => {
    expect(text).toContain('The whole-sky glow field guide')
    for (const t of ['1. Myth, fact or still a mystery?', '2. Where does an even glow', '3. Published figures', '4. A timeline', '5. How sure are we?', '6. Where the sources differ', '7. Going further']) {
      expect(text).toContain(t)
    }
  })

  it('draws its own labelled bars with a caption of three-part look-fors and a where-from line', () => {
    expect(guide).toContain('<svg')
    expect(text).toContain('Where an even glow’s energy lands')
    expect(text).toContain('How to read this picture.')
    expect(text).toContain('Where the real picture comes from.')
    expect(text).toContain('Look at')
    expect(text).toContain('Why it matters')
    expect(text).toContain('A worked moment.')
  })

  it('shows the module\'s numbers: a 3.36 millikelvin dipole, 123 times the fluctuations, 93.63 percent within 10 degrees at 0.99c, 0.91 light-years a ship second', () => {
    expect(text).toContain('3.36 millikelvin')
    expect(text).toContain('123 times')
    expect(text).toContain('93.63%')
    expect(text).toContain('0.91 light-years')
    expect(text).toContain('0.7633%')
    expect(text).toContain('49.877%')
  })

  it('formats temperature differences as microkelvin, millikelvin or kelvin', () => {
    expect(temperatureDifferenceText(0.00336)).toBe('3.36 millikelvin warmer')
    expect(temperatureDifferenceText(-0.00336)).toBe('3.36 millikelvin cooler')
    expect(temperatureDifferenceText(2.07e-6)).toBe('2.07 microkelvin warmer')
    expect(temperatureDifferenceText(35.8)).toBe('35.8 kelvin warmer')
  })

  it('has the buttons and slider, and calls the settings trial values', () => {
    expect(text).toContain('The Sun through the microwave glow')
    expect(text).toContain('The Local Group (NASA’s 600 km/s)')
    expect(text).toContain('Brandeker’s 0.99c')
    expect(guide).toContain('type="range"')
    expect(text).toContain('trial values')
  })

  it('gives the sources\' own words, does not claim more, and says what was not read or could not be fetched', () => {
    expect(text).toContain('must be subtracted before the anisotropy can be seen')
    expect(text).toContain('about a hundred times stronger')
    expect(text).toContain('blueshifted and hence hotter')
    expect(text).toContain('still unexplained')
    expect(text).toContain('error 403')
    expect(text).toContain('Our reading')
    expect(text).toContain('this guide does not say they are the same measure')
    expect(text).toContain('Not read.')
  })

  it('embeds exactly one image, NASA\'s COBE map, with its credit, its missing colour key and the reuse position', () => {
    expect((guide.match(/<img/g) ?? []).length).toBe(1)
    expect(guide).toContain('cobe-dipole-nasa-apod-2022.jpg')
    expect(text).toContain('DMR, COBE, NASA, Four-Year Sky Map')
    expect(text).toContain('The page gives no colour key')
    expect(text).toContain('states no copyright or reuse terms')
    expect(guide).toMatch(/<img[^>]* alt="An oval map of the whole sky/)
    const path = new URL('../../public/images/spacetime-traveler-sky/cobe-dipole-nasa-apod-2022.jpg', import.meta.url)
    expect(existsSync(path)).toBe(true)
    expect(statSync(path).size).toBeGreaterThan(30_000)
  })

  it('links four pages, each in a new tab', () => {
    expect(guide).toContain('https://science.nasa.gov/image-article/apod-2022-april-3-cmb-dipole-speeding-through-the-universe')
    expect(guide).toContain('https://lambda.gsfc.nasa.gov/product/cobe/slide_captions.html')
    expect(guide).toContain('https://lambda.gsfc.nasa.gov/product/cobe/dmr_image.html')
    expect(guide).toContain('https://math.ucr.edu/home/baez/physics/Relativity/SR/Spaceship/spaceship.html')
    expect((guide.match(/target="_blank"/g) ?? []).length).toBe(4)
  })
})

describe('Placement (§12)', () => {
  it('is wired after the tutor\'s added detail, and not in the first steps of the tutor or the experiment', () => {
    expect(source('TravelerSkyTutor.tsx')).toMatch(/<MoreOnTravelerSky \/>\s*<TravelerSkyFieldGuide \/>/)
    const a = renderToStaticMarkup(createElement(TravelerSkyExperiment, {}))
    expect(a).not.toContain('traveler-sky-field-guide')
    const b = renderToStaticMarkup(createElement(TravelerSkyTutor, { speed: 0.6, predictedAhead: 'brighter', predictedSideways: 'same' }))
    expect(b).not.toContain('traveler-sky-field-guide')
  })
})
