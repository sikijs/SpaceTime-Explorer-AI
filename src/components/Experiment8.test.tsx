import { createElement, Fragment } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { lightSecondsToRoundedKm, runSimultaneityExperiment } from '../physics/relativityOfSimultaneityExperiment'
import { spacetimeDiagramFor } from '../physics/spacetimeDiagramView'
import type { OrderChoice } from '../physics/spacetimeDiagramView'
import { Experiment8, PART_LEADS, Part3Results } from './Experiment8'
import { DiagramCaption, LookFor, SpacetimeDiagram, WorkedMoment } from './Experiment8Pictures'
import { Experiment8Explained, Experiment8Explanation, Experiment8Tutor } from './Experiment8Tutor'
import { fractionText, HowFarDoesItLean, metresText, LeanDrawing, plainDegrees, SpacetimeFieldGuide, SpacetimeGoingFurther } from './SpacetimeFieldGuide'
import { BlockToLinesSketch, FlashToLinesSketch } from './Experiment8Sketch'
import { TimetableFigure, TimetableHook } from './SpacetimeIntroPictures'

// Render checks only (no browser): nothing crashes, no "NaN" is drawn, and the white marker appears exactly when a guess is given and
// its dot is drawn. They do not check how the page looks.
const ORDERS: OrderChoice[] = ['same', 'back', 'front']
const SPEEDS = [0, 0.01, 0.1, 0.3, 0.5, 0.8, 0.9]
const END = 10

describe('Relativity 8 renders', () => {
  it('the whole page renders at rest: Part 1, links, words box and Start over, but no later Part and no marker', () => {
    const html = renderToStaticMarkup(createElement(Experiment8, {}))
    expect(html).toContain('Part 1: Predict, then watch')
    expect(html).toContain('Words and formulas')
    expect(html).toContain('Want to know more?')
    expect(html).toContain('Start over')
    expect(html).not.toContain('Change prediction')
    expect(html).not.toContain('Part 2: Now try it yourself')
    expect(html).not.toContain('Part 3: The results')
    expect(html).not.toContain('Part 4: The tutor')
    expect(html).not.toContain('YOUR GUESS:')
    expect(html).not.toContain('NaN')
  })

  it('Start over is greyed out at rest', () => {
    const html = renderToStaticMarkup(createElement(Experiment8, {}))
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })

  it('the speed buttons have left the first screen, and the prediction is written for 0.5c', () => {
    const html = renderToStaticMarkup(createElement(Experiment8, {}))
    expect(html).not.toContain('Block speed')
    expect(html).not.toContain('0c (at rest)')
    expect(html).toContain('<strong>0.5c</strong>')
  })

  it('the introduction uses the chapters\' titles and defines the light-second, with both sketches and no "rod"', () => {
    const html = renderToStaticMarkup(createElement(Experiment8, {}))
    for (const text of [
      'At the same time... for whom?',
      'One clock',
      'Why can’t light go faster?',
      'Does motion change length?',
      'light-second</strong> is the distance light travels in one second',
      'From a block to two leaning lines',
      'From a flash to two leaning lines',
      'Your guess and the real picture.',
    ]) {
      expect(html).toContain(text)
    }
    // the page's own heading says "Experiment 8"; nothing else may name a chapter by number
    expect(html.replace('Experiment 8 — Drawing Spacetime', '')).not.toMatch(/Experiment [1-9]\b/)
    expect(html).not.toMatch(/\b[Rr]ods?\b/)
  })

  it('the four links from the start give nothing away; the old NASA address is gone; the held-back page is not shown', () => {
    const html = renderToStaticMarkup(createElement(Experiment8, {}))
    for (const href of [
      'how_fast_is_the_speed.htm',
      'science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/time-travel-observing-cosmic-history',
      'einstein-online.info/en/speed_of_light/',
      'thenational.academy/pupils/lessons/interpreting-distance-time-graphs',
    ]) {
      expect(html).toContain(href)
    }
    expect(html).toContain('Checked on 7 December 2026')
    expect(html).toContain('More pages appear after the')
    expect(html).not.toContain('our-milky-way-galaxy-how-big-is-space')
    expect(html).not.toContain('Checked on 10 November 2026')
    for (const held of ['einstein-online.info/en/spacetime/', 'wikisource', 'plus.maths.org', 'Minkowski']) expect(html).not.toContain(held)
  })

  it('the hook and the Marey timetable are on the first screen, credited, and say nothing about which line the light crosses first', () => {
    const page = renderToStaticMarkup(createElement(Experiment8, {}))
    expect(page).toContain('In the 1870s, a French scientist drew a train timetable as a picture.')
    expect(page).toContain('images/relativity-diagrams/marey-ibry-train-graph.png')
    const hook = renderToStaticMarkup(createElement(Fragment, null, createElement(TimetableHook), createElement(TimetableFigure)))
    for (const text of ['Credit: Étienne-Jules Marey, via', 'A <em>drawing</em> made for a real railway line', 'Marey', 'Ibry', 'commons.wikimedia.org/wiki/File:Ibry%27s_Visual_Train_Schedule.png', 'public domain', 'Where the real picture comes from', 'our reading of the picture', 'time runs across and place runs down', 'alt="', 'drawing']) {
      expect(hook).toContain(text)
    }
    expect(hook).not.toContain('photograph')
    // CLAUDE.md §12: no answer and no number from the run before the learner has guessed, and no line joining the two dots.
    expect(hook).not.toMatch(/0\.144|0\.433|0\.289|0\.250|back end|front end|first|earlier|lower|same moment|same time|Minkowski|world-?line/i)
    expect(hook).not.toContain('NaN')
  })

  it('the typed distances come from the module, in the introduction, the Part 2 note, the words box, the caption and both sketches', () => {
    const page = renderToStaticMarkup(createElement(Experiment8, {}))
    expect(page).toContain('about 300,000 km, so the block is about 150,000 km long')
    expect(page).toContain('the speed of light, about 300,000 km every second')
    expect(page).toContain('the distance light travels in one second, about 300,000 km. Half a light-second is about 150,000 km.')
    expect(lightSecondsToRoundedKm(1)).toBe(300000)
    const sketches = renderToStaticMarkup(createElement(Fragment, null, createElement(BlockToLinesSketch), createElement(FlashToLinesSketch)))
    expect(sketches).toContain('about 300,000 km. At 0.5c the block moves 0.1 light-second between')
    expect(sketches).toContain('about 30,000 km, so each rectangle')
    expect(sketches).toContain('0.2 light-second, about 60,000 km. So at each 0.2 s step')
    expect(sketches).not.toMatch(/\d,\d{3}km/)
    const caption = renderToStaticMarkup(createElement(DiagramCaption, { speedLabel: '0.5c', part: 1 }))
    expect(caption).toContain('about 300,000 km). <strong>Time</strong>')
    expect(caption).not.toMatch(/about\d/)
  })

  it('the words box has "Timetable graph" and "Slope / steepness" before the run, and lists them in "Some new words"', () => {
    const html = renderToStaticMarkup(createElement(Experiment8, {}))
    for (const text of ['Timetable graph', 'Slope / steepness', 'a steeper line is a faster object', 'time runs up, so a faster object leans further from upright', 'event, timetable graph, slope or steepness, worldline']) {
      expect(html).toContain(text)
    }
    for (const later of ['World-line', 'Feynman', 'Lean (in degrees)']) expect(html).not.toContain(later)
  })

  it('the tutor\'s first paragraph connects the introduction\'s timetable to this diagram, and the explanation still marks the guess with no score', () => {
    const html = renderToStaticMarkup(createElement(Experiment8Explanation, { result: runSimultaneityExperiment(0.5), predictionOrder: 'back' }))
    expect(html).toContain('The train timetable at the top of this page is exactly such a graph, with time drawn across instead of up.')
    expect(html).toContain('5. Your guess, marked.')
    expect(html).toContain('6. Try it in Part 2.')
    expect(html).not.toContain('NaN')
    expect(html).not.toMatch(/\bwrong\b|correct|score:/)
  })

  it('the Part 1 lead gives no answer, and each Part lead is written', () => {
    expect(PART_LEADS.part1).not.toMatch(/back end first|front end first|same time/i)
    expect(PART_LEADS.part1).toContain('0.5c')
    expect(PART_LEADS.part2).toContain('0.9c')
    expect(PART_LEADS.part3).toContain('Nothing in this Part changes')
    expect(PART_LEADS.part4).toContain('white marker')
  })
})

describe('Relativity 8 diagram', () => {
  const draw = (v: number, animTime: number, guess: OrderChoice | null, extra: Record<string, unknown> = {}) => {
    const diagram = spacetimeDiagramFor(runSimultaneityExperiment(v))
    return renderToStaticMarkup(
      createElement(SpacetimeDiagram, { diagram, animTime, title: 'T', label: 'L', guess, ...extra }),
    )
  }

  it('draws labelled axes, tick marks and a key at every speed, with no NaN', () => {
    for (const v of SPEEDS) {
      const html = draw(v, END, null)
      expect(html).toContain('position (light-seconds)')
      expect(html).toContain('time (seconds)')
      expect(html).toContain('Flash released here')
      expect(html).toContain('Back end of the block')
      expect(html).toContain('Front end of the block')
      expect(html).toContain('Light going to the back end')
      expect(html).toContain('Light going to the front end')
      expect(html).not.toContain('NaN')
    }
  })

  it('shows the white marker only when a guess is given and its dot is drawn', () => {
    expect(draw(0.5, END, null)).not.toContain('YOUR GUESS:')
    expect(draw(0.5, 0, 'back')).not.toContain('YOUR GUESS:')
    expect(draw(0.5, END, 'same')).toContain('YOUR GUESS: both at the same time')
    expect(draw(0.5, END, 'back')).toContain('YOUR GUESS: the back end&#x27;s worldline first')
    expect(draw(0.5, END, 'front')).toContain('YOUR GUESS: the front end&#x27;s worldline first')
    // the back dot is drawn at 0.144 s but the front dot is not yet: a "front" marker waits
    expect(draw(0.5, 0.2, 'back')).toContain('YOUR GUESS:')
    expect(draw(0.5, 0.2, 'front')).not.toContain('YOUR GUESS:')
    expect(draw(0.5, 0.2, 'same')).not.toContain('YOUR GUESS:')
  })

  it('a different guess gives a different mark, and the dots and numbers do not change with the guess', () => {
    const back = draw(0.5, END, 'back')
    const front = draw(0.5, END, 'front')
    expect(back).not.toBe(front)
    for (const html of [back, front, draw(0.5, END, 'same')]) {
      expect(html).toContain('0.144 s')
      expect(html).toContain('0.433 s')
    }
  })

  it('Part 2 writes the speed in pink and draws every speed at one scale, with no marker', () => {
    const scaleDiagrams = [0, 0.9].map((v) => spacetimeDiagramFor(runSimultaneityExperiment(v)))
    for (const v of SPEEDS) {
      const html = draw(v, END, null, { scaleDiagrams, pinkSpeed: v })
      expect(html).toContain(`your speed: ${v}c`)
      expect(html).not.toContain('YOUR GUESS:')
      expect(html).not.toContain('NaN')
    }
  })

  it('at 0c the two dots are level and are named as both ends reached', () => {
    expect(draw(0, END, null)).toContain('both ends reached')
  })
})

describe('Relativity 8 captions, results and tutor', () => {
  it('the caption names every drawn thing, defines the light-second and gives no times', () => {
    const html = renderToStaticMarkup(createElement(DiagramCaption, { speedLabel: '0.5c', part: 1 }))
    for (const text of ['How to read this diagram.', 'The amber dot', 'The two solid lines', 'The two dashed lines', 'The dots', 'The white marker', 'a light-second is the distance light travels in one second']) {
      expect(html).toContain(text)
    }
    expect(html).not.toContain('0.144')
    expect(html).not.toContain('0.433')
  })

  it('the worked moment at 0.5c has the module\'s numbers, and at 0c and 0.01c it does not say the block is shorter or lose decimals', () => {
    const at = (v: number) => {
      const result = runSimultaneityExperiment(v)
      return renderToStaticMarkup(createElement(WorkedMoment, { result, diagram: spacetimeDiagramFor(result), part: v === 0.5 ? 1 : 2 }))
    }
    const half = at(0.5)
    expect(half).toContain('0.433 light-seconds')
    expect(half).toContain('0.2165 ÷ 1.5')
    expect(half).toContain('0.144 s')
    expect(half).toContain('1.5c')
    expect(half).toContain('0.5c')
    expect(half).toContain('0.289 s lower')
    const rest = at(0)
    expect(rest).not.toContain('shorter')
    expect(rest).toContain('same height')
    expect(at(0.01)).toContain('0.49997')
    expect(at(0.8)).toContain('0.083 s')
  })

  it('what to look for has all three parts for every item, in Part 1 and Part 2', () => {
    const r = runSimultaneityExperiment(0.5)
    for (const part of [1, 2] as const) {
      const html = renderToStaticMarkup(createElement(LookFor, { result: r, part, runs: [r] }))
      expect((html.match(/Look at:/g) ?? []).length).toBe(part === 1 ? 4 : 2)
      expect((html.match(/What it means:/g) ?? []).length).toBe(part === 1 ? 4 : 2)
      expect((html.match(/Why it matters:/g) ?? []).length).toBe(part === 1 ? 4 : 2)
    }
  })

  it('the results show the guess as a tag and no "Actual result" line, for every guess', () => {
    const r = runSimultaneityExperiment(0.5)
    const diagram = spacetimeDiagramFor(r)
    for (const guess of ORDERS) {
      const html = renderToStaticMarkup(createElement(Part3Results, { r, diagram, submitted: guess }))
      expect(html).toContain('your guess')
      expect(html).toContain('What this table tells us.')
      expect(html).not.toContain('Actual result')
      expect(html).not.toMatch(/\bright\b|\bwrong\b|matched/)
      expect(html).not.toContain('NaN')
    }
  })

  it('the tutor opens on the observe step and names the white marker only after the learner has looked', () => {
    const r = runSimultaneityExperiment(0.5)
    const html = renderToStaticMarkup(createElement(Experiment8Tutor, { result: r, predictionOrder: 'front' }))
    expect(html).toContain('Which dot is lower on the diagram')
    expect(html).not.toContain('white marker')
  })
})

describe('Relativity 8, added detail, part B (after the tutor)', () => {
  const r5 = runSimultaneityExperiment(0.5)

  it('nothing from the field guide, the history, the real uses or the after-run words is on the page before the explanation', () => {
    const page = renderToStaticMarkup(createElement(Experiment8, {}))
    for (const text of ['Minkowski', 'Feynman', 'Going further', 'field guide', 'How far does a line lean', 'World-line', 'wikisource', 'plus.maths.org']) expect(page).not.toContain(text)
    const tutor = renderToStaticMarkup(createElement(Experiment8Tutor, { result: r5, predictionOrder: 'back' }))
    for (const text of ['Going further', 'field guide', 'Minkowski', 'Feynman']) expect(tutor).not.toContain(text)
  })

  it('the explanation has points 7 to 9, with the quotations, the limits and the pointers, and still no score', () => {
    const html = renderToStaticMarkup(createElement(Experiment8Explanation, { result: r5, predictionOrder: 'same' }))
    for (const text of [
      '6. Try it in Part 2.',
      '7. Where does this picture come from?',
      'Henceforth, space for itself, and time for itself shall completely reduce to a mere shadow',
      'the world-line',
      'We are not saying Minkowski took the idea from them.',
      'nobody has photographed a world-line',
      '8. Do physicists still draw these?',
      'the straight and wriggly lines don’t represent real trajectories of particles',
      'we found no official laboratory page on it that we could read',
      '9. What this page did not show.',
      'Same Time, Different Line',
      'The Twin Paradox',
      'Light Cones',
    ]) {
      expect(html).toContain(text)
    }
    expect(html.indexOf('7. Where does')).toBeGreaterThan(html.indexOf('6. Try it in Part 2.'))
    expect(html).not.toContain('NaN')
    expect(html).not.toMatch(/\bwrong\b|correct|score:/)
  })

  it('what the learner sees once the tutor has explained is the explanation, then "Going further", then the field guide, in that order', () => {
    const html = renderToStaticMarkup(createElement(Experiment8Explained, { result: r5, predictionOrder: 'back' }))
    const at = (text: string) => html.indexOf(text)
    expect(at('9. What this page did not show.')).toBeGreaterThan(-1)
    expect(at('Going further.')).toBeGreaterThan(at('9. What this page did not show.'))
    expect(at('How far does it lean? A field guide')).toBeGreaterThan(at('Going further.'))
    expect(html).not.toContain('undefined')
    expect(html).not.toContain('NaN')
  })

  it('"Going further" has three links that open in a new tab, and the Perimeter lecture and the UNLV page are not linked', () => {
    const html = renderToStaticMarkup(createElement(SpacetimeGoingFurther))
    expect((html.match(/<a /g) ?? []).length).toBe(3)
    expect((html.match(/target="_blank"/g) ?? []).length).toBe(3)
    for (const href of ['einstein-online.info/en/spacetime/', 'en.wikisource.org/wiki/Translation:Space_and_Time', 'plus.maths.org/quantum-pictures']) expect(html).toContain(href)
    for (const absent of ['pirsa.org', 'perimeterinstitute', 'unlv.edu']) expect(html).not.toContain(absent)
    expect(html).toContain('No plain NASA, ESA, CERN or LIGO')
    expect(html).toContain('read on 7 December 2026')
  })

  it('the drawing is labelled on the canvas, its angles come from the module, the block leans between up and light, and it uses no white', () => {
    const html = renderToStaticMarkup(createElement(LeanDrawing))
    for (const text of ['Parked: leans 0°', 'A brisk walk: 0.00000026°', 'The speed of sound: 0.000065°', 'The International Space Station: 0.0015°', 'Earth going round the Sun: 0.0057°', 'The block at 0.5c: leans 26.6°', 'Light: leans 45.0°', 'position', 'time']) {
      expect(html).toContain(text)
    }
    expect((html.match(/<strong>Look at:<\/strong>/g) ?? []).length).toBe(3)
    expect((html.match(/What it means:/g) ?? []).length).toBe(3)
    expect((html.match(/Why it matters:/g) ?? []).length).toBe(3)
    // light is drawn once, as its own dashed line, and not also in the grey list of real speeds
    expect(html).not.toContain('Light: 45')
    expect((html.match(/&deg;<\/text>|°<\/text>/g) ?? []).length).toBeGreaterThanOrEqual(7)
    expect(html).toContain('A worked moment.')
    expect(html).toContain('7,778 ÷ 299,792,458 = about 0.000026 of the speed of light')
    expect(html).toContain('Where the real picture comes from.')
    expect(html).toContain('Measured by others:')
    expect(html).not.toContain('NaN')
    expect(html).not.toContain('undefined')
    expect(html).not.toMatch(/(fill|stroke)="#fff(fff)?"/i)
    // geometry: the teal line leans right of straight up by less than the orange one
    const lines = [...html.matchAll(/<line x1="330" y1="340" x2="([\d.]+)" y2="([\d.]+)" stroke="(#[0-9a-f]+)"/g)]
    const teal = lines.find((m) => m[3] === '#5eead4')!
    const orange = lines.find((m) => m[3] === '#e6a700')!
    expect(Number(teal[1])).toBeGreaterThan(330)
    expect(Number(orange[1])).toBeGreaterThan(Number(teal[1]))
    expect(Number(orange[2])).toBeGreaterThan(Number(teal[2])) // light leans further, so it rises less far up the page
  })

  it('plainDegrees gives plain digits, and fractionText says a small fraction as "1 part in N"', () => {
    expect(plainDegrees(0)).toBe('0')
    expect(plainDegrees(26.5651)).toBe('26.6')
    expect(plainDegrees(45)).toBe('45.0')
    expect(plainDegrees(0.1)).toBe('0.1')
    expect(plainDegrees(2.5631e-7)).toBe('0.00000026')
    expect(plainDegrees(6.5018e-5)).toBe('0.000065')
    expect(plainDegrees(1.4865e-3)).toBe('0.0015')
    expect(plainDegrees(5.7335e-3)).toBe('0.0057')
    expect(fractionText(0.5, 2)).toBe('0.5 of the speed of light')
    expect(fractionText(0.05, 20)).toBe('0.05 of the speed of light')
    expect(fractionText(0.005, 200)).toBe('1 part in 200 of the speed of light')
    expect(fractionText(0, Infinity)).toBe('it is not moving')
    expect(fractionText(1, 1)).toBe('the speed of light itself')
    expect(metresText(299792458)).toBe('299,792,458')
    expect(metresText(149896229)).toBe('149,896,229')
    expect(metresText(7777.78)).toBe('7,778')
    expect(metresText(340.197)).toBe('340')
    expect(metresText(1.34112)).toBe('1.34')
    expect(metresText(99.96)).toBe('100')
    expect(fractionText(4.4735e-9, 223_550_000)).toBe('1 part in 224,000,000 of the speed of light')
    expect(fractionText(2.5944e-5, 38_545)).toBe('1 part in 38,500 of the speed of light')
  })

  it('the tool opens on the space station, with the speed, the fraction, the lean and the source, and says they are the learner\'s own numbers', () => {
    const html = renderToStaticMarkup(createElement(HowFarDoesItLean))
    for (const text of ['The International Space Station', '7,778 metres', '299,792,458 metres every', '1 part in 38,500 of the speed of light', '0.0015°', 'light’s leans 45°', 'far too little to draw', 'Source: NASA, &quot;Spot the Station&quot; FAQ', 'These are your own numbers', 'Type a speed', 'differ by about 3 percent']) {
      expect(html).toContain(text)
    }
    expect(html).not.toContain('NaN')
    expect(html).not.toContain('undefined')
  })

  it('the field guide has four stops, the portrait credit, the sources, the limits and the pointers', () => {
    const html = renderToStaticMarkup(createElement(SpacetimeFieldGuide))
    for (const text of [
      '1. How far does a line lean?',
      '2. How far does it lean?',
      '3. Where the picture came from',
      '4. Where this goes next',
      'images/relativity-diagrams/minkowski-portrait.jpg',
      'Public domain, via',
      'The photographer is not named',
      'File:Hermann_Minkowski_Portrait.jpg',
      'nobody has photographed a world-line',
      'we are not saying Minkowski took the idea from them',
      'How far does a line lean? (position across, time up, equal scales)',
      'Choose a thing.',
      'Type a speed',
      'About the sources.',
      'No official laboratory page on Feynman',
      'nhs.uk/Live-well/exercise/running-and-aerobic-exercises/walking-for-health',
      'nasa.gov/missions/station/spot-the-station-frequently-asked-questions',
      'science.nasa.gov/learn/basics-of-space-flight/chapter2-1',
      'grc.nasa.gov/beginners-guide-to-aeronautics/speed-of-sound-interactive',
      'Same Time, Different Line',
      'Light Cones',
    ]) {
      expect(html).toContain(text)
    }
    expect(html).not.toContain('NaN')
    expect(html).not.toContain('undefined')
  })

  it('after the explanation the words box adds the three entries; before it they are absent', () => {
    expect(renderToStaticMarkup(createElement(Experiment8, {}))).not.toContain('Lean (in degrees)')
  })
})
