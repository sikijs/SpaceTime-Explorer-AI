import { createElement } from 'react'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { AberrationFieldGuide, AberrationHook, shiftText } from './AberrationFieldGuide'
import { AberrationTutor } from './AberrationTutor'
import { AberrationExperiment } from './AberrationExperiment'

// Render and source checks (no browser) for the opening hook and field guide of 19 December 2026 (docs/audit/spacetime-geometry/07-fieldguide-draft-wording.md).
const source = (name: string) => readFileSync(new URL(`./${name}`, import.meta.url), 'utf8')
const flat = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/\s+/g, ' ')

describe('The opening hook', () => {
  const hook = renderToStaticMarkup(createElement(AberrationHook))
  const text = flat(hook)

  it('opens with MacTutor\'s Kew facts and a question', () => {
    expect(text).toContain('In December 1725, two men at a country house near London began watching one star')
    expect(text).toContain('was invited by Molyneux in December 1725 to his estate at Kew')
    expect(text).toContain('crosses the meridian almost overhead')
    expect(text).toContain('Friedrich Bessel, in 1838')
    expect(text).toContain('Guess first')
  })

  it('gives nothing away about what the learner is asked to guess (§12)', () => {
    for (const banned of ['aberration', 'unexpected', 'wrong', 'shift', 'opposite', 'bunch', 'crowd', 'ahead', 'sideways', 'speed of light', 'march', 'southerly']) {
      expect(text.toLowerCase()).not.toContain(banned)
    }
  })

  it('is the first thing in the introduction', () => {
    expect(source('AberrationIntro.tsx')).toMatch(/<AberrationHook \/>\s*<p style=\{\{ marginTop: 0, marginBottom: '0.75rem' \}\}>\s*<strong>The question\.<\/strong>/)
  })
})

describe('The field guide', () => {
  const guide = renderToStaticMarkup(createElement(AberrationFieldGuide))
  const text = flat(guide)

  it('has its title and seven numbered sections', () => {
    expect(text).toContain('The size of the shift field guide')
    for (const t of ['1. Myth, fact or still a mystery?', '2. How big is the shift?', '3. Bradley', '4. A timeline', '5. How sure are we?', '6. Where the sources differ', '7. Going further']) {
      expect(text).toContain(t)
    }
  })

  it('draws its own labelled chart with a caption of three-part look-fors and a where-from line', () => {
    expect(guide).toContain('<svg')
    expect(text).toContain('How big is the shift? The sideways star, for real speeds')
    expect(text).toContain('How to read this picture.')
    expect(text).toContain('Where the real picture comes from.')
    expect(text).toContain('Look at')
    expect(text).toContain('Why it matters')
    expect(text).toContain('A worked moment.')
  })

  it('shows the module\'s numbers: 20.5 arcseconds for Earth, 132 for Parker, 254 for the microwave background, 36.9 degrees at 0.6c', () => {
    expect(text).toContain('20.5 arcseconds')
    expect(text).toContain('192.2 km/s')
    expect(text).toContain('132 arcseconds (2.2 arcminutes)')
    expect(text).toContain('254 arcseconds (4.23 arcminutes)')
    expect(text).toContain('36.9 degrees')
    expect(text).toContain('1.6 percent')
  })

  it('formats shifts in arcseconds, arcminutes and degrees', () => {
    expect(shiftText(20.49)).toBe('20.5 arcseconds')
    expect(shiftText(132.26)).toBe('132 arcseconds (2.2 arcminutes)')
    expect(shiftText(132731)).toBe('36.9 degrees')
  })

  it('has the buttons and slider, and calls the settings trial values', () => {
    expect(text).toContain('Earth around the Sun')
    expect(text).toContain('Parker Solar Probe, December 2024')
    expect(text).toContain('A proton in an LHC beam')
    expect(guide).toContain('type="range"')
    expect(text).toContain('trial values')
  })

  it('does not decide where sources differ, and says what was not read', () => {
    expect(text).toContain('does not pick one')
    expect(text).toContain('not from a page read')
    expect(text).toContain('Bradley’s own paper')
    expect(text).toContain('192.22 km/s')
    expect(text).toContain('did not read and did not use')
  })

  it('embeds exactly one image, with NASA/APL credit, its drawing-not-photograph note and the licence position', () => {
    expect((guide.match(/<img/g) ?? []).length).toBe(1)
    expect(guide).toContain('parker-solar-probe-concept.jpg')
    expect(text).toContain('Credit: NASA/APL')
    expect(text).toContain('It is a drawing, not a photograph')
    expect(text).toContain('generally not subject to copyright in the United States')
    expect(guide).toMatch(/<img[^>]* alt="An artist&#x27;s picture of Parker Solar Probe/)
  })

  it('the image file exists and is a real picture', () => {
    const path = new URL('../../public/images/spacetime-aberration/parker-solar-probe-concept.jpg', import.meta.url)
    expect(existsSync(path)).toBe(true)
    expect(statSync(path).size).toBeGreaterThan(50_000)
  })

  it('links three pages, each in a new tab', () => {
    expect(guide).toContain('https://mathshistory.st-andrews.ac.uk/Biographies/Bradley/')
    expect(guide).toContain('https://arxiv.org/abs/1208.2061')
    expect(guide).toContain('https://science.nasa.gov/missions/parker-solar-probe/nasas-parker-solar-probe-makes-history-with-closest-pass-to-sun/')
    expect((guide.match(/target="_blank"/g) ?? []).length).toBe(3)
  })
})

describe('Placement (§12)', () => {
  it('is wired after the tutor\'s added detail, and not in the first steps of the tutor or the experiment', () => {
    expect(source('AberrationTutor.tsx')).toMatch(/<MoreOnAberration \/>\s*<AberrationFieldGuide \/>/)
    const a = renderToStaticMarkup(createElement(AberrationExperiment, {}))
    expect(a).not.toContain('aberration-field-guide')
    const b = renderToStaticMarkup(createElement(AberrationTutor, { speed: 0.6, predicted: 'same' }))
    expect(b).not.toContain('aberration-field-guide')
  })
})
