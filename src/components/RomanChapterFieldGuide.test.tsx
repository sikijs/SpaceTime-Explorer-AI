import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { RomanChapterFieldGuide } from './RomanChapterFieldGuide'

// Render checks only (no browser): Our Eyes in Space, Chapter 8 (Roman), build step 7: the field guide.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')

describe('Roman field guide renders', () => {
  const html = clean(renderToStaticMarkup(createElement(RomanChapterFieldGuide, {})))
  const t = text(html)

  it('has its seven sections in order', () => {
    const heads = ['1. Cover a patch of sky (try it)', '2. Pick two telescopes (try it)', '3. Roman’s story in pictures', '4. What Roman found', '5. The simulations and the plans', '6. Where Roman stands in December 2026', '7. Next, and where this guide comes from']
    let at = -1
    for (const h of heads) {
      const i = t.indexOf(h)
      expect(i).toBeGreaterThan(at)
      at = i
    }
  })

  it('try it 1: starts on the full Moon, gives the four telescopes’ counts and draws the squares', () => {
    expect(html).toContain('data-testid="roman-patch-readout"')
    expect(t).toContain('1 full Moons’ worth')
    expect(t).toContain('152 Hubble infrared pictures')
    expect(t).toContain('0.699 Roman pictures')
    expect(html).toContain('type="range"')
    expect(html).toContain('<svg')
    for (const j of ['The full Moon', 'NASA’s Andromeda comparison (432 Hubble pictures)', 'Euclid’s first big release', 'Roman’s wide survey (NASA’s infographic)']) expect(t).toContain(j)
  })

  it('try it 2: starts on Roman against Hubble, with the table of four and no pixel ratio for Webb', () => {
    expect(t).toContain('Roman compared with Hubble')
    expect(t).toContain('its mirror is 1 times as wide')
    expect(t).toContain('218 times the sky')
    expect(t).toContain('294 times the pixels')
    expect(t).toContain('no page read gives the pixel count')
    for (const n of ['Hubble', 'Webb', 'Euclid', 'Roman']) expect(html).toContain(`aria-label="First telescope: ${n}"`)
  })

  it('shows the story gallery and the five new pictures, each credited as NASA prints it, with its NASA link', () => {
    expect(html.split('data-testid="roman-picture"').length - 1).toBe(5)
    for (const f of ['roman-abell-3128-1600.jpg', 'roman-fornax-a-1600.jpg', 'roman-carina-nebula-1600.jpg', 'roman-large-magellanic-cloud-1600.jpg', 'roman-beta-carinae-1600.jpg']) expect(html).toContain(f)
    expect(t).toContain('Garreth Ruane (JPL), Joon Seo (JPL), Robert Hurt (Caltech/IPAC)')
    expect(t).toContain('Rachel Akeson (Caltech/IPAC), Andrea Bellini (STScI)')
    expect(t).toContain('about 65 million light-years')
    expect(t).toContain('10 to 15 million stars')
    expect(html.split('<figure').length - 1).toBeGreaterThanOrEqual(13)
    expect(html).toContain('asset/roman/carina-nebula-complex/')
  })

  it('says what is and is not copied, and has the facts-that-may-change box and the source note', () => {
    expect(t).toContain('This guide does not copy them')
    expect(html).toContain('data-testid="roman-facts-may-change"')
    expect(t).toContain('Facts that may change.')
    expect(t).toContain('30 August 2026')
    expect(t).toContain('Where this guide comes from.')
  })

  it('does not call Roman the best or most capable', () => {
    expect(t).not.toMatch(/most capable|the best telescope|next great observatory/)
  })
})
