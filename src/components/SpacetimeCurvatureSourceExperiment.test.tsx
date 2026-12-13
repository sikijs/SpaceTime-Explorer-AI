import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { PREDICTION_KEYS } from '../physics/spacetimeCurvatureSourceExperiment'
import type { PredictionChoice, PredictionKey } from '../physics/spacetimeCurvatureSourceExperiment'
import { Part1Caption, Part1Graphs, Part2Caption, Part2Graphs, SpacetimeCurvatureSourceExperiment } from './SpacetimeCurvatureSourceExperiment'
import { SunMoonBarsCaption, SunMoonBarsDrawing, SolarLunarTidesFigure } from './SpacetimeCurvatureSourcePictures'
import { SpacetimeCurvatureSourceFieldGuide } from './SpacetimeCurvatureSourceFieldGuide'
import { SpacetimeCurvatureSourceExplanation, SpacetimeCurvatureSourceTutor } from './SpacetimeCurvatureSourceTutor'

// Render checks only (no browser): nothing crashes, no "NaN" is drawn, and the white marks appear exactly when a guess is given and the
// lines are complete. They do not check how the page looks.
const CHOICES: PredictionChoice[] = ['stronger', 'same', 'weaker']
const all = (c: PredictionChoice): Record<PredictionKey, PredictionChoice> => ({
  closerDilation: c,
  closerTidal: c,
  biggerDilation: c,
  biggerTidal: c,
})
const SETTINGS: Array<[number, number]> = [
  [1, 1],
  [2, 2],
  [4, 1],
  [1, 4],
  [4, 4],
  [0.5, 10],
  [8, 0.3],
]

describe('Gravity 5 renders', () => {
  it('the page renders at rest: Part 1, links, words box and Start over, but no later Part and no white mark', () => {
    const html = renderToStaticMarkup(createElement(SpacetimeCurvatureSourceExperiment, {}))
    expect(html).toContain('Part 1: Predict, then watch')
    expect(html).toContain('Words and formulas')
    expect(html).toContain('Want to know more?')
    expect(html).toContain('Start over')
    expect(html).toContain('>Run<')
    expect(html).not.toContain('Run Again')
    expect(html).not.toContain('Change prediction')
    expect(html).not.toContain('>Continue<')
    expect(html).not.toContain('Part 2: Now try it yourself')
    expect(html).not.toContain('Part 3: The results')
    expect(html).not.toContain('Part 4: The tutor')
    expect(html).not.toContain('a marker only')
    expect(html).not.toContain('NaN')
  })

  it('the introduction explains the Parts first and does not give the answers away', () => {
    const html = renderToStaticMarkup(createElement(SpacetimeCurvatureSourceExperiment, {}))
    const layout = html.indexOf('How this page is laid out.')
    expect(layout).toBeGreaterThan(-1)
    expect(html.indexOf('Part 1')).toBeGreaterThan(layout)
    expect(html).not.toContain('always makes both effects stronger')
    expect(html).not.toContain('the dip gets noticeably deeper')
    expect(html).not.toContain('onvergence strength')
    expect(html).toContain('Your guesses never change the real pictures')
    expect(html).toContain('further simplification')
    expect(html).toContain('time-dilation')
    expect(html).toContain('tidal strength')
  })

  it('the introduction reminds the learner what the two strengths did, with the earlier experiments\' own numbers', () => {
    const html = renderToStaticMarkup(createElement(SpacetimeCurvatureSourceExperiment, {}))
    expect(html).toContain('A quick reminder of the two strengths.')
    expect(html).toContain('Time-dilation strength (Experiment 2).')
    expect(html).toContain('Tidal strength (Experiment 3')
    expect(html).toContain('1.43 times for every 1 tick')
    expect(html).toContain('2.50 times')
    expect(html).toContain('0.700 metres apart')
    expect(html).toContain('0.400 metres apart')
  })

  it('Start over is greyed out at rest', () => {
    const html = renderToStaticMarkup(createElement(SpacetimeCurvatureSourceExperiment, {}))
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })

  it('only the neutral NASA Glenn link is shown at rest; the three gravity, tides and clocks pages are held back until after the tutor', () => {
    const html = renderToStaticMarkup(createElement(SpacetimeCurvatureSourceExperiment, {}))
    expect(html).toContain('free-fall-without-air-resistance')
    expect(html).toContain('target="_blank"')
    expect(html).not.toContain('what-is-gravity')
    expect(html).not.toContain('what-causes-tides')
    expect(html).not.toContain('putting-einstein-test')
    expect(html).toContain('held back')
  })

  it('the words box does not show the strength formulas before the run', () => {
    const html = renderToStaticMarkup(createElement(SpacetimeCurvatureSourceExperiment, {}))
    expect(html).not.toContain('0.3 × mass')
    expect(html).not.toContain('1.2 × mass')
    expect(html).toContain('Cap')
  })

  it('Part 1 graphs: four graphs with the cap line, axis titles and the two line styles, for every reveal', () => {
    for (const reveal of [0, 0.3, 1]) {
      const html = renderToStaticMarkup(createElement(Part1Graphs, { reveal, guesses: null }))
      expect(html.match(/<svg/g)?.length).toBe(4)
      for (const text of [
        'Time-dilation strength as the mass moves closer (Medium mass)',
        'Tidal strength as the mass moves closer (Medium mass)',
        'Time-dilation strength as the mass gets bigger (Medium distance)',
        'Tidal strength as the mass gets bigger (Medium distance)',
        'cap: 0.9, the most this page can use',
        'Distance of the mass',
        'Far (4)',
        'Close (1)',
        'Small (1)',
        'Large (4)',
      ]) {
        expect(html).toContain(text)
      }
      expect(html).toContain('#818cf8')
      expect(html).toContain('#f59e0b')
      expect(html).not.toContain('NaN')
    }
  })

  it('the white marks are drawn only when the lines are complete and a guess is given, one per guess, with the module\'s box text', () => {
    expect(renderToStaticMarkup(createElement(Part1Graphs, { reveal: 1, guesses: null }))).not.toContain('YOUR GUESS')
    expect(renderToStaticMarkup(createElement(Part1Graphs, { reveal: 0.4, guesses: all('stronger') }))).not.toContain('YOUR GUESS')
    const one = renderToStaticMarkup(
      createElement(Part1Graphs, { reveal: 1, guesses: { closerDilation: null, closerTidal: 'weaker', biggerDilation: null, biggerTidal: null } })
    )
    expect(one.match(/YOUR GUESS/g)?.length).toBe(1)
    expect(one).toContain('closer mass, tidal effect')
    for (const c of CHOICES) {
      const html = renderToStaticMarkup(createElement(Part1Graphs, { reveal: 1, guesses: all(c) }))
      expect(html.match(/YOUR GUESS/g)?.length).toBe(4)
      expect(html.match(/a marker only/g)?.length).toBe(4)
      expect(html).toContain('#ffffff')
      expect(html).toContain(`the effect ${c === 'stronger' ? 'gets stronger' : c === 'weaker' ? 'gets weaker' : 'stays the same'}`)
      expect(html).not.toContain('NaN')
    }
  })

  it('each ring sits in the same place whatever the guess', () => {
    const rings = (c: PredictionChoice) =>
      renderToStaticMarkup(createElement(Part1Graphs, { reveal: 1, guesses: all(c) })).match(/<circle[^>]*r="11"[^>]*>/g)
    expect(rings('stronger')?.length).toBe(4)
    expect(rings('stronger')).toEqual(rings('same'))
    expect(rings('stronger')).toEqual(rings('weaker'))
  })

  it('Part 2 graphs are pink, keep the grey Part 1 line, carry a pink dot and no white mark, for every setting', () => {
    for (const [m, d] of SETTINGS) {
      const html = renderToStaticMarkup(createElement(Part2Graphs, { mass: m, distance: d, reveal: 1 }))
      expect(html.match(/<svg/g)?.length).toBe(4)
      expect(html).toContain('#f472b6')
      expect(html).toContain('#f9a8d4')
      expect(html).toContain('#9ca3af')
      expect(html.match(/<circle[^>]*r="6"[^>]*fill="#f472b6"/g)?.length).toBe(4)
      expect(html).not.toContain('YOUR GUESS')
      expect(html).not.toContain('#ffffff')
      expect(html).not.toContain('NaN')
    }
  })

  it('Part 2 graphs look different for different masses and distances', () => {
    const a = renderToStaticMarkup(createElement(Part2Graphs, { mass: 1, distance: 4, reveal: 1 }))
    const b = renderToStaticMarkup(createElement(Part2Graphs, { mass: 4, distance: 1, reveal: 1 }))
    expect(a).not.toBe(b)
  })

  it('the captions give the worked moment and three-part look-at items, with the module\'s numbers', () => {
    const part1 = renderToStaticMarkup(createElement(Part1Caption))
    expect(part1).toContain('How to read this diagram.')
    expect(part1).toContain('A worked moment.')
    expect(part1).toContain('0.0375')
    expect(part1).toContain('0.300')
    expect(part1).toContain('0.600')
    expect(part1).toContain('0.900')
    expect(part1).toContain('0.3 × mass ÷ distance')
    expect(part1).toContain('1.4')
    expect(part1.match(/Look at:/g)?.length).toBe(3)
    expect(part1.match(/What it means:/g)?.length).toBe(3)
    expect(part1.match(/Why it matters:/g)?.length).toBe(3)
    const part2 = renderToStaticMarkup(createElement(Part2Caption))
    expect(part2).toContain('How to read Part 2')
    expect(part2).toContain('The two upper graphs (strength against distance).')
    expect(part2).toContain('The two lower graphs (strength against mass).')
    expect(part2).toContain('The pink dot')
    expect(part2).toContain('Worked moments.')
    expect(part2).toContain('14.29')
    expect(part2).toContain('25.00')
    expect(part2).toContain('100.00')
    expect(part2).toContain('0.400 m apart')
    expect(part2).toContain('0.100 m apart')
    expect(part2).not.toContain('&amp;rsquo;')
    expect(part2).toContain('0.01875')
    expect(part2).toContain('0.020')
    expect(part2.match(/Look at:/g)?.length).toBe(3)
    expect(part2.match(/What it means:/g)?.length).toBe(3)
    expect(part2.match(/Why it matters:/g)?.length).toBe(3)
  })

  it('the tutor\'s first prompt points to the four white marks by name and gives no verdict', () => {
    const html = renderToStaticMarkup(createElement(SpacetimeCurvatureSourceTutor, { predictions: all('stronger') }))
    expect(html).toContain('white marks')
    expect(html).not.toContain('both panels')
    expect(html).not.toContain('Your guesses, marked.')
    expect(html).not.toContain('actually did')
  })

  it('the explanation marks all four guesses, uses the module\'s numbers, and no longer says "always"', () => {
    for (const c of CHOICES) {
      const html = renderToStaticMarkup(createElement(SpacetimeCurvatureSourceExplanation, { predictions: all(c) }))
      expect(html).toContain('Your guesses, marked.')
      expect(html).toContain('0.0375')
      expect(html).toContain('0.600')
      expect(html).toContain('where it reaches the cap')
      expect(html).toContain('up to the cap')
      expect(html).toContain('Experiment 4 (curved spacetime)')
      expect(html).toContain('A bigger mass raises both strengths in the same proportion.')
      expect(html).toContain('0.150, 0.300, 0.600')
      expect(html).toContain('loud speaker')
      expect(html).toContain('The cap, and why it is there.')
      expect(html).toContain('10.00 times for every floor tick')
      expect(html).toContain('0.100 m apart')
      expect(html).toContain('So where did the')
      expect(html).toContain('A note on how real these numbers are.')
      expect(html).not.toContain('always makes both numbers grow')
      expect(html).not.toContain('NaN')
    }
    const html = renderToStaticMarkup(createElement(SpacetimeCurvatureSourceExplanation, { predictions: all('stronger') }))
    expect(html.match(/matched/g)?.length).toBe(4)
    const wrong = renderToStaticMarkup(createElement(SpacetimeCurvatureSourceExplanation, { predictions: all('weaker') }))
    expect(wrong.match(/different from your guess/g)?.length).toBe(4)
    expect(PREDICTION_KEYS.length).toBe(4)
  })

  it('the tutor\'s point 8 (the Sun and the Moon) uses the module\'s numbers and carries the "Two limits" sentence', () => {
    const html = renderToStaticMarkup(createElement(SpacetimeCurvatureSourceExplanation, { predictions: all('stronger') })).replace(/<!-- -->/g, '')
    expect(html).toContain('8. A real example: the Sun and the Moon.')
    expect(html).toContain('27,000,000')
    expect(html).toContain('152,100')
    expect(html).toContain('59,319,000')
    expect(html).toContain('≈ 177.5 times')
    expect(html).toContain('≈ 0.46 of the Moon')
    expect(html).toContain('69,000')
    expect(html).toContain('The same two bodies give three different answers.')
    expect(html).toContain('Two limits.')
    expect(html).toContain('the same for every clock on the')
    expect(html).toContain('as the note below says')
    expect(html).not.toContain('NaN')
  })

  it('the bar drawing has three titled panels, each on its own scale, the Moon always 1, and no white', () => {
    const svg = renderToStaticMarkup(createElement(SunMoonBarsDrawing, {})).replace(/<!-- -->/g, '')
    for (const title of ['The plain pull on the Earth', 'Tidal strength', 'Time-dilation strength']) expect(svg).toContain(title)
    expect(svg.match(/this panel has its own scale/g)?.length).toBe(3)
    expect(svg).toContain('Moon: 1')
    expect(svg).toContain('Sun: 177.5 times')
    expect(svg).toContain('Sun: 0.46 times')
    expect(svg).toContain('about 69,000 times')
    expect(svg).toContain('runs off the scale')
    expect(svg).not.toContain('NaN')
    expect(svg.toLowerCase()).not.toContain('#fff"')
    expect(svg.toLowerCase()).not.toContain('white')
    expect(svg).not.toContain('YOUR GUESS')
  })

  it('the bar drawing\'s tidal bar is shorter than the Moon\'s and its pull bar is longer', () => {
    const svg = renderToStaticMarkup(createElement(SunMoonBarsDrawing, {})).replace(/<!-- -->/g, '')
    const widths = [...svg.matchAll(/<rect x="(\d+)" y="(112|164)" width="([\d.]+)"/g)].map((m) => ({ x: Number(m[1]), y: Number(m[2]), w: Number(m[3]) }))
    const at = (x: number, y: number) => widths.find((r) => r.x === x && r.y === y)!.w
    expect(at(226, 164)).toBeLessThan(at(226, 112))
    expect(at(16, 164)).toBeGreaterThan(at(16, 112))
    expect(at(436, 164)).toBeGreaterThan(at(436, 112))
  })

  it('both captions say where the picture comes from, with look-at items in three parts and no verdict on a guess', () => {
    const bars = renderToStaticMarkup(createElement(SunMoonBarsCaption, {})).replace(/<!-- -->/g, '')
    const nasa = renderToStaticMarkup(createElement(SolarLunarTidesFigure, {})).replace(/<!-- -->/g, '')
    for (const html of [bars, nasa]) {
      expect(html).toContain('Where the real picture comes from.')
      expect(html).toMatch(/Why it matters[.:]/)
      expect(html).toContain('carries no guess mark')
      expect(html).not.toContain('NaN')
    }
    expect(bars).toContain('How to read this drawing.')
    expect(bars.match(/Look at:/g)?.length).toBe(2)
    expect(bars.match(/What it means:/g)?.length).toBe(2)
    expect(nasa).toContain('NASA/Vi Nguyen')
    expect(nasa).toContain('gravity-curvature/nasa-solar-lunar-tides.gif')
    expect(nasa).toContain('What you are looking at.')
  })

  it('the two tides links appear only after the tutor, with the dates read', () => {
    const html = renderToStaticMarkup(createElement(SpacetimeCurvatureSourceExperiment, {}))
    expect(html).not.toContain('science.nasa.gov/moon/tides')
    expect(html).not.toContain('tides02_cause')
  })
})

describe('Gravity 5 field guide (Step 10)', () => {
  const html = () => renderToStaticMarkup(createElement(SpacetimeCurvatureSourceFieldGuide))

  it('has its heading and all nine sections', () => {
    const h = html()
    expect(h).toContain('The what-curves-spacetime field guide')
    for (const title of [
      'Myth, fact or still a mystery?',
      'How gravity weakens with distance',
      'What makes gravity: mass, and what else',
      'Weighing a body from its orbit',
      'Measuring the Moon’s distance, and its drift',
      'Clocks a foot and a millimetre apart',
      'A timeline',
      'How sure are we?',
      'Where the sources differ, and what this guide does not tell you',
    ]) {
      expect(h).toContain(title)
    }
  })

  it('draws the falloff diagram with its labels, its two axes, the module numbers and a caption with the three-part look-for items', () => {
    const h = html()
    for (const label of ['Plain pull', 'Time dilation', 'Tidal strength', 'Twice as far', 'Ten times as far', 'a different axis']) expect(h).toContain(label)
    expect(h).toContain('How to read this diagram.')
    expect(h).toContain('A worked moment.')
    expect(h).toContain('Look at:')
    expect(h).toContain('What it means:')
    expect(h).toContain('Why it matters:')
    for (const n of ['0.25', '0.5', '0.125', '0.01', '0.1', '0.001']) expect(h).toContain(n)
    expect(h).toContain('Where the real picture comes from.')
  })

  it('works the weigh-from-the-orbit example from NASA\'s numbers: 402,400 against 403,500, within 0.27 percent', () => {
    const h = html()
    for (const x of ['402,400', '403,500', '398,600', '0.27 percent', '27.3217', '384,400', '1.23 percent']) expect(h).toContain(x)
    expect(h).not.toContain('1.2300000')
  })

  it('checks NIST\'s clock result: 3.6 parts in 10^17, 90 billionths of a second over 79 years', () => {
    const h = html()
    expect(h).toContain('3.6 × 10⁻¹⁷')
    expect(h).toContain('90 billionths of a second')
    expect(h).toContain('33 centimetres')
    expect(h).toContain('7.6 parts in 10²¹')
  })

  it('states the sources\' numbers: 3,600, 3.8 cm, over 57 years, 1969 and 1971, a 3 km Schwarzschild radius', () => {
    const h = html()
    for (const x of ['3,600 times weaker', '3.8 centimetres', 'over 57 years', '1969', '1971', '3 km', 'caused by tidal dissipation in the Earth-Moon system']) expect(h).toContain(x)
  })

  it('does not say pressure matters for ordinary orbits, and does not claim the unconfirmed Moon-locking cause', () => {
    const h = html()
    expect(h).toContain('We do not suggest it matters for ordinary orbits.')
    expect(h).toContain('undetectably small')
    expect(h).not.toContain('slowed its spin')
    expect(h).not.toContain('<img')
    expect(h).not.toContain('NaN')
  })

  it('names the gaps and the source differences', () => {
    const h = html()
    for (const x of ['378,000', 'about 4 cm', 'worked example', 'this chapter’s own simple rule', 'Einstein Online']) expect(h).toContain(x)
  })

  it('has six links that open in a new tab', () => {
    const h = html()
    expect((h.match(/target="_blank"/g) ?? []).length).toBe(6)
    expect(h).toContain('einstein-online.info/en/spotlight/mass_and_more')
    expect(h).toContain('science.nasa.gov/universe/black-holes')
  })

  it('does not appear in the page before the tutor has explained', () => {
    const page = renderToStaticMarkup(createElement(SpacetimeCurvatureSourceExperiment, {}))
    expect(page).not.toContain('The what-curves-spacetime field guide')
  })
})

