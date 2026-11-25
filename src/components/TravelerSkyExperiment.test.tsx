import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { TravelerSkyExperiment, SkyPair, stageOf } from './TravelerSkyExperiment'
import { FORMULA_ENTRIES, REFERENCE_ENTRIES, TravelerSkyLinks } from './TravelerSkyIntro'
import { TravelerSkyResults } from './TravelerSkyResults'
import { TravelerSkyTutor } from './TravelerSkyTutor'
import { TravelerSkyCaption } from './TravelerSkyCaption'
import type { BrightnessGuess } from '../physics/travelerSky'

// Render checks only (no browser): Experiment 9 after the audit of 2026-11-24. Pressing Run, the playback, the locking and Start over are checked in Chrome.

const SPEED = 0.6
const text = (html: string) => html.replace(/<!-- -->/g, '')
const count = (html: string, needle: string) => html.split(needle).length - 1
const pair = (status: 'idle' | 'running' | 'complete', progress: number, guesses: { ahead: BrightnessGuess; sideways: BrightnessGuess } | null, own = false) =>
  text(renderToStaticMarkup(createElement(SkyPair, { speed: SPEED, status, progress, guesses, own })))

describe('the first screen, before any Run', () => {
  const html = text(renderToStaticMarkup(createElement(TravelerSkyExperiment)))

  it('has Part 1 only', () => {
    expect(html).toContain('Part 1: Predict, then watch')
    for (const part of ['Part 2: Now try it yourself', 'Part 3: The results', 'Part 4: The tutor']) expect(html).not.toContain(part)
  })

  it('has Start over and Run disabled, and no Change prediction button', () => {
    expect(html).toMatch(/<button[^>]*disabled[^>]*>Start over<\/button>/)
    expect(html).toMatch(/<button[^>]*disabled[^>]*>Run<\/button>/)
    expect(html).not.toContain('Change prediction')
  })

  it('says that predictions never change the pictures or tables, and that guesses are drawn in white', () => {
    expect(html).toContain('Your predictions never change the real pictures or tables.')
    expect(html).toContain('drawn on the brightness bar in white')
  })

  it('has six answer buttons and no speed buttons in Part 1', () => {
    expect(count(html, '>Brighter</button>')).toBe(2)
    expect(count(html, '>The same brightness</button>')).toBe(2)
    expect(count(html, '>Dimmer</button>')).toBe(2)
    expect(html).not.toContain('>0.99c</button>')
  })

  it('draws no guess marker, no white stroke and no formula before the run, and no rain example', () => {
    expect(html).not.toContain('YOUR GUESS 1')
    expect(html).not.toContain('(1 + β cos θ) ÷ D')
    expect(html).not.toContain('rains on you')
    expect(html).not.toContain('Does the <em>brightness</em> of a star differ as well')
  })

  it('draws the introduction’s two drawings, and the links list above Part 1', () => {
    expect(html).toContain('Drawing A: what brightness is made of')
    expect(html).toContain('Drawing B: the same moment, two instruments')
    expect(html).toContain('Drawing C: the wave and the photons')
    expect(html).toContain('How the wave and the photons fit together')
    expect(html).toContain('Drawing D: photons do not ride the wiggle')
    expect(html).toContain('Do the photons ride along on the wave?')
    expect(html).toContain('200 ÷ 4 =')
    expect(html).not.toContain('Drawing T1')
    expect(html.indexOf('Want to know more?')).toBeLessThan(html.indexOf('Part 1: Predict, then watch'))
    expect(html.indexOf('Words and formulas')).toBeLessThan(html.indexOf('Part 1: Predict, then watch'))
  })
})

describe('the pictures at each stage of Part 1', () => {
  it('has the glow-only caption items before the marks, and no guess marker', () => {
    const html = pair('running', 0.7, { ahead: 'brighter', sideways: 'brighter' })
    expect(html).not.toContain('YOUR GUESS 1')
    expect(html).not.toContain('Look at</strong> the three real marks')
    expect(html).toContain('Look at</strong> the glow around the star straight ahead')
  })

  it('draws both guess markers, with boxes, once the marks are drawn', () => {
    const html = pair('complete', 1, { ahead: 'brighter', sideways: 'same' })
    expect(html).toContain('YOUR GUESS 1')
    expect(html).toContain('YOUR GUESS 2')
    expect(html).toContain('straight-ahead star: brighter')
    expect(html).toContain('sideways star: same brightness')
    expect(html).toContain('Look at</strong> the three real marks')
  })

  it('moves the markers with the guess (a different guess gives a different mark)', () => {
    const marker = (guess: BrightnessGuess) => /<polygon points="([^"]*)" fill="#ffffff"/.exec(pair('complete', 1, { ahead: guess, sideways: guess }))?.[1]
    expect(new Set([marker('brighter'), marker('same'), marker('dimmer')]).size).toBe(3)
  })

  it('draws no guess marker in Part 2’s copy, and no caption', () => {
    const html = pair('complete', 1, null, true)
    expect(html).not.toContain('YOUR GUESS')
    expect(html).not.toContain('How to read this diagram')
  })

  it('draws “straight ahead” in orange, so white means only a guess', () => {
    const html = pair('complete', 1, { ahead: 'brighter', sideways: 'brighter' })
    expect(html).toContain('stroke="#fb923c"')
    expect(html).toContain('dashed orange ring')
    expect(html).not.toContain('dashed white ring')
  })

  it('stageOf reaches the marks at the end of a run', () => {
    expect(stageOf('idle', 0).showMarks).toBe(false)
    expect(stageOf('running', 0.5).showMarks).toBe(false)
    expect(stageOf('complete', 1).showMarks).toBe(true)
  })
})

describe('the caption', () => {
  it('has “Where the real picture comes from” twice, the limits of the glow, and the three-part look-for items', () => {
    const html = text(renderToStaticMarkup(createElement(TravelerSkyCaption, { speed: SPEED, stage: 'marks' })))
    expect(count(html, 'Where the real picture comes from')).toBe(2)
    expect(html).toContain('The limits of the glow.')
    expect(count(html, 'What it means:')).toBe(5)
    expect(count(html, 'Why it matters:')).toBe(5)
    expect(html).toContain('A white marker is')
  })

  it('shows no look-for item before the glows are drawn', () => {
    const html = text(renderToStaticMarkup(createElement(TravelerSkyCaption, { speed: SPEED, stage: 'before' })))
    expect(html).not.toContain('What it means:')
  })
})

describe('the results, the tutor and the words box', () => {
  const results = text(renderToStaticMarkup(createElement(TravelerSkyResults, { speed: SPEED, predictedAhead: 'brighter', predictedSideways: 'dimmer' })))

  it('has the check-up, two notes and the tags on the 0° and 90° rows, and never says matched or right', () => {
    expect(results).toContain('Check-up: this page against Einstein’s published formula')
    expect(count(results, 'What this table tells us')).toBe(2)
    expect(count(results, '>the same</td>')).toBe(3)
    expect(results).toContain('your guess: brighter')
    expect(results).toContain('your guess: dimmer')
    expect(results).not.toMatch(/matched|did not match|\bright\b|\bwrong\b/)
  })

  it('names the white markers in the tutor’s prompts and marks the guesses only in the explanation', () => {
    const html = text(renderToStaticMarkup(createElement(TravelerSkyTutor, { speed: SPEED, predictedAhead: 'brighter', predictedSideways: 'brighter' })))
    expect(html).toContain('your white markers')
    expect(html).not.toContain('Your prediction matched')
  })

  it('keeps the formula out of the words box until after the run', () => {
    expect(REFERENCE_ENTRIES.some((entry) => entry.term.includes('formula'))).toBe(false)
    expect(FORMULA_ENTRIES[0].term).toContain('formula')
  })

  it('lists the links, and says the gap openly', () => {
    const html = text(renderToStaticMarkup(createElement(TravelerSkyLinks)))
    expect(count(html, 'target="_blank"')).toBe(8)
    expect(html).toContain('no plain page from an official source could be found')
  })
})
