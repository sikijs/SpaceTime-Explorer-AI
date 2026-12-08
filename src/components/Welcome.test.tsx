import { createElement, isValidElement } from 'react'
import type { ReactElement, ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Welcome } from './Welcome'
import { CASE_FILES, JOURNEY_TEASERS, journeysFor } from '../welcomeJourneys'
import { J0529_LUMINOSITY_SOLAR, MILKY_WAY_LUMINOSITY_RANGE_SOLAR } from '../physics/quasarBrightness'

// Render checks only (no browser): the approved wording is there, the journeys come from the chapter list, and nothing gives an answer away.
const GROUP_ORDER = Object.keys(JOURNEY_TEASERS)
const CHAPTERS = [
  ...['One clock', 'Two clocks'].map((title) => ({ title, group: GROUP_ORDER[0] })),
  { title: 'The Equivalence Principle', group: GROUP_ORDER[1] },
  { title: 'Ripples', group: GROUP_ORDER[2] },
  { title: 'Hubble', group: GROUP_ORDER[3] },
  { title: 'How small', group: GROUP_ORDER[4] },
  { title: 'The Interval', group: GROUP_ORDER[5] },
  { title: 'Wormhole', group: GROUP_ORDER[6] },
  { title: 'Two measurements', group: GROUP_ORDER[7] },
]
const plain = (html: string) => html.replace(/&#x27;/g, "'").replace(/<!-- -->/g, '')
const render = (chapters = CHAPTERS) => plain(renderToStaticMarkup(createElement(Welcome, { chapters, groupOrder: GROUP_ORDER, onSelectChapter: () => {} })))

describe('The Welcome page', () => {
  it('opens with the joined prologue under the banner: the Roman picture first, then the black hole', () => {
    const html = render()
    const at = (text: string) => html.indexOf(text)
    expect(html).toContain('The light in this picture left about 7,500 years ago.')
    expect(html).toContain('Carina is about 7,500 light-years away, which means its light takes about 7,500 years to reach us.')
    // the distance is explained straight after the headline, before the telescope is introduced
    expect(html.indexOf('Carina is about 7,500 light-years away')).toBeGreaterThan(html.indexOf('The light in this picture left'))
    expect(html.indexOf('Carina is about 7,500 light-years away')).toBeLessThan(html.indexOf('A new telescope took this picture'))
    expect(html).toContain('NASA&rsquo;s Roman'.replace('&rsquo;', '’'))
    expect(html).toContain('in nine hours')
    expect(html).toContain('more than a month')
    expect(html).toContain('most of this region had never been seen in high resolution before')
    expect(html).toContain('Even as you read this sentence, stars in Carina are dying.')
    expect(html).toContain('What has happened to those stars since?')
    expect(html).toContain('Somewhere in this picture, a star is dying.')
    expect(html).toContain('including how black holes form')
    expect(html).toContain('Have we ever seen one begin?')
    expect(html).toContain('That is the first thing that does not add up. It is not the last.')
    // the order: banner, the light, the quotation, the dying star, the black hole question, the case files, the cards, the explanation
    const order = ['welcome-banner', 'The light in this picture left', 'Even as you read this sentence', 'Somewhere in this picture, a star is dying.', 'Have we ever seen one begin?', 'The case files', 'Choose where to begin the investigation.', 'The goal.']
    for (let i = 1; i < order.length; i++) expect(at(order[i])).toBeGreaterThan(at(order[i - 1]))
  })

  it('the old GPS prologue and the twin case are gone', () => {
    const html = render()
    for (const text of ['The clock was set wrong on purpose.', 'engineer sets its clock', 'The twin who came back.', 'One twin flies away', 'Are they the same age?']) expect(html).not.toContain(text)
  })

  it('only one short quotation from NASA, with its source named', () => {
    const html = render()
    const prologue = html.slice(html.indexOf('mystery-prologue'), html.indexOf('The case files'))
    expect(prologue.match(/“/g) ?? []).toHaveLength(1)
    expect('Even as you read this sentence, stars in Carina are dying'.split(' ').length).toBeLessThan(15)
    expect(html).toContain('NASA’s own words')
  })

  it('has the three case files, each ending on a question and giving no result away', () => {
    const html = render()
    for (const text of ['File 1', 'The star that vanished.', 'File 2', 'Two rulers, two answers.', 'File 3', 'The monster that eats a Sun a day.']) expect(html).toContain(text)
    expect(html).toContain('In 2024, astronomers at ESO announced a quasar called J0529-4351.')
    expect(html).toContain('over 500 trillion times brighter than the Sun')
    expect(html).toContain('as bright as tens of thousands of galaxies like ours')
    expect(html).toContain('the team says it eats just over one Sun’s worth of gas every day')
    expect(html).toContain('The team that found it thinks its core collapsed into a black hole, in silence. Two other papers read the same clues as two stars that merged.')
    // Each case's closing question ends its paragraph: nothing is added after it.
    expect(html).toContain('Who is right?</p>')
    expect(html).toContain('picture of the universe?</p>')
    expect(html).toContain('What could shine like that?</p>')
    expect(html).not.toMatch(/a black hole (powers|drives|feeds) (it|the quasar)/i)
    // The cases come in the order of their file numbers.
    expect(html.indexOf('The star that vanished.')).toBeLessThan(html.indexOf('Two rulers, two answers.'))
    expect(html.indexOf('Two rulers, two answers.')).toBeLessThan(html.indexOf('The monster that eats a Sun a day.'))
  })

  it('"tens of thousands of galaxies like ours" is true of the project\'s own numbers', () => {
    const [low, high] = MILKY_WAY_LUMINOSITY_RANGE_SOLAR
    expect(J0529_LUMINOSITY_SOLAR).toBe(500e12)
    expect(J0529_LUMINOSITY_SOLAR / high).toBeGreaterThanOrEqual(10_000)
    expect(J0529_LUMINOSITY_SOLAR / low).toBeLessThan(100_000)
  })

  it('says "You are the investigator" and keeps predict-first and the tutor in that voice', () => {
    const html = render()
    expect(html).toContain('You are the investigator')
    expect(html).toContain('name your suspect: a guess, made first')
    expect(html).toContain('Guesses are never scored.')
    expect(html.indexOf('Guesses are never scored.')).toBeLessThan(html.indexOf('Only then is the evidence shown.'))
    expect(html).toContain('Then an AI tutor asks what you noticed, before it explains anything.')
  })

  it('the first draft\'s hook and question list are gone, and the goal still covers space, time and gravity', () => {
    const html = render()
    expect(html).not.toContain('Time does not pass at the same speed for everyone.')
    expect(html).not.toContain('Questions to take with you')
    expect(html).not.toContain('You will not be told the answers')
    expect(html).toContain('space, time and gravity')
    expect(html).toContain('how the universe has grown')
    expect(html).not.toContain('an intuitive understanding of relativity')
  })

  it('draws one card for each group, in the sidebar order, with its count, teaser and Start here', () => {
    const html = render()
    const journeys = journeysFor(CHAPTERS, GROUP_ORDER)
    expect(journeys).toHaveLength(8)
    const cards = html.slice(html.indexOf('Choose where to begin the investigation.'))
    let last = -1
    for (const journey of journeys) {
      const at = cards.indexOf(journey.group)
      expect(at).toBeGreaterThan(last)
      last = at
      expect(html).toContain(journey.teaser)
    }
    expect((html.match(/Start here &rarr;|Start here →/g) ?? []).length).toBe(8)
    expect(html).toContain('2 experiments')
    expect(html).toContain('1 experiment<')
    expect(html).toContain('9 experiments in 8 journeys.')
  })

  it('the counts follow the chapter list: an extra chapter changes the card and the total', () => {
    const more = [...CHAPTERS, { title: 'A new one', group: GROUP_ORDER[2] }]
    const html = render(more)
    expect(html).toContain('10 experiments in 8 journeys.')
    expect(render([])).toContain('0 experiments in 0 journeys.')
  })

  it('has the tutor, the settled-and-not paragraph, the safer sentence under the cards and the closing prompt', () => {
    const html = render()
    expect(html).toContain('predict, run, observe, explain.')
    expect(html).toContain('The AI tutor')
    expect(html).toContain('Some of this is settled and some is not.')
    expect(html).toContain('recent results')
    expect(html).not.toContain('announced this year')
    expect(html).toContain('Experiments within a journey build on each other')
    expect(html).not.toContain('each one assumes you already understand the ones before it')
    expect(html).toContain('choose a journey above, when you')
  })

  it('keeps the banner, its credit and the collapsed two-theories guide', () => {
    const html = render()
    expect(html).toContain('Image: NASA, STScI, Caltech/IPAC.')
    expect(html).toContain('https://science.nasa.gov/asset/roman/carina-nebula-complex/')
    expect(html).toContain('welcome-banner')
    expect(html).toMatch(/Einstein/)
  })

  it('gives no answer away and shows no NaN', () => {
    const html = render()
    expect(html).not.toContain('NaN')
    expect(html).not.toMatch(/\b(younger|older)\b[^<]{0,40}\b(because|is|are)\b/i)
  })

  it('each card\'s button opens the first experiment of its own group', () => {
    // Welcome uses no hooks, so it can be called as a plain function and its element tree walked.
    const opened: number[] = []
    const tree = Welcome({ chapters: CHAPTERS, groupOrder: GROUP_ORDER, onSelectChapter: (i: number) => opened.push(i) })
    const buttons: ReactElement<{ onClick?: () => void; className?: string }>[] = []
    const walk = (node: ReactNode) => {
      if (Array.isArray(node)) return node.forEach(walk)
      if (!isValidElement(node)) return
      const props = node.props as { onClick?: () => void; className?: string; children?: ReactNode }
      if (node.type === 'button' && typeof props.className === 'string' && props.className.includes('journey-card')) buttons.push(node as ReactElement<{ onClick?: () => void; className?: string }>)
      walk(props.children)
    }
    walk(tree)
    expect(buttons).toHaveLength(8)
    buttons.forEach((b) => b.props.onClick?.())
    const expected = journeysFor(CHAPTERS, GROUP_ORDER).map((j) => j.firstIndex)
    expect(opened).toEqual(expected)
    expect(new Set(opened).size).toBe(8)
  })

  it('each case file\'s button opens its own experiment, found by title', () => {
    const chapters = [...CHAPTERS, { title: CASE_FILES[2].title, group: GROUP_ORDER[4] }, { title: CASE_FILES[0].title, group: GROUP_ORDER[7] }, { title: CASE_FILES[1].title, group: GROUP_ORDER[7] }]
    const opened: Record<string, number> = {}
    const tree = Welcome({ chapters, groupOrder: GROUP_ORDER, onSelectChapter: (i: number) => void (opened.last = i) })
    const buttons: { label: string; click: () => void }[] = []
    const walk = (node: ReactNode) => {
      if (Array.isArray(node)) return node.forEach(walk)
      if (!isValidElement(node)) return
      const props = node.props as { onClick?: () => void; className?: string; children?: ReactNode; 'aria-label'?: string }
      if (node.type === 'button' && props.className === 'case-file-button' && props.onClick) buttons.push({ label: props['aria-label'] ?? '', click: props.onClick })
      walk(props.children)
    }
    walk(tree)
    expect(buttons).toHaveLength(3)
    const results = buttons.map((b) => {
      b.click()
      return opened.last
    })
    // File 1 is the star, File 2 the expansion rate, File 3 the quasar: each opens the experiment of that title.
    expect(results).toEqual([chapters.findIndex((c) => c.title === CASE_FILES[0].title), chapters.findIndex((c) => c.title === CASE_FILES[1].title), chapters.findIndex((c) => c.title === CASE_FILES[2].title)])
    expect(new Set(results).size).toBe(3)
    expect(buttons[0].label).toContain('Open file 1')
    expect(buttons[0].label).toContain(CASE_FILES[0].title)
    expect(buttons[2].label).toContain(CASE_FILES[2].title)
  })

  it('a case file whose experiment is missing shows no button rather than a wrong one', () => {
    const html = render()
    expect(html).toContain('File 1')
    expect(html).not.toContain('Open the file')
    expect(render([])).not.toContain('Open the file')
  })
})
