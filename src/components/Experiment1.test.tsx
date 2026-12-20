import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { guessPositionOnStrip } from '../physics/clockExperiment'
import { ClockReadout, Experiment1, EventStrip, StripCaption, formatClockReading } from './Experiment1'
import { ExperimentExplanation, ExperimentTutor } from './ExperimentTutor'
import { ClockFieldGuide, ClockGoingFurther, SecondMeanings, TickCounter } from './ClockFieldGuide'
import { ClockHook, HuygensFigure, NistF2Figure, QuartzCrystalFigure, ShakesToTicksDrawing } from './ClockIntroPictures'

// Render checks only (no browser): nothing crashes, no "NaN" is drawn, and the white guess mark appears exactly when a guess
// is given. They do not check how the page looks.
const DURATIONS = [5, 10, 20, 30, 60]
const GUESSES = [0, 7, 10, 20, 500, -4]

describe('Relativity 1 renders', () => {
  it('the whole page renders at rest: Part 1, links, words box and Start over, but no later Part, no mark and no formula', () => {
    const html = renderToStaticMarkup(createElement(Experiment1, {}))
    expect(html).toContain('Part 1: Predict, then watch')
    expect(html).toContain('Words and formulas')
    expect(html).toContain('Want to know more?')
    expect(html).toContain('Start over')
    expect(html).not.toContain('Run Again')
    expect(html).not.toContain('Change prediction')
    expect(html).not.toContain('Part 2: Now try it yourself')
    expect(html).not.toContain('Part 3: The results')
    expect(html).not.toContain('Part 4: The tutor')
    expect(html).not.toContain('YOUR GUESS:')
    expect(html).not.toContain('Formula: elapsed time')
    expect(html).not.toContain('NaN')
  })

  it('Start over is greyed out at rest', () => {
    const html = renderToStaticMarkup(createElement(Experiment1, {}))
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })

  it('the strip draws the white guess only when a guess is given, for every duration and guess', () => {
    for (const duration of DURATIONS) {
      const none = renderToStaticMarkup(createElement(EventStrip, { duration, pink: false, guess: null, label: 'x' }))
      expect(none).not.toContain('YOUR GUESS:')
      for (const guess of GUESSES) {
        const html = renderToStaticMarkup(createElement(EventStrip, { duration, pink: false, guess, label: 'x' }))
        expect(html).toContain(`YOUR GUESS: ${guess} seconds`)
        expect(html).not.toContain('NaN')
        const off = guessPositionOnStrip(duration, guess).offEdge !== null
        expect(html.includes('(off the scale)')).toBe(off)
      }
    }
  })

  it('the strip is labelled and its numbers come from the duration', () => {
    const html = renderToStaticMarkup(createElement(EventStrip, { duration: 10, pink: false, guess: 7, label: 'x' }))
    for (const text of ['Event A, START', 'Event B, END', 'elapsed time: 10 seconds', '00:00:00', '00:00:10', '0 s', '10 s', '20 s']) {
      expect(html).toContain(text)
    }
  })

  it('Drawing A is pink and says "your length", and carries no white mark', () => {
    const html = renderToStaticMarkup(createElement(EventStrip, { duration: 20, pink: true, guess: null, label: 'x' }))
    expect(html).toContain('#f472b6')
    expect(html).toContain('Event B, END (your length)')
    expect(html).toContain('40 s')
    expect(html).not.toContain('YOUR GUESS')
  })

  it('the captions give the worked moment and three-part look-at items, and the guess item only for Part 1', () => {
    const part1 = renderToStaticMarkup(createElement(StripCaption, { name: 'the Event Interval strip', duration: 10, guess: 7, pink: false }))
    expect(part1).toContain('A worked moment.')
    expect(part1).toContain('00:00:10 − 00:00:00 = 10 seconds')
    expect(part1.match(/Look at:/g)?.length).toBe(3)
    expect(part1.match(/What it means:/g)?.length).toBe(3)
    expect(part1.match(/Why it matters:/g)?.length).toBe(3)
    const drawing = renderToStaticMarkup(createElement(StripCaption, { name: 'Drawing A', duration: 20, guess: null, pink: true }))
    expect(drawing.match(/Look at:/g)?.length).toBe(2)
    expect(drawing).not.toContain('YOUR GUESS')
    expect(drawing).toContain('00:00:20 − 00:00:00 = 20 seconds')
  })

  it('the clock reading formats as hours:minutes:seconds', () => {
    expect(formatClockReading(0)).toBe('00:00:00')
    expect(formatClockReading(10)).toBe('00:00:10')
    expect(formatClockReading(65)).toBe('00:01:05')
    const html = renderToStaticMarkup(createElement(ClockReadout, { seconds: 10, running: false, label: 'Clock' }))
    expect(html).toContain('00:00:10')
  })

  it('the tutor marks the guess in its explanation with the module\'s numbers and no early verdict', () => {
    const asked = renderToStaticMarkup(createElement(ExperimentTutor, { predictionSeconds: 7, durationSeconds: 10 }))
    expect(asked).toContain('Look at the clock and at the strip')
    expect(asked).not.toContain('Your guess, marked')
    expect(asked).not.toContain('NaN')
  })

  it('the explanation gives points 1 to 5 once, in order, with the module\'s numbers, for a guess of 7 and of 10', () => {
    for (const guess of [7, 10]) {
      const html = renderToStaticMarkup(createElement(ExperimentExplanation, { predictionSeconds: guess, durationSeconds: 10 }))
      const order = [
        'Your guess, marked.',
        '1. Why your guess did not change the clock.',
        '2. Elapsed time is a difference.',
        '3. A reading belongs to an event.',
        '4. According to this clock.',
        '5. Try Part 2.',
      ]
      let at = -1
      for (const heading of order) {
        const found = html.indexOf(heading)
        expect(found).toBeGreaterThan(at)
        expect(html.indexOf(heading, found + 1)).toBe(-1)
        at = found
      }
      expect(html).toContain('00:00:40 −')
      expect(html).toContain('00:00:30 = 10 seconds')
      expect(html).toContain('00:00:10 −')
      expect(html).toContain('5-second run ends at 00:00:05')
      expect(html).toContain('20-second run ends at 00:00:20')
      expect(html).not.toContain('NaN')
    }
    expect(renderToStaticMarkup(createElement(ExperimentExplanation, { predictionSeconds: 7, durationSeconds: 10 }))).toContain('3 seconds less')
    expect(renderToStaticMarkup(createElement(ExperimentExplanation, { predictionSeconds: 10, durationSeconds: 10 }))).toContain('is the same as')
  })

  it('the explanation never says "proper time" or "disagree about the time" before the next chapter (spec section 12)', () => {
    const html = renderToStaticMarkup(createElement(ExperimentExplanation, { predictionSeconds: 7, durationSeconds: 10 }))
    expect(html).not.toContain('proper time')
    expect(html).not.toContain('disagree about')
    expect(html).toContain('could disagree with it') // the one allowed sentence: nothing here can disagree
  })

  it('the tutor shows the explanation only at its last step', () => {
    const html = renderToStaticMarkup(createElement(ExperimentTutor, { predictionSeconds: 7, durationSeconds: 10 }))
    expect(html).not.toContain('1. Why your guess did not change the clock.')
  })
})

describe('Relativity 1 added detail, part A: the introduction (2026-12-06)', () => {
  const page = () => renderToStaticMarkup(createElement(Experiment1, {}))

  it('opens with the hook, before "The question"', () => {
    const html = page()
    expect(html).toContain('Look at your wrist.')
    expect(html).toContain('32,768 times')
    expect(html).toContain('9,192,631,770 of them')
    expect(html.indexOf('Look at your wrist.')).toBeLessThan(html.indexOf('The question.'))
  })

  it('the hook gives no answer to the prediction and brings in no later physics', () => {
    const hook = renderToStaticMarkup(createElement(ClockHook, {}))
    for (const word of ['10 seconds', 'relativ', 'dilation', 'gravity', 'proper time', 'Colorado', 'hair']) {
      expect(hook).not.toContain(word)
    }
  })

  it('shows the three credited pictures with their credits and licences, in the right order', () => {
    const html = page()
    expect(html).toContain('images/relativity-clock/huygens-clock.png')
    expect(html).toContain('images/relativity-clock/quartz-crystal-tuning-fork.jpg')
    expect(html).toContain('images/relativity-clock/nist-f2.jpg')
    expect(renderToStaticMarkup(createElement(HuygensFigure, {}))).toContain('Christiaan Huygens')
    expect(renderToStaticMarkup(createElement(HuygensFigure, {}))).toContain('public domain')
    expect(renderToStaticMarkup(createElement(QuartzCrystalFigure, {}))).toContain('Chribbe76')
    expect(renderToStaticMarkup(createElement(QuartzCrystalFigure, {}))).toContain('public domain')
    expect(renderToStaticMarkup(createElement(NistF2Figure, {}))).toContain('Credit: NIST')
    expect(renderToStaticMarkup(createElement(NistF2Figure, {}))).toContain('may be distributed or copied')
    expect(html.indexOf('huygens-clock.png')).toBeLessThan(html.indexOf('quartz-crystal-tuning-fork.jpg'))
    expect(html.indexOf('quartz-crystal-tuning-fork.jpg')).toBeLessThan(html.indexOf('nist-f2.jpg'))
  })

  it('every picture says where it comes from', () => {
    for (const figure of [HuygensFigure, QuartzCrystalFigure, NistF2Figure, ShakesToTicksDrawing]) {
      expect(renderToStaticMarkup(createElement(figure, {}))).toContain('Where the real picture comes from.')
    }
  })

  it('draws from shakes to ticks with the module numbers: the sums, the labels and the caption', () => {
    const html = renderToStaticMarkup(createElement(ShakesToTicksDrawing, {}))
    expect(html).toContain('32,768 ÷ 32,768 = 1')
    expect(html).toContain('9,192,631,770 ÷ 9,192,631,770 = 1')
    expect(html).toContain('1 tick = 1 second')
    expect(html).toContain('A quartz watch')
    expect(html).toContain('A cesium atomic clock')
    expect(html).toContain('counter')
    expect(html).toContain('How to read this drawing.')
    expect(html).toContain('Look at:')
    expect(html).toContain('What it means:')
    expect(html).toContain('Why it matters:')
    expect(html).not.toContain('NaN')
  })

  it('draws nothing in white (white is the learner\'s guess)', () => {
    for (const figure of [ShakesToTicksDrawing]) {
      const html = renderToStaticMarkup(createElement(figure, {}))
      expect(html.toLowerCase()).not.toContain('#ffffff')
      expect(html.toLowerCase()).not.toContain('your guess')
    }
  })

  it('lists five links before Part 1, all opening in a new tab, with the new date', () => {
    const html = page()
    const before = html.slice(html.indexOf('Want to know more?'), html.indexOf('Part 1: Predict, then watch'))
    expect((before.match(/target="_blank"/g) ?? []).length).toBe(5)
    expect(before).toContain('How Do Atomic Clocks Work?')
    expect(before).toContain('www.nist.gov/atomic-clocks')
    expect(before).toContain('6 December 2026')
  })

  it('adds the new words and the ticks formula to the box from the start, and keeps the elapsed-time formula until the run', () => {
    const html = page()
    for (const word of ['Crystal (quartz)', 'Cesium atom', 'Atomic clock', 'UTC', 'Formula: ticks']) {
      expect(html).toContain(word)
    }
    expect(html).toContain('32,768 ÷ 32,768 = 1 tick')
    expect(html).not.toContain('Formula: elapsed time')
    expect(html).toContain('crystal, cesium atom, atomic clock, UTC')
  })
})

describe('Relativity 1 added detail, part B: tutor points 6 to 8, "Going further" and the field guide (2026-12-06)', () => {
  const explanation = () => renderToStaticMarkup(createElement(ExperimentExplanation, { predictionSeconds: 7, durationSeconds: 10 }))

  it('adds points 6, 7 and 8 after point 5, with the numbers from the module', () => {
    const html = explanation()
    expect(html.indexOf('5. Try Part 2.')).toBeLessThan(html.indexOf('6. Clocks use many different repeats.'))
    expect(html.indexOf('6. Clocks use many different repeats.')).toBeLessThan(html.indexOf('7. How steady is steady?'))
    expect(html.indexOf('7. How steady is steady?')).toBeLessThan(html.indexOf('8. Who keeps the world'))
    expect(html).toContain('0.000003')
    expect(html).toContain('0.000003 × 86,400 ≈ 0.26, so the watch')
    expect(html).toContain('0.1 ÷ 32,768 ≈ 0.000003')
    expect(html).toContain('about 300 million years')
    expect(html).toContain('as of December 2026')
    expect(html).toContain('about 450')
    expect(html).toContain('about 80 laboratories')
    expect(html).not.toContain('NaN')
  })

  it('stays inside this chapter: one clock, no relativity, no proper time, no leap seconds (spec section 17)', () => {
    // The image folder is called relativity-clock, so image paths are taken out; only text the learner reads is checked.
    const everything = (explanation() + renderToStaticMarkup(createElement(ClockGoingFurther, {})) + renderToStaticMarkup(createElement(ClockFieldGuide, {}))).replace(/src="[^"]*"/g, '')
    for (const word of ['proper time', 'disagree about', 'relativ', 'dilation', 'leap second', 'GPS', 'gravity']) {
      expect(everything).not.toContain(word)
    }
  })

  it('does not show "Going further" or the field guide before the explanation', () => {
    expect(renderToStaticMarkup(createElement(ExperimentTutor, { predictionSeconds: 7, durationSeconds: 10 }))).not.toContain('The clock museum')
    const html = renderToStaticMarkup(createElement(Experiment1, {}))
    expect(html).not.toContain('The clock museum')
    expect(html).not.toContain('Going further')
  })

  it('lists ten "Going further" links, each opening in a new tab, from official sources', () => {
    const html = renderToStaticMarkup(createElement(ClockGoingFurther, {}))
    expect((html.match(/target="_blank"/g) ?? []).length).toBe(10)
    for (const host of ['nist.gov', 'bipm.org', 'jpl.nasa.gov', 'nasa.gov']) {
      expect(html).toContain(host)
    }
    expect(html).toContain('NIST-F2')
    expect(html).toContain('6 December 2026')
    expect(html).toContain('a NIST author')
  })

  it('the field guide has its six sections, in order', () => {
    const html = renderToStaticMarkup(createElement(ClockFieldGuide, {}))
    const titles = ['1. A tick counter', '2. Pendulum, crystal, atom', '3. How steady is steady?', '4. Who keeps the world', '5. A clock in deep space', '6. The next second?']
    let at = -1
    for (const t of titles) {
      const found = html.indexOf(t)
      expect(found).toBeGreaterThan(at)
      at = found
    }
  })

  it('the guide has all three photographs with credits, licence wording and "where it comes from"', () => {
    const html = renderToStaticMarkup(createElement(ClockFieldGuide, {}))
    expect(html).toContain('images/relativity-clock/deep-space-atomic-clock.jpg')
    expect(html).toContain('images/relativity-clock/ytterbium-lattice-clock.jpg')
    expect(html).toContain('Courtesy NASA/JPL-Caltech')
    expect(html).toContain('does not imply NASA')
    expect(html).toContain('Burrus/NIST')
    expect(html).toContain('may be distributed or copied')
    expect((html.match(/Where the real picture comes from/g) ?? []).length).toBe(3)
  })

  it('the steadiness table says its figures must not be ranked, and lists every row with its source', () => {
    const html = renderToStaticMarkup(createElement(ClockFieldGuide, {}))
    expect(html).toContain('do not rank the clocks by this table alone')
    for (const text of ['NIST-F1', 'NIST-F2', 'Deep Space Atomic Clock', 'one second in 20 million years', 'Optical clocks (NIST)', '5.5 × 10⁻¹⁹', '0.1 Hz off']) {
      expect(html).toContain(text)
    }
  })

  it('says plainly that the second has not changed as of December 2026', () => {
    const html = renderToStaticMarkup(createElement(ClockFieldGuide, {}))
    expect(html).toContain('As of December 2026')
    expect(html).toContain('Resolution 4')
    expect(html).toContain('9,192,631,770 cesium vibrations')
  })

  it('the tick counter starts on the quartz watch for 3 seconds with the numbers from the module', () => {
    const html = renderToStaticMarkup(createElement(TickCounter, {}))
    expect(html).toContain('98,304')
    expect(html).toContain('98,304 ÷ 32,768 = 3')
    expect(html).toContain('0.10 ÷ 32,768')
    expect(html).toContain('0.26 seconds a day')
    expect(html).toContain('These are your own numbers')
    expect(html).not.toContain('NaN')
  })

  it('draws nothing in white (white is the learner\'s guess)', () => {
    const html = renderToStaticMarkup(createElement(ClockFieldGuide, {})).toLowerCase()
    expect(html).not.toContain('your guess')
  })
  // Step 10 (2026-12-19): sections 7 to 11 of the field guide.
  it('has sections 7 to 11 after the first six, in order', () => {
    const html = renderToStaticMarkup(createElement(ClockFieldGuide, {}))
    const titles = ['6. The next second?', '7. Myth, fact or still a mystery?', '8. Three meanings of', '9. A timeline', '10. How sure are we?', '11. Where the sources differ']
    let at = -1
    for (const t of titles) {
      const found = html.indexOf(t)
      expect(found, t).toBeGreaterThan(at)
      at = found
    }
  })

  it('sorts five ideas and does not state the "not radioactive" reading as a page\'s sentence', () => {
    const html = renderToStaticMarkup(createElement(ClockFieldGuide, {}))
    for (const text of ['Fact until 1960; a myth today', 'Myth, on our reading', 'Not quite', 'Still a mystery', 'proved no more accurate or precise than existing ones']) {
      expect(html).toContain(text)
    }
    expect(html).toContain('Neither page says')
    expect(html).toContain('our reading')
  })

  it('shows the Essen and Parry photograph with its credit, licence caveat and "where it comes from"', () => {
    const html = renderToStaticMarkup(createElement(ClockFieldGuide, {}))
    expect(html).toContain('images/relativity-clock/essen-parry-caesium-clock.jpg')
    expect(html).toContain('width="620"')
    expect(html).toContain('PD-UKGov')
    expect(html).toContain('names no')
    expect(html).toContain('National Physical Laboratory')
    expect(html).toContain('Look at')
    expect(html).toContain('What it means')
    expect(html).toContain('Why it matters')
  })

  it('starts the three meanings on the Earth day with 86,400, and each button shows its own number from the module', () => {
    const html = renderToStaticMarkup(createElement(SecondMeanings, {}))
    expect(html).toContain('1/86,400th')
    expect(html).toContain('86,400</strong> seconds in one Earth day')
    expect(html).toContain('our own arithmetic')
    expect(html).not.toContain('NaN')
    const guide = renderToStaticMarkup(createElement(ClockFieldGuide, {}))
    expect(guide).toContain('794,243,384,928,000') // 9,192,631,770 x 86,400 in section 10
  })

  it('lists the timeline with the 2026 resolution and the planned 2030 decision, and says nothing is redefined', () => {
    const html = renderToStaticMarkup(createElement(ClockFieldGuide, {}))
    expect(html).toContain('Aug 1948')
    expect(html).toContain('May 1955')
    expect(html).toContain('2030 (planned)')
    expect(html).toContain('Nothing is redefined')
    const timeline = html.slice(html.indexOf('9. A timeline'), html.indexOf('10. How sure'))
    expect(timeline.indexOf('Aug 1948')).toBeGreaterThan(-1)
    expect(timeline.indexOf('Aug 1948')).toBeLessThan(timeline.indexOf('May 1955'))
  })

  it('gives both figures where sources differ, without choosing one', () => {
    const html = renderToStaticMarkup(createElement(ClockFieldGuide, {}))
    for (const text of ['around 20 parts per billion', 'a few parts per billion', 'Some 90 other labs', 'a second in 300 years', 'the first successful atomic clock', 'does not pick one']) {
      expect(html).toContain(text)
    }
  })

  it('links the new pages, each opening in a new tab', () => {
    const html = renderToStaticMarkup(createElement(ClockFieldGuide, {}))
    for (const href of ['collection.sciencemuseumgroup.org.uk/objects/co855', 'commons.wikimedia.org/wiki/File:Atomic_Clock-Louis_Essen.jpg']) {
      expect(html).toContain(href)
    }
    expect(html.match(/<a [^>]*href/g)?.length ?? 0).toBe((html.match(/target="_blank"/g) ?? []).length)
  })
})
