import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import type { LeftGuess, TodayGuess } from '../physics/observableUniverseExperiment'
import { ObservableUniverseExperiment } from './ObservableUniverseExperiment'
import { DistanceGraph, DistancePicture, OwnSourcePicture, Part1DistanceCaption, Part1GraphCaption, Part2Caption } from './ObservableUniversePictures'
import { ObservableUniverseResults } from './ObservableUniverseResults'
import { ObservableUniverseExplanation, ObservableUniverseTutor, tutorPrompt } from './ObservableUniverseTutor'
import { ObservableUniverseFieldGuide } from './ObservableUniverseFieldGuide'

// Render checks only (no browser): nothing crashes, no "NaN" is drawn, nothing that answers a guess is drawn before the run has finished,
// the white marks appear exactly when a guess is given and the run has finished, and no page says "right", "wrong" or "matched" before the
// tutor. They do not check how the page looks.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'")
const render = (el: Parameters<typeof renderToStaticMarkup>[0]) => clean(renderToStaticMarkup(el))
const count = (h: string, text: string) => (h.match(new RegExp(text, 'g')) ?? []).length
// A verdict on a guess. ("pointing left" is not a verdict; the page's own "not whether it is right" is taken out first.)
const VERDICT = /\b(wrong|matches|matched|correct|incorrect)\b|\b(is|was|were|are) right\b|\bright (answer|guess)\b/i
const todayAll: TodayGuess[] = ['less', 'about', 'more']
const leftAll: LeftGuess[] = ['thirteen', 'few', 'closer']
const guesses = (today: TodayGuess, left: LeftGuess) => ({ today, left })
const picture = (props: Partial<Parameters<typeof DistancePicture>[0]>) => render(createElement(DistancePicture, { progress: 1, finished: false, guesses: null, ...props }))
const WHITE = 'stroke="#ffffff"'

describe('Cosmology 8 renders (at rest)', () => {
  const html = render(createElement(ObservableUniverseExperiment, {}))

  it('renders the heading, Part 1, the words box, the links and a greyed-out Start over, with no later Part', () => {
    expect(html).toContain('Cosmology 8: How Far Can We See? The Observable Universe')
    expect(html).toContain('Part 1: Predict, then watch')
    expect(html).toContain('Words and formulas')
    expect(html).toContain('Want to know more?')
    for (const href of ['arxiv.org/abs/1807.06209', 'Planck_and_the_cosmic_microwave_background', 'wmap/shape.html', 'hubble-constant-and-tension', 'Joseph_Silk']) expect(html).toContain(href)
    expect(html).toContain('target="_blank"')
    expect(html).not.toContain('Change prediction')
    for (const later of ['Part 2: Now try it yourself', 'Part 3: The results', 'Part 4: The tutor']) expect(html).not.toContain(later)
    expect(html).not.toContain(WHITE)
    expect(html).not.toContain('NaN')
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Run<\/button>/)
  })

  it('keeps the two guess questions exactly as approved and has the step-by-step introduction', () => {
    expect(html).toContain("A galaxy's light has been travelling toward us for 10 billion years. How far away is that galaxy today?")
    expect(html).toContain('The oldest light we can see left its source when the universe was very young. How far away was that source when the light left it?')
    for (const choice of ['Less than 10 billion light-years', 'About 10 billion light-years', 'More than 10 billion light-years', 'About 13 billion light-years', 'A few billion light-years', 'Far closer than that, under 100 million light-years'])
      expect(html).toContain(choice)
    for (const lead of ['The question.', 'What happens.', 'Step 1: what', 'Step 2: the oldest light.', 'Step 3: redshift, a reminder.', 'Step 4: three distances for one source.', 'Step 5: the units.', 'Step 6: why ask this at all.', 'Your job.', 'What to look for.', 'How this page is laid out.', 'Your guesses and the real pictures.', 'What we assume.', 'Some new words:'])
      expect(html).toContain(lead)
    expect(html).toContain('never change the real pictures or tables')
    expect(html).toContain('drawn on the real picture in <strong>white</strong>')
  })

  it('gives away no answer before the run (§12)', () => {
    for (const answer of ['16.89', '16.9', '5.63', '41 million', '40.9', '1090.8', '957,000', 'rubber band', 'ant starts', 'not faster-than-light']) expect(html).not.toContain(answer)
    // The page that says what the tutor asks, and the two formulas that give guess 2's answer away, wait for the run.
    expect(html).not.toContain('ask_astro')
    expect(html).not.toContain('Formula: the distance when the light left')
    expect(html).toContain('appears here after your first Run')
    expect(html).toContain('two more formulas appear here after your first run')
  })

  it('draws no picture and no caption before the run', () => {
    expect(html).not.toContain('<svg')
    expect(html).not.toContain('How to read this picture')
    expect(html).not.toContain('>YOUR GUESS<')
  })
})

describe('Picture 1: the three distances for Galaxy A and Source B', () => {
  it('draws every bar, label, the two groups and the zoomed panel with its own scale, and no white before the run has finished', () => {
    const h = picture({ progress: 1, finished: false, guesses: guesses('more', 'closer') })
    for (const label of ['Earth', 'Galaxy A (redshift 2)', 'Source B: the oldest light we can see (redshift 1089.8)', 'How far the light travelled', 'How far away the source is today', 'How far away it was when the light left', 'The source', 'Distance from Earth (billions of light-years)', 'Zoomed in: Source B when the light left (a different scale)', 'Distance from Earth (millions of light-years)'])
      expect(h).toContain(label)
    expect(count(h, 'How far away the source is today')).toBe(2)
    expect(h).not.toContain(WHITE)
    expect(h).not.toContain('YOUR GUESS')
    expect(h).not.toContain('NaN')
  })

  it('draws the numbers from the module on its labels', () => {
    const h = picture({})
    expect(h).toContain('10.24 billion light-years')
    expect(h).toContain('16.89 billion light-years')
    expect(h).toContain('13.47 billion light-years')
    expect(h).toContain('44.61 billion light-years')
    expect(h).toContain('41 million light-years')
  })

  it('draws no white and no bar length at the start of a run, then grows the bars', () => {
    const start = picture({ progress: 0, finished: false })
    const end = picture({ progress: 1, finished: false })
    expect(start).not.toContain(WHITE)
    expect(start).not.toBe(end)
  })

  it('draws two white YOUR GUESS boxes for every pair of guesses once the run has finished, and one white mark per guess', () => {
    for (const t of todayAll)
      for (const l of leftAll) {
        const h = picture({ finished: true, guesses: guesses(t, l) })
        expect(count(h, 'YOUR GUESS')).toBe(2)
        expect(h).toContain(WHITE)
        expect(h).not.toContain('NaN')
        expect(h).not.toMatch(VERDICT)
      }
  })

  it('draws no white when the run has finished but there is no guess', () => {
    expect(picture({ finished: true, guesses: null })).not.toContain(WHITE)
  })

  it('draws a different mark for each guess', () => {
    const today = todayAll.map((t) => picture({ finished: true, guesses: guesses(t, 'closer') }))
    expect(new Set(today).size).toBe(3)
    const left = leftAll.map((l) => picture({ finished: true, guesses: guesses('more', l) }))
    expect(new Set(left).size).toBe(3)
  })

  it('draws guess 2 where its answer has a place: the main axis for 13 billion, the zoomed panel for the other two', () => {
    expect(picture({ finished: true, guesses: guesses('more', 'few') })).toContain('off this scale')
    expect(picture({ finished: true, guesses: guesses('more', 'closer') })).not.toContain('off this scale')
    expect(picture({ finished: true, guesses: guesses('more', 'thirteen') })).not.toContain('off this scale')
    expect(picture({ finished: true, guesses: guesses('more', 'thirteen') })).toContain('about 13 billion ly')
    expect(picture({ finished: true, guesses: guesses('more', 'closer') })).toContain('under 100 million ly')
  })

  it('states each guess in its box in the learner\'s words', () => {
    expect(picture({ finished: true, guesses: guesses('less', 'few') })).toContain('less than 10 billion ly')
    expect(picture({ finished: true, guesses: guesses('about', 'few') })).toContain('about 10 billion ly')
    expect(picture({ finished: true, guesses: guesses('more', 'few') })).toContain('more than 10 billion ly')
    expect(picture({ finished: true, guesses: guesses('more', 'few') })).toContain('a few billion ly')
  })
})

describe('Picture 1 caption', () => {
  const before = render(createElement(Part1DistanceCaption, { started: true, arrived: false }))
  const after = render(createElement(Part1DistanceCaption, { started: true, arrived: true }))

  it('lists every drawn element before the run ends, with the units defined', () => {
    for (const text of ['Earth', 'blue bar', 'gold bar', 'green bar', 'zoomed panel', 'true scale', 'light-year', 'billions of light-years', 'about 8 seconds', 'each tick is 20 million']) expect(before).toContain(text)
  })

  it('shows the worked moment, the marker note and the three-part look-for items only once the run has ended', () => {
    for (const text of ['A worked moment.', 'The white marks are only markers.', 'What to look for.']) {
      expect(before).not.toContain(text)
      expect(after).toContain(text)
    }
    expect(count(after, '<strong>Look at:</strong>')).toBe(3)
    expect(count(after, '<strong>What it means:</strong>')).toBe(3)
    expect(count(after, '<strong>Why it matters:</strong>')).toBe(3)
    expect(before).not.toContain('16.89')
    expect(before).not.toContain('41 million')
    expect(after).toContain('16.89')
    expect(after).toContain('41 million')
  })

  it('does not give a verdict', () => {
    expect(before.replace('not whether it is right', '')).not.toMatch(VERDICT)
    expect(after.replace('None of them says right or wrong', '')).not.toMatch(VERDICT)
  })
})

describe('Picture 2: the graph', () => {
  const h = render(createElement(DistanceGraph, { marks: [{ redshift: 2, label: 'Galaxy A', color: '#e2e8f0' }, { redshift: 1089.8, label: 'Source B', color: '#e2e8f0' }] }))

  it('draws the three curves, their labels, both sources and both axes, and nothing white', () => {
    for (const label of ['The three distances for every source', 'Source today', 'Light travelled', 'When the light left', 'Galaxy A', 'Source B', 'Source redshift (each tick is ten times the one before)', 'Distance (billions of light-years)']) expect(h).toContain(label)
    expect(count(h, '<polyline')).toBe(3)
    expect(h).not.toContain(WHITE)
    expect(h).not.toContain('NaN')
  })

  it('has a caption whose look-for items appear only after the run', () => {
    const before = render(createElement(Part1GraphCaption, { arrived: false }))
    const after = render(createElement(Part1GraphCaption, { arrived: true }))
    expect(before).not.toContain('What to look for.')
    expect(count(after, '<strong>Look at:</strong>')).toBe(2)
    expect(after).toContain('13.47')
    expect(after).toContain('44.61')
  })
})

describe('Part 2: the learner\'s source', () => {
  it('draws the three bars for any redshift without NaN, in a pink frame, with a zoomed strip only when the green bar is short', () => {
    for (const z of [0.1, 0.5, 2, 10, 100, 500, 1089.8]) {
      const h = render(createElement(OwnSourcePicture, { redshift: z, progress: 1 }))
      expect(h).not.toContain('NaN')
      expect(h).toContain('Your source (redshift')
      expect(h).toContain('#f472b6')
      expect(h).not.toContain(WHITE)
    }
    expect(render(createElement(OwnSourcePicture, { redshift: 1089.8, progress: 1 }))).toContain('Zoomed in: your source when the light left')
    expect(render(createElement(OwnSourcePicture, { redshift: 2, progress: 1 }))).not.toContain('Zoomed in')
  })

  it('changes the picture when the source changes, and has a caption with a look-for item', () => {
    expect(render(createElement(OwnSourcePicture, { redshift: 0.5, progress: 1 }))).not.toBe(render(createElement(OwnSourcePicture, { redshift: 10, progress: 1 })))
    const c = render(createElement(Part2Caption, { redshift: 10 }))
    expect(c).toContain('<strong>Look at:</strong>')
    expect(c).toContain('13.00 billion light-years')
  })

  it('draws a pink line on the graph for the chosen source only', () => {
    const g = render(createElement(DistanceGraph, { marks: [{ redshift: 10, label: 'Your source', color: '#f472b6' }] }))
    expect(g).toContain('Your source')
    expect(g).toContain('#f472b6')
    expect(g).not.toContain('Galaxy A')
  })
})

describe('Part 3: the results', () => {
  const html = (t: TodayGuess, l: LeftGuess, z = 10) => render(createElement(ObservableUniverseResults, { guesses: guesses(t, l), redshift: z }))

  it('shows the guesses beside the results with a tag on each row, and never says right or wrong', () => {
    for (const t of todayAll)
      for (const l of leftAll) {
        const h = html(t, l)
        expect(h).toContain('Your guesses')
        expect(count(h, '>your guess<')).toBe(2)
        expect(h.replace('not whether it is right', '')).not.toMatch(VERDICT)
        expect(h).not.toContain('NaN')
      }
  })

  it('shows no guess block and no tag before there is a guess', () => {
    const h = render(createElement(ObservableUniverseResults, { guesses: null, redshift: 10 }))
    expect(h).not.toContain('Your guesses')
    expect(h).not.toContain('>your guess<')
  })

  it('has the check-up with its four rows, published values, readings and the "What this table tells us" notes', () => {
    const h = html('more', 'closer')
    for (const text of ['Table 1: Check-up', '(a) The oldest light', '(b) The same distance', '(c) When the oldest light left', '(d) The age of the universe', 'Planck 2018', 'Wikipedia', 'less, by about', 'more, by about', '13.787', '472,000']) expect(h).toContain(text)
    expect(count(h, 'What this table tells us')).toBe(2)
    expect(count(h, '<strong>Why it matters:</strong>') + count(h, '<strong>Why it matters.</strong>')).toBeGreaterThanOrEqual(5)
  })

  it('has Table 2 with the three distances and the pink row, and says the values are trial values', () => {
    const h = html('more', 'closer')
    for (const text of ['Table 2: The three distances', 'Galaxy A (redshift 2)', 'Source B, the oldest light', 'Your source', '16.89', '44.61', 'What your numbers show', 'trial values', 'do not say that a real galaxy is like that']) expect(h).toContain(text)
  })

  it('never changes a table with a guess, and changes only the pink row and its note with the source', () => {
    const tables = (h: string) => h.slice(h.indexOf('Table 1: Check-up'))
    const base = tables(html('more', 'closer', 10))
    for (const t of todayAll) for (const l of leftAll) expect(tables(html(t, l, 10))).toBe(base)
    const other = tables(html('more', 'closer', 0.5))
    expect(other).not.toBe(base)
    const table1 = (h: string) => h.slice(h.indexOf('Table 1: Check-up'), h.indexOf('Table 2:'))
    expect(table1(html('more', 'closer', 0.5))).toBe(table1(html('more', 'closer', 10)))
  })

  it('takes the pink row\'s numbers from the chosen source', () => {
    const row = (h: string) => h.slice(h.indexOf('<strong style="color:#f472b6">Your source</strong>'), h.indexOf('What this table tells us', h.indexOf('<strong style="color:#f472b6">Your source</strong>')))
    const half = row(html('more', 'closer', 0.5))
    for (const n of ['5.04', '6.16', '4.11']) expect(half).toContain(n)
    const ten = row(html('more', 'closer', 10))
    for (const n of ['13.00', '30.79', '2.80']) expect(ten).toContain(n)
    expect(half).not.toContain('30.79')
  })

  it('does not answer the tutor\'s conceptual question or give the verdicts', () => {
    const h = html('more', 'closer')
    for (const text of ['Why the distances differ', 'rubber band', 'A simple calculation', 'Nothing travelled faster than light', 'prediction was']) expect(h).not.toContain(text)
    expect(h).not.toMatch(/\bant\b/)
  })
})

describe('Part 4: the tutor', () => {
  it('asks three questions with no outcome and no verdict, naming the white marks', () => {
    for (const t of todayAll)
      for (const l of leftAll) {
        for (const step of ['observe', 'compare', 'conceptual'] as const) {
          const prompt = tutorPrompt(step, t, l)
          expect(prompt).not.toMatch(VERDICT)
          expect(prompt).not.toContain('NaN')
        }
        expect(tutorPrompt('compare', t, l)).toContain('white')
        expect(tutorPrompt('observe', t, l)).toContain('white marks')
      }
    expect(tutorPrompt('conceptual', 'more', 'closer')).toContain('44.6')
  })

  it('starts on its first question and marks nothing until the explanation', () => {
    const h = render(createElement(ObservableUniverseTutor, { predictedToday: 'more', predictedLeft: 'closer' }))
    expect(h).toContain('Compare the three bars for Galaxy A and for Source B')
    expect(h).not.toContain('That is what you guessed')
    expect(h).not.toContain('That is not what you guessed')
  })

  it('marks each guess once, and only the two the model gives as what you guessed', () => {
    for (const t of todayAll)
      for (const l of leftAll) {
        const h = render(createElement(ObservableUniverseExplanation, { predictedToday: t, predictedLeft: l }))
        expect(count(h, 'That is what you guessed') + count(h, 'That is not what you guessed')).toBe(2)
        expect(count(h, 'That is what you guessed')).toBe((t === 'more' ? 1 : 0) + (l === 'closer' ? 1 : 0))
        expect(h).not.toContain('NaN')
        expect(h).not.toMatch(VERDICT)
      }
  })

  it('has the eight points, the rubber band, the NASA quotation and the figures from the module', () => {
    const h = render(createElement(ObservableUniverseExplanation, { predictedToday: 'more', predictedLeft: 'closer' }))
    for (const n of ['1.', '2.', '3.', '4.', '5.', '6.', '7.', '8.']) expect(h).toContain(`<strong>${n} `)
    expect(h).toMatch(/\bant\b/)
    for (const text of ['rubber band', 'is not in contradiction with the limit for zero mass particles', '3.2 times the speed of light', '957,000', '41 million', '13.47', '44.6', 'Cosmology 1', 'Cosmology 6', '472,000']) expect(h).toContain(text)
  })
})

describe('added detail (2026-11-30): the distant-galaxy picture, the new tutor points, the new links', () => {
  const rest = render(createElement(ObservableUniverseExperiment, {}))
  const explained = render(createElement(ObservableUniverseExplanation, { predictedToday: 'more', predictedLeft: 'closer' }))

  it('shows the Webb deep field in the introduction with its credit, licence and a caption that gives no distance or age', () => {
    expect(rest).toContain('images/cosmology-observable/jades-gs-z14-0-jades4.jpg')
    expect(rest).toContain('Credit: NASA, ESA, CSA, STScI, B. Robertson (UC Santa Cruz), B. Johnson (CfA), S. Tacchella (Cambridge), P. Cargile (CfA).')
    expect(rest).toContain('Creative Commons Attribution 4.0 (CC BY 4.0)')
    expect(rest).toContain('esawebb.org/images/jades4')
    expect(rest).toContain('We resized it for this page and changed nothing else.')
    const caption = rest.slice(rest.indexOf('A very distant galaxy, found by Webb.'), rest.indexOf('</figcaption>', rest.indexOf('A very distant galaxy, found by Webb.')))
    expect(count(caption, 'Look at:')).toBe(2)
    expect(count(caption, 'What it means:')).toBe(2)
    expect(count(caption, 'Why it matters:')).toBe(2)
    expect(caption).toContain('Where the real picture comes from.')
    // no distance, no age of the Big Bang, no redshift number, no radius before the run (§12)
    for (const giveaway of ['billion', 'million years', 'light-years', '14.3', '290', '46', '92', 'radius']) expect(caption).not.toContain(giveaway)
    expect(caption).not.toContain('NaN')
  })

  it('puts the picture after Step 6 and before "Your job"', () => {
    const at = rest.indexOf('jades-gs-z14-0-jades4.jpg')
    expect(at).toBeGreaterThan(rest.indexOf('Step 6: why ask this at all.'))
    expect(at).toBeLessThan(rest.indexOf('Your job.'))
  })

  it('has no map picture and no picture in the explanation', () => {
    // the tutor's own points have no picture; the field guide that follows has one NASA picture (Step 10)
    expect(count(explained.slice(0, explained.indexOf('The Observable Universe field guide')), '<img ')).toBe(0)
    expect(count(rest, '<img ')).toBe(1)
  })

  it('has tutor points 8 to 12 with the module\'s numbers, and no old "8. Not covered here"', () => {
    expect(explained).toContain('8. A real galaxy, with the three distances.')
    expect(explained).toContain('MoM-z14')
    expect(explained).toContain('redshift of <strong>14.44</strong>')
    expect(explained).toContain('only 280 million years after the universe began')
    expect(explained).toContain('for about 13.5 of the universe’s estimated 13.8 billion years')
    expect(explained).toContain('becomes tricky when looking this far')
    expect(explained).toContain('about <strong>13.2 billion years</strong>')
    expect(explained).toContain('<strong>33.2 billion light-years away today</strong>')
    expect(explained).toContain('<strong>2.1 billion light-years away when the light left</strong>')
    expect(explained).toContain('about <strong>2.5 times</strong>')
    expect(explained).toContain('16.9 billion light-years away today')
    expect(explained).toContain('JADES-GS-z14-0 (redshift 14.32, 290 million years after the Big Bang, NASA and ESA), gives almost the same numbers (33.1 and 13.2)')
    expect(explained).toContain('9. How sure is the 46 billion?')
    expect(explained).toContain('Gott and others’ 14,000 Mpc')
    expect(explained).toContain('about 46 for the particle horizon')
    expect(explained).toContain('13,885 Mpc')
    expect(explained).toContain('about 45.29 ± 0.07 billion light-years')
    expect(explained).toContain('about 92 billion light-years across')
    expect(explained).toContain('about 46 billion each way')
    expect(explained).toContain('it was not found in Gott and others’ text')
    expect(explained).toContain('gives 44.6 for the oldest light’s source')
    expect(explained).toContain('10. Beyond the edge, and what we will never see.')
    expect(explained).toContain('galaxies at redshift about 1.8')
    expect(explained).toContain('are currently crossing our event horizon')
    expect(explained).toContain('11. Where to go next.')
    for (const name of ['Cosmology 3', 'Cosmology 5', 'Cosmic Horizons 5']) expect(explained).toContain(name)
    expect(explained).toContain('12. Not covered here:')
    expect(explained).not.toContain('8. Not covered here')
    expect(explained).not.toContain('NaN')
  })

  it('keeps the new points out of the questions before the explanation', () => {
    const asking = render(createElement(ObservableUniverseTutor, { predictedToday: 'more', predictedLeft: 'closer' }))
    for (const later of ['MoM-z14', 'How sure is the 46 billion', 'event horizon', 'Gott and others', 'Planck’s own numbers']) expect(asking).not.toContain(later)
  })

  it('shows one new link before the run and keeps every page that prints a size or a distance until after it', async () => {
    const source = (await import('node:fs')).readFileSync(new URL('./ObservableUniverseExperiment.tsx', import.meta.url), 'utf8')
    const before = source.slice(source.indexOf('const LINKS_BEFORE'), source.indexOf('const LINKS_AFTER'))
    const after = source.slice(source.indexOf('const LINKS_AFTER'), source.indexOf('function ChoiceButtons'))
    expect(before).toContain('esawebb.org/images/jades4')
    for (const href of ['nasa-webb-pushes-boundaries', 'how-big-is-space-we-asked-a-nasa-expert-episode-61', 'astro-ph/0310571', 'astro-ph/0310808', 'coolcosmos.ipac.caltech.edu/ask/237', 'age_size.html', 'imagine.gsfc.nasa.gov/ask_astro/cosmology.html']) {
      expect(after).toContain(href)
      expect(before).not.toContain(href)
    }
    expect(after).toContain('is not in contradiction with the limit for zero mass particles, ultimate speed')
    expect(source).toContain('{part1Done ? (')
    expect(rest).toContain('esawebb.org/images/jades4')
    for (const hidden of ['astro-ph/0310571', 'astro-ph/0310808', 'how-big-is-space', 'coolcosmos']) expect(rest).not.toContain(hidden)
  })

  it('no longer gives the 46 billion in the links note before the run', () => {
    const note = rest.slice(rest.indexOf('Want to know more?'), rest.indexOf('Part 1: Predict, then watch'))
    expect(note).not.toContain('46 billion')
    expect(note).not.toContain('92 billion')
    expect(note).toContain('appear after your first run')
  })

  it('says what is known about the Silk interview and no longer calls it only an old interview about a larger universe', () => {
    expect(rest).toContain('even if the universe is flat we still won’t know whether it is finite or infinite')
    expect(rest).not.toContain('an old ESA interview on whether the whole universe is bigger than the part we can see')
  })

  it('has the new words entries', () => {
    for (const term of ['Comoving distance', 'Event horizon']) expect(rest).toContain(term)
  })
})

describe('opening hook and field guide (Step 10, 2026-12-15)', () => {
  const page = render(createElement(ObservableUniverseExperiment, {}))
  const hook = page.slice(page.indexOf('data-testid="observable-hook"'), page.indexOf('<strong>The question.</strong>'))
  const explanation = render(createElement(ObservableUniverseExplanation, { predictedToday: 'more', predictedLeft: 'closer' }))
  const guide = render(createElement(ObservableUniverseFieldGuide))

  it('opens with the hook above "The question", from NASA\'s 2016 and 2026 pages', () => {
    expect(page.indexOf('observable-hook')).toBeGreaterThan(-1)
    expect(page.indexOf('observable-hook')).toBeLessThan(page.indexOf('The question.'))
    expect(hook).toContain('A record that was meant to last, and a warning from NASA')
    expect(hook).toContain('the farthest galaxy ever seen in the universe')
    expect(hook).toContain('as it was 13.4 billion years in the past, just 400 million years after the Big Bang')
    expect(hook).toContain('This new record will likely stand until the launch of the James Webb Space Telescope.')
    expect(hook).toContain('for about 13.5 of the universe’s estimated 13.8 billion years')
    expect(hook).toContain('becomes tricky when looking this far')
  })

  it('the hook gives no distance in light-years and no answer to either guess (CLAUDE.md §12)', () => {
    expect(hook).not.toMatch(/light-years/)
    for (const word of ['stretch', 'stretched', 'stretching', 'rubber', 'faster than light', 'today', '46', '92', '33', '41 million', 'closer']) expect(hook).not.toContain(word)
  })

  it('the field guide is not on the page before the explanation, and is inside the explanation', () => {
    expect(page).not.toContain('The Observable Universe field guide')
    expect(explanation).toContain('The Observable Universe field guide')
    expect(explanation.indexOf('12. Not covered here')).toBeLessThan(explanation.indexOf('The Observable Universe field guide'))
    expect(guide.match(/<h4/g)?.length).toBe(7)
  })

  it('shows the NASA picture with its credit, caption and the three-part look-fors', () => {
    expect(guide).toContain('images/cosmology-observable/hubble-gn-z11-universe-timeline-stsci-01evvh3bngj3mxcw7vh19sen86.jpg')
    expect(guide).toContain('Credit: NASA, ESA, P. Oesch and B. Robertson (University of California, Santa Cruz), and A. Feild (STScI)')
    expect(guide).toContain('The page prints no reuse statement of its own.')
    expect(guide.match(/Where the real picture comes from\./g)?.length).toBeGreaterThanOrEqual(2)
    expect(guide).toContain('Look at:')
    expect(guide).toContain('What it means:')
    expect(guide).toContain('Why it matters:')
    expect(guide).toContain('out of date')
  })

  it('the chart and the slider carry the module numbers, and nothing is NaN', () => {
    expect(guide).toContain('Three record galaxies, three distances each')
    expect(guide).toContain('13.5 − 13.2 = 0.3 billion years more')
    expect(guide).toContain('33.2 ÷ 29.8 = 1.11')
    expect(guide).toContain('Try a light-travel time (trial values)')
    expect(guide).toContain('<strong>10.0 billion years</strong>')
    expect(guide).toContain('<strong>16.2 billion light-years</strong>')
    expect(guide).not.toContain('NaN')
  })

  it('has its source note, the new link and the gaps named', () => {
    for (const part of ['How to read this picture.', 'A worked moment.', 'What to look for.', 'Source note.', 'hubble-team-breaks-cosmic-distance-record']) expect(guide).toContain(part)
    expect(guide).toContain('returned “not found”')
    expect(guide).toContain('does not call it a record')
  })

  it('names the Ask an Astrophysicist sentences as NASA\'s and gives no verdict on a guess', () => {
    expect(guide).toContain('“Its size certainly grows, but with the age of the Universe.”')
    expect(guide).toContain('“‘Recombination’ is a sort of absolute limit for us to see”')
    expect(guide).not.toMatch(/That is (not )?what you guessed/)
  })
})
