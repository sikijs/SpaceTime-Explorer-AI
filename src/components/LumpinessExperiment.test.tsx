import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { LumpinessExperiment } from './LumpinessExperiment'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')

describe('Cosmic Horizons 3: Start over on the first screen', () => {
  const page = html(createElement(LumpinessExperiment))

  it('shows a Start over button from the start, greyed out because there is nothing to clear', () => {
    expect(page).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })

  it('has no "Change prediction" button and no lock note before the first Run', () => {
    expect(page).not.toContain('Change prediction')
    expect(page).not.toContain('Your prediction is locked')
  })
})

describe('Cosmic Horizons 3: the re-audit introduction (hook, pictures, links, dates)', () => {
  const page = html(createElement(LumpinessExperiment))
  const intro = page.slice(0, page.indexOf('Part 1: Predict, then watch'))

  it('opens with the hook, before "The question", and does not say what KiDS-Legacy or DES found (§12)', () => {
    const hook = page.indexOf('A map of something you cannot see.')
    expect(hook).toBeGreaterThan(-1)
    expect(hook).toBeLessThan(page.indexOf('The question.'))
    const hookText = page.slice(hook, page.indexOf('The question.'))
    expect(hookText).toContain('As of December 2026')
    expect(hookText).not.toMatch(/0\.815|0\.73|2\.0 |2\.3 |agree with the microwave|KiDS-Legacy|Year 6/i)
  })

  it('shows the four pictures with their credit lines and licences, all above Part 1, each with its own "Where the real picture comes from"', () => {
    for (const file of [
      'cosmic-horizons-3/cosmos-dark-matter-map-heic0701a.jpg',
      'cosmic-horizons-3/vst-paranal-l1002283.jpg',
      'cosmic-horizons-3/kids-dark-matter-eso1528c.jpg',
      'cosmic-horizons-3/blanco-decam-noirlab2027f.jpg',
    ])
      expect(intro).toContain(file)
    expect(intro).toContain('NASA, ESA and R. Massey (California Institute of Technology)')
    expect(intro).toContain('Credit: ESO.')
    expect(intro).toContain('Kilo-Degree Survey Collaboration/A. Tudorica &amp; C. Heymans/ESO')
    expect(intro).toContain('CTIO/NOIRLab/DOE/NSF/AURA/R. Hahn (Fermi National Accelerator Laboratory)')
    expect(intro.match(/Creative Commons Attribution 4\.0 \(CC BY 4\.0\)/g)?.length).toBe(4)
    expect(intro.match(/Where the real picture comes from/g)?.length).toBe(4)
  })

  it('replaces the out-of-date ESA page with two pages read on 2026-12-08, before the run', () => {
    expect(page).not.toContain('sci.esa.int/web/euclid')
    expect(intro).toContain('https://esahubble.org/news/heic0701/')
    expect(intro).toContain('https://www.esa.int/ESA_Multimedia/Images/2023/05/What_Euclid_will_measure_weak_lensing')
  })

  it('keeps every result-stating page out of the page until the results, and the three new ones are among the links after them', () => {
    expect(intro).not.toContain('universiteitleiden.nl')
    expect(intro).not.toContain('news.fnal.gov/2026/01')
    expect(intro).not.toContain('aura-astronomy.org')
  })

  it('says December 2026 in the status line and the links line, and never October 2026', () => {
    expect(page).toContain('as of December 2026): Contested')
    expect(page).toContain('page was written as of December 2026, and each link was read on 8 December 2026.')
    expect(page).not.toContain('October 2026')
  })
})

describe('Cosmic Horizons 3: the new result-stating links and the tutor\'s date (read from the source, because both sit behind the run)', () => {
  const experiment = readFileSync(join(__dirname, 'LumpinessExperiment.tsx'), 'utf8')
  const tutor = readFileSync(join(__dirname, 'LumpinessTutor.tsx'), 'utf8')

  it('lists the Leiden, Fermilab and AURA pages inside the block that follows the results', () => {
    const after = experiment.slice(experiment.indexOf('More to read, now that you have seen the results.'))
    for (const url of [
      'https://www.universiteitleiden.nl/en/news/2025/03/kids-doesnt-shake-up-cold-dark-matter-model-after-all',
      'https://news.fnal.gov/2026/01/dark-energy-survey-scientists-release-new-analysis-of-how-the-universe-expands/',
      'https://www.aura-astronomy.org/blog/2026/01/22/dark-energy-survey-scientists-release-analysis-of-all-six-years-of-survey-data/',
    ])
      expect(after).toContain(url)
  })

  it('says "As of December 2026" in the tutor and no longer "October 2026"', () => {
    expect(tutor).toContain('As of December 2026, the question')
    expect(tutor).not.toContain('October 2026')
  })
})
