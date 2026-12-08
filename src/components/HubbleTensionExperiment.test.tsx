import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { HubbleTensionExperiment } from './HubbleTensionExperiment'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')

describe('Cosmic Horizons 1: Start over on the first screen', () => {
  const page = html(createElement(HubbleTensionExperiment))

  it('shows a Start over button from the start, greyed out because there is nothing to clear', () => {
    expect(page).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })

  it('has no "Change prediction" button and no lock note before the first Run', () => {
    expect(page).not.toContain('Change prediction')
    expect(page).not.toContain('Your prediction is locked')
  })
})

describe('Cosmic Horizons 1: the re-audit introduction (hook, pictures, links, words)', () => {
  const page = html(createElement(HubbleTensionExperiment))
  const intro = page.slice(0, page.indexOf('Part 1: Predict, then watch'))

  it('opens with the hook, before "The question", and does not say whether the two answers match', () => {
    const hook = page.indexOf('Two ways to read one number.')
    expect(hook).toBeGreaterThan(-1)
    expect(hook).toBeLessThan(page.indexOf('The question.'))
    const hookText = page.slice(hook, page.indexOf('The question.'))
    expect(hookText).toContain('about 380,000 years old')
    expect(hookText).toContain('do they match?')
    expect(hookText).not.toMatch(/do not match|disagree|differ|tension|sigma/i)
  })

  it('shows the four pictures with their credit lines and licences, all above Part 1', () => {
    for (const file of ['cosmic-horizons-1/three-steps-to-hubble-constant.jpg', 'cosmic-horizons-1/rs-puppis-heic1323a.jpg', 'cosmology-darkenergy/sn1994d-opo9919i.jpg', 'cosmology-cmb/cobe-wmap-planck-pia16874.jpg'])
      expect(intro).toContain(file)
    expect(intro).toContain('NASA, ESA, A. Feild (STScI), and A. Riess (STScI/JHU)')
    expect(intro).toContain('Acknowledgment: H. Bond (STScI and Penn State University)')
    expect(intro).toContain('Creative Commons Attribution 4.0 (CC BY 4.0)')
    expect(intro).toContain('NASA/JPL-Caltech/ESA')
    expect(intro.match(/Where the real picture comes from/g)?.length).toBe(4)
  })

  it('takes the ladder ranges in the caption from the physics module', () => {
    expect(intro).toContain('0 to 10 thousand light-years')
    expect(intro).toContain('10 thousand to 100 million light-years')
    expect(intro).toContain('100 million to 1 billion light-years')
  })

  it('does not show the Webb picture or any result-stating link before the run (§12)', () => {
    expect(page).not.toContain('Uncrowding')
    expect(page).not.toContain('noirlab.edu')
    expect(page).not.toContain('persists')
  })

  it('lists the new plain pages, each opening in a new tab', () => {
    for (const url of [
      'https://sci.esa.int/web/planck/-/60500-plancks-view-of-the-cosmic-microwave-background',
      'https://starchild.gsfc.nasa.gov/docs/StarChild/questions/cepheids.html',
      'https://science.nasa.gov/mission/roman-space-telescope/type-ia-supernovae',
      'https://science.nasa.gov/missions/hubble/hubble-and-gaia-team-up-to-fuel-cosmic-conundrum/',
      'https://supernova.eso.org/exhibition/1111/?lang=en',
      'https://home.cern/science/physics/12-steps-idea-discovery/',
    ])
      expect(page).toMatch(new RegExp(`href="${url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*target="_blank"`))
  })

  it('adds the new terms to the collapsed words box', () => {
    const box = page.slice(page.indexOf('<details'))
    for (const term of ['Parallax', 'Cepheid and the period-luminosity relation', 'Standard candle', 'Redshift', 'Magnitude']) expect(box).toContain(term)
    expect(page).not.toContain('<details open')
  })
})
