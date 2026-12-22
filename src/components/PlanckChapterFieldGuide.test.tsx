import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { readFileSync, existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { PlanckChapterFieldGuide } from './PlanckChapterFieldGuide'
import { PlanckChapterTutor } from './PlanckChapterTutor'
import { PlanckChapterExperiment } from './PlanckChapterExperiment'

// Render checks only (no browser): Our Eyes in Space, Chapter 3 (Planck), build step 7: the field guide that follows the tutor's explanation.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')
const count = (html: string, s: string) => html.split(s).length - 1
const html = clean(renderToStaticMarkup(createElement(PlanckChapterFieldGuide)))
const t = text(html)

/** The width and height of a baseline or progressive JPEG, from its first start-of-frame marker. */
function jpegSize(path: string): { width: number; height: number } | null {
  const b = readFileSync(path)
  if (b[0] !== 0xff || b[1] !== 0xd8) return null
  let i = 2
  while (i < b.length) {
    if (b[i] !== 0xff) return null
    const marker = b[i + 1]
    const len = b.readUInt16BE(i + 2)
    if (marker >= 0xc0 && marker <= 0xc3) return { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) }
    i += 2 + len
  }
  return null
}

describe('Planck chapter: the field guide', () => {
  it('has its six sections in order, and a "where this guide comes from" note', () => {
    const order = ['1. What kind of light does a glow give off? (try it)', '2. How Planck got so cold (try it)', '3. Planck’s story', '4. What Planck found', '5. Where Planck stands in December 2026', '6. Next', 'Where this guide comes from.']
    let last = -1
    for (const o of order) {
      const at = t.indexOf(o)
      expect(at).toBeGreaterThan(last)
      last = at
    }
  })

  it('has two try-its: a glow temperature (with the real cases, and a page’s statement only where a page makes one) and the cooling chain (with the heat-sensor limit)', () => {
    expect(html).toContain('data-testid="planck-guide-glow"')
    expect(html).toContain('aria-label="Glow temperature, from 0.1 to 10,000 kelvin, on a log scale"')
    for (const b of ['The hottest stars (10,000 K)', 'The Sun (6,000 K)', 'The afterglow when it was set free (3,000 K)', 'A person (310 K)', 'The sky’s afterglow today (2.725 K)']) expect(t).toContain(b)
    expect(t).toContain('A glow at 6,000 K is brightest at 0.483 µm')
    expect(t).toContain('ESA Education: the Sun, at about 6,000 K, glows mostly at visible wavelengths.')
    expect(html).toContain('data-testid="planck-guide-chain"')
    for (const b of ['The warm end (300 K)', 'The shields and the shade (passive cooling) (50 K)', 'LFI, the Low Frequency Instrument (20 K)', 'The 4 K stage (4 K)', 'The intermediate optical plate (1.4 K)', 'HFI’s detectors (the bolometers) (0.1 K)']) expect(t).toContain(b)
    const chain = text(html.slice(html.indexOf('data-testid="planck-guide-chain"'), html.indexOf('Planck’s story')))
    expect(chain).toContain('ESA: “operated at 0.1K”')
    expect(chain).toContain('For a detector that senses heat, a body at this temperature would glow')
    expect(chain).toContain('LFI’s receivers work differently, and no page read says how they cope with their own glow')
  })

  it('shows two ESA pictures, credited as printed with their licence named, linked, at their original size and with no change', () => {
    expect(count(html, '<img')).toBe(2)
    expect(count(t, 'Credit: ESA and the Planck Collaboration, CC BY-SA 3.0 IGO')).toBe(2)
    expect(t).toContain('“CC BY-SA 3.0 IGO or ESA Standard Licence”')
    expect(t).toContain('The original size (1920 × 960 pixels), with no change and nothing drawn on it by this page')
    expect(t).toContain('The original size (1920 × 1256 pixels), with no change and nothing drawn on it by this page')
    expect(t).toContain('an edited copy would have to be shared under the same licence')
    expect(html).toContain('esa.int/ESA_Multimedia/Images/2013/03/Planck_CMB')
    expect(html).toContain('esa.int/ESA_Multimedia/Images/2013/04/Planck_all-sky_frequency_maps')
    expect(html).toContain('Creative_Commons_Attribution-ShareAlike_3.0_IGO_CC_BY-SA_3.0_IGO_licence')
    expect(html).toContain('/images/our-eyes-planck/planck-cmb-2013.jpg')
    expect(html).toContain('/images/our-eyes-planck/planck-frequency-maps-2013.jpg')
  })

  it('has the two pictures on disk, as real JPEGs of the sizes the page states', () => {
    for (const [file, w, h] of [['planck-cmb-2013.jpg', 1920, 960], ['planck-frequency-maps-2013.jpg', 1920, 1256]] as const) {
      const path = `public/images/our-eyes-planck/${file}`
      expect(existsSync(path)).toBe(true)
      expect(jpegSize(path)).toEqual({ width: w, height: h })
    }
  })

  it('gives each picture a full caption: every element named, units, a worked moment, three-part look-fors, and where the picture comes from', () => {
    for (const title of ['the Planck CMB picture', 'the nine-frequency picture']) expect(t).toContain(`How to read ${title}.`)
    expect(count(t, 'A worked moment.')).toBe(3)
    expect(count(t, 'Look at')).toBeGreaterThanOrEqual(3)
    expect(count(t, 'What it means')).toBeGreaterThanOrEqual(3)
    expect(count(t, 'Why it matters')).toBeGreaterThanOrEqual(3)
    expect(count(t, 'Where the real picture comes from.')).toBe(3)
    expect(t).toContain('ESA’s caption does not give')
    expect(t).toContain('The Planck and ESA logos are part of ESA’s picture; this page adds nothing to it.')
  })

  it('works the two peaks of the afterglow (1.06 mm and 282 GHz; 160 GHz per unit frequency) and says that both are this page’s own sums', () => {
    expect(t).toContain('ESA says the afterglow is most evident between 70 and 217 GHz.')
    expect(t).toContain('282 GHz, a little above that range')
    expect(t).toContain('160 GHz')
    expect(t).toContain('Both are this page’s own sums.')
  })

  it('states the 2013 and 2018 results as the pages state them, and does not compare numbers that were not read', () => {
    expect(t).toContain('13.82 billion years')
    expect(t).toContain('67.15 kilometres per second per megaparsec')
    expect(t).toContain('normal matter, 4.9%')
    expect(t).toContain('dark matter, 26.8%')
    expect(t).toContain('dark energy accounts for less than previously thought')
    expect(t).toContain('67.4 ± 0.5')
    expect(t).toContain('0.315 ± 0.007')
    expect(t).toContain('0.811 ± 0.006')
    expect(t).toContain('this page does not compare the other 2013 and 2018 numbers')
    expect(t).not.toContain('68.3')
  })

  it('tells the story as ESA tells it, names the name only as ESA does, and says nothing about the archive’s present state or Planck’s funding', () => {
    expect(t).toContain('14 May 2009')
    expect(t).toContain('renamed in 1996 “in honour of”')
    expect(t).toContain('23 October 2013')
    expect(t).toContain('just as expected')
    expect(t).toContain('No page read gives the present state of the archive, so this page does not say.')
    expect(t).toContain('Facts that may change:')
    expect(t).not.toMatch(/funding|budget|Congress/i)
  })

  it('points to the Hubble tension as this page’s own pointer, and to Gaia next', () => {
    expect(t).toContain('the Hubble tension')
    expect(t).toContain('this page’s pointer to other chapters; it is not a statement of any page read here')
    expect(t).toContain('The next chapter looks at Gaia')
  })

  it('has "Go deeper" links that open in a new tab', () => {
    expect(count(html, 'Go deeper')).toBeGreaterThanOrEqual(5)
    expect(count(html, 'target="_blank"')).toBeGreaterThanOrEqual(20)
  })
})

describe('Planck chapter: where the field guide appears', () => {
  it('follows the tutor’s explanation, and only the explanation', () => {
    const explained = clean(renderToStaticMarkup(createElement(PlanckChapterTutor, { skyGuess: 's3', detectorGuess: 'd0_1', initialStep: 'explained' })))
    expect(explained).toContain('data-testid="planck-field-guide"')
    expect(explained.indexOf('8. Where next?')).toBeLessThan(explained.indexOf('data-testid="planck-field-guide"'))
    for (const step of ['observe', 'compare', 'conceptual'] as const) {
      expect(clean(renderToStaticMarkup(createElement(PlanckChapterTutor, { skyGuess: 's3', detectorGuess: 'd0_1', initialStep: step })))).not.toContain('planck-field-guide')
    }
  })
  it('is not on the page at rest', () => {
    expect(clean(renderToStaticMarkup(createElement(PlanckChapterExperiment, {})))).not.toContain('planck-field-guide')
  })
})
