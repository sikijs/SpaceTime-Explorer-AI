import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { WhiteDwarfExplosionExperiment } from './WhiteDwarfExplosionExperiment'
import { WhiteDwarfExplosionFieldGuide } from './WhiteDwarfExplosionFieldGuide'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')
const page = html(createElement(WhiteDwarfExplosionExperiment))
const text = page.replace(/<[^>]+>/g, '')
const intro = page.slice(0, page.indexOf('Part 1: Predict, then watch'))
const src = readFileSync('src/components/WhiteDwarfExplosionExperiment.tsx', 'utf8')

describe('Cosmic Horizons 14: Start over on the first screen', () => {
  it('shows a Start over button from the start, greyed out because there is nothing to clear', () => {
    expect(page).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
  })
  it('has no "Change prediction" button and no lock note before the first Run', () => {
    expect(page).not.toContain('Change prediction')
    expect(page).not.toContain('Your predictions are locked')
  })
  it('has the lock note in the source, tied to the first Run', () => {
    expect(src).toContain('Your predictions are locked while you try other settings. To change them, press Start over.')
  })
})

describe('Cosmic Horizons 14: the re-audit hook, picture, dates and links', () => {
  it('opens with the hook, before "The question", and gives neither prediction\'s answer (§12)', () => {
    const hook = page.indexOf('A star blew itself apart, and what it left behind still glows.')
    expect(hook).toBeGreaterThan(-1)
    expect(hook).toBeLessThan(page.indexOf('The question.'))
    const hookText = page.slice(hook, page.indexOf('Where this stands')).replace(/<[^>]+>/g, '')
    expect(hookText).not.toMatch(/below|limit|1\.4|1\.0|1\.05|kilomet|km\/s|speed|about 1 Sun/i)
  })

  it('uses December 2026 and never October 2026', () => {
    expect(text).not.toMatch(/October 2026/)
    expect(text).toContain('as of December 2026')
    expect(src).not.toContain('October 2026')
    expect(src.match(/December 2026/g)!.length).toBeGreaterThanOrEqual(4)
  })

  it('shows the NASA picture before the run with its credit, no licence claim, and no size, age, distance or speed (§12)', () => {
    expect(intro).toContain('snr-0509-675-hubble-heritage.jpg')
    const t = intro.replace(/<[^>]+>/g, '')
    for (const w of ['NASA, ESA, and the Hubble Heritage Team (STScI/AURA)', 'J. Hughes (Rutgers University)', 'What to look for', 'Where the real picture comes from']) expect(t).toContain(w)
    expect(t).not.toMatch(/public domain/i)
    const caption = t.slice(t.indexOf('The glowing edge of the remnant'), t.indexOf('It shows no calcium shells') + 40)
    expect(caption).not.toMatch(/light-year|parsec|kilomet|km\/s|million miles|hydrogen/i)
  })

  it('holds back the ESO release and NASA\'s picture page (which gives a speed) until after the results', () => {
    expect(intro).not.toContain('eso.org/public/news/eso2511')
    expect(intro).not.toContain('science.nasa.gov/asset/hubble/supernova-remnant-0509-675')
    expect(src).toContain('eso.org/public/news/eso2511')
    expect(src).toContain('science.nasa.gov/asset/hubble/supernova-remnant-0509-675')
    expect(src.indexOf('eso.org/public/news/eso2511')).toBeGreaterThan(src.indexOf('The papers behind these results'))
  })

  it('has the two new NASA Imagine pages before the run, and the three August 2026 papers after the results', () => {
    expect(intro).toContain('imagine.gsfc.nasa.gov/science/objects/dwarfs2.html')
    expect(intro).toContain('imagine.gsfc.nasa.gov/science/objects/supernova_remnants.html')
    for (const id of ['2608.11978', '2608.18196', '2608.17465']) {
      expect(intro).not.toContain(id)
      expect(src).toContain(id)
    }
  })

  it('says the companion in the introduction and the results label, as an open question', () => {
    expect(intro.replace(/<[^>]+>/g, '')).toContain('second white dwarf of about 0.6 Suns')
    expect(src).toContain('a companion white dwarf of about 0.6 Suns, a merger of two white dwarfs')
  })

  it('does not reveal Prediction 1 or 2 in the introduction (no weight of the exploded white dwarf, no shell speed)', () => {
    const t = intro.replace(/<[^>]+>/g, '')
    expect(t).not.toMatch(/1\.055|1\.03|5,000 k|5,640|6,710/)
  })
})

describe('Cosmic Horizons 14: the field guide', () => {
  const guide = html(createElement(WhiteDwarfExplosionFieldGuide))
  const guideText = guide.replace(/<[^>]+>/g, '')

  it('is not on the page before the tutor has explained, and its ESO pictures appear nowhere else on the page (§12)', () => {
    expect(page).not.toContain('The white dwarf field guide')
    expect(page).not.toContain('eso2511a-vlt-double-detonation.jpg')
    expect(page).not.toContain('eso2511b-calcium-two-shells.jpg')
  })

  it('is wired to appear only after both the run and the tutor\'s explanation', () => {
    expect(src).toContain('{done && explained && <WhiteDwarfExplosionFieldGuide />}')
    expect(src).toContain('setExplained(false)')
  })

  it('has seven numbered sections', () => {
    for (const t of ['1. The two shells at last', '2. Myth, fact or still a mystery?', '3. How big is a white dwarf of each weight?', '4. What has happened, and when', '5. What the August 2026 papers add', '6. How sure are we?', '7. Where the sources disagree']) expect(guideText).toContain(t)
  })

  it('shows both ESO pictures with the full credit, ESO\'s own colour key, the licence and a source line', () => {
    expect(guide).toContain('eso2511a-vlt-double-detonation.jpg')
    expect(guide).toContain('eso2511b-calcium-two-shells.jpg')
    for (const w of ['ESO/P. Das et al. Background stars (Hubble): K. Noll et al.', 'calcium is blue', 'hydrogen (H alpha) is orange', 'Creative Commons Attribution 4.0', 'What to look for', 'Where the real picture comes from']) expect(guideText).toContain(w)
    expect(guideText).not.toMatch(/the outer edge, as in the Hubble/)
  })

  it('takes the worked moment from the module: 5.64 and 6.72 light-years, a 0.33-parsec gap and about 5,640 km/s', () => {
    for (const w of ['5.64', '6.72', '0.33 parsecs', '1.08 light-years', '5,639 km/s', '0.0188']) expect(guideText).toContain(w)
  })

  it('labels the picker\'s weights as model or analysis, has no bar as the answer, and gives no radius at the limit', () => {
    expect(guideText).toContain('The 2025 simulation')
    expect(guideText).toContain('The 2026 analysis, at least')
    expect(guideText).toContain('none is marked as your guess')
  })

  it('names the source and how it was read for every timeline row, and says "abstract read only" for the August 2026 papers', () => {
    expect(guideText).toContain('read: abstract')
    expect((guideText.match(/Abstract read only/g) ?? []).length).toBe(3)
    expect(guideText).toContain('a reading from before the 2025 result')
  })

  it('never says "proved" as a result, and asks only questions about what would settle it', () => {
    expect(guideText).not.toMatch(/has been proved|are proved|is proved/i)
    expect(guideText).toContain('No answer is predicted here')
  })

  it('ends with what it does not tell you', () => {
    expect(guideText).toContain('What this guide does not tell you')
  })
})
