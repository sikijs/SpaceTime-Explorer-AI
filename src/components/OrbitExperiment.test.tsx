import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { PART_ONE_PUSHES, runOrbitExperiment } from '../physics/orbitExperiment'
import type { OrbitOutcome, YesNo } from '../physics/orbitExperiment'
import { OrbitDrawing, OrbitExperiment, OutcomeGraph, Part1Caption, Part2Caption, PushStrengthExplanation } from './OrbitExperiment'
import { OrbitExplanation, OrbitTutor } from './OrbitTutor'
import { OumuamuaOrbitFigure } from './OrbitRealPictures'
import { OrbitFieldGuide } from './OrbitFieldGuide'

// Render checks only (no browser): nothing crashes, no "NaN" is drawn, and the white marks appear exactly when a guess is given and the
// graph is complete. They do not check how the page looks.
const OUTCOMES: OrbitOutcome[] = ['falls-in', 'escapes', 'orbits']
const ANSWERS: YesNo[] = ['yes', 'no']
const PHRASE: Record<OrbitOutcome, string> = { 'falls-in': 'falls in', escapes: 'flies away', orbits: 'orbits' }
const RUNS = [
  { key: 'weak' as const, fraction: 0.2, outcome: 'falls-in' as const },
  { key: 'strong' as const, fraction: 2, outcome: 'escapes' as const },
  { key: 'inBetween' as const, fraction: 1, outcome: 'orbits' as const },
]
const path = (fraction: number) => runOrbitExperiment(1, 1, fraction).trajectory

describe('Gravity 6 renders', () => {
  it('the page renders at rest: Part 1, words box, links note and Start over, but no later Part and no white mark', () => {
    const html = renderToStaticMarkup(createElement(OrbitExperiment, {}))
    expect(html).toContain('Part 1: Predict, then watch')
    expect(html).toContain('Words and formulas')
    expect(html).toContain('Want to know more?')
    expect(html).toContain('Start over')
    expect(html).not.toContain('Change predictions')
    expect(html).not.toContain('Part 2: Now try it yourself')
    expect(html).not.toContain('Part 3: The results')
    expect(html).not.toContain('Part 4: The tutor')
    expect(html).not.toContain('#ffffff')
    expect(html).not.toContain('NaN')
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })

  it('the introduction explains the Parts, says guesses never change the pictures, and keeps the approved question', () => {
    const html = renderToStaticMarkup(createElement(OrbitExperiment, {}))
    expect(html.indexOf('How this page is laid out.')).toBeGreaterThan(-1)
    expect(html).toContain('Your guesses never change the real pictures or the numbers')
    expect(html).toContain('Why do planets go around the Sun')
    expect(html).toContain('Experiment 4 (curved spacetime)')
    expect(html).toContain('one tenth of its starting distance')
    expect(html).toContain('is set to 1, and the object’s starting distance from it is set to 1')
    expect(html).toContain('Pull (of the mass)')
  })

  it('links are held back until after the tutor; formulas and the unit are held back until all three pushes have run', () => {
    const html = renderToStaticMarkup(createElement(OrbitExperiment, {}))
    expect(html).not.toContain('nasa.gov/learn')
    expect(html).not.toContain('esa.int')
    expect(html).toContain('appear after the tutor')
    expect(html).not.toContain('square root of 2')
    expect(html).not.toContain('Escape speed')
    expect(html).toContain('after you have run all three pushes')
  })

  it('the Part 1 buttons use plain names with push strength numbers and no percent sign', () => {
    const html = renderToStaticMarkup(createElement(OrbitExperiment, {}))
    expect(html).toContain('A very weak push (push strength 20)')
    expect(html).toContain('A very strong push (push strength 200)')
    expect(html).toContain('A push in between (push strength 100)')
    expect(html).not.toContain('% of circular')
  })

  it('the drawing is labelled: mass, object start, push arrow', () => {
    const html = renderToStaticMarkup(
      createElement(OrbitDrawing, { paths: [], arrow: { fraction: 0.2, color: '#f59e0b', label: 'Push (straight up)' }, ariaLabel: 'x' })
    )
    for (const text of ['Fixed mass', 'Object (start)', 'Push (straight up)']) expect(html).toContain(text)
    expect(html).not.toContain('#ffffff')
    expect(html).not.toContain('NaN')
  })

  it('the drawing says where a path continues beyond the picture, for the strong push but not for the weak one', () => {
    const strong = renderToStaticMarkup(
      createElement(OrbitDrawing, { paths: [{ id: 'a', label: 'push 200', color: '#f59e0b', points: path(2) }], arrow: null, ariaLabel: 'x' })
    )
    const weak = renderToStaticMarkup(
      createElement(OrbitDrawing, { paths: [{ id: 'a', label: 'push 20', color: '#f59e0b', points: path(0.2) }], arrow: null, ariaLabel: 'x' })
    )
    expect(strong).toContain('continues beyond the picture')
    expect(weak).not.toContain('continues beyond the picture')
  })

  it('the arrow grows with the push', () => {
    const arrow = (fraction: number) =>
      renderToStaticMarkup(createElement(OrbitDrawing, { paths: [], arrow: { fraction, color: '#f59e0b', label: 'p' }, ariaLabel: 'x' }))
    expect(arrow(0.2)).not.toBe(arrow(2))
  })

  it('the graph shows its rows, axis and note before the line is drawn, with no white mark', () => {
    const html = renderToStaticMarkup(createElement(OutcomeGraph, { partOneRuns: RUNS.slice(0, 1), complete: false, guesses: { weak: 'falls-in', strong: 'escapes', inBetween: 'yes' } }))
    for (const text of ['Flies away', 'Orbits', 'Falls in', 'Push strength (a fixed scale, 0 to 200)', 'push 20', 'The full line appears after all three pushes have run.']) {
      expect(html).toContain(text)
    }
    expect(html).not.toContain('YOUR GUESS')
    expect(html).not.toContain('edge at about')
    expect(html).not.toContain('NaN')
  })

  it('once all three have run, the line with its two edges and three white marks appear, whatever the guess', () => {
    for (const weak of OUTCOMES) {
      for (const strong of OUTCOMES) {
        for (const middle of ANSWERS) {
          const html = renderToStaticMarkup(createElement(OutcomeGraph, { partOneRuns: RUNS, complete: true, guesses: { weak, strong, inBetween: middle } }))
          expect(html.match(/YOUR GUESS/g)?.length).toBe(3)
          expect(html).toContain('edge at about 43')
          expect(html).toContain('edge at about 141')
          expect(html).toContain(PHRASE[weak])
          expect(html).toContain(PHRASE[strong])
          expect(html).toContain(middle === 'yes' ? 'yes: something different in between' : 'no: nothing different in between')
          expect(html).not.toContain('NaN')
        }
      }
    }
    expect(renderToStaticMarkup(createElement(OutcomeGraph, { partOneRuns: RUNS, complete: true, guesses: null }))).not.toContain('YOUR GUESS')
  })

  it('a ring sits on the row the learner chose and the rows differ between guesses', () => {
    const ringsFor = (weak: OrbitOutcome) =>
      renderToStaticMarkup(createElement(OutcomeGraph, { partOneRuns: RUNS, complete: true, guesses: { weak, strong: 'escapes', inBetween: 'yes' } })).match(/<circle[^>]*r="11"[^>]*>/g)
    expect(ringsFor('falls-in')).not.toEqual(ringsFor('escapes'))
    expect(ringsFor('falls-in')).not.toEqual(ringsFor('orbits'))
  })

  it('Part 2 pink dots appear on the graph and carry no white mark', () => {
    const html = renderToStaticMarkup(
      createElement(OutcomeGraph, { partOneRuns: RUNS, complete: true, guesses: null, part2Runs: [{ fraction: 0.6, outcome: 'orbits' }] })
    )
    expect(html).toContain('#f472b6')
    expect(html).not.toContain('YOUR GUESS')
  })

  it('Part 1 caption: worked moment from the module, three-part look-fors added as features appear', () => {
    const none = renderToStaticMarkup(createElement(Part1Caption, { runsDone: 0 }))
    const one = renderToStaticMarkup(createElement(Part1Caption, { runsDone: 1 }))
    const three = renderToStaticMarkup(createElement(Part1Caption, { runsDone: 3 }))
    for (const html of [none, one, three]) {
      expect(html).toContain('How to read this diagram.')
      expect(html).toContain('A worked moment.')
      expect(html).toContain('0.02')
      expect(html).toContain('0.04 ÷ 1.96')
    }
    expect(none).not.toContain('Look at:')
    expect(one.match(/Look at:/g)?.length).toBe(2)
    expect(three.match(/Look at:/g)?.length).toBe(3)
    expect(three.match(/What it means:/g)?.length).toBe(3)
    expect(three.match(/Why it matters:/g)?.length).toBe(3)
    expect(one).not.toContain('about 43')
    expect(three).toContain('about 43 and about 141')
  })

  it('Part 2 caption: worked push 60 from the module and three look-fors', () => {
    const html = renderToStaticMarkup(createElement(Part2Caption))
    expect(html).toContain('0.36 ÷ 1.64')
    expect(html).toContain('heavy teal (blue-green) line')
    expect(html).toContain('edge at about')
    expect(html).toContain('grey lines')
    expect(html).not.toContain('Part 1 caption')
    expect(html).toContain('0.22')
    expect(html.match(/Look at:/g)?.length).toBe(3)
    expect(html).not.toContain('NaN')
  })

  it('the push-strength explanation gives the yardstick and the page\'s own numbers, and the page holds it back at rest', () => {
    const html = renderToStaticMarkup(createElement(PushStrengthExplanation))
    for (const text of ['circular-orbit speed', 'perfect circle', 'the square root of 1, which is 1', 'exactly 1', 'half of it: a starting speed of 0.5', 'twice it: a starting speed of 2', 'a fifth of it: a starting speed of 0.2', 'Why this yardstick?', 'Where does that number come from, and does it depend on anything?', 'swinging a ball round on a string', 'the square root of (pull ÷ distance)', 'circular-orbit speed would be 2', 'it would be 0.5']) {
      expect(html).toContain(text)
    }
    expect(html).not.toContain('NaN')
    expect(renderToStaticMarkup(createElement(OrbitExperiment, {}))).not.toContain('What “push strength” means.')
  })

  it("the tutor's prompts point to the white marks by name and give no verdict", () => {
    const html = renderToStaticMarkup(createElement(OrbitTutor, { slowPrediction: 'falls-in', fastPrediction: 'escapes', inBetweenPrediction: 'yes' }))
    expect(html).toContain('What happened to each of the three pushes')
    expect(html).not.toContain('It falls into the mass')
    expect(html).not.toContain('always falls in')
  })

  it('the explanation marks all three guesses in every combination, with the module numbers', () => {
    for (const weak of OUTCOMES) {
      for (const strong of OUTCOMES) {
        for (const middle of ANSWERS) {
          const html = renderToStaticMarkup(createElement(OrbitExplanation, { slowPrediction: weak, fastPrediction: strong, inBetweenPrediction: middle }))
          expect(html).toContain('Your guesses, marked.')
          expect(html).toContain('a wide band of pushes, from about 43 to about 141')
          expect(html).toContain('1.2 times the start distance')
          expect(html).toContain('49 times')
          expect(html).toContain('Experiment 4 (curved spacetime)')
          expect(html).toContain('pale yellow dot')
          expect(html).toContain('how wide it is, not how heavy it is')
          expect(html).toContain('as close as 0.02')
          expect(html).toContain('as close as 0.11')
          expect(html).toContain('radius of 0.2, the edge would move up to about 58')
          expect(html).toContain('down to about 31')
          expect(html).not.toContain('always falls in')
          expect(html).not.toContain('NaN')
          expect(html.match(/That (matches|is different from)/g)?.length).toBe(3)
        }
      }
    }
    expect(PART_ONE_PUSHES.weak).toBe(0.2)
  })

  it('the tutor\'s point 8 (real orbits and a real escape) uses the module\'s numbers and carries the "Two limits" paragraph', () => {
    const html = renderToStaticMarkup(createElement(OrbitExplanation, { slowPrediction: 'falls-in', fastPrediction: 'escapes', inBetweenPrediction: 'yes' })).replace(/<!-- -->/g, '')
    expect(html).toContain('8. Real orbits and a real escape.')
    expect(html).toContain('five miles per second')
    expect(html).toContain('about 8 kilometres a second')
    expect(html).toContain('16 × 90 = 1,440 minutes, which is 24 hours')
    expect(html).toContain('7.8 × 3,600 = 28,080')
    expect(html).toContain('about 28,000 kilometres an hour')
    expect(html).toContain('not bound by gravity to the Sun')
    expect(html).toContain('hyperbolic orbit')
    expect(html).toContain('87.3 kilometres a second')
    expect(html).toContain('38.3 kilometres a second relative to the Sun')
    expect(html).toContain('1.414 × 7.8 ≈ 11 kilometres a second')
    expect(html).toContain('The astronauts float because they and the station are falling all the time')
    expect(html).toContain('Two limits.')
    expect(html).toContain('about 7.5 at 800 kilometres and about 3 at 35,786 kilometres')
    expect(html).toContain('No page I read states it.')
    expect(html).not.toContain('NaN')
  })

  it('the orbit chart shows ESO\'s credit and licence, says white is ESO\'s own colour, names no distance from the Sun and carries no guess mark', () => {
    const html = renderToStaticMarkup(createElement(OumuamuaOrbitFigure, {})).replace(/<!-- -->/g, '')
    expect(html).toContain('gravity-orbits/eso1737c-oumuamua-orbit.jpg')
    expect(html).toContain('ESO/K. Meech et al.')
    expect(html).toContain('CC BY 4.0')
    expect(html).toContain('Shown unchanged')
    expect(html).toContain('How to read this diagram.')
    expect(html).toContain('This white is ESO’s own colour for the path.')
    expect(html.match(/Look at:/g)?.length).toBe(2)
    expect(html.match(/What it means:/g)?.length).toBe(2)
    expect(html.match(/Why it matters:/g)?.length).toBe(2)
    expect(html).toContain('Where the real picture comes from.')
    expect(html).toContain('carries no guess mark')
    expect(html).toContain('87.3 kilometres a second')
    expect(html).not.toMatch(/\d[\d.,]* ?(au|AU|million km|million kilometres)/)
    expect(html).not.toContain('NaN')
  })

  it('the three new links appear only after the tutor, and the always-visible note stays truthful', () => {
    const html = renderToStaticMarkup(createElement(OrbitExperiment, {}))
    expect(html).not.toContain('eso.org/public/news/eso1737')
    expect(html).not.toContain('space-station-facts-and-figures')
    expect(html).toContain('The tutor ends with two real examples, and their sources are listed after it.')
    expect(html).not.toContain('there is no research paper to cite for it.</p>')
  })

  it('after one push the tutor already shows its first question (reworded for one push), with a note and no Continue button', () => {
    const base = { slowPrediction: 'falls-in' as const, fastPrediction: 'escapes' as const, inBetweenPrediction: 'yes' as const }
    for (const watched of [1, 2]) {
      const html = renderToStaticMarkup(createElement(OrbitTutor, { ...base, pushesWatched: watched })).replace(/<!-- -->/g, '')
      expect(html).toContain('Let&#x27;s reflect on what you observed')
      expect(html).toContain('What happened to the push you have run so far? Say what you saw on the path.')
      expect(html).toContain('<textarea')
      expect(html).toContain(`Pushes watched: ${watched} of 3.`)
      expect(html).toContain(watched === 1 ? 'after you run the other two pushes.' : 'after you run the other push.')
      expect(html).toContain('Your answer above is kept.')
      expect(html).not.toContain('>Continue<')
      expect(html).not.toContain('Real orbits and a real escape')
      expect(html).not.toContain('Your guesses, marked.')
    }
  })

  it('after all three pushes the tutor shows the original question and its Continue button, and no waiting note', () => {
    const base = { slowPrediction: 'falls-in' as const, fastPrediction: 'escapes' as const, inBetweenPrediction: 'yes' as const }
    for (const props of [{ ...base, pushesWatched: 3 }, base]) {
      const html = renderToStaticMarkup(createElement(OrbitTutor, props)).replace(/<!-- -->/g, '')
      expect(html).toContain('What happened to each of the three pushes? Say what you saw on each path.')
      expect(html).toContain('>Continue<')
      expect(html).not.toContain('Pushes watched:')
      expect(html).not.toContain('What happened to the push you have run so far')
    }
  })

  it('under the Run button, Part 1 says plainly that Run must be pressed three times, with the count', () => {
    const html = renderToStaticMarkup(createElement(OrbitExperiment, {})).replace(/<!-- -->/g, '')
    expect(html).toContain('You need to press Run three times, once for each push.')
    expect(html).toContain('Choose a push, press Run and watch it.')
    expect(html).toContain('until all three have a ✓.')
    expect(html).toContain('Pushes watched: 0 of 3.')
    expect(html).not.toContain('All three pushes watched (3 of 3).')
  })
})

describe('Gravity 6 field guide (Step 10)', () => {
  const html = () => renderToStaticMarkup(createElement(OrbitFieldGuide)).replace(/<!-- -->/g, '')

  it('has its heading and all nine sections', () => {
    const h = html()
    expect(h).toContain('The orbits field guide')
    for (const title of [
      'Myth, fact or still a mystery?',
      'What real orbits look like: ovals',
      'Faster when near, slower when far',
      'How long a year is: size decides the time',
      'Escaping for real',
      'Borrowing a planet’s motion (gravity assist)',
      'A timeline',
      'How sure are we?',
      'Where the sources differ, and what this guide does not tell you',
    ]) {
      expect(h).toContain(title)
    }
  })

  it('draws the three ovals with labels, marks the imagined one, and has a caption with the three-part look-for items', () => {
    const h = html()
    for (const label of ['Mercury', 'Halley’s comet', 'An imagined oval', 'imagined, not a real body', 'Sun (at a focus)', 'empty focus', 'near point', 'far point']) expect(h).toContain(label)
    for (const x of ['How to read this diagram.', 'A worked moment.', 'Look at:', 'What it means:', 'Why it matters:', 'Where the real picture comes from.']) expect(h).toContain(x)
    expect(h).toContain('eccentricity 0.967')
    expect(h).toContain('3.00 × near point')
    expect(h).not.toContain('NaN')
  })

  it("works the Halley check (75.99 against 76.1, a far point of 35.3 AU) and the Moon's area-rule check", () => {
    const h = html()
    for (const x of ['75.99 years', '76.1 years', '35.3 AU', '5,774', '1.116', '1.115']) expect(h).toContain(x)
    expect(h).toContain('calculated here')
  })

  it("states the sources' numbers: 1609 and 1619, 11.186 km/s, 17.0 km/second, 130 MPH, 1986", () => {
    const h = html()
    for (const x of ['1609', '1619', '11.186', '17.0 km/second', '130 MPH', '9 February 1986', '25 August 2012', '10,759']) expect(h).toContain(x)
  })

  it('does not claim Voyager left the Sun’s gravity, give a Newton year, or show a copied image', () => {
    const h = html()
    expect(h).toContain('it does not say that Voyager has left the Sun’s gravity')
    expect(h).not.toContain('1687')
    expect(h).not.toContain('Sputnik is')
    expect(h).not.toContain('<img')
  })

  it('has six links that open in a new tab, none of them repeated from the five after the tutor', () => {
    const h = html()
    expect((h.match(/target="_blank"/g) ?? []).length).toBe(6)
    expect(h).toContain('science.nasa.gov/learn/basics-of-space-flight/primer/')
    expect(h).not.toContain('chapter3-4')
    expect(h).not.toContain('Types_of_orbits')
  })

  it('does not appear in the page before the tutor has explained', () => {
    const page = renderToStaticMarkup(createElement(OrbitExperiment, {}))
    expect(page).not.toContain('The orbits field guide')
  })
})
