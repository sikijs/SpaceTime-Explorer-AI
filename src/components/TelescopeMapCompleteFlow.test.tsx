import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { TelescopeMap } from './TelescopeMap'
import { DrawingLight, drawingLightCaption, DrawingOrbits, drawingOrbitsCaption } from './TelescopeMapPictures'
import { RomanChapterExperiment } from './RomanChapterExperiment'
import { RomanChapterTutor } from './RomanChapterTutor'
import {
  acrossNumbers,
  atL2,
  finished,
  MAP_ROWS,
  modelEarth,
  ORBIT_DISTANCES,
  rangeBars,
  shareThroughGround,
  stillWorking,
  TELESCOPE_IDS,
} from '../physics/telescopeMap'

// Build step 6 (2026-12-23): the complete-flow check for the closing recap (Chapter 9, "The Telescope Map"). All eight telescopes appear in every part; the numbers on the page equal the module's; the section appears
// only after the tutor's explanation; it has no prediction, no guess mark and no ranking; the two pointer edits to Chapter 8 are in place; no temporary note is left. Render checks only.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')
const NAMES = ['Hubble', 'Chandra', 'Planck', 'Gaia', 'TESS', 'Webb', 'Euclid', 'Roman']

describe('the telescope map: all eight, in every part', () => {
  const page = clean(renderToStaticMarkup(createElement(TelescopeMap, {})))
  const t = text(page)
  const one = text(clean(renderToStaticMarkup(createElement(DrawingLight, {}))))
  const two = text(clean(renderToStaticMarkup(createElement(DrawingOrbits, {}))))

  it('has the eight in the same launch order in the module’s lists, Drawing 1, Drawing 2 and the table', () => {
    expect(MAP_ROWS.map((r) => r.name)).toEqual(NAMES)
    expect(rangeBars().map((r) => r.name)).toEqual(NAMES)
    expect(TELESCOPE_IDS).toHaveLength(8)
    for (const [drawing, form] of [[one, (n: string) => `${n} · `], [two, (n: string) => `${n} · `]] as const) {
      let at = -1
      for (const n of NAMES) {
        const next = drawing.indexOf(form(n))
        expect(next).toBeGreaterThan(at)
        at = next
      }
    }
    let at = -1
    for (const r of MAP_ROWS) {
      const next = t.indexOf(`${r.name} (Chapter ${r.chapter})`)
      expect(next).toBeGreaterThan(at)
      at = next
    }
  })

  it('has the table’s chapters match the group’s chapter list in the app, in order', () => {
    const app = readFileSync('src/App.tsx', 'utf8')
    const titles = [...app.matchAll(/title: '([^']+)',\s*group: 'Our Eyes in Space'/g)].map((m) => m[1])
    expect(titles).toHaveLength(10) // Chapter 0, the eight telescopes and Chapter 10, the toolbox (added 2026-12-24)
    expect(titles[9].startsWith('The Toolbox:')).toBe(true)
    NAMES.forEach((n, i) => expect(titles[i + 1].startsWith(`${n}:`)).toBe(true))
    MAP_ROWS.forEach((r, i) => expect(r.chapter).toBe(i + 1))
  })

  it('puts every number in the text equal to the module’s: shares, distances, counts and the model Earth', () => {
    for (const id of TELESCOPE_IDS) expect(one).toContain(`${Math.round(shareThroughGround(id) * 100)}% of this range gets through the air`)
    for (const o of ORBIT_DISTANCES) expect(two).toContain(o.short)
    const n = acrossNumbers()
    expect(t).toContain(`${n.romanOverHubbleField.toFixed(0)} times the area`)
    expect(t).toContain(`${n.euclidFieldDeg2} square degrees (Chapter 7)`)
    const m = modelEarth()
    expect(t).toContain(`about ${m.moonM.toFixed(1)} metres away`)
    expect(t).toContain(`about ${m.l2M.toFixed(0)} metres away`)
    expect(atL2()).toHaveLength(5)
    expect(finished()).toEqual(['planck', 'gaia'])
    expect(stillWorking()).toHaveLength(6)
  })

  it('has both captions in the group’s form (what each element is, a worked moment, the three-part look-for items, where it comes from)', () => {
    for (const [name, caption] of [['Drawing 1', drawingLightCaption()], ['Drawing 2', drawingOrbitsCaption()]] as const) {
      const c = text(clean(renderToStaticMarkup(caption as never)))
      expect(c).toContain(`How to read ${name}.`)
      expect(c).toContain('A worked moment.')
      expect(c).toContain('What to look for.')
      expect((c.match(/Look at:/g) ?? []).length).toBeGreaterThanOrEqual(4)
      expect((c.match(/What it means:/g) ?? []).length).toBeGreaterThanOrEqual(4)
      expect((c.match(/Why it matters:/g) ?? []).length).toBeGreaterThanOrEqual(4)
      expect(c).toContain('Where the real picture comes from.')
    }
  })

  it('has no prediction, no guess mark, no control and no ranking or unsourced claim anywhere in it', () => {
    expect(page).not.toContain('YOUR GUESS')
    expect(page).not.toContain('Prediction')
    expect(page).not.toContain('type="range"')
    expect(page).not.toContain('<button')
    expect(t).not.toMatch(/most capable|the best|wide and deep|next great observatory|first flagship|\bwrong\b|matched/i)
    // nothing the source check marks as a gap is stated as fact
    expect(t).not.toMatch(/budget|gyroscopes (are|is)|cost of/i)
  })

  it('carries a temporary note nowhere: not on the page and not in the code', () => {
    expect(t).not.toContain('Build note')
    for (const file of ['TelescopeMap', 'TelescopeMapPictures']) expect(readFileSync(`src/components/${file}.tsx`, 'utf8')).not.toMatch(/Build note|build-note/)
  })
})

describe('the telescope map on Chapter 8’s page', () => {
  const src = readFileSync('src/components/RomanChapterExperiment.tsx', 'utf8')

  it('appears only after the tutor’s explanation, and Start over hides it again', () => {
    expect(src).toMatch(/\{explained && <TelescopeMap \/>\}/)
    expect(src).toMatch(/onExplained=\{\(\) => \{\s*setExplained\(true\)/)
    expect(src).toContain('setExplained(false)')
    const rest = clean(renderToStaticMarkup(createElement(RomanChapterExperiment, {})))
    expect(rest).not.toContain('telescope-map')
    for (const step of ['observe', 'compare', 'conceptual'] as const) {
      expect(clean(renderToStaticMarkup(createElement(RomanChapterTutor, { fieldGuess: 'f100', pixelGuess: 'p300', initialStep: step })))).not.toContain('telescope-map')
    }
  })

  it('has the pointer in the introduction and the changed “What’s next” line', () => {
    const rest = text(clean(renderToStaticMarkup(createElement(RomanChapterExperiment, {}))))
    expect(rest).toContain('One more thing. Roman is the last of the eight telescopes in this group.')
    expect(readFileSync('src/App.tsx', 'utf8')).toContain('“The Telescope Map”, below on this page, puts all eight telescopes side by side.')
  })
})
