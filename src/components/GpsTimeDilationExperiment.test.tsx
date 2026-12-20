import { existsSync, readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import type { MoreLessSameChoice, YesNoChoice } from '../physics/gpsTimeDilationExperiment'
import { GoDeeperBox } from './GpsTimeDilationDeeper'
import { GpsTimeDilationExperiment, OrbitRunNotice } from './GpsTimeDilationExperiment'
import { GpsTimeDilationFieldGuide } from './GpsTimeDilationFieldGuide'
import {
  EffectGraph,
  OrbitDrawing,
  Part1DrawingCaption,
  Part1GraphCaption,
  Part2DrawingCaption,
  Part2GraphCaption,
} from './GpsTimeDilationPictures'
import type { OrbitKey } from './GpsTimeDilationPictures'
import { GpsTimeDilationResults } from './GpsTimeDilationResults'
import { GpsTimeDilationExplanation, GpsTimeDilationTutor } from './GpsTimeDilationTutor'

// Render checks only (no browser): nothing crashes, no "NaN" is drawn, and the white marks appear exactly when a guess is given and
// the feature beside it is drawn. They do not check how the page looks.
const clean = (html: string) => html.replace(/<!-- -->/g, '')
const guesses = (speed: MoreLessSameChoice, balance: YesNoChoice, gps: MoreLessSameChoice) => ({ speed, balance, gps })
const ALL: OrbitKey[] = ['iss', 'gps', 'geostationary']
const graph = (props: Partial<Parameters<typeof EffectGraph>[0]>) =>
  clean(renderToStaticMarkup(createElement(EffectGraph, { done: [], curvesDone: false, guesses: null, ...props })))

describe('Gravity 9 renders (Part 1)', () => {
  it('the page renders at rest: Part 1, words box, one link and Start over, no later Part and no white mark', () => {
    const html = clean(renderToStaticMarkup(createElement(GpsTimeDilationExperiment, {})))
    expect(html).toContain('Gravity and Curved Spacetime 9: Real Clocks in Orbit')
    expect(html).toContain('Part 1: Predict, then watch')
    expect(html).toContain('Words and formulas')
    expect(html).toContain('Want to know more?')
    expect(html).toContain('spaceplace.nasa.gov/orbits/en/')
    expect(html).toContain('Start over')
    expect(html).not.toContain('Change prediction')
    expect(html).not.toContain('Part 2: Now try it yourself')
    expect(html).not.toContain('Part 3: The results')
    expect(html).not.toContain('Part 4: The tutor')
    expect(html).not.toContain('stroke="#ffffff"')
    expect(html).not.toContain('NaN')
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })

  it('the introduction says the guesses never change the pictures and gives no answer away', () => {
    const html = clean(renderToStaticMarkup(createElement(GpsTimeDilationExperiment, {})))
    expect(html).toContain('Your guesses never change the real pictures or the numbers')
    expect(html).toContain('drawn on the pictures in white')
    expect(html).toContain('bank account')
    expect(html).toContain('Some new words')
    expect(html).toContain('the same time Earth takes to spin once')
    expect(html).not.toContain('exactly one day')
    expect(html).not.toContain('swimmer')
    expect(html).not.toContain('moves slower than one orbiting lower')
    expect(html).not.toContain('Putting It All Together')
    expect(html).not.toContain('3,186')
    expect(html).not.toContain('+38')
    expect(html).not.toContain('38.5')
    expect(html).not.toContain('ashby')
    expect(html).not.toContain('Ashby')
    expect(html).not.toContain('time-travel')
    expect(html).not.toContain('Types_of_orbits')
    expect(html).toContain('after the tutor')
  })

  it('the three guesses are the approved wording, with the neutral first question', () => {
    const html = clean(renderToStaticMarkup(createElement(GpsTimeDilationExperiment, {})))
    expect(html).toContain('A satellite&#x27;s speed slows its clock down. As the satellite&#x27;s orbit gets higher, does that slowing get bigger, get smaller, or stay about the same?')
    expect(html).toContain('A bigger slowing')
    expect(html).toContain('A smaller slowing')
    expect(html).toContain('About the same slowing')
    expect(html).toContain('exactly cancel')
    expect(html).toContain('At GPS altitude (about 20,200 km)')
  })

  it('the words box holds back the effect formulas and the balance altitude until after the tutor', () => {
    const html = clean(renderToStaticMarkup(createElement(GpsTimeDilationExperiment, {})))
    expect(html).toContain('Microsecond')
    expect(html).not.toContain('Speed effect (formula)')
    expect(html).not.toContain('Height effect (formula)')
    expect(html).not.toContain('Balance altitude')
    expect(html).not.toContain('Orbital speed formula')
  })

  it('a bold notice above Run says all three orbits are needed and tracks them', () => {
    const rest = clean(renderToStaticMarkup(createElement(GpsTimeDilationExperiment, {})))
    expect(rest).toContain('Run all three orbits')
    expect(rest).toContain('Press Run three times')
    const one = clean(renderToStaticMarkup(createElement(OrbitRunNotice, { done: ['iss'], selected: 'gps', isRunning: false })))
    expect(one).toContain('1 of 3 orbits done. 2 more to run')
    expect(one).toContain('Press Run again')
    expect(one).toContain('GPS orbit (next)')
    const two = clean(renderToStaticMarkup(createElement(OrbitRunNotice, { done: ['iss', 'gps'], selected: 'geostationary', isRunning: true })))
    expect(two).toContain('2 of 3 orbits done. 1 more to run')
    expect(two).toContain('Geostationary orbit (running)')
    const all = clean(renderToStaticMarkup(createElement(OrbitRunNotice, { done: ALL, selected: 'iss', isRunning: false })))
    expect(all).toContain('All 3 orbits are done')
    expect(all).not.toContain('Press Run')
  })
})

describe('Gravity 9 orbit drawing', () => {
  const draw = (props: Partial<Parameters<typeof OrbitDrawing>[0]>) =>
    clean(renderToStaticMarkup(createElement(OrbitDrawing, { done: [], current: null, progress: 1, showBalance: false, yoursKm: null, ...props })))

  it('labels Earth and the scale note, and shows no ring, altitude or balance ring before a run', () => {
    const html = draw({})
    expect(html).toContain('Earth')
    expect(html).toContain('Not to scale')
    expect(html).not.toContain('Altitude:')
    expect(html).not.toContain('Balance altitude')
    expect(html).not.toContain('NaN')
  })

  it('a finished run labels the orbit, the satellite and the altitude', () => {
    const html = draw({ current: 'gps' })
    expect(html).toContain('Satellite (GPS)')
    expect(html).toContain('Altitude: 20,200 km')
    expect(html).not.toContain('NaN')
  })

  it('the altitude line waits until the run has finished', () => {
    const html = draw({ current: 'gps', progress: 0.5 })
    expect(html).toContain('Satellite (GPS)')
    expect(html).not.toContain('Altitude: 20,200 km')
    expect(html).not.toContain('NaN')
  })

  it('the balance ring is drawn only when all three orbits have run, and gives its altitude', () => {
    expect(draw({ done: ['iss', 'gps'], current: 'geostationary' })).not.toContain('Balance altitude')
    const html = draw({ done: ['iss', 'gps'], current: 'geostationary', showBalance: true })
    expect(html).toContain('Balance altitude')
    expect(html).toContain('3,186 km')
  })

  it('Part 2 draws the learner\'s own altitude in pink', () => {
    const html = draw({ done: ALL, yoursKm: 2000 })
    expect(html).toContain('Your satellite: 2,000 km')
    expect(html).toContain('#f472b6')
    expect(html).not.toContain('NaN')
  })

  it('earlier orbits are named in a legend of faint rings', () => {
    const html = draw({ done: ['iss'], current: 'gps' })
    expect(html).toContain('Faint grey rings: orbits already run')
    expect(html).toContain('ISS: 400 km')
  })
})

describe('Gravity 9 graph and white marks', () => {
  it('has labelled axes, the zero line and no mark, curve or dot before a run', () => {
    const html = graph({})
    expect(html).toContain('Altitude above Earth')
    expect(html).toContain('µs per day')
    expect(html).toContain('Same as a ground clock')
    expect(html).toContain('the clock runs fast')
    expect(html).toContain('the clock runs slow')
    expect(html).not.toContain('Speed effect (slowing)')
    expect(html).not.toContain('stroke="#ffffff"')
    expect(html).not.toContain('NaN')
  })

  it('each run adds three labelled dots, and the curves wait for the third', () => {
    const one = graph({ done: ['iss'] })
    expect(one).toContain('ISS 400 km')
    expect(one).toContain('Speed effect (slowing)')
    expect(one).toContain('Height effect (speeding up)')
    expect(one).toContain('Net: both together')
    expect(one).toContain('net −24.7')
    expect(one).not.toContain('<polyline')
    const three = graph({ done: ALL, curvesDone: true })
    expect((three.match(/<polyline/g) ?? []).length).toBe(3)
    expect(three).not.toContain('NaN')
  })

  it('no white mark appears without a guess, even when the curves are drawn', () => {
    expect(graph({ done: ALL, curvesDone: true })).not.toContain('YOUR GUESS')
  })

  it('guess 3 appears once the GPS orbit has run, and guesses 1 and 2 only after the curves', () => {
    const gpsOnly = graph({ done: ['gps'], guesses: guesses('less', 'yes', 'more') })
    expect(gpsOnly).toContain('YOUR GUESS')
    expect(gpsOnly).toContain('faster')
    expect(gpsOnly).not.toContain('a smaller slowing')
    expect(gpsOnly).not.toContain('yes, there is one')
    const issOnly = graph({ done: ['iss'], guesses: guesses('less', 'yes', 'more') })
    expect(issOnly).not.toContain('YOUR GUESS')
    const full = graph({ done: ALL, curvesDone: true, guesses: guesses('less', 'yes', 'more') })
    expect(full).toContain('a smaller slowing')
    expect(full).toContain('yes, there is one')
    expect((full.match(/YOUR GUESS/g) ?? []).length).toBe(3)
  })

  it('the marks follow the guesses and differ when the guesses differ', () => {
    const a = graph({ done: ALL, curvesDone: true, guesses: guesses('more', 'no', 'less') })
    const b = graph({ done: ALL, curvesDone: true, guesses: guesses('less', 'yes', 'more') })
    expect(a).toContain('a bigger slowing')
    expect(a).toContain('no, there is not')
    expect(a).toContain('slower')
    expect(a).not.toBe(b)
    const same = graph({ done: ALL, curvesDone: true, guesses: guesses('same', 'yes', 'same') })
    expect(same).toContain('about the same slowing')
    expect(same).toContain('same rate')
    expect(same).not.toContain('NaN')
  })

  it('the learner\'s own altitudes are pink dots outlined in each effect\'s colour, the last one labelled', () => {
    const html = graph({ done: ALL, curvesDone: true, yours: [2000, 5000] })
    expect(html).toContain('#f472b6')
    expect(html).toContain('your altitude 5,000 km: net +9.60 µs/day')
    expect(html).not.toContain('your altitude 2,000 km')
    expect(html).not.toContain('NaN')
  })
})

describe('Gravity 9 Part 2 lead', () => {
  it('names the three numbers and what the pink dots are (visible once Part 2 shows; checked in the source of the page)', () => {
    // Part 2 appears only after the first Run, so the lead cannot be rendered statically; check the source text instead.
    const src = readFileSync(new URL('./GpsTimeDilationExperiment.tsx', import.meta.url), 'utf8')
    expect(src).toContain('You will get three numbers, in microseconds per day')
    expect(src).toContain('the slowing from the satellite&rsquo;s speed, the speeding up from its height, and the net of the two')
    expect(src).toContain('one for each number, each outlined in the colour of its curve')
  })
})

describe('Gravity 9 captions (Part 1 and Part 2)', () => {
  const cap = (el: ReturnType<typeof createElement>) => clean(renderToStaticMarkup(el))

  it('the drawing caption says it is not to scale and gives look-at items only for what is drawn', () => {
    const none = cap(createElement(Part1DrawingCaption, { done: [] }))
    expect(none).toContain('How to read the orbit drawing')
    expect(none).toContain('Not to scale')
    expect(none).not.toContain('Look at:')
    const two = cap(createElement(Part1DrawingCaption, { done: ['iss', 'gps'] }))
    expect(two).toContain('Look at:')
    expect(two).toContain('What it means:')
    expect(two).toContain('Why it matters:')
    expect(two).toContain('about 51 times higher')
    expect(two).not.toContain('looks fixed in the sky')
    const all = cap(createElement(Part1DrawingCaption, { done: ALL }))
    expect(all).toContain('looks fixed in the sky')
    expect(all).toContain('does not show Earth spinning')
    expect(all).not.toContain('exactly one day')
  })

  it('the graph caption holds back the GPS numbers, the curves and the crossover until they are drawn', () => {
    const iss = cap(createElement(Part1GraphCaption, { done: ['iss'] }))
    expect(iss).toContain('How to read the graph')
    expect(iss).toContain('microseconds per day')
    expect(iss).toContain('The numbers for a worked moment appear here once the GPS orbit has been run')
    expect(iss).toContain('−24.74')
    expect(iss).not.toContain('+38.51')
    expect(iss).not.toContain('3,186')
    expect(iss).not.toContain('violet curve from left to right')
    const gps = cap(createElement(Part1GraphCaption, { done: ['gps'] }))
    expect(gps).toContain('+38.51')
    expect(gps).not.toContain('3,186')
    const all = cap(createElement(Part1GraphCaption, { done: ALL }))
    expect(all).toContain('violet curve from left to right')
    expect(all).toContain('3,186')
  })

  it('the captions explain the white marks as markers and name every colour', () => {
    const html = cap(createElement(Part1GraphCaption, { done: ['iss'] }))
    expect(html).toContain('only a marker')
    expect(html).toContain('direction')
    expect(html).toContain('violet')
    expect(html).toContain('green')
    expect(html).toContain('amber')
    expect(html).toContain('white marks')
  })

  it('Part 2 captions say what appears after the first run and then give the worked moment', () => {
    const before = cap(createElement(Part2GraphCaption, { yours: [], curvesDone: false }))
    expect(before).toContain('appear here after your first run')
    expect(cap(createElement(Part2DrawingCaption, { yours: [], curvesDone: false }))).toContain('appears here after your first run')
    const after = cap(createElement(Part2GraphCaption, { yours: [2000], curvesDone: true }))
    expect(after).toContain('A worked moment, from your latest altitude')
    expect(after).toContain('−8.52')
    expect(after).toContain('Look at:')
    const drawing = cap(createElement(Part2DrawingCaption, { yours: [2000], curvesDone: true }))
    expect(drawing).toContain('below the ring')
  })
})

describe('Gravity 9 results (Part 3)', () => {
  const results = (props: Partial<Parameters<typeof GpsTimeDilationResults>[0]>) =>
    clean(renderToStaticMarkup(createElement(GpsTimeDilationResults, { done: [], guesses: null, yours: [], ...props })))

  it('shows no number for an orbit that has not run', () => {
    const none = results({})
    expect(none).toContain('Run an orbit in Part 1')
    expect(none).not.toContain('+38.51')
    expect(none).not.toContain('3.873')
    const iss = results({ done: ['iss'] })
    expect(iss).toContain('7.673 km/s')
    expect(iss).toContain('not run yet')
    expect(iss).not.toContain('+38.51')
    expect(iss).not.toContain('3.873')
  })

  it('has two tables, a "What this table tells us" note under each, and the check-up rows once run', () => {
    const html = results({ done: ALL })
    expect(html).toContain('Table 1: the orbits you watched')
    expect(html).toContain('Table 2, check-up')
    expect((html.match(/What this table tells us/g) ?? []).length).toBe(2)
    expect(html).toContain('+38.51 µs/day')
    expect(html).toContain('4.4647 × 10⁻¹⁰ faster (Ashby 2003)')
    expect(html).toContain('4.458 × 10⁻¹⁰ faster')
    expect(html).toContain('close: 0.16 percent apart')
    expect(html).toContain('close: 0.12 percent apart')
    expect(html).toContain('the same')
    expect(html).toContain('How sure')
    expect(html).not.toContain('NaN')
  })

  it('shows the guesses only, with tags and no verdict', () => {
    const html = results({ done: ALL, guesses: guesses('more', 'no', 'less') })
    expect(html).toContain('Your guesses, beside the results')
    expect(html).toContain('a bigger slowing')
    expect(html).toContain('No, there is not')
    expect(html).toContain('slower than a ground clock')
    expect(html).toContain('your guess')
    expect(html).toContain('The tutor marks them')
    expect(html).not.toContain('That was right')
    expect(html).not.toContain('not right')
    expect(html).not.toContain('matched')
  })

  it('a guess changes nothing in the tables themselves', () => {
    const strip = (h: string) => h.replace(/<span[^>]*>your guess<\/span>/g, '')
    const a = results({ done: ALL, guesses: guesses('more', 'no', 'less') })
    const b = results({ done: ALL, guesses: guesses('less', 'yes', 'more') })
    const tables = (h: string) => strip(h).match(/<table[\s\S]*?<\/table>/g)!.join('')
    expect(tables(a).replace(/Yes, it|your guess/g, '')).toContain('+38.51')
    expect(tables(a).match(/\d+\.\d+/g)).toEqual(tables(b).match(/\d+\.\d+/g))
  })

  it('the pink line follows the learner\'s latest altitude and says it is only a trial value', () => {
    const html = results({ done: ALL, yours: [2000, 5000] })
    expect(html).toContain('Your latest altitude, 5,000 km')
    expect(html).toContain('+9.60')
    expect(html).toContain('trial values of your own')
  })
})

describe('Gravity 9 tutor (Part 4)', () => {
  const tutor = (g: [MoreLessSameChoice, YesNoChoice, MoreLessSameChoice]) =>
    clean(renderToStaticMarkup(createElement(GpsTimeDilationTutor, { speedGuess: g[0], balanceGuess: g[1], gpsGuess: g[2] })))

  it('the first prompt states no outcome and no verdict', () => {
    const html = tutor(['less', 'yes', 'more'])
    expect(html).toContain('Which of the three curves is closest to the zero line at the GPS altitude')
    expect(html).not.toContain('It ran fast')
    expect(html).not.toContain('3,186')
    expect(html).not.toContain('+38')
    expect(html).not.toContain('That was right')
    expect(html).not.toContain('Your guesses, marked')
  })

  const explain = (a: MoreLessSameChoice, b: YesNoChoice, c: MoreLessSameChoice) =>
    clean(renderToStaticMarkup(createElement(GpsTimeDilationExplanation, { speedGuess: a, balanceGuess: b, gpsGuess: c })))

  it('the explanation marks each guess right when it is right', () => {
    const html = explain('less', 'yes', 'more')
    expect(html).toContain('Your guesses, marked')
    expect((html.match(/That was right\./g) ?? []).length).toBe(3)
    expect(html).not.toContain('not right')
    expect(html).toContain('a smaller slowing')
    expect(html).toContain('3,186 km')
    expect(html).toContain('+38.51 µs/day')
    expect(html).toContain('within 0.16 percent')
    expect(html).toContain('within 0.12 percent')
    expect(html).toContain('10.229 999 995 43 MHz')
    expect(html).toContain('a few miles each day')
    expect(html).toContain('the first experiment in this journey')
    expect(html).not.toContain('the whole project')
    expect(html).not.toContain('NaN')
  })

  it('the explanation marks each guess not right when it is wrong', () => {
    const html = explain('more', 'no', 'less')
    expect((html.match(/That was not right\./g) ?? []).length).toBe(3)
    expect(html).not.toContain('That was right')
    expect(html).toContain('a bigger slowing')
    expect(html).toContain('no, there is not')
    expect(html).toContain('the clock runs faster')
  })
})

describe('Gravity 9 added detail (2026-11-28)', () => {
  const page = () => clean(renderToStaticMarkup(createElement(GpsTimeDilationExperiment, {})))
  const explanation = () => clean(renderToStaticMarkup(createElement(GpsTimeDilationExplanation, { speedGuess: 'less', balanceGuess: 'yes', gpsGuess: 'more' })))

  it('the introduction has the recap, the signal-time worked example, the set-up drawing and the layout paragraph', () => {
    const html = page()
    expect(html).toContain('What the earlier experiments showed')
    expect(html).toContain('Why does a GPS satellite need a clock at all?')
    expect(html).toContain('0.067 seconds')
    expect(html).toContain('How big is the system?')
    expect(html).toContain('How the page is laid out')
    expect(html).toContain('The set-up, seen from above Earth')
    expect(html).toContain('a GPS satellite')
    expect(html).toContain('radio signal: carries the')
    expect(html).toContain('Where the real picture comes from')
  })

  it('the introduction and the set-up drawing give nothing away and have no white mark', () => {
    const html = page()
    expect(html).not.toContain('stroke="#ffffff"')
    expect(html).not.toContain('NTS-2')
    // The opening hook names Galileo satellites 5 and 6 (owner-approved 2026-12-20) but gives no clock figure; the NIST figures stay out.
    expect(html).not.toContain('38 microseconds')
    expect(html).not.toContain('442.5')
    expect(html).not.toContain('NIST: &quot;Putting Einstein')
    expect(html).not.toContain('NaN')
  })

  it('four new words appear in the introduction and the words box', () => {
    const html = page()
    for (const w of ['Nanosecond', 'Atomic clock', 'Receiver', 'Constellation']) expect(html).toContain(w)
  })

  it('four plain links above Part 1, and none of the answer-giving ones', () => {
    const html = page()
    expect(html).toContain('spaceplace.nasa.gov/gps/en/')
    expect(html).toContain('space-communications-navigation-program/gps/')
    expect(html).toContain('nist.gov/atomic-clocks/knowing-where-we-are')
    expect(html).not.toContain('putting-einstein-test')
    expect(html).not.toContain('arxiv.org/abs/1812.03711')
  })

  it('tutor point 5 gives NIST\'s second source and says it is within 1 microsecond a day', () => {
    const html = explanation()
    expect(html).toContain('A second source gives the same numbers')
    expect(html).toContain('7 microseconds a day')
    expect(html).toContain('45.72 rounds to 46')
  })

  it('tutor point 8 gives the NTS-2 numbers worked through', () => {
    const html = explanation()
    expect(html).toContain('8. The first real test, in 1977.')
    expect(html).toContain('442.5 parts in a trillion')
    expect(html).toContain('446.5')
    expect(html).toContain('about 38.6 microseconds a day')
    expect(html).toContain('4.465 × 10⁻¹⁰')
    expect(html).toContain('about a 1% verification')
    expect(html).toContain('4.17')
  })

  it('tutor point 9 gives both Galileo results, the scale example, the old best and the comparison drawing', () => {
    const html = explanation()
    expect(html).toContain('9. A modern test, 2018')
    expect(html).toContain('8,500 km twice a day')
    expect(html).toContain('0.19 × 10⁻⁵ ± 2.48 × 10⁻⁵')
    expect(html).toContain('4.5 × 10⁻⁵ ± 3.1 × 10⁻⁵')
    expect(html).toContain('1.7 grams')
    expect(html).toContain('140 parts per million')
    expect(html).toContain('How closely three tests matched the prediction')
    expect(html).toContain('Two Galileo satellites, 2018')
    expect(html).not.toContain('13,713')
    expect(html).not.toContain('NaN')
  })

  it('the comparison drawing has three bars in order, a caption with look-at items and no white', () => {
    const html = explanation()
    expect(html).not.toContain('stroke="#ffffff"')
    expect(html).toContain('360 times closer')
    expect(html).toContain('compare them as a rough guide only')
    expect(html).toContain('Where the real picture comes from')
  })

  it('the links after the tutor include the four added and the reworded note', () => {
    const src = readFileSync('src/components/GpsTimeDilationExperiment.tsx', 'utf8')
    expect(src).toContain('putting-einstein-test')
    expect(src).toContain('arxiv.org/abs/1812.03711')
    expect(src).toContain('PMC5253894')
    expect(src).toContain('Galileo_satellites_prove_Einstein_s_Relativity_Theory_to_highest_accuracy_yet')
    expect(src).toContain('agrees to within 1')
    expect(src).not.toContain('No plain page from GPS.gov')
  })
})

describe('Gravity 9 synthesis: the collapsed "Go deeper" box, version 2 (2026-11-28)', () => {
  const box = () => clean(renderToStaticMarkup(createElement(GoDeeperBox, {})))
  const FILES = [
    '01-worldlines', '02-speed-of-light', '03-light-clock', '04-simultaneity', '05-length-contraction', '06-twin-journeys', '07-energy-and-speed',
    '08-equivalence-principle', '09-supported-and-falling', '10-tidal-effects', '11-height-and-time', '12-bending-light', '13-gravitational-waves',
  ]

  it('is a closed details box with the approved heading, Part A, Part B and Part C', () => {
    const html = box()
    expect(html).toMatch(/<details[^>]*>/)
    expect(html).not.toMatch(/<details[^>]*open/)
    expect(html).toContain('Go deeper: the ideas under the two theories')
    for (const h of ['Part A and Part B: the starting ideas', 'A. Special relativity: two postulates', 'B. General relativity: the foundations and the extra law', 'Part C: more']) expect(html).toContain(h)
    for (const h of ['Postulate A1', 'Postulate A2', 'A3. Why keeping both postulates', 'A4. A clock story', 'A5. Why different observers', 'A6. The mathematical bridge', 'A7. What is not relative', 'A8. The chain from principles']) expect(html).toContain(h)
    for (const h of ['Foundation B1', 'Foundation B2', 'Foundation B3', 'Foundation B4', 'The central extra law', 'B6. The central connection', 'B7. Why curvature', 'B8. How special relativity survives', 'B9. A final understanding check']) expect(html).toContain(h)
    for (const h of ['C1. Mass and energy', 'C2. Special and general relativity, side by side', 'C3. Questions that cause confusion', 'C4. Try it yourself']) expect(html).toContain(h)
  })

  it('carries the owner\'s text word for word (a sample of sentences from A and B)', () => {
    const html = box()
    for (const t of [
      'what did Einstein assume, and how do the predictions grow from those assumptions?',
      'Think of a spacecraft drifting far from significant gravity with its engine off.',
      'The postulate also does not mean that any two experiments have identical outcomes regardless of their setup.',
      'Einstein retained the first two and replaced the third.',
      'The important point is not that a clock somehow notices motion and chooses to slow down.',
      'The two frames disagree about which distant events are simultaneous.',
      'The theory does not say “nothing is absolute.” It identifies which quantities depend on the frame and which are invariant.',
      'Einstein asked what this universality was telling us.',
      'In a sufficiently small, freely falling, nonrotating laboratory, nongravitational experiments follow the laws of special relativity',
      'A coordinate system is a description, not a force acting on an object.',
      'Einstein’s field equations provide the missing gravitational law.',
      'The theory does not first calculate an ordinary pulling force and then add a separate mechanism that slows clocks.',
      'General relativity in one connected statement:',
    ]) expect(html).toContain(t)
  })

  it('applies exactly the approved wording fixes and leaves no LaTeX or file cross-reference behind', () => {
    const html = box()
    expect(html).toContain('Experiment 4 of “Relativity of Time and Motion” works it out.')
    expect(html).toContain('The picture below and exercise B show how it connects to the simpler near-Earth calculation.')
    for (const t of ['Section 4 derives', 'Section 15', '25 sections', 'rest of the guide', '\\frac', '\\Delta', '\\[', '\\text', '$$']) expect(html).not.toContain(t)
    expect(html).not.toContain('??')
    expect(html).not.toContain('NaN')
  })

  it('writes the equations in plain Unicode, and keeps the text diagrams as preformatted blocks (the chain diagram is replaced by the drawing)', () => {
    const html = box()
    for (const t of ['Δτ = Δt × √(1 − v²/c²).', 'c = 299,792,458 metres per second.', 'x′ = γ(x − vt)', 'γ = 1 ÷ √(1 − v²/c²).', 'Δs² = (5 light-seconds)² − (3 light-seconds)² = 16 (light-seconds)².', 'dτ = dt × √(1 − 2GM ÷ (rc²)).', 'A records 10 × 0.80 = 8 seconds,']) expect(html).toContain(t)
    expect(html).toContain('G<sub>μν</sub> + Λ g<sub>μν</sub> = (8πG ÷ c⁴) × T<sub>μν</sub>')
    expect((html.match(/<pre/g) ?? []).length).toBe(7) // 8 text diagrams in the file, one replaced by the chain drawing
    expect(html).toContain('hand → → → → → hand')
    expect(html).not.toContain('Proper time along')
  })

  it('shows all thirteen pictures, each with alt text, a "How to read" caption, look-at items and a where-from line', () => {
    const html = box()
    for (const f of FILES) {
      expect(html).toContain(`images/relativity-diagrams/${f}.png`)
      expect(existsSync(`public/images/relativity-diagrams/${f}.png`)).toBe(true)
    }
    expect((html.match(/<figure/g) ?? []).length).toBe(13)
    expect((html.match(/<img[^>]*alt="[^"]{40,}/g) ?? []).length).toBe(13)
    expect((html.match(/How to read this picture/g) ?? []).length).toBe(13)
    expect((html.match(/Where the real picture comes from/g) ?? []).length).toBe(14) // 13 pictures and the chain drawing
    expect((html.match(/Why it matters:<\/strong>/g) ?? []).length).toBeGreaterThanOrEqual(14)
  })

  it('puts each picture where its text is: 02 and 03 in A, 04 and 05 after A6, 01 and 06 under A7, 08 to 13 in B', () => {
    const html = box()
    const at = (f: string) => html.indexOf(`images/relativity-diagrams/${f}.png`)
    const h = (t: string) => html.indexOf(t)
    expect(at('02-speed-of-light')).toBeGreaterThan(h('Postulate A2'))
    expect(at('02-speed-of-light')).toBeLessThan(h('A3. Why keeping both postulates'))
    expect(at('03-light-clock')).toBeGreaterThan(h('A4. A clock story'))
    expect(at('03-light-clock')).toBeLessThan(h('A5. Why different observers'))
    expect(at('04-simultaneity')).toBeGreaterThan(h('A6. The mathematical bridge'))
    expect(at('05-length-contraction')).toBeLessThan(h('A7. What is not relative'))
    expect(at('01-worldlines')).toBeGreaterThan(h('A7. What is not relative'))
    expect(at('06-twin-journeys')).toBeLessThan(h('A8. The chain from principles'))
    expect(at('08-equivalence-principle')).toBeGreaterThan(h('B1.3'))
    expect(at('10-tidal-effects')).toBeLessThan(h('B1.6'))
    expect(at('11-height-and-time')).toBeGreaterThan(h('B2.4'))
    expect(at('11-height-and-time')).toBeLessThan(h('B2.5'))
    expect(at('09-supported-and-falling')).toBeGreaterThan(h('B3.3'))
    expect(at('13-gravitational-waves')).toBeGreaterThan(h('B5.4'))
    expect(at('13-gravitational-waves')).toBeLessThan(h('B5.5'))
    expect(at('12-bending-light')).toBeGreaterThan(h('B6. The central connection'))
    expect(at('12-bending-light')).toBeLessThan(h('B7. Why curvature'))
  })

  it('has the chain drawing in B6 with its boxes and no white', () => {
    const html = box()
    expect(html).toContain('One chain of ideas: from matter to clocks, falling things and light')
    expect(html.indexOf('One chain of ideas')).toBeGreaterThan(html.indexOf('B6. The central connection'))
    expect(html.indexOf('One chain of ideas')).toBeLessThan(html.indexOf('B7. Why curvature'))
    for (const t of ['matter, energy and light', 'Einstein’s field equations', 'the shape of spacetime', 'clocks', 'free fall', 'light']) expect(html).toContain(t)
    expect(html).not.toContain('fill="#ffffff"')
    expect(html).not.toContain('stroke="#ffffff"')
  })

  it('gives the worked numbers from the module in the retained items', () => {
    const html = box()
    for (const t of ['+1.5 s', '−1.5 s', '3 seconds before A', '9 × 10¹³ joules', '0.94', '1.9 ns a day', '1.89 with more decimals', '16 seconds', '0.8c', '0.976c']) expect(html).toContain(t)
  })

  it('keeps the exercise answers behind a closed fold', () => {
    const html = box()
    expect((html.match(/Show the answer/g) ?? []).length).toBe(3)
    expect(html).not.toMatch(/<details[^>]*open/)
  })

  it('has the special-versus-general table and the confusion questions, with cross-references that point inside the box', () => {
    const html = box()
    expect(html).toContain('General relativity does not throw special relativity away. It contains it.')
    expect(html).toContain('What happens in a small falling cabin?')
    expect(html).toContain('No: see A7.')
    expect(html).toContain('count too (B5).')
    expect(html).not.toContain('see section')
  })

  it('is placed after the synthesis text, with the changed "core ideas" sentence and the links; the extra words wait for the tutor', () => {
    const src = readFileSync('src/components/GpsTimeDilationExperiment.tsx', 'utf8')
    expect(src).toContain('General relativity has no single agreed list of starting assumptions')
    expect(src).not.toContain('General relativity rests on two core ideas')
    expect(src).toContain('<GoDeeperBox links={DEEPER_LINKS} />')
    for (const h of ['doe-explainsrelativity', '56434-spacetime-curvature', '10-things-einstein-got-right', 'what-is-microgravity-grades-5-8']) expect(src).toContain(h)
    expect(src).not.toContain('section 7')
    const before = clean(renderToStaticMarkup(createElement(GpsTimeDilationExperiment, {})))
    expect(before).not.toContain('Go deeper')
    expect(before).not.toContain('Proper acceleration')
    expect(before).not.toContain('Lorentz transformation')
  })
})

describe('Gravity 9 field guide (Step 10)', () => {
  const html = () => renderToStaticMarkup(createElement(GpsTimeDilationFieldGuide)).replace(/<!-- -->/g, '')

  it('has its heading and all nine sections', () => {
    const h = html()
    expect(h).toContain('The GPS field guide')
    for (const title of [
      'Myth, fact or still a mystery?',
      'How a phone finds its place and its own time',
      'What a clock error costs in metres',
      'How steady are the clocks?',
      'Not only GPS: other systems and their heights',
      'Beyond maps: GPS as a clock',
      'A timeline',
      'How sure are we?',
      'Where the sources differ, and what this guide does not tell you',
    ]) {
      expect(h).toContain(title)
    }
  })

  it('draws the clock-cost diagram with its labels, a log axis and a caption with the three-part look-for items', () => {
    const h = html()
    for (const label of ['16 nanoseconds', '100 nanoseconds', '1 microsecond', 'One day of the page’s relativity gain', 'logarithmic axis']) expect(h).toContain(label)
    for (const x of ['How to read this diagram.', 'A worked moment.', 'Look at:', 'What it means:', 'Why it matters:', 'Where the real picture comes from.']) expect(h).toContain(x)
    for (const n of ['4.9 m', '30 m', '300 m', '11.5 km']) expect(h).toContain(n)
    expect(h).not.toContain('NaN')
  })

  it('works the checks: 16 nanoseconds, about 37 seconds, 40.7 microseconds for Galileo, 43,000 and 11,000 times', () => {
    const h = html()
    expect(h).toContain('about 16 nanoseconds')
    expect(h).toContain('in about 37 seconds')
    expect(h).toContain('40.7 microseconds a day')
    expect(h).toContain('43,000')
    expect(h).toContain('11,000')
    expect(h).toContain('not a published figure')
  })

  it('states the sources’ numbers: 4.9 m, 100 billionths, 31 satellites, 23,222 km, 1978, 1993', () => {
    const h = html()
    for (const x of ['4.9 m', '100 billionths of a second', '31 operational', '23,222', '1978', '1993', '27-slot constellation', 'one second in three million years']) expect(h).toContain(x)
  })

  it('marks the four-satellite reason as the guide’s own, claims no 1995 or 2000 dates and shows no copied image', () => {
    const h = html()
    expect(h).toContain('Our own explanation, not a source’s.')
    expect(h).not.toContain('1995')
    expect(h).not.toContain('2000')
    expect(h).not.toContain('<img')
  })

  it('has six links that open in a new tab, none repeated from the page’s own list', () => {
    const h = html()
    expect((h.match(/target="_blank"/g) ?? []).length).toBe(6)
    expect(h).toContain('gps.gov/gps-accuracy')
    expect(h).not.toContain('arxiv.org')
    expect(h).not.toContain('Types_of_orbits')
  })

  it('does not appear in the page before the tutor has explained', () => {
    const page = renderToStaticMarkup(createElement(GpsTimeDilationExperiment, {}))
    expect(page).not.toContain('The GPS field guide')
  })
})
