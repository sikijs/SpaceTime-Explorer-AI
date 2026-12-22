import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { PlanckChapterPartTwo, TRIAL_START } from './PlanckChapterPartTwo'
import { DrawingCurves, drawingCurvesCaption, DrawingGlow, drawingGlowCaption } from './PlanckChapterDrawings'
import { COOLING_STAGES, GLOW_JUMPS } from '../physics/planckChapter'

// Render checks only (no browser): Our Eyes in Space, Chapter 3 (Planck), build step 4: Part 2, the controls and the two drawings with their captions.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const count = (html: string, text: string) => html.split(text).length - 1
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')
const curves = (html: string) => [...html.matchAll(/<path d="([^"]*)"/g)].map((m) => m[1])

describe('Planck chapter, Part 2 at its starting values', () => {
  const html = clean(renderToStaticMarkup(createElement(PlanckChapterPartTwo, {})))
  const t = text(html)

  it('has its pink heading, its lead naming the two drawings, and the note that guesses change nothing here but the settings do', () => {
    expect(html).toContain('data-testid="planck-part-two"')
    expect(html).toContain('border-top:6px solid #be185d')
    expect(t).toContain('Part 2: Now try it yourself')
    expect(t).toContain('What we are about to do.')
    expect(t).toContain('Drawing A, which shows the wavelength at which your glow is brightest')
    expect(t).toContain('Drawing B, which shows the glow of a body at the detector temperature you chose')
    expect(t).toContain('Your guesses do not change the drawings or any table, but these settings do.')
    expect(t).toContain('These are trial values.')
  })

  it('has two log sliders and a jump button for every real case', () => {
    expect(html).toContain('aria-label="Glow temperature, from 0.1 to 10,000 kelvin, on a log scale"')
    expect(html).toContain('aria-label="Detector temperature, from 0.05 to 300 kelvin, on a log scale"')
    for (const j of GLOW_JUMPS) expect(t).toContain(`${j.label} (`)
    for (const s of COOLING_STAGES) expect(t).toContain(`${s.short} (`)
    expect(count(html, 'type="range"')).toBe(2)
  })

  it('starts on the same glow and detector as the pictures, with the first jump button of each group selected', () => {
    expect(t).toContain('Glow temperature: 2.725 K')
    expect(t).toContain('Detector temperature: 0.1 K')
    expect(TRIAL_START.glowJump).toBe('afterglow')
    expect(TRIAL_START.stage).toBe('hfi')
    expect(count(html, 'is-selected')).toBe(2)
  })

  it('reads out the glow (1.06 mm, 282 GHz, inside HFI’s range) and the detector’s own glow (essentially nothing, 27.3 times colder)', () => {
    const glow = text(html.slice(html.indexOf('data-testid="planck-glow-readout"')))
    expect(glow).toContain('1.06 mm')
    expect(glow).toContain('282 GHz')
    expect(glow).toContain('inside HFI’s range')
    const det = text(html.slice(html.indexOf('data-testid="planck-detector-readout"')))
    expect(det).toContain('× 10⁻⁵⁷ times the sky’s glow')
    expect(det).toContain('27.3 times colder than the sky')
  })

  it('carries no white guess mark and no "YOUR GUESS" anywhere', () => {
    expect(html).not.toContain('YOUR GUESS')
    expect(html).not.toContain('#ffffff')
  })
})

describe('Planck chapter, Part 2 follows the settings', () => {
  it('moves the pink trial glow with the temperature and leaves the cyan afterglow where it is', () => {
    const at = (k: number) => clean(renderToStaticMarkup(createElement(DrawingGlow, { kelvin: k })))
    const a = at(2.725)
    const b = at(310)
    const c = at(3000)
    expect(b).toContain('YOUR TRIAL GLOW: 310 K')
    expect(b).toContain('brightest at 9.35 µm')
    expect(b).toContain('shorter than any wave Planck’s instruments look at')
    expect(c).toContain('brightest at 0.966 µm')
    const box = (h: string) => /<rect x="([\d.]+)" y="60"/.exec(h)![1]
    expect(new Set([box(a), box(b), box(c)]).size).toBe(3)
    const cyan = (h: string) => h.slice(h.indexOf('The sky’s afterglow:'), h.indexOf('The sky’s afterglow:') + 80)
    expect(cyan(a)).toBe(cyan(b))
    expect(cyan(b)).toBe(cyan(c))
  })

  it('says where a hot glow and a cold glow fall against the two instruments', () => {
    const at = (k: number) => clean(renderToStaticMarkup(createElement(DrawingGlow, { kelvin: k })))
    expect(at(2.725)).toContain('inside HFI’s range')
    expect(at(0.5)).toContain('inside LFI’s range')
    expect(at(0.1)).toContain('longer than any wave Planck’s instruments look at')
  })

  it('draws two curves, the pink one following the detector temperature and the cyan one fixed, and says what a 300 K body does', () => {
    const at = (k: number) => clean(renderToStaticMarkup(createElement(DrawingCurves, { kelvin: k })))
    const hot = at(300)
    const warm = at(20)
    const cold = at(0.1)
    expect(curves(hot)).toHaveLength(2)
    expect(curves(hot)[0]).toBe(curves(warm)[0])
    expect(curves(warm)[0]).toBe(curves(cold)[0])
    expect(new Set([curves(hot)[1], curves(warm)[1], curves(cold)[1]]).size).toBe(3)
    expect(text(hot)).toContain('your body glows 3,085 times the sky’s glow')
    expect(text(warm)).toContain('147 times the sky’s glow')
    expect(cold).toContain('Off the bottom of the chart')
    expect(hot).not.toContain('Off the bottom of the chart')
  })
})

describe('Planck chapter, Part 2 captions', () => {
  const a = text(clean(renderToStaticMarkup(drawingGlowCaption() as never)))
  const b = text(clean(renderToStaticMarkup(drawingCurvesCaption() as never)))
  it('name every element, work an example, give three-part look-fors and a "Where the real picture comes from" line that separates stated, measured, calculated and imagined', () => {
    for (const c of [a, b]) {
      for (const s of ['How to read Drawing', 'A worked moment.', 'What to look for.', 'Look at', 'What it means', 'Why it matters', 'Where the real picture comes from.', 'Calculated here:', 'Imagined for the question:', 'Units']) expect(c).toContain(s)
      expect(c).toContain('There is no white in this drawing')
      expect(c).not.toMatch(/\b(matched|correct|wrong)\b/i)
    }
    expect(a).toContain('2.898 × 10⁻³ ÷ 310 = 9.35 µm')
    expect(b).toContain('about 147')
    expect(b).toContain('it does not explain why exactly 0.1 K was needed')
    expect(b).toContain('not a model of Planck’s real detectors')
  })
})
