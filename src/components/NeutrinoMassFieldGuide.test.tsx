import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { GUIDE_LINKS, NeutrinoMassFieldGuide } from './NeutrinoMassFieldGuide'
import { NeutrinoMassExperiment } from './NeutrinoMassExperiment'
import { NEUTRINO_TIMELINE } from '../physics/neutrinoMass'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')

describe('Cosmic Horizons 4: the field guide (re-audit step 3)', () => {
  const guide = html(createElement(NeutrinoMassFieldGuide))

  it('has six numbered sections and an opening that dates the guide', () => {
    for (let n = 1; n <= 6; n++) expect(guide).toContain(`<h4 style="margin:0 0 0.75rem;color:#7c3aed;font-size:1.125rem">${n}. `)
    expect(guide).toContain('Everything here is as of December 2026')
    expect(guide).toContain('What this guide does not tell you')
  })

  it('hides the quiz answers until the button is pressed', () => {
    expect(guide.match(/Show the answer/g)?.length).toBe(3)
    const quiz = guide.slice(guide.indexOf('1. Myth, fact or still a mystery?'), guide.indexOf('2. The sky’s map'))
    expect(quiz).not.toContain('Not settled.')
    expect(quiz).not.toContain('nearly identical')
    expect(quiz).not.toContain('0.0989')
  })

  it('credits the DESI map slice, says it is artwork, marks "our reading", and says where each part comes from', () => {
    expect(guide).toContain('images/cosmic-horizons-4/desi-year3-data-slice-noirlab2512b.jpg')
    expect(guide).toContain('Credit: DESI Collaboration/DOE/KPNO/NOIRLab/NSF/AURA/R. Proctor.')
    expect(guide).toContain('Creative Commons Attribution 4.0 (CC BY 4.0)')
    expect(guide).toContain('NOIRLab lists it as artwork')
    expect(guide).toContain('<em>Our reading:</em>')
    expect(guide).toContain('Where the real picture comes from')
  })

  it('puts every link in a new tab, with no duplicates and none of the pages that were blocked, held back or unconfirmed', () => {
    const hrefs = Object.values(GUIDE_LINKS).map((l) => l.href)
    expect(hrefs).toHaveLength(9)
    expect(new Set(hrefs).size).toBe(hrefs.length)
    expect(guide).toMatch(/href="https:\/\/www\.kit\.edu\/kit\/english\/pi_2025_029[^"]*"[^>]*target="_blank"/)
    for (const bad of ['neutrinos.fnal.gov', 'energy.gov', 'katrin.kit.edu', 'ihep', 'lbl.gov/newscenter']) expect(hrefs.join(' ')).not.toContain(bad)
  })

  it('starts the sliders with a massless lightest neutrino in the normal ordering: total 0.0588 eV, below the 0.0592 ceiling, and a largest lightest mass of 0.0004 eV', () => {
    expect(guide).toContain('The three masses add up to <strong>0.0588 eV</strong>')
    expect(guide).toContain('this total is <strong>below</strong> it')
    expect(guide).toContain('<strong>0.0004 eV</strong>')
    expect(guide).toContain('Normal ordering')
    expect(guide).toContain('Inverted ordering')
  })

  it('takes the quiz numbers from the module: the two floors and the ratio 1.007 (shown only after pressing the button, so read from the source)', async () => {
    const { readFileSync } = await import('node:fs')
    const { join } = await import('node:path')
    const source = readFileSync(join(__dirname, 'NeutrinoMassFieldGuide.tsx'), 'utf8')
    expect(source).toContain("oscillationFloor('normal')")
    expect(source).toContain("oscillationFloor('inverted')")
    expect(source).toContain("roomUnder(DESI_JULY_2026.value, 'normal')")
  })

  it('lists the seven timeline events with the limits from the module, and none for NuFIT, the negative-mass paper or JUNO', () => {
    expect(guide.match(/<li style="margin:0 0 0\.6rem/g)?.length).toBe(NEUTRINO_TIMELINE.length)
    for (const v of ['0.12 eV', '0.45 eV', '0.0642 eV', '0.0592 eV']) expect(guide).toContain(`<strong>${v}</strong>`)
    expect(guide).toContain('Limit: <strong>0.45 eV</strong> for one kind of neutrino.')
    const june = guide.slice(guide.indexOf('June 2026.'), guide.indexOf('July 2026.'))
    expect(june).not.toContain('Ceiling on the sum')
    expect(june).toContain('mass ordering is not settled')
  })

  it('quotes the July 2026 DESI paper in section 5 and says where each quote was checked', () => {
    const five = guide.slice(guide.indexOf('5. What the teams themselves say'), guide.indexOf('6. What this guide does not tell you'))
    expect(five).toContain('nearly identical to the lower limit from neutrino oscillations under the normal mass ordering')
    expect(five).toContain('excluded at more than 3σ')
    expect(five).toContain('checked in the paper’s own web page on 8 December 2026')
    expect(five).toContain('through a summarising tool')
  })
})

describe('Cosmic Horizons 4: the field guide appears only after the tutor', () => {
  it('is not on the page before the run, and the words entry is not in the words box before the tutor', () => {
    const page = html(createElement(NeutrinoMassExperiment))
    expect(page).not.toContain('The neutrino mass field guide')
    expect(page).not.toContain('Lightest neutrino')
  })
})
