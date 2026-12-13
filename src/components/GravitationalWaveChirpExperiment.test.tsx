import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { GravitationalWaveChirpExperiment } from './GravitationalWaveChirpExperiment'
import { GravitationalWaveChirpFieldGuide } from './GravitationalWaveChirpFieldGuide'
import { SpiralCaption, SpiralDrawing } from './GravitationalWaveChirpPictures'
import {
  GravitationalWaveChirpHearIt,
  GravitationalWaveChirpHowRead,
  GravitationalWaveChirpLinks,
  GravitationalWaveChirpRealInspiral,
} from './GravitationalWaveChirpTutor'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')

describe('Gravitational Waves 2: the added introduction', () => {
  const page = html(createElement(GravitationalWaveChirpExperiment))

  it('has the recap, the "end of a long story" paragraph and the spiral drawing', () => {
    expect(page).toContain('What this page builds on.')
    expect(page).toContain('A real signal is only the very end of a long story.')
    expect(page).toContain('Two objects on a shrinking spiral')
  })

  it('links the NASA orbit page before the run', () => {
    expect(page).toContain('https://spaceplace.nasa.gov/orbits/en/')
  })

  it('does not say before the run that pitch or loudness rise, or which mass is quicker (§12)', () => {
    const intro = page.slice(page.indexOf('What this page builds on.'), page.indexOf('What pitch and loudness mean here.'))
    expect(intro).not.toMatch(/rise|faster|louder|stronger|sooner|quicker/i)
  })
})

describe('Gravitational Waves 2: the spiral drawing', () => {
  const drawing = html(createElement(SpiralDrawing))
  const caption = html(createElement(SpiralCaption))

  it('labels both objects, the centre and the detector, and draws nothing white', () => {
    for (const text of ['Object 1', 'Object 2', 'centre they circle', 'to the detector, very far away']) expect(drawing).toContain(text)
    expect(drawing).not.toMatch(/#fff\b|#ffffff|white/i)
  })

  it('has a caption with how to read, one look-for in three parts, and where it comes from', () => {
    expect(caption).toContain('How to read this drawing.')
    expect(caption.match(/Look at:/g)?.length).toBe(1)
    expect(caption).toContain('What it means:')
    expect(caption).toContain('Why it matters:')
    expect(caption).toContain('Imagined for explanation:')
  })
})

describe('Gravitational Waves 2: the tutor\'s new points', () => {
  it('point 6 takes its numbers from the module: 30 and 70 Suns, 0.300 against 3.000, 10 times', () => {
    const p = html(createElement(GravitationalWaveChirpHowRead))
    for (const text of ['30 Suns', '70 Suns', '0.300', '3.000', '10 times faster']) expect(p).toContain(text)
  })

  it('point 7 gives 0.2 s, 8 cycles, 35 to 150 hertz, 75 orbits and 350 km, and flags the comparison as the page\'s own', () => {
    const p = html(createElement(GravitationalWaveChirpRealInspiral))
    for (const text of ['0.2 seconds', '8 cycles', '35 to 150 hertz', '75 orbits', '350 kilometres', 'this page’s own, not the paper’s']) expect(p).toContain(text)
  })

  it('point 8 credits LIGO Lab', () => {
    expect(html(createElement(GravitationalWaveChirpHearIt))).toContain('LIGO Lab')
  })

  it('lists six links that open in a new tab', () => {
    const l = html(createElement(GravitationalWaveChirpLinks))
    expect(l.match(/<a /g)?.length).toBe(6)
    expect(l.match(/target="_blank"/g)?.length).toBe(6)
  })
})

describe('Gravitational Waves 2: Start over on the first screen', () => {
  const page = html(createElement(GravitationalWaveChirpExperiment))

  it('shows a Start over button from the start, greyed out because there is nothing to clear', () => {
    expect(page).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })

  it('has no "Change prediction" button and no lock note before the first Run', () => {
    expect(page).not.toContain('Change prediction')
    expect(page).not.toContain('Your prediction is locked')
  })
})

describe('Gravitational Waves 2 field guide (Step 10)', () => {
  const guide = () => html(createElement(GravitationalWaveChirpFieldGuide))

  it('has its heading and all eight sections', () => {
    const h = guide()
    expect(h).toContain('The chirp field guide')
    for (const title of [
      'Myth, fact or still a mystery?',
      'The rule behind “heavier means a shorter chirp”, with a picture',
      'A check on GW150914',
      'A check on GW170817, the neutron stars',
      'Chirps from space: LISA',
      'A timeline',
      'How sure are we?',
      'Where the sources differ, and what this guide does not tell you',
    ]) {
      expect(h).toContain(title)
    }
  })

  it('draws the log-log graph with both curves labelled, published marks, and a caption with the three-part look-for items', () => {
    const h = guide()
    for (const label of ['GW170817: two neutron stars', 'GW150914: two black holes', 'published: 0.2 s, 35 Hz', 'published: about 100 s, about 24 Hz', 'Both axes are logarithmic']) expect(h).toContain(label)
    for (const x of ['How to read this graph.', 'A worked moment.', 'Look at:', 'What it means:', 'Why it matters:', 'Where the real picture comes from.']) expect(h).toContain(x)
    expect(h).toContain('<polyline')
    expect(h).not.toContain('NaN')
  })

  it('works the checks: 0.17 s and 8.7 cycles for GW150914; 1.19 Suns, 24 hertz and 101 seconds for GW170817; the factor of about 217', () => {
    const h = guide()
    for (const x of ['0.17 seconds', '8.7 wave cycles', 'about 1.19 Suns', '24 hertz', '101 seconds', 'about 217 times']) expect(h).toContain(x)
    expect(h).toContain('a calculation made on this page')
    expect(h).toContain('This page’s own simulation does not use it')
  })

  it('states the sources’ numbers: two-tenths of a second, over 100 seconds, 12 orbits, 1.17 to 1.60, 40 megaparsecs, 1.7 seconds, 2.5 million km, 2035, 196', () => {
    const h = guide()
    for (const x of ['two-tenths of a second', 'for over 100 seconds', 'about 12 orbits every second', '1.17 and 1.60', '40 megaparsecs', '1.7 seconds', '2.5 million km', '~2035', '25 January 2024', 'about 196 times']) expect(h).toContain(x)
  })

  it('claims no numeric LIGO or LISA band and no month-or-year signals, and shows no copied image', () => {
    const h = guide()
    expect(h).toContain('no numeric frequency band')
    expect(h).not.toContain('months or years signals')
    expect(h).not.toContain('<img')
  })

  it('has four links that open in a new tab, none repeated from the page’s own lists', () => {
    const h = guide()
    expect((h.match(/target="_blank"/g) ?? []).length).toBe(4)
    expect(h).toContain('GW170817BNS')
    expect(h).not.toContain('gw-sources')
    expect(h).not.toContain('arxiv.org')
  })

  it('does not appear in the page before the tutor has explained', () => {
    expect(html(createElement(GravitationalWaveChirpExperiment))).not.toContain('The chirp field guide')
  })
})
