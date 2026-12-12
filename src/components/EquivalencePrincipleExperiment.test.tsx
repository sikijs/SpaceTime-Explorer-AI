import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { EARTH_GRAVITY, runEquivalencePrincipleExperiment } from '../physics/equivalencePrincipleExperiment'
import {
  Cabin,
  arrowLengthPx,
  DrawingA,
  DrawingACaption,
  EquivalencePrincipleExperiment,
  afterExplanationEntries,
  Part1Caption,
  Part1Graph,
} from './EquivalencePrincipleExperiment'
import { EquivalencePrincipleExplanation, EquivalencePrincipleTutor } from './EquivalencePrincipleTutor'

// Render checks only (no browser): nothing crashes, no "NaN" is drawn, and the white marker appears exactly when a guess is given and
// the graph is complete. They do not check how the page looks.
const at = (g: number) => runEquivalencePrincipleExperiment(g * EARTH_GRAVITY, 2)
const ACCELERATIONS = [0.1, 0.5, 1, 2, 5]
const CHOICES = ['differently', 'sameWay'] as const

describe('Gravity 1 renders', () => {
  it('the page renders at rest: Part 1, links, words box and Start over, but no later Part and no white marker', () => {
    const html = renderToStaticMarkup(createElement(EquivalencePrincipleExperiment, {}))
    expect(html).toContain('Part 1: Predict, then watch')
    expect(html).toContain('Words and formulas')
    expect(html).toContain('Want to know more?')
    expect(html).toContain('Start over')
    expect(html).toContain('Drop the ball')
    expect(html).not.toContain('Run Again')
    expect(html).not.toContain('Change prediction')
    expect(html).not.toContain('Part 2: Now try it yourself')
    expect(html).not.toContain('Part 3: The results')
    expect(html).not.toContain('Part 4: The tutor')
    expect(html).not.toContain('YOUR GUESS (a marker only)')
    expect(html).not.toContain('NaN')
  })

  it('the introduction says what the Parts are before it first mentions one', () => {
    const html = renderToStaticMarkup(createElement(EquivalencePrincipleExperiment, {}))
    const layout = html.indexOf('How this page is laid out.')
    expect(layout).toBeGreaterThan(-1)
    expect(html.indexOf('Part 1')).toBeGreaterThan(layout)
  })

  it('the page says the cabins are drawn as seen from inside, and that in Cabin B the floor is really rising', () => {
    const html = renderToStaticMarkup(createElement(EquivalencePrincipleExperiment, {}))
    expect(html).toContain('drawn as someone inside would see them')
    expect(html).toContain('In Cabin B the floor is really rising to meet the ball.')
    expect(renderToStaticMarkup(createElement(Part1Caption))).toContain('in Cabin B the floor is really rising to meet the ball')
  })

  it('Start over is greyed out at rest', () => {
    const html = renderToStaticMarkup(createElement(EquivalencePrincipleExperiment, {}))
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })

  it('only the three plain pages are shown at rest; the pages that say the answer are held back until after the explanation', () => {
    const html = renderToStaticMarkup(createElement(EquivalencePrincipleExperiment, {}))
    for (const shown of ['free-fall-without-air-resistance', 'spaceplace.nasa.gov/what-is-gravity', 'Enginesim/weight_and_mass.htm']) expect(html).toContain(shown)
    for (const held of [
      'einstein-online.info',
      'arxiv.org/abs/2209.15487',
      'imperial.ac.uk',
      'apollo_15_feather_drop',
      'what-is-microgravity-grades-5-8',
      'glenn/what-is-microgravity',
      'cnes.fr',
      'spaceplace.nasa.gov/orbits',
    ]) {
      expect(html).not.toContain(held)
    }
    expect(html).toContain('Checked on 12 December')
  })

  it('opens with the hook, before "The question", that names the satellite but not what it found, and gives no answer', () => {
    const html = renderToStaticMarkup(createElement(EquivalencePrincipleExperiment, {})).replace(/<!-- -->/g, '')
    const hook = html.indexOf('A room with no windows.')
    expect(hook).toBeGreaterThan(-1)
    expect(hook).toBeLessThan(html.indexOf('The question.'))
    const text = html.slice(hook, html.indexOf('The question.')).replace(/<[^>]+>/g, '')
    expect(text).toContain('A satellite was launched in 2016')
    expect(text).toContain('Make your guess first')
    for (const spoiler of ['no difference', 'free fall', 'weightless', 'MICROSCOPE', 'equivalence principle', 'Einstein', 'happiest']) expect(text).not.toContain(spoiler)
  })

  it('shows nothing from the explanation at rest: no field guide, no extra words, no MICROSCOPE figure', () => {
    const html = renderToStaticMarkup(createElement(EquivalencePrincipleExperiment, {})).replace(/<!-- -->/g, '')
    for (const late of ['field guide', 'More words, now that you have the explanation', 'Surface tension', 'Eötvös parameter', 'parts in 10']) expect(html).not.toContain(late)
  })

  it('the introduction does not give the answer, and the words box does not either', () => {
    const html = renderToStaticMarkup(createElement(EquivalencePrincipleExperiment, {}))
    expect(html).not.toContain('weak sideways gravity')
    expect(html).not.toContain('there is no experiment here')
  })

  it('the cabins are labelled with the ball and the floor, and with an arrow for what acts', () => {
    const a = renderToStaticMarkup(createElement(Cabin, { label: 'Cabin A', height: 1.5, push: 'gravity', strengthG: 1 }))
    expect(a).toContain('ball')
    expect(a).toContain('floor')
    expect(a).toContain('1.50 m')
    expect(a).toContain('Gravity pulls the ball down')
    expect(a).toContain('#16a34a')
    const b = renderToStaticMarkup(createElement(Cabin, { label: 'Cabin B', height: 1.5, push: 'rocket', strengthG: 1 }))
    expect(b).toContain('A rocket pushes the cabin up')
    expect(b).toContain('rocket push')
    expect(b).toContain('#dc2626')
    expect(a).not.toContain('#ffffff')
    expect(b).not.toContain('#ffffff')
  })

  it('the arrow is longer for a stronger setting, and capped', () => {
    expect(arrowLengthPx(0.5)).toBeLessThan(arrowLengthPx(1))
    expect(arrowLengthPx(1)).toBeLessThan(arrowLengthPx(2))
    expect(arrowLengthPx(5)).toBe(70)
    const weak = renderToStaticMarkup(createElement(Cabin, { label: 'Cabin B', height: 2, push: 'rocket', strengthG: 0.5 }))
    const strong = renderToStaticMarkup(createElement(Cabin, { label: 'Cabin B', height: 2, push: 'rocket', strengthG: 2 }))
    expect(weak).not.toBe(strong)
  })

  it('the rocket is said to push the cabin upward, never forward, and not to touch the ball', () => {
    const html = renderToStaticMarkup(createElement(EquivalencePrincipleExperiment, {}))
    expect(html).not.toContain('cabin forward')
    expect(html).not.toContain('floor) forward')
    expect(html).toContain('upward, toward the ceiling')
    expect(html).toContain('The rocket does not touch the ball')
  })

  it('Part 1 graph: legend, axis titles and the end time are drawn for every acceleration', () => {
    for (const g of ACCELERATIONS) {
      const r = at(g)
      const html = renderToStaticMarkup(
        createElement(Part1Graph, { result: r, revealUpToSeconds: r.timeToFloorSeconds, complete: true, guess: null })
      )
      for (const text of ['Cabin A: solid indigo line', 'Cabin B: dashed amber line', 'Time since release (s)', 'Height above the floor (m)']) {
        expect(html).toContain(text)
      }
      expect(html).toContain(`${r.timeToFloorSeconds.toFixed(2)} s`)
      expect(html).not.toContain('NaN')
    }
  })

  it('the white marker is drawn only when the graph is complete and a guess is given, with the module\'s box text', () => {
    const r = at(1)
    const base = { result: r, revealUpToSeconds: r.timeToFloorSeconds }
    expect(renderToStaticMarkup(createElement(Part1Graph, { ...base, complete: true, guess: null }))).not.toContain('YOUR GUESS')
    expect(renderToStaticMarkup(createElement(Part1Graph, { ...base, revealUpToSeconds: 0.2, complete: false, guess: 'sameWay' }))).not.toContain('YOUR GUESS')
    for (const choice of CHOICES) {
      const html = renderToStaticMarkup(createElement(Part1Graph, { ...base, complete: true, guess: choice }))
      expect(html).toContain('YOUR GUESS (a marker only)')
      expect(html).toContain(choice === 'sameWay' ? 'the ball moves the same way in the two cabins' : 'the ball moves differently in the two cabins')
      expect(html).toContain('#ffffff')
    }
  })

  it('the marker sits in the same place whatever the guess', () => {
    const r = at(1)
    const ring = (guess: 'differently' | 'sameWay') =>
      renderToStaticMarkup(createElement(Part1Graph, { result: r, revealUpToSeconds: r.timeToFloorSeconds, complete: true, guess })).match(/<circle[^>]*r="10"[^>]*>/)?.[0]
    expect(ring('differently')).toBeDefined()
    expect(ring('differently')).toBe(ring('sameWay'))
  })

  it('Drawing A is pink, keeps the grey 1g line, uses the fixed scale and carries no white mark', () => {
    for (const g of ACCELERATIONS) {
      const html = renderToStaticMarkup(createElement(DrawingA, { result: at(g), accelerationLabel: `${g}g` }))
      expect(html).toContain('#f472b6')
      expect(html).toContain('#9ca3af')
      expect(html).toContain('1g, from Part 1')
      expect(html).toContain('2 s')
      expect(html).not.toContain('YOUR GUESS')
      expect(html).not.toContain('NaN')
    }
  })

  it('Drawing A looks different for different accelerations', () => {
    const a = renderToStaticMarkup(createElement(DrawingA, { result: at(0.5), accelerationLabel: '0.5g' }))
    const b = renderToStaticMarkup(createElement(DrawingA, { result: at(2), accelerationLabel: '2g' }))
    expect(a).not.toBe(b)
  })

  it('the captions give the worked moment and three-part look-at items, with the module\'s numbers', () => {
    const part1 = renderToStaticMarkup(createElement(Part1Caption))
    expect(part1).toContain('How to read this diagram.')
    expect(part1).toContain('A worked moment.')
    expect(part1).toContain('0.64 seconds')
    expect(part1).toContain('1.50 metres')
    expect(part1.match(/Look at:/g)?.length).toBe(3)
    expect(part1.match(/What it means:/g)?.length).toBe(3)
    expect(part1.match(/Why it matters:/g)?.length).toBe(3)
    const a = renderToStaticMarkup(createElement(DrawingACaption))
    expect(a).toContain('How to read Drawing A.')
    expect(a).toContain('0.45 seconds')
    expect(a).toContain('0.90 s')
    expect(a.match(/Look at:/g)?.length).toBe(1)
  })

  it('the tutor\'s first prompts point to the white marker by name and give no verdict', () => {
    for (const choice of CHOICES) {
      const html = renderToStaticMarkup(createElement(EquivalencePrincipleTutor, { predictionChoice: choice, result: at(1) }))
      expect(html).toContain('white marker')
      expect(html).not.toContain('two graphs')
      expect(html).not.toContain('Your guess, marked.')
    }
  })

  it('the explanation marks the guess, uses the module\'s numbers, and names the real test', () => {
    for (const choice of CHOICES) {
      const html = renderToStaticMarkup(createElement(EquivalencePrincipleExplanation, { predictionChoice: choice, result: at(1) }))
      expect(html).toContain('Your guess, marked.')
      expect(html).toContain(choice === 'sameWay' ? 'the same way in the two cabins' : 'differently in the two cabins')
      expect(html).toContain('0.64 seconds')
      expect(html).toContain('A word of care.')
      expect(html).toContain('MICROSCOPE')
      expect(html).not.toContain('NaN')
    }
  })

  it('the explanation adds the free-fall point with a NASA photograph, its credit and caption, and renumbers the later points', () => {
    const html = renderToStaticMarkup(createElement(EquivalencePrincipleExplanation, { predictionChoice: 'sameWay', result: at(1) }))
    expect(html).toContain('3. The same idea, the other way round: free fall.')
    expect(html).toContain('about 90 percent')
    expect(html).toContain('88.8 percent at about 250 miles up')
    expect(html).toContain('gives 88.5 percent')
    expect(html).toContain('about 88 to 90 pounds')
    expect(html).toContain('about 17,000 miles an hour: NASA says 17,500, and a circular orbit at the station')
    expect(html).toContain('works out at 17,160')
    expect(html).toContain('images/gravity-equivalence/iss036e018295-nasa-water-bubble.jpg')
    expect(html).toContain('Image: NASA (Johnson Space Center)')
    // the re-audit's corrections to the photograph: the image is refracted (not reflected), no photographer is claimed, and the round shape is surface tension
    expect(html).toContain('her face appears upside down in the bubble')
    expect(html).not.toContain('reflection')
    expect(html).toContain('The NASA record names no photographer')
    expect(html).not.toContain('photographed by astronauts')
    expect(html).toContain('Water pulls itself into the shape with the smallest surface, a')
    for (const part of ['What you are looking at.', 'Why it matters.', 'Where the real picture comes from.']) expect(html).toContain(part)
    expect(html).toContain('4. This is where Einstein started.')
    expect(html).toContain('5. A word of care.')
    // The free-fall point comes after the equivalence principle and before Einstein's starting point.
    expect(html.indexOf('2. This is called the equivalence principle.')).toBeLessThan(html.indexOf('3. The same idea'))
    expect(html.indexOf('3. The same idea')).toBeLessThan(html.indexOf('4. This is where Einstein started.'))
    // The page claims no more than the draft: no claim that free fall and empty space look the same from inside.
    expect(html).not.toContain('gravity can seem to disappear')
  })

  it('point 5 says MICROSCOPE found no difference to within a few parts in 10^15 and gathered about five months of data', () => {
    const html = renderToStaticMarkup(createElement(EquivalencePrincipleExplanation, { predictionChoice: 'sameWay', result: at(1) })).replace(/<!-- -->/g, '')
    expect(html).toContain('found no difference, to within a few parts in a thousand million million (about 2.7 in 10<sup>15</sup>, CNES)')
    expect(html).toContain('two and a half years in orbit and gathered about 5 months')
    expect(html).not.toContain('about one part in a thousand million million')
  })

  it('points 6 and 7 carry the module\'s numbers and point to Experiments 2 to 4 and Cosmic Horizons 8', () => {
    const html = renderToStaticMarkup(createElement(EquivalencePrincipleExplanation, { predictionChoice: 'sameWay', result: at(1) })).replace(/<!-- -->/g, '')
    expect(html).toContain('6. How sure are we?')
    expect(html).toContain('7. Where next?')
    expect(html).toContain('−1.5 ± 2.3 ± 1.5 parts in 10<sup>15</sup>')
    expect(html).toContain('0.0 ± 1.1 ± 2.3')
    expect(html).toContain('no sign of unaccounted systematic errors')
    expect(html).toContain('between about 4 and 19 million times')
    expect(html).toContain('Nobili and Anselmi, 2025')
    expect(html).toContain('Cosmic Horizons 8')
    expect(html).toContain('<strong>Experiment 2</strong>')
    expect(html.indexOf('5. A word of care.')).toBeLessThan(html.indexOf('6. How sure are we?'))
    expect(html.indexOf('6. How sure are we?')).toBeLessThan(html.indexOf('7. Where next?'))
    expect(html.indexOf('7. Where next?')).toBeLessThan(html.indexOf('Try other accelerations in Part 2'))
  })

  it('the words shown after the explanation are the five in the draft, with the module\'s numbers, and the Words box above Part 1 does not hold them', () => {
    const entries = afterExplanationEntries()
    expect(entries.map((e) => e.term)).toEqual(['Free fall', 'Weightless', 'Orbit', 'Surface tension', 'Eötvös parameter (η)'])
    expect(entries[1].meaning).toContain('88 to 90 percent')
    expect(entries[4].meaning).toContain('−1.5 ± 2.3 ± 1.5')
    const atRest = renderToStaticMarkup(createElement(EquivalencePrincipleExperiment, {}))
    for (const e of entries) expect(atRest).not.toContain(`<strong>${e.term}:</strong>`)
  })
})
