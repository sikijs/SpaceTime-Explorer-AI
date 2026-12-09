import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { NeutrinoMassExperiment } from './NeutrinoMassExperiment'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')

describe('Cosmic Horizons 4: Start over on the first screen', () => {
  const page = html(createElement(NeutrinoMassExperiment))

  it('shows a Start over button from the start, greyed out because there is nothing to clear', () => {
    expect(page).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })

  it('has no "Change prediction" button and no lock note before the first Run', () => {
    expect(page).not.toContain('Change prediction')
    expect(page).not.toContain('Your prediction is locked')
  })
})

describe('Cosmic Horizons 4: the re-audit introduction (hook, pictures, links, dates)', () => {
  const page = html(createElement(NeutrinoMassExperiment))
  const intro = page.slice(0, page.indexOf('Part 1: Predict, then watch'))

  it('opens with the hook, before "The question", and gives no limit, no floor and no verdict on agreement (§12)', () => {
    const hook = page.indexOf('Weighing a ghost.')
    expect(hook).toBeGreaterThan(-1)
    expect(hook).toBeLessThan(page.indexOf('The question.'))
    const hookText = page.slice(hook, page.indexOf('The question.')).replace(/<[^>]+>/g, '')
    expect(hookText).toContain('As of December 2026')
    expect(hookText).toContain('Do the laboratory and the sky agree?')
    expect(hookText).not.toMatch(/\d\.\d|\beV\b|floor|ceiling|disagree|tension/i)
  })

  it('shows the three pictures with their credits above Part 1, each with its own "Where the real picture comes from"', () => {
    for (const file of [
      'cosmic-horizons-4/katrin-main-spectrometer-kit-pi2025029.jpg',
      'cosmic-horizons-2/desi-on-mayall-telescope-noirlab-mayall-desi-1.jpg',
      'cosmology-cmb/cobe-wmap-planck-pia16874.jpg',
    ])
      expect(intro).toContain(file)
    expect(intro).toContain('Credit: M. Zacher / KATRIN Coll.')
    expect(intro).toContain('KIT states no licence for this picture')
    expect(intro).toContain('for pedagogic, scientific or private purposes, with the source indicated')
    expect(intro).toContain('KPNO/NOIRLab/NSF/AURA/P. Marenfeld')
    expect(intro).toContain('NASA/JPL-Caltech/ESA')
    expect(intro.match(/Where the real picture comes from/g)?.length).toBe(3)
  })

  it('replaces the out-of-date ESA BAO page with Fermilab\'s DESI map page, before the run', () => {
    expect(page).not.toContain('sci.esa.int/web/euclid')
    expect(intro).toContain('https://news.fnal.gov/2025/03/desi-opens-access-to-the-largest-3d-map-of-the-universe-yet/')
  })

  it('keeps KIT\'s press release (which states KATRIN\'s 0.45 eV) and the papers out of the page until the results (§12)', () => {
    expect(intro).not.toContain('pi_2025_029')
    expect(intro).not.toContain('0.45 eV')
    expect(intro).toContain('KIT press release 029/2025 (11 April 2025)')
    expect(intro).not.toContain('arxiv.org/abs/2607.27410')
  })

  it('says December 2026 in the status line and the links line (naming the three Fermilab pages that could not be opened), and never October 2026', () => {
    expect(page).toContain('as of December 2026): Contested')
    expect(page).toContain('each link was read on 8 December 2026, except three Fermilab pages that could not be opened that day.')
    expect(page).not.toContain('October 2026')
  })
})

describe('Cosmic Horizons 4: the links after the results (read from the source, because they sit behind the run)', () => {
  const source = readFileSync(join(__dirname, 'NeutrinoMassExperiment.tsx'), 'utf8')
  const after = source.slice(source.indexOf('More to read, now that you have seen the results.'))

  it('lists KIT\'s release after the results, and notes KATRIN\'s Science publication and the Allali and Notari range', () => {
    expect(after).toContain('https://www.kit.edu/kit/english/pi_2025_029_astroparticle-physics-neutrinos-weigh-less-than-0-45-electronvolts.php')
    expect(after).toContain('published in the journal <em>Science</em> in April 2025')
    expect(after).toContain('0.10 eV or 0.12 eV, depending on the set of supernovae used')
  })

  it('describes arXiv:2503.14738 as the BAO and dark-energy paper, not a neutrino paper', () => {
    expect(after).toContain('It is not a neutrino paper')
  })
})
