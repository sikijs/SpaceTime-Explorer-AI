import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { runInvariantLightSpeedExperiment } from '../physics/invariantLightSpeedExperiment'
import type { RuleChoice } from '../physics/invariantLightSpeedExperiment'
import { Experiment5 } from './Experiment5'
import { BarsCaption, PanelsCaption, ThreeClockPanels, TickBars, TwoTrianglesCaption, TwoTrianglesFigure } from './Experiment5Pictures'
import { Experiment5Explanation, Experiment5Tutor } from './Experiment5Tutor'
import { EinsteinFigure, EverydaySpeedsDrawing, LightSpeedHook } from './InvariantLightIntroPictures'
import { LightSpeedFieldGuide, LightSpeedGoingFurther, TwoRulesDial, TwoRulesGraph } from './LightSpeedFieldGuide'

// Render checks only (no browser): nothing crashes, no "NaN" is drawn, and the white marks appear exactly when guesses are given.
// They do not check how the page looks.
const SPEEDS = [0.01, 0.1, 0.3, 0.5, 0.8, 0.93, 0.99]
const CHOICES: RuleChoice[] = ['everyday', 'actual', 'same']
const GUESSES = [0, 1, 1.155, 2, 5, -1]

describe('Relativity 5 renders', () => {
  it('the whole page renders at rest: Part 1, links, words box and Start over, but no later Part and no mark', () => {
    const html = renderToStaticMarkup(createElement(Experiment5, {}))
    expect(html).toContain('Part 1: Predict, then watch')
    expect(html).toContain('Words and formulas')
    expect(html).toContain('Want to know more?')
    expect(html).toContain('Start over')
    expect(html).not.toContain('Change prediction')
    expect(html).not.toContain('Part 2: Now try it yourself')
    expect(html).not.toContain('Part 3: The results')
    expect(html).not.toContain('Part 4: The tutor')
    expect(html).not.toContain('YOUR GUESS:')
    expect(html).not.toContain('YOUR GUESS (')
    expect(html).not.toContain('NaN')
  })

  it('Start over is greyed out at rest', () => {
    const html = renderToStaticMarkup(createElement(Experiment5, {}))
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })

  it('the six links from the start do not say which rule gives the longer tick; the pages that do are held back', () => {
    const html = renderToStaticMarkup(createElement(Experiment5, {}))
    for (const href of ['science.nasa.gov/universe/stories/quick-reads/how-big-is-our-galaxy-the-milky-way', 'grc.nasa.gov/www/k-12/Numbers/Math/Mathematical_Thinking/how_fast_is_the_speed.htm', 'nist.gov/si-redefinition/meet-constants', 'nist.gov/si-redefinition/meter', 'grc.nasa.gov/www/k-12/airplane/move.html', 'einstein-online.info/en/explandict/inertial-observer']) {
      expect(html).toContain(href)
    }
    // dropped or replaced
    expect(html).not.toContain('pwg.gsfc.nasa.gov/stargaze')
    expect(html).not.toContain('our-milky-way-galaxy-how-big-is-space')
    // held back until the tutor has explained
    for (const held of ['light-clocks-time-dilation', 'einstein-online.info/en/?p=6559', 'imagine.gsfc.nasa.gov', 'history.aip.org']) {
      expect(html).not.toContain(held)
    }
    expect(html).toContain('Read on 7 December 2026')
    expect(html).not.toContain('Checked on 9 November 2026')
    expect(html).toContain('No plain official page was found for a ball thrown from a moving train')
    expect(html).toContain('more technical')
    expect(html).toContain('target="_blank"')
  })

  it('the introduction uses the chapters\' titles, adds the statement about guesses, and does not hand over the answers', () => {
    const html = renderToStaticMarkup(createElement(Experiment5, {}))
    expect(html).toContain('Why time dilation happens')
    expect(html).toContain('Two clocks at rest')
    expect(html).not.toContain('Experiment 4')
    expect(html).not.toContain('Experiment 2')
    expect(html).toContain('Your guesses and the real pictures.')
    expect(html).toContain('a marker only')
    expect(html).toContain('only 15 centimetres apart')
    expect(html).toContain('about a billion times a second')
    expect(html).toContain('labels it <strong>imagined</strong>')
    // the tick lengths and light speeds under the two rules are not in the introduction
    for (const text of ['1.155', '1.118', '1.1547', '1.667']) {
      expect(html).not.toContain(text)
    }
  })

  it('the words box has every entry and the one formula with its worked example', () => {
    const html = renderToStaticMarkup(createElement(Experiment5, {}))
    for (const term of ['Light clock', 'Tick', 'Mirror', 'Light source', 'Light pulse', 'Light-second', 'Lab seconds', 'Lab time', 'Reference frame', 'At rest / moving', 'Sideways', 'c', 'Everyday rule', 'Light’s actual rule', 'What if (imagined)', 'Time dilation factor', 'Postulate', 'Formula, speed = distance ÷ time']) {
      expect(html).toContain(`<strong>${term}:</strong>`)
    }
    expect(html).toContain('1.000 ÷ 1.000 = 1.000 light-second every second')
    // no square-root formula, which would give away the prediction
    expect(html).not.toContain('√')
  })

  it('the three panels are labelled on the canvas, the everyday rule is violet and says IMAGINED, and the readout notes say when read', () => {
    const e = runInvariantLightSpeedExperiment(0.5)
    const html = renderToStaticMarkup(createElement(ThreeClockPanels, { geometry: e, labTime: 0, running: false }))
    for (const text of ['Rest clock:', 'at rest in the lab', 'IMAGINED: moving clock,', 'everyday rule,', 'light&#x27;s actual rule:', 'Top mirror', 'Bottom mirror', 'Light pulse', 'Path of the light', 'Where the mirrors started', 'reading at the start', 'Moving clocks at']) {
      expect(html).toContain(text)
    }
    expect(html).toContain('#6d28d9')
    expect(html).not.toContain('NaN')
  })

  it('the panels render at every allowed speed, before, during and after the run, with no NaN', () => {
    for (const v of SPEEDS) {
      const e = runInvariantLightSpeedExperiment(v)
      for (const t of [0, e.everydayRule.movingTickDuration / 2, e.actualRule.movingTickDuration]) {
        const html = renderToStaticMarkup(createElement(ThreeClockPanels, { geometry: e, labTime: t, running: t < e.actualRule.movingTickDuration }))
        expect(html).not.toContain('NaN')
      }
    }
  })

  it('the three bars show every tick and carry no white mark without guesses', () => {
    const e = runInvariantLightSpeedExperiment(0.5)
    const html = renderToStaticMarkup(createElement(TickBars, { experiment: e, basis: 'rest', pinkSpeed: null, guesses: null, label: 'x' }))
    for (const text of ['Rest clock', 'IMAGINED:', 'everyday rule', 'Light’s actual', 'one tick: 1.000 s', 'one tick: 1.155 s', 'run stopped: lab time 1.155 s']) {
      expect(html).toContain(text)
    }
    expect(html).not.toContain('YOUR GUESS')
    expect(html).not.toContain('NaN')
  })

  it('every guess gives two white YOUR GUESS boxes and one marker tag that says it is a marker only; the bars do not change', () => {
    const e = runInvariantLightSpeedExperiment(0.5)
    const without = renderToStaticMarkup(createElement(TickBars, { experiment: e, basis: 'rest', pinkSpeed: null, guesses: null, label: 'x' }))
    for (const choice of CHOICES) {
      for (const g of GUESSES) {
        const html = renderToStaticMarkup(createElement(TickBars, { experiment: e, basis: 'rest', pinkSpeed: null, guesses: { choice, everydayTick: g, actualTick: g }, label: 'x' }))
        expect(html.match(/YOUR GUESS: /g)?.length).toBe(2)
        expect(html).toContain('YOUR GUESS (a marker only):')
        expect(html).not.toContain('NaN')
        // the real bars are unchanged by a guess
        expect(html).toContain('one tick: 1.000 s')
        expect(html).toContain('one tick: 1.155 s')
      }
    }
    expect(without).not.toContain('a marker only')
    const off = renderToStaticMarkup(createElement(TickBars, { experiment: e, basis: 'rest', pinkSpeed: null, guesses: { choice: 'same', everydayTick: 9, actualTick: -2 }, label: 'x' }))
    expect(off.match(/\(off the scale\)/g)?.length).toBe(2)
    expect(off).toContain('both rules give the same tick')
  })

  it('a different guess gives a different mark, and the marker names the chosen rule', () => {
    const e = runInvariantLightSpeedExperiment(0.5)
    const a = renderToStaticMarkup(createElement(TickBars, { experiment: e, basis: 'rest', pinkSpeed: null, guesses: { choice: 'everyday', everydayTick: 0.5, actualTick: 1.5 }, label: 'x' }))
    const b = renderToStaticMarkup(createElement(TickBars, { experiment: e, basis: 'rest', pinkSpeed: null, guesses: { choice: 'actual', everydayTick: 1.5, actualTick: 0.5 }, label: 'x' }))
    expect(a).not.toBe(b)
    expect(a).toContain('the everyday rule gives the longer tick')
    expect(b).toContain('light&#x27;s actual rule gives the longer tick')
  })

  it('Drawing A writes the learner\'s speed in pink, has no white mark, and its scale follows the speed', () => {
    for (const v of SPEEDS) {
      const e = runInvariantLightSpeedExperiment(v)
      const html = renderToStaticMarkup(createElement(TickBars, { experiment: e, basis: 'actual', pinkSpeed: v, guesses: null, label: 'x' }))
      expect(html).toContain(`your speed: ${v}c`)
      expect(html).toContain('#f472b6')
      expect(html).not.toContain('YOUR GUESS')
      expect(html).not.toContain('NaN')
    }
  })

  it('the panels caption names the three clocks and the imagined rule; it states no tick length', () => {
    const html = renderToStaticMarkup(createElement(PanelsCaption))
    for (const text of ['How to read the three light clocks.', 'Three panels', 'Rest clock', 'IMAGINED', 'everyday rule', 'light’s actual rule', 'Lab time', 'When the run ends']) {
      expect(html).toContain(text)
    }
    for (const text of ['1.155', '1.118', '1.000']) {
      expect(html).not.toContain(text)
    }
  })

  it('the bars caption has the worked numbers from the module, the white-marker explanation and look-fors in three parts', () => {
    const e = runInvariantLightSpeedExperiment(0.5)
    const html = renderToStaticMarkup(createElement(BarsCaption, { name: 'the three tick bars', experiment: e, guesses: true, pink: false }))
    for (const text of ['How to read the three tick bars.', '1.118 ÷ 1.000 = 1.118c', '1.155 ÷ 1.155 = 1.000c', 'it is only a marker', '0.200 seconds to the right of the end of the violet bar', 'Look at:', 'What it means:', 'Why it matters:', '1.155 − 1.000 = 0.155 seconds']) {
      expect(html).toContain(text)
    }
    expect(html.match(/<strong>Look at:<\/strong>/g)?.length).toBe(4)
    const pink = renderToStaticMarkup(createElement(BarsCaption, { name: 'Drawing A', experiment: runInvariantLightSpeedExperiment(0.8), guesses: false, pink: true }))
    expect(pink).toContain('Pink')
    expect(pink).toContain('0.8 × 1.667 = 1.333 light-seconds')
    expect(pink).not.toContain('YOUR GUESS')
  })

  it('the tutor asks three questions that point to the white marks by name', () => {
    const run = runInvariantLightSpeedExperiment(0.5)
    const html = renderToStaticMarkup(createElement(Experiment5Tutor, { run, prediction: { choice: 'same', everydayTick: 1, actualTick: 1.3 } }))
    expect(html).toContain('Look at the three clocks and at the three bars.')
    expect(html).not.toContain('NaN')
  })

  it('the explanation marks each guess with no score, then gives points 1 to 4 once and in order, with the module\'s numbers', () => {
    const run = runInvariantLightSpeedExperiment(0.5)
    for (const choice of CHOICES) {
      for (const g of [1, 1.3, 1.155, 5]) {
        const html = renderToStaticMarkup(createElement(Experiment5Explanation, { run, prediction: { choice, everydayTick: g, actualTick: g } }))
        const order = ['Your guesses, marked.', '1. Why your guesses did not change the clocks.', '2. What the bars show.', '3. Try it in Part 2.', '4. Has anyone tested this?', '5. A speed we fixed.', '6. What comes next.']
        let at = -1
        for (const heading of order) {
          const found = html.indexOf(heading)
          expect(found).toBeGreaterThan(at)
          expect(html.indexOf(heading, found + 1)).toBe(-1)
          at = found
        }
        expect(html).not.toContain('NaN')
        expect(html).not.toMatch(/\bwrong\b/i)
        expect(html).not.toMatch(/\bcorrect\b/i)
        expect(html).not.toMatch(/\bright answer\b/i)
      }
    }
    const html = renderToStaticMarkup(createElement(Experiment5Explanation, { run, prediction: { choice: 'everyday', everydayTick: 1.2, actualTick: 1.155 } }))
    // numbers from the module: the everyday rule at 0.5c, the half-trip, the 0.1c, 0.8c and 0.99c ticks
    for (const text of ['1.118c', '0.559', '0.250', '0.866', '1.005', '1.667', '7.089', '1.407c', 'light’s actual rule gave the longer tick', 'was 0.200 seconds more than the 1.000 seconds', 'is the same as the 1.155 seconds']) {
      expect(html).toContain(text)
    }
    // the chapters' titles replace "Experiments 3 and 4"
    expect(html).not.toContain('Experiments 3 and 4')
    expect(html).not.toContain('Experiment 4')
  })

  it('the explanation does not number its first paragraphs, so points 1 to 6 are the only numbered ones', () => {
    const run = runInvariantLightSpeedExperiment(0.5)
    const html = renderToStaticMarkup(createElement(Experiment5Explanation, { run, prediction: { choice: 'actual', everydayTick: 1, actualTick: 1.155 } }))
    expect(html.match(/<strong>\d\. /g)?.length).toBe(6)
  })
})

describe('Relativity 5: the tutor’s two-triangle figure', () => {
  const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
  const explanation = (speed: number) =>
    clean(renderToStaticMarkup(createElement(Experiment5Explanation, { run: runInvariantLightSpeedExperiment(speed), prediction: { choice: 'actual', everydayTick: 1, actualTick: 1.155 } })))

  it('appears in the explanation after "Light’s actual rule", with the lead-in, the figure, "Where the real picture comes from" and the caption, once', () => {
    const html = explanation(0.5)
    for (const text of [
      'The two rules, side by side.',
      'Each makes a <strong>right triangle</strong>: a triangle with one square corner.',
      'Where the real picture comes from.',
      'How to read this drawing.',
      'What to look for.',
    ]) {
      expect(html).toContain(text)
    }
    expect(html.match(/The two rules, side by side\./g)?.length).toBe(1)
    expect(html.indexOf('Light\'s actual rule.')).toBeLessThan(html.indexOf('The two rules, side by side.'))
    expect(html.indexOf('The two rules, side by side.')).toBeLessThan(html.indexOf('The big idea.'))
  })

  it('is not shown in the tutor’s questions, only in the explanation', () => {
    const run = runInvariantLightSpeedExperiment(0.5)
    const html = renderToStaticMarkup(createElement(Experiment5Tutor, { run, prediction: { choice: 'same', everydayTick: 1, actualTick: 1.3 } }))
    expect(html).not.toContain('The two rules, side by side.')
    expect(html).not.toContain('right triangle')
  })

  it('draws both triangles with the module’s numbers at 0.5c, and the three-part look-for items', () => {
    const html = clean(renderToStaticMarkup(createElement(TwoTrianglesFigure, { experiment: runInvariantLightSpeedExperiment(0.5) })))
    for (const text of ['Everyday rule (imagined)', 'Light’s actual rule', 'The flash rises:', '0.500', 'The clock slides sideways: 0.250', 'The clock slides sideways: 0.289', 'The diagonal:', '0.559', '0.577', 'Round trip: 1.118 light-seconds', 'in 1.000 s of lab time = 1.118c', 'Round trip: 1.155 light-seconds', 'in 1.155 s of lab time = 1.000c']) {
      expect(html).toContain(text)
    }
    const caption = clean(renderToStaticMarkup(createElement(TwoTrianglesCaption, { experiment: runInvariantLightSpeedExperiment(0.5) })))
    expect((caption.match(/Look at:/g) || []).length).toBe(3)
    expect((caption.match(/What it means:/g) || []).length).toBe(3)
    expect((caption.match(/Why it matters:/g) || []).length).toBe(3)
    for (const text of ['0.500 × 0.500 = 0.2500', '0.250 × 0.250 = 0.0625', '0.3125', '0.3333', '1.118 ÷ 1.000 = 1.118c', '1.155 ÷ 1.155 = 1.000c', 'Measured:</em> nothing']) {
      expect(caption).toContain(text)
    }
  })

  it('uses no white (white means a guess only) and no NaN at any allowed speed', () => {
    for (const speed of SPEEDS) {
      const run = runInvariantLightSpeedExperiment(speed)
      const html = renderToStaticMarkup(createElement(TwoTrianglesFigure, { experiment: run })) + renderToStaticMarkup(createElement(TwoTrianglesCaption, { experiment: run }))
      expect(html).not.toContain('NaN')
      expect(html.toLowerCase()).not.toContain('#ffffff')
      expect(html).not.toContain('YOUR GUESS')
    }
  })

  it('the sentence that said the sideways slide is the same under both rules is gone; the corrected one gives both numbers from the module', () => {
    const html = explanation(0.5)
    expect(html).not.toContain('the same as under light')
    expect(html).toContain('this tick is shorter than the one under light\'s actual rule, so the clock slides a little less: 0.289 there')
    expect(html).toContain('0.250 light-seconds sideways')
  })
})


// Added detail (2026-12-07): the hook, the everyday-speeds drawing, the Einstein photograph, the new links and words, the line-by-line fixes,
// the tutor's new points, "Going further" and the field guide. Draft wording: docs/audit/relativity-of-time-and-motion/05-enrichment-draft-wording.md.
describe('Relativity 5 added detail renders', () => {
  const page = renderToStaticMarkup(createElement(Experiment5, {}))
  const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')

  it('the hook comes first, quotes NIST and Einstein Online, and does not say which rule gives the longer tick', () => {
    const hook = renderToStaticMarkup(createElement(LightSpeedHook))
    for (const text of ['A ball and a beam.', 'the speed limit in the universe is the speed of light', 'independent of the observer', 'So why would a clock care?', 'Same clock, two rules']) expect(hook).toContain(text)
    for (const spoiler of ['1.155', '1.118', '1.000', 'longer tick', 'time dilation']) expect(hook).not.toContain(spoiler)
    expect(page.indexOf('A ball and a beam.')).toBeLessThan(page.indexOf('The question.'))
  })

  it('before the run the page does not print the 0.5c answers, and has no field guide or after-tutor words', () => {
    for (const spoiler of ['1.155', '1.118', '1.667', 'Two rules, one dial', 'Going further', 'Interferometer', 'Michelson']) expect(page).not.toContain(spoiler)
  })

  it('the everyday-speeds drawing has its rows, the violet imagined row, nothing white, and the full caption', () => {
    const html = clean(renderToStaticMarkup(createElement(EverydaySpeedsDrawing)))
    for (const text of ['Ball thrown from a standing train', 'The same throw from a moving train', 'Thrown backward from the moving train', '30 + 20 = 50 on the platform', '30 − 20 = 10 on the platform', 'IMAGINED: a flash of light', 'given the train’s speed too', '299,792,458 + 30 = 299,792,488 m/s', 'about 1 part in 10 million', 'How to read this drawing.', 'A worked moment.', 'What to look for:', 'Look at', 'What it means', 'Why it matters', 'Where the real picture comes from.', 'imagined', 'our own examples']) {
      expect(html).toContain(text)
    }
    expect(html).toContain('#a78bfa')
    expect(html).not.toContain('#ffffff')
    expect(html).not.toContain('−10')
    expect(html).not.toContain('NaN')
  })

  it('the backward row says the ball still moves forward (the draft had this wrong)', () => {
    const html = clean(renderToStaticMarkup(createElement(EverydaySpeedsDrawing)))
    expect(html).toContain('so the ball still moves forward, just slowly')
  })

  it('the Einstein photograph is credited, with the licence note and the Exif conflict said', () => {
    const html = renderToStaticMarkup(createElement(EinsteinFigure))
    for (const text of ['Lucien Chavan', 'einstein-patent-office.jpg', 'Wikimedia Commons', 'public domain', 'Copyrighted', 'conflicts with that', 'Where the real picture comes from.', 'photograph', 'width="765"']) expect(html).toContain(text)
    expect(page).toContain('einstein-patent-office.jpg')
  })

  it('the introduction has the 15 cm sentence in its new form, the metre word and the extra link note', () => {
    expect(page).toContain('Einstein Online’s example')
    expect(page).toContain('the last chapter')
    expect(page).toContain('Metre')
    expect(page).toContain('299,792,458 metres')
    expect(page).toContain('light-second, metre, lab seconds')
    expect(page).toContain('because they say which rule gives the longer tick')
  })

  it('the Part 2 caption takes its 1.005 and 1.667 from the module, not typed numbers', () => {
    const e = runInvariantLightSpeedExperiment(0.8)
    const html = renderToStaticMarkup(createElement(BarsCaption, { name: 'Drawing A', experiment: e, guesses: false, pink: true }))
    expect(html).toContain('at 0.1c it is 1.005 s and at 0.8c it is 1.667 s')
  })

  it('the explanation has points 4 to 6 with the quotes and the sentence in "Two things to remember"', () => {
    const run = runInvariantLightSpeedExperiment(0.5)
    const html = clean(renderToStaticMarkup(createElement(Experiment5Explanation, { run, prediction: { choice: 'actual', everydayTick: 1, actualTick: 1.155 } })))
    for (const text of ['No difference could be found', 'Michelson and Morley', 'Can speeds simply be added?', 'beyond reasonable doubt', 'verified over and over by experiment', 'are not definitive proofs', '299,792,458', 'locked the speed of light', 'a fact about measuring units', '(experiments have tested it; see point 4)']) {
      expect(html).toContain(text)
    }
  })

  it('Going further lists the five pages and points to the other chapters', () => {
    const html = renderToStaticMarkup(createElement(LightSpeedGoingFurther))
    for (const href of ['einstein-online.info/en/spotlight/light-clocks-time-dilation', 'einstein-online.info/en/?p=6559', 'imagine.gsfc.nasa.gov/ask_astro/relativity.html', 'imagine.gsfc.nasa.gov/resources/dict_qz.html', 'history.aip.org/exhibits/einstein/ae20.htm']) expect(html).toContain(href)
    for (const text of ['Read on 7 December 2026'.replace('Read', 'read'), 'Can speeds simply be added?', 'A moving clock', 'later part was not read', 'Only two lines']) expect(html).toContain(text)
    expect(html).toContain('target="_blank"')
  })

  it('the field guide has four stops, the dial at its starting speed, the photograph with its flags, and a source note', () => {
    const html = clean(renderToStaticMarkup(createElement(LightSpeedFieldGuide)))
    for (const text of ['1. Two rules, one dial', '2. A speed we fixed', '3. A test that found nothing', '4. Where this goes next', '1.155 s', '1.000 s', 'IMAGINED: everyday rule', 'How to read this graph.', 'A worked moment.', 'What to look for:', 'michelson-morley-1887.jpg', 'Case Western Reserve University', 'might not be elsewhere', '742 pixels wide', 'our reading', 'about 3.3 billionths of a second', 'About the sources.', 'The APS page']) {
      expect(html).toContain(text)
    }
    expect(html).not.toContain('NaN')
  })

  it('the graph shows the two lines and a pink marker at any speed, with no white', () => {
    for (const v of [0, 0.01, 0.5, 0.8, 0.99]) {
      const html = renderToStaticMarkup(createElement(TwoRulesGraph, { velocity: v }))
      expect(html).toContain('#a78bfa')
      expect(html).toContain('#f59e0b')
      expect(html).toContain('#f472b6')
      expect(html).not.toContain('#ffffff')
      expect(html).not.toContain('NaN')
    }
    const half = renderToStaticMarkup(createElement(TwoRulesGraph, { velocity: 0.5 }))
    expect(half).toContain('1.155 s')
    expect(renderToStaticMarkup(createElement(TwoRulesDial))).toContain('0.50c')
  })
})
