import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { GUIDE_MASS_BUTTONS, energyMarks, protonPairAnnihilationJoules, restEnergyJoules } from '../physics/energyMomentum'
import { EnergyMomentumExperiment } from './EnergyMomentumExperiment'
import { EnergyMomentumFieldGuide, joulesText, kgText, lampText, sciText } from './EnergyMomentumFieldGuide'

// Render checks only (no browser): the opening hook and the field guide of Step 10 (2026-12-19). The guide's place after Section C's tutor explanation cannot be reached by a static
// render and is checked in Chrome (CLAUDE.md §28.4).
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const render = (el: Parameters<typeof renderToStaticMarkup>[0]) => clean(renderToStaticMarkup(el))
const occurrences = (h: string, text: string) => h.split(text).length - 1

const page = render(createElement(EnergyMomentumExperiment, {}))
const hook = page.slice(page.indexOf('data-testid="energy-momentum-hook"'), page.indexOf('This chapter has three sections'))
const hookText = hook.replace(/^[^>]*>/, '').replace(/<[^>]*>/g, ' ')
const guide = render(createElement(EnergyMomentumFieldGuide))
const guideText = guide.replace(/<[^>]*>/g, ' ')

describe('opening hook (Step 10, 2026-12-19)', () => {
  it('opens the page with the hook, from CERN, in CERN\'s words', () => {
    expect(page.indexOf('energy-momentum-hook')).toBeGreaterThan(-1)
    expect(page.indexOf('energy-momentum-hook')).toBeLessThan(page.indexOf('This chapter has three sections'))
    for (const part of ['In November 2025, CERN loaded antimatter onto a lorry.', 'BASE-STEP trapped antiprotons inside a special transportable ion trap and loaded them onto a lorry', 'between 100 and 1000 antiparticles', 'gives no distance, time or result for the journey', '19 December 2026']) expect(hook).toContain(part)
  })

  it('says nothing about annihilation, the energy released, masses adding or E = mc² (CLAUDE.md §12)', () => {
    for (const word of ['annihilat', 'millionth', 'joule', 'e = mc', 'turn into', 'lump', 'converting', 'heavier', 'photon']) expect(hookText.toLowerCase()).not.toContain(word)
  })
})

describe('field guide (Step 10, 2026-12-19)', () => {
  it('is not on the page before Section C\'s explanation, and has seven sections', () => {
    expect(page).not.toContain('The energy, momentum and mass field guide')
    expect(guide.match(/<h4/g)?.length).toBe(7)
  })

  it('embeds no picture (CERN\'s terms do not let a page pass its images on) and says so', () => {
    expect(occurrences(guide, '<img ')).toBe(0)
    expect(guideText).toContain('CERN’s terms of use for its images do not let a page like this pass them on to others')
  })

  it('the ruler, buttons, slider and tables carry the module numbers, and nothing is NaN', () => {
    expect(guide).toContain('A ruler of energy: from one electron to the Sun’s light in a second')
    expect(guide).toContain('Try a mass (trial values)')
    for (const b of GUIDE_MASS_BUTTONS) expect(guide).toContain(b.label)
    for (const m of energyMarks()) {
      expect(guide).toContain(m.label)
      expect(guide).toContain(sciText(m.joules))
    }
    expect(guide).toContain('Six real energies, and the mass each is worth')
    expect(guide).toContain('CERN’s figures beside this page’s arithmetic')
    expect(guide).not.toContain('NaN')
    expect(guide).not.toContain('undefined')
    expect(guide).not.toContain('Infinity')
  })

  it('the worked moment: a kilogram is 9 × 10¹⁶ J and runs a 100 W bulb for 28 million years; the Sun\'s second is worth NASA\'s 4.26 × 10⁹ kg within 1 percent', () => {
    expect(guideText).toContain('= 8.99 × 10¹⁶ joules')
    expect(guideText).toContain('would run it for 28 million years')
    expect(guideText).toContain('NASA’s figure for what the Sun converts in a second, 4.26 × 10⁹ kilograms')
  })

  it('checks CERN\'s figures: 3 × 10⁻⁷ J for the trap, about 527 J for 3.5 trillion antiprotons, 5 × 10⁻¹⁶ kg for 300 billion, and says CERN\'s figures do not all fit together', () => {
    expect(guideText).toContain(sciText(protonPairAnnihilationJoules(1000)))
    expect(guideText).toContain('3.5 trillion antiprotons')
    expect(guideText).toContain('527 J')
    expect(guideText).toContain('300 billion antiprotons weigh 5 × 10⁻¹⁶ kg')
    expect(guideText).toContain('do not all fit together')
    expect(guideText).toContain('this guide does not decide')
  })

  it('draws nothing in white (white is the learner\'s guess only) and gives no verdict on a guess', () => {
    expect(guide.toLowerCase()).not.toMatch(/#fff\b|#ffffff|"white"/)
    expect(guideText).not.toMatch(/\b(wrong|matched|correct|incorrect)\b|your guess/i)
  })

  it('gives two new links that open in a new tab, and says no plain electron-volt or E = mc² page was found', () => {
    expect(occurrences(guide, 'target="_blank"')).toBe(2)
    for (const href of ['home.cern/base-experiment-takes-big-step-towards-portable-antimatter', 'home.cern/science/experiments/base']) expect(guide).toContain(href)
    expect(guideText).toContain('no plain official page was found')
  })

  it('formats numbers', () => {
    expect(sciText(restEnergyJoules(1))).toBe('9 × 10¹⁶')
    expect(sciText(restEnergyJoules(1), 3)).toBe('8.99 × 10¹⁶')
    expect(sciText(14495, 3)).toBe('14500')
    expect(sciText(25)).toBe('25')
    expect(joulesText(3e-7)).toBe('3 × 10⁻⁷ J')
    expect(kgText(1)).toBe('1 kg')
    expect(lampText(500)).toBe('5 seconds')
    expect(lampText(restEnergyJoules(1))).toBe('28 million years')
  })
})
