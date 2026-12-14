import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { chirpRunSummary, firstAndLastSwing, graphHalfRange } from '../physics/gravitationalWaveChirpExperiment'
import { energyRunSummary } from '../physics/gravitationalWaveEnergyExperiment'
import type { EnergyChoice } from '../physics/gravitationalWaveEnergyExperiment'
import {
  ArmGraphCaption,
  ArmsCaption,
  EnergyCaption,
  EnergyGraph,
  GravitationalWaveEnergyExperiment,
} from './GravitationalWaveEnergyExperiment'
import { GravitationalWaveEnergyFieldGuide } from './GravitationalWaveEnergyFieldGuide'
import {
  GravitationalWaveEnergyBinaryPulsar,
  GravitationalWaveEnergyLinks,
  GravitationalWaveEnergyMassToEnergy,
  GravitationalWaveEnergyPeakRate,
  GravitationalWaveEnergyTutor,
} from './GravitationalWaveEnergyTutor'

// Render checks only (no browser): nothing crashes, no "NaN" is drawn, and the white guess mark appears exactly when
// the run has begun. They do not check how the page looks.
const CHOICES: EnergyChoice[] = ['increases', 'decreases', 'stays-the-same']
const MASSES = [0.2, 0.3, 0.5, 1, 3, 6]

describe('the energy page renders', () => {
  it('the whole page renders at rest, with no guess mark and no formulas yet', () => {
    const html = renderToStaticMarkup(createElement(GravitationalWaveEnergyExperiment, {}))
    expect(html).toContain('Part 1: Predict, then watch')
    expect(html).toContain('Words and formulas')
    expect(html).toContain('Want to know more?')
    expect(html).not.toContain('YOUR GUESS:') // the drawn mark's text; the introduction names the box in words
    expect(html).not.toContain('Change prediction')
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/) // always visible, greyed out until there is something to clear
    expect(html).not.toContain('Formula: orbital energy left')
    expect(html).not.toContain('NaN')
  })

  it('the energy graph draws the white guess only once the run has begun, for every guess and mass', () => {
    for (const mass of MASSES) {
      const total = energyRunSummary(mass).cutoffTime
      for (const guess of CHOICES) {
        const before = renderToStaticMarkup(createElement(EnergyGraph, { mass, time: 0, started: false, done: false, pink: false, guess, label: 'x' }))
        expect(before).not.toContain('YOUR GUESS:')
        for (const [time, done] of [[total / 2, false], [total, true]] as const) {
          const html = renderToStaticMarkup(createElement(EnergyGraph, { mass, time, started: true, done, pink: false, guess, label: 'x' }))
          expect(html).toContain('YOUR GUESS:')
          expect(html).not.toContain('NaN')
        }
      }
    }
  })

  it('Drawing C carries pink marks that follow the mass, and the end label only after the run', () => {
    for (const mass of MASSES) {
      const s = energyRunSummary(mass)
      const rest = renderToStaticMarkup(createElement(EnergyGraph, { mass, time: 0, started: false, done: false, pink: true, guess: 'decreases', label: 'x' }))
      expect(rest).toContain(`YOUR MASS: starts at ${s.startEnergy.toFixed(3)}`)
      expect(rest).not.toContain(' radiated</tspan>') // the pink end label appears only after the run
      const done = renderToStaticMarkup(createElement(EnergyGraph, { mass, time: s.cutoffTime, started: true, done: true, pink: true, guess: 'decreases', label: 'x' }))
      expect(done).toContain(`${s.finalRemainingEnergy.toFixed(3)} left, </tspan>`) // the end label is on two lines
      expect(done).toContain(`${s.finalRadiatedEnergy.toFixed(3)} radiated</tspan>`)
      expect(done).not.toContain('NaN')
    }
  })

  it('the captions render before and after a run for every mass, with the look-for items only after', () => {
    for (const mass of MASSES) {
      const arms = chirpRunSummary(mass)
      const swing = firstAndLastSwing(mass)
      const energy = energyRunSummary(mass)
      for (const pink of [false, true]) {
        const pre = [
          renderToStaticMarkup(createElement(ArmsCaption, { name: 'X', summary: arms, done: false, pink })),
          renderToStaticMarkup(createElement(ArmGraphCaption, { name: 'X', summary: arms, swing, half: graphHalfRange(mass), done: false, pink })),
          renderToStaticMarkup(createElement(EnergyCaption, { name: 'X', summary: energy, done: false, pink, guess: 'increases' })),
        ]
        const post = [
          renderToStaticMarkup(createElement(ArmsCaption, { name: 'X', summary: arms, done: true, pink })),
          renderToStaticMarkup(createElement(ArmGraphCaption, { name: 'X', summary: arms, swing, half: graphHalfRange(mass), done: true, pink })),
          renderToStaticMarkup(createElement(EnergyCaption, { name: 'X', summary: energy, done: true, pink, guess: 'increases' })),
        ]
        for (const html of pre) {
          expect(html).toContain('Where the real picture comes from')
          expect(html).not.toContain('What to look for')
          expect(html).not.toContain('NaN')
        }
        for (const html of post) {
          expect(html).toContain('What to look for')
          expect(html).toContain('Look at:')
          expect(html).not.toContain('NaN')
        }
      }
    }
  })

  it('the worked moment for mass 0.3 shows the draft numbers', () => {
    const html = renderToStaticMarkup(createElement(EnergyCaption, { name: 'Picture 3', summary: energyRunSummary(0.3), done: true, pink: false, guess: 'decreases' }))
    expect(html).toContain('0.210')
    expect(html).toContain('0.090')
    expect(html).toContain('0.030')
    expect(html).toContain('0.270')
  })

  it('the tutor renders its first question without giving the answer', () => {
    for (const guess of CHOICES) {
      const html = renderToStaticMarkup(createElement(GravitationalWaveEnergyTutor, { energyPrediction: guess }))
      expect(html).toContain('Picture 3')
      expect(html).not.toContain('it always decreases')
    }
  })
})

const plain = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')

describe('Gravitational Waves 3: the added introduction and tutor points', () => {
  it('the introduction has the recap, and says nothing about energy leaving, the pulsar or Hulse and Taylor before the run (§12)', () => {
    const page = plain(createElement(GravitationalWaveEnergyExperiment, {}))
    expect(page).toContain('What this page builds on.')
    const recap = page.slice(page.indexOf('What this page builds on.'), page.indexOf('Reading a line that shows an amount over time.'))
    expect(recap).not.toMatch(/Hulse|Taylor|pulsar|loses? (orbital )?energy|carr(y|ies) (away )?energy|shrink/i)
  })

  it('point 6 gives 1974, 21,000 light-years, one half of one percent, 1993 and 41 years, and credits LIGO Lab', () => {
    const p = plain(createElement(GravitationalWaveEnergyBinaryPulsar))
    for (const text of ['1974', '21,000 light-years', 'PSR B1913+16', 'one half of one percent', '1993', '41 years', 'LIGO Lab', 'indirect']) expect(p).toContain(text)
  })

  it('point 7 takes its numbers from the module: 5.97 × 10³⁰ kg and about 5.4 × 10⁴⁷ joules, and flags the arithmetic as the page\'s own', () => {
    const p = plain(createElement(GravitationalWaveEnergyMassToEnergy))
    for (const text of ['5.97 × 10³⁰', '5.4 × 10⁴⁷', '299,792,458', 'this page’s own']) expect(p).toContain(text)
  })

  it('point 8 gives the paper\'s peak rate, 0.015 seconds and both LIGO comparisons', () => {
    const p = plain(createElement(GravitationalWaveEnergyPeakRate))
    for (const text of ['3.6 × 10⁵⁶', '200 Suns', '0.015 seconds', 'more than ten times', 'about 50 times']) expect(p).toContain(text)
  })

  it('lists two links that open in a new tab, and says why no Nobel page is linked', () => {
    const l = plain(createElement(GravitationalWaveEnergyLinks))
    expect(l.match(/<a /g)?.length).toBe(2)
    expect(l.match(/target="_blank"/g)?.length).toBe(2)
    expect(l).toContain('Nobel Prize’s own page could not be read')
  })
})

describe('Gravitational Waves 3: no lock note before the first Run', () => {
  it('says nothing about a locked prediction on the first screen', () => {
    const page = renderToStaticMarkup(createElement(GravitationalWaveEnergyExperiment, {}))
    expect(page).not.toContain('Your prediction is locked')
  })
})

describe('Gravitational Waves 3 field guide (Step 10)', () => {
  const guide = () => renderToStaticMarkup(createElement(GravitationalWaveEnergyFieldGuide))

  it('has its heading and all seven sections', () => {
    const h = guide()
    expect(h).toContain('The energy field guide')
    for (const title of [
      'Myth, fact or still a mystery?',
      'The pair of stars that is slowly shrinking',
      'The energy bookkeeping of GW150914, with a picture',
      'Two pairs, one process',
      'A timeline',
      'How sure are we?',
      'Where the sources differ, and what this guide does not tell you',
    ]) {
      expect(h).toContain(title)
    }
  })

  it('draws the two-bar picture with labelled pieces, a caption with the three-part look-for items, and no NaN', () => {
    const h = guide()
    for (const label of ['Before the merger', 'After the merger', 'final black hole', 'left as gravitational waves']) expect(h).toContain(label)
    for (const x of ['How to read this picture.', 'A worked moment.', 'Look at:', 'What it means:', 'Why it matters:', 'Where the real picture comes from.']) expect(h).toContain(x)
    expect(h).toContain('65 − 62 = 3')
    expect(h).not.toContain('NaN')
  })

  it('works the numbers: 1,131 orbits, 3.5 metres a year, 4.6 percent, 0.17 against 0.16 percent', () => {
    const h = guide()
    for (const x of ['1,131 orbits', '3.5 metres', '4.6 percent', '0.17 percent below 1', '0.16 percent', '0.9983 ± 0.0016', '75 microseconds', '300 million years']) expect(h).toContain(x)
  })

  it('shows the source differences and the Nobel page gap, and no copied image', () => {
    const h = guide()
    for (const x of ['500,000 km', 'about a million miles apart', 'every eight hours', 'could not be read']) expect(h).toContain(x)
    expect(h).not.toContain('<img')
  })

  it('has three links that open in a new tab, none repeated from the page’s own lists', () => {
    const h = guide()
    expect((h.match(/target="_blank"/g) ?? []).length).toBe(3)
    expect(h).toContain('1606.02744')
    expect(h).not.toContain('ligo.org')
    expect(h).not.toContain('1602.03837')
  })

  it('appears only in the tutor’s explained state', () => {
    expect(renderToStaticMarkup(createElement(GravitationalWaveEnergyTutor, { energyPrediction: 'decreases' }))).not.toContain('The energy field guide')
    expect(renderToStaticMarkup(createElement(GravitationalWaveEnergyExperiment))).not.toContain('The energy field guide')
  })
})
