import { createElement } from 'react'
import { existsSync, readFileSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { HubbleChapterExperiment } from './HubbleChapterExperiment'
import { DrawingTwoStars, STAR_LABEL_MIN_GAP_PX, starLabelPlacement, drawingReadout, drawingTwoStarsCaption, lightGatheredText, PictureLight, pictureLightCaption, PictureSharpness, pictureSharpnessCaption, wavelengthText, widthText } from './HubbleChapterPictures'
import { HubbleChapterFieldGuide } from './HubbleChapterFieldGuide'
import { HubbleChapterResults } from './HubbleChapterResults'
import { HubbleChapterTutor } from './HubbleChapterTutor'
import { HubbleChapterWordsBox } from './HubbleChapterWordsBox'
import { scientificText } from './HubbleChapterPictures'
import { hubbleNumbers, LIGHT_CHOICES, SHARPNESS_CHOICES, sharpnessGuessArcsec } from '../physics/hubbleChapter'

// Render checks only (no browser): Our Eyes in Space, Chapter 1 (Hubble), build step 2: the introduction, the links, the Words box, Part 1 and Picture 1 with its caption. They do not check how the page looks.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const count = (html: string, text: string) => html.split(text).length - 1

describe('Hubble chapter renders at rest', () => {
  const html = clean(renderToStaticMarkup(createElement(HubbleChapterExperiment, {})))
  const intro = html.slice(0, html.indexOf('Part 1: Predict, then watch'))

  it('has its title, the opening hook (with NASA as its source) and Part 1 with its lead', () => {
    expect(html).toContain('Hubble: How Much Light, How Sharp?')
    expect(html).toContain('data-testid="hubble-chapter-hook"')
    expect(html).toContain('Ten days of staring at nothing')
    expect(html).toContain('NASA, “Hubble Deep Fields”')
    expect(html).toContain('Part 1: Predict, then watch')
    expect(html).toContain('What we are about to do.')
  })

  it('opens with the exciting fact, asks the question, then meets Hubble with a credited NASA photograph of it in orbit, in the Chandra pattern’s order', () => {
    expect(intro).toContain('one small patch of sky that looked empty')
    expect(intro).toContain('342 separate pictures')
    expect(intro).toContain('four billion times fainter than the human eye can see')
    for (const text of ['The question.', 'What you will do.', 'Meet Hubble.', '24 April 1990', 'about 480 kilometres up', '2.4 metres across', 'What a mirror does.', 'data-testid="hubble-intro-photo"', 'images/our-eyes-hubble/hubble-in-orbit.jpg', 'Credit: Image Credit: NASA', 'hubble-space-telescope-hst-7',
      'A resized copy (1400 × 930 pixels), with no other change.']) {
      expect(intro).toContain(text)
    }
    expect(intro).not.toContain('Astronauts have repaired Hubble five times.')
    const order = ['The question.', 'What you will do.', 'Meet Hubble.', 'data-testid="hubble-intro-photo"', 'data-testid="hubble-intro-drawing"', 'Hubble in more detail.', 'What a mirror does.', 'A light bucket.', 'Sharpness.', 'How Hubble works, step by step.', 'Some new words'].map((x) => intro.indexOf(x))
    for (const at of order) expect(at).toBeGreaterThan(-1)
    expect([...order].sort((a, b) => a - b)).toEqual(order)
  })

  it('shows NASA’s labelled cutaway drawing after the photograph, with its credit, links, resize note, a "Where the real picture comes from" line and a note on what it shows', () => {
    for (const text of ['data-testid="hubble-intro-drawing"', 'images/our-eyes-hubble/hubble-cutaway-labeled.jpg', 'A labelled cutaway of Hubble.', 'open the full-size picture to read it', 'Credit: NASA’s Goddard Space Flight Center', 'Cutaway diagram of the Hubble Space Telescope', 'science.nasa.gov/mission/hubble/observatory/design/',
      'NASA’s media guidelines', 'A resized copy (2400 × 1150 pixels, from 5640 × 2704), with no other change.', 'wp-content/uploads/2023/04/hstcutout-labels.gif', 'a large file, about 5 megabytes', 'An artist’s cutaway drawing, not a photograph.', 'it includes NICMOS, an instrument that is now inactive']) {
      expect(intro).toContain(text)
    }
    expect(intro).toMatch(/<img[^>]*alt="[^"]{120,}"/)
    expect(intro).toContain('width="2400" height="1150"')
  })

  it('has the drawing file in place, a real JPEG', () => {
    const bytes = readFileSync('public/images/our-eyes-hubble/hubble-cutaway-labeled.jpg')
    expect(bytes[0]).toBe(0xff)
    expect(bytes[1]).toBe(0xd8)
    expect(bytes.length).toBeLessThan(1_500_000)
  })

  it('gives a "Hubble at a glance" table with fifteen rows, each with its source, and a note on where the pages differ and what is the page’s own', () => {
    const detail = intro.slice(intro.indexOf('Hubble in more detail.'), intro.indexOf('What a mirror does.'))
    for (const row of ['Launched', 'Servicing', 'Size and mass', 'Orbit', 'Power', 'Mirrors', 'Colours it sees', 'The main camera, WFC3', 'The survey camera, ACS', 'The two spectrographs', 'Fine Guidance Sensors', 'Staying steady', 'Gyroscopes', 'Talking to Earth', 'How long it has worked']) {
      expect(detail).toContain(`>${row}</td>`)
    }
    for (const text of ['24 April 1990, on the space shuttle Discovery', '5 visits by shuttle astronauts', 'replaced all six gyroscopes', '13.2 m long and 4.3 m across', 'about 12,200 kg', 'school bus', 'About 483 km up, tilted 28.5°', 'about 15 laps a day (1,440 minutes ÷ 95, worked out for this page)',
      'About 36 minutes of each lap are spent in Earth’s shadow', 'about 5,000 to 5,500 watts (NASA’s pages differ)', 'about 2,100 watts', 'roughly the same as five refrigerators', 'primary mirror is 2.4 m across and weighs 828 kg', 'near 21 °C', 'no bump on it would be taller than 15 cm',
      '115 to 2,500 nanometres', 'rose from 65,000 to 1,000,000', 'Installed in 2009', 'Installed in 2002', 'the most sensitive ultraviolet spectrograph ever', 'two are needed for that, and the third can measure star positions', '4 reaction wheels and 4 magnetic torquer bars', '90° in 15 minutes', 'to within 0.007 arcsecond',
      '6, of which 3 have failed', 'disagree on whether Hubble already uses one gyroscope', '1 megabit a second', 'about 18 gigabytes of science data a week', '36 years', 'over 23,000 papers', 'through the latter part of the 2020s and possibly into the 2030s']) {
      expect(detail).toContain(text)
    }
    expect(count(detail, '<tr')).toBe(16)
    expect(detail).toContain('On a narrow screen, slide the table sideways to see all its columns.')
    expect(detail).toContain('NASA’s pages differ in places')
    expect(detail).toContain('The laps a day is this page’s own sum.')
    expect(detail).toContain('are left for later in the chapter')
  })

  it('explains how Hubble works in eight numbered steps that follow the drawing’s labels, with the gaps stated', () => {
    const how = intro.slice(intro.indexOf('data-testid="hubble-how-it-works"'), intro.indexOf('Some new words'))
    expect(how).toContain('<ol')
    for (const text of ['How Hubble works, step by step.', 'Follow the labels on the cutaway drawing above.', 'The aperture door.', 'at least 50 degrees away from the Sun', 'The two mirrors.', 'a beam about the size of a dinner plate', 'The instruments at the back record the light.',
      'WFC3</strong> is the main imager', 'COS</strong> and <strong>STIS</strong> are spectrographs', 'the infrared camera in WFC3 has 1,000,000 of them', 'The Fine Guidance Sensors lock onto guide stars.', 'is rejected as a guide', 'Keeping steady.', '19,200 turns a minute', 'spinning bicycle wheel', 'turning the wheel one way makes the telescope turn the other',
      'Power.', 'about 38 percent of the time (worked out for this page)', 'Sending the pictures home.', 'White Sands in New Mexico', 'Space Telescope Science Institute in Baltimore', '1 year of exclusive use', 'Staying in repair.', 'No page read gives Hubble’s focal length or says how a pixel turns light into a number', 'The bicycle-wheel comparison is NASA’s']) {
      expect(how).toContain(text)
    }
    expect(count(how.slice(how.indexOf('<ol')), '</li></ul></li><li')).toBeGreaterThanOrEqual(1)
  })

  it('gives neither prediction’s answer in the detail table or the steps (no resolution figure, no "times more light", no "times fainter than the eye")', () => {
    const block = intro.slice(intro.indexOf('Hubble in more detail.'), intro.indexOf('Some new words')).replace(/<[^>]*>/g, ' ')
    expect(block).not.toMatch(/0\.05 ?(of an )?arcsecond/)
    expect(block).not.toContain('10 billion')
    expect(block).not.toContain('40,000')
    expect(block).not.toContain('117,551')
    expect(block).not.toMatch(/times (better|sharper|more light)/)
    expect(block).not.toMatch(/86 miles|138 k/)
  })

  it('names the new words in the introduction and defines them in the Words box, with the trips-a-day example', () => {
    for (const word of ['spectrograph', 'fine guidance sensor', 'reaction wheel', 'aperture door', 'gyroscope', 'relay satellite', 'solid-state recorder']) expect(intro).toContain(word)
    for (const entry of ['Spectrograph:', 'Fine guidance sensor:', 'Reaction wheel:', 'Aperture door:', 'Gyroscope:', 'Relay satellite:', 'Solid-state recorder:']) expect(intro).toContain(entry)
    expect(intro).toContain('Trips round Earth in a day')
    expect(intro).toContain('1,440 ÷ 95 ≈ 15.2')
    for (const href of ['hubble/observatory/design/instruments/', 'hubble/observatory/design/pointing-control/', 'hubble/observatory/design/design-communications/']) expect(intro).toContain(href)
  })

  it('has the intro photo in place, a real JPEG of the stated size, with a description for people who cannot see it', () => {
    const bytes = readFileSync('public/images/our-eyes-hubble/hubble-in-orbit.jpg')
    expect(bytes[0]).toBe(0xff)
    expect(bytes[1]).toBe(0xd8)
    expect(intro).toContain('width="1400" height="930"')
    expect(intro).toMatch(/<img[^>]*alt="[^"]{40,}"/)
  })

  it('offers five light choices and four sharpness choices, and Run is not yet available', () => {
    for (const c of LIGHT_CHOICES) expect(html).toContain(`aria-label="Prediction 1: ${c.label}"`)
    for (const c of SHARPNESS_CHOICES) expect(html).toContain(`aria-label="Prediction 2: ${c.label}"`)
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Run<\/button>/)
    expect(html).toContain('Answer both predictions above to run the experiment.')
  })

  it('shows Start over from the first screen, greyed out, and no locked note yet', () => {
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
    expect(html).not.toContain('Your prediction is locked')
  })

  it('does not show Picture 1, the after-run links or the build note before the first run', () => {
    expect(html).not.toContain('<svg')
    expect(html).not.toContain('YOUR GUESS')
    expect(html).not.toContain('More to read, now that you have made your guesses')
    expect(html).not.toContain('hubble-chapter-temp-note')
  })

  it('says that predictions never change the real pictures or tables', () => {
    expect(intro).toContain('Your predictions never change the real pictures or tables.')
    expect(intro).toContain('drawn on them in white')
  })

  it('gives neither prediction’s answer in the introduction, the words box or the neutral links (CLAUDE.md §12)', () => {
    const n = hubbleNumbers()
    for (const answer of ['117,551', '117551', '40,000', '40000', '0.05 arcsec', '0.058', '0.0577', '13.9', 'times finer than the ground', '12 mm', '12 millimetres']) expect(intro).not.toContain(answer)
    expect(intro).not.toContain(String(Math.round(n.lightRatio)))
    // The pages that state the numbers are listed only after the run.
    for (const page of ['hubble/observatory/design/optics', 'comparison-of-imaging-from-the-ground-and-space', 'why-have-a-telescope-in-space', 'lumenlearning.com']) expect(intro).not.toContain(page)
    // The neutral pages are there.
    for (const page of ['what-is-the-hubble-space-telescope', 'science.nasa.gov/mission/hubble/overview/', 'hubble-deep-fields']) expect(intro).toContain(page)
  })

  it('does not reveal the NASA coin comparison, which is Hubble’s own sharpness (the deliberate change from the spec)', () => {
    expect(intro).not.toMatch(/138 ?km|dime|86 miles/i)
    expect(intro).toContain('A button 1 centimetre across, seen from 2 kilometres away, spans about one arcsecond')
  })

  it('defines the arcsecond and the new words before they are needed, and uses the bucket comparison', () => {
    expect(intro).toContain('an arcsecond is 1/3,600 of a degree')
    expect(intro).toContain('A light bucket.')
    expect(intro).toContain('Rain falls on a wide bucket')
    for (const word of ['diameter', 'area', 'mirror', 'pupil', 'arcsecond', 'resolution', 'diffraction', 'seeing', 'wavelength', 'log scale']) expect(intro).toContain(word)
  })

  it('opens every link in a new tab', () => {
    const links = intro.match(/<a href="[^"]*"[^>]*>/g) ?? []
    expect(links.length).toBeGreaterThanOrEqual(3)
    for (const link of links) expect(link).toContain('target="_blank"')
  })

  it('does not show Part 2, 3 or 4', () => {
    expect(html).not.toContain('Part 2: Now try it yourself')
    expect(html).not.toContain('Part 3: The results')
    expect(html).not.toContain('Part 4: The tutor')
  })
})

describe('Hubble chapter: the Words and formulas box', () => {
  const before = clean(renderToStaticMarkup(createElement(HubbleChapterWordsBox, { afterRun: false })))
  const after = clean(renderToStaticMarkup(createElement(HubbleChapterWordsBox, { afterRun: true })))

  it('is collapsed, defines every term, and gives both formulas with a neutral worked example (a 10 cm mirror against a 1 cm one)', () => {
    expect(before).toContain('<details')
    expect(before).not.toContain('<details open')
    for (const term of ['Diameter', 'Area', 'Mirror', 'Pupil', 'Arcsecond', 'Resolution', 'Diffraction', 'Diffraction limit', 'Seeing', 'Wavelength', 'Log scale']) expect(before).toContain(`<strong>${term}`)
    expect(before).toContain('a 10 cm mirror against a 1 cm one is 10 times wider, so it gathers 10² = 100 times as much light')
    expect(before).toContain('θ = 1.22 × wavelength ÷ diameter')
    expect(before).toContain('This is the textbook (OpenStax) formula; no NASA or ESA page states it.')
  })

  it('does not work either formula with Hubble’s numbers until after the run', () => {
    expect(before).not.toContain('The same formulas, worked with Hubble’s numbers')
    expect(before).not.toContain('117,551')
    expect(before).not.toContain('0.0577')
    expect(after).toContain('The same formulas, worked with Hubble’s numbers')
    expect(after).toContain('117,551 times an eye')
    expect(after).toContain('0.0577 arcseconds')
    expect(after).toContain('12 mm across')
    expect(after).toContain('13.9')
  })
})

describe('Hubble chapter: Picture 1', () => {
  const n = hubbleNumbers()
  const picture = (guessId: (typeof LIGHT_CHOICES)[number]['id'] | null) => clean(renderToStaticMarkup(createElement(PictureLight, { guessId })))

  it('labels every drawn element on the canvas: the axis, the eye, both real numbers, the legend', () => {
    const html = picture('x100000')
    expect(html).toContain('Picture 1. How many times more light does Hubble’s mirror gather than a human eye?')
    expect(html).toContain('Light gathered, in times an eye’s (each step is ten times more)')
    expect(html).toContain('An eye’s pupil:')
    expect(html).toContain('What NASA’s page says:')
    expect(html).toContain('40,000 times an eye')
    expect(html).toContain('What the area rule gives:')
    expect(html).toContain('117,551 times an eye')
    expect(html).toContain('Calculated here')
    expect(html).toContain('Stated by NASA')
    expect(html).toContain('Your guess (a marker only: it has no size of its own)')
  })

  it('draws the white guess with its YOUR GUESS box only when a guess has been made, and makes it follow the guess', () => {
    expect(picture(null)).not.toContain('YOUR GUESS')
    const seen = new Set(LIGHT_CHOICES.map((c) => picture(c.id)))
    expect(seen.size).toBe(5)
    for (const c of LIGHT_CHOICES) expect(picture(c.id)).toContain(`YOUR GUESS (Prediction 1):`)
    expect(picture('x100')).toContain('about 100 times more light than an eye')
    expect(picture('x1000000')).toContain('about 1,000,000 times more light than an eye')
  })

  it('draws the same real markers whichever guess is made (the real picture never changes)', () => {
    const real = (html: string) => (html.match(/<polygon[^>]*fill="#(22d3ee|4ade80|94a3b8)"[^>]*>/g) ?? []).join('')
    const reference = real(picture(null))
    expect(reference.length).toBeGreaterThan(0)
    for (const c of LIGHT_CHOICES) expect(real(picture(c.id))).toEqual(reference)
  })

  it('puts the guess above the axis and the real numbers below it, so a guess near 100,000 cannot hide the calculation', () => {
    const html = picture('x100000')
    const guessY = Number(html.match(/<rect x="[\d.]+" y="(-?[\d.]+)" width="250" height="48"/)![1])
    expect(guessY).toBeLessThan(200) // above the axis at y = 200
    const calc = html.indexOf('What the area rule gives:')
    expect(calc).toBeGreaterThan(0)
  })

  it('uses the module’s numbers', () => {
    expect(picture(null)).toContain(`${Math.round(n.lightRatio).toLocaleString('en-US')} times an eye`)
  })
})

describe('Hubble chapter: Picture 1 caption', () => {
  const html = clean(renderToStaticMarkup(createElement('div', null, pictureLightCaption())))

  it('has the standard parts and names every drawn element', () => {
    expect(html).toContain('How to read Picture 1.')
    expect(html).toContain('What to look for.')
    expect(html).toContain('A worked moment.')
    expect(html).toContain('Where the real picture comes from.')
    for (const part of ['The line with numbers', 'The cyan diamond', 'The green diamond', 'The grey diamond', 'The white arrow and its YOUR GUESS box', 'Units.']) expect(html).toContain(part)
  })

  it('writes every "what to look for" item in three parts', () => {
    expect(count(html, 'Look at:')).toBe(3)
    expect(count(html, 'What it means:')).toBe(3)
    expect(count(html, 'Why it matters:')).toBe(3)
  })

  it('works its example with the module’s numbers: 343 times wider, squared, is 117,551', () => {
    expect(html).toContain('343 times wider')
    expect(html).toContain('343 × 343 = 117,551')
  })

  it('separates stated by NASA, from a lecture, calculated here and imagined, and says the arrow is only a marker', () => {
    expect(html).toContain('Stated by NASA:')
    expect(html).toContain('From a lecture:')
    expect(html).toContain('Calculated here:')
    expect(html).toContain('Imagined:')
    expect(html).toContain('has no size of its own')
  })

  it('says the two numbers differ without taking a side, and never says a guess is right or wrong', () => {
    expect(html).toContain('The page does not say how its number was worked out.')
    expect(html).not.toMatch(/\b(correct|incorrect|you were right|you were wrong|matched|mistake|error)\b/i)
  })
})

describe('Hubble chapter: Picture 2 (how fine a detail)', () => {
  const n = hubbleNumbers()
  const picture = (guessId: (typeof SHARPNESS_CHOICES)[number]['id'] | null) => clean(renderToStaticMarkup(createElement(PictureSharpness, { guessId })))

  it('labels every drawn element on the canvas: the axis, the finer and coarser ends, all four real numbers and the legend', () => {
    const html = picture('x10')
    expect(html).toContain('Picture 2. How fine a detail can Hubble tell apart, beside a telescope on the ground?')
    expect(html).toContain('◀ finer: smaller angle, sharper view')
    expect(html).toContain('coarser ▶')
    expect(html).toContain('arcseconds (log scale)')
    expect(html).toContain('A telescope on the ground:')
    expect(html).toContain('about 0.8 arcsecond')
    expect(html).toContain('Hubble’s ACS camera, in theory:')
    expect(html).toContain('about 0.08 arcsecond (NASA, 2004)')
    expect(html).toContain('What the spreading of light gives for a')
    expect(html).toContain(`2.4 m mirror: ${n.diffractionArcsec.toFixed(3)} arcsecond (calculated here)`)
    expect(html).toContain('What NASA’s page says for Hubble:')
    expect(html).toContain('0.05 arcsecond, in visible light')
    expect(html).toContain('Calculated here')
    expect(html).toContain('Stated by NASA')
    expect(html).toContain('Your guess (a marker only: it has no size of its own)')
  })

  it('draws the white guess with its YOUR GUESS box only when a guess has been made, and makes it follow the guess', () => {
    expect(picture(null)).not.toContain('YOUR GUESS')
    const seen = new Set(SHARPNESS_CHOICES.map((c) => picture(c.id)))
    expect(seen.size).toBe(4)
    for (const c of SHARPNESS_CHOICES) expect(picture(c.id)).toContain('YOUR GUESS (Prediction 2):')
    expect(picture('same')).toContain('no finer than the ground')
    expect(picture('x100')).toContain('about 100 times finer')
  })

  it('draws the guess at the ground’s resolution divided by the chosen factor: 0.8, 0.4, 0.08 and 0.008', () => {
    expect(SHARPNESS_CHOICES.map((c) => sharpnessGuessArcsec(c.id))).toEqual([0.8, 0.4, 0.08, 0.008])
  })

  it('draws the same real markers whichever guess is made (the real picture never changes)', () => {
    const real = (html: string) => (html.match(/<polygon[^>]*fill="#(22d3ee|4ade80)"[^>]*>/g) ?? []).join('')
    const reference = real(picture(null))
    expect(reference.length).toBeGreaterThan(0)
    for (const c of SHARPNESS_CHOICES) expect(real(picture(c.id))).toEqual(reference)
  })

  it('puts the guess above the axis and the real numbers below it, so a guess of "10 times finer" cannot hide Hubble’s ACS number', () => {
    const html = picture('x10')
    const guessY = Number(html.match(/<rect x="[\d.]+" y="(-?[\d.]+)" width="270" height="48"/)![1])
    expect(guessY).toBeLessThan(190) // above the axis at y = 190
  })

  it('steps the real labels down from right to left, so that no label sits on another marker’s line', () => {
    const html = picture(null)
    const depthOf = (text: string) => {
      const m = html.match(new RegExp(`<text x="([\\d.]+)" y="([\\d.]+)"[^>]*><tspan[^>]*>${text}`))!
      return { x: Number(m[1]), y: Number(m[2]) }
    }
    const nasa = depthOf('What NASA’s page says for Hubble:')
    const calc = depthOf('What the spreading of light gives for a')
    const acs = depthOf('Hubble’s ACS camera, in theory:')
    // From right to left the markers are the ACS, the calculation and NASA's number: the further left, the deeper the label.
    expect(nasa.x).toBeLessThan(calc.x)
    expect(calc.x).toBeLessThan(acs.x)
    expect(nasa.y).toBeGreaterThan(calc.y)
    expect(calc.y).toBeGreaterThan(acs.y)
  })
})

describe('Hubble chapter: Picture 2 caption', () => {
  const n = hubbleNumbers()
  const html = clean(renderToStaticMarkup(createElement('div', null, pictureSharpnessCaption())))

  it('has the standard parts and names every drawn element', () => {
    expect(html).toContain('How to read Picture 2.')
    expect(html).toContain('What to look for.')
    expect(html).toContain('A worked moment.')
    expect(html).toContain('Where the real picture comes from.')
    for (const part of ['The line with numbers', 'The green diamonds', 'The cyan diamond', 'The white arrow and its YOUR GUESS box', 'Units.']) expect(html).toContain(part)
  })

  it('writes every "what to look for" item in three parts', () => {
    expect(count(html, 'Look at:')).toBe(3)
    expect(count(html, 'What it means:')).toBe(3)
    expect(count(html, 'Why it matters:')).toBe(3)
  })

  it('works its example with the module’s numbers: 0.0577 arcsecond and 13.9 times finer', () => {
    expect(html).toContain(`${n.diffractionArcsec.toFixed(4)} arcseconds`)
    expect(html).toContain('0.8 ÷ 0.0577 = 13.9')
    expect(html).toContain('2.80 × 10⁻⁷ radians')
  })

  it('gives the three ratios from the module: 13.9, 16 and 10 times coarser, and says where each number comes from', () => {
    expect(html).toContain('13.9 times coarser than the calculation')
    expect(html).toContain('16 times coarser than NASA’s 0.05')
    expect(html).toContain('10 times coarser than the ACS’s 0.08')
    expect(html).toContain('Stated by NASA:')
    expect(html).toContain('Calculated here:')
    expect(html).toContain('university textbook’s (OpenStax)')
    expect(html).toContain('Imagined:')
  })

  it('does not answer the tutor’s question about a wider mirror on the ground, and never marks a guess', () => {
    expect(html).not.toMatch(/four times wider|wider mirror on the ground|would not help|would still/i)
    expect(html).not.toMatch(/\b(correct|incorrect|you were right|you were wrong|matched)\b/i)
  })
})

describe('Hubble chapter: the run has two stages', () => {
  it('names both pictures in the page text at rest, and shows neither before the first run', () => {
    const html = clean(renderToStaticMarkup(createElement(HubbleChapterExperiment, {})))
    expect(html).toContain('The pictures fill in, one at a time, after you press Run.')
    expect(html).not.toContain('Picture 2. How fine a detail')
    expect(html).not.toContain('Picture 1. How many times more light')
  })
})

describe('Hubble chapter: scientific notation', () => {
  it('writes a power of ten with a full superscript exponent', () => {
    expect(scientificText(2.796e-7)).toBe('2.80 × 10⁻⁷')
    expect(scientificText(6.71e-6)).toBe('6.71 × 10⁻⁶')
    expect(scientificText(1.5e12)).toBe('1.50 × 10¹²')
  })
  it('never leaves a plain digit after a superscript minus in the words box or the captions', () => {
    const words = clean(renderToStaticMarkup(createElement(HubbleChapterWordsBox, { afterRun: true })))
    const caption = clean(renderToStaticMarkup(createElement('div', null, pictureSharpnessCaption())))
    expect(words).not.toMatch(/⁻\d/)
    expect(caption).not.toMatch(/⁻\d/)
    expect(words).toContain('2.80 × 10⁻⁷ radians')
  })
})

describe('Hubble chapter: Part 2 does not show before the first run', () => {
  it('is hidden at rest, with its controls and Drawing A', () => {
    const html = clean(renderToStaticMarkup(createElement(HubbleChapterExperiment, {})))
    expect(html).not.toContain('Part 2: Now try it yourself')
    expect(html).not.toContain('hubble-chapter-mirror-slider')
    expect(html).not.toContain('Drawing A')
  })
})

describe('Hubble chapter: the formatting helpers', () => {
  it('writes widths and wavelengths in the unit that suits them', () => {
    expect(widthText(0.007)).toBe('7 mm')
    expect(widthText(0.105)).toBe('10.5 cm')
    expect(widthText(2.4)).toBe('2.4 m')
    expect(widthText(6.5)).toBe('6.5 m')
    expect(wavelengthText(550e-9)).toBe('550 nm')
    expect(wavelengthText(2e-6)).toBe('2 µm')
  })
})

describe('Hubble chapter: Drawing A (two stars)', () => {
  const d = (sep: number, dia: number, wl = 550e-9, seeing = 0.8) => clean(renderToStaticMarkup(createElement(DrawingTwoStars, { separationArcsec: sep, diameterM: dia, wavelengthM: wl, seeingArcsec: seeing })))
  const html = d(0.3, 2.4)

  it('labels every drawn element on the canvas: the two panels, the stars, the curve, the axis, the verdicts and the legend', () => {
    expect(html).toContain('Drawing A. Can you tell two stars apart?')
    expect(html).toContain('Mirror 2.4 m across, light of 550 nm, stars 0.3 arcseconds apart')
    expect(html).toContain('From space (no air)')
    expect(html).toContain('From the ground (seeing 0.8 arcseconds)')
    expect(count(html, '>star 1<')).toBe(2)
    expect(count(html, '>star 2<')).toBe(2)
    expect(html).toContain('◀ angle on the sky')
    expect(html).toContain('(same scale in both panels) ▶')
    expect(html).toContain('Sharpest detail here:')
    expect(html).toContain('The two stars’ true positions (imagined, your trial values)')
    expect(html).toContain('What the telescope shows: the brightness along the line between them (calculated here)')
  })

  it('tells the two stars apart from space but not from the ground at the starting values, and says so in words', () => {
    expect(html).toContain('Told apart: you can see two stars')
    expect(html).toContain('Not told apart: one blur')
    expect(html).toContain('Sharpest detail here: 0.0577 arcseconds')
    expect(html).toContain('Sharpest detail here: 0.8 arcseconds')
  })

  it('uses pink for the imagined stars, cyan for the calculated view, and no white', () => {
    expect(html).toContain('#f472b6')
    expect(html).toContain('#22d3ee')
    expect(html).not.toContain('#ffffff')
    expect(html).not.toContain('YOUR GUESS')
  })

  it('draws two curves, one for each panel, and two discs for each', () => {
    expect(count(html, '<polyline')).toBe(2)
    expect(count(html, 'url(#why-disc-0)')).toBe(2)
    expect(count(html, 'url(#why-disc-1)')).toBe(2)
  })

  it('changes with the settings: another separation or another mirror gives another drawing', () => {
    expect(d(1, 2.4)).not.toEqual(html)
    expect(d(0.3, 6.5)).not.toEqual(html)
    expect(d(0.3, 2.4, 2e-6)).not.toEqual(html)
    expect(d(0.3, 2.4, 550e-9, 2)).not.toEqual(html)
  })

  it('draws the ground panel the same for a wider mirror when the seeing is the larger number, and the space panel sharper', () => {
    const curves = (x: string) => (x.match(/<polyline[^>]*points="([^"]*)"/g) ?? [])
    // At a separation of 0.3 the window is set by the 0.8 blur, which stays the same for both mirrors, so the ground curve is identical.
    const a = curves(d(0.3, 2.4))
    const b = curves(d(0.3, 4.8))
    expect(a[1]).toEqual(b[1])
    expect(a[0]).not.toEqual(b[0])
  })

  it('draws the same two true star positions in both panels (the stars do not change with the air)', () => {
    const ticks = html.match(/<line x1="([\d.]+)"[^>]*stroke="#f472b6"[^>]*stroke-dasharray="3 3"/g) ?? []
    expect(ticks.length).toBeGreaterThanOrEqual(4)
  })
})

describe('Hubble chapter: Drawing A readout', () => {
  it('names the light gathered and each panel’s verdict from the physics module', () => {
    const r = drawingReadout(0.3, 2.4, 550e-9, 0.8)
    expect(r.diffraction).toBe('0.0577 arcseconds')
    expect(r.space).toContain('so they are told apart')
    expect(r.ground).toContain('so they run together into one blur')
    expect(r.space).toContain('0.3 arcseconds apart')
  })
  it('tells a wide-apart pair apart from both, and a very close pair from neither', () => {
    const wide = drawingReadout(1.5, 2.4, 550e-9, 0.8)
    expect(wide.space).toContain('told apart')
    expect(wide.ground).toContain('told apart')
    const close = drawingReadout(0.02, 2.4, 550e-9, 0.8)
    expect(close.space).toContain('run together')
    expect(close.ground).toContain('run together')
  })
})

describe('Hubble chapter: Drawing A caption', () => {
  const html = clean(renderToStaticMarkup(createElement('div', null, drawingTwoStarsCaption())))

  it('has the standard parts and names every drawn element', () => {
    expect(html).toContain('How to read Drawing A.')
    expect(html).toContain('What to look for.')
    expect(html).toContain('A worked moment.')
    expect(html).toContain('Where the real picture comes from.')
    for (const part of ['The glowing cyan discs at the top', 'The pink dashed lines and the labels', 'The cyan curve below', 'The line of angles at the bottom', 'Units.']) expect(html).toContain(part)
  })

  it('writes every "what to look for" item in three parts', () => {
    expect(count(html, 'Look at:')).toBe(3)
    expect(count(html, 'What it means:')).toBe(3)
    expect(count(html, 'Why it matters:')).toBe(3)
  })

  it('works its example with the starting values and the module’s numbers', () => {
    expect(html).toContain('a 2.4 m mirror, light of 550 nm, seeing 0.8 arcsecond, stars 0.3 arcsecond apart')
    expect(html).toContain('the mirror’s sharpest detail is 0.0577 arcseconds')
    expect(html).toContain('the view from space tells them apart')
    expect(html).toContain('the two run together into one blur')
  })

  it('says the stars, mirror, colour and seeing are imagined trial values, and that real pictures have more limits', () => {
    expect(html).toContain('Imagined for the question:')
    expect(html).toContain('your own trial values')
    expect(html).toContain('Real pictures are also limited by the camera')
  })

  it('explains what each panel’s width is without giving the tutor’s answer about a wider mirror on the ground', () => {
    expect(html).toContain('the larger of that and the seeing you chose')
    expect(html).not.toMatch(/four times wider|would not help|would still be|cannot be sharper|no sharper/i)
    expect(html).not.toMatch(/\b(correct|incorrect|you were right|you were wrong|matched)\b/i)
  })
})

describe('Hubble chapter: the light-gathered line under the controls', () => {
  it('says "the same amount of light" when the opening is as wide as the pupil, not "1 times"', () => {
    expect(lightGatheredText(0.007, 0.007)).toBe('the same amount of light as a 7 mm pupil')
    expect(lightGatheredText(0.007, 0.007)).not.toContain('1 times')
  })
  it('gives about 117,551 times for Hubble against a 7 mm pupil, and 160,000 against a 6 mm one', () => {
    expect(lightGatheredText(2.4, 0.007)).toBe('about 117,551 times as much light as a 7 mm pupil')
    expect(lightGatheredText(2.4, 0.006)).toBe('about 160,000 times as much light as a 6 mm pupil')
  })
  it('says "less" for an opening narrower than the pupil', () => {
    expect(lightGatheredText(0.004, 0.007)).toContain('which is less')
  })
})

describe('Hubble chapter: Part 3, the results', () => {
  const results = (light: (typeof LIGHT_CHOICES)[number]['id'] | null, sharp: (typeof SHARPNESS_CHOICES)[number]['id'] | null) =>
    clean(renderToStaticMarkup(createElement(HubbleChapterResults, { lightGuess: light, sharpGuess: sharp })))
  const html = results('x100000', 'x10')
  const table1 = html.slice(html.indexOf('Table 1.'), html.indexOf('Table 2.'))
  const table2 = html.slice(html.indexOf('Table 2.'))

  it('has the teal Part 3 heading and its lead, and says the tables never change with the guesses or Part 2', () => {
    expect(html).toContain('Part 3: The results')
    expect(html).toContain('What we are about to do.')
    expect(html).toContain('never change with your guesses or with the settings in Part 2')
    expect(html).toContain('#0f766e')
  })

  it('has both tables, each with a note headed "What this table tells us" made of what it is, what it means, why it matters and how sure', () => {
    expect(count(html, 'What this table tells us.')).toBe(2)
    expect(count(html, 'What it is:')).toBe(2)
    expect(count(html, 'What it means:')).toBe(2)
    expect(count(html, 'Why it matters:')).toBe(2)
    expect(count(html, 'How sure the numbers are:')).toBe(2)
  })

  it('sets the calculation beside NASA’s 40,000 with "more", and the sharpness beside the 0.05 (more) and the 0.08 (less)', () => {
    expect(table1).toContain('117,551 times an eye (the area rule)')
    expect(table1).toContain('NASA’s page: 40,000 times an eye')
    expect(table1).toContain('More: 2.9 times NASA’s number.')
    expect(table1).toContain('12 mm across')
    expect(table1).toContain('More: 1.7 times as wide as the pupil used.')
    expect(table1).toContain('More: 1.15 times NASA’s number.')
    expect(table1).toContain('Less: 0.72 times that number.')
  })

  it('gives the ground’s ratios 13.9, 16 and 10, and no cut-off words', () => {
    expect(table1).toContain('13.9 times (0.8 ÷ 0.0577)')
    expect(table1).toContain('16 times (0.8 ÷ 0.05)')
    expect(table1).toContain('10 times (0.8 ÷ 0.08)')
    // The reading guide's own sentence says it does not use such words; apart from that sentence, none appears.
    const withoutDisclaimer = html.replace(/It does not say “close enough” or “good”, because/, '')
    expect(withoutDisclaimer).not.toMatch(/close enough|healthy|normal|abnormal|\bgood\b/i)
    expect(html).toContain('It does not say “close enough” or “good”')
  })

  it('shows the 33 mm that 0.05 arcsecond makes at 138 km, does not use NASA’s dime comparison, and says it cannot say why', () => {
    expect(table1).toContain('33 mm across')
    expect(table1).toContain('NASA’s page compares it with a dime (not used here)')
    expect(html).toContain('This page does not use that comparison and cannot say why the two differ.')
  })

  it('shows the guesses beside the results, as guesses only, with a tag on the right row', () => {
    expect(html).toContain('Your predictions, beside the results.')
    expect(html).toContain('They are not marked here.')
    expect(html).toContain('[your guess for Prediction 1: about 100,000 times]')
    expect(html).toContain('[your guess for Prediction 2: about 10 times finer]')
    expect(html).toContain('you guessed <strong>about 100,000 times</strong>')
    expect(html).toContain('you guessed <strong>about 10 times finer</strong>')
    // The tags sit on the rows that carry the real numbers.
    expect(table1.indexOf('[your guess for Prediction 1')).toBeLessThan(table1.indexOf('Hubble’s sharpest detail'))
    expect(table1.indexOf('[your guess for Prediction 2')).toBeGreaterThan(table1.indexOf('Hubble’s sharpest detail'))
    expect(html).not.toMatch(/\b(correct|incorrect|you were right|you were wrong|matched|well done)\b/i)
  })

  it('changes nothing but the guess tags when the guesses change (the real numbers stay the same)', () => {
    const strip = (s: string) => s.replace(/ \[your guess for Prediction \d: [^\]]*\]/g, '').replace(/you guessed <strong>[^<]*<\/strong>/g, '')
    const other = results('x100', 'same')
    expect(strip(other)).toEqual(strip(html))
    expect(other).not.toEqual(html)
    expect(strip(results(null, null))).toEqual(strip(html))
  })

  it('lists the six openings in Table 2 with the module’s numbers and says it follows no control', () => {
    for (const name of ['The eye (dark adapted)', 'One of TESS’s cameras', 'Euclid', 'Hubble', 'Roman', 'Webb']) expect(table2).toContain(`>${name}</td>`)
    expect(table2).toContain('862,245 times')
    expect(table2).toContain('117,551 times')
    expect(table2).toContain('29,388 times')
    expect(table2).toContain('225 times')
    expect(table2).toContain('1 (the starting point)')
    expect(table2).toContain('it follows no control')
    expect(table2).toContain('for light of 1 µm')
  })

  it('has a "Where this stands" box that says what is stated and not worked out, the two mismatches, the weaker sources, and what was not checked', () => {
    expect(html).toContain('Where this stands (as of December 2026).')
    expect(html).toContain('Stated, not worked out:')
    expect(html).toContain('Two of NASA’s figures do not match simple arithmetic')
    expect(html).toContain('It shows both numbers and takes no side.')
    expect(html).toContain('Three weaker sources:')
    expect(html).toContain('Not checked:')
  })

  it('gives no verdict on why NASA’s figures differ, and leaves the mechanism to the tutor', () => {
    const withoutDisclaimer = html.replace('and it does not say that NASA is wrong', '')
    expect(withoutDisclaimer).not.toMatch(/NASA is wrong|NASA made|mistake|error in|misprint/i)
    expect(html).toContain('does not say that NASA is wrong')
    expect(html).not.toMatch(/\bseeing is caused|molecules|turbulence causes/i)
  })

  it('takes its numbers from the module, not from the page: the 6 mm and 8 mm pupils give 160,000 and 90,000', () => {
    expect(table1).toContain('160,000')
    expect(table1).toContain('90,000')
  })
})

describe('Hubble chapter renders Part 3 only after the first run', () => {
  it('does not show Part 3 or the temporary note at rest', () => {
    const html = clean(renderToStaticMarkup(createElement(HubbleChapterExperiment, {})))
    expect(html).not.toContain('Part 3: The results')
    expect(html).not.toContain('Table 1.')
  })
})

describe('Hubble chapter: Part 4, the tutor', () => {
  const render = (step: 'observe' | 'compare' | 'conceptual' | 'explained', light: (typeof LIGHT_CHOICES)[number]['id'] | null = 'x100000', sharp: (typeof SHARPNESS_CHOICES)[number]['id'] | null = 'x10') =>
    clean(renderToStaticMarkup(createElement(HubbleChapterTutor, { lightGuess: light, sharpGuess: sharp, initialStep: step })))
  const observe = render('observe')
  const compare = render('compare')
  const conceptual = render('conceptual')
  const explained = render('explained')

  it('starts by asking the learner to observe Pictures 1 and 2, in their own words', () => {
    expect(observe).toContain('Picture 1')
    expect(observe).toContain('Picture 2')
    expect(observe).toContain('Tell me what you see, in your own words.')
    expect(observe).toContain('<textarea')
    expect(observe).toMatch(/<button[^>]*disabled=""[^>]*>Continue<\/button>/)
  })

  it('names the white arrows, the YOUR GUESS boxes and Table 1 by name in the compare question, and says nothing is marked yet', () => {
    expect(compare).toContain('white arrow')
    expect(compare).toContain('YOUR GUESS (Prediction 1)')
    expect(compare).toContain('YOUR GUESS (Prediction 2)')
    expect(compare).toContain('Table 1')
    expect(compare).toContain('I won’t say yet whether your guesses were close')
  })

  it('asks the third question: would a ground mirror four times wider be sharper?', () => {
    expect(conceptual).toContain('One last question before the explanation.')
    expect(conceptual).toContain('four times wider')
    expect(conceptual).toContain('sharper')
    expect(conceptual).toContain('<textarea')
  })

  it('marks no guess before the explanation (CLAUDE.md §12, §13)', () => {
    for (const html of [observe, compare, conceptual]) {
      expect(html).not.toMatch(/\b(matched|did not match|correct|incorrect|you were right|you were wrong)\b/i)
      expect(html).not.toContain('Your predictions.')
      expect(html).not.toContain('you answered')
    }
  })

  it('marks both guesses in the explanation, with the real numbers and the nearest choice for each', () => {
    expect(explained).toContain('Your predictions.')
    expect(explained).toContain('you answered <em>about 100,000 times more light than an eye</em>')
    expect(explained).toContain('117,551 and NASA’s page states 40,000')
    expect(explained).toContain('your prediction matched.')
    expect(explained).toContain('you answered <em>about 10 times finer</em>')
    expect(explained).toContain('13.9, 16 or 10 times coarser')
    expect(count(explained, 'your prediction matched.')).toBe(2)
  })

  it('marks a wrong guess as not matched, and a missing guess as nothing', () => {
    const wrong = render('explained', 'x100', 'same')
    expect(count(wrong, 'your prediction did not match.')).toBe(2)
    expect(wrong).toContain('you answered <em>about 100 times more light than an eye</em>')
    expect(wrong).toContain('you answered <em>no finer</em>')
    const mixed = render('explained', 'x100000', 'x2')
    expect(count(mixed, 'your prediction matched.')).toBe(1)
    expect(count(mixed, 'your prediction did not match.')).toBe(1)
    expect(render('explained', null, null)).toContain('you answered <em>nothing')
  })

  it('works the area rule step by step with the bucket comparison: 343 times wider, squared, is 117,551', () => {
    expect(explained).toContain('Think of rain in a bucket')
    expect(explained).toContain('343 times wider')
    expect(explained).toContain('343 × 343 = 117,551')
  })

  it('says what is known about the two light numbers (the arithmetic, the 12 mm pupil, 6 mm and 8 mm) and what is not (how NASA got its figure), with no verdict', () => {
    expect(explained).toContain('the pupil would have to be 12 mm across')
    expect(explained).toContain('160,000')
    expect(explained).toContain('90,000')
    expect(explained).toContain('how NASA’s figure was worked out')
    expect(explained).toContain('The page does not say')
    expect(explained).toContain('so I do not know whether a different definition or comparison lies behind it. Neither number is a reason to doubt Hubble.')
    expect(explained).not.toMatch(/NASA is wrong|NASA made|mistake|misprint/i)
  })

  it('gives the diffraction limit worked with Hubble’s numbers, with a proper exponent, and the three Hubble numbers', () => {
    expect(explained).toContain('2.80 × 10⁻⁷ radians')
    expect(explained).not.toMatch(/⁻\d/)
    expect(explained).toContain('0.0577 arcsecond')
    expect(explained).toContain('NASA’s page says 0.05')
    expect(explained).toContain('Doubling the mirror’s width halves the angle')
  })

  it('answers the third question with the module’s numbers: 16 times the light, 4 times finer, still held to 0.8 on the ground', () => {
    expect(explained).toContain('About the question you were asked.')
    expect(explained).toContain('(9.6 m) gathers 16 times as much light')
    expect(explained).toContain('4 times finer, 0.0144 arcsecond')
    expect(explained).toContain('still held to 0.8 arcsecond')
    expect(explained).toContain('It does not model any way of correcting for the air, so it cannot say whether one exists or how well it works.')
  })

  it('tells the story of Hubble’s first mirror from NASA’s history page and says this chapter treats every mirror as perfect', () => {
    expect(explained).toContain('ground too flat by just a fraction of the width of a human hair')
    expect(explained).toContain('large, fuzzy halos of light')
    expect(explained).toContain('COSTAR')
    expect(explained).toContain('December 1993')
    expect(explained).toContain('This chapter treats every mirror as perfect.')
  })

  it('says how sure we are and points to Chandra, in the sourced words only', () => {
    expect(explained).toContain('How sure are we?')
    expect(explained).toContain('the pupil’s 7 mm is from a lecture')
    expect(explained).toContain('Where next?')
    expect(explained).toContain('Chandra')
    expect(explained).toContain('ricochet')
  })

  it('differs for different guesses only in the marking paragraph', () => {
    const strip = (s: string) => s.slice(s.indexOf('<strong>1. What a mirror gathers.'))
    expect(strip(render('explained', 'x100', 'same'))).toEqual(strip(explained))
  })
})

describe('Hubble chapter renders Part 4 only after the first run', () => {
  it('does not show Part 4 at rest', () => {
    const html = clean(renderToStaticMarkup(createElement(HubbleChapterExperiment, {})))
    expect(html).not.toContain('Part 4: The tutor')
  })
})

describe('Hubble chapter: every pair of guesses (complete-flow check)', () => {
  it('renders Picture 1, Picture 2, Part 3 and the tutor’s explanation for all 20 pairs, with the right marks each time', () => {
    for (const l of LIGHT_CHOICES) {
      for (const s of SHARPNESS_CHOICES) {
        expect(clean(renderToStaticMarkup(createElement(PictureLight, { guessId: l.id }))).split('YOUR GUESS').length - 1).toBe(1)
        expect(clean(renderToStaticMarkup(createElement(PictureSharpness, { guessId: s.id }))).split('YOUR GUESS').length - 1).toBe(1)
        const results = clean(renderToStaticMarkup(createElement(HubbleChapterResults, { lightGuess: l.id, sharpGuess: s.id })))
        expect(results).toContain('[your guess for Prediction 1:')
        expect(results).toContain('[your guess for Prediction 2:')
        const tutor = clean(renderToStaticMarkup(createElement(HubbleChapterTutor, { lightGuess: l.id, sharpGuess: s.id, initialStep: 'explained' })))
        const matched = (l.id === 'x100000' ? 1 : 0) + (s.id === 'x10' ? 1 : 0)
        expect(tutor.split('your prediction matched.').length - 1).toBe(matched)
        expect(tutor.split('your prediction did not match.').length - 1).toBe(2 - matched)
      }
    }
  })
})

describe('Hubble chapter: the field guide', () => {
  const html = clean(renderToStaticMarkup(createElement(HubbleChapterFieldGuide)))

  it('has its six sections and the source note', () => {
    for (const title of ['1. A light bucket (try it)', '2. How sharp, and why (try it)', '3. Hubble’s story: a flawed mirror, and a repair', '4. What Hubble found', '5. Where Hubble stands in December 2026', '6. Next']) expect(html).toContain(title)
    expect(html).toContain('Where this guide comes from.')
    expect(html).toContain('Field guide: Hubble, a light bucket with a sharp eye')
  })

  it('works its two try-its out from the physics module: the starting values are Hubble against a 7 mm pupil, and 550 nm', () => {
    expect(html).toContain('A <strong>2.4 m</strong> opening gathers <strong>about 117,551 times as much light as a 7 mm pupil</strong>')
    expect(html).toContain('the same amount of light as Hubble’s mirror')
    expect(html).not.toMatch(/about <strong>1 times|about 1 times/)
    expect(html).toContain('and <strong>the same amount of light as Hubble’s mirror</strong>')
    expect(html).toContain('data-testid="hubble-guide-bucket-readout"')
    expect(html).toContain('For light of 550 nm, a perfect 2.4 m mirror (Hubble’s width) could tell apart <strong>0.0577 arcsecond</strong>')
    expect(html).toContain('a perfect 6.5 m mirror (Webb’s width) <strong>0.0213 arcsecond</strong>')
  })

  it('shows all four NASA pictures, each with its credit as NASA prints it, a link to its page, NASA’s media guidelines, and whether it is a resized copy', () => {
    const credits: [string, string, string][] = [
      ['hubble-primary-mirror.jpg', 'Credit: Image Credit: NASA', 'space-telescope-st-primary-mirror-inspection-after-coating-3'],
      ['hubble-m100-comparison.jpg', 'Credit: NASA, STScI', 'galaxy-m100-resolution-comparison'],
      ['hubble-released-sm4.jpg', 'Credit: Image Credit: NASA', 'hubble-released-at-end-of-sm4'],
      ['hubble-ultra-deep-field.jpg', 'Credit: NASA, ESA, and S. Beckwith (STScI) and the HUDF Team', 'the-hubble-ultra-deep-field'],
    ]
    for (const [file, credit, page] of credits) {
      expect(html).toContain(`images/our-eyes-hubble/${file}`)
      expect(html).toContain(credit)
      expect(html).toContain(page)
    }
    expect(count(html, 'NASA’s media guidelines')).toBe(4)
    expect(count(html, 'nasa-brand-center/images-and-media')).toBe(4)
    expect(html).toContain('A resized copy (1400 × 1101 pixels), with no other change.')
    expect(html).toContain('The original size (910 × 946 pixels), with no change.')
  })

  it('has every picture file in place, a real JPEG of the stated size, and a description for people who cannot see it', () => {
    const sizes: Record<string, [number, number]> = {
      'hubble-primary-mirror.jpg': [1400, 1101],
      'hubble-m100-comparison.jpg': [910, 946],
      'hubble-released-sm4.jpg': [1600, 1048],
      'hubble-ultra-deep-field.jpg': [1400, 1399],
    }
    for (const [file, [w, h]] of Object.entries(sizes)) {
      const path = `public/images/our-eyes-hubble/${file}`
      expect(existsSync(path)).toBe(true)
      const bytes = readFileSync(path)
      expect(bytes[0]).toBe(0xff) // a JPEG starts with FF D8
      expect(bytes[1]).toBe(0xd8)
      expect(html).toContain(`width="${w}" height="${h}"`)
    }
    expect((html.match(/<img[^>]*alt="[^"]{40,}"/g) ?? []).length).toBe(4)
  })

  it('gives every picture a "How to read this picture", at least one three-part look-for, and a "Where the real picture comes from" line', () => {
    expect(count(html, 'How to read this picture.')).toBe(4)
    expect(count(html, 'Where the real picture comes from.')).toBe(4)
    expect(count(html, 'Look at:')).toBeGreaterThanOrEqual(5)
    expect(count(html, 'What it means:')).toBe(count(html, 'Look at:'))
    expect(count(html, 'Why it matters:')).toBe(count(html, 'Look at:'))
  })

  it('tells the story with the module’s facts: launch, the flaw as NASA words it, COSTAR, five trips, and the 2026 request for information (not a decision)', () => {
    expect(html).toContain('24 April 1990')
    expect(html).toContain('large, fuzzy halos of light')
    expect(html).toContain('ground too flat by just a fraction of the width of a human hair')
    expect(html).toContain('COSTAR')
    expect(html).toContain('December 1993')
    expect(html).toContain('shuttle crews made 5 trips')
    expect(html).toContain('19 May 2009')
    expect(html).toContain('29 October 2026')
    expect(html).toContain('It is a request for information. No option has been chosen.')
  })

  it('gives the results with the module’s numbers: the Deep Fields, the expansion rate, and a pointer to the Cosmic Horizons chapter', () => {
    expect(html).toContain('342 separate exposures')
    expect(html).toContain('3,000 distant galaxies')
    expect(html).toContain('4 billion times')
    expect(html).toContain('10,000 galaxies')
    expect(html).toContain('73 ± 1 kilometres per second per megaparsec')
    expect(html).toContain('67.5 ± 0.5')
    expect(html).toContain('Two measurements of the expansion rate')
    expect(html).toContain('1,700,000 observations')
    expect(html).toContain('23,000 peer-reviewed papers')
  })

  it('opens every link in a new tab and links NASA’s pages, the paper and the request-for-information article', () => {
    const links = html.match(/<a href="[^"]*"[^>]*>/g) ?? []
    expect(links.length).toBeGreaterThanOrEqual(20)
    for (const link of links) expect(link).toContain('target="_blank"')
    for (const page of ['hubble/observatory/design/optics', 'the-history-of-hubble', 'hubble-deep-fields', 'arxiv.org/abs/2112.04510', 'nasa-explores-potential-commercial-servicing-for-hubble-telescope', 'hubble-one-gyro-mode', 'hst-docs.stsci.edu/hstos']) expect(html).toContain(page)
  })

  it('uses no ESA/Hubble picture and no white, flags what was not used and what is its own explanation', () => {
    expect(html).not.toMatch(/esahubble\.org/)
    expect(html).not.toContain('#ffffff')
    expect(html).toContain('Not used:')
    expect(html).toContain('This page’s own explanation, not from a source:')
    expect(html).toContain('(its licence page could not be read)')
  })

  it('does not claim what no page read says: no "red marks", no Nobel claim, no date for the one-gyro change, no height claim', () => {
    expect(html).not.toMatch(/red marks|reddest/i)
    expect(html).not.toMatch(/Nobel Prize (was|went|awarded)/i)
    expect(html).not.toMatch(/gyro[^.]{0,80}(May 2024|2021|2024)/i)
  })
})

describe('Hubble chapter: the tutor ends with the field guide', () => {
  it('shows the field guide after the explanation’s last point', () => {
    const html = clean(renderToStaticMarkup(createElement(HubbleChapterTutor, { lightGuess: 'x100000', sharpGuess: 'x10', initialStep: 'explained' })))
    expect(html.indexOf('8. Where next?')).toBeGreaterThan(0)
    expect(html.indexOf('Field guide: Hubble, a light bucket with a sharp eye')).toBeGreaterThan(html.indexOf('8. Where next?'))
  })
  it('does not show the field guide before the explanation', () => {
    for (const step of ['observe', 'compare', 'conceptual'] as const) {
      expect(clean(renderToStaticMarkup(createElement(HubbleChapterTutor, { lightGuess: null, sharpGuess: null, initialStep: step })))).not.toContain('Field guide')
    }
  })
})

describe('Hubble chapter: the light comparison stays true at every size', () => {
  it('names the reference and says "about N times" when larger, with a sensible number of digits', () => {
    expect(lightGatheredText(6.5, 2.4, 'Hubble’s mirror')).toBe('about 7.34 times as much light as Hubble’s mirror')
    expect(lightGatheredText(2.4, 0.007)).toBe('about 117,551 times as much light as a 7 mm pupil')
  })
  it('says "the same amount" at equal width, for a pupil and for a named mirror', () => {
    expect(lightGatheredText(0.007, 0.007)).toBe('the same amount of light as a 7 mm pupil')
    expect(lightGatheredText(2.4, 2.4, 'Hubble’s mirror')).toBe('the same amount of light as Hubble’s mirror')
  })
  it('never rounds a tiny ratio to "0 times": the eye against Hubble is about 1 in 117,551', () => {
    expect(lightGatheredText(0.007, 2.4, 'Hubble’s mirror')).toBe('only about 1 in 117,551 of the light of Hubble’s mirror, which is far less')
    expect(lightGatheredText(0.007, 2.4, 'Hubble’s mirror')).not.toMatch(/\b0 times\b/)
  })
  it('says "only about 0.25 times" and "which is less" for a smaller but not tiny ratio', () => {
    expect(lightGatheredText(1.2, 2.4, 'Hubble’s mirror')).toBe('only about 0.25 times as much light as Hubble’s mirror, which is less')
  })
  it('never says "1 times" or "0 times" for any of the six real openings against the pupil or Hubble', () => {
    for (const d of [0.007, 0.105, 1.2, 2.4, 6.5]) {
      for (const text of [lightGatheredText(d, 0.007), lightGatheredText(d, 2.4, 'Hubble’s mirror')]) expect(text).not.toMatch(/(^|\s)(0|1) times/)
    }
  })
})

describe('Hubble chapter: Drawing A star labels do not overlap', () => {
  it('puts the labels outward when the stars are close, and centred when they are far apart', () => {
    expect(starLabelPlacement(10)).toEqual([{ anchor: 'end', dx: -3 }, { anchor: 'start', dx: 3 }])
    expect(starLabelPlacement(STAR_LABEL_MIN_GAP_PX - 1)[0].anchor).toBe('end')
    expect(starLabelPlacement(STAR_LABEL_MIN_GAP_PX)).toEqual([{ anchor: 'middle', dx: 0 }, { anchor: 'middle', dx: 0 }])
    expect(starLabelPlacement(300)[1].anchor).toBe('middle')
  })

  it('renders the case that overlapped in the browser (6.5 m, 2 µm, 2 arcsecond seeing, stars 0.3 arcsecond apart) with star 1 ending and star 2 starting at its tick, in both panels', () => {
    const html = clean(renderToStaticMarkup(createElement(DrawingTwoStars, { separationArcsec: 0.3, diameterM: 6.5, wavelengthM: 2e-6, seeingArcsec: 2 })))
    expect(html.match(/text-anchor="end"[^>]*><tspan[^>]*>star 1</g)?.length).toBe(2)
    expect(html.match(/text-anchor="start"[^>]*><tspan[^>]*>star 2</g)?.length).toBe(2)
    expect(html).not.toMatch(/text-anchor="middle"[^>]*><tspan[^>]*>star [12]</)
  })
})

