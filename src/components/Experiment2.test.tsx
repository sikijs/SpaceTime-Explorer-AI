import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { guessPositionsOnStrip } from '../physics/twoClockExperiment'
import { ClockReadouts, Experiment2, StripCaption, TwoClockStrip } from './Experiment2'
import { TwoClocksFieldGuide, TwoClocksGoingFurther, TwoWatches } from './TwoClocksFieldGuide'
import { RoomFrameDrawing, TwoClocksHook, UsnoRackFigure } from './TwoClocksIntroPictures'
import { Experiment2Explanation, Experiment2Tutor } from './Experiment2Tutor'

// Render checks only (no browser): nothing crashes, no "NaN" is drawn, and the white guess marks appear exactly when guesses are
// given. They do not check how the page looks.
const DURATIONS = [5, 10, 20, 30, 60]
const GUESSES: Array<[number, number]> = [[0, 0], [7, 12], [10, 10], [20, 20], [500, -4], [-4, 500]]

describe('Relativity 2 renders', () => {
  it('the whole page renders at rest: Part 1, link, words box and Start over, but no later Part, no marks and no formulas', () => {
    const html = renderToStaticMarkup(createElement(Experiment2, {}))
    expect(html).toContain('Part 1: Predict, then watch')
    expect(html).toContain('Words and formulas')
    expect(html).toContain('Want to know more?')
    expect(html).toContain('Start over')
    expect(html).not.toContain('Run Again')
    expect(html).not.toContain('Change prediction')
    expect(html).not.toContain('Part 2: Now try it yourself')
    expect(html).not.toContain('Part 3: The results')
    expect(html).not.toContain('Part 4: The tutor')
    expect(html).not.toContain('YOUR GUESS for')
    expect(html).not.toContain('Formulas:')
    expect(html).not.toContain('NaN')
  })

  it('Start over is greyed out at rest', () => {
    const html = renderToStaticMarkup(createElement(Experiment2, {}))
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })

  it('the strip draws a white mark for each clock only when guesses are given, for every duration and pair of guesses', () => {
    for (const duration of DURATIONS) {
      const none = renderToStaticMarkup(createElement(TwoClockStrip, { duration, pink: false, guesses: null, label: 'x' }))
      expect(none).not.toContain('YOUR GUESS for')
      for (const [a, b] of GUESSES) {
        const html = renderToStaticMarkup(createElement(TwoClockStrip, { duration, pink: false, guesses: { a, b }, label: 'x' }))
        expect(html).toContain(`YOUR GUESS for Clock A: ${a} seconds`)
        expect(html).toContain(`YOUR GUESS for Clock B: ${b} seconds`)
        expect(html).not.toContain('NaN')
        const marks = guessPositionsOnStrip(duration, a, b)
        const off = [marks.clockA.offEdge, marks.clockB.offEdge].filter((e) => e !== null).length
        expect(html.split('(off the scale)').length - 1).toBe(off)
      }
    }
  })

  it('the strip is labelled and its numbers come from the duration', () => {
    const html = renderToStaticMarkup(createElement(TwoClockStrip, { duration: 10, pink: false, guesses: { a: 7, b: 12 }, label: 'x' }))
    for (const text of ['Clock A', 'Clock B', 'Event A, START', 'Event B, END', 'elapsed: 10 seconds', '00:00:00', '00:00:10', '0 s', '10 s', '20 s']) {
      expect(html).toContain(text)
    }
  })

  it('Drawing A is pink and says "your length", and carries no white mark', () => {
    const html = renderToStaticMarkup(createElement(TwoClockStrip, { duration: 20, pink: true, guesses: null, label: 'x' }))
    expect(html).toContain('#f472b6')
    expect(html).toContain('Event B, END (your length)')
    expect(html).toContain('40 s')
    expect(html).not.toContain('YOUR GUESS')
  })

  it('the captions give the worked moment and three-part look-at items, and the guess item only for Part 1', () => {
    const part1 = renderToStaticMarkup(createElement(StripCaption, { name: 'the Event Interval strip', duration: 10, guesses: true, pink: false }))
    expect(part1).toContain('A worked moment.')
    expect(part1).toContain('00:00:10 − 00:00:00 = 10 seconds')
    expect(part1.match(/Look at:/g)?.length).toBe(3)
    expect(part1.match(/What it means:/g)?.length).toBe(3)
    expect(part1.match(/Why it matters:/g)?.length).toBe(3)
    const drawing = renderToStaticMarkup(createElement(StripCaption, { name: 'Drawing A', duration: 20, guesses: false, pink: true }))
    expect(drawing.match(/Look at:/g)?.length).toBe(2)
    expect(drawing).not.toContain('YOUR GUESS')
    expect(drawing).toContain('00:00:20 − 00:00:00 = 20 seconds')
  })

  it('each clock is read separately and both show the same time', () => {
    const html = renderToStaticMarkup(createElement(ClockReadouts, { duration: 10, time: 10, running: false, label: 'Clocks' }))
    expect(html.match(/00:00:10/g)?.length).toBe(2)
    const mid = renderToStaticMarkup(createElement(ClockReadouts, { duration: 10, time: 5, running: true, label: 'Clocks' }))
    expect(mid.match(/00:00:05/g)?.length).toBe(2)
    expect(mid).toContain('running...')
  })

  it('the tutor asks first, and shows no explanation or verdict before its last step', () => {
    const html = renderToStaticMarkup(createElement(Experiment2Tutor, { predictionA: 7, predictionB: 12, durationSeconds: 10 }))
    expect(html).toContain('Look at the two clocks and at both rows of the strip')
    expect(html).not.toContain('Your guesses, marked')
    expect(html).not.toContain('NaN')
  })

  it('the explanation marks each guess, then gives points 1 to 7 once and in order, with the module\'s numbers', () => {
    for (const [a, b] of [[7, 12], [10, 10]] as const) {
      const html = renderToStaticMarkup(createElement(Experiment2Explanation, { predictionA: a, predictionB: b, durationSeconds: 10 }))
      const order = ['Your guesses, marked.', '1. Why your guesses did not change the clocks.', '2. What “agree” means.', '3. Real clocks have to be kept in agreement.', '4. How close is “in agreement”?', '5. Even one “clock” can be a team.', '6. Two ordinary watches.', '7. What comes next.']
      let at = -1
      for (const heading of order) {
        const found = html.indexOf(heading)
        expect(found).toBeGreaterThan(at)
        expect(html.indexOf(heading, found + 1)).toBe(-1)
        at = found
      }
      expect(html).toContain('difference between their elapsed times is 0 seconds')
      expect(html).not.toContain('NaN')
    }
    const wrong = renderToStaticMarkup(createElement(Experiment2Explanation, { predictionA: 7, predictionB: 12, durationSeconds: 10 }))
    expect(wrong).toContain('3 seconds less')
    expect(wrong).toContain('2 seconds more')
    const right = renderToStaticMarkup(createElement(Experiment2Explanation, { predictionA: 10, predictionB: 10, durationSeconds: 10 }))
    expect(right).toContain('is the same as')
  })
})

describe('Relativity 2 added detail, part A: the introduction (2026-12-06)', () => {
  const page = () => renderToStaticMarkup(createElement(Experiment2, {}))

  it('opens with the hook, before "The question"', () => {
    const html = page()
    expect(html).toContain('A nanosecond is one billionth of a second.')
    expect(html).toContain('within 20 of those nanoseconds')
    expect(html.indexOf('A nanosecond is one billionth of a second.')).toBeLessThan(html.indexOf('The question.'))
  })

  it('the hook asks the question and gives no answer, and brings in nothing later (spec exclusions, CLAUDE.md §12)', () => {
    const hook = renderToStaticMarkup(createElement(TwoClocksHook, {}))
    expect(hook).toContain('Will they agree?')
    const lower = hook.toLowerCase()
    for (const word of ['10 seconds', 'dilation', 'simultan', 'gravity', 'moving clock', 'proper time', 'will agree', 'will not agree', 'will disagree', 'always agree', 'best-known']) {
      expect(lower).not.toContain(word)
    }
  })

  it('draws the room as a reference frame, labelled, with a caption, a worked moment and the source line', () => {
    const html = renderToStaticMarkup(createElement(RoomFrameDrawing, {}))
    for (const text of ['Clock A', 'Clock B', 'person', 'one reference frame', 'distance stays the same', 'How to read this drawing.', 'A worked moment.', 'Look at:', 'What it means:', 'Why it matters:', 'Where the real picture comes from.', 'own words']) {
      expect(html).toContain(text)
    }
    expect(html).not.toContain('NaN')
  })

  it('draws nothing in white and does not call anything a guess (white is the learner\'s guess)', () => {
    const html = renderToStaticMarkup(createElement(RoomFrameDrawing, {})).toLowerCase()
    expect(html).not.toContain('#ffffff')
    expect(html).not.toContain('your guess')
  })

  it('shows the rack photograph with its credit, licence and "where it comes from", and puts the Schriever readings photograph nowhere on the page', () => {
    const html = page()
    expect(html).toContain('images/relativity-two-clocks/usno-rack.jpg')
    const figure = renderToStaticMarkup(createElement(UsnoRackFigure, {}))
    expect(figure).toContain('US Naval Observatory')
    expect(figure).toContain('public domain')
    expect(figure).toContain('Where the real picture comes from.')
    expect(figure).toContain('Wikimedia Commons describes')
    expect(figure).toContain('ensemble')
    // That photograph shows two displays with the same digits, so it must not appear before the learner has predicted (section 12).
    expect(html).not.toContain('schriever')
  })

  it('puts the rack photograph after the paragraph on how real clocks are checked, and the room drawing after the reference-frame box', () => {
    const html = page()
    expect(html.indexOf('Later, when a clock moves')).toBeLessThan(html.indexOf('A room seen from above'))
    expect(html.indexOf('How real clocks in different places are checked.')).toBeLessThan(html.indexOf('usno-rack.jpg'))
  })

  it('uses BIPM\'s counts in the corrected paragraph and drops the unsourced "about 90" and "rarely" wording', () => {
    const html = page()
    expect(html).toContain('450')
    expect(html).toContain('about 80 laboratories')
    expect(html).toContain('the international bureau that computes the world')
    expect(html).not.toContain('about 90')
    expect(html).not.toContain('rarely')
  })

  it('lists five links before Part 1, all opening in a new tab, with the new date', () => {
    const html = page()
    const before = html.slice(html.indexOf('Want to know more?'), html.indexOf('Part 1: Predict, then watch'))
    expect((before.match(/target="_blank"/g) ?? []).length).toBe(5)
    for (const text of ['bipm.org/en/time-department/utc', 'circular-t', 'introduction-utcnist', 'auld-lang-time', 'A blog by NIST staff']) {
      expect(before).toContain(text)
    }
    expect(before).toContain('6 December')
  })

  it('adds the new words and the two-watches formula to the box from the start, and keeps the answer formulas until the run', () => {
    const html = page()
    for (const word of ['Nanosecond', 'Time scale', 'Ensemble', 'Circular T', 'Formula: two watches']) {
      expect(html).toContain(word)
    }
    expect(html).toContain('(0.1 − 0) ÷ 32,768 × 86,400 ≈ 0.26 seconds after one day')
    expect(html).not.toContain('Worked example from this page: Clock A')
    expect(html).toContain('nanosecond, time scale, ensemble, Circular T')
  })
})

describe('Relativity 2 added detail, part B: tutor points 3 to 7, "Going further" and the field guide (2026-12-06)', () => {
  const explanation = () => renderToStaticMarkup(createElement(Experiment2Explanation, { predictionA: 7, predictionB: 12, durationSeconds: 10 }))
  const guide = () => renderToStaticMarkup(createElement(TwoClocksFieldGuide, {}))
  const further = () => renderToStaticMarkup(createElement(TwoClocksGoingFurther, {}))

  it('point 3 uses BIPM\'s counts and NIST\'s 20 nanoseconds, and drops the unsourced "about 90" and "rarely"', () => {
    const html = explanation()
    expect(html).toContain('about 450 atomic clocks in about 80 laboratories')
    expect(html).toContain('within 20 nanoseconds of each other')
    expect(html).toContain('by satellite')
    expect(html).not.toContain('about 90')
    expect(html).not.toContain('rarely')
  })

  it('points 4 to 6 carry the module\'s numbers', () => {
    const html = explanation()
    expect(html).toContain('within 20 nanoseconds of each other')
    expect(html).toContain('less than 3 nanoseconds')
    expect(html).toContain('about 20 feet of light')
    expect(html).toContain('3 nanoseconds about 3')
    expect(html).toContain('10 to 15 clocks')
    expect(html).toContain('about 0.26 seconds a day')
    expect(html).toContain('apart by about 0.26 seconds')
    expect(html).toContain('by about 1.8 seconds')
    expect(html).toContain('0.1 ÷ 32,768')
    expect(html).not.toContain('NaN')
  })

  it('point 6 says plainly that this is not what the experiment shows', () => {
    expect(explanation()).toContain('This is not what the experiment shows: the two clocks on this page are ideal, and they agree.')
  })

  it('stays inside the specification\'s exclusions: no motion, simultaneity, time dilation, acceleration or gravity', () => {
    const everything = (explanation() + further() + guide()).replace(/src="[^"]*"/g, '')
    for (const word of ['dilation', 'simultan', 'gravity', 'acceleration', 'proper time', 'leap second']) {
      expect(everything).not.toContain(word)
    }
  })

  it('does not show "Going further" or the field guide before the explanation', () => {
    expect(renderToStaticMarkup(createElement(Experiment2Tutor, { predictionA: 7, predictionB: 12, durationSeconds: 10 }))).not.toContain('The clock room')
    const html = renderToStaticMarkup(createElement(Experiment2, {}))
    expect(html).not.toContain('The clock room')
    expect(html).not.toContain('Going further')
  })

  it('lists two "Going further" links, each opening in a new tab, one flagged as a blog', () => {
    const html = further()
    expect((html.match(/target="_blank"/g) ?? []).length).toBe(2)
    expect(html).toContain('how-utcnist-works')
    expect(html).toContain('keeping-time-nist')
    expect(html).toContain('A blog by NIST staff')
    expect(html).toContain('6 December 2026')
    expect(html).toContain('No plain official page that defines a')
  })

  it('the field guide has its four stops in order and no fifth (the NASA Glenn stop was left out)', () => {
    const html = guide()
    const titles = ['1. Two watches', '2. Comparing the world', '3. One country', '4. How small is a nanosecond?']
    let at = -1
    for (const t of titles) {
      const found = html.indexOf(t)
      expect(found).toBeGreaterThan(at)
      at = found
    }
    expect(html).not.toContain('5. ')
    expect(html).not.toContain('grc.nasa.gov')
  })

  it('stop 2 shows the Schriever photograph with credit, licence and what is visible, and says the two pages differ', () => {
    const html = guide()
    expect(html).toContain('images/relativity-two-clocks/schriever-backup-clock-room.jpg')
    expect(html).toContain('Justin Todd')
    expect(html).toContain('public domain')
    expect(html).toContain('60244 300 15 47 27')
    expect(html).toContain('we do not explain them')
    expect(html).toContain('Wikimedia Commons')
    expect(html).toContain('Where the real picture comes from.')
    expect(html).toContain('some 90 other labs')
    expect(html).toContain('around 80 time laboratories')
  })

  it('the two-watches slider starts at +0.10 and 0 Hz for 7 days with the module\'s numbers and says it is not about the ideal clocks', () => {
    const html = renderToStaticMarkup(createElement(TwoWatches, {}))
    expect(html).toContain('+0.10')
    expect(html).toContain('gains 0.26 seconds a day')
    expect(html).toContain('neither gains nor loses')
    expect(html).toContain('1.85 seconds')
    expect(html).toContain('These are your own numbers')
    expect(html).toContain('They say nothing about the two ideal clocks of the experiment')
    expect(html).not.toContain('NaN')
  })

  it('stop 4 keeps the 20 and the 3 as two different comparisons', () => {
    const html = guide()
    expect(html).toContain('about 20 feet')
    expect(html).toContain('about 3 feet')
    expect(html).toContain('two different comparisons')
  })

  it('the field guide has the source note, and draws nothing in white', () => {
    const html = guide()
    expect(html).toContain('About the sources.')
    expect(html).toContain('no US Naval Observatory page could be read')
    expect(html.toLowerCase()).not.toContain('your guess')
  })
})
