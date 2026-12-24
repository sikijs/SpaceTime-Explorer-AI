import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { ToolboxChapter } from './ToolboxChapter'
import { WhyGoToSpaceExperiment } from './WhyGoToSpaceExperiment'
import { TelescopeMap } from './TelescopeMap'
import { FAMILIES, NOT_USED_BY_THE_EIGHT, OPEN_ITEMS, SOURCES, TECHNIQUES, TELESCOPE_IDS, chapterOf, telescopesFor, usageGrid } from '../physics/techniqueToolbox'
import { MAP_ROWS } from '../physics/telescopeMap'

// Complete-flow check (no browser) for Chapter 10, "The Toolbox", build step 8: the whole page against the module, from the introduction to the closing note,
// and the two pointers on Chapters 0 and 9. A browser check was done separately (see the specification's notes).
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&')
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')
const BANNED = /\b(best|most capable|greatest|unique|unmatched|leading|first-class|world-class)\b/i

const raw = renderToStaticMarkup(createElement(ToolboxChapter, {}))
const html = clean(raw)
const t = text(html)

/** The HTML of one card, from its opening tag to the next card or family heading. */
function cardHtml(id: string): string {
  const start = html.indexOf(`data-testid="card-${id}"`)
  expect(start, id).toBeGreaterThan(-1)
  const rest = html.slice(start + 10)
  const next = rest.search(/data-testid="card-|<h4 |data-testid="toolbox-what-this-page-is"/)
  return next === -1 ? rest : rest.slice(0, next)
}

describe('Chapter 10, the toolbox: the whole page against the module', () => {
  it('has a card for every technique, in the order of the module', () => {
    const order = TECHNIQUES.map((x) => html.indexOf(`data-testid="card-${x.id}"`))
    for (const i of order) expect(i).toBeGreaterThan(-1)
    expect([...order].sort((a, b) => a - b)).toEqual(order)
  })

  it('puts the cards in the family headings in the module\'s order of families', () => {
    const heads = FAMILIES.map((f) => html.indexOf(`id="toolbox-${f.id}"`))
    for (const h of heads) expect(h).toBeGreaterThan(-1)
    expect([...heads].sort((a, b) => a - b)).toEqual(heads)
    for (const tech of TECHNIQUES) {
      const fam = FAMILIES.findIndex((f) => f.id === tech.family)
      const at = html.indexOf(`data-testid="card-${tech.id}"`)
      const from = heads[fam]
      const to = fam + 1 < heads.length ? heads[fam + 1] : html.length
      expect(at, tech.id).toBeGreaterThan(from)
      expect(at, tech.id).toBeLessThan(to)
    }
  })

  it('gives every named card a "Used by" line that matches the module exactly, with planned uses marked', () => {
    for (const tech of TECHNIQUES.filter((x) => !x.overview)) {
      const card = text(cardHtml(tech.id))
      const line = card.slice(card.indexOf('Used by:'), card.indexOf('Used by:') + 400).split('Why it matters')[0]
      const named = telescopesFor(tech.id)
      for (const tel of TELESCOPE_IDS) {
        const row = MAP_ROWS.find((r) => r.id === tel)!
        const use = tech.uses.find((u) => u.telescope === tel)
        if (named.includes(tel)) {
          expect(line, `${tech.id}: ${row.name}`).toContain(`${row.name} (Chapter ${chapterOf(tel)}${use!.stage === 'planned' ? ', planned' : ''})`)
        } else {
          expect(line, `${tech.id}: ${row.name} should be absent`).not.toContain(`${row.name} (`)
        }
      }
    }
  })

  it('gives every card its parts: what it is, a daily-life picture, how it works, why it matters (except the overview) and a "Want to know more?" line', () => {
    for (const tech of TECHNIQUES) {
      const card = text(cardHtml(tech.id))
      expect(card, tech.id).toContain('What it is.')
      expect(card, tech.id).toContain('A daily-life picture.')
      expect(card, tech.id).toContain('How it works.')
      expect(card, tech.id).toContain('Want to know more?')
      if (!tech.overview) expect(card, tech.id).toContain('Why it matters.')
    }
  })

  it('gives every card at least one link, every link to a page that was read, and every grid link to a card that exists', () => {
    const known = new Set(Object.values(SOURCES).map((s) => s.url))
    const anchors = [...html.matchAll(/<a [^>]*href="(https?:[^"]+)"[^>]*>/g)].map((m) => m[1])
    expect(anchors.length).toBeGreaterThan(100)
    for (const a of anchors) expect(known.has(a), a).toBe(true)
    for (const m of html.matchAll(/href="#(tb-[^"]+)"/g)) expect(html, m[1]).toContain(`id="${m[1]}"`)
  })

  it('has a grid that agrees with the module and with the cards, row by row', () => {
    const grid = usageGrid()
    expect(grid).toHaveLength(50)
    for (const row of grid) {
      const planned = row.marks.filter((m) => m === 'planned').length
      const used = row.marks.filter((m) => m === 'used').length
      expect(used + planned, row.id).toBe(telescopesFor(row.id).length)
      expect(html).toContain(`href="#tb-${row.id}"`)
    }
  })

  it('numbers its drawings from 1 to 24 in order, each with a "How to read" caption', () => {
    const seen = [...html.matchAll(/How to read Drawing (\d+)\./g)].map((m) => Number(m[1]))
    expect(seen).toEqual(Array.from({ length: 24 }, (_, i) => i + 1))
    expect(html.split('role="img"').length - 1).toBe(24)
  })

  it('does not show anything that the source check left out', () => {
    for (const phrase of ['Refsdal', 'continuous-clocking', 'continuous clocking', 'difference imaging', 'photometric redshifts', 'redshift-space distortions for Euclid', 'IXPE', 'drizzl']) {
      expect(t, phrase).not.toContain(phrase)
    }
    expect(t).not.toMatch(/radial[- ]velocity (method|planet)/i)
    expect(OPEN_ITEMS.length).toBeGreaterThan(10)
    expect(NOT_USED_BY_THE_EIGHT.filter((n) => n.source !== null).map((n) => n.id)).toEqual(['starshade'])
    expect(t).toContain('None of the eight telescopes uses one')
  })

  it('never lists Chandra under a lensing technique, Webb under the distance ladder, or Euclid or Roman under redshift', () => {
    for (const id of ['strong-lensing', 'weak-lensing', 'microlensing', 'time-delays']) expect(text(cardHtml(id))).not.toMatch(/Used by:[^.]*Chandra/)
    expect(text(cardHtml('standard-candles'))).not.toMatch(/Used by:[^.]*Webb/)
    expect(text(cardHtml('redshift'))).not.toMatch(/Used by:[^.]*(Euclid|Roman)/)
  })

  it('keeps every correction from the source check in the text', () => {
    for (const phrase of ['3,760,032', '381', '445', '363 events', '1,360', 'about 15,000 strong-lens candidates', 'about 500 lenses', 'so it is a candidate and not yet a confirmed planet', 'seven small hexagonal holes', 'up to 100 individual objects', 'up to 200 targets at once', 'do not use the word “slitless”', 'That is an expectation, not a count of planets found', '~ 2000 deg2', 'above 5,000', 'The page uses the future tense', 'No page read says whether alerts continued', 'This card gives no count of the clusters Planck found', 'it does not describe how the mirror was lined up in orbit', 'Chandra does not make the lensing map itself']) {
      expect(t, phrase).toContain(phrase)
    }
  })

  it('has no ranking word anywhere, no white in the drawings and no prediction, run button or tutor', () => {
    expect(t).not.toMatch(BANNED)
    expect(raw.toLowerCase()).not.toMatch(/fill="#fff"|fill="#ffffff"|stroke="#fff"|stroke="#ffffff"|fill="white"|stroke="white"/)
    expect(t).not.toMatch(/\bRun\b/)
    expect(t).not.toMatch(/YOUR GUESS|Your guess|Start over/)
  })

  it('opens with the introduction, then the Words box and the links, then the grid, the twelve families and the closing note', () => {
    const at = (s: string) => html.indexOf(s)
    const order = [at('The Toolbox: How the Eight Telescopes Look'), at('data-testid="words-box"'), at('data-testid="toolbox-links"'), at('id="toolbox-grid"'), at('id="toolbox-lensing"'), at('id="toolbox-craft"'), at('data-testid="toolbox-what-this-page-is"')]
    for (const i of order) expect(i).toBeGreaterThan(-1)
    expect([...order].sort((a, b) => a - b)).toEqual(order)
  })
})

describe('the two pointers, and the chapter\'s place in the app', () => {
  it('has the pointer in Chapter 0\'s introduction, before Part 1, and it gives no answer', () => {
    const page = clean(renderToStaticMarkup(createElement(WhyGoToSpaceExperiment, {})))
    const intro = page.slice(0, page.indexOf('Part 1: Predict, then watch'))
    expect(intro).toContain('data-testid="toolbox-pointer"')
    expect(text(intro)).toContain('in the last chapter of this group, “The Toolbox”')
    expect(text(intro)).not.toMatch(BANNED)
  })

  it('has the pointer at the end of Chapter 9\'s map, and the app\'s "What\'s next" for Roman keeps its old sentence and adds one', () => {
    const map = clean(renderToStaticMarkup(createElement(TelescopeMap, {})))
    expect(map).toContain('data-testid="toolbox-pointer-map"')
    expect(text(map)).toContain('is in the next chapter, “The Toolbox”')
    const app = readFileSync('src/App.tsx', 'utf8')
    expect(app).toContain('“The Telescope Map”, below on this page, puts all eight telescopes side by side. The next chapter, “The Toolbox”, explains the techniques that they use.')
  })

  it('puts the toolbox last in the group, after Roman, with no summary and no tutor', () => {
    const app = readFileSync('src/App.tsx', 'utf8')
    const titles = [...app.matchAll(/title: '([^']+)',\s*group: 'Our Eyes in Space'/g)].map((m) => m[1])
    expect(titles).toHaveLength(10)
    expect(titles[8].startsWith('Roman:')).toBe(true)
    expect(titles[9].startsWith('The Toolbox:')).toBe(true)
    expect(app).toMatch(/Component: ToolboxChapter,\s*learned: '',\s*next: '',/)
  })
})
