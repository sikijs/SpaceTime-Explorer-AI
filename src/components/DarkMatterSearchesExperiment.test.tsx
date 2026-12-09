import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { DarkMatterSearchesExperiment } from './DarkMatterSearchesExperiment'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')

describe('Cosmic Horizons 6: Start over on the first screen', () => {
  const page = html(createElement(DarkMatterSearchesExperiment))

  it('shows a Start over button from the start, greyed out because there is nothing to clear', () => {
    expect(page).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })

  it('has no "Change prediction" button and no lock note before the first Run', () => {
    expect(page).not.toContain('Change prediction')
    expect(page).not.toContain('Your predictions are locked')
  })
})

describe('Cosmic Horizons 6: the re-audit hook, picture, dates and link', () => {
  const page = html(createElement(DarkMatterSearchesExperiment))
  const intro = page.slice(0, page.indexOf('Part 1: Predict, then watch'))

  it('opens with the hook, before "The question", and gives no count, limit or significance (§12)', () => {
    const hook = page.indexOf('Waiting for one atom to move.')
    expect(hook).toBeGreaterThan(-1)
    expect(hook).toBeLessThan(page.indexOf('The question.'))
    const text = page.slice(hook, page.indexOf('The question.')).replace(/<[^>]+>/g, '')
    expect(text).toContain('liquid xenon')
    expect(text).not.toMatch(/\d\.\d|sigma|\b248\b|\b417\b|\b280\b|cm²|tonne-year/i)
  })

  it('shows the credited galaxy picture above Part 1 with a caption written for this page and its "Where the real picture comes from"', () => {
    expect(intro).toContain('images/cosmology-darkmatter/ngc4414-hubble-potw2444a.jpg')
    expect(intro).toContain('Credit: ESA/Hubble &amp; NASA, O. Graur, S. W. Jha, A. Filippenko')
    expect(intro).toContain('Creative Commons Attribution 4.0 (CC BY 4.0)')
    expect(intro).toContain('https://esahubble.org/images/potw2444a/')
    expect(intro.match(/Where the real picture comes from/g)?.length).toBe(1)
    expect(intro).not.toContain('the page asks how fast stars')
  })

  it('is dated December 2026, says the Imperial page could not be reopened, and links the LZ UK page before the run', () => {
    expect(intro).not.toContain('October 2026')
    expect(intro).toContain('as of December 2026')
    expect(intro).toContain('could not be opened again on 9 December 2026')
    expect(intro).toContain('https://lz.ac.uk/?p=3660')
  })
})
