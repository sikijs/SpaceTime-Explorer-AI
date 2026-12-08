import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { EvolvingDarkEnergyExperiment } from './EvolvingDarkEnergyExperiment'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')

describe('Cosmic Horizons 2: Start over on the first screen', () => {
  const page = html(createElement(EvolvingDarkEnergyExperiment))

  it('shows a Start over button from the start, greyed out because there is nothing to clear', () => {
    expect(page).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })

  it('has no "Change prediction" button and no lock note before the first Run', () => {
    expect(page).not.toContain('Change prediction')
    expect(page).not.toContain('Your prediction is locked')
  })
})

describe('Cosmic Horizons 2: the re-audit introduction (hook, pictures, links, dates)', () => {
  const page = html(createElement(EvolvingDarkEnergyExperiment))
  const intro = page.slice(0, page.indexOf('Part 1: Predict, then watch'))

  it('opens with the hook, before "The question", and does not give away either prediction (§12)', () => {
    const hook = page.indexOf('A giant map, and a hint.')
    expect(hook).toBeGreaterThan(-1)
    expect(hook).toBeLessThan(page.indexOf('The question.'))
    const hookText = page.slice(hook, page.indexOf('The question.'))
    expect(hookText).toContain('As of December 2026')
    expect(hookText).not.toMatch(/recalibrat|weaker|fell|fade|small|percent|3\.2|2\.7/i)
  })

  it('shows the three pictures with their credit lines and licences, all above Part 1, each with its own "Where the real picture comes from"', () => {
    for (const file of [
      'cosmic-horizons-2/desi-on-mayall-telescope-noirlab-mayall-desi-1.jpg',
      'cosmic-horizons-2/desi-focal-plane-noirlab2117c.jpg',
      'cosmology-darkenergy/sn1994d-opo9919i.jpg',
    ])
      expect(intro).toContain(file)
    expect(intro).toContain('KPNO/NOIRLab/NSF/AURA/P. Marenfeld')
    expect(intro).toContain('Credit: DESI collaboration.')
    expect(intro).toContain('NASA/ESA, The Hubble Key Project Team and The High-Z Supernova Search Team')
    expect(intro.match(/Creative Commons Attribution 4\.0 \(CC BY 4\.0\)/g)?.length).toBe(3)
    expect(intro.match(/Where the real picture comes from/g)?.length).toBe(3)
  })

  it('does not show the held-back map slice or the BAO graphic, or any result-stating link, before the run (§12)', () => {
    for (const absent of ['noirlab2512b', 'noirlab2408e', 'Dovekie', '2511.07517', '2607.27410', 'desi.lbl.gov/2026']) expect(page).not.toContain(absent)
  })

  it('lists the three new plain pages, each opening in a new tab', () => {
    for (const url of [
      'https://news.fnal.gov/2025/03/desi-opens-access-to-the-largest-3d-map-of-the-universe-yet/',
      'https://www.darkenergysurvey.org/darchive/type-ia-supernovae-how-des-used-exploding-stars-to-measure-dark-energy/',
      'https://www2.lbl.gov/supernova/',
    ])
      expect(page).toMatch(new RegExp(`href="${url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*target="_blank"`))
  })

  it('says December 2026 in the status line and the links line, and never October 2026', () => {
    expect(page).toContain('as of December 2026): Contested')
    expect(page).toContain('This page was written as of December 2026, and each link was read on 8 December 2026.')
    expect(page).not.toContain('October 2026')
  })
})

describe('Cosmic Horizons 2: the tutor\'s closing date (the explanation is behind three questions, so the source is read)', () => {
  it('says "As of December 2026" and no longer "October 2026"', () => {
    const source = readFileSync(join(__dirname, 'EvolvingDarkEnergyTutor.tsx'), 'utf8')
    expect(source).toContain('As of December 2026, nobody can say whether dark energy changes.')
    expect(source).not.toContain('October 2026')
  })
})
