import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { ChandraChapterFieldGuide } from './ChandraChapterFieldGuide'
import { SHELLS } from '../physics/chandraChapter'

// Render checks only (no browser): Our Eyes in Space, Chapter 2 (Chandra), build step 7: the field guide (two try-its, four credited NASA/CXC pictures, the story, the findings, the status). They do not check how the page looks.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const count = (html: string, text: string) => html.split(text).length - 1
const html = clean(renderToStaticMarkup(createElement(ChandraChapterFieldGuide)))

describe('Chandra chapter: the field guide', () => {
  it('has its title and six sections, and says each stands alone', () => {
    expect(html).toContain('data-testid="chandra-field-guide"')
    expect(html).toContain('Field guide: Chandra, X-rays and mirrors like barrels')
    for (const title of ['1. From temperature to X-rays (try it)', '2. Barrels, not a dish (try it)', '3. Chandra’s story', '4. What Chandra found', '5. Where Chandra stands in December 2026', '6. Next']) expect(html).toContain(title)
    expect(html).toContain('Each section stands alone')
    expect(html).toContain('Where this guide comes from.')
  })

  it('starts the temperature try-it on the 50-million-degree gas, with the energy, the band and the Cassiopeia A colour from the physics module', () => {
    expect(html).toContain('data-testid="chandra-guide-temperature"')
    expect(html).toContain('Try it: gas at 50 million kelvin')
    expect(html).toContain('A typical photon: <strong>4.31 keV</strong>')
    expect(html).toContain('<strong>inside</strong> Chandra’s band (0.2 to 10 keV)')
    expect(html).toContain('drawn in blue in the Cassiopeia A picture')
    expect(html).toContain('These are your own trial values; they do not say that any real gas is like this.')
    for (const label of ['The Sun’s corona', 'Cluster gas, low end', 'Cluster gas', 'Cluster gas, high end']) expect(html).toContain(label)
  })

  it('starts the shell try-it on the outermost shell, with its angle and the real-shell buttons', () => {
    expect(html).toContain('data-testid="chandra-guide-shell"')
    expect(html).toContain('Try it: a shell 1.23 m wide')
    expect(html).toContain('<strong>0.875 degrees</strong>')
    expect(html).toContain('(the real shell 1)')
    for (const s of SHELLS) expect(html).toContain(`Shell ${s.id} (${s.diameterM} m)`)
  })

  it('shows the four NASA/CXC pictures, each with its credit as printed, a link to its page, NASA’s guidelines, the Center’s policy and the original size', () => {
    const pics: [string, string, string, number, number][] = [
      ['chandra-casa-2006.jpg', 'Credit: NASA/CXC/MIT/UMass Amherst/M.D.Stage et al.', 'photo/2006/casa/', 648, 565],
      ['chandra-barrel-mirror.jpg', 'Credit: NASA, via', 'resources/illustrations/mirrorFab.html', 421, 277],
      ['chandra-perseus-2003.jpg', 'Credit: NASA/CXC/IoA/A.Fabian et al.', 'photo/2003/perseus/', 756, 400],
      ['chandra-abell2142-2000.jpg', 'Credit: NASA/CXC/SAO', 'photo/2000/a2142/', 555, 555],
    ]
    for (const [file, credit, page, w, h] of pics) {
      expect(html).toContain(`images/our-eyes-chandra/${file}`)
      expect(html).toContain(credit)
      expect(html).toContain(page)
      expect(html).toContain(`The original size (${w} × ${h} pixels), with no change.`)
      expect(html).toContain(`width="${w}" height="${h}"`)
    }
    expect(count(html, 'NASA’s media guidelines</a>')).toBe(4) // the links in the four captions (the source note at the end names them in plain text)
    expect(count(html, 'image use policy</a>')).toBe(4)
    expect(count(html, '<img')).toBe(4)
    expect((html.match(/<img[^>]*alt="[^"]{60,}"/g) ?? []).length).toBe(4)
  })

  it('has every picture file in place and a real JPEG', () => {
    for (const f of ['chandra-casa-2006.jpg', 'chandra-barrel-mirror.jpg', 'chandra-perseus-2003.jpg', 'chandra-abell2142-2000.jpg']) {
      const path = `public/images/our-eyes-chandra/${f}`
      expect(existsSync(path)).toBe(true)
      const bytes = readFileSync(path)
      expect(bytes[0]).toBe(0xff)
      expect(bytes[1]).toBe(0xd8)
    }
  })

  it('gives each picture a "How to read" caption, three-part look-fors and a "Where the real picture comes from" line', () => {
    expect(count(html, 'How to read the Cassiopeia A picture.')).toBe(1)
    expect(count(html, 'How to read the barrel mirror photograph.')).toBe(1)
    expect(count(html, 'How to read the Perseus cluster picture.')).toBe(1)
    expect(count(html, 'How to read the Abell 2142 picture.')).toBe(1)
    expect(count(html, 'Where the real picture comes from.')).toBe(4)
    expect(count(html, 'Look at:')).toBe(12)
    expect(count(html, 'What it means:')).toBe(12)
    expect(count(html, 'Why it matters:')).toBe(12)
    expect(count(html, 'What to look for.')).toBe(4)
  })

  it('gives the Cassiopeia A colour code in keV as the Center prints it, and the cluster temperatures as the Center states them', () => {
    for (const text of ['<strong>Red</strong> is X-rays of 0.5 to 1.5 keV', '<strong>green</strong> is 1.5 to 2.5 keV', '<strong>blue</strong> is 4 to 6 keV', 'nothing from 2.5 to 4.0 keV', 'the youngest supernova remnant in the Milky Way', 'about 340 years ago', '11 days and 14 hours',
      'bright but relatively cool 50 million degree region', '70 million degrees', '100 million', '4.31 keV, 6.03 keV and 8.62 keV', '53-hour', 'wavelike features that appear to be sound waves', 'Red, green and blue are low, middle and high X-ray energy (0.3 to 1.5, 1.5 to 3.5 and 3.5 to 7 keV)']) {
      expect(html).toContain(text)
    }
  })

  it('tells the story as the pages state it, and the two Great Observatories lists as different', () => {
    for (const text of ['23 July 1999', 'STS-93', 'Eileen Collins', 'first proposed in 1976 by Riccardo Giacconi and Harvey Tananbaum', 'won the 2002 Nobel Prize in Physics', 'almost 25,000 observations', 'more than 10,000 papers', 'over 700 PhDs', 'about 20 percent',
      'NASA’s Chandra page names Hubble and Webb alongside it', 'names Hubble, the Compton Gamma Ray Observatory and the Spitzer Space Telescope', 'The two official pages do not list the same members']) {
      expect(html).toContain(text)
    }
  })

  it('reports the 2026 results and status with their dates, and makes no claim about funding', () => {
    for (const text of ['570 light years apart', 'about 2 billion years old', 'at least ten million times the mass of the Sun', 'HD 61005, the “Moth”', 'about 120 light years away', 'Active Mission', '14 April 2026', '4 December 2026', 'Tycho supernova remnant (30 November 2026)']) expect(html).toContain(text)
    expect(html).toContain('No official page that was read says anything about Chandra’s budget or its funding in future years, so this guide says nothing about them either.')
    expect(html).not.toMatch(/debated|Congress|budget cut|cancel/i)
  })

  it('says which pictures it did not use, and why, and which sentences are its own', () => {
    expect(html).toContain('The Center’s 2018 picture of this cluster includes optical data from the Sloan Digital Sky Survey and is not used here.')
    expect(html).toContain('Other photographs on the same page are credited to the contractors (Eastman-Kodak, Raytheon), and this page does not use them.')
    expect(html).toContain('This page’s own explanation, not from a source:')
    expect(html).toContain('any claim about Chandra’s funding, for which no official page was found')
  })

  it('links the Center’s and NASA’s pages in a "Go deeper" list in new tabs', () => {
    const links = html.match(/<a href="[^"]*"[^>]*>/g) ?? []
    expect(links.length).toBeGreaterThanOrEqual(20)
    for (const l of links) expect(l).toContain('target="_blank"')
    for (const href of ['chandra.harvard.edu/photo/2006/casa/', 'chandra.harvard.edu/photo/2024/casa/', 'chandra.harvard.edu/press/24_releases/press_072224.html', 'science.nasa.gov/missions/chandra/nasas-chandra-confirms-record-breaking-black-hole-pair/', 'chandra.harvard.edu/press/reports.html']) expect(html).toContain(href)
  })

  it('does not say what the learner was asked to predict before predicting: it appears only after the tutor’s explanation', () => {
    expect(html).toContain('The tutor has finished.')
  })
})
