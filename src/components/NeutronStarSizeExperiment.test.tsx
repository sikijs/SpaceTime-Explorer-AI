import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { NeutronStarSizeExperiment } from './NeutronStarSizeExperiment'
import { NeutronStarSizeFieldGuide } from './NeutronStarSizeFieldGuide'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')
const page = html(createElement(NeutronStarSizeExperiment))
const src = readFileSync('src/components/NeutronStarSizeExperiment.tsx', 'utf8')

describe('Cosmic Horizons 15: Start over on the first screen', () => {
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

describe('Cosmic Horizons 15: the re-audit hook, picture, dates and links', () => {
  it('opens with the hook, before "The question", and gives neither prediction\'s answer (§12)', () => {
    const hook = page.indexOf('A star heavier than the Sun, squeezed into a ball about as wide as a city.')
    expect(hook).toBeGreaterThan(-1)
    expect(hook).toBeLessThan(page.indexOf('The question.'))
    const hookText = page.slice(hook, page.indexOf('Where this stands')).replace(/<[^>]+>/g, '')
    expect(hookText).not.toMatch(/black hole|gravity|stronger|6 km|4\.1|billion|times the Earth/i)
  })

  it('uses December 2026 and never October 2026 as an "as of" date', () => {
    expect(part1).toBeGreaterThan(0)
    expect(text).not.toMatch(/as of October 2026|question stands \(October 2026\)/)
    expect(text).toContain('as of December 2026')
    expect(src).not.toContain('as of October 2026')
    expect(src).not.toContain('question stands (October 2026)')
    expect(src.match(/December 2026/g)!.length).toBeGreaterThanOrEqual(4)
  })

  it('shows the NICER photograph before the run with its credit, no licence claim and no size, gravity or black-hole comparison (§12)', () => {
    expect(intro).toContain('nicer-payload-on-the-space-station-iss057e055500.jpg')
    const t = intro.replace(/<[^>]+>/g, '')
    for (const w of ['NASA ID iss057e055500, 22 October 2018', 'External High Definition Camera 1', 'What to look for', 'Where the real picture comes from', 'It shows no neutron star']) expect(t).toContain(w)
    expect(t).not.toMatch(/public domain|licen[cs]e:|Creative Commons/i)
    const caption = t.slice(t.indexOf('The telescope that measured it.'), t.indexOf('It shows no neutron star') + 30)
    expect(caption).not.toMatch(/kilomet|km\b|gravity|black hole/i)
  })

  it('describes the links honestly: older Chandra pages marked, the red-giant page said to be about red giants, the NASA animation called an artist\'s concept', () => {
    expect(intro).toContain('an older page, from 2012')
    expect(intro).not.toContain('an older page, from 2017')
    expect(intro).toContain('It is about red giants, not neutron stars')
    expect(intro).toContain('an artist’s concept, not a')
  })

  it('keeps the papers (and the new ones) out of the introduction, and no longer calls Kasza and Wolf a preprint', () => {
    for (const id of ['2407.06789', '2609.00965', '2605.00437', '2404.04248', '2610.41846', '2602.23743', '2609.36169']) {
      expect(intro).not.toContain(id)
      expect(src).toContain(id)
    }
    expect(src).not.toContain('Kasza and Wolf (2026 preprint)')
    expect(src).toContain('published in the Journal of Subatomic Particles and Cosmology')
    expect(src).toContain('a preprint that has not yet been checked by other scientists')
  })

  it('says in the results label that the October 2026 analysis exists and that the page keeps the 2024 numbers', () => {
    expect(src).toContain('posted in October 2026, gives a smaller give-or-take, about 0.4 km')
    expect(src).toContain('this page’s numbers are the 2024 paper’s')
  })

  it('does not reveal Prediction 1 or 2 in the introduction (no gravity figure, no black-hole radius for the star)', () => {
    const t = intro.replace(/<[^>]+>/g, '')
    expect(t).not.toMatch(/1\.3 × 10|100 billion|4\.1 km|4\.13/)
  })
})

describe('Cosmic Horizons 15: the page that gives Prediction 2\'s answer is held back (§12)', () => {
  it('has the Chandra neutron-star page (which says gravity is "more than 100 billion times as great as on Earth") only after the results', () => {
    expect(intro).not.toContain('chandra.harvard.edu/xray_sources/neutron_stars.html')
    expect(src).toContain('chandra.harvard.edu/xray_sources/neutron_stars.html')
    expect(src.indexOf('chandra.harvard.edu/xray_sources/neutron_stars.html')).toBeGreaterThan(src.indexOf('The papers and pages behind these results'))
  })
})

describe('Cosmic Horizons 15: the field guide', () => {
  const guide = html(createElement(NeutronStarSizeFieldGuide))
  const guideText = guide.replace(/<[^>]+>/g, '')

  it('is not on the page before the tutor has explained, and its four pictures appear nowhere else on the page (§12)', () => {
    expect(page).not.toContain('The neutron star field guide')
    for (const f of ['nasa-svs13832-neutron-star-over-washington.jpg', 'nasa-svs13832-neutron-star-artist-concept.jpg', 'chandra-vela-pulsar-jet-2000-2002.jpg', 'nasa-nicer-night-moves-sky-map.jpg']) {
      expect(page).not.toContain(f)
      expect(guide).toContain(f)
    }
  })

  it('is wired to appear only after both the run and the tutor\'s explanation, and Start over hides it again', () => {
    expect(src).toContain('{done && explained && <NeutronStarSizeFieldGuide />}')
    expect(src).toContain('setExplained(false)')
  })

  it('has seven numbered sections', () => {
    for (const t of ['1. Pictures of the real thing', '2. Myth, fact or still a mystery?', '3. What each team found', '4. What has happened, and when', '5. How sure are we?', '6. Where the sources disagree', '7. What this guide does not tell you']) expect(guideText).toContain(t)
  })

  it('credits every picture, says what is measured and what is imagined, and claims no licence name', () => {
    for (const w of ['NASA’s Goddard Space Flight Center (visualisation by Chris Smith, USRA/GESTAR)', 'NASA SVS 13832', 'NASA/CXC/PSU/G. Pavlov et al.', 'NASA/NICER', 'NASA SVS 13214']) expect(guideText).toContain(w)
    expect((guideText.match(/Where the (real )?picture comes from/g) ?? []).length).toBe(4)
    expect((guideText.match(/Imagined:/g) ?? []).length).toBeGreaterThanOrEqual(4)
    expect(guideText).not.toMatch(/public domain|Creative Commons/i)
  })

  it('takes the quiz\'s numbers from the module: 2.7 times the black-hole radius, 2.2 to 2.3 Suns, 3.6 Suns', () => {
    expect(src.length).toBeGreaterThan(0)
    const fg = readFileSync('src/components/NeutronStarSizeFieldGuide.tsx', 'utf8')
    expect(fg).toContain('radiusRatio(NEUTRON_STAR_DATA.j0437.massSolar, NEUTRON_STAR_DATA.j0437.radiusKm)')
    expect(fg).toContain('NEUTRON_STAR_DATA.maximumMassEstimateRangeSolar[0]')
  })

  it('shows the picker\'s common band, 11.64 to 11.75 km, and says NASA\'s widths were halved', () => {
    expect(guideText).toContain('11.64 to 11.75 km')
    expect(guideText).toContain('No bar is your guess, and none is “the answer”')
  })

  it('names the source and how it was read for every timeline row, and says the 2019 and 2021 figures are widths', () => {
    expect(guideText).toContain('read: abstract')
    expect(guideText).toContain('read: page')
    expect(guideText).toContain('NASA’s 2019 and 2021 figures are widths, not radii')
  })

  it('asks only questions about what would settle it, and never says "proved"', () => {
    expect(guideText).toContain('No answer is predicted here')
    expect(guideText).not.toMatch(/has been proved|are proved|is proved/i)
  })

  it('ends with what the guide does not tell you', () => {
    expect(guideText).toContain('What this guide does not tell you')
  })
})
