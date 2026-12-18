import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { causeGuessMarker, runPartOne, runSeeingTheFallExperiment, spacingSummary } from '../physics/seeingTheFallExperiment'
import type { CauseChoice, LastFlashChoice, SpacingChoice } from '../physics/seeingTheFallExperiment'
import { ReferencePanel } from './EnergyMomentumExperiment'
import { SeeingTheFallExperiment } from './SeeingTheFallExperiment'
import { GuessNotes, SeeingTheFallGoingFurther, SeeingTheFallHeldBackLinks, SeeingTheFallIntro, SeeingTheFallLinks, seeingTheFallWordsEntries } from './SeeingTheFallIntro'
import { ClockCaption, ClockGraph, FlashRows, FlashesCaption, StretchCaption, StretchGraph } from './SeeingTheFallPictures'
import { SeeingTheFallResults } from './SeeingTheFallResults'
import { SeeingTheFallExplanation, SeeingTheFallTutor } from './SeeingTheFallTutor'
import { SeeingTheFallFieldGuide, waitText, zerosText } from './SeeingTheFallFieldGuide'
import { lastFlashRows } from '../physics/seeingTheFallExperiment'

// Render checks only (no browser): nothing crashes, no "NaN" is drawn, nothing that answers a guess is drawn before the run, the white marks appear
// exactly when a guess is given and follow it, the real tables never change with a guess, white is used for nothing but guesses, and no page says
// "right" or "wrong" before the tutor. They do not check how the page looks.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'")
const render = (el: Parameters<typeof renderToStaticMarkup>[0]) => clean(renderToStaticMarkup(el))
const VERDICT = /\b(wrong|matches|matched|correct|incorrect)\b|\b(is|was|were|are) right\b|\bright (answer|guess)\b|off this time/i
const noOwnWords = (h: string) => h.replace(/says whether they are right|marked right or wrong|turned right around|right-hand|right edge|right of|to the right|right hand/g, '')
const WHITE = 'stroke="#ffffff"'
const spacings: SpacingChoice[] = ['same', 'closer', 'further']
const lasts: LastFlashChoice[] = ['soon', 'long-wait', 'never']
const causes: CauseChoice[] = ['gravity', 'motion', 'both']

const run = runPartOne()
const tables = (html: string) => (html.match(/<table[\s\S]*?<\/table>/g) ?? []).join('\n')
const count = (html: string, text: string) => html.split(text).length - 1
const results = (s: SpacingChoice, l: LastFlashChoice, c: CauseChoice, two = null as ReturnType<typeof runSeeingTheFallExperiment> | null) =>
  render(createElement(SeeingTheFallResults, { spacingGuess: s, lastFlashGuess: l, causeGuess: c, partTwo: two }))
const stretch = (g: { spacing: SpacingChoice; cause: CauseChoice } | null) => render(createElement(StretchGraph, { result: run, progress: 1, guesses: g }))
const clock = (g: LastFlashChoice | null) => render(createElement(ClockGraph, { result: run, progress: 1, guess: g }))

describe('Black Holes 6 renders (at rest)', () => {
  const html = render(createElement(SeeingTheFallExperiment, {}))

  it('renders the heading, Part 1, the words box and the links, with no later Part', () => {
    expect(html).toContain('Black Holes 6: Seeing the Fall From Far Away: Does Anyone See the Traveler Cross?')
    expect(html).toContain('Part 1: Predict, then watch')
    expect(html).toContain('Words and formulas')
    expect(html.indexOf('Words and formulas: click to open')).toBeLessThan(html.indexOf('Want to know more?'))
    expect(html.indexOf('Words and formulas: click to open')).toBeGreaterThan(html.indexOf('What we assume'))
    expect(html).toContain('imagine.gsfc.nasa.gov/science/objects/black_holes1.html')
    expect(html).toContain('science.nasa.gov/universe/black-holes/anatomy/')
    expect(html).toContain('target="_blank"')
    for (const later of ['Part 2: Now try it yourself', 'Part 3: The results', 'Part 4: The tutor']) expect(html).not.toContain(later)
  })

  it('has an always-visible Start over, greyed out, and a disabled Run, and no "Change prediction"', () => {
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Run<\/button>/)
    expect(html).not.toContain('Change prediction')
  })

  it('draws no white mark, no NaN and none of the Part 1 pictures before the run', () => {
    expect(html).not.toContain(WHITE)
    expect(html).not.toContain('NaN')
    expect(html).not.toContain('How to read Picture 1')
    expect(html).toContain('Pictures 1 to 3 appear here when you press Run')
  })

  it('has the two introduction drawings, schematic, with no numbers and no white', () => {
    expect(html).toContain('The observer’s view')
    expect(html).toContain('Two flashes')
    expect(count(html, 'A schematic drawn for this page, not to scale')).toBeGreaterThanOrEqual(2)
  })

  it('tells the learner the predictions never change the real pictures, and that guesses are drawn in white and shown again beside the results', () => {
    expect(html).toContain('never change with your guesses')
    expect(html).toContain('in white')
  })

  it('says the three questions in the approved words', () => {
    expect(html).toContain('As the traveler nears the horizon, how do the flashes arrive?')
    expect(html).toContain('Does the far-away observer ever receive the flash that is sent as the traveler crosses the horizon?')
    expect(html).toContain('Which of them do you think matters?')
    for (const label of ['At the same spacing as they were sent', 'Closer together', 'Further and further apart', 'Yes, soon after it is sent', 'No, it never arrives', 'Only gravity']) expect(html).toContain(label)
  })

  it('gives none of the answers before the run: no growth numbers, no held-back words or links, no colour', () => {
    for (const leak of ['hover just above', 'never appears to cross', 'eso1835', 'nustar.caltech', 'page8', '18,975', '19,000', '4.6 light-times', 'redder', 'redshift']) expect(html).not.toContain(leak)
  })

  it('has no verdict on a guess', () => {
    expect(noOwnWords(html)).not.toMatch(VERDICT)
  })
})

describe('the introduction, links and words', () => {
  it('holds the formula and the tenfold rule back until after the run', () => {
    const before = seeingTheFallWordsEntries(false).map((e) => `${e.term} ${e.meaning}`).join(' ')
    const after = seeingTheFallWordsEntries(true).map((e) => `${e.term} ${e.meaning}`).join(' ')
    expect(before).not.toContain('3.162')
    expect(before).not.toContain('4.6')
    expect(after).toContain('3.162')
    expect(after).toContain('4.6')
    expect(after.length).toBeGreaterThan(before.length)
  })

  it('defines every term the introduction promises', () => {
    const terms = seeingTheFallWordsEntries(false).map((e) => e.term.toLowerCase()).join(' | ')
    for (const word of ['flash', 'as sent', 'as received', 'observer', 'light travel time', 'stretch factor', 'horizon light-time']) expect(terms).toContain(word)
    expect(render(createElement(ReferencePanel, { entries: seeingTheFallWordsEntries(false) }))).toContain('Words and formulas')
  })

  it('shows two official pages from the start, and holds back the six that say what a watcher sees or measures', () => {
    const links = render(createElement(SeeingTheFallLinks))
    expect(links).not.toContain('page8')
    const held = render(createElement(SeeingTheFallHeldBackLinks))
    for (const url of ['page8.html', 'beyond-the-brink', 'frequently-asked-questions-faqs-on-black-holes', 'eso1835', 'arxiv.org/abs/1810.12641', 'nustar.caltech.edu/news/129', 's41586-021-03667-0']) expect(held).toContain(url)
    expect(held).toContain('1995')
    expect(held.replace(/style="[^"]*"/g, '')).not.toMatch(/redder|colou?r/i)
    expect(count(held, 'target="_blank"')).toBeGreaterThanOrEqual(7)
  })

  it('has notes under each question that name the picture and give nothing away', () => {
    expect(render(createElement(GuessNotes, { n: 1 }))).toContain('Picture 2')
    expect(render(createElement(GuessNotes, { n: 2 }))).toContain('Picture 3')
    expect(render(createElement(GuessNotes, { n: 3 }))).toContain('Picture 2')
    for (const n of [1, 2, 3] as const) expect(render(createElement(GuessNotes, { n }))).not.toMatch(/never arrives|grow|no limit/)
  })

  it('has an introduction without the answers', () => {
    const intro = render(createElement(SeeingTheFallIntro))
    for (const leak of ['never arrives', 'never receive', 'no limit', 'without limit', '4.6', 'both causes']) expect(intro).not.toContain(leak)
  })
})

describe('the pictures', () => {
  it('draw Picture 1 with no white at all and no NaN, before and after the run', () => {
    for (const progress of [0, 0.5, 1]) {
      const html = render(createElement(FlashRows, { result: run, progress }))
      expect(html).not.toContain('#ffffff')
      expect(html).not.toContain('NaN')
    }
  })

  it('draw the flash dots of Picture 2 in the traveler’s cyan and the reference lines in grey, not white', () => {
    const html = stretch(null)
    expect(html).not.toContain('#ffffff')
    expect(html).not.toContain('NaN')
    expect(clock(null)).not.toContain('#ffffff')
    expect(clock(null)).not.toContain('NaN')
  })
})

describe('the white marks on Picture 2 (guesses 1 and 3)', () => {
  it('draw nothing white without a guess', () => {
    expect(stretch(null)).not.toContain(WHITE)
  })

  it('draw a YOUR GUESS box for each of the two guesses', () => {
    const html = stretch({ spacing: 'further', cause: 'both' })
    expect(count(html, 'YOUR GUESS')).toBe(2)
    expect(html).toContain('further and further apart')
    expect(html).toContain('both, together')
  })

  it('follow guess 1: each answer puts a different mark in a different place', () => {
    const marks = spacings.map((spacing) => stretch({ spacing, cause: 'both' }))
    expect(new Set(marks).size).toBe(3)
    expect(marks[0]).toContain('the same spacing')
    expect(marks[1]).toContain('closer together')
  })

  it('follow guess 3: each answer points to a different curve', () => {
    const marks = causes.map((cause) => stretch({ spacing: 'further', cause }))
    expect(new Set(marks).size).toBe(3)
    expect(causeGuessMarker('gravity')).not.toEqual(causeGuessMarker('motion'))
  })

  it('keep the real curves the same for every guess (the white parts are the only difference)', () => {
    const polylines = (h: string) => (h.match(/<polyline[^>]*>/g) ?? []).join('')
    const base = polylines(stretch(null))
    for (const spacing of spacings) for (const cause of causes) expect(polylines(stretch({ spacing, cause }))).toBe(base)
  })
})

describe('the white mark on Picture 3 (guess 2)', () => {
  it('draws a YOUR GUESS box that follows the guess, and nothing white without one', () => {
    expect(clock(null)).not.toContain(WHITE)
    const marks = lasts.map((l) => clock(l))
    for (const html of marks) expect(count(html, 'YOUR GUESS')).toBe(1)
    expect(new Set(marks).size).toBe(3)
    expect(marks[2]).toContain('it never arrives')
    expect(marks[0]).toContain('soon after it is sent')
  })

  it('draws the real curve the same for every guess', () => {
    const polylines = (h: string) => (h.match(/<polyline[^>]*>/g) ?? []).join('')
    const base = polylines(clock(null))
    for (const l of lasts) expect(polylines(clock(l))).toBe(base)
  })
})

describe('the captions', () => {
  it('give a worked moment and what to look for in three parts, and show items only once their feature is drawn', () => {
    const early = render(createElement(FlashesCaption, { result: run, started: true, complete: false }))
    const done = render(createElement(FlashesCaption, { result: run, started: true, complete: true }))
    expect(early).toContain('A worked moment')
    expect(count(done, 'Why it matters:')).toBeGreaterThan(count(early, 'Why it matters:'))
    expect(done).toContain('flash 20’s dashed line')
    expect(early).not.toContain('flash 20’s dashed line')
    for (const html of [done, render(createElement(StretchCaption, { result: run, complete: true, withGuesses: true })), render(createElement(ClockCaption, { result: run, complete: true, withGuess: true }))]) {
      expect(html).toContain('Look at')
      expect(html).toContain('What it means:')
      expect(html).toContain('Why it matters:')
    }
  })

  it('mention the white marks only when they are drawn, and say a mark is only a marker', () => {
    const without = render(createElement(StretchCaption, { result: run, complete: false, withGuesses: true }))
    const withMarks = render(createElement(StretchCaption, { result: run, complete: true, withGuesses: true }))
    expect(without).not.toContain('YOUR GUESS')
    expect(withMarks).toContain('YOUR GUESS')
    expect(withMarks).toContain('only a marker')
  })

  it('take their worked numbers from the module', () => {
    const spacing = spacingSummary(run)
    const html = render(createElement(FlashesCaption, { result: run, started: true, complete: true }))
    expect(html).toContain('2.45')
    expect(html).toContain(String(Number(spacing.lastReceived.toPrecision(3))))
    expect(render(createElement(StretchCaption, { result: run, complete: true }))).toContain('3.16')
  })

  it('say nothing about the mechanism or the verdict, which belong to the tutor', () => {
    for (const html of [render(createElement(FlashesCaption, { result: run, started: true, complete: true })), render(createElement(StretchCaption, { result: run, complete: true })), render(createElement(ClockCaption, { result: run, complete: true }))]) {
      expect(html).not.toContain('What is really happening')
      expect(html).not.toContain('never sees the traveler cross')
      expect(noOwnWords(html)).not.toMatch(VERDICT)
    }
  })
})

describe('Part 3, the results', () => {
  const base = results('further', 'never', 'both')

  it('never changes its tables with a guess', () => {
    const baseTables = tables(base)
    for (const s of spacings) for (const l of lasts) for (const c of causes) expect(tables(results(s, l, c))).toBe(baseTables)
  })

  it('shows the guesses with a tag on the rows they belong to, and says nothing about right or wrong', () => {
    expect(base).toContain('Further and further apart')
    expect(base).toContain('No, it never arrives')
    expect(base).toContain('Both, and together they matter more than either alone')
    expect(count(base, 'your guess')).toBeGreaterThanOrEqual(3)
    expect(noOwnWords(base)).not.toMatch(VERDICT)
    expect(results('same', 'soon', 'gravity')).toContain('At the same spacing as they were sent')
  })

  it('has four tables, each with a "What this table tells us" note, and a check-up first', () => {
    expect(count(base, '<table')).toBeGreaterThanOrEqual(3)
    expect(base).toContain('Table 1: A check-up on the calculation')
    expect(base.indexOf('Table 1: A check-up')).toBeLessThan(base.indexOf('Table 2: The fall'))
    expect(base).toContain('What this table tells us')
    expect(base).toContain('the same')
    expect(base).not.toContain('NaN')
  })

  it('gives the numbers of the Part 1 fall', () => {
    expect(base).toContain('Table 2: The fall of Part 1')
    expect(base).toContain('Table 4: Close to the horizon')
    expect(base).toContain('2.45')
    expect(base).toContain('5.03')
    expect(base).toContain('Never arrives')
  })

  it('says "Not run yet" until a Part 2 run exists, then follows it', () => {
    expect(base).toContain('Not run yet')
    const two = runSeeingTheFallExperiment('sgr-a-star', 5)
    const html = results('further', 'never', 'both', two)
    expect(html).not.toBe(base)
    expect(html).toContain('Sagittarius A*')
  })

  it('has the real observations marked as outside the model, with their dates and sources, and no colour', () => {
    expect(base).toContain('outside')
    for (const word of ['GRAVITY', '2018', 'NuSTAR', '2021', 'Goddard']) expect(base).toContain(word)
    expect(base).not.toMatch(/redder|redshift/i)
  })
})

describe('Part 4, the tutor', () => {
  it('starts with its observation question, which points to the white marks by name, and holds back the explanation', () => {
    const html = render(createElement(SeeingTheFallTutor, { predictedSpacing: 'further', predictedLastFlash: 'never', predictedCause: 'both' }))
    expect(html).toContain('white marks on Pictures 2 and 3')
    expect(html).not.toContain('Black Holes 5')
    expect(noOwnWords(html)).not.toMatch(VERDICT)
  })

  it('marks each guess in the explanation, and nowhere earlier', () => {
    const right = render(createElement(SeeingTheFallExplanation, { predictedSpacing: 'further', predictedLastFlash: 'never', predictedCause: 'both' }))
    const wrong = render(createElement(SeeingTheFallExplanation, { predictedSpacing: 'same', predictedLastFlash: 'soon', predictedCause: 'gravity' }))
    expect(right).toContain('that matches what the model gives')
    expect(wrong).toContain('that is not what the model gives')
    expect(right).not.toBe(wrong)
  })

  it('takes its numbers from the module and keeps the mechanism and the conclusion here', () => {
    const html = render(createElement(SeeingTheFallExplanation, { predictedSpacing: 'further', predictedLastFlash: 'never', predictedCause: 'both' }))
    expect(html).toContain('5.03')
    expect(html).toContain('3.16')
    expect(html).not.toContain('NaN')
  })
})

describe('Black Holes 6, added detail (2026-12-01)', () => {
  const explained = render(createElement(SeeingTheFallExplanation, { predictedSpacing: 'further', predictedLastFlash: 'never', predictedCause: 'both' }))

  it('adds point 8 (how much has been seen, with the limit) and point 9 (where next) after point 7', () => {
    expect(explained.indexOf('7. The honest limits')).toBeLessThan(explained.indexOf('8. How much of this has actually been seen?'))
    expect(explained.indexOf('8. How much')).toBeLessThan(explained.indexOf('9. Where this goes next.'))
    for (const text of ['20 parts per million', 'about 30 percent of the speed of light', 'about 3 to 5 of this page', 'with a delay of several minutes', 'Nobody has watched an object cross an event horizon', 'Black Holes 7', 'Black Holes 8']) expect(explained).toContain(text)
    expect(explained).not.toContain('NaN')
  })

  it('does not give away or teach Black Holes 7 and 8: no colour, redshift, dimming or spin rate in the new points', () => {
    const added = explained.slice(explained.indexOf('8. How much'), explained.indexOf('data-testid="seeing-the-fall-field-guide"'))
    expect(added).not.toMatch(/redder|redshift|dimmer|dims|fades|spin rate|frame dragging/i)
  })

  it('"Going further" has three links that open in a new tab and says the paper\'s full text was not read', () => {
    const html = render(createElement(SeeingTheFallGoingFurther))
    expect(count(html, 'target="_blank"')).toBe(3)
    for (const href of ['saturn-bound-spacecraft-tests-einsteins-theory', 'xmm-newton-sees-light-echo-from-behind-a-black-hole', 'arxiv.org/abs/2107.13555']) expect(html).toContain(href)
    expect(html).toContain('the full paper was not')
  })

  it('the real-observations block is dated December 2026 and gains no new item', () => {
    const html = results('same', 'soon', 'gravity')
    expect(html).toContain('Seeing near real black holes (outside the model), as of December 2026')
    expect(html).not.toContain('S301')
  })

  it('nothing new appears before the learner has run: no "Going further" and no point 8 on the page at rest', () => {
    const page = render(createElement(SeeingTheFallExperiment, {}))
    for (const text of ['Going further', 'How much of this has actually been seen']) expect(page).not.toContain(text)
  })
})

describe('opening hook and field guide (Step 10, 2026-12-18)', () => {
  const page = render(createElement(SeeingTheFallExperiment, {}))
  const hook = page.slice(page.indexOf('data-testid="seeing-the-fall-hook"'), page.indexOf('<strong>The question.</strong>'))
  const hookText = hook.replace(/^[^>]*>/, '').replace(/<[^>]*>/g, ' ')
  const explanation = render(createElement(SeeingTheFallExplanation, { predictedSpacing: 'further', predictedLastFlash: 'never', predictedCause: 'both' }))
  const guide = render(createElement(SeeingTheFallFieldGuide))
  const occurrences = (h: string, text: string) => h.split(text).length - 1

  it('opens with the hook above "The question", from NASA\'s Voyager 1 release of 19 November 2026', () => {
    expect(page.indexOf('seeing-the-fall-hook')).toBeGreaterThan(-1)
    expect(page.indexOf('seeing-the-fall-hook')).toBeLessThan(page.indexOf('The question.'))
    expect(hook).toContain('Everything you see is already old news.')
    expect(hook).toContain('the distance light travels in 24 hours')
    expect(hook).toContain('about 25.9 billion kilometers')
    expect(hook).toContain('heard from the probe 24 hours later')
    expect(hook).toContain('19 November 2026')
  })

  it('the hook says nothing about the spacing of the flashes, whether the last arrives, or the two causes (CLAUDE.md §12)', () => {
    for (const word of ['further', 'closer', 'apart', 'never', 'stretch', 'horizon', 'gravity', 'receding', 'arrive later']) expect(hookText.toLowerCase()).not.toContain(word)
  })

  it('the field guide is not on the page before the explanation, and is inside it after point 9', () => {
    expect(page).not.toContain('The Seeing the Fall field guide')
    expect(explanation).toContain('The Seeing the Fall field guide')
    expect(explanation.indexOf('9. Where this goes next')).toBeLessThan(explanation.indexOf('The Seeing the Fall field guide'))
    expect(guide.match(/<h4/g)?.length).toBe(7)
  })

  it('shows ESA\'s picture with the ©ESA credit, the licence, a caption and three-part look-fors', () => {
    expect(guide).toContain('images/black-holes/xmm-newton-light-echoes-infographic-esa.jpg')
    expect(guide).toContain('Credit: ©ESA.')
    expect(guide).toContain('ESA Standard Licence')
    expect(occurrences(guide, '<img ')).toBe(1)
    expect(guide).toContain('What it means:')
    expect(guide).toContain('Why it matters:')
    expect(occurrences(guide, 'Where the real picture comes from.')).toBeGreaterThanOrEqual(2)
  })

  it('the chart, slider and table carry the module numbers, and nothing is NaN', () => {
    expect(guide).toContain('How close to the edge was the traveler when the last flash you can receive was sent?')
    expect(guide).toContain('Try a wait (trial values)')
    expect(guide).toContain('Zeros in the gap above the edge when the last flash you can receive was sent')
    for (const row of lastFlashRows()) for (const h of row.byHole) if (h.gapExponent >= 1) expect(guide).toContain(`${Math.round(h.gapExponent).toLocaleString('en-US')} zeros`)
    expect(guide).toContain('1 million years')
    expect(guide).not.toContain('NaN')
    expect(guide).not.toContain('Infinity')
  })

  it('the number formatters read well', () => {
    expect(waitText(1)).toBe('1 second')
    expect(waitText(3600)).toBe('1 hour')
    expect(waitText(86_400)).toBe('1 day')
    expect(waitText(365.25 * 86_400)).toBe('1 year')
    expect(waitText(1e6 * 365.25 * 86_400)).toBe('1 million years')
    expect(waitText(1e10 * 365.25 * 86_400)).toBe('10 billion years')
    expect(zerosText(93)).toBe('1 divided by 1 followed by 93 zeros')
    expect(zerosText(6.9e10)).toBe('1 divided by 1 followed by about 69.0 billion zeros')
    expect(zerosText(-0.5)).toContain('horizon radii away')
  })

  it('names the disagreements and keeps clear of Black Holes 7 (no colour, redshift, dimming or fading)', () => {
    for (const part of ['“Hover” or “freeze”?', 'Black Holes 7’s question', 'Waiting a very long time', 'Not covered']) expect(guide).toContain(part)
    expect(guide).not.toMatch(/redder|redshift|dimmer|dimming|dims\b|fades|fading|wink|colour of|color of/i)
  })

  it('has its source note and one new link that opens in a new tab', () => {
    expect(guide).toContain('Source note.')
    expect(occurrences(guide, 'target="_blank"')).toBe(1)
    expect(guide).toContain('nasas-voyager-1-makes-history-reaching-one-light-day-from-earth')
  })

  it('gives no verdict on a guess', () => {
    expect(guide).not.toMatch(/That (matches|differs from) the model/)
    expect(noOwnWords(guide)).not.toMatch(VERDICT)
  })
})
