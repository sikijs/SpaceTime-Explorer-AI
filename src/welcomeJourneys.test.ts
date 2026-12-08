import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { CASE_FILES, JOURNEY_TEASERS, caseFileStartsFor, journeyTotals, journeysFor } from './welcomeJourneys'

// The sidebar's real group order, as in App.tsx's groupOrder.
const GROUP_ORDER = [
  'Relativity of Time and Motion',
  'Gravity and Curved Spacetime',
  'Gravitational Waves',
  'Cosmology',
  'Black Holes and Strong Gravity',
  'Spacetime Geometry: What Is Real, What Is Seen',
  'Evidence and Imagination: What Has Been Tested, What Has Not',
  'Cosmic Horizons',
]

// A chapter list in which the groups are interleaved and out of the sidebar's order, as the real list is (Cosmic Horizons and others were appended later).
const CHAPTERS = [
  { title: 'One clock', group: 'Relativity of Time and Motion' },
  { title: 'Two measurements', group: 'Cosmic Horizons' },
  { title: 'The Equivalence Principle', group: 'Gravity and Curved Spacetime' },
  { title: 'Two clocks', group: 'Relativity of Time and Motion' },
  { title: 'Ripples', group: 'Gravitational Waves' },
  { title: 'Does gravity change time?', group: 'Gravity and Curved Spacetime' },
  { title: 'The Interval', group: 'Spacetime Geometry: What Is Real, What Is Seen' },
  { title: 'Mystery', group: 'A group the page does not know' },
]

describe('Welcome journeys', () => {
  it('lists the groups in the sidebar order, not the chapter list order', () => {
    const groups = journeysFor(CHAPTERS, GROUP_ORDER).map((j) => j.group)
    expect(groups).toEqual([
      'Relativity of Time and Motion',
      'Gravity and Curved Spacetime',
      'Gravitational Waves',
      'Spacetime Geometry: What Is Real, What Is Seen',
      'Cosmic Horizons',
    ])
  })

  it('counts each group\'s experiments', () => {
    const byGroup = Object.fromEntries(journeysFor(CHAPTERS, GROUP_ORDER).map((j) => [j.group, j.count]))
    expect(byGroup['Relativity of Time and Motion']).toBe(2)
    expect(byGroup['Gravity and Curved Spacetime']).toBe(2)
    expect(byGroup['Gravitational Waves']).toBe(1)
    expect(byGroup['Cosmic Horizons']).toBe(1)
  })

  it('"Start here" points at the lowest chapter index of the group, and names it', () => {
    const j = Object.fromEntries(journeysFor(CHAPTERS, GROUP_ORDER).map((x) => [x.group, x]))
    expect(j['Relativity of Time and Motion'].firstIndex).toBe(0)
    expect(j['Relativity of Time and Motion'].firstTitle).toBe('One clock')
    expect(j['Gravity and Curved Spacetime'].firstIndex).toBe(2)
    expect(j['Gravity and Curved Spacetime'].firstTitle).toBe('The Equivalence Principle')
    expect(j['Cosmic Horizons'].firstIndex).toBe(1)
    for (const x of Object.values(j)) expect(CHAPTERS[x.firstIndex].group).toBe(x.group)
  })

  it('leaves out a group with no chapters and a chapter whose group is not in the order', () => {
    const journeys = journeysFor(CHAPTERS, GROUP_ORDER)
    expect(journeys.find((j) => j.group === 'Cosmology')).toBeUndefined()
    expect(journeys.find((j) => j.group === 'A group the page does not know')).toBeUndefined()
    expect(journeyTotals(journeys)).toEqual({ experiments: 7, journeys: 5 })
  })

  it('gives an empty teaser to a group with none, rather than inventing one', () => {
    const journeys = journeysFor([{ title: 'x', group: 'New group' }], ['New group'])
    expect(journeys).toEqual([{ group: 'New group', count: 1, firstIndex: 0, firstTitle: 'x', teaser: '' }])
  })

  it('handles an empty chapter list', () => {
    expect(journeysFor([], GROUP_ORDER)).toEqual([])
    expect(journeyTotals([])).toEqual({ experiments: 0, journeys: 0 })
  })

  it('every one of the eight real groups has a teaser, and each is a question that gives no result away', () => {
    expect(Object.keys(JOURNEY_TEASERS).sort()).toEqual([...GROUP_ORDER].sort())
    for (const group of GROUP_ORDER) {
      const teaser = JOURNEY_TEASERS[group]
      expect(teaser.length).toBeGreaterThan(15)
      expect(teaser.endsWith('?')).toBe(true)
      expect(teaser).not.toMatch(/\b(yes|no|because|is slower|is faster|younger|older)\b/i)
    }
  })

  it('is deterministic and does not change its input', () => {
    const copy = JSON.parse(JSON.stringify(CHAPTERS))
    expect(journeysFor(CHAPTERS, GROUP_ORDER)).toEqual(journeysFor(CHAPTERS, GROUP_ORDER))
    expect(CHAPTERS).toEqual(copy)
  })

  it('each case file opens its own experiment, found by its exact title, wherever it is in the list', () => {
    const chapters = [
      { title: 'One clock', group: 'Relativity of Time and Motion' },
      { title: CASE_FILES[2].title, group: 'Black Holes and Strong Gravity' },
      { title: 'Something else', group: 'Cosmic Horizons' },
      { title: CASE_FILES[0].title, group: 'Cosmic Horizons' },
      { title: CASE_FILES[1].title, group: 'Cosmic Horizons' },
    ]
    const starts = caseFileStartsFor(chapters)
    expect(starts.map((s) => s.id)).toEqual(['star', 'expansion', 'quasar'])
    const byId = Object.fromEntries(starts.map((s) => [s.id, s]))
    expect(byId.star).toMatchObject({ index: 3, group: 'Cosmic Horizons' })
    expect(byId.expansion).toMatchObject({ index: 4, group: 'Cosmic Horizons' })
    expect(byId.quasar).toMatchObject({ index: 1, group: 'Black Holes and Strong Gravity' })
    for (const s of starts) expect(chapters[s.index].title).toBe(s.title)
  })

  it('a case file whose experiment is not in the list is left out, never pointed at a different experiment', () => {
    const chapters = [{ title: 'One clock', group: 'Relativity of Time and Motion' }, { title: CASE_FILES[1].title, group: 'Cosmic Horizons' }]
    expect(caseFileStartsFor(chapters).map((s) => s.id)).toEqual(['expansion'])
    expect(caseFileStartsFor([])).toEqual([])
  })

  it('only an exact title matches: a near title opens nothing', () => {
    const near = [{ title: CASE_FILES[1].title + ' (draft)', group: 'Cosmic Horizons' }, { title: CASE_FILES[1].title.toLowerCase(), group: 'Cosmic Horizons' }]
    expect(caseFileStartsFor(near)).toEqual([])
  })

  it('there are exactly three case files, with distinct ids and titles', () => {
    expect(CASE_FILES).toHaveLength(3)
    expect(new Set(CASE_FILES.map((f) => f.id)).size).toBe(3)
    expect(new Set(CASE_FILES.map((f) => f.title)).size).toBe(3)
  })

  it('every case file title is a real experiment title in App.tsx\'s chapter list', () => {
    const app = readFileSync(new URL('./App.tsx', import.meta.url), 'utf8')
    for (const file of CASE_FILES) expect(app).toContain(`title: '${file.title}',`)
  })
})
