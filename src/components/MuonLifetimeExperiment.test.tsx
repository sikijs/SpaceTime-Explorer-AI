import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { MuonLifetimeExperiment } from './MuonLifetimeExperiment'
import { MuonLifetimeCloudChamberFigure, MuonLifetimeMountWashingtonFigure } from './MuonLifetimeImages'
import { PictureOne, pictureOneCaption } from './MuonLifetimePictures'
import { MuonLifetimeFieldGuide } from './MuonLifetimeFieldGuide'
import { MuonLifetimeResults } from './MuonLifetimeResults'
import { MuonLifetimeTutor } from './MuonLifetimeTutor'
import { MuonLifetimeWordsBox } from './MuonLifetimeWordsBox'

// Render checks only (no browser, no clicking): the Gravity 7 pass, Stage 1 (the always-visible Start over, the two credited pictures, the paper's own mountain figures).
// They do not check how the page looks, nor Start over after a run or the locked note (those need a click; checked by eye in a browser).
const clean = (html: string) => html.replace(/<!-- -->/g, '')

describe('Evidence 4 renders at rest (Stage 1)', () => {
  const html = clean(renderToStaticMarkup(createElement(MuonLifetimeExperiment, {})))

  it('shows Start over from the first screen, greyed out, and no locked note yet', () => {
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
    expect(html).not.toContain('Your prediction is locked')
  })

  it('does not show Part 2, 3 or 4 before the first run', () => {
    expect(html).not.toContain('Part 2: Now try it yourself')
    expect(html).not.toContain('Part 3: The results')
    expect(html).not.toContain('Part 4: The tutor')
  })

  it('shows the Mount Washington picture after "The question" and the cloud-chamber picture after "How a muon is made", both before Part 1', () => {
    const at = ['The question.', 'mount-washington-observatory-tower.jpg', 'How a muon is made.', 'cloud-chamber-pic-du-midi.jpg', 'Part 1: Predict, then watch'].map((x) => html.indexOf(x))
    expect(at.every((i) => i >= 0)).toBe(true)
    expect([...at].sort((a, b) => a - b)).toEqual(at)
  })

  it('uses the new page address for the Mount Washington prediction and no old 1,917 m height', () => {
    expect(html).toContain('1,907 metres')
    expect(html).not.toContain('1,917')
    expect(html).not.toContain('1.917 km')
  })
})

describe('Evidence 4 pictures: credit, licence and what they do not claim (Stage 1)', () => {
  const tower = clean(renderToStaticMarkup(createElement(MuonLifetimeMountWashingtonFigure)))
  const chamber = clean(renderToStaticMarkup(createElement(MuonLifetimeCloudChamberFigure)))

  it('credits Famartin, names CC BY-SA 4.0, links the Commons page and says what was changed', () => {
    expect(tower).toContain('Famartin')
    expect(tower).toContain('CC BY-SA 4.0')
    expect(tower).toContain('creativecommons.org/licenses/by-sa/4.0')
    expect(tower).toContain('commons.wikimedia.org/wiki/File:2016-09-03_14_08_03_Observation_tower')
    expect(tower).toContain('Resized to 1200')
    expect(tower).toContain('Where the real picture comes from')
  })

  it('says the tower picture is not the 1962 experiment and not a muon', () => {
    expect(tower).toContain('Not shown here:')
    expect(tower).toMatch(/the 1962 experiment, its equipment, or a muon/)
  })

  it('credits Cloudylabs, names CC BY-SA 3.0, and says the picture was cropped and the labels are the photographer’s', () => {
    expect(chamber).toContain('Cloudylabs')
    expect(chamber).toContain('CC BY-SA 3.0')
    expect(chamber).toContain('creativecommons.org/licenses/by-sa/3.0')
    expect(chamber).toContain('cropped to hide the program window')
    expect(chamber).toContain('The yellow labels are the photographer')
    expect(chamber).toContain('Where the real picture comes from')
  })

  it('never says that a particular trail is a muon (the photographer says only “probably”)', () => {
    expect(chamber).toContain('high energy electrons or muons')
    expect(chamber).toContain('probably')
    expect(chamber).toContain('does not say which trail is a muon')
    expect(chamber).not.toMatch(/this trail is a muon|the muon trail|a muon track/i)
  })

  it('gives neither prediction’s answer, and nothing is drawn in white (CLAUDE.md §12, §14)', () => {
    for (const f of [tower, chamber]) {
      expect(f).not.toMatch(/10\.0|lasts? longer|time dilation|slow clock|75 of every|74\.8|65 µs|64\.4/i)
      expect(f).not.toMatch(/YOUR GUESS/)
    }
  })
})

describe('Evidence 4 uses the paper’s mountain figures (Stage 1)', () => {
  const picture = clean(renderToStaticMarkup(createElement(PictureOne, { stage: 3, shareGuessId: null })))
  const caption = clean(renderToStaticMarkup(pictureOneCaption(3) as never))
  const results = clean(renderToStaticMarkup(createElement(MuonLifetimeResults, { shareGuess: 'about-75', lifetimeGuess: 'about-65' })))

  it('labels the green mark as the paper’s figure, 72.2 of every 100, give-or-take 2.1', () => {
    expect(picture).toContain('measured (Frisch and Smith, 1963 paper):')
    expect(picture).toContain('72.2 of every 100, give-or-take 2.1')
    expect(picture).not.toContain('73.2')
  })

  it('explains the counts in the caption: 563, 408, backgrounds 13 and 11, 397 ÷ 550, and defines give-or-take at first use', () => {
    expect(caption).toContain('563')
    expect(caption).toContain('408')
    expect(caption).toContain('took off 13 and 11 an hour')
    expect(caption).toContain('397 ÷ 550 = 0.72')
    expect(caption).toContain('the true average could be about that much higher or lower')
    expect(caption.indexOf('“give-or-take”')).toBeLessThan(caption.indexOf('give-or-take 2.1'))
    expect(caption).toContain('from the paper itself')
    expect(caption).not.toContain('Wikipedia')
  })

  it('shows the paper’s share and give-or-take in Table 1, and says where the figures come from', () => {
    expect(results).toContain('72.2 of every 100, give-or-take 2.1')
    expect(results).toContain('397 ÷ 550, the paper’s figure')
    expect(results).toContain('1,907 m')
    expect(results).toContain('an average of 408')
    expect(results).toContain('read from a scan')
    expect(results).toContain('0.992 c')
  })

  it('links the scan of the paper, labelled as a scan on the Internet Archive, and no longer says the paper was not linked', () => {
    expect(results).toContain('web.archive.org/web/2023/https://web.mit.edu/8.13/8.13c/references-fall/muons/frisch-smith-1963.pdf')
    expect(results).toContain('a scan of the whole paper on the Internet Archive')
    expect(results).not.toContain('no readable copy could be opened here')
  })

  it('gives the Table 3 row the paper’s counts, with their give-or-takes and hours', () => {
    expect(results).toContain('563 ± 10 an hour')
    expect(results).toContain('408 ± 9 an hour')
    expect(results).toContain('averaged over 6 and 5 hours')
  })
})

// The tutor's explanation and the chapter summary appear only after clicks, which a static render cannot reach, so these two checks read the source text.
const source = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8')

describe('Evidence 4 tutor and chapter summary state where the mountain figures come from (Stage 1)', () => {
  it('the tutor no longer says the page read the mountain test through Wikipedia, and says it was read from a scan', () => {
    const tutor = source('./MuonLifetimeTutor.tsx')
    expect(tutor).not.toContain('Wikipedia')
    expect(tutor).toContain('read the mountain paper from a scan')
    const rendered = clean(renderToStaticMarkup(createElement(MuonLifetimeTutor, { shareGuess: 'about-75', lifetimeGuess: 'about-65' })))
    expect(rendered).not.toContain('Wikipedia')
  })

  it('the chapter summary names the paper, read from a scan, and not Wikipedia', () => {
    const app = source('../App.tsx')
    const from = app.indexOf('function muonLifetimeSummary()')
    const summary = app.slice(from, app.indexOf('function sunDelaySummary()', from))
    expect(summary).toContain("Frisch and Smith's paper on the mountain test (read from a scan)")
    expect(summary).not.toContain('Wikipedia')
  })
})

describe('Evidence 4 Words and formulas box, links and sources (Stage 2)', () => {
  const html = clean(renderToStaticMarkup(createElement(MuonLifetimeExperiment, {})))
  const before = clean(renderToStaticMarkup(createElement(MuonLifetimeWordsBox, { afterRun: false })))
  const after = clean(renderToStaticMarkup(createElement(MuonLifetimeWordsBox, { afterRun: true })))
  const results = clean(renderToStaticMarkup(createElement(MuonLifetimeResults, { shareGuess: 'about-75', lifetimeGuess: 'about-65' })))
  const part1 = html.indexOf('Part 1: Predict, then watch')

  it('puts a collapsed box above Part 1 (a details element with no "open" attribute)', () => {
    const at = html.indexOf('>Words and formulas</summary>')
    expect(at).toBeGreaterThan(0)
    expect(html.indexOf('<details')).toBeGreaterThan(0)
    expect(html.indexOf('<details')).toBeLessThan(at)
    expect(at).toBeLessThan(part1)
    expect(before).toMatch(/^<details style="[^"]*">/)
    expect(before).not.toMatch(/<details[^>]* open/)
  })

  it('names the new words in the introduction and in the box', () => {
    expect(html).toContain('Some new words')
    for (const w of ['Half-life', 'Background', 'Give-or-take', 'Storage ring', 'Muon:', 'Cosmic ray', 'Average lifetime', 'Share still alive']) expect(before).toContain(w)
    expect(before).toContain('1.52 µs')
  })

  it('shows the first three formulas from the start with the module’s numbers', () => {
    expect(before).toContain('0.66 km')
    expect(before).toContain('659 metres')
    expect(before).toContain('0.368 × 0.368 × 0.368')
    expect(before).toContain('1,907 m ÷ (0.995 × 299,792,458 m/s)')
    expect(before).toContain('6.39 millionths of a second')
    expect(before).toContain('6.39 ÷ 2.197 = 2.91')
  })

  it('holds back the factor, the longer lifetime, the decay length, the muon’s road and the ring’s lifetime until after the run (CLAUDE.md §12)', () => {
    for (const held of ['The factor', 'Special relativity', '1 ÷ √(1 − β²)', '10.01', '22.0 µs', '6,562', '190.5', '64.44', 'Average distance before falling apart', 'factor × lifetime at rest']) {
      expect(before).not.toContain(held)
    }
    expect(before).not.toMatch(/lasts? longer|runs? slow|time dilation/i)
  })

  it('shows them after the run, worked from the module', () => {
    expect(after).toContain('1 ÷ √(1 − β²)')
    expect(after).toContain('0.990025')
    expect(after).toContain('<strong>10.01</strong>')
    expect(after).toContain('<strong>22.0 µs</strong>')
    expect(after).toContain('about 6,562 metres')
    expect(after).toContain('<strong>190.5 m</strong>')
    expect(after).toContain('29.33 × 2.197')
    expect(after).toContain('<strong>64.44 µs</strong>')
    expect(after).toContain('Special relativity')
  })

  it('keeps Fermilab and adds the Auger and Berkeley Lab pages before Part 1, and holds back the pages that hint at the answers', () => {
    for (const href of ['fnal.gov/pub/science/particle-physics/experiments/muons.html', 'auger.org/index.php/outreach/cosmic-rays/cosmic-ray-mystery', 'abc.lbl.gov/wallchart/chapters/03/0.html']) {
      expect(html).toContain(href)
      expect(html.indexOf(href)).toBeLessThan(part1)
    }
    for (const href of ['energy.gov/science/doe-explainsmuons', 'energy.gov/science/doe-explainsrelativity', 'home.cern/science/physics/cosmic-rays-particles-outer-space', 'archive.org/details/TimeDilation', 'frisch-smith-1963.pdf', 'arxiv.org/abs/2406.05150']) {
      expect(html).not.toContain(href)
    }
  })

  it('says it searched again on 13 December 2026 and names what was not found', () => {
    expect(html).toContain('Searched again on 13 December 2026')
    expect(html).toContain('storage ring')
  })

  it('lists the papers and plain pages after the run, each in its group', () => {
    for (const href of ['web.archive.org/web/2023/https://web.mit.edu/8.13/8.13c/references-fall/muons/frisch-smith-1963.pdf', 'archive.org/details/TimeDilation', 'web.archive.org/web/20260919024254/https://journals.aps.org/pr/abstract/10.1103/PhysRev.59.223', 'nature.com/articles/268301a0', 'arxiv.org/abs/2406.05150', 'pdglive.lbl.gov/view/S004T', 'arxiv.org/abs/2108.09182', 'energy.gov/science/doe-explainsmuons', 'home.cern/science/physics/cosmic-rays-particles-outer-space', 'energy.gov/science/doe-explainsrelativity', 'news.fnal.gov/2025/06/muon-g-2-most-precise-measurement-of-muon-magnetic-anomaly', 'hyperphysics.gsu.edu/hbase/Particles/muonatm.html']) {
      expect(results).toContain(href)
    }
    expect(results).toContain('The tests and the numbers')
    expect(results).toContain('Plainer pages from official sources')
    expect(results).toContain('Not linked, and why.')
  })

  it('says what each page does and does not say, without overclaiming', () => {
    expect(results).toContain('does not mention time dilation')
    expect(results).toContain('It measures the muon’s tiny wobble, not its lifetime')
    expect(results).toContain('The full text is behind a subscription and was not read')
    expect(results).toContain('The film itself was not played')
    expect(results).toContain('the rights are held by the Education Development Center')
    expect(results).toContain('uses a factor of about 40')
  })

  it('updates the stated sources: the paper, the abstracts, and what was not checked', () => {
    expect(results).toContain('the abstract of Rossi and Hall’s 1941 paper')
    expect(results).toContain('read only as abstracts')
    expect(results).toContain('whether the scan of the mountain paper matches the printed journal')
    expect(results).not.toContain('which were not looked up')
  })
})

describe('Evidence 4 tutor points 8 to 11 and the field guide (Stage 3)', () => {
  const tutorSource = source('./MuonLifetimeTutor.tsx')
  const guide = clean(renderToStaticMarkup(createElement(MuonLifetimeFieldGuide)))
  const html = clean(renderToStaticMarkup(createElement(MuonLifetimeExperiment, {})))

  it('adds tutor points 8 to 11 after point 7, in order, and mounts the field guide after them', () => {
    const at = ['<strong>7. What is settled', '<strong>8. What the paper itself did.', '<strong>9. The first test, in 1941.', '<strong>10. A ring today.', '<strong>11. How sure we are, and where next.', '<MuonLifetimeFieldGuide />'].map((x) => tutorSource.indexOf(x))
    expect(at.every((i) => i >= 0)).toBe(true)
    expect([...at].sort((a, b) => a - b)).toEqual(at)
  })

  it('point 8 gives the paper’s own figures from the module, and the authors’ caution, and does not give a verdict of its own', () => {
    expect(tutorSource).toContain('eminently satisfactory agreement')
    expect(tutorSource).toContain('overall error is probably somewhat greater')
    expect(tutorSource).toContain('mountNetCountSea()')
    expect(tutorSource).toContain('MOUNT_HOURS_TOP')
    expect(tutorSource).not.toMatch(/\b563\b|\b408\b|\b397\b|\b550\b/)
  })

  it('point 10 says the Fermilab result is not a lifetime test and the page did not mention time dilation', () => {
    expect(tutorSource).toContain('That is not a lifetime test.')
    expect(tutorSource).toContain('does not mention time dilation')
    expect(tutorSource).toContain('127 parts in a billion')
  })

  it('does not show the field guide before the tutor’s explanation', () => {
    expect(html).not.toContain('Field guide')
  })

  it('has the eight sections in order, a source note, and the slider', () => {
    const titles = ['1. A clock made of a crowd', '2. 1941: Rossi and Hall, the first test', '3. 1962: Frisch and Smith on Mount Washington', '4. 1974 to 1977: the ring at CERN', '5. Try other speeds', '6. Muons today', '7. What these tests do and do not show', '8. Next', 'Where this guide comes from.']
    const at = titles.map((x) => guide.indexOf(x))
    expect(at.every((i) => i >= 0)).toBe(true)
    expect([...at].sort((a, b) => a - b)).toEqual(at)
    expect(guide).toMatch(/<input id="muon-guide-speed" type="range" min="0" max="9"/)
  })

  it('starts the slider at the mountain’s speed with the module’s figures: 22.0 µs, 6,562 m, 10.2 and almost none of every 100', () => {
    expect(guide).toContain('0.995 c')
    expect(guide).toContain('(the mountain’s speed)')
    expect(guide).toContain('22.0 µs')
    expect(guide).toContain('6,562 metres')
    expect(guide).toContain('10.2 with the longer lifetime')
    expect(guide).toContain('less than 0.01 if the lifetime did not change')
  })

  it('prints Table I from the paper: the six mountain counts, the five sea-level counts and the averages', () => {
    for (const n of ['568', '554', '582', '527', '588', '559', '412', '403', '436', '395', '393', 'no run']) expect(guide).toContain('>' + n + '<')
    expect(guide).toContain('563 ± 10')
    expect(guide).toContain('408 ± 9')
    expect(guide).toContain('72.2 of every 100, give-or-take 2.1')
  })

  it('credits both pictures with their licences and says what each is and is not', () => {
    expect(guide).toContain('Credit: CERN, via')
    expect(guide).toContain('CC BY 4.0')
    expect(guide).toContain('Credit: Reidar Hahn / Fermilab, via')
    expect(guide).toContain('CC BY-SA 4.0')
    expect(guide).toContain('has not confirmed from a source that it is the same ring')
    expect(guide).toContain('cern-g2-storage-ring-1974.jpg')
    expect(guide).toContain('fermilab-g2-ring-2017.jpg')
    expect((guide.match(/Where the real picture comes from/g) ?? []).length).toBe(2)
  })

  it('quotes Rossi and Hall’s abstract and gives the modern lifetime as inside the 1941 give-or-take, with the ratio worked from the module', () => {
    expect(guide).toContain('about three times faster')
    expect(guide).toContain('136,364 times smaller')
    expect(guide).not.toContain('million times')
  })

  it('says the Fermilab result is not a lifetime test, and names the unread sources', () => {
    expect(guide).toContain('That is not a lifetime test.')
    expect(guide).toContain('does not mention time dilation')
    expect(guide).toContain('Not read:')
    expect(guide).toContain('Not found:')
    expect(guide).not.toContain('Wikipedia')
  })

  it('links the pages it names, each opening in a new tab', () => {
    for (const href of ['abc.lbl.gov/wallchart/chapters/03/0.html', 'energy.gov/science/doe-explainsmuons', 'web.archive.org/web/20260919024254/https://journals.aps.org/pr/abstract/10.1103/PhysRev.59.223', 'frisch-smith-1963.pdf', 'archive.org/details/TimeDilation', 'cerncourier.com/a/muon-g-2-the-promise-of-a-generation/', 'nature.com/articles/268301a0', 'arxiv.org/abs/2406.05150', 'news.fnal.gov/2025/06/muon-g-2-most-precise-measurement-of-muon-magnetic-anomaly/', 'fnal.gov/pub/science/particle-physics/experiments/muons.html', 'cerncourier.com/a/cosmic-rays-for-cultural-heritage/', 'home.cern/science/physics/cosmic-rays-particles-outer-space', 'energy.gov/science/doe-explainsrelativity']) {
      expect(guide).toContain(href)
    }
    expect(guide).not.toMatch(/<a [^>]*href="http[^"]*"(?![^>]*target="_blank")/)
  })

  it('does not name the next experiment’s answer', () => {
    expect(guide).toContain('turns from motion to gravity')
    expect(guide).not.toMatch(/arrives late because|delay is about|microseconds late/i)
  })
})

describe('Evidence 4 re-audit (Step 7d, 13 December 2026)', () => {
  const html = clean(renderToStaticMarkup(createElement(MuonLifetimeExperiment, {})))
  const results = clean(renderToStaticMarkup(createElement(MuonLifetimeResults, { shareGuess: 'about-75', lifetimeGuess: 'about-65' })))
  const tutorSource = source('./MuonLifetimeTutor.tsx')

  it('opens with the hook, before "The question", and gives neither prediction’s answer', () => {
    const at = ['Status as of December 2026', 'A stopwatch that nobody can see.', 'The question.'].map((x) => html.indexOf(x))
    expect(at.every((i) => i >= 0)).toBe(true)
    expect([...at].sort((a, b) => a - b)).toEqual(at)
    const hook = html.slice(html.indexOf('A stopwatch that nobody can see.'), html.indexOf('The question.'))
    expect(hook).toContain('659 metres')
    expect(hook).toContain('more than twenty times that distance')
    expect(hook).not.toMatch(/longer than|lasts longer|time dilation|factor of|slow(s|ed) down|percent|of every 100/i)
  })

  it('says "as of December 2026" in both places and no longer "as of October 2026"', () => {
    expect(results).toContain('(as of December 2026): Settled.')
    expect(html + results).not.toMatch(/as of October 2026/)
  })

  it('credits the 15 km to the Particle Data Group’s review and links it, with NASA’s page, after the run only', () => {
    expect(html).toContain('October 2021 edition, says most muons are made')
    expect(html).not.toContain('it comes from an educational page')
    for (const href of ['pdg.lbl.gov/2021/reviews/rpp2021-rev-cosmic-rays.pdf', 'imagine.gsfc.nasa.gov/ask_astro/relativity.html']) {
      expect(results).toContain(href)
      expect(html).not.toContain(href)
    }
    expect(results).toContain('no longer have this passage')
  })

  it('says the paper’s own rest lifetime was 2.211 microseconds, in the results note and the tutor', () => {
    expect(results).toContain('2.211 microseconds')
    expect(tutorSource).toContain('2.211 microseconds')
  })

  it('says the ring’s 0.99942 c is worked out here from the paper’s γ, and gives the corrected references', () => {
    expect(results).toContain('0.99942 c, is worked out here from the paper’s γ = 29.33')
    expect(results).toContain('Physics Letters B 866 (2025) 139511')
    expect(results).toContain('Physical Review D 87, 052003 (2013)')
  })

  it('names the Fermilab check page and the pages found and not linked', () => {
    expect(html).toContain('shows a check page to automated tools')
    expect(html).toContain('NASA’s “Stargaze”')
  })
})
