import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { HorizonAreaFieldGuide } from './HorizonAreaFieldGuide'
import { HorizonAreaLawExperiment } from './HorizonAreaLawExperiment'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')
const page = html(createElement(HorizonAreaLawExperiment))
const src = readFileSync('src/components/HorizonAreaLawExperiment.tsx', 'utf8')

describe('Cosmic Horizons 17 (specification 18): Start over on the first screen', () => {
  it('shows a Start over button from the start, greyed out because there is nothing to clear', () => {
    expect(page).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })
  it('has no "Change prediction" button and no lock note before the first Run', () => {
    expect(page).not.toContain('Change prediction')
    expect(page).not.toContain('Your predictions are locked')
  })
  it('has the lock note in the source, tied to the first Run', () => {
    expect(src).toContain('Your predictions are locked while you try other settings. To change them, press Start over.')
  })
})

const text = page.replace(/<[^>]+>/g, '')
const part1 = page.indexOf('Predict, then watch')
const intro = page.slice(0, part1)

describe('Cosmic Horizons 17 (specification 18): the re-audit hook, picture, dates, links and label', () => {
  it('opens with the hook, before "The question", and gives neither prediction\'s answer (§12)', () => {
    expect(part1).toBeGreaterThan(0)
    const hook = page.indexOf('Two black holes collided, and for the first time the signal was clear enough to test a prediction made more than fifty years ago.')
    expect(hook).toBeGreaterThan(-1)
    expect(hook).toBeLessThan(page.indexOf('The question.'))
    const hookText = page.slice(hook, page.indexOf('Where this stands')).replace(/<[^>]+>/g, '')
    expect(hookText).toContain('14 January 2025')
    expect(hookText).not.toMatch(/never|shrink|grow|bigger|larger|increase|decrease|area|1\.6|percent|theorem|law/i)
  })

  it('uses December 2026 and never October 2026 as an "as of" date', () => {
    expect(text).not.toMatch(/as of October 2026|question stands \(October 2026\)/)
    expect(text).toContain('as of December 2026')
    expect(src).not.toContain('as of October 2026')
    expect(src).not.toContain('question stands (October 2026)')
    expect(src.match(/December 2026/g)!.length).toBeGreaterThanOrEqual(4)
  })

  it('shows the LIGO plot before the run with LIGO\'s credit, no licence name, no distance, and no area or answer (§12)', () => {
    expect(intro).toContain('ligo-gw150914-gw250114-hanford-signals.jpg')
    const t = intro.replace(/<[^>]+>/g, '')
    for (const w of ['LIGO/J. Tissino (GSSI)/R. Hurt (Caltech-IPAC)', 'What to look for', 'Where the real picture comes from', 'It shows no black hole and no area']) expect(t).toContain(w)
    expect(t).not.toMatch(/public domain|Creative Commons|licen[cs]e:/i)
    const caption = t.slice(t.indexOf('The clearest signal ever heard.'), t.indexOf('It shows no black hole and no area') + 40)
    expect(caption).not.toMatch(/light-year|km|area theorem|never decrease|1\.6/i)
  })

  it('has the area-law papers, the LIGO release and the new papers only after the results', () => {
    for (const id of ['2509.08054', '2509.08099', 'birmingham.ac.uk', 'ligo.caltech.edu/news/ligo20250910', '2603.05835', '2610.36162']) {
      expect(intro).not.toContain(id)
      expect(src).toContain(id)
    }
  })

  it('has the paper\'s confidence, the boson-star caveat and the rounding explanation in the label, with the areas from the module', () => {
    expect(src).toContain('The paper gives 4.4 sigma for its main choice of how to cut the signal')
    expect(src).toContain('99.999 percent')
    expect(src).toContain('merging boson stars, which have no horizons')
    expect(src).toContain('differ because of rounding')
    expect(src).toContain('areaChange().beforeKm2')
    expect(src).toContain('pressAreaChange().afterKm2')
    expect(src).not.toContain('this page has not seen the paper’s own figure')
    expect(src).not.toContain('this page does not give a number for it')
  })

  it('does not reveal Prediction 1 or 2 in the introduction (no "area never decreases", no 1.6, no 57 or 67 percent)', () => {
    const t = intro.replace(/<[^>]+>/g, '')
    expect(t).not.toMatch(/never (decrease|shrink)|can only (grow|increase)|57 percent|67 percent|1\.57|1\.6 times/i)
  })
})

describe('Cosmic Horizons 17 (specification 18): the field guide', () => {
  const guide = html(createElement(HorizonAreaFieldGuide))
  const guideText = guide.replace(/<[^>]+>/g, '')
  const guideSrc = readFileSync('src/components/HorizonAreaFieldGuide.tsx', 'utf8')

  it('is not on the page before the tutor has explained, and its two pictures appear nowhere else on the page (§12)', () => {
    expect(page).not.toContain('The black hole area field guide')
    for (const f of ['ligo-cosmic-symphony-artwork-simonnet.jpg', 'ligo-10-years-of-lvk-mergers-chart.jpg']) {
      expect(page).not.toContain(f)
      expect(guide).toContain(f)
    }
  })

  it('is wired to appear only after both the run and the tutor\'s explanation, and Start over hides it again', () => {
    expect(src).toContain('{done && explained && <HorizonAreaFieldGuide />}')
    expect(src).toContain('setExplained(false)')
  })

  it('has seven numbered sections', () => {
    for (const t of ['1. Pictures', '2. Myth, fact or still a mystery?', '3. Where the area comes from', '4. What has happened, and when', '5. How sure are we?', '6. Where the sources differ', '7. What this guide does not tell you']) expect(guideText).toContain(t)
  })

  it('credits both pictures, says what is imagined and measured, and claims no licence name', () => {
    for (const w of ['Aurore Simonnet (SSU/EdEon)/LVK/URI', 'LIGO/Caltech/MIT/R. Hurt (IPAC)']) expect(guideText).toContain(w)
    expect((guideText.match(/Where the (real )?picture comes from/g) ?? []).length).toBe(2)
    expect(guideText).toContain('Imagined:')
    expect(guideText).not.toMatch(/public domain|Creative Commons|CC BY/i)
  })

  it('takes the quiz and picker numbers from the modules: the mass lost, the areas, the ratio 1.57, the press ratio 1.67, the sigma figures', () => {
    for (const w of ['4.4 sigma', '99.999 percent', 'about 237,', 'about 373,', '1.57', '1.67', '4.61 sigma']) expect(guideText).toContain(w)
    expect(guideSrc).toContain('areaPickerRows()')
    expect(guideSrc).toContain('radiatedSolar()')
    expect(guideSrc).toContain('AREA_LAW_CONFIDENCE')
  })

  it('says the paper prints no areas, and that the picker\'s areas are our arithmetic', () => {
    expect(guideText).toContain('The paper prints no areas, only the formula')
    expect(guideText).toContain('These areas are our arithmetic on its masses and spins.')
  })

  it('marks the catalogue row as not read, names a source and how it was read for every timeline row, and keeps the distance row "left unchanged"', () => {
    expect(guideText).toContain('read: search summary; not read')
    expect(guideText).toContain('read: paper (raw)')
    expect(guideText).toContain('left unchanged, pending the owner’s decision')
  })

  it('asks only questions about what would settle it, never says "proved" as a result, and never uses the owner\'s held image', () => {
    expect(guideText).toContain('No answer is predicted here')
    expect(guideText).not.toMatch(/has been proved|are proved|is proved/i)
    // the myth is quoted, and the guide's answer to it is "Not quite"
    expect(guide).toContain('This event proved Hawking’s theorem.')
    expect(guideSrc).toContain("verdict: 'Not quite'")
    expect(guideSrc).not.toContain('black holes.avif')
  })

  it('ends with what the guide does not tell you', () => {
    expect(guideText).toContain('What this guide does not tell you')
  })
})

describe('Cosmic Horizons 17 (specification 18): the paragraph on the LIGO detectors', () => {
  const para = intro.indexOf('How LIGO hears a gravitational wave.')
  const paraText = intro.slice(para, intro.indexOf('One of LIGO’s two detectors.')).replace(/<[^>]+>/g, '')

  it('sits in the introduction, before "What GW250114 was", so the detectors come before the signal', () => {
    expect(para).toBeGreaterThan(-1)
    expect(para).toBeLessThan(intro.indexOf('What GW250114 was.'))
  })

  it('says what the two observatories, the arms, the instruments and the network are, from the pages read', () => {
    for (const w of ['Hanford, Washington', 'Livingston, Louisiana', 'more than 4 kilometres (about 2 miles)', 'lasers, mirrors and extremely sensitive instruments', 'squeezes and stretches space', 'Virgo in Italy and KAGRA in Japan']) expect(paraText).toContain(w)
  })

  it('links the noise to the signal-to-noise ratio that the next paragraph explains', () => {
    expect(paraText).toContain('signal-to-noise ratio below')
    expect(intro.slice(intro.indexOf('What GW250114 was.'))).toContain('The signal-to-noise ratio is that comparison for a detector')
  })

  it('gives no size of the change, no area, direction, ratio or theorem, so neither prediction is given away (§12)', () => {
    expect(paraText).not.toMatch(/proton|\barea\b|shrink|increase|decrease|bigger|larger|1\.6|percent|theorem|Hawking|never/i)
  })
})

describe('Cosmic Horizons 17 (specification 18): the Hanford photograph and the two-detector sentence', () => {
  const t = intro.replace(/<[^>]+>/g, '')

  it('shows LIGO\'s aerial photograph before the run, right after the detectors paragraph, with LIGO\'s credit and no licence name', () => {
    expect(intro).toContain('ligo-hanford-aerial-2023-arm-length.jpg')
    expect(t.indexOf('How LIGO hears a gravitational wave.')).toBeLessThan(t.indexOf('One of LIGO’s two detectors.'))
    expect(t.indexOf('One of LIGO’s two detectors.')).toBeLessThan(t.indexOf('What GW250114 was.'))
    for (const w of ['Credit: Caltech/MIT/LIGO Lab', '4 km (2.5 miles)', 'Corner Station', 'Where the real picture comes from', 'What to look for']) expect(t).toContain(w)
    expect(t).not.toMatch(/public domain|Creative Commons|licen[cs]e:/i)
  })

  it('says why there are two detectors, in the sentence sourced from LIGO\'s detectors page', () => {
    const para = t.slice(t.indexOf('How LIGO hears a gravitational wave.'), t.indexOf('One of LIGO’s two detectors.'))
    expect(para).toContain('about 3,000 kilometres apart')
    expect(para).toContain('within about a hundredth of a second')
    expect(para).toContain('set aside the shaking that differs')
  })

  it('shows the photograph\'s caption without any area, direction, ratio or theorem (§12)', () => {
    const cap = t.slice(t.indexOf('One of LIGO’s two detectors.'), t.indexOf('What GW250114 was.'))
    expect(cap).not.toMatch(/\barea\b|shrink|increase|decrease|bigger|larger|1\.6|percent|theorem|Hawking|never/i)
  })
})
