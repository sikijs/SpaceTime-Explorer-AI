import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { PART_ONE_DIRECTION, PART_ONE_SPEED, checkUpRows, runSeeingExperiment } from '../physics/seeingThePast'
import type { SpeedGuess } from '../physics/seeingThePast'
import { SeeingThePastJetLinks, SeeingThePastResultsTables } from './SeeingThePastResults'
import { MoreOnWhatYouSee, SeeingThePastTutor } from './SeeingThePastTutor'
import { SeeingThePastExperiment } from './SeeingThePastExperiment'
import { SeeingThePastIntro, SeeingThePastLinks, seeingThePastWordsEntries } from './SeeingThePastIntro'

// Render checks only (no browser): Part 3 shows the physics module's numbers and the learner's guess beside them, never marked right or wrong; the tutor marks the
// guess only in its explanation; the introduction and the words box keep back what the learner is asked to predict. Pressing the tutor's buttons is checked in Chrome.

const run = runSeeingExperiment(PART_ONE_DIRECTION, PART_ONE_SPEED)
const GUESSES: SpeedGuess[] = ['slower', 'same', 'faster']
const tables = (guess: SpeedGuess) => renderToStaticMarkup(createElement(SeeingThePastResultsTables, { prediction: guess }))

describe('Part 3: the results tables', () => {
  const html = tables('faster')

  it('shows Table 1 with the module\'s numbers for the real motion and the image', () => {
    expect(html).toContain('Table 1: The spaceship and its image')
    expect(html).toContain(`${run.measuredSpeed.toFixed(2)}c`)
    expect(html).toContain(`${run.imageSpeed.toFixed(2)}c`)
    expect(html).toContain(run.measuredDuration.toFixed(2))
    expect(html).toContain(run.imageDuration.toFixed(2))
  })

  it('has the check-up, Table 2, with every row from the module and its reading', () => {
    expect(html).toContain('Table 2: A check-up against this page&#x27;s own physics')
    const rows = checkUpRows(PART_ONE_DIRECTION, PART_ONE_SPEED)
    expect(rows.length).toBe(3)
    expect(html).toContain('the same')
    expect(html).toContain(`less, by ${rows[2].gap.toFixed(2)} seconds`)
    expect(html).toContain(`${PART_ONE_SPEED} ÷ (1 − ${PART_ONE_SPEED}) = 1.50c`)
  })

  it('has a "What this table tells us" note under each table, in the three-part form', () => {
    expect((html.match(/What this table tells us/g) ?? []).length).toBe(2)
    expect((html.match(/What it is:/g) ?? []).length).toBe(2)
    expect((html.match(/What it means:/g) ?? []).length).toBe(2)
    expect((html.match(/Why it matters:/g) ?? []).length).toBe(2)
    expect((html.match(/How sure this is:/g) ?? []).length).toBe(2)
  })

  it('shows the guess beside the results, with a white tag on the image row, and says it is not marked', () => {
    for (const guess of GUESSES) {
      const h = tables(guess)
      expect(h).toContain('Your guess, beside the results.')
      expect(h).toContain(`Your prediction:</strong> ${{ slower: 'slower than', same: 'the same as', faster: 'faster than' }[guess]} the spaceship&#x27;s real speed`)
      expect((h.match(/your guess<\/span>/g) ?? []).length).toBe(2)
    }
    expect(html).toContain('nothing here says whether it is right. The tutor does that')
  })

  it('never says right, wrong, matched or "only recorded here"', () => {
    for (const guess of GUESSES) {
      const h = tables(guess).toLowerCase()
      expect(h).not.toContain('only recorded here')
      expect(h).not.toContain('matched')
      expect(h).not.toContain('wrong')
      expect(h).not.toContain('was right')
    }
  })

  it('the tables do not change with the guess (CLAUDE.md §14)', () => {
    const strip = (h: string) => h.slice(h.indexOf('Table 1:'))
    expect(strip(tables('slower'))).toBe(strip(tables('faster')))
    expect(strip(tables('same'))).toBe(strip(tables('faster')))
  })
})

describe('the links about real jets (held until after the run)', () => {
  const html = renderToStaticMarkup(createElement(SeeingThePastJetLinks))

  it('lists the three pages, each opening in a new tab, and says they do not state this page\'s formula', () => {
    for (const href of ['public.nrao.edu/gallery/jets-that-appear-faster-than-light', 'hubble-spots-ultra-speedy-jet-blasting-from-star-crash', 'chandra.harvard.edu/blog/node/748']) {
      expect(html).toContain(href)
    }
    expect((html.match(/target="_blank"/g) ?? []).length).toBe(3)
    expect(html).toContain('None of them states the formula this page uses')
  })
})

describe('the introduction keeps back what Part 1 asks the learner to predict', () => {
  const intro = renderToStaticMarkup(createElement(SeeingThePastIntro))
  const links = renderToStaticMarkup(createElement(SeeingThePastLinks))
  const entriesBefore = JSON.stringify(seeingThePastWordsEntries(false))
  const entriesAfter = JSON.stringify(seeingThePastWordsEntries(true))

  it('has no postcard comparison, no worked example and no word on whether the image is faster or slower', () => {
    const text = intro.toLowerCase()
    for (const w of ['postcard', '4 ÷ 6', '0.67c', 'closer together', 'shorter trip', 'looks faster', 'image seems to move faster']) expect(text).not.toContain(w)
  })

  it('has Figures A and B, and a sentence saying the guess never changes the real pictures', () => {
    expect(intro).toContain('How to read Figure A.')
    expect(intro).toContain('How to read Figure B.')
    expect(intro).toContain('Your guess never changes the real pictures or the tables.')
  })

  it('links only the pages about light taking time above Part 1, not the jet pages', () => {
    expect(links).toContain('cosmic-distances')
    expect(links).toContain('time-travel-observing-cosmic-history')
    expect(links).toContain('light-year')
    expect(links.toLowerCase()).not.toContain('faster than light')
    expect(links).not.toContain('nrao.edu')
  })

  it('shows the formulas in the words box only after the first Run', () => {
    expect(entriesBefore).not.toContain('v ÷ (1 − v)')
    expect(entriesBefore).toContain('after your first Run')
    expect(entriesAfter).toContain('v ÷ (1 − v)')
    expect(entriesAfter).toContain('1.50c')
    expect(entriesAfter).not.toContain('after your first Run')
  })
})

describe('Part 4: the tutor', () => {
  const html = renderToStaticMarkup(createElement(SeeingThePastTutor, { direction: PART_ONE_DIRECTION, speed: PART_ONE_SPEED, predicted: 'slower' }))

  it('starts with the observe question, which names the white ring and Panel B, and marks nothing yet', () => {
    expect(html).toContain('find the white YOUR GUESS ring')
    expect(html).toContain('Panel B')
    expect(html.toLowerCase()).not.toContain('your guess was')
    expect(html.toLowerCase()).not.toContain('not right this time')
  })

  it('shows no explanation before the three questions are answered', () => {
    expect(html).not.toContain('What the drawings show, in your own numbers')
  })
})

describe('Spacetime Geometry 4 Gravity 7 pass: tutor points 7 to 10 and the Going further list (2 December 2026)', () => {
  const html = () => renderToStaticMarkup(createElement(MoreOnWhatYouSee))

  it('point 7 gives NASA\'s Sun, Moon and Andromeda figures and the module\'s worked check', () => {
    const h = html()
    expect(h).toContain('7. You already see the past.')
    expect(h).toContain('1.3 seconds and 8.3 minutes ago')
    expect(h).toContain('2.5 million light-years')
    expect(h).toContain('93,000,000 ÷ 186,000 = 500 seconds')
    expect(h).toContain('8.32 minutes and 1.29 seconds')
  })

  it('point 8 gives the jet quotations, the NRAO figures, the formula, and the worked check with both angles from the module', () => {
    const h = html()
    expect(h).toContain('8. A real jet.')
    expect(h).toContain('seven times the speed of light')
    expect(h).toContain('motion is an illusion')
    expect(h).toContain('125 percent')
    expect(h).toContain('92 percent')
    expect(h).toContain('70.6 degrees')
    expect(h).toContain('6.7 degrees')
    expect(h).toContain('1.25')
    expect(h).toContain('2.35')
    expect(h).toContain('0.707')
    expect(h).toContain('release gives only the two percentages')
    expect(h).toContain('Our arithmetic')
  })

  it('the M87 picture has its alt text, labels, credit, licence and source line', () => {
    const h = html()
    expect(h).toContain('images/spacetime-m87/m87-jet-hst1-esahubble-opo0916h.jpg')
    expect(h).toContain('A blue-toned close-up from Hubble')
    expect(h).toContain('17 July 2002')
    expect(h).toContain('153 parsecs')
    expect(h).toContain('NASA, ESA and J. Madrid')
    expect(h).toContain('Creative Commons Attribution 4.0')
    expect(h).toContain('read on esahubble.org/copyright')
    expect(h).toContain('our inference')
  })

  it('point 9 shows the HST-1 numbers from the module, including the 2026 values that disagree, and says the page does not choose', () => {
    const h = html()
    expect(h).toContain('9. How sure are we, and what is still open.')
    expect(h).toContain('6.3 ± 0.4')
    expect(h).toContain('6.6 ± 0.9')
    expect(h).toContain('1.04 ± 0.04')
    expect(h).toContain('2.1 ± 0.05')
    expect(h).toContain('This page does not choose')
    expect(h).toContain('wave or a shock')
    expect(h).toContain('Greek letters are shown as small pictures')
  })

  it('point 10 names experiments 7 to 10 by title, and the source note says what was not read', () => {
    const h = html()
    expect(h).toContain('10. Where next?')
    expect(h).toContain('Where is the star?')
    expect(h).toContain('Does the color change?')
    expect(h).toContain('The traveler')
    expect(h).toContain('What does a fast cube look like?')
    expect(h).toContain('Source note.')
    expect(h).toContain('Not')
    expect(h).toContain('Whitney and others 1971')
    expect(h).not.toContain('NaN')
  })

  it('the points come in order 7, 8, 9, 10, and the explanation includes them after point 6', () => {
    const h = html()
    const marks = ['7. You already', '8. A real jet', '9. How sure', '10. Where next']
    const at = marks.map((m) => h.indexOf(m))
    expect(at.every((i) => i >= 0)).toBe(true)
    expect([...at].sort((a, b) => a - b)).toEqual(at)
  })

  it('the page at rest does not show Going further or the new points', () => {
    const h = renderToStaticMarkup(createElement(SeeingThePastExperiment, {}))
    expect(h).not.toContain('Going further')
    expect(h).not.toContain('8. A real jet.')
    expect(h).not.toContain('esahubble.org/images/opo0916h')
  })
})
