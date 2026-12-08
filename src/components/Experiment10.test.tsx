import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { runTwinParadoxExperiment } from '../physics/twinParadoxExperiment'
import type { TwinOutcome } from '../physics/twinParadoxExperiment'
import { Experiment10 } from './Experiment10'
import { Experiment10Explained, Experiment10Explanation, Experiment10Tutor } from './Experiment10Tutor'
import { PathsDrawing, TripsToRealPlaces, TwinFieldGuide, TwinGoingFurther, plainYears } from './TwinFieldGuide'
import { AFTER_RUN_ENTRIES } from './Experiment10'
import { KM_TEXT, TwinBars, TwinBarsCaption } from './Experiment10Pictures'
import { KellyFigure, TwinHook } from './TwinHook'
import { lightSecondsToRoundedKm } from '../physics/relativityOfSimultaneityExperiment'
import { TWIN_ONE_WAY_LIGHT_SECONDS } from '../physics/twinParadoxExperiment'
import { DISTANCE_LIGHT_SECONDS } from './Experiment10'

// Render checks only (no browser): nothing crashes, no "NaN" is drawn, and the white guess marker appears exactly when a guess is
// given and the trip has ended. They do not check how the page looks.
const SPEEDS = [0.01, 0.1, 0.3, 0.5, 0.8, 0.9]
const GUESSES: TwinOutcome[] = ['sameAge', 'earthOlder', 'travelerOlder']

describe('Relativity 10 renders', () => {
  it('the page at rest shows Part 1, the words box, the links with a spoiler warning and Start over, but no later Part, no marker and no answer', () => {
    const html = renderToStaticMarkup(createElement(Experiment10, {}))
    expect(html).toContain('Part 1: Predict, then watch')
    expect(html).toContain('Words and formulas')
    expect(html).toContain('Want to know more?')
    expect(html).toContain('Spoiler warning:')
    expect(html).toContain('https://www.einstein-online.info/en/spotlight/twins/')
    expect(html).toContain('https://www.einstein-online.info/en/spotlight/twinsroad/')
    expect(html.indexOf('Spoiler warning:')).toBeGreaterThan(html.indexOf('science.nasa.gov/solar-system/cosmic-distances/'))
    expect(html).toContain('target="_blank"')
    expect(html).toContain('Start over')
    expect(html).not.toContain('CALCULATE')
    expect(html).not.toContain('Change prediction')
    expect(html).not.toContain('Part 2: Now try it yourself')
    expect(html).not.toContain('Part 3: The results')
    expect(html).not.toContain('Part 4: The tutor')
    expect(html).not.toContain('YOUR GUESS (a marker only)')
    expect(html).not.toContain('The gap:')
    expect(html).not.toContain('NaN')
  })

  it('Start over is greyed out at rest, and Run is disabled until a guess is chosen', () => {
    const html = renderToStaticMarkup(createElement(Experiment10, {}))
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Run<\/button>/)
  })

  it('the introduction has the expanded daily-life picture, and chapter titles instead of numbers', () => {
    const html = renderToStaticMarkup(createElement(Experiment10, {}))
    for (const text of [
      'Steady motion can&#x27;t be felt',
      'A change of speed or direction can be felt',
      'What the push is not.',
      'The tutor explains how, after your run.',
      'A familiar version.',
      'What breaks the tie.',
      'Your guess and the real picture.',
    ]) {
      expect(html.replace(/&rsquo;|’/g, '&#x27;')).toContain(text)
    }
    expect(html).not.toContain('Experiment 3')
    expect(html).not.toContain('Experiments 3')
  })

  it('the words box gives no answer: its examples use 0.4c and 0.6c, not the Part 1 totals', () => {
    const html = renderToStaticMarkup(createElement(Experiment10, {}))
    expect(html).toContain('2 × 2 ÷ 0.4 = 10 s')
    expect(html).not.toContain('6.928')
    expect(html).not.toContain('1.072')
  })

  it('the bars label every part and the numbers come from the run, at every speed, with no NaN', () => {
    SPEEDS.forEach((v) => {
      const r = runTwinParadoxExperiment(2, v)
      const html = renderToStaticMarkup(createElement(TwinBars, { result: r, fraction: 1, guess: null, pink: false, label: 'x' }))
      for (const text of ['clock (stays home)', 'clock (goes and returns)', 'Trip starts', 'Trip ends: the twins meet again', 'The gap:', `${r.labElapsedTime.toFixed(3)} s`, `${r.travelerElapsedTime.toFixed(3)} s`]) {
        expect(html).toContain(text)
      }
      expect(html).not.toContain('NaN')
    })
  })

  it('the gap and the white marker appear only when the trip has ended, and the marker only with a guess', () => {
    const r = runTwinParadoxExperiment(2, 0.5)
    const during = renderToStaticMarkup(createElement(TwinBars, { result: r, fraction: 0.5, guess: 'earthOlder', pink: false, label: 'x' }))
    expect(during).not.toContain('The gap:')
    expect(during).not.toContain('YOUR GUESS')
    const noGuess = renderToStaticMarkup(createElement(TwinBars, { result: r, fraction: 1, guess: null, pink: false, label: 'x' }))
    expect(noGuess).not.toContain('YOUR GUESS')
    GUESSES.forEach((g) => {
      const html = renderToStaticMarkup(createElement(TwinBars, { result: r, fraction: 1, guess: g, pink: false, label: 'x' }))
      expect(html).toContain('YOUR GUESS (a marker only):')
      expect(html).not.toContain('NaN')
    })
  })

  it('the guess never changes a bar or a number: only the marker differs between guesses', () => {
    const r = runTwinParadoxExperiment(2, 0.5)
    const strip = (g: TwinOutcome | null) =>
      renderToStaticMarkup(createElement(TwinBars, { result: r, fraction: 1, guess: g, pink: false, label: 'x' }))
        .replace(/<g>(?:(?!<\/g>).)*YOUR GUESS(?:(?!<\/g>).)*<\/g>/s, '')
    expect(strip('sameAge')).toBe(strip('earthOlder'))
    expect(strip('earthOlder')).toBe(strip('travelerOlder'))
  })

  it('Part 2 uses pink for the learner’s speed and carries no white marker', () => {
    const r = runTwinParadoxExperiment(2, 0.8)
    const html = renderToStaticMarkup(createElement(TwinBars, { result: r, fraction: 1, guess: null, pink: true, label: 'x' }))
    expect(html).toContain('#f472b6')
    expect(html).toContain('AT YOUR SPEED: 0.8c')
    expect(html).not.toContain('YOUR GUESS')
  })

  it('the caption gives no numbers before the trip ends, and the worked moment and look-fors after', () => {
    const r = runTwinParadoxExperiment(2, 0.5)
    const before = renderToStaticMarkup(createElement(TwinBarsCaption, { name: 'this diagram', result: r, stage: 'before', guesses: true, pink: false }))
    expect(before).toContain('How to read this diagram')
    expect(before).not.toContain('6.928')
    expect(before).not.toContain('A worked moment')
    expect(before).not.toContain('Look at:')
    const done = renderToStaticMarkup(createElement(TwinBarsCaption, { name: 'this diagram', result: r, stage: 'done', guesses: true, pink: false }))
    expect(done).toContain('A worked moment')
    expect(done).toContain('8.000')
    expect(done).toContain('6.928')
    expect(done).toContain('1.072')
    expect(done).toContain('Look at:')
    expect(done).toContain('What it means:')
    expect(done).toContain('Why it matters:')
  })

  it('the tutor names the marker and the bars, marks the guess with no score, and uses numbers from the module', () => {
    const r = runTwinParadoxExperiment(2, 0.5)
    GUESSES.forEach((g) => {
      const html = renderToStaticMarkup(createElement(Experiment10Tutor, { result: r, guess: g }))
      expect(html).toContain('Look at the two bars')
      expect(html).not.toContain('NaN')
      expect(html).not.toMatch(/right|wrong|score/i)
    })
  })
})

describe('Relativity 10 tutor explanation', () => {
  it('shows the steps 3 to 6 with numbers from the module, and the pointer from the introduction matches', () => {
    const r = runTwinParadoxExperiment(2, 0.5)
    GUESSES.forEach((g) => {
      const html = renderToStaticMarkup(createElement(Experiment10Explanation, { result: r, guess: g }))
      for (const text of [
        '3. A clock counts its own path.',
        '4. Why the Earth twin',
        'there is no acceleration in it.',
        'does not change the traveling twin',
        '5. Why the traveling twin can',
        '6. That is what resolves the paradox.',
        '7. Nothing new happened',
        '8. Your guess, marked.',
        '9. Try it in Part 2.',
        '8 s',
        '8.000 × 0.866 = 6.928 s',
        '2 ÷ 0.5 = 4 s',
      ]) {
        expect(html.replace(/&#x27;/g, "'").replace(/<!-- -->/g, '')).toContain(text)
      }
      expect(html).not.toContain('NaN')
      expect(html).not.toMatch(/\bwrong\b|\bscore\b/i)
    })
  })

  it('the explanation does not use the optional jump check the owner left out', () => {
    const html = renderToStaticMarkup(createElement(Experiment10Explanation, { result: runTwinParadoxExperiment(2, 0.5), guess: 'earthOlder' }))
    expect(html).not.toContain('2.000 s is exactly the jump')
    expect(html).not.toContain('radar')
  })
})

// ---- Added detail, interface part A (docs/audit/relativity-of-time-and-motion/10-enrichment-draft-wording.md) ----
const strip = (html: string) => html.replace(/<!-- -->/g, '')

describe('Relativity 10, added detail: the hook, the photograph, the links and the figures from the module', () => {
  it('the hook says who the Kelly twins are and asks a different question, and says nothing about who is younger or about any gap', () => {
    const hook = strip(renderToStaticMarkup(createElement(TwinHook, {})))
    for (const text of ['In 2015, NASA sent one twin to space and kept the other at home.', '340 days', 'stayed on Earth', 'ten research teams', 'Not their bodies, their clocks.', 'This chapter asks you to guess.']) {
      expect(hook).toContain(text)
    }
    const words = hook.replace(/<[^>]*>/g, '')
    expect(words).not.toMatch(/\b(younger|older|slower|slows|dilation|milliseconds?|relativity)\b/i)
    expect(words).not.toMatch(/\d\.\d/)
  })

  it('the hook and the photograph come before "The question" in the introduction', () => {
    const html = renderToStaticMarkup(createElement(Experiment10, {}))
    const at = (text: string) => {
      const i = html.indexOf(text)
      expect(i, text).toBeGreaterThan(-1)
      return i
    }
    expect(at('In 2015, NASA sent one twin')).toBeLessThan(at('images/relativity-twin-paradox/kelly-twins.jpg'))
    expect(at('images/relativity-twin-paradox/kelly-twins.jpg')).toBeLessThan(at('The question.'))
  })

  it('the photograph is credited, licensed, linked, has alt text, claims only what the picture shows, and has a "Where the real picture comes from" line', () => {
    const fig = strip(renderToStaticMarkup(createElement(KellyFigure, {})))
    for (const text of ['NASA/Robert Markowitz', 'public domain', 'Wikimedia Commons', '19 January 2015', 'NASA is the source; no endorsement is implied', 'alt="Two identical-looking bald men', 'Mark Kelly (left) and Scott Kelly (right)', 'Where the real picture comes from', 'name patches', 'nasa.gov/humans-in-space/twins-study/about/']) {
      expect(fig).toContain(text)
    }
    expect(fig).not.toMatch(/news media|press conference|speak/i)
    expect(fig).not.toMatch(/younger|older|clock effect/i)
  })

  it('the links before Part 1: three that do not say who is younger, then the spoiler warning and the two Einstein Online pages; dated 7 December 2026', () => {
    const html = renderToStaticMarkup(createElement(Experiment10, {}))
    for (const text of ['nasa.gov/humans-in-space/twins-study/about/', 'science.nasa.gov/solar-system/cosmic-distances/', 'law2_guide.html', 'Checked on 7 December 2026']) expect(html).toContain(text)
    expect(html).not.toContain('11 November 2026')
    for (const held of ['ask_astro', 'putting-einstein-test', 'spaceplace.nasa.gov', 'cerncourier', 'fourmilab', 'wikisource', 'gutenberg']) expect(html).not.toContain(held)
    expect(html).toContain('The first three do not say which twin is younger.')
  })

  it('the kilometres come from the module and the one-way distance is the module\'s', () => {
    expect(KM_TEXT(1)).toBe(lightSecondsToRoundedKm(1).toLocaleString('en-US'))
    expect(KM_TEXT(1)).toBe('300,000')
    expect(DISTANCE_LIGHT_SECONDS).toBe(TWIN_ONE_WAY_LIGHT_SECONDS)
    const html = strip(renderToStaticMarkup(createElement(Experiment10, {})))
    expect(html).toContain('about 300,000 km')
    // each place the figure appears: the introduction, and the two words-box entries
    expect(html).toContain('how far light travels in one second, about 300,000 km. The trip goes 2 light-seconds out and 2 back.')
    expect(html).toContain('the distance light travels in one second, about 300,000 km.')
    expect(html).toContain('the speed of light, about 300,000 km every second. 0.5c is half of that.')
    // and the picture's caption, shown with the pictures once a run has started
    const r = runTwinParadoxExperiment(2, 0.5)
    const caption = strip(renderToStaticMarkup(createElement(TwinBarsCaption, { name: 'this diagram', result: r, stage: 'before', guesses: true, pink: false })))
    expect(caption).toContain('(about 300,000 km), and the trip goes 2 light-seconds out and 2 back')
    expect(html).not.toContain('NaN')
  })

  it('the hook asks "are they still exactly the same age?" in plain words and never says which twin is younger', () => {
    const words = strip(renderToStaticMarkup(createElement(TwinHook, {}))).replace(/<[^>]*>/g, '')
    expect(words).toContain('are they still exactly the same age?')
    expect(words).toContain('Not their bodies, their clocks.')
    expect(words).not.toMatch(/younger|older|aged? (more|less)|ages (more|less)|slower|faster|dilat/i)
  })
})

// ---- Added detail, interface part B ----
describe('Relativity 10, added detail: the tutor, going further, the paths drawing and the field guide', () => {
  const r = runTwinParadoxExperiment(2, 0.5)
  const explained = () => strip(renderToStaticMarkup(createElement(Experiment10Explained, { result: r, guess: 'earthOlder' })))
  const at = (html: string, text: string) => {
    const i = html.indexOf(text)
    expect(i, text).toBeGreaterThan(-1)
    return i
  }

  it('what the learner sees once the tutor has explained is the explanation, then "Going further", then the field guide, in that order', () => {
    const html = explained()
    expect(at(html, 'Going further.')).toBeGreaterThan(at(html, '13. What this page did not show.'))
    expect(at(html, 'Trips to real places: a field guide')).toBeGreaterThan(at(html, 'Going further.'))
    expect(html).not.toContain('NaN')
  })

  it('the early tutor steps say nothing of the new points, the links, the trips or the field guide', () => {
    const html = renderToStaticMarkup(createElement(Experiment10Tutor, { result: r, guess: 'earthOlder' }))
    for (const text of ['Going further', 'field guide', 'Langevin', 'Einstein wrote', 'Kelly', 'NIST', 'Two paths']) expect(html).not.toContain(text)
  })

  it('point 10 gives Einstein\'s sentence and the 0.1c sum from the module: 0.200 s against the exact 0.201 s', () => {
    const html = explained()
    expect(html).toContain('10. Where was this first written down?')
    for (const text of ['second slow', 'half the trip time times the speed squared', '<strong>0.200 s</strong>', '<strong>0.201 s</strong>', 'Paul Langevin', '0.99995c', 'two hundred years older', 'names no translator']) {
      expect(html).toContain(text)
    }
  })

  it('point 11 carries the real tests and the honest limit, and points to the other chapters', () => {
    const html = explained()
    expect(html).toContain('11. Has anyone tested it?')
    for (const text of ['Not with people at near light speed', 'compared the ticking rates of atomic clocks', 'slightly behind the clock on the ground', '0.9994c', '0.1 percent', 'An honest limit', 'Our own reading', 'Do fast muons live longer?', 'Real clocks in orbit: GPS', 'The moving clock']) {
      expect(html).toContain(text)
    }
  })

  it('point 12 gives the Kelly brothers\' 0.0099 s as our own special-relativity-only calculation, and point 13 points on', () => {
    const html = explained()
    expect(html).toContain('12. The Kelly brothers’ clocks.')
    for (const text of ['<strong>0.0099 s</strong>', 'is not counted here', 'NASA’s pages do not mention clocks', 'Our own calculation, for special relativity only', 'gravity makes a clock higher up tick a little faster', '340 days', '28,000 km/h']) expect(html).toContain(text)
    expect(html).toContain('13. What this page did not show.')
    for (const text of ['The Interval', 'The Block’s Own Axes']) expect(html).toContain(text)
  })

  it('the explanation never says the guess was right or wrong', () => {
    for (const guess of GUESSES) {
      const html = strip(renderToStaticMarkup(createElement(Experiment10Explanation, { result: r, guess })))
      expect(html).not.toMatch(/\bwrong\b|matched|you were right|was right|well done/i)
    }
  })

  it('Going further lists the six pages, with the gaps said', () => {
    const links = renderToStaticMarkup(createElement(TwinGoingFurther, {}))
    for (const text of ['ask_astro/relativity.html', 'putting-einstein-test', 'spaceplace.nasa.gov/time-travel', 'cerncourier.com', 'fourmilab.ch', 'Translation:The_Evolution_of_Space_and_Time', 'Fermilab', 'Hafele and Keating']) {
      expect(links).toContain(text)
    }
    expect(links.match(/<li>/g)!.length).toBe(6)
  })

  it('the field guide has its four stops, the source note and a "Look further" under each', () => {
    const guide = strip(renderToStaticMarkup(createElement(TwinFieldGuide, { result: r })))
    for (const text of ['1. Two paths, two readings', '2. Trips to real places', '3. How do we know?', '4. Where the idea came from', 'About the sources.', 'Every ', 'Where the real picture comes from']) {
      if (text !== 'Every ') expect(guide).toContain(text)
    }
    expect(guide.match(/Look further:/g)!.length).toBe(4)
    for (const text of ['Choose a place.', 'Choose a speed.', 'These are your own numbers', 'Like this page, the tool ignores the speeding up']) expect(guide).toContain(text)
    expect(guide).toContain('and the 0.0099 s for a year on the station')
    expect(guide).toContain('nearest_star_info.html')
    expect(guide).toContain('messier-31')
    expect(guide).not.toContain('NaN')
  })

  it('the paths drawing labels both twins, shows both readings and the gap from the module, counts the dots and uses no white', () => {
    const svg = strip(renderToStaticMarkup(createElement(PathsDrawing, { result: r })))
    for (const text of ['The Earth twin', 'The traveling twin', 'Earth twin’s clock: 8.000 s', 'Traveling twin’s clock: 6.928 s', 'The gap: 1.072 s', '8 ticks', '6 whole ticks', 'instant turn', 'How to read this drawing.', 'A worked moment.', 'What to look for', 'Look at', 'What it means', 'Why it matters', 'Where the real picture comes from', '1 ÷ 0.866 = 1.155 s', '8.000 × 0.866 = 6.928 seconds']) {
      expect(svg).toContain(text)
    }
    // scale 40 px, origin (250, 392): the Earth twin up to y = 392 - 8 * 40 = 72; the traveling twin out to x = 250 + 2 * 40 = 330 at y = 232, and back
    expect(svg).toContain('x2="250" y2="72"')
    expect(svg).toContain('points="250,392 330,232 250,72"')
    expect(svg.toLowerCase()).not.toContain('#fff')
    expect(svg).not.toContain('NaN')
    expect((svg.match(/fill="#3b82f6"/g) ?? []).length).toBeGreaterThanOrEqual(8)
  })

  it('the paths drawing follows the run at any speed', () => {
    for (const v of SPEEDS) {
      const run = runTwinParadoxExperiment(2, v)
      const svg = strip(renderToStaticMarkup(createElement(PathsDrawing, { result: run })))
      expect(svg).toContain(`Earth twin’s clock: ${run.labElapsedTime.toFixed(3)} s`)
      expect(svg).toContain(`The gap: ${run.ageDifference.toFixed(3)} s`)
      expect(svg).not.toContain('NaN')
    }
  })

  it('the trips tool opens on Proxima Centauri at 0.8c: 10.63 years, 6.375 years and a gap of 4.25 years, with sources', () => {
    const html = strip(renderToStaticMarkup(createElement(TripsToRealPlaces, {})))
    for (const text of ['Proxima Centauri (4.25 light-years)', '10.63 years', '6.375 years', '4.25 years', 'NASA Goddard, &quot;The Nearest Neighbor Star&quot;', 'These are your own numbers', 'No one has.', 'A year here is 365.25 days.', '0.99995c (Langevin&#x27;s)']) {
      expect(html).toContain(text)
    }
    expect(html).not.toContain('NaN')
  })

  it('plainYears gives years to four significant figures, and plain units under a year', () => {
    expect(plainYears(6.375)).toBe('6.375 years')
    expect(plainYears(10.625)).toBe('10.63 years')
    expect(plainYears(1)).toBe('1 year')
    expect(plainYears(4.25)).toBe('4.25 years')
    expect(plainYears(5000050)).toBe('5,000,000 years')
    expect(plainYears(0.5)).toBe('183 days')
    expect(plainYears(1 / 365.25)).toBe('1 day')
  })

  it('the words box gets its after-run entries only after the explanation, with figures from the module', () => {
    const first = renderToStaticMarkup(createElement(Experiment10, {}))
    for (const e of AFTER_RUN_ENTRIES) expect(first).not.toContain(`<strong>${e.term}:</strong>`)
    expect(AFTER_RUN_ENTRIES.map((e) => e.term)).toEqual(['Small-speed rule (Einstein, 1905)', 'Light-year', 'Proxima Centauri', 'Muon storage ring', 'Langevin’s traveller'])
    const meaning = (term: string) => AFTER_RUN_ENTRIES.find((e) => e.term === term)!.meaning
    expect(meaning('Small-speed rule (Einstein, 1905)')).toContain('40 s at 0.1c gives about 0.200 s')
    expect(meaning('Small-speed rule (Einstein, 1905)')).toContain('exact rule gives 0.201 s')
    expect(meaning('Light-year')).toContain('31,557,600 seconds')
    expect(meaning('Light-year')).toContain('9.46 million million km')
    expect(meaning('Proxima Centauri')).toContain('4.25 light-years')
  })
})
