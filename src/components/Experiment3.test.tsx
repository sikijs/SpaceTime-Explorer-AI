import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { guessPositionOnBars, runMovingClockExperiment } from '../physics/movingClockExperiment'
import { BarsCaption, Experiment3, MovingClockBars, MovingClockReadouts, MovingClockTrack, TrackCaption } from './Experiment3'
import { Experiment3Explanation, Experiment3Tutor } from './Experiment3Tutor'
import { EverydaySpeeds, MovingClockFieldGuide, MovingClockGoingFurther, plainSeconds } from './MovingClockFieldGuide'
import { MovingClockHook, ParkerFigure, SpeedLadderDrawing } from './MovingClockIntroPictures'

// Render checks only (no browser): nothing crashes, no "NaN" is drawn, and the white guess mark appears exactly when a guess is
// given. They do not check how the page looks.
const SETTINGS: Array<[number, number]> = [[5, 0], [10, 0.5], [20, 0.8], [30, 0.1], [120, 0.99]]
const GUESSES = [0, 8.66, 10, 20, 500, -4]

describe('Relativity 3 renders', () => {
  it('the whole page renders at rest: Part 1, link, words box and Start over, but no later Part, no mark and no formula', () => {
    const html = renderToStaticMarkup(createElement(Experiment3, {}))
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
    expect(html).not.toContain('Time dilation')
    expect(html).not.toContain('NaN')
  })

  it('the introduction says what a light clock is, with the worked example, and the words box lists light clock and tick', () => {
    const html = renderToStaticMarkup(createElement(Experiment3, {}))
    expect(html).toContain('What is a light clock?')
    expect(html).toContain('15 + 15 = 30 cm per tick')
    expect(html).toContain('<strong>Light clock:</strong>')
    expect(html).toContain('<strong>Tick:</strong>')
  })

  it('the introduction explains what is tested and what happens, step by step, and the words box lists event', () => {
    const html = renderToStaticMarkup(createElement(Experiment3, {}))
    expect(html).toContain('An <strong>event</strong> is one moment at one place.')
    expect(html).toContain('<strong>Event:</strong>')
    expect(html).toContain('<strong>Start.</strong>')
    expect(html).toContain('<strong>Compare.</strong>')
    expect(html).toContain('150,000 km every second')
    expect(html).toContain('about 560,000 times faster than an airliner')
    expect(html).not.toContain('roughly 600,000 times')
    expect(html).toContain('Neither clock is broken or built differently')
  })

  it('Start over is greyed out at rest', () => {
    const html = renderToStaticMarkup(createElement(Experiment3, {}))
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })

  it('the track labels every drawn part and its numbers come from the run', () => {
    const e = runMovingClockExperiment(10, 0.5)
    const html = renderToStaticMarkup(createElement(MovingClockTrack, { experiment: e, distanceTravelled: e.distanceTravelled, label: 'x' }))
    for (const text of ['Lab clock', 'Moving clock: 5.00 light-seconds from the lab clock', 'End of run', 'Track (the moving clock', 'Distance travelled so far']) {
      expect(html).toContain(text)
    }
    expect(html).not.toContain('NaN')
    const rest = runMovingClockExperiment(10, 0)
    expect(renderToStaticMarkup(createElement(MovingClockTrack, { experiment: rest, distanceTravelled: 0, label: 'x' }))).not.toContain('NaN')
  })

  it('the bars draw a white mark only when a guess is given, for every setting and guess, and flag an off-scale guess', () => {
    for (const [d, v] of SETTINGS) {
      const e = runMovingClockExperiment(d, v)
      const none = renderToStaticMarkup(createElement(MovingClockBars, { experiment: e, pink: false, guess: null, label: 'x' }))
      expect(none).not.toContain('YOUR GUESS:')
      for (const g of GUESSES) {
        const html = renderToStaticMarkup(createElement(MovingClockBars, { experiment: e, pink: false, guess: g, label: 'x' }))
        expect(html).toContain(`YOUR GUESS: ${g} seconds`)
        expect(html).not.toContain('NaN')
        expect(html.split('(off the scale)').length - 1).toBe(guessPositionOnBars(e, g).offEdge ? 1 : 0)
      }
    }
  })

  it('the bars are labelled and carry the module\'s numbers', () => {
    const e = runMovingClockExperiment(10, 0.5)
    const html = renderToStaticMarkup(createElement(MovingClockBars, { experiment: e, pink: false, guess: 9, label: 'x' }))
    for (const text of ['Lab clock', 'Moving clock', '10.000 s', '8.660 s', '0 s', '10 s', '20 s', 'both clocks start together']) {
      expect(html).toContain(text)
    }
  })

  it('Drawing A is pink and carries no white mark', () => {
    const e = runMovingClockExperiment(20, 0.8)
    const html = renderToStaticMarkup(createElement(MovingClockBars, { experiment: e, pink: true, guess: null, label: 'x' }))
    expect(html).toContain('#f472b6')
    expect(html).toContain('12.000 s')
    expect(html).toContain('40 s')
    expect(html).not.toContain('YOUR GUESS:')
  })

  it('the captions give the worked moment and three-part look-at items, and the guess item only for Part 1', () => {
    const e = runMovingClockExperiment(10, 0.5)
    const part1 = renderToStaticMarkup(createElement(BarsCaption, { name: 'the two time bars', experiment: e, guesses: true, pink: false }))
    expect(part1).toContain('A worked moment.')
    expect(part1).toContain('10 × 0.866 = 8.660')
    expect(part1).toContain('0.340 seconds to the right of')
    expect(part1.match(/Look at:/g)?.length).toBe(3)
    expect(part1.match(/What it means:/g)?.length).toBe(3)
    expect(part1.match(/Why it matters:/g)?.length).toBe(3)
    const drawing = renderToStaticMarkup(createElement(BarsCaption, { name: 'Drawing A', experiment: runMovingClockExperiment(10, 0.8), guesses: false, pink: true }))
    expect(drawing.match(/Look at:/g)?.length).toBe(1)
    expect(drawing.match(/What it means:/g)?.length).toBe(1)
    expect(drawing.match(/Why it matters:/g)?.length).toBe(1)
    expect(drawing).not.toContain('YOUR GUESS')
    expect(drawing).toContain('10 × 0.600 = 6.000')
    const track = renderToStaticMarkup(createElement(TrackCaption))
    expect(track).toContain('How to read the track and the clocks.')
  })

  it('each clock is read from the module: the lab clock counts, the moving clock counts less', () => {
    const e = runMovingClockExperiment(10, 0.5)
    const end = renderToStaticMarkup(createElement(MovingClockReadouts, { experiment: e, time: 10, running: false, label: 'Clocks' }))
    expect(end).toContain('00:10.0')
    expect(end).toContain('00:08.7')
    const mid = renderToStaticMarkup(createElement(MovingClockReadouts, { experiment: e, time: 5, running: true, label: 'Clocks' }))
    expect(mid).toContain('00:05.0')
    expect(mid).toContain('running...')
    expect(renderToStaticMarkup(createElement(MovingClockReadouts, { experiment: null, time: 0, running: false, label: 'Clocks' }))).toContain('00:00.0')
  })

  it('the tutor asks first, and shows no explanation or verdict before its last step', () => {
    const html = renderToStaticMarkup(createElement(Experiment3Tutor, { velocity: 0.5, durationSeconds: 10, prediction: 7 }))
    expect(html).toContain('Look at the two clocks and at the two bars')
    expect(html).not.toContain('Your guess, marked')
    expect(html).not.toContain('NaN')
  })

  it('the explanation marks the guess, then gives points 1 to 6 once and in order, with the module\'s numbers', () => {
    for (const g of [7, 8.66, 10, 25]) {
      const html = renderToStaticMarkup(createElement(Experiment3Explanation, { velocity: 0.5, durationSeconds: 10, prediction: g }))
      const order = ['Your guess, marked.', '1. Why your guess did not change the clocks.', '2. What the bars show.', '3. Try it in Part 2.', '4. Has anyone really seen this?', '5. Why nobody notices.', '6. What comes next.']
      let at = -1
      for (const heading of order) {
        const found = html.indexOf(heading)
        expect(found).toBeGreaterThan(at)
        expect(html.indexOf(heading, found + 1)).toBe(-1)
        at = found
      }
      expect(html).toContain('0.866')
      expect(html).toContain('2.679')
      expect(html).not.toContain('NaN')
    }
    const wrong = renderToStaticMarkup(createElement(Experiment3Explanation, { velocity: 0.5, durationSeconds: 10, prediction: 7 }))
    expect(wrong).toContain('1.660 seconds less than the moving clock’s 8.660 seconds')
    expect(wrong).toContain('3.000 seconds less than the lab clock’s 10.000 seconds')
    expect(wrong).not.toContain('Great!')
    expect(wrong).not.toContain('not alone')
    const near = renderToStaticMarkup(createElement(Experiment3Explanation, { velocity: 0.5, durationSeconds: 10, prediction: 8.5 }))
    expect(near).toContain('Great!')
    const lab = renderToStaticMarkup(createElement(Experiment3Explanation, { velocity: 0.5, durationSeconds: 10, prediction: 10 }))
    expect(lab).toContain('not alone')
    expect(lab).toContain('the same as the lab clock’s 10.000 seconds')
  })

  it('at 0c the explanation says the clocks agree and does not claim the moving clock read less', () => {
    const html = renderToStaticMarkup(createElement(Experiment3Explanation, { velocity: 0, durationSeconds: 10, prediction: 10 }))
    expect(html).toContain('the two clocks agree')
    expect(html).not.toContain('Great!')
    expect(html).not.toContain('NaN')
  })
})

describe('Relativity 3 added detail, part A: the introduction (2026-12-06)', () => {
  const page = () => renderToStaticMarkup(createElement(Experiment3, {}))
  const beforePart1 = () => {
    const html = page()
    return html.slice(0, html.indexOf('Part 1: Predict, then watch'))
  }

  it('opens with the hook, before "The question", with NASA\'s words and the module\'s numbers', () => {
    const html = page()
    expect(html).toContain('430,000 miles an hour.')
    expect(html).toContain('faster than any human-made object has ever moved')
    expect(html).toContain('about 192 every')
    expect(html).toContain('about 150,000 kilometres every')
    expect(html).toContain('about 780 times faster than the fastest spacecraft ever built')
    expect(html).toContain('Will they still show the same time?')
    expect(html).toContain('In the last chapter, two clocks that stood still did.')
    expect(html.indexOf('430,000 miles an hour.')).toBeLessThan(html.indexOf('The question.'))
  })

  it('the hook and everything before Part 1 give no hint that a moving clock runs slow (CLAUDE.md section 12)', () => {
    const lowerHook = renderToStaticMarkup(createElement(MovingClockHook, {})).toLowerCase()
    for (const word of ['slow', 'dilation', 'disagree', 'differ', 'less time', 'runs behind', 'falls behind', 'will not agree', 'will agree']) {
      expect(lowerHook).not.toContain(word)
    }
    const before = beforePart1().replace(/src="[^"]*"/g, '').toLowerCase()
    expect(before).not.toContain('dilation')
    expect(before).not.toContain('falls behind')
    expect(before).not.toContain('run slow')
    expect(before).not.toContain('runs slow')
  })

  it('shows the Parker picture as an artist\'s concept with credit, licence wording and the source line', () => {
    const html = renderToStaticMarkup(createElement(ParkerFigure, {}))
    expect(html).toContain('images/relativity-moving-clock/parker-solar-probe-concept.jpg')
    expect(html).toContain('NASA/Johns Hopkins APL/Steve Gribben')
    expect(html).toContain('not protected by copyright unless noted')
    expect(html).toContain('It is a drawing, not a photograph.')
    expect(html).toContain('Where the real picture comes from.')
    expect(html).toContain('430,000 miles an hour')
  })

  it('draws the ladder with five marks, the module\'s speeds and ratios, and the caption', () => {
    const html = renderToStaticMarkup(createElement(SpeedLadderDrawing, {}))
    for (const text of ['Brisk walking (CDC threshold)', 'A large airliner, roughly', 'The International Space Station', 'Parker Solar Probe', 'half the speed of light', '0.0011 km/s', '0.27 km/s', '7.8 km/s', '192 km/s', 'about 150,000 km/s', '134 million times slower', '559,000 times slower', '19,200 times slower', '780 times slower']) {
      expect(html).toContain(text)
    }
    for (const text of ['How to read this drawing.', 'A worked moment.', 'Look at:', 'What it means:', 'Why it matters:', 'Where the real picture comes from.', 'Each step to the right is ten times bigger', 'not a typical walking speed', 'converted to kilometres by us']) {
      expect(html).toContain(text)
    }
    expect(html).not.toContain('NaN')
  })

  it('the ladder draws nothing in white and calls nothing a guess (white is the learner\'s guess)', () => {
    const html = renderToStaticMarkup(createElement(SpeedLadderDrawing, {})).toLowerCase()
    expect(html).not.toContain('#ffffff')
    expect(html).not.toContain('your guess')
  })

  it('puts the Parker picture and then the ladder after the paragraph on 0.5c', () => {
    const html = page()
    const para = html.indexOf('about 560,000 times faster than an airliner')
    expect(para).toBeGreaterThan(-1)
    expect(html.indexOf('parker-solar-probe-concept.jpg')).toBeGreaterThan(para)
    expect(html.indexOf('How fast is fast?')).toBeGreaterThan(html.indexOf('parker-solar-probe-concept.jpg'))
    expect(html.indexOf('Your job.')).toBeGreaterThan(html.indexOf('How fast is fast?'))
  })

  it('the 0.5c paragraph cites NASA Glenn\'s roughly 600 miles an hour and drops the unsourced arithmetic', () => {
    const html = page()
    expect(html).toContain('NASA says larger airliners cruise at roughly 600 miles an hour')
    expect(html).not.toContain('roughly 600,000 times')
    expect(html).not.toContain('about a quarter of a kilometre every second, so this is roughly')
  })

  it('lists seven links before Part 1, each opening in a new tab, all about speed, with the new date', () => {
    const html = page()
    const before = html.slice(html.indexOf('Want to know more?'), html.indexOf('Part 1: Predict, then watch'))
    expect((before.match(/target="_blank"/g) ?? []).length).toBe(7)
    for (const text of ['what-is-a-light-year', 'meet-constants', 'voyager-1-what-is-a-light-day', 'nasas-parker-solar-probe-makes-history', 'what-is-the-international-space-station', 'is-a-mach-4-passenger-jet-possible']) {
      expect(before).toContain(text)
    }
    expect(before).toContain('6 December 2026')
    expect(before).toContain('all about speed')
    expect(before).toContain('after the tutor')
  })

  it('leaves the words box as it was before the run (nothing that names the effect)', () => {
    const html = page()
    expect(html).not.toContain('Part per billion')
    expect(html).not.toContain('Formula: small speeds')
    expect(html).not.toContain('Time dilation factor')
  })
})

describe('Relativity 3 added detail, part B: tutor points 4 and 5, "Going further" and the field guide (2026-12-06)', () => {
  const explanation = (velocity = 0.5) => renderToStaticMarkup(createElement(Experiment3Explanation, { velocity, durationSeconds: 10, prediction: 7 }))
  const guide = () => renderToStaticMarkup(createElement(MovingClockFieldGuide, {}))
  const further = () => renderToStaticMarkup(createElement(MovingClockGoingFurther, {}))

  it('point 4 says the effect has been seen, with each test\'s figure as its page gives it', () => {
    const html = explanation()
    expect(html).toContain('4. Has anyone really seen this?')
    expect(html).toContain('about 20 miles an hour')
    expect(html).toContain('consistent with')
    expect(html).toContain('one-third the speed of light')
    expect(html).toContain('within 2.3 parts per billion')
    expect(html).toContain('after about 2.2 millionths of a second')
    expect(html).toContain('How Long Does a Muon Live?')
  })

  it('point 5 works out an airliner\'s year from the module: about 13 millionths of a second', () => {
    const html = explanation()
    expect(html).toContain('5. Why nobody notices.')
    expect(html).toContain('0.0000009 of the speed of light')
    expect(html).toContain('0.0000000000004')
    expect(html).toContain('31,557,600 seconds')
    expect(html).toContain('about 13 millionths of a second')
    expect(html).toContain('Real clocks in orbit')
    expect(html).not.toContain('NaN')
  })

  it('"What comes next" is point 6 now, and the 0c baseline explanation (which has no "what comes next") shows neither new point', () => {
    expect(explanation()).toContain('6. What comes next.')
    expect(explanation()).not.toContain('4. What comes next.')
    const baseline = explanation(0)
    expect(baseline).not.toContain('Has anyone really seen this?')
    expect(baseline).not.toContain('Why nobody notices')
  })

  it('does not show "Going further" or the field guide before the explanation', () => {
    expect(renderToStaticMarkup(createElement(Experiment3Tutor, { velocity: 0.5, durationSeconds: 10, prediction: 7 }))).not.toContain('Everyday speeds: a field guide')
    const html = renderToStaticMarkup(createElement(Experiment3, {}))
    expect(html).not.toContain('Everyday speeds: a field guide')
    expect(html).not.toContain('Going further')
  })

  it('lists seven "Going further" links, each opening in a new tab, flagging the hard ones and the missing aircraft page', () => {
    const html = further()
    expect((html.match(/target="_blank"/g) ?? []).length).toBe(7)
    for (const text of ['imagine.gsfc.nasa.gov', 'spaceplace.nasa.gov', 'nist.gov/news-events/news/2010', 'arxiv.org/abs/1409.7951', 'muoncollider.web.cern.ch', 'cerncourier.com', 'esa.int']) {
      expect(html).toContain(text)
    }
    expect(html).toContain('written for physicists')
    expect(html).toContain('It is advanced')
    expect(html).toContain('No official page was read on the clocks flown on aircraft')
    expect(html).toContain('6 December 2026')
  })

  it('the field guide has its four stops in order and no fifth', () => {
    const html = guide()
    let at = -1
    for (const t of ['1. A clock at everyday speeds', '2. What the real tests did', '3. Two photographs', '4. How far is a light-second?']) {
      const found = html.indexOf(t)
      expect(found).toBeGreaterThan(at)
      at = found
    }
    expect(html).not.toContain('5. ')
  })

  it('the guide shows both photographs with credit, licence wording and "where it comes from", and does not call the 747SP a modern flight', () => {
    const html = guide()
    expect(html).toContain('images/relativity-moving-clock/iss-sts132.jpg')
    expect(html).toContain('images/relativity-moving-clock/boeing-747sp.jpg')
    expect(html).toContain('NASA/Crew of STS-132')
    expect(html).toContain('National Archives and Records Administration')
    expect(html).toContain('solely created by NASA')
    expect((html.match(/Where the real picture comes from\./g) ?? []).length).toBe(2)
    expect(html).toContain('this picture is not a measurement of this aircraft')
    expect(html).toContain('11 May 1977')
    expect(html).not.toContain('SOFIA')
  })

  it('stop 2 names the tests, keeps the gaps honest and does not date the Farley line', () => {
    const html = guide()
    expect(html).toContain('about 20 miles an hour')
    expect(html).toContain('0.9994c')
    expect(html).toContain('0.1 percent')
    expect(html).toContain('not meant to be ranked')
    expect(html).toContain('The NIST paper itself was not read')
    expect(html).toContain('no official page was read on the aircraft test')
    expect(html).not.toContain('1970s')
  })

  it('the everyday-speeds slider starts on the airliner for a year and gives about 13 millionths of a second, in plain units', () => {
    const html = renderToStaticMarkup(createElement(EverydaySpeeds, {}))
    expect(html).toContain('A large airliner, roughly')
    expect(html).toContain('1 year')
    expect(html).toContain('13 millionths of a second')
    expect(html).toContain('These are your own numbers')
    expect(html).toContain('gravity also changes real clocks')
    expect(html).not.toContain('NaN')
  })

  it('plainSeconds names the unit so a tiny number is readable', () => {
    expect(plainSeconds(0)).toBe('0 seconds')
    expect(plainSeconds(2.2e-10)).toBe('less than one billionth of a second (about 2.2e-10 seconds)')
    expect(plainSeconds(2.2e-8)).toContain('22 billionths of a second')
    expect(plainSeconds(1.26e-5)).toContain('millionths of a second')
    expect(plainSeconds(0.0107)).toContain('thousandths of a second')
    expect(plainSeconds(64.9)).toContain('seconds')
  })

  it('stop 4 gives the Moon at about 2.56 seconds at half the speed of light, flagged as our arithmetic', () => {
    const html = guide()
    expect(html).toContain('2.56 seconds')
    expect(html).toContain('this page’s arithmetic')
    expect(html).toContain('384,400')
  })

  it('stays inside the specification\'s exclusions and says "why" belongs to the next chapters (no acceleration, simultaneity, twins)', () => {
    const everything = (explanation() + further() + guide()).replace(/src="[^"]*"/g, '').toLowerCase()
    for (const word of ['simultan', 'twin paradox', 'acceleration', 'proper time']) {
      expect(everything).not.toContain(word)
    }
  })

  it('the field guide has the source note and draws nothing in white', () => {
    const html = guide()
    expect(html).toContain('About the sources.')
    expect(html).toContain('No plain official page defining a light-second was found')
    expect(html.toLowerCase()).not.toContain('your guess')
  })
})

