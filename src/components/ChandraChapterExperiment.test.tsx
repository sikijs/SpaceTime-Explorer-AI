import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { ChandraChapterExperiment } from './ChandraChapterExperiment'
import { degreesText, PictureAngle, pictureAngleCaption, PictureEnergy, pictureEnergyCaption, keVText } from './ChandraChapterPictures'
import { ChandraChapterWordsBox } from './ChandraChapterWordsBox'
import { existsSync, readFileSync } from 'node:fs'
import { ANGLE_CHOICES, chandraNumbers, coneCheckDeg, ENERGY_CHOICES } from '../physics/chandraChapter'

// Render checks only (no browser): Our Eyes in Space, Chapter 2 (Chandra), build step 2: the introduction, the links, the Words box, Part 1 and Picture 1 with its caption. They do not check how the page looks.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const count = (html: string, text: string) => html.split(text).length - 1

describe('Chandra chapter renders at rest', () => {
  const html = clean(renderToStaticMarkup(createElement(ChandraChapterExperiment, {})))
  const intro = html.slice(0, html.indexOf('Part 1: Predict, then watch'))

  it('has its title, the opening hook (with the Chandra X-ray Center as its source) and Part 1 with its lead', () => {
    expect(html).toContain('Chandra: Hot Gas and Mirrors Like Barrels')
    expect(html).toContain('data-testid="chandra-chapter-hook"')
    expect(html).toContain('The gas that outweighs the galaxies')
    expect(html).toContain('30 to 100 million degrees hot')
    expect(html).toContain('weighs more than all the cluster’s galaxies')
    expect(html).toContain('Chandra X-ray Center, “Groups and Clusters of Galaxies”')
    expect(count(html, 'As of December 2026')).toBe(1)
    expect(html).toContain('Part 1: Predict, then watch')
    expect(html).toContain('What we are about to do.')
  })

  it('offers seven energy choices and five angle choices, and Run is not yet available', () => {
    for (const c of ENERGY_CHOICES) expect(html).toContain(`aria-label="Prediction 1: ${c.label}"`)
    for (const c of ANGLE_CHOICES) expect(html).toContain(`aria-label="Prediction 2: ${c.label}"`)
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Run<\/button>/)
    expect(html).toContain('Answer both predictions above to run the experiment.')
  })

  it('shows Start over from the first screen, greyed out, and no locked note yet', () => {
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
    expect(html).not.toContain('Your prediction is locked')
    expect(html).not.toContain('Change prediction')
  })

  it('does not show any picture, Part 2, 3 or 4, or any guess mark before the first run', () => {
    expect(html).not.toContain('<svg')
    expect(html).not.toContain('YOUR GUESS')
    expect(html).not.toContain('Part 2: Now try it yourself')
    expect(html).not.toContain('Part 3: The results')
    expect(html).not.toContain('Part 4: The tutor')
    expect(html).not.toContain('chandra-build-note')
  })

  it('introduces Chandra, its mirrors and detectors in plain words, with the facts as the pages state them', () => {
    for (const text of ['23 July 1999', 'flagship mission for X-ray astronomy', 'about 10,000 kilometres to about 140,000 kilometres', 'Chandra in more detail.', 'Four pairs of mirrors, nested inside each other like glass barrels', 'the widest 1.23 metres across',
      'each about 84 centimetres long', 'iridium', 'less than two metres tall', '10 chips (CCDs)', '16 millionths of a second', '0.5 arcsecond', 'From the Chandra X-ray Center’s “Chandra Specifications”', 'read on 21 December 2026', 'this page’s own']) {
      expect(intro).toContain(text)
    }
    expect(intro).toContain('data-testid="chandra-intro-detail"')
  })

  it('shows a credited, labelled drawing of Chandra after "Meet Chandra", with the credit as the page prints it, the links, the original size and a "Where the real picture comes from" line', () => {
    expect(intro).toContain('data-testid="chandra-intro-picture"')
    expect(intro).toContain('images/our-eyes-chandra/chandra-spacecraft-labeled.jpg')
    expect(intro).toContain('Credit: Illustration: NGST &amp; NASA/CXC') // the ampersand is escaped in the rendered markup
    expect(intro).toContain('craftIllustrations.html')
    expect(intro).toContain('NASA’s media guidelines')
    expect(intro).toContain('image use policy')
    expect(intro).toContain('The original size (765 × 417 pixels), with no change.')
    expect(intro).toContain('Where the real picture comes from.')
    expect(intro).toContain('An artist’s illustration, not a photograph.')
    expect(intro).toMatch(/<img[^>]*alt="[^"]{60,}"/)
    expect(intro.indexOf('Meet Chandra.')).toBeLessThan(intro.indexOf('data-testid="chandra-intro-picture"'))
    expect(intro.indexOf('data-testid="chandra-intro-picture"')).toBeLessThan(intro.indexOf('Chandra in more detail.'))
  })

  it('has the picture file in place, a real JPEG of the stated size', () => {
    const path = 'public/images/our-eyes-chandra/chandra-spacecraft-labeled.jpg'
    expect(existsSync(path)).toBe(true)
    const bytes = readFileSync(path)
    expect(bytes[0]).toBe(0xff)
    expect(bytes[1]).toBe(0xd8)
    expect(intro).toContain('width="765" height="417"')
  })

  it('gives a "Chandra at a glance" table with the technical facts, each row with its source, and a note on where the pages differ', () => {
    expect(intro).toContain('Chandra at a glance.')
    for (const row of ['Launched', 'Length and width', 'Mass', 'Orbit', 'Power', 'Staying steady', 'Talking to Earth', 'Temperature', 'What catches X-rays', 'The main camera, ACIS', 'The fast camera, HRC', 'Gratings', 'How long it has worked']) {
      expect(intro).toContain(`>${row}</td>`)
    }
    for (const text of ['on Space Shuttle Columbia', 'five burns of its own engine', '19.5 m wide', 'It is the largest satellite a shuttle has ever launched', 'About 4,800 kg', '63.5 hours', 'about 2 kilowatts', 'hair dryer', '2,350 W', '6 reaction wheels',
      'within 3 mm, which is about 0.6 arcsecond', 'Deep Space Network about every 8 hours', 'about 16 hours of data', 'about 22 °C', '-120 °C', '400 cm²', 'less than one sheet of A4 paper', '1,024 × 1,024 pixels', '0.492 arcsecond', 'about 27 years after launch',
      'fuel for its wheel-balancing thrusters for about 50 more years', 'Chandra Spacecraft” (revised 3 December 2026)', 'the specifications page gives 1.2 and 10 metres where the guide gives 1.23 and 10.07']) {
      expect(intro).toContain(text)
    }
    expect(count(intro, 'Observatory Guide') + count(intro, 'Specifications page') + count(intro, 'Chandra Spacecraft')).toBeGreaterThanOrEqual(13)
    expect(intro.indexOf('Chandra at a glance.')).toBeLessThan(intro.indexOf('How sharp.'))
  })

  it('explains how Chandra works in seven numbered steps, after "Mirrors for X-rays" and before the new words, following the drawing’s labels', () => {
    expect(intro).toContain('data-testid="chandra-how-it-works"')
    expect(intro).toContain('How Chandra works, step by step.')
    expect(intro).toContain('Follow the labels on the drawing above, from left to right.')
    expect(intro).toContain('<ol')
    expect(count(intro.slice(intro.indexOf('<ol')), '<strong>The door.</strong>')).toBe(1)
    for (const text of ['The door.', 'sunshade door', 'point as close as 45 degrees to the Sun', 'The mirrors catch the X-rays and steer them.', 'a front mirror and a back mirror, each a different curve', 'about half as wide as a human hair, about 10 metres away',
      'The long tube holds everything in line.', 'optical bench is a tube about 10 metres long', 'A camera at the focus records each X-ray.', 'ACIS</strong> is a set of ten chips (CCDs)', 'about one for every 3.7 eV of its energy', 'an X-ray of 1 keV frees about 270 electrons',
      'HRC</strong> is a pair of plates made of 69,000,000 tiny glass tubes each', 'a cloud of 30,000,000 electrons forms', '16 millionths of a second', 'position, energy and time of arrival', 'Or the gratings.', 'as a prism spreads light into colours', 'Keeping steady.', 'called dither, by about 16 arcseconds',
      'Sending the pictures home.', 'about every 8 hours', 'Chandra X-ray Center in Cambridge, Massachusetts', 'A year after an observation, the processed data go into a public archive.']) {
      expect(intro).toContain(text)
    }
    expect(intro.indexOf('Mirrors for X-rays.')).toBeLessThan(intro.indexOf('How Chandra works, step by step.'))
    expect(intro.indexOf('How Chandra works, step by step.')).toBeLessThan(intro.indexOf('Some new words'))
    expect(intro).toContain('No page says why each pair has two mirrors, so this page does not')
    expect(intro).toContain('the 1 keV example is this page’s own sum')
    expect(intro).toContain('One page gives the optical bench as 9.2 metres and the spacecraft page as 10; this page uses 10.')
  })

  it('uses a 1 keV example for the electrons, not the gas in Prediction 1, and keeps the cameras’ energy ranges for later', () => {
    const block = intro.slice(intro.indexOf('data-testid="chandra-how-it-works"'), intro.indexOf('Some new words'))
    expect(block).not.toContain('4.31')
    expect(block).not.toContain('1,164 electrons')
    expect(block).not.toMatch(/\d(\.\d+)? ?(–|to) ?\d+ keV/)
    expect(block).not.toContain('0.2 to 10')
  })

  it('names the four new words and defines them in the Words box, and links the two plain pages before the run and the technical ones only after it', () => {
    for (const word of ['optical bench', 'dither', 'aspect camera', 'microchannel plate']) expect(intro).toContain(word)
    for (const entry of ['Optical bench:', 'Dither:', 'Aspect camera:', 'Microchannel plate:']) expect(intro).toContain(entry)
    expect(intro).toContain('chandra.harvard.edu/about/asc.html')
    expect(intro).toContain('chandra.harvard.edu/about/hardware.html')
    expect(intro).not.toContain('science_instruments.html')
    expect(intro).not.toContain('POG/html/chap5.html')
  })

  it('tells a narrow-screen reader to slide the table sideways', () => {
    expect(intro).toContain('On a narrow screen, slide the table sideways to see all its columns.')
  })

  it('holds the cameras’ energy ranges, the gratings’ energy ranges and the mirror angles out of the introduction (CLAUDE.md §12)', () => {
    for (const text of ['0.2 to 10 keV', '0.08', '0.4 to 10', '0.09 to 3', '0.4–10', '0.2–10', 'grazing angle of']) expect(intro.replace('grazing angle of a mirror shell', '')).not.toContain(text)
    expect(intro).not.toMatch(/\d(\.\d+)? ?(–|to) ?10 keV/)
  })

  it('names the new words in the introduction and defines them in the Words box, and links the two new plain pages', () => {
    for (const word of ['reaction wheel', 'CCD', 'effective area', 'Deep Space Network', 'grating']) expect(intro).toContain(word)
    for (const entry of ['Reaction wheel:', 'CCD:', 'Effective area:', 'Deep Space Network:', 'Grating:']) expect(intro).toContain(entry)
    expect(intro).toContain('chandra.harvard.edu/about/spacecraft.html')
    expect(intro).toContain('chandra.harvard.edu/about/top_ten.html')
  })

  it('explains hot gas, the keV and mirrors for X-rays before the new words, with the bullet-and-wall picture', () => {
    for (const text of ['Hot gas and light.', 'Energy in keV.', 'Mirrors for X-rays.', 'the way bullets go into a wall', 'ricochet']) expect(intro).toContain(text)
    expect(intro.indexOf('Mirrors for X-rays.')).toBeLessThan(intro.indexOf('Some new words'))
  })

  it('says that predictions never change the real pictures or tables, and names the Part 2 settings', () => {
    expect(intro).toContain('Your predictions never change the real pictures or tables.')
    expect(intro).toContain('drawn on them in white')
    expect(intro).toContain('change two drawings')
  })

  it('gives neither prediction’s answer in the introduction, and does not name Chandra’s energy range or any angle (CLAUDE.md §12)', () => {
    const n = chandraNumbers()
    const hundredths = (x: number, d: number) => x.toFixed(d)
    expect(intro).not.toContain(hundredths(n.clusterEnergyKeV, 1)) // 4.3
    expect(intro).not.toContain(hundredths(n.clusterEnergyKeV, 2)) // 4.31
    expect(intro).not.toContain('4,309')
    expect(intro).not.toMatch(new RegExp(`${hundredths(n.outerShellAngleDeg, 2).replace('.', '\\.')} degrees?`)) // 0.87 degrees
    expect(intro).not.toMatch(/0\.875 degrees?/)
    expect(intro).not.toContain('0.2 to 10 keV')
    expect(intro).not.toMatch(/about (1|one) degree/i)
    expect(intro).not.toContain('105 times')
    expect(intro).not.toContain('103 times')
    // The links that give the numbers appear only after the run.
    expect(intro).not.toContain('telescope_system.html')
    expect(intro).not.toContain('galaxy_clusters.html')
    expect(intro).not.toContain('specs.html')
    expect(intro).toContain('chandra.harvard.edu/edu/chandra101.html')
    expect(intro).toContain('chandra.harvard.edu/xray_astro/xrays.html')
    expect(html).not.toContain('More to read, now that you have made your guesses')
  })

  it('opens every link in a new tab', () => {
    const links = intro.match(/<a href="[^"]*"[^>]*>/g) ?? []
    expect(links.length).toBeGreaterThanOrEqual(2)
    for (const l of links) expect(l).toContain('target="_blank"')
  })

  it('includes the collapsed Words and formulas box with the new words named in the introduction', () => {
    expect(intro).toContain('Words and formulas')
    for (const word of ['photon', 'electron-volt', 'keV', 'kelvin', 'cluster of galaxies', 'kT', 'grazing angle', 'nested', 'focal length', 'log scale']) expect(intro).toContain(word)
  })
})

describe('Chandra chapter: Words and formulas box', () => {
  const before = clean(renderToStaticMarkup(createElement(ChandraChapterWordsBox, { afterRun: false })))
  const after = clean(renderToStaticMarkup(createElement(ChandraChapterWordsBox, { afterRun: true })))

  it('defines the terms and works both formulas with a neutral example before the run', () => {
    for (const text of ['Photon:', 'Electron-volt (eV) and keV:', 'kT:', 'Grazing angle:', 'Nested:', 'Focal length:', 'E ≈ kT', 'angle ≈ r ÷ 4f', 'imagined gas at 10 million kelvin', '862 eV', 'r = 0.2 m and f = 5 m', '0.57 degrees', '11.6 million kelvin']) {
      expect(before).toContain(text)
    }
  })

  it('gives neither answer before the run, and gives both worked with this page’s numbers after it', () => {
    expect(before).not.toContain('4,309 eV')
    expect(before).not.toMatch(/0\.875 degrees?/)
    expect(before).not.toContain('The same formulas with this page’s numbers')
    expect(after).toContain('The same formulas with this page’s numbers')
    expect(after).toContain('4,309 eV')
    expect(after).toContain('4.31 keV')
    expect(after).toContain('0.875 degrees')
  })
})

describe('Chandra chapter: Picture 1', () => {
  const n = chandraNumbers()
  const pic = (id: (typeof ENERGY_CHOICES)[number]['id'] | null) => clean(renderToStaticMarkup(createElement(PictureEnergy, { guessId: id })))

  it('draws the scale, the real marks and the references, with numbers from the physics module', () => {
    const html = pic(null)
    expect(html).toContain('Picture 1. How much energy does a typical X-ray photon from gas at 50 million degrees carry?')
    expect(html).toContain(keVText(n.clusterEnergyKeV))
    expect(html).toContain('Gas at 50 million degrees:')
    expect(html).toContain(`${keVText(n.clusterEnergyLowKeV)} to ${keVText(n.clusterEnergyHighKeV)}`)
    expect(html).toContain(keVText(n.coronaEnergyKeV))
    expect(html).toContain('Green visible light (550 nm):')
    expect(html).toContain('2.25 eV')
    expect(html).toContain('Calculated here (E ≈ kT)')
    expect(html).toContain('A reference, for scale')
    expect(html).not.toContain('YOUR GUESS')
  })

  it('draws a white YOUR GUESS box and arrow only when a guess is made, and a different guess at a different place', () => {
    const none = pic(null)
    const low = pic('k0_1')
    const high = pic('k100')
    expect(none).not.toContain('YOUR GUESS')
    expect(low).toContain('YOUR GUESS (Prediction 1):')
    expect(low).toContain('about 0.1 keV per photon')
    expect(high).toContain('about 100 keV per photon')
    const arrowX = (html: string) => html.match(/<polygon points="([\d.]+),\d+ [\d.]+,\d+ [\d.]+,\d+" fill="#ffffff"/)?.[1]
    expect(arrowX(low)).toBeDefined()
    expect(arrowX(low)).not.toBe(arrowX(high))
  })

  it('keeps the unit’s capitals in a guess label (keV, not kev)', () => {
    expect(pic('k3')).toContain('about 3 keV per photon')
    expect(pic('k3')).not.toContain(' kev')
  })

  it('draws the real marks the same whatever is guessed (a guess never changes the picture)', () => {
    const real = (html: string) => (html.match(/<polygon[^>]*fill="#22d3ee"[^>]*>/g) ?? []).join('') + (html.match(/<rect[^>]*fill="#22d3ee"[^>]*>/g) ?? []).join('')
    expect(real(pic('k0_1'))).toBe(real(pic('k100')))
    expect(real(pic('k3'))).toBe(real(pic(null)))
  })

  it('has a caption that names every drawn element, gives a worked moment and three-part look-fors, and says where the picture comes from', () => {
    const cap = clean(renderToStaticMarkup(pictureEnergyCaption()))
    for (const text of ['How to read Picture 1.', 'The line with numbers', 'The cyan diamond', 'The cyan band', 'The grey diamonds', 'The white arrow and its YOUR GUESS box', 'Units.', 'A worked moment.', 'What to look for.', 'Look at:', 'What it means:', 'Why it matters:',
      'Where the real picture comes from.', 'Measured, by the Chandra X-ray Center:', 'Calculated here:', 'Imagined:', 'no official page states this link', 'too close and bright for Chandra']) {
      expect(cap).toContain(text)
    }
    expect(count(cap, 'Look at:')).toBe(3)
    expect(count(cap, 'What it means:')).toBe(3)
    expect(count(cap, 'Why it matters:')).toBe(3)
    expect(cap).toContain('4,309 eV')
    expect(cap).toContain('4.31 keV')
    expect(cap).not.toMatch(/\b(you were right|wrong|matched|correct|well done)\b/i)
  })

  it('holds Chandra’s own energy range back from the picture and its caption (it belongs to the results)', () => {
    const cap = clean(renderToStaticMarkup(pictureEnergyCaption()))
    expect(pic('k3')).not.toContain('Chandra’s band')
    expect(cap).toContain('is held back for the results')
  })
})

describe('Chandra chapter: Picture 2', () => {
  const n = chandraNumbers()
  const pic = (id: (typeof ANGLE_CHOICES)[number]['id'] | null) => clean(renderToStaticMarkup(createElement(PictureAngle, { guessId: id })))

  it('writes angles in degrees, with the plural except for exactly one', () => {
    expect(degreesText(0.8748)).toBe('0.875 degrees')
    expect(degreesText(1)).toBe('1 degree')
    expect(degreesText(90)).toBe('90 degrees')
    expect(degreesText(0.1)).toBe('0.1 degrees')
  })

  it('draws the scale, the outermost shell’s angle, its cross-check and the head-on reference, with numbers from the physics module', () => {
    const html = pic(null)
    const [lo, hi] = coneCheckDeg(1)
    expect(html).toContain('Picture 2. At what angle do X-rays meet Chandra’s outermost mirror?')
    expect(html).toContain(`${degreesText(n.outerShellAngleDeg)} (calculated here)`)
    expect(html).toContain('The outermost shell, 1.23 m wide:')
    expect(html).toContain(`about ${Math.round(n.headOnRatio)} times shallower than head-on`)
    expect(html).toContain(`${lo.toFixed(3)} to ${hi.toFixed(3)} degree`)
    expect(html).toContain('Head-on: 90 degrees')
    expect(html).toContain('Calculated here (angle ≈ r ÷ 4f)')
    expect(html).not.toContain('YOUR GUESS')
  })

  it('draws a white YOUR GUESS box and arrow only when a guess is made, at a different place for a different guess, with the unit’s wording', () => {
    const low = pic('a0_1')
    const high = pic('a90')
    expect(pic(null)).not.toContain('YOUR GUESS')
    expect(low).toContain('YOUR GUESS (Prediction 2):')
    expect(low).toContain('about 0.1 degree from the surface')
    expect(high).toContain('head-on, 90 degrees from the surface')
    const arrowX = (html: string) => html.match(/<polygon points="([\d.]+),\d+ [\d.]+,\d+ [\d.]+,\d+" fill="#ffffff"/)?.[1]
    expect(arrowX(low)).toBeDefined()
    expect(arrowX(low)).not.toBe(arrowX(high))
  })

  it('draws the real marks the same whatever is guessed', () => {
    const real = (html: string) => (html.match(/<polygon[^>]*fill="#22d3ee"[^>]*>/g) ?? []).join('') + (html.match(/<rect[^>]*fill="#22d3ee"[^>]*>/g) ?? []).join('') + (html.match(/<polygon[^>]*fill="#94a3b8"[^>]*>/g) ?? []).join('')
    expect(real(pic('a0_1'))).toBe(real(pic('a90')))
    expect(real(pic('a1'))).toBe(real(pic(null)))
  })

  it('has a caption that names every drawn element, works the rule step by step, gives three-part look-fors and says where the picture comes from, without a verdict', () => {
    const cap = clean(renderToStaticMarkup(pictureAngleCaption()))
    for (const text of ['How to read Picture 2.', 'The line with numbers', 'The cyan diamond', 'The cyan band', 'The grey diamond', 'The white arrow and its YOUR GUESS box', 'Units.', 'A worked moment.', 'angle ≈ r ÷ 4f', '0.6150 ÷ 40.28'.replace('0.6150', '0.615'), '0.0153 radians'.replace('0.0153', '0.0153'),
      'What to look for.', 'Where the real picture comes from.', 'Stated, in NASA’s Chandra Proposers’ Observatory Guide (Table 4.1):', 'Calculated here:', 'Imagined:', 'this page’s own inference', 'the guide does not give a grazing angle']) {
      expect(cap).toContain(text)
    }
    expect(count(cap, 'Look at:')).toBe(3)
    expect(count(cap, 'What it means:')).toBe(3)
    expect(count(cap, 'Why it matters:')).toBe(3)
    expect(cap).toContain('0.875 degrees')
    expect(cap).toContain('agree to within about 2 percent')
    expect(cap).not.toMatch(/\b(you were right|wrong|matched|correct|well done)\b/i)
  })
})

