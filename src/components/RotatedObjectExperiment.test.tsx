import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { RotatedObjectExperiment, Pictures, stageOf } from './RotatedObjectExperiment'
import { FORMULA_ENTRIES, REFERENCE_ENTRIES, RotatedObjectIntroduction, RotatedObjectLinks } from './RotatedObjectIntro'
import { CaptionEnd, GuideThree } from './RotatedObjectCaption'
import { PhotographsPicture } from './RotatedObjectPictures'
import { RotatedObjectResults, RotatedObjectTable } from './RotatedObjectResults'
import { RotatedObjectTutor } from './RotatedObjectTutor'
import type { FaceGuess, ShapeGuess } from '../physics/rotatedObject'

// Render checks only (no browser): Experiment 10 after the audit of 2026-11-25. Pressing Run, the playback, the locking and Start over are checked in Chrome.

const SPEED = 0.6
const text = (html: string) => html.replace(/<!-- -->/g, '')
const count = (html: string, needle: string) => html.split(needle).length - 1
const render = (element: Parameters<typeof renderToStaticMarkup>[0]) => text(renderToStaticMarkup(element))
const pictures = (status: 'idle' | 'running' | 'complete', progress: number, guesses: { shape: ShapeGuess; face: FaceGuess } | null, own = false) =>
  render(createElement(Pictures, { speed: SPEED, status, progress, guesses, own }))

describe('the first screen, before any Run', () => {
  const html = render(createElement(RotatedObjectExperiment))

  it('has the new title and Part 1 only', () => {
    expect(html).toContain('What Does a Photograph of a Fast Cube Look Like?')
    expect(html).not.toContain('Looks Rotated, Not Squashed')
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
    expect(html).toContain('They are drawn on Picture 3 in white')
  })

  it('has seven answer buttons and no speed buttons in Part 1', () => {
    for (const label of ['Squashed along its direction of motion', 'The same as at rest', 'Stretched along its direction of motion', 'Turned, as though the cube were rotated', 'None', 'The leading face', 'The trailing face'])
      expect(count(html, `>${label}</button>`)).toBe(1)
    expect(html).not.toContain('>0.99c</button>')
  })

  it('draws no guess marker, no formula and no train example before the run, and does not say the photograph looks turned', () => {
    expect(html).not.toContain('YOUR GUESS 1')
    expect(html).not.toContain('D × L wide')
    expect(html).not.toContain('340')
    expect(html).not.toContain('turned by some angle')
    expect(html).not.toContain('is not really turned')
    expect(html).not.toContain('Is the cube squashed in the photograph')
    expect(html).not.toContain('Same two widths')
  })

  it('draws the two introductory drawings and the links list above Part 1', () => {
    expect(html).toContain('Drawing A: the four faces, seen from above')
    expect(html).toContain('Drawing B: a photograph is made of the light that arrives at one instant')
    expect(html.indexOf('Want to know more?')).toBeLessThan(html.indexOf('Part 1: Predict, then watch'))
    expect(html.indexOf('Drawing A')).toBeLessThan(html.indexOf('Part 1: Predict, then watch'))
  })

  it('draws Picture 3’s empty boxes 1.00 wide (150 units), never the 1.4 width of the real photograph', () => {
    const picture = render(createElement(PhotographsPicture, { speed: SPEED, showMoving: false, showTurned: false }))
    expect(count(picture, 'width="150" height="150" fill="none"')).toBe(2)
    expect(picture).not.toContain('width="210"')
  })
})

describe('the introduction', () => {
  const html = render(createElement(RotatedObjectIntroduction))

  it('has a neutral question, the camera paragraph and the new-rule sentence', () => {
    expect(html).toContain('compared with a photograph of the same cube standing still?')
    expect(html).toContain('What a camera records.')
    expect(html).toContain('the tutor will come back to it after your run')
    expect(html).toContain('to change them, press Start over.')
  })

  it('defines the new words and lists them in the words box', () => {
    for (const term of ['Lab', 'Light’s travel time', 'Instant shutter']) expect(REFERENCE_ENTRIES.some((entry) => entry.term === term)).toBe(true)
    expect(html).toContain('turned, lab, light’s travel time and instant shutter')
    expect(REFERENCE_ENTRIES.some((entry) => entry.term.includes('widths'))).toBe(false)
    expect(FORMULA_ENTRIES.map((entry) => entry.term)).toEqual(['The widths in the photograph', 'The turn angle θ'])
  })
})

describe('the links', () => {
  const html = render(createElement(RotatedObjectLinks))

  it('lists the read pages in new tabs, says what was not linked, and warns that some pages describe the result', () => {
    expect(count(html, 'target="_blank"')).toBe(4)
    expect(html).toContain('tuwien.at')
    expect(html).toContain('cambridge.org')
    expect(html).not.toContain('doi.org')
    expect(html).toContain('Not linked, because the page was not read')
    expect(html).toContain('some of these pages describe the result')
  })
})

describe('the pictures through a run', () => {
  const guesses = { shape: 'turned', face: 'trailing' } as const

  it('draws no guess box before the moving cube’s photograph is drawn, and reserves the space', () => {
    expect(pictures('idle', 0, guesses)).not.toContain('YOUR GUESS')
    expect(pictures('running', 0.5, guesses)).not.toContain('YOUR GUESS')
  })

  it('draws both guess boxes once the moving photograph is drawn (“The photograph is assembled”), and the comparison only at “The comparison”', () => {
    const four = pictures('running', 0.7, guesses)
    expect(count(four, '>YOUR GUESS 1</text>')).toBe(1)
    expect(count(four, '>YOUR GUESS 2</text>')).toBe(1)
    expect(four).toContain('the photograph: turned')
    expect(four).toContain('the other face: the trailing face')
    expect(four).not.toContain('Same two widths')
    const five = pictures('complete', 1, guesses)
    expect(five).toContain('Same two widths')
    expect(five).toContain('YOUR GUESS 1')
  })

  it('shows each part of Picture 3’s guide only once it is drawn', () => {
    const idle = pictures('idle', 0, guesses)
    expect(idle).not.toContain('photograph of the cube moving at')
    expect(idle).not.toContain('any other face the photograph shows')
    expect(idle).not.toContain('Same two widths')
    expect(idle).not.toContain('Where the real picture comes from')
    const four = pictures('running', 0.7, guesses)
    expect(four).toContain('photograph of the cube moving at')
    expect(four).toContain('Where the real picture comes from')
    expect(four).not.toContain('the turn angle and the comparison cube’s widths')
    expect(four).not.toContain('turned by …°')
    const five = pictures('complete', 1, guesses)
    expect(five).toContain('the turn angle and the comparison cube’s widths')
    expect(five).toContain('turned by …°')
  })

  it('gives each shape answer and each face answer its own mark', () => {
    const shapeMarks = (['squashed', 'same', 'stretched', 'turned'] as const).map((shape) => render(createElement(PhotographsPicture, { speed: SPEED, showMoving: true, showTurned: false, guesses: { shape, face: 'none' } })))
    expect(new Set(shapeMarks).size).toBe(4)
    const faceMarks = (['none', 'leading', 'trailing'] as const).map((face) => render(createElement(PhotographsPicture, { speed: SPEED, showMoving: true, showTurned: false, guesses: { shape: 'same', face } })))
    expect(new Set(faceMarks).size).toBe(3)
  })

  it('draws a guess mark in white and nothing else in white, and draws the arrows in orange', () => {
    const html = pictures('complete', 1, guesses)
    expect(html).toContain('#fb923c')
    expect(html).not.toContain('the white arrow')
    expect(html).not.toContain('white double-headed')
    expect(html).toContain('the orange arrow')
  })

  it('draws no guess marker in Part 2’s copy, and no caption', () => {
    const html = pictures('complete', 1, null, true)
    expect(html).not.toContain('YOUR GUESS')
    expect(html).not.toContain('How to read this diagram')
    expect(html).not.toContain('Guide to Picture')
  })

  it('stageOf walks through the five steps', () => {
    expect(stageOf('idle', 0).label).toBeNull()
    expect(stageOf('running', 0.05).label).toBe('The cube at rest is photographed')
    expect(stageOf('running', 0.2).label).toBe('The cube flies past the camera')
    expect(stageOf('running', 0.4).showLight).toBe(true)
    expect(stageOf('running', 0.7).showMoving).toBe(true)
    expect(stageOf('running', 0.7).showTurned).toBe(false)
    expect(stageOf('complete', 1).showTurned).toBe(true)
  })
})

describe('the caption', () => {
  it('has the three-part look-for items, each shown once its feature is drawn', () => {
    const none = render(createElement(CaptionEnd, { speed: SPEED, stage: { showLight: false, showMoving: false, showTurned: false } }))
    expect(none).toContain('The things to look for appear as each part of Picture 3 is drawn.')
    expect(none).not.toContain('Look at:')
    const four = render(createElement(CaptionEnd, { speed: SPEED, stage: { showLight: true, showMoving: true, showTurned: false } }))
    expect(count(four, 'Look at:')).toBe(2)
    expect(count(four, 'What it means:')).toBe(2)
    expect(count(four, 'Why it matters:')).toBe(2)
    expect(four).toContain('1.40 at 0.6c, against 1.00')
    expect(four).not.toContain('turned by …°')
    const five = render(createElement(CaptionEnd, { speed: SPEED, stage: { showLight: true, showMoving: true, showTurned: true } }))
    expect(count(five, 'Look at:')).toBe(4)
    expect(five).toContain('0.80 and 0.60 at 0.6c')
  })

  it('says in Picture 3’s guide that the white marks are only markers, and where the real picture comes from', () => {
    const html = render(createElement(GuideThree, { speed: SPEED, stage: { showLight: true, showMoving: true, showTurned: true }, withGuesses: true }))
    expect(html).toContain('The marks are only markers.')
    expect(html).toContain('<em>Measured:</em> nothing.')
    expect(html).toContain('<em>Calculated here:</em>')
    expect(html).toContain('<em>Imagined for the question:</em>')
  })
})

describe('the results', () => {
  const html = render(createElement(RotatedObjectResults, { speed: SPEED, predictedShape: 'turned', predictedFace: 'trailing' }))

  it('shows the real numbers, with the guesses tagged on the rows where their numbers appear', () => {
    for (const value of ['0.80', '0.60', '1.40', '36.9°']) expect(html).toContain(value)
    expect(count(html, 'your guess 1:')).toBe(2)
    expect(count(html, 'your guess 2:')).toBe(1)
  })

  it('shows the guesses only: never matched, right or wrong, and has no check-up', () => {
    expect(html).toContain('The tags show your guess only.')
    expect(html).not.toMatch(/matched|did not match|\bright\b|\bwrong\b/)
    expect(html).not.toContain('Check-up')
  })

  it('has “What this table tells us”, with what it is, what it means and why it matters for each row, and says how sure the numbers are', () => {
    expect(html).toContain('What this table tells us')
    expect(count(html, '<em>What it is:</em>')).toBe(5)
    expect(count(html, '<em>What it means:</em>')).toBe(5)
    expect(count(html, '<em>Why it matters:</em>')).toBe(5)
    expect(html).toContain('How sure these numbers are.')
  })

  it('changes with the speed in Part 2’s table, which carries no tags', () => {
    const own = render(createElement(RotatedObjectTable, { speed: 0.9 }))
    expect(own).toContain('0.44')
    expect(own).not.toContain('your guess')
  })
})

describe('the tutor’s first screen', () => {
  const html = render(createElement(RotatedObjectTutor, { speed: SPEED, predictedShape: 'turned', predictedFace: 'trailing' }))

  it('points to the white marks by name, and does not mark the guesses', () => {
    expect(html).toContain('your white YOUR GUESS marks on Picture 3')
    expect(html).not.toContain('Your prediction matched')
    expect(html).not.toContain('Your prediction did not match')
  })
})
