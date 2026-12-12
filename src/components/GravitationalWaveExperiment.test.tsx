import { existsSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { GravitationalWaveExperiment } from './GravitationalWaveExperiment'
import { GUIDE_LINK_COUNT, GravitationalWaveFieldGuide } from './GravitationalWaveFieldGuide'
import { FrequencyBandChart, SizeLadder, SkyPatchChart, TenMillisecondRule, TimelineDrawing } from './GravitationalWaveGuideCharts'
import { HanfordFigure, InterferometerCaption, InterferometerDrawing, SetupCaption, SetupDrawing } from './GravitationalWaveIntroPictures'
import {
  GravitationalWaveFirstDetection,
  GravitationalWaveHowLigoMeasures,
  GravitationalWaveLinks,
  GravitationalWaveTutor,
  GravitationalWaveWhyItMattered,
} from './GravitationalWaveTutor'

// Render checks only (no browser) for the added detail of 2026-11-28 (docs/audit/gravitational-waves/01-enrichment-draft-wording.md): nothing
// crashes, no "NaN" is drawn, the introduction and its pictures give nothing away (CLAUDE.md §12), and the tutor's new points carry the numbers
// from the physics module. They do not check how the page looks.
const clean = (html: string) => html.replace(/<!-- -->/g, '')
const render = (node: unknown, props: object = {}) => clean(renderToStaticMarkup(createElement(node as never, props)))

describe('Gravitational Waves 1: the added introduction', () => {
  const page = () => render(GravitationalWaveExperiment)

  it('has the recap, "Why even ask this?", the real-detector paragraph, the layout paragraph and the new words', () => {
    const html = page()
    for (const t of [
      'What the earlier experiments showed.',
      'Why even ask this?',
      'Albert Einstein worked out in 1916',
      'A real detector, for scale.',
      '4 kilometres (2.5 miles)',
      'How the page is laid out.',
      'laser, interferometer, vacuum and proton',
    ]) expect(html).toContain(t)
  })

  it('has two more plain links above Part 1, and none of the answer-giving ones', () => {
    const html = page()
    expect(html).toContain('www.ligo.caltech.edu/page/what-is-ligo')
    expect(html).toContain('www.ligo.caltech.edu/page/facts')
    expect(html).not.toContain('what-is-interferometer')
    expect(html).not.toContain('press-release-gw150914')
    expect(html).not.toContain('nobelprize.org')
  })

  it('shows the set-up drawing and the photograph, and gives no answer away', () => {
    const html = page()
    expect(html).toContain('A real detector, seen from above')
    expect(html).toContain('images/ligo/hanford-aerial-2023.jpg')
    expect(html).toContain('Courtesy Caltech/MIT/LIGO Laboratory')
    expect(existsSync('public/images/ligo/hanford-aerial-2023.jpg')).toBe(true)
    expect(html).not.toContain('stroke="#ffffff"')
    expect(html).not.toContain('How LIGO measures it')
    expect(html).not.toContain('36 + 29')
    expect(html).not.toContain('Nobel')
    expect(html).not.toContain('NaN')
  })

  it('the words box holds back "Solar mass" and "Beam splitter" until the tutor has explained', () => {
    const html = page()
    expect(html).toContain('Interferometer')
    expect(html).not.toContain('Beam splitter')
    expect(html).not.toContain('Solar mass')
  })
})

describe('Gravitational Waves 1: the set-up drawing and photograph', () => {
  it('the drawing is labelled, says it is not to scale, and shows no wave and no change (no longer, shorter, stretch, squeeze or 1.1)', () => {
    const html = render(SetupDrawing)
    for (const t of ['Arm X', 'Arm Y', 'mirror', 'corner', 'station', 'cyan arrows', 'Not to scale', '4 km']) expect(html).toContain(t)
    for (const t of ['longer', 'shorter', 'stretch', 'squeeze', '1.100', '0.900']) expect(html).not.toContain(t)
    expect(html).not.toContain('stroke="#ffffff"')
  })

  it('the caption says how to read it, has look-at items in three parts and the where-from line', () => {
    const html = render(SetupCaption)
    expect(html).toContain('How to read this drawing.')
    expect((html.match(/Look at:/g) ?? []).length).toBe(2)
    expect((html.match(/What it means:/g) ?? []).length).toBe(2)
    expect((html.match(/Why it matters:/g) ?? []).length).toBe(2)
    expect(html).toContain('Imagined for explanation:')
  })

  it('the photograph has alt text, the credit, the policy link, a caption and a where-from line', () => {
    const html = render(HanfordFigure)
    expect(html).toMatch(/<img[^>]*alt="An aerial photograph of the LIGO detector at Hanford/)
    expect(html).toContain('Courtesy Caltech/MIT/LIGO Laboratory')
    expect(html).toContain('www.ligo.caltech.edu/page/image-use-policy')
    expect(html).toContain('How to read this picture.')
    expect(html).toContain('Measured:')
  })
})

describe('Gravitational Waves 1: the tutor\'s new points', () => {
  it('the first prompt does not show points 6 to 8 or the new links', () => {
    const html = render(GravitationalWaveTutor, { directionPrediction: 'opposite-ways', afterPrediction: 'back-to-original', amplitude: 0.2, frequency: 1 })
    expect(html).not.toContain('How LIGO measures it')
    expect(html).not.toContain('The first detection')
    expect(html).not.toContain('nobelprize.org')
  })

  it('point 6 gives the five steps, the module\'s numbers and the two-panel drawing', () => {
    const html = render(GravitationalWaveHowLigoMeasures)
    for (const t of ['6. How LIGO measures it.', '1064-nanometre', 'about 300 times', '1,200 km', '4 km × 300', 'about 1200 km', '10⁻¹⁹ metre', '4 km × 10⁻²¹ = 4 × 10⁻¹⁸ metres', '40 times bigger than the smallest change LIGO says it can detect', '4 trillionths of the laser’s wavelength', 'Arm X = 1 + strain ÷ 2', 'quotes only the press release']) expect(html).toContain(t)
    expect(html).toContain('The same detector at two moments')
    expect(html).toContain('Arm X 1.100')
    expect(html).toContain('Arm Y 0.900')
    expect(html).toContain('some light reaches the detector')
    expect(html).not.toContain('NaN')
    expect(html).not.toContain('stroke="#ffffff"')
  })

  it('point 7 gives the paper\'s numbers worked through, with the limits', () => {
    const html = render(GravitationalWaveFirstDetection)
    for (const t of ['7. The first detection.', '09:50:45 UTC on 14 September 2015', 'about 0.2 seconds', '36 + 29 = 65', '65 − 62 = 3', '3 solar masses', '3.0 ± 0.5', '410 million parsecs', 'about 1.3 billion light-years', '203,000 years', '5.1 standard deviations', '11 February 2016', 'Two limits.']) expect(html).toContain(t)
    expect(html).not.toContain('NaN')
  })

  it('point 8 says 99 years and gives the Nobel facts without quoting the Nobel page', () => {
    const html = render(GravitationalWaveWhyItMattered)
    for (const t of ['8. Why it mattered.', '99 years later', '2015 − 1916', 'Rainer Weiss, Barry Barish and Kip Thorne', 'does not copy it']) expect(html).toContain(t)
    expect(html).not.toContain('decisive contributions to the LIGO detector and the observation of gravitational waves”')
  })

  it('the five links after the tutor are present, each opens in a new tab', () => {
    const html = render(GravitationalWaveLinks)
    for (const h of ['what-is-interferometer', 'ligos-ifo', 'press-release-gw150914', 'nobelprize.org/prizes/physics/2017/press-release', 'science.mit.edu/100-years-gravitational-waves']) expect(html).toContain(h)
    expect((html.match(/target="_blank"/g) ?? []).length).toBe(5)
    expect(html).toContain('read through summaries on 28 November 2026')
  })

  it('the two-panel caption explains both panels with a look-at item and a where-from line', () => {
    const html = render(InterferometerCaption)
    for (const t of ['How to read this drawing.', 'Left:', 'Right:', 'Look at:', 'Why it matters:', 'Imagined for explanation:']) expect(html).toContain(t)
    const drawing = render(InterferometerDrawing)
    expect(drawing).toContain('dark: no light reaches the detector')
  })
})

describe('Gravitational Waves 1: the field guide (2026-11-28)', () => {
  const guide = () => render(GravitationalWaveFieldGuide)
  const FILES = ['gw-spiral-dance-ligo-pyle', 'virgo-aerial-ego', 'geo600-aei-lueck', 'lisa-inspired-artwork-esa', 'pulsar-timing-array-nanograv-simonnet']

  it('is not on the page before the tutor has explained', () => {
    const html = render(GravitationalWaveExperiment)
    expect(html).not.toContain('The gravitational-wave field guide')
    expect(html).not.toContain('Gravity Spy')
  })

  it('has the lead, the contents and all nine sections', () => {
    const html = guide()
    expect(html).toContain('The gravitational-wave field guide')
    for (const h of [
      '1. Myth, fact or still a mystery?',
      '2. A 99-year wait: how LIGO was built',
      '3. The detectors of the world',
      '4. What makes a gravitational wave?',
      '5. How small is small? (try it)',
      '6. How scientists know it is not noise',
      '7. Join in: Gravity Spy',
      '8. The network grows: detections and sky patches',
      '9. The future, and three kinds of “pitch”',
    ]) expect(html).toContain(h)
  })

  it('has a generous link list: about 40 links, each opening in a new tab, nine groups', () => {
    const html = guide()
    expect(GUIDE_LINK_COUNT).toBeGreaterThanOrEqual(38)
    expect((html.match(/Want to know more\?/g) ?? []).length).toBe(9)
    expect((html.match(/target="_blank"/g) ?? []).length).toBeGreaterThanOrEqual(GUIDE_LINK_COUNT)
    for (const h of ['what-are-gw', 'brief-history-ligo', 'ligo-sister-facilities', 'gw-sources', 'press-release-gw150914', 'blind-injection', 'zooniverse.org/projects/zooniverse/gravity-spy', 'ligo20260526', 'lisa-factsheet', 'nanograv.org/news/15yrRelease', 'cosmicexplorer.org']) expect(html).toContain(h)
  })

  it('shows the five pictures, each with alt text, a credit, a "How to read" caption and a where-from line', () => {
    const html = guide()
    for (const f of FILES) {
      expect(html).toContain(`images/ligo/${f}.jpg`)
      expect(existsSync(`public/images/ligo/${f}.jpg`)).toBe(true)
    }
    expect((html.match(/<figure/g) ?? []).length).toBe(5)
    expect((html.match(/<img[^>]*alt="[^"]{40,}/g) ?? []).length).toBe(5)
    for (const c of ['Image credit: LIGO/T. Pyle', 'Credit: EGO/Virgo', 'Credit: Harald Lück/AEI', 'Credit: ESA', 'Credit: Aurore Simonnet for the NANOGrav Collaboration']) expect(html).toContain(c)
    expect(html).toContain('CC BY-SA 3.0 IGO or ESA Standard Licence')
    expect(html).toContain('Creative Commons Attribution 4.0')
    expect(html).toContain('image-use policy')
    expect((html.match(/Imagined for explanation:/g) ?? []).length).toBeGreaterThanOrEqual(3) // the three artworks
    expect((html.match(/<em>Measured:<\/em>/g) ?? []).length).toBeGreaterThanOrEqual(2) // the two photographs
  })

  it('has the four drawings and the two interactive elements, each with a caption', () => {
    const html = guide()
    for (const t of ['From a prediction to a detection: 99 years', 'Arm lengths, drawn to scale', 'How big a patch of sky a signal can be placed in', 'Three kinds of detector, three kinds of “pitch”']) expect(html).toContain(t)
    expect(html).toContain('Pick a length:')
    expect(html).toContain('The gap between the two detectors’ signals')
    expect((html.match(/How to read this drawing\./g) ?? []).length).toBeGreaterThanOrEqual(6)
    expect((html.match(/Look at:<\/strong>/g) ?? []).length).toBeGreaterThanOrEqual(14)
  })

  it('gives the dated numbers from the module and the sources', () => {
    const html = guide()
    for (const t of ['390 confirmed gravitational-wave events', '26 May 2026', '161 were new', '99 years', '31 years', '3,002 km', '41,253', '6.25 million classifications', 'about 40,000 volunteers', '12 October 2016', '14 March 2011', 'once in 7,000 years', '2.5 million km', 'about 2035', '68 pulsars', 'GEO600 will close at the end of 2026', 'currently planned to start in 2028']) expect(html).toContain(t)
    expect(html).toContain('evidence')
    expect(html).toContain('not a detection')
    expect(html).not.toContain('NaN')
  })

  it('flags what is its own reading in the source note, and keeps the Nobel Prize as a link only', () => {
    const html = guide()
    expect(html).toContain('Source note.')
    expect(html).toContain('does not need air or any other material')
    expect(html).toContain('This page’s own reading, not stated on any page read')
    expect(html).toContain('standard figures with no source read here')
    expect(html).toContain('its text and pictures are not reused here')
    expect(html).not.toContain('nobelprize.org/prizes/physics/2017/press-release')
  })

  it('uses no white for a guess, and no KAGRA picture', () => {
    const html = guide()
    expect(html).not.toContain('stroke="#ffffff"')
    expect(html).not.toContain('fill="#ffffff"')
    expect(html).not.toContain('KAGRA photo')
    expect(html).not.toContain('kagra-gallery')
  })

  it('the size ladder starts on LIGO\'s arm: 4.0 × 10⁻¹⁸ metres, 40 times the stated limit, pink dot', () => {
    const html = render(SizeLadder)
    expect(html).toContain('4.0 × 10⁻¹⁸ metres')
    expect(html).toContain('40 times bigger than LIGO’s stated limit')
    for (const l of ['LIGO’s arm', 'Earth’s width', 'one arm of LISA', 'the nearest star']) expect(html).toContain(l)
    expect(html).toContain('#f472b6')
  })

  it('the 10 millisecond rule starts at a 4 ms gap: kept, limit 10.01 ms', () => {
    const html = render(TenMillisecondRule)
    expect(html).toContain('Kept: a gravitational wave could have caused a gap this small.')
    expect(html).toContain('10.01 ms')
    expect(html).toContain('3,002 km ÷ 299,792 km/s')
    expect(html).toContain('type="range"')
  })

  it('the charts draw from the module without crashing', () => {
    for (const c of [TimelineDrawing, SkyPatchChart, FrequencyBandChart]) {
      const html = render(c)
      expect(html).toContain('<svg')
      expect(html).not.toContain('NaN')
    }
  })
})

describe('Gravitational Waves 1: Start over on the first screen', () => {
  const page = render(GravitationalWaveExperiment)

  it('shows a Start over button from the start, greyed out because there is nothing to clear', () => {
    expect(page).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })

  it('has no "Change prediction" button and no lock note before the first Run', () => {
    expect(page).not.toContain('Change prediction')
    expect(page).not.toContain('Your prediction is locked')
  })
})
