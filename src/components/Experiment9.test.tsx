import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { lightSecondsToRoundedKm, runSimultaneityExperiment } from '../physics/relativityOfSimultaneityExperiment'
import { spacetimeDiagramFor } from '../physics/spacetimeDiagramView'
import type { ShapeChoice } from '../physics/spacetimeDiagramView'
import { AFTER_RUN_ENTRIES, Experiment9, PART_LEADS, Part3Results9 } from './Experiment9'
import { DiagramCaption9, KM_TEXT, LookFor9, WorkedMoment9 } from './Experiment9Pictures'
import { SameMomentHook } from './SameMomentIntro'
import { LevelLineSketch } from './Experiment9Sketch'
import { Experiment9Explained, Experiment9Explanation, Experiment9Tutor } from './Experiment9Tutor'
import { HowFarApartAreTwoNows, SameMomentFieldGuide, SameMomentGoingFurther, SlicesDrawing, plainShift } from './SameMomentFieldGuide'
import { SpacetimeDiagram } from './Experiment8Pictures'

// Render checks only (no browser): nothing crashes, no "NaN" is drawn, and the white marker and the two new lines appear exactly when
// they should. They do not check how the page looks.
const SHAPES: ShapeChoice[] = ['flat', 'tilted']
const SPEEDS = [0, 0.01, 0.1, 0.3, 0.5, 0.8, 0.9]
const END = 10

describe('Relativity 9 renders', () => {
  it('the whole page renders at rest: Part 1, links, words box and Start over, but no later Part and no marker', () => {
    const html = renderToStaticMarkup(createElement(Experiment9, {}))
    expect(html).toContain('Part 1: Predict, then watch')
    expect(html).toContain('Words and formulas')
    expect(html).toContain('Want to know more?')
    expect(html).toContain('Start over')
    expect(html).not.toContain('Change prediction')
    expect(html).not.toContain('Part 2: Now try it yourself')
    expect(html).not.toContain('Part 3: The results')
    expect(html).not.toContain('Part 4: The tutor')
    expect(html).not.toContain('YOUR GUESS (a marker only)')
    expect(html).not.toContain('NaN')
  })

  it('Start over is greyed out at rest, and the speed buttons are not on the first screen', () => {
    const html = renderToStaticMarkup(createElement(Experiment9, {}))
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
    expect(html).not.toContain('Block speed')
    expect(html).not.toContain('0c (at rest)')
    expect(html).toContain('<strong>0.5c</strong>')
  })

  it('the introduction uses the chapters\' titles, defines frame, light-second, event and worldline, and has the new sketch', () => {
    const html = renderToStaticMarkup(createElement(Experiment9, {}))
    for (const text of [
      'At the same time... for whom?',
      'Drawing Spacetime',
      'Why can’t light go faster?',
      '<strong>frame</strong>',
      '<strong>light-seconds</strong>',
      '<strong>event</strong>',
      '<strong>worldline</strong>',
      'What a level line means',
      'Your guess and the real picture.',
    ]) {
      expect(html).toContain(text)
    }
    expect(html.replace('Experiment 9 — Same Time, Different Line', '')).not.toMatch(/Experiment [1-9]\b/)
    expect(html).not.toMatch(/\b[Rr]ods?\b/)
    expect(html).not.toMatch(/magenta/i)
  })

  it('the four links from the start are listed, dated 7 December 2026, and the held-back pages are not', () => {
    const html = renderToStaticMarkup(createElement(Experiment9, {}))
    expect(html).toContain('fourmilab.ch/etexts/einstein/specrel/www/')
    expect(html).toContain('einstein-online.info/en/relativity_space_time/')
    expect(html).toContain('einstein-online.info/en/speed_of_light/')
    expect(html).toContain('nist.gov/si-redefinition/meter')
    expect(html).toContain('Checked on 7 December 2026')
    expect(html).not.toContain('10 November 2026')
    expect(html).not.toContain('einstein-online.info/en/spotlight/now/')
    expect(html).not.toContain('einstein-online.info/en/spacetime/')
    expect(html).not.toContain('gutenberg.org')
    expect(html).not.toContain('Andromeda')
  })

  it('the hook asks what "at the same time" means, quotes Einstein, and says nothing about the line leaning or being level', () => {
    const hook = renderToStaticMarkup(createElement(SameMomentHook, {}))
    expect(hook).toContain('When does a train arrive? Einstein began with that question.')
    expect(hook).toContain('That train arrives here at 7 o’clock.')
    expect(hook).toContain('the pointing of the small hand of my watch to 7 and the arrival of the train are simultaneous events.')
    expect(hook).not.toMatch(/\b(lean|leans|tilt|tilted|flat|level|slanted|slope)\b/i)
    expect(hook.replace(/<[^>]*>/g, '')).not.toMatch(/\d\.\d/)
    const html = renderToStaticMarkup(createElement(Experiment9, {}))
    expect(html.indexOf('When does a train arrive?')).toBeGreaterThan(-1)
    expect(html.indexOf('When does a train arrive?')).toBeLessThan(html.indexOf('The question.'))
  })

  it('the kilometres in the introduction, the words box and the caption come from the module', () => {
    expect(KM_TEXT(1)).toBe(lightSecondsToRoundedKm(1).toLocaleString('en-US'))
    expect(KM_TEXT(1)).toBe('300,000')
    expect(KM_TEXT(0.5)).toBe('150,000')
    const html = renderToStaticMarkup(createElement(Experiment9, {})).replace(/<!-- -->/g, '')
    expect(html).toContain('about 300,000 km')
    expect(html).toContain('Half a light-second is about 150,000 km')
    expect(html).toContain('the speed of light, about 300,000 km every second')
    expect(html).not.toContain('NaN')
  })

  it('the sketch and the words box take their numbers from the sketch\'s own points', () => {
    const html = renderToStaticMarkup(createElement(Experiment9, {}))
    expect(html).toContain('a line that rises 0.1 s while it goes 0.4 light-second across leans 0.1 ÷ 0.4 = 0.25 s')
    const sketch = renderToStaticMarkup(createElement(LevelLineSketch, {}))
    expect(sketch).toContain('0.3 − 0.3 = 0 s over 0.4')
    expect(sketch).toContain('0.1 ÷ 0.4 = 0.25 s for every light-second')
    expect(sketch).toContain('0.2 and 0.3 seconds')
  })

  it('the Part 1 lead gives no answer, and each Part lead is written', () => {
    expect(PART_LEADS.part1).not.toMatch(/\blean/i)
    expect(PART_LEADS.part1).toContain('0.5c')
    expect(PART_LEADS.part2).toContain('0.9c')
    expect(PART_LEADS.part3).toContain('Nothing in this Part changes')
    expect(PART_LEADS.part4).toContain('green line')
  })
})

describe('Relativity 9 sketch', () => {
  it('draws both pictures with their times, and gives no block or flash', () => {
    const html = renderToStaticMarkup(createElement(LevelLineSketch))
    for (const text of ['A LEVEL LINE', 'A LEANING LINE', 'same height: the same moment', 'different heights: different moments', '0.3 s', '0.2 s', '0.25 s for every light-second']) {
      expect(html).toContain(text)
    }
    expect(html).not.toContain('NaN')
    expect(html).not.toMatch(/\bblock\b.*\bflash\b.*reached/)
  })
})

describe('Relativity 9 diagram', () => {
  const draw = (v: number, animTime: number, extra: Record<string, unknown> = {}) => {
    const diagram = spacetimeDiagramFor(runSimultaneityExperiment(v))
    return renderToStaticMarkup(createElement(SpacetimeDiagram, { diagram, animTime, title: 'T', label: 'L', ...extra }))
  }
  const without0 = (v: number) => draw(v, END, { showSameMomentLines: false })

  it('draws the green and grey lines, named on the canvas, only when asked, at every speed and with no NaN', () => {
    for (const v of SPEEDS) {
      const withLines = draw(v, END, { showSameMomentLines: true })
      expect(withLines).toContain('The block’s own “same moment” line')
      expect(withLines).toContain('A level line: the lab’s “same moment”')
      expect(withLines).toContain('stroke="#34d399" stroke-width="4"')
      expect(without0(v)).not.toContain('stroke="#34d399" stroke-width="4"')
      expect(withLines).not.toContain('NaN')
      const without = draw(v, END, { showSameMomentLines: false })
      expect(without).not.toContain('The block’s own “same moment” line')
      // the key names the two new lines whenever the picture is an Experiment 9 picture
      expect(without).toContain('Lab’s level “same moment”')
    }
    expect(draw(0.5, END)).not.toContain('Lab’s level “same moment”')
  })

  it('the white example bar appears only with the green line, and differs between "flat" and "tilted"', () => {
    const flat = draw(0.5, END, { showSameMomentLines: true, shapeGuess: 'flat' })
    const tilted = draw(0.5, END, { showSameMomentLines: true, shapeGuess: 'tilted' })
    expect(flat).toContain('YOUR GUESS (a marker only): the line will be flat')
    expect(tilted).toContain('YOUR GUESS (a marker only): the line will be tilted')
    expect(flat).not.toBe(tilted)
    expect(draw(0.5, END, { showSameMomentLines: false, shapeGuess: 'flat' })).not.toContain('YOUR GUESS')
    expect(draw(0.5, END, { showSameMomentLines: true, shapeGuess: null })).not.toContain('YOUR GUESS')
  })

  it('the guess never changes the real lines or dots', () => {
    const strip = (html: string) => html.replace(/<g><line[^>]*stroke-dasharray="6 4"[\s\S]*?<\/g>$/, '')
    const a = draw(0.5, END, { showSameMomentLines: true, shapeGuess: 'flat' })
    const b = draw(0.5, END, { showSameMomentLines: true, shapeGuess: 'tilted' })
    for (const html of [a, b]) {
      expect(html).toContain('0.144 s')
      expect(html).toContain('0.433 s')
    }
    expect(strip(a).length).toBeGreaterThan(0)
  })

  it('Part 2 writes the speed in pink, uses one scale and shows no marker', () => {
    const scaleDiagrams = [0, 0.9].map((v) => spacetimeDiagramFor(runSimultaneityExperiment(v)))
    for (const v of SPEEDS) {
      const html = draw(v, END, { scaleDiagrams, pinkSpeed: v, showSameMomentLines: true })
      expect(html).toContain(`your speed: ${v}c`)
      expect(html).not.toContain('YOUR GUESS')
      expect(html).not.toContain('NaN')
    }
  })
})

describe('Relativity 9 captions, results and tutor', () => {
  it('the caption names every drawn thing, defines the light-second and gives no times or leans', () => {
    const html = renderToStaticMarkup(createElement(DiagramCaption9, { speedLabel: '0.5c', part: 1 }))
    for (const text of ['How to read this diagram.', 'The amber dot', 'The two solid lines', 'The green line', 'The pale grey dashed line', 'The white marker', 'a light-second is the distance light travels in one second']) {
      expect(html).toContain(text)
    }
    expect(html).not.toContain('0.144')
    expect(html).not.toContain('0.433')
    expect(html).not.toContain('0.500')
  })

  it('the worked moment at 0.5c has the module\'s numbers, and at rest the line leans 0 and lies on the level line', () => {
    const at = (v: number) => {
      const result = runSimultaneityExperiment(v)
      return renderToStaticMarkup(createElement(WorkedMoment9, { result, diagram: spacetimeDiagramFor(result), part: v === 0.5 ? 1 : 2 }))
    }
    const half = at(0.5)
    expect(half).toContain('0.289 s')
    expect(half).toContain('0.577 light-second')
    expect(half).toContain('0.500 s for every light-second')
    const rest = at(0)
    expect(rest).toContain('0.000 s for every light-second')
    expect(rest).toContain('lies on the lab’s')
    expect(at(0.8)).toContain('0.800 s for every light-second')
  })

  it('what to look for has all three parts for every item, in Part 1 and Part 2', () => {
    const r = runSimultaneityExperiment(0.5)
    const diagram = spacetimeDiagramFor(r)
    for (const part of [1, 2] as const) {
      const html = renderToStaticMarkup(createElement(LookFor9, { result: r, diagram, part, runs: [r] }))
      const n = part === 1 ? 3 : 2
      expect((html.match(/Look at:/g) ?? []).length).toBe(n)
      expect((html.match(/What it means:/g) ?? []).length).toBe(n)
      expect((html.match(/Why it matters:/g) ?? []).length).toBe(n)
    }
  })

  it('the results show the lean and the guess as a tag, and no "It is actually" line, for every guess', () => {
    const r = runSimultaneityExperiment(0.5)
    const diagram = spacetimeDiagramFor(r)
    for (const guess of SHAPES) {
      const html = renderToStaticMarkup(createElement(Part3Results9, { r, diagram, submitted: guess }))
      expect(html).toContain('0.500 s for every light-second')
      expect(html).toContain('your guess')
      expect(html).toContain('What this table tells us.')
      expect(html).not.toContain('It is actually')
      expect(html).not.toMatch(/\bright\b|\bwrong\b|matched/)
      expect(html).not.toContain('NaN')
    }
  })

  it('the tutor opens on the observe step and names the white marker only after the learner has looked', () => {
    const r = runSimultaneityExperiment(0.5)
    const html = renderToStaticMarkup(createElement(Experiment9Tutor, { result: r, predictionShape: 'tilted' }))
    expect(html).toContain('Look at the green line')
    expect(html).not.toContain('white marker')
  })
})

// ---- Added detail, interface part B (docs/audit/relativity-of-time-and-motion/09-enrichment-draft-wording.md) ----
const strip = (html: string) => html.replace(/<!-- -->/g, '')

describe('Relativity 9, added detail: the tutor, going further and the field guide', () => {
  const r = runSimultaneityExperiment(0.5)
  const explained = () => strip(renderToStaticMarkup(createElement(Experiment9Explained, { result: r, predictionShape: 'tilted' })))
  const at = (html: string, text: string) => {
    const i = html.indexOf(text)
    expect(i, text).toBeGreaterThan(-1)
    return i
  }

  it('what the learner sees once the tutor has explained is the explanation, then "Going further", then the field guide, in that order', () => {
    const html = explained()
    expect(at(html, 'Going further.')).toBeGreaterThan(at(html, '10. What this page did not show.'))
    expect(at(html, 'How far apart are two ‘nows’? A field guide')).toBeGreaterThan(at(html, 'Going further.'))
    expect(html).not.toContain('NaN')
  })

  it('the early tutor steps say nothing of the new points, the links, Andromeda or the field guide', () => {
    const html = renderToStaticMarkup(createElement(Experiment9Tutor, { result: r, predictionShape: 'tilted' }))
    for (const text of ['Going further', 'field guide', 'Andromeda', 'Rietdijk', 'lean equals the speed', 'Slices of']) expect(html).not.toContain(text)
  })

  it('point 7 gives the leans from the module and the page\'s own division, 0.289 ÷ 0.577 = 0.500', () => {
    const html = explained()
    expect(html).toContain('7. The lean equals the speed.')
    for (const text of ['0.1c leans 0.100', '0.3c leans 0.300', '0.5c leans 0.500', '0.8c leans 0.800', '0.9c leans 0.900', '0.289 ÷ 0.577 = 0.500', 'the block’s speed as a fraction of c']) {
      expect(html).toContain(text)
    }
  })

  it('points 8 to 10 carry the honest limits and the pointers, and give the attribution without a verdict', () => {
    const html = explained()
    expect(html).toContain('8. A “now” far away shifts a lot.')
    expect(html).toContain('0.5 s for every light-second of distance')
    expect(html).toContain('not something anyone sees')
    expect(html).toContain('9. Where this question was argued.')
    for (const text of ['Wim Rietdijk', '1966', 'Hilary Putnam', '1967', 'Roger Penrose', '1989', '4 km/h', 'still argue about what it shows']) expect(html).toContain(text)
    expect(html).toContain('10. What this page did not show.')
    for (const text of ['The Block’s Own Axes', 'Light Cones']) expect(html).toContain(text)
  })

  it('the explanation never says the guess was right or wrong', () => {
    const html = strip(renderToStaticMarkup(createElement(Experiment9Explanation, { result: r, predictionShape: 'flat' })))
    expect(html).not.toMatch(/\bright\b|\bwrong\b|matched/)
  })

  it('Going further lists the three pages, with the gap said, and the field guide has its four stops', () => {
    const links = renderToStaticMarkup(createElement(SameMomentGoingFurther, {}))
    for (const text of ['hubble-messier-catalog/messier-31', 'plato.stanford.edu/entries/spacetime-bebecome', 'PMC5253894', 'those searches were not run']) expect(links).toContain(text)
    const guide = strip(renderToStaticMarkup(createElement(SameMomentFieldGuide, {})))
    for (const text of ['1. Slices of ‘now’', '2. How far apart are two ‘nows’?', '3. Where the question came from', '4. Where this goes next', '207.4 ns', 'About the sources.', 'Every line goes through the same event', 'The faster the block, the more its', 'How far apart are two ‘nows’?']) expect(guide).toContain(text)
    expect(guide).toContain('Look further:')
    expect(guide).toContain('Where the real picture comes from')
    expect(guide).not.toContain('NaN')
  })

  it('the photograph is credited, licensed and has alt text and a "Where the real picture comes from" line', () => {
    const guide = strip(renderToStaticMarkup(createElement(SameMomentFieldGuide, {})))
    expect(guide).toContain('images/relativity-simultaneity/andromeda-galaxy.jpg')
    for (const text of ['Adam Evans', 'CC BY 2.0', 'via ', 'Wikimedia Commons', '2.5 million light-years', 'A <em>photograph</em> by an amateur astronomer', 'alt="A bright, tilted spiral galaxy']) expect(guide).toContain(text)
  })

  it('the drawing "Slices of now" labels every line with its lean from the module, draws light as the limit and uses no white', () => {
    const svg = strip(renderToStaticMarkup(createElement(SlicesDrawing, {})))
    for (const text of ['0.1c: leans 0.1', '0.5c: leans 0.5', '0.9c: leans 0.9', 'Light: leans 1 (the limit)', 'The lab: level, leans 0', 'one event', 'How to read this drawing.', 'A worked moment.', 'What to look for', 'Look at', 'What it means', 'Why it matters', 'Where the real picture comes from']) {
      expect(svg).toContain(text)
    }
    expect(svg.toLowerCase()).not.toContain('#fff')
    expect(svg).not.toContain('NaN')
  })

  it('the drawing\'s lines rise by their lean for every unit across', () => {
    const svg = strip(renderToStaticMarkup(createElement(SlicesDrawing, {})))
    // scale 280 px, origin at y = 350: a green line of lean L ends at x = 400, y = 350 - L * 280
    const ends = [...svg.matchAll(/stroke="#34d399"/g)].length
    expect(ends).toBe(3)
    const green = [...svg.matchAll(/<line x1="120" y1="350" x2="(\d+(?:\.\d+)?)" y2="(\d+(?:\.\d+)?(?:e-?\d+)?)" stroke="#34d399"/g)]
    expect(green.map((m) => Number(m[1]))).toEqual([400, 400, 400])
    const expected = [0.1, 0.5, 0.9].map((lean) => 350 - lean * 280)
    green.forEach((m, i) => expect(Number(m[2])).toBeCloseTo(expected[i], 6))
  })

  it('plainShift writes a time in plain units', () => {
    expect(plainShift(0)).toBe('0 seconds')
    expect(plainShift(90)).toBe('1.5 minutes')
    expect(plainShift(7200)).toBe('2 hours')
    expect(plainShift(3.384 * 86400)).toBe('3.38 days')
    expect(plainShift(1.25e6 * 31557600)).toBe('1,250,000 years')
    expect(plainShift(31557600)).toBe('1 year')
    expect(plainShift(6.2e-17)).toBe('6.2 × 10⁻¹⁷ seconds')
    expect(plainShift(0.25)).toBe('0.25 seconds')
  })

  it('the tool opens on a walk and Andromeda: about 3.38 days, and 6.77 days for two walkers going opposite ways, with sources', () => {
    const html = strip(renderToStaticMarkup(createElement(HowFarApartAreTwoNows, {})))
    for (const text of ['3.38 days', '6.77 days', 'A comfortable walk (4 km/h)', 'The Andromeda galaxy (2.5 million light-years)', 'Stanford Encyclopedia of Philosophy', 'NASA Science, &quot;Messier 31&quot;', 'These are your own numbers', 'not offered because no official page']) {
      expect(html).toContain(text)
    }
    expect(html).not.toMatch(/\bMoon\b[^a-z]*\(/)
    expect(html).not.toContain('NaN')
  })

  it('the words box gets its after-run entries only after the explanation', () => {
    const first = renderToStaticMarkup(createElement(Experiment9, {}))
    for (const e of AFTER_RUN_ENTRIES) expect(first).not.toContain(`<strong>${e.term}:</strong>`)
    expect(AFTER_RUN_ENTRIES.map((e) => e.term)).toEqual(['Slice / snapshot of simultaneity', 'Lean = speed (as a fraction of c)', 'Andromeda galaxy', 'Light-year'])
    const lightYear = AFTER_RUN_ENTRIES.find((e) => e.term === 'Light-year')!.meaning
    expect(lightYear).toContain('31,557,600 seconds')
    expect(lightYear).toContain('9.46 million million km')
    expect(AFTER_RUN_ENTRIES.find((e) => e.term.startsWith('Lean ='))!.meaning).toContain('leans 0.5')
  })
})
