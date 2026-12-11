import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { FailedSupernovaExperiment } from './FailedSupernovaExperiment'
import { FailedSupernovaFieldGuide } from './FailedSupernovaFieldGuide'

const html = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/<!-- -->/g, '')
const page = html(createElement(FailedSupernovaExperiment))
const src = readFileSync('src/components/FailedSupernovaExperiment.tsx', 'utf8')

describe('Cosmic Horizons 16 (specification 17): Start over on the first screen', () => {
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

const text = page.replace(/<[^>]+>/g, '')
const part1 = page.indexOf('Predict, then watch')
const intro = page.slice(0, part1)
const tutor = readFileSync('src/components/FailedSupernovaTutor.tsx', 'utf8')

describe('Cosmic Horizons 16 (specification 17): the re-audit hook, picture, dates, links and push note', () => {
  it('opens with the hook, before "The question", and gives neither prediction\'s answer nor a verdict (§12)', () => {
    expect(part1).toBeGreaterThan(0)
    const hook = page.indexOf('A star in the next big galaxy grew a little brighter, then faded away, and no explosion was seen.')
    expect(hook).toBeGreaterThan(-1)
    expect(hook).toBeLessThan(page.indexOf('The question.'))
    const hookText = page.slice(hook, page.indexOf('Where this stands')).replace(/<[^>]+>/g, '')
    expect(hookText).toContain('By 2023 it had all but vanished from view.')
    expect(hookText).not.toMatch(/erg|percent|1 in|per 100|10,000|merger|merged|billion/i)
  })

  it('uses December 2026 and never October 2026 as an "as of" date', () => {
    expect(text).not.toMatch(/as of October 2026|question stands \(October 2026\)/)
    expect(text).toContain('as of December 2026')
    const src = readFileSync('src/components/FailedSupernovaExperiment.tsx', 'utf8')
    expect(src).not.toContain('as of October 2026')
    expect(src).not.toContain('question stands (October 2026)')
    expect(src.match(/December 2026/g)!.length).toBeGreaterThanOrEqual(4)
  })

  it('shows the Andromeda photograph before the run with its credit, no licence claim, no vanished star and no answer (§12)', () => {
    expect(intro).toContain('andromeda-galaxy-galex-nasa-jpl-caltech.jpg')
    const t = intro.replace(/<[^>]+>/g, '')
    for (const w of ['NASA/JPL-Caltech, from NASA Space Place', 'What to look for', 'Where the real picture comes from', 'It shows no vanished star']) expect(t).toContain(w)
    expect(t).not.toMatch(/public domain|licen[cs]e:|Creative Commons/i)
    const caption = t.slice(t.indexOf('The galaxy where it happened.'), t.indexOf('It shows no vanished star') + 30)
    expect(caption).not.toMatch(/black hole|erg|percent|per 100/i)
  })

  it('holds back everything that states a prediction\'s answer: the papers, AAS Nova, JPL and Ohio State are not before the run', () => {
    for (const id of ['2410.14778', 'aasnova.org', 'jpl.nasa.gov', '2601.05317', '2601.14497', '2601.05774', '2604.05019', '2104.03318', 'news.osu.edu']) {
      expect(intro).not.toContain(id)
      expect(readFileSync('src/components/FailedSupernovaExperiment.tsx', 'utf8')).toContain(id)
    }
  })

  it('marks the two merger papers as published, and says AAS Nova summarises the discovery team\'s own paper', () => {
    const src = readFileSync('src/components/FailedSupernovaExperiment.tsx', 'utf8')
    expect(src).toContain('Monthly Notices of the Royal Astronomical Society</em>, January 2026')
    expect(src).toContain('Open Journal of Astrophysics</em>, July 2026')
    expect(src).toContain('It is not a summary of the merger papers.')
    expect(src).not.toContain('the other 2026 paper’s wording')
    expect(src).not.toContain('another 2026 paper’s wording')
  })

  it('has the push note in the Results label, under the table, and in the tutor, without calling either figure wrong', () => {
    const src = readFileSync('src/components/FailedSupernovaExperiment.tsx', 'utf8')
    expect(src).toContain('A note on the push:')
    expect(src).toContain('is weaker still. Either way, “about 1 in 10,000” is the nearest of the three answers you were given.')
    expect(src).toContain('they may not measure exactly the same thing')
    expect(tutor).toContain('we did not establish whether it measures exactly the same thing as the shock energy')
    expect(tutor).not.toContain('The other 2026 paper words it')
  })

  it('does not reveal Prediction 1 or 2 in the introduction', () => {
    const t = intro.replace(/<[^>]+>/g, '')
    expect(t).not.toMatch(/10 to 30 percent|1 in 10,000|10 to 20 in 100|16 in 100/)
  })
})

describe('Cosmic Horizons 16 (specification 17): the field guide', () => {
  const guide = html(createElement(FailedSupernovaFieldGuide))
  const guideText = guide.replace(/<[^>]+>/g, '')
  const expSrc = readFileSync('src/components/FailedSupernovaExperiment.tsx', 'utf8')
  const guideSrc = readFileSync('src/components/FailedSupernovaFieldGuide.tsx', 'utf8')

  it('is not on the page before the tutor has explained, and its three pictures appear nowhere else on the page (§12)', () => {
    expect(page).not.toContain('The vanishing-star field guide')
    for (const f of ['n6946-bh1-hubble-2007-2015-nasa-esa-kochanek.jpg', 'n6946-bh1-artists-strip-nasa-esa-jeffries.jpg', 'm31-2014-ds1-artists-concept-caltech-ipac.jpg']) {
      expect(page).not.toContain(f)
      expect(guide).toContain(f)
    }
  })

  it('is wired to appear only after both the run and the tutor\'s explanation, and Start over hides it again', () => {
    expect(expSrc).toContain('{done && explained && <FailedSupernovaFieldGuide />}')
    expect(expSrc).toContain('setExplained(false)')
  })

  it('has seven numbered sections', () => {
    for (const t of ['1. Pictures', '2. Myth, fact or still a mystery?', '3. The known candidates', '4. What has happened, and when', '5. Two readings side by side', '6. How sure are we?', '7. What this guide does not tell you']) expect(guideText).toContain(t)
  })

  it('credits every picture, says what is imagined and what is measured, says the first two are of a different star, and claims no licence name', () => {
    for (const w of ['NASA, ESA, and C. Kochanek (OSU)', 'NASA, ESA, and P. Jeffries (STScI)', 'Keith Miller, Caltech/IPAC', 'None of them is a real photograph of the Andromeda star itself', 'It shows N6946-BH1, not M31-2014-DS1']) expect(guideText).toContain(w)
    expect((guideText.match(/Where the (real )?picture comes from/g) ?? []).length).toBe(3)
    expect((guideText.match(/Imagined:/g) ?? []).length).toBeGreaterThanOrEqual(3)
    expect(guideText).not.toMatch(/public domain|Creative Commons|CC BY/i)
  })

  it('calls every candidate a candidate, never confirmed, and flags the two whose details were not read', () => {
    expect(guideText).toContain('Every one is a candidate, and none is confirmed.')
    expect(guideText).toContain('details not read')
    expect(guideText).not.toMatch(/\bconfirmed (failed|black hole)|has been confirmed|proved/i)
  })

  it('gives the readings table no verdict word and says a later check is not a proof', () => {
    expect(guideText).toContain('There is no verdict here.')
    expect(guideText).toContain('A later check that favours one side is not a proof.')
    expect(guideText).not.toMatch(/\b(wins|settled that|proved)\b/i)
  })

  it('takes its numbers from the module: 16 in 100 (4 to 39), 27 years, 7 percent, the push ranges', () => {
    for (const w of ['16 in 100', '4 to 39', '27 years', '7 percent', '10⁴⁷ to 10⁴⁸ erg', '10⁴⁶ erg']) expect(guideText).toContain(w)
    expect(guideSrc).toContain('surveyCountOutOf100()')
    expect(guideSrc).toContain('FAILED_SUPERNOVA_DATA')
  })

  it('names the source and how it was read for every timeline row, and uses "posts"-style neutral wording', () => {
    expect(guideText).toContain('read: abstract')
    expect(guideText).toContain('read: the paper (raw)')
  })

  it('asks only questions about what would settle it, never uses the owner\'s held image, and ends with what the guide does not tell you', () => {
    expect(guideText).toContain('No answer is predicted here')
    expect(guideSrc).not.toContain('black holes.avif')
    expect(guideText).toContain('What this guide does not tell you')
  })
})
