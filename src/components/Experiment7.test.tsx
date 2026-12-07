import { createElement, Fragment } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import {
  PART1_STRIP_SCALE_END,
  PART2_STRIP_SCALE_END,
  LIGHT_SECOND_KM,
  restLengthKm,
  runSimultaneityExperiment,
} from '../physics/relativityOfSimultaneityExperiment'
import type { FrameAgreementChoice, OrderChoice } from '../physics/relativityOfSimultaneityExperiment'
import { Experiment7, PART_LEADS, Part3Results } from './Experiment7'
import { EventStrip, PanelsCaption, SimultaneityPanels, StripCaption } from './Experiment7Pictures'
import { conceptualQuestion, Experiment7Explained, Experiment7Explanation, Experiment7Tutor } from './Experiment7Tutor'
import { BristolClockFigure, SimultaneityHook } from './SimultaneityIntroPictures'
import { HowBigIsTheGap, plainTime, SimultaneityFieldGuide, SimultaneityGoingFurther, WallsDrawing } from './SimultaneityFieldGuide'

// Render checks only (no browser): nothing crashes, no "NaN" is drawn, and the white markers appear exactly when guesses are given.
// They do not check how the page looks.
const ORDERS: OrderChoice[] = ['same', 'back', 'front']
const AGREEMENTS: FrameAgreementChoice[] = ['agree', 'disagree']
const PART2_SPEEDS = [0, 0.01, 0.1, 0.3, 0.5, 0.8, 0.9]

describe('Relativity 7 renders', () => {
  it('the whole page renders at rest: Part 1, links, words box and Start over, but no later Part and no marker', () => {
    const html = renderToStaticMarkup(createElement(Experiment7, {}))
    expect(html).toContain('Part 1: Predict, then watch')
    expect(html).toContain('Words and formulas')
    expect(html).toContain('Want to know more?')
    expect(html).toContain('Start over')
    expect(html).not.toContain('Change prediction')
    expect(html).not.toContain('Part 2: Now try it yourself')
    expect(html).not.toContain('Part 3: The results')
    expect(html).not.toContain('Part 4: The tutor')
    expect(html).not.toContain('YOUR GUESS (a marker only):')
    expect(html).not.toContain('NaN')
  })

  it('Start over is greyed out at rest', () => {
    const html = renderToStaticMarkup(createElement(Experiment7, {}))
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })

  it('the speed buttons have left the first screen, and the prediction is written for 0.5c', () => {
    const html = renderToStaticMarkup(createElement(Experiment7, {}))
    expect(html).not.toContain('Block speed')
    expect(html).not.toContain('0c (at rest)')
    expect(html).toContain('Guess 1:')
    expect(html).toContain('Guess 2:')
    expect(html).toContain('<strong>0.5c</strong>')
  })

  it('the introduction no longer hands over the answers, and uses the chapters\' titles', () => {
    const html = renderToStaticMarkup(createElement(Experiment7, {}))
    expect(html).not.toContain('sees the flash reach both ends together')
    expect(html).not.toContain('The lab sees something different')
    for (const text of [
      'Step 1: a block and a flash.',
      'Step 2: two events.',
      'Step 3: who is asking, and with which clocks.',
      'Does motion change length?',
      'Why can’t light go faster?',
      'A moving clock',
      'Two clocks at rest',
      'Your guesses and the real pictures.',
      'a marker only',
      'light-second</strong> is the distance light travels in one second',
    ]) {
      expect(html).toContain(text)
    }
    // Old chapter numbers are gone from the wording (the page's own title is "Experiment 7").
    expect(html).not.toContain('Experiment 3')
    expect(html).not.toContain('Experiment 5')
    expect(html).not.toContain('Experiment 6')
  })

  it('the Part leads give no answer', () => {
    for (const lead of Object.values(PART_LEADS)) {
      expect(lead).not.toMatch(/back end first|front end first|disagree|is shorter|NaN/)
    }
    expect(PART_LEADS.part1).toContain('0.5c')
  })

  it('the links from the start are the seven pages that give nothing away; the pages that say the answer are held back; Stargazers and the old NASA address are gone', () => {
    const html = renderToStaticMarkup(createElement(Experiment7, {}))
    for (const href of [
      'how_fast_is_the_speed.htm',
      'science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/time-travel-observing-cosmic-history',
      'nist.gov/si-redefinition/meter',
      'nist.gov/si-redefinition/second-introduction',
      'rmg.co.uk/stories/topics/greenwich-mean-time-gmt',
      'collection.sciencemuseumgroup.org.uk/objects/co224153/railway-time-clock',
      'archive.gps.gov/applications/timing',
    ]) {
      expect(html).toContain(href)
    }
    expect((html.match(/target="_blank"/g) ?? []).length).toBeGreaterThanOrEqual(8) // the seven, plus the photograph's Commons page
    expect(html).toContain('Checked on 7 December 2026')
    expect(html).not.toContain('pwg.gsfc.nasa.gov')
    expect(html).not.toContain('our-milky-way-galaxy-how-big-is-space')
    for (const held of ['einstein-online.info', 'fourmilab', 'gutenberg', 'ncbi.nlm.nih.gov', 'two-way']) expect(html).not.toContain(held)
  })

  it('the hook and the Bristol photograph are on the first screen, credited, and say nothing about which end is reached first', () => {
    const page = renderToStaticMarkup(createElement(Experiment7, {}))
    expect(page).toContain('One English city had two times.')
    expect(page).toContain('Bristol Time')
    expect(page).toContain('images/relativity-simultaneity/bristol-exchange-clock.jpg')
    const hook = renderToStaticMarkup(createElement(Fragment, null, createElement(SimultaneityHook), createElement(BristolClockFigure)))
    for (const text of ['Rodw', 'commons.wikimedia.org/wiki/File:Exchangeclock.JPG', 'public domain', 'Where the real picture comes from', 'Royal Museums Greenwich', 'Science Museum Group', 'November 1841', 'alt="']) {
      expect(hook).toContain(text)
    }
    // CLAUDE.md §12: no answer and no number from the run (0.144, 0.433, 0.289, 0.250 and 0.5c's gap) before the learner has guessed.
    expect(hook).not.toMatch(/0\.144|0\.433|0\.289|0\.250|back end|front end|different times|earlier|later than|simultaneity is relative/i)
    expect(hook).not.toContain('NaN')
    // The photograph is not read for a time and Commons' wrong "10 minutes later" is not repeated.
    expect(hook).not.toMatch(/10 minutes later|ten minutes later|shows the time/)
  })

  it('"necessarily" is gone from the daily-life picture, and the round distances come from the physics module', () => {
    const html = renderToStaticMarkup(createElement(Experiment7, {}))
    expect(html).not.toContain('necessarily')
    expect(html).toContain('about 300,000 km, so half a light-second is about 150,000 km')
    expect(Math.round(restLengthKm() / 1000) * 1000).toBe(150000)
    expect(Math.round(LIGHT_SECOND_KM / 1000) * 1000).toBe(300000)
    expect(html).toContain('the speed of light, about 300,000 km every second')
  })

  it('the words box has the four new entries, with Einstein\'s rule and its worked example, and lists them in "Some new words"', () => {
    const html = renderToStaticMarkup(createElement(Experiment7, {}))
    for (const text of ['Local time', 'Railway time', 'Signal', 'Clocks set to agree (synchronised)', 'a flash leaves A at 0 s, reaches B and returns to A at 10 s, so B is set to read 5 s', 'Bristol’s was 10 minutes behind Greenwich’s', 'local time, railway time, signal, clocks set to agree']) {
      expect(html).toContain(text)
    }
  })

  it('the tutor\'s third question says "clocks that work", not "a working light clock", and the explanation names the next chapter and the lab\'s clocks', () => {
    expect(conceptualQuestion).toContain('clocks that work, set to agree')
    expect(conceptualQuestion).not.toContain('light clock')
    const html = renderToStaticMarkup(
      createElement(Experiment7Explanation, { result: runSimultaneityExperiment(0.5), predictionOrder: 'back', predictionAgreement: 'disagree' }),
    )
    expect(html).toContain('Drawing Spacetime')
    expect(html).toContain('draws this same run on one picture')
    expect(html).toContain('as in')
    expect(html).toContain('Two clocks at rest')
  })

  it('the words box has the new entries and withholds the arrival-time sums', () => {
    const html = renderToStaticMarkup(createElement(Experiment7, {}))
    for (const text of ['Simultaneity', 'Relativity of simultaneity', 'Event', 'Block’s own clocks, block’s own time', 'Formula, time = distance ÷ speed', '0.25 ÷ 1 = 0.25 second']) {
      expect(html).toContain(text)
    }
    expect(html).not.toContain('÷ (c')
  })
})

describe('Relativity 7 pictures', () => {
  it('the panels render at every speed with their labels on the canvas and no NaN', () => {
    for (const v of PART2_SPEEDS) {
      const r = runSimultaneityExperiment(v)
      for (const t of [0, r.backEventLabTime / 2, r.backEventLabTime, r.frontEventLabTime, Math.max(r.frontEventLabTime, r.rodFrameEventTime)]) {
        const html = renderToStaticMarkup(createElement(SimultaneityPanels, { geometry: r, playTime: t, speedLabel: `${v}c` }))
        expect(html).not.toContain('NaN')
        for (const text of ['Back end', 'Front end', 'Flash released here', 'THE BLOCK’S OWN POINT OF VIEW', 'THE LAB’S POINT OF VIEW']) {
          expect(html).toContain(text)
        }
      }
    }
  })

  it('the readouts show a time only once the dot has turned green', () => {
    const r = runSimultaneityExperiment(0.5)
    const early = renderToStaticMarkup(createElement(SimultaneityPanels, { geometry: r, playTime: 0, speedLabel: '0.5c' }))
    expect(early).not.toContain('0.144 s')
    const late = renderToStaticMarkup(createElement(SimultaneityPanels, { geometry: r, playTime: r.frontEventLabTime, speedLabel: '0.5c' }))
    expect(late).toContain('0.144 s')
    expect(late).toContain('0.433 s')
  })

  it('the strip has no white marker without guesses, and one marker per guess with them', () => {
    const r = runSimultaneityExperiment(0.5)
    const plain = renderToStaticMarkup(createElement(EventStrip, { result: r, scaleEnd: PART1_STRIP_SCALE_END, pinkSpeed: null, guesses: null, label: 'x' }))
    expect(plain).not.toContain('YOUR GUESS (')
    expect(plain).toContain('back end 0.144 s')
    expect(plain).toContain('front end 0.433 s')
    expect(plain).toContain('both ends 0.250 s')
    expect(plain).toContain('gap 0.289 s')
    for (const order of ORDERS) {
      for (const agreement of AGREEMENTS) {
        const html = renderToStaticMarkup(createElement(EventStrip, { result: r, scaleEnd: PART1_STRIP_SCALE_END, pinkSpeed: null, guesses: { order, agreement }, label: 'x' }))
        expect(html).not.toContain('NaN')
        expect(html.match(/YOUR GUESS \(a marker only\)/g)?.length).toBe(2)
        expect(html).toContain(order === 'same' ? 'at the same time' : order === 'back' ? 'the back end first' : 'the front end first')
        expect(html).toContain(agreement === 'agree' ? 'would agree with the lab' : 'would disagree with the lab')
      }
    }
  })

  it('the strip renders at every Part 2 speed, including 0c (dots on top of each other), with the speed in pink and no marker', () => {
    for (const v of PART2_SPEEDS) {
      const html = renderToStaticMarkup(createElement(EventStrip, { result: runSimultaneityExperiment(v), scaleEnd: PART2_STRIP_SCALE_END, pinkSpeed: v, guesses: null, label: 'x' }))
      expect(html).not.toContain('NaN')
      expect(html).toContain(`your speed: ${v}c`)
      expect(html).not.toContain('YOUR GUESS (')
    }
    const rest = renderToStaticMarkup(createElement(EventStrip, { result: runSimultaneityExperiment(0), scaleEnd: PART2_STRIP_SCALE_END, pinkSpeed: 0, guesses: null, label: 'x' }))
    expect(rest).toContain('gap 0.000 s')
  })

  it('PanelsCaption (from the start) names the elements but gives no times and no answer', () => {
    const html = renderToStaticMarkup(createElement(PanelsCaption))
    expect(html).toContain('How to read the two pictures.')
    expect(html).toContain('Playback time')
    expect(html).not.toContain('0.144')
    expect(html).not.toContain('0.433')
    expect(html).not.toMatch(/disagree|back end first/)
  })

  it('StripCaption has the worked numbers from the module and three-part look-fors', () => {
    const r = runSimultaneityExperiment(0.5)
    const html = renderToStaticMarkup(createElement(StripCaption, { result: r, guesses: true, pink: false }))
    for (const text of ['How to read the strip of event times.', '0.25 ÷ 1 = 0.250 s', '0.2165 ÷ 1.5 = 0.144 s', '0.2165 ÷ 0.5 = 0.433 s', 'has no size, it just points at the choice you made']) {
      expect(html).toContain(text)
    }
    expect(html.match(/<strong>Look at:<\/strong>/g)?.length).toBe(5)
    expect(html.match(/<strong>What it means:<\/strong>/g)?.length).toBe(5)
    expect(html.match(/<strong>Why it matters:<\/strong>/g)?.length).toBe(5)
    const noGuess = renderToStaticMarkup(createElement(StripCaption, { result: r, guesses: false, pink: false }))
    expect(noGuess.match(/<strong>Look at:<\/strong>/g)?.length).toBe(4)
    const pink = renderToStaticMarkup(createElement(StripCaption, { result: runSimultaneityExperiment(0.8), guesses: false, pink: true }))
    expect(pink).toContain('How to read the two views at your speed.')
    expect(pink).toContain('0.15 ÷ 1.8 = 0.083 s'.replace('0.15', '0.1500'))
    expect(pink).toContain('0.667 s at 0.8c')
    expect(pink).not.toContain('NaN')
  })
})

describe('Relativity 7 caption at the edges of the speed range', () => {
  it('at 0c the worked moment does not say the block is shorter or that an end moves, and at 0.01c it shows enough decimals', () => {
    const rest = renderToStaticMarkup(createElement(StripCaption, { result: runSimultaneityExperiment(0), guesses: false, pink: true }))
    expect(rest).toContain('Neither end moves')
    expect(rest).not.toContain('the block is shorter')
    expect(rest).not.toContain('NaN')
    const tiny = renderToStaticMarkup(createElement(StripCaption, { result: runSimultaneityExperiment(0.01), guesses: false, pink: true }))
    expect(tiny).toContain('the block is shorter, 0.49997 light-seconds')
    expect(tiny).not.toContain('NaN')
  })
})

describe('Relativity 7 results and tutor', () => {
  it('the results take their numbers from the module, tag the guesses and have a note under each block', () => {
    const r = runSimultaneityExperiment(0.5)
    const html = renderToStaticMarkup(createElement(Part3Results, { r, submitted: { order: 'back', agreement: 'disagree' } }))
    for (const text of ['0.144 s', '0.433 s', '0.289 s', '0.250 s', '0.433 light-seconds', 'your guess 1', 'your guess 2', 'the back end first', 'disagree with the lab', 'Where these numbers come from.']) {
      expect(html).toContain(text)
    }
    expect(html.match(/What this table tells us\./g)?.length).toBe(3)
    // The old line that stated the actual result next to the guess is gone (the marking is the tutor's).
    expect(html).not.toContain('Actual result')
    expect(html).not.toMatch(/matched|right|wrong/)
    expect(html).not.toContain('NaN')
  })

  it('the tutor asks about the pictures and the strip, and points to the white markers by name', () => {
    const r = runSimultaneityExperiment(0.5)
    const html = renderToStaticMarkup(createElement(Experiment7Tutor, { result: r, predictionOrder: 'same', predictionAgreement: 'agree' }))
    expect(html).toContain('Look at the two pictures and at the strip of event times.')
    expect(html).not.toContain('NaN')
  })

  it('the explanation marks each guess with no score and no verdict, and tries 0c, 0.1c, 0.8c and 0.9c from the module', () => {
    const r = runSimultaneityExperiment(0.5)
    for (const order of ORDERS) {
      for (const agreement of AGREEMENTS) {
        const html = renderToStaticMarkup(createElement(Experiment7Explanation, { result: r, predictionOrder: order, predictionAgreement: agreement }))
        expect(html).toContain('6. Your guesses, marked.')
        expect(html).toContain('back end first')
        expect(html).toContain('0.289 seconds before the front end')
        if (agreement === 'disagree') expect(html).toContain('disagree with')
        else expect(html).not.toContain('disagree with')
        expect(html).toContain('7. Try it in Part 2.')
        for (const gap of ['0.000', '0.050', '0.667', '1.032']) expect(html).toContain(gap)
        expect(html).toContain('A moving clock')
        expect(html).toContain('Does motion change length?')
        expect(html).not.toMatch(/\bright\b|\bwrong\b|correct|score:/)
        expect(html).not.toContain('NaN')
      }
    }
  })

  it('at 0c the marking says the two ends were reached at the same time (the old text always said the back end first)', () => {
    const rest = runSimultaneityExperiment(0)
    const html = renderToStaticMarkup(createElement(Experiment7Explanation, { result: rest, predictionOrder: 'same', predictionAgreement: 'agree' }))
    expect(html).toContain('two ends at the same time')
    expect(html).not.toContain('seconds before the front end')
  })
})


describe('Relativity 7, added detail, part B (after the tutor)', () => {
  const r5 = runSimultaneityExperiment(0.5)

  it('nothing from the field guide, the tutor\'s real-use points or the after-run words is on the page before the explanation', () => {
    const page = renderToStaticMarkup(createElement(Experiment7, {}))
    for (const text of ['Sagnac', 'Going further', 'field guide', 'relativity of synchronization', 'Relativity of synchronisation', 'The flash and the two walls', 'How big is the gap']) {
      expect(page).not.toContain(text)
    }
    const tutor = renderToStaticMarkup(createElement(Experiment7Tutor, { result: r5, predictionOrder: 'back', predictionAgreement: 'disagree' }))
    for (const text of ['Going further', 'field guide', 'Sagnac', 'GPS']) expect(tutor).not.toContain(text)
  })

  it('the explanation has the sums and points 8 to 10, with the quotes, the 62 metres and the limits, and no score', () => {
    const html = renderToStaticMarkup(createElement(Experiment7Explanation, { result: r5, predictionOrder: 'same', predictionAgreement: 'agree' }))
    for (const text of [
      'The sums.',
      '0.433 light-seconds long',
      '0.2165 light-seconds from the middle',
      '0.2165 ÷ 1.5 = 0.144 seconds',
      '0.2165 ÷ 0.5 = 0.433 seconds',
      '8. How do real clocks far apart agree?',
      'effectively synchronizing each receiver to the atomic clocks',
      'provided that the inbound and outbound delays are equal',
      'our reading, not the pages’',
      '9. Does the relativity of simultaneity matter in GPS?',
      '207.4 ns',
      'about 62 metres of light travel',
      'a rotating Earth, not a block with a flash',
      'Real Clocks in Orbit',
      '10. What this page did not show.',
      'Same Time, Different Line',
      'The Twin Paradox',
      'nobody has built this block and flash',
    ]) {
      expect(html).toContain(text)
    }
    expect(html).not.toContain('NaN')
    expect(html).not.toMatch(/\bwrong\b|correct|score:/)
  })

  it('what the learner sees once the tutor has explained is the explanation, then "Going further", then the field guide, in that order', () => {
    const html = renderToStaticMarkup(createElement(Experiment7Explained, { result: r5, predictionOrder: 'back', predictionAgreement: 'disagree' }))
    const at = (text: string) => html.indexOf(text)
    expect(at('The sums.')).toBeGreaterThan(-1)
    expect(at('10. What this page did not show.')).toBeGreaterThan(at('The sums.'))
    expect(at('Going further.')).toBeGreaterThan(at('10. What this page did not show.'))
    expect(at('How big is the gap? A field guide')).toBeGreaterThan(at('Going further.'))
    expect(html).not.toContain('undefined')
    expect(html).not.toContain('NaN')
  })

  it('"Going further" has six links that open in a new tab, the two Einstein Online pages kept and Pittsburgh not linked', () => {
    const html = renderToStaticMarkup(createElement(SimultaneityGoingFurther))
    expect((html.match(/<a /g) ?? []).length).toBe(6)
    expect((html.match(/target="_blank"/g) ?? []).length).toBe(6)
    for (const href of ['einstein-online.info/en/spotlight/now/', 'einstein-online.info/en/?p=6554', 'fourmilab.ch/etexts/einstein/specrel/www/', 'gutenberg.org/files/5001/5001-h/5001-h.htm', 'nist.gov/pml/time-and-frequency-division/time-services/time-transfer', 'pmc.ncbi.nlm.nih.gov/articles/PMC5253894']) {
      expect(html).toContain(href)
    }
    expect(html).not.toContain('pitt.edu')
    expect(html).toContain('No plain NASA, ESA or CERN')
    expect(html).toContain('read on 7 December 2026')
  })

  it('the drawing is labelled on the canvas, shows the three times from the module, uses no white and has the three-part look-fors and a source line', () => {
    const html = renderToStaticMarkup(createElement(WallsDrawing))
    for (const text of ['back end', 'front end', 'dashed line: where the flash was released', 'dotted outlines: where the walls started', 'block moves right', 'orange dot', 'green dot', '0.000 s', '0.144 s', '0.433 s']) {
      expect(html).toContain(text)
    }
    expect((html.match(/<strong>Look at:<\/strong>/g) ?? []).length).toBe(3)
    expect((html.match(/What it means:/g) ?? []).length).toBe(3)
    expect((html.match(/Why it matters:/g) ?? []).length).toBe(3)
    expect(html).toContain('A worked moment.')
    expect(html).toContain('0.2165 ÷ 1.5 = 0.144 s')
    expect(html).toContain('0.2165 ÷ 0.5 = 0.433 s')
    expect(html).toContain('Where the real picture comes from.')
    expect(html).toContain('Measured:')
    expect(html).not.toContain('NaN')
    expect(html).not.toContain('undefined')
    expect(html).not.toMatch(/fill="#fff(fff)?"/i)
    // The three stills, in time order, and the geometry: the back wall is left of the dashed line at the start, the front wall right of it.
    for (const title of ['At the start: the flash leaves the middle', 'The left flash meets the back end', 'The right flash catches the front end']) expect(html).toContain(title)
    expect(html.indexOf('At the start')).toBeLessThan(html.indexOf('The left flash meets'))
    expect(html.indexOf('The left flash meets')).toBeLessThan(html.indexOf('The right flash catches'))
    const backX = Number(/<rect x="([\d.]+)"[^>]*fill="#60a5fa"/.exec(html)?.[1])
    const frontX = Number(/<rect x="([\d.]+)"[^>]*fill="#a78bfa"/.exec(html)?.[1])
    const dashedX = Number(/<line x1="([\d.]+)"[^>]*stroke-dasharray="3 3"/.exec(html)?.[1])
    expect(backX).toBeLessThan(dashedX)
    expect(frontX).toBeGreaterThan(dashedX)
    // The block moves right: at the last still the back wall has moved right of where it started, to the front's own new place.
    const backXs = [...html.matchAll(/<rect x="([\d.]+)" y="[\d.]+" width="6"[^>]*fill="#60a5fa"/g)].map((m) => Number(m[1]))
    expect(backXs.length).toBe(3)
    expect(backXs[1]).toBeGreaterThan(backXs[0])
    expect(backXs[2]).toBeGreaterThan(backXs[1])
  })

  it('the tool opens on the 1-metre stick at 0.5c with a gap of 1.93 nanoseconds and says they are the learner\'s own numbers', () => {
    const html = renderToStaticMarkup(createElement(HowBigIsTheGap))
    expect(html).toContain('after <strong>0.963 nanoseconds</strong>')
    expect(html).toContain('the front end after <strong>2.89 nanoseconds</strong>')
    expect(html).toContain('a gap of <strong>1.93 nanoseconds</strong>')
    expect(html).toContain('measures it as <strong>866 millimetres</strong>')
    for (const text of ['1 metre', '1.93 nanoseconds', 'A nanosecond is a billionth of a second', 'your own numbers', 'no gap', 'Choose a block.']) {
      expect(html).toContain(text)
    }
    expect(html).not.toContain('1 metres')
    expect(html).not.toContain('NaN')
  })

  it('plainTime gives plain units, and 0 seconds', () => {
    expect(plainTime(0)).toBe('0 seconds')
    expect(plainTime(0.28867513)).toBe('0.289 seconds')
    expect(plainTime(1.9258e-9)).toBe('1.93 nanoseconds')
    expect(plainTime(1e-9)).toBe('1 nanosecond')
    expect(plainTime(3.85e-8)).toBe('38.5 nanoseconds')
    expect(plainTime(2.5e-5)).toBe('25 microseconds')
    expect(plainTime(0.005)).toBe('5 milliseconds')
  })

  it('the field guide has four stops, a source note and the limits, and shows the 62 metres from the module', () => {
    const html = renderToStaticMarkup(createElement(SimultaneityFieldGuide))
    for (const text of ['1. The flash and the two walls', '2. How big is the gap?', '3. Real clocks', '4. Where this goes next', 'About the sources.', 'lag the first clock by 207.4 ns', 'about <strong>62 metres</strong>', 'nobody has built this block and flash', 'Drawing Spacetime', 'Real Clocks in Orbit']) {
      expect(html).toContain(text)
    }
    expect(html).not.toContain('NaN')
  })
})
