import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { ChandraChapterPartTwo } from './ChandraChapterPartTwo'
import { DrawingShells, drawingShellsCaption, DrawingTemperature, drawingTemperatureCaption, kelvinText } from './ChandraChapterDrawings'
import { chandraNumbers, SHELLS, shellGrazingAngleDeg } from '../physics/chandraChapter'

// Render checks only (no browser): Our Eyes in Space, Chapter 2 (Chandra), build step 4: Part 2, its controls, Drawing A and Drawing B and their captions. They do not check how the page looks.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const count = (html: string, text: string) => html.split(text).length - 1

describe('Chandra chapter: Part 2 at its starting values', () => {
  const html = clean(renderToStaticMarkup(createElement(ChandraChapterPartTwo)))
  const n = chandraNumbers()

  it('has its heading and lead, says what changes, and says the guesses change neither drawing nor table', () => {
    expect(html).toContain('Part 2: Now try it yourself')
    expect(html).toContain('What we are about to do.')
    expect(html).toContain('Drawing A,')
    expect(html).toContain('Drawing B,')
    expect(html).toContain('Your guesses do not change the drawings or any table, but these settings do.')
    expect(html).toContain('These are your own trial values: they do not say that any real gas or any real mirror is like this.')
    expect(html).toContain('These are trial values. The drawings show what the rule E ≈ kT and the rule angle ≈ r ÷ 4f give for the numbers you chose.')
    expect(html).toContain('border-top:6px solid #be185d')
  })

  it('offers a temperature slider, four real-case buttons, a shell-width slider and four real-shell buttons', () => {
    expect(html).toContain('Gas temperature: 50 million kelvin')
    expect(html).toContain('aria-label="Gas temperature, from 0.1 million to 1,000 million kelvin, on a log scale"')
    for (const label of ['The Sun’s corona (2 million)', 'Cluster gas, low end (30 million)', 'Cluster gas (50 million)', 'Cluster gas, high end (100 million)']) expect(html).toContain(label)
    expect(html).toContain('Mirror shell width: 1.23 m')
    expect(html).toContain('aria-label="Mirror shell width, from 0.2 to 1.23 metres"')
    for (const s of SHELLS) expect(html).toContain(`Shell ${s.id} (${s.diameterM} m)`)
    expect(html).toContain('0.2 m (imagined)')
    expect(html).toContain('1.23 m (the outermost real shell)')
  })

  it('starts on the same gas and shell as the pictures above, with readouts from the physics module', () => {
    expect(html).toContain('data-testid="chandra-temperature-readout"')
    expect(html).toContain('gas at 50 million kelvin gives a typical photon of <strong>4.31 keV</strong>')
    expect(html).toContain('inside Chandra’s band (0.2 to 10 keV)')
    expect(html).toContain('data-testid="chandra-shell-readout"')
    expect(html).toContain(`<strong>${n.outerShellAngleDeg.toFixed(3)} degrees</strong>`)
    expect(html).toContain(`about <strong>${Math.round(n.headOnRatio)} times shallower than head-on</strong>`)
    expect(html).toContain('(the real shell 1)')
  })

  it('shows both drawings with their captions, and no white guess mark or YOUR GUESS box', () => {
    expect(count(html, '<svg')).toBe(2)
    expect(html).toContain('Drawing A. Does Chandra’s band cover gas at 50 million kelvin?')
    expect(html).toContain('How to read Drawing A.')
    expect(html).toContain('How to read Drawing B.')
    expect(html).not.toContain('YOUR GUESS')
    expect(html).not.toContain('fill="#ffffff"')
  })
})

describe('Chandra chapter: Drawing A', () => {
  const draw = (kelvin: number) => clean(renderToStaticMarkup(createElement(DrawingTemperature, { kelvin })))

  it('writes a temperature as millions of kelvin', () => {
    expect(kelvinText(50e6)).toBe('50 million kelvin')
    expect(kelvinText(1e5)).toBe('0.1 million kelvin')
    expect(kelvinText(1e9)).toBe('1000 million kelvin')
  })

  it('says whether the trial gas is inside, below or above the band, with its energy from the physics module', () => {
    expect(draw(50e6)).toContain('50 million kelvin gives 4.31 keV per photon')
    expect(draw(50e6)).toContain('inside Chandra’s band')
    expect(draw(2e6)).toContain('0.172 keV per photon')
    expect(draw(2e6)).toContain('below Chandra’s band')
    expect(draw(1e9)).toContain('above Chandra’s band')
    expect(draw(5e5)).toContain('below Chandra’s band')
  })

  it('draws the band, the two scales and the real cases, the same whatever temperature is chosen; only the pink mark moves', () => {
    const fixed = (html: string) => (html.match(/<rect[^>]*fill="#22d3ee"[^>]*>/g) ?? []).join('') + (html.match(/<polygon[^>]*fill="#94a3b8"[^>]*>/g) ?? []).join('') + (html.match(/<rect[^>]*fill="#94a3b8"[^>]*>/g) ?? []).join('')
    expect(fixed(draw(3e5))).toBe(fixed(draw(7e8)))
    const pinkX = (html: string) => html.match(/<polygon points="([\d.]+),[\d.]+ [\d.]+,[\d.]+ [\d.]+,[\d.]+ [\d.]+,[\d.]+" fill="#f472b6"/)?.[1]
    expect(pinkX(draw(3e5))).toBeDefined()
    expect(pinkX(draw(3e5))).not.toBe(pinkX(draw(7e8)))
    const html = draw(50e6)
    for (const text of ['Chandra’s band: 0.2 to 10 keV', '= 2.32 million to 116 million kelvin', 'Gas temperature, in kelvin (a log scale)', 'Photon energy, in keV', 'The Sun’s corona, 2 million kelvin:', 'Cluster gas, 30 to 100 million (the bar),']) expect(html).toContain(text)
  })

  it('has a caption that names every drawn element, works an example, gives three three-part look-fors, and says where it comes from, without a verdict', () => {
    const cap = clean(renderToStaticMarkup(drawingTemperatureCaption()))
    for (const text of ['How to read Drawing A.', 'The upper line', 'The lower line', 'The cyan band', 'The grey diamonds and the grey bar', 'The pink diamond and its YOUR TRIAL GAS box', 'Units.', 'A worked moment.', '862 eV', '0.862 keV', 'What to look for.', 'Where the real picture comes from.', 'Measured, by the Chandra X-ray Center:', 'Calculated here:', 'Imagined:', 'it is this page’s own rule of thumb']) {
      expect(cap).toContain(text)
    }
    expect(count(cap, 'Look at:')).toBe(3)
    expect(count(cap, 'What it means:')).toBe(3)
    expect(count(cap, 'Why it matters:')).toBe(3)
    expect(cap).not.toMatch(/\b(you were right|wrong|matched|correct|well done)\b/i)
  })
})

describe('Chandra chapter: Drawing B', () => {
  const draw = (widthM: number) => clean(renderToStaticMarkup(createElement(DrawingShells, { widthM })))

  it('labels each of the four real shells with its width and its angle from the physics module', () => {
    const html = draw(1.23)
    for (const s of SHELLS) expect(html).toContain(`Shell ${s.id}, ${s.diameterM} m: ${shellGrazingAngleDeg(s.id).toFixed(3)}°`)
    expect(html).toContain('The focus: where the cameras are,')
    expect(html).toContain('10.07 m from the mirrors')
    expect(html).toContain('Heights are stretched four times')
  })

  it('names a real shell for a real width and an imagined width otherwise, with the angle for that width', () => {
    expect(draw(0.99)).toContain('(the real shell 3)')
    expect(draw(0.5)).toContain('(an imagined width)')
    expect(draw(0.5)).toContain('0.5 m wide, 0.356 degrees from the surface')
    expect(draw(1.23)).toContain('1.23 m wide, 0.875 degrees from the surface')
  })

  it('keeps the four real shells where they are whatever width is chosen; only the pink shell moves', () => {
    const cyan = (html: string) => (html.match(/<line[^>]*stroke="#22d3ee"[^>]*>/g) ?? []).join('')
    expect(cyan(draw(0.3))).toBe(cyan(draw(1.1)))
    const pink = (html: string) => (html.match(/<line[^>]*stroke="#f472b6"[^>]*>/g) ?? []).join('')
    expect(pink(draw(0.3))).not.toBe(pink(draw(1.1)))
  })

  it('has a caption with every element named, a worked moment, three three-part look-fors and the source, without a verdict', () => {
    const cap = clean(renderToStaticMarkup(drawingShellsCaption()))
    for (const text of ['How to read Drawing B.', 'The cyan barrels', 'The thin cyan lines', 'The diamond at the right', 'The pink barrel and its YOUR TRIAL SHELL box', 'Units.', 'A worked moment.', '0.325 ÷ 40.28', '0.462 degrees', '0.875 degrees', 'four times its angle',
      'What to look for.', 'Stated, in NASA’s Chandra Proposers’ Observatory Guide (Table 4.1):', 'Drawn for the picture, not measured:', 'Imagined:']) {
      expect(cap).toContain(text)
    }
    expect(count(cap, 'Look at:')).toBe(3)
    expect(count(cap, 'What it means:')).toBe(3)
    expect(count(cap, 'Why it matters:')).toBe(3)
    expect(cap).not.toMatch(/\b(you were right|wrong|matched|correct|well done)\b/i)
  })
})
