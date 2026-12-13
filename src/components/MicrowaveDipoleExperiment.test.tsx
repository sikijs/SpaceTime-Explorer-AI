import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { MicrowaveDipoleExperiment } from './MicrowaveDipoleExperiment'
import { MicrowaveDipoleResults } from './MicrowaveDipoleResults'
import { MicrowaveDipoleWordsBox } from './MicrowaveDipoleWordsBox'
import { MicrowaveDipoleFieldGuide } from './MicrowaveDipoleFieldGuide'
import { MicrowaveDipoleTutor } from './MicrowaveDipoleTutor'
import { SPEED_LADDER, TEMPERATURE_LADDER, coolingFactor, ladderRatios, DIFFERENCE_ANSWER_CHOICES, SPEED_ANSWER_CHOICES, DIPOLE_MEASUREMENTS, RELATIVE_VELOCITIES, dipoleMeasurementsAgreement, guideQuasarExpectation, MEASURED_SPEED_KM_S, QUASAR_OBSERVED_AMPLITUDE, QUASAR_EXPECTED_AMPLITUDE, dipole, dipoleOverRippleRatio, doubtPercent, kinematicDipoleRange } from '../physics/microwaveDipole'

// Render checks only (no browser, no clicking): the Gravity 7 pass, Stage 1 (the always-visible Start over, the COBE picture shown only after the run) and Stage 2 (the Words and formulas box with its held-back words and formulas, the links before and after the run, the refreshed source statements) and the introduction additions (the opening, the two ladders, the birth certificate, the COBE picture, the teaser) and Stage 3 (the field guide, the one corrected tutor sentence, tutor points 8 to 10, the Part 3 'Still open' bullet). The tutor's explanation needs three typed replies and clicks, so its text is checked in the source here and by eye in a browser.
// They do not check how the page looks, nor Start over after a run, Part 2's reset or the locked note (those need a click; checked by eye in a browser).
const clean = (html: string) => html.replace(/<!-- -->/g, '')
const withoutPaths = (html: string) => html.replace(/ src="[^"]*"/g, '')

describe('Evidence 7 renders at rest (Stage 1)', () => {
  const html = clean(renderToStaticMarkup(createElement(MicrowaveDipoleExperiment, {})))

  it('shows Start over from the first screen, greyed out, and no locked note yet', () => {
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
    expect(html).not.toContain('Your predictions are locked')
  })
  it('does not show Part 2, 3 or 4 before the first run', () => {
    expect(html).not.toContain('Part 2: Now try it yourself')
    expect(html).not.toContain('Part 3')
    expect(html).not.toContain('Part 4: The tutor')
  })
  it('keeps the COBE picture out of the page before the run (it shows the pattern the learner predicts, section 12)', () => {
    expect(html).not.toContain('cobe-dmr-4yr-dipole.png')
    expect(html).not.toContain('What the real sky looked like to a satellite')
    for (const held of ['dipole', 'one thousandth', 'upper right to the lower left']) expect(withoutPaths(html)).not.toContain(held)
  })
})

describe('Evidence 7 Stage 1: the COBE picture after the run', () => {
  const results = clean(renderToStaticMarkup(createElement(MicrowaveDipoleResults, { differenceGuess: 'about-0-007', speedGuess: 'about-300' })))

  it('sits in Part 3, under the status box and above the predictions block, with its credit, licence, source link and alt text', () => {
    const picture = results.indexOf('cobe-dmr-4yr-dipole.png')
    expect(picture).toBeGreaterThan(results.indexOf('Where this stands'))
    expect(picture).toBeLessThan(results.indexOf('Your predictions, beside the results.'))
    expect(results).toContain('Credit: NASA/COBE Science Team')
    expect(results).toContain('Licence: public domain, as Wikimedia Commons records it.')
    expect(results).toContain('href="https://lambda.gsfc.nasa.gov/product/cobe/dmr_image.html" target="_blank" rel="noopener noreferrer"')
    expect(results).toMatch(/<img src="[^"]*cobe-dmr-4yr-dipole\.png" alt="Three oval maps of the whole sky/)
    expect(() => readFileSync('public/images/evidence-microwave-dipole/cobe-dmr-4yr-dipole.png')).not.toThrow()
  })
  it('has a full caption: how to read, two three-part look-fors, and where it comes from', () => {
    expect(results).toContain('How to read the three maps.')
    expect(results).toContain('What to look for.')
    expect(results).toContain('Where the real picture comes from.')
    expect(results).toContain('histogram equalized')
    expect(results).toContain('not <em>by how much</em>')
  })
  it('its "100 times" comes from the module (NASA\'s one thousandth over one part in 100,000)', () => {
    expect(dipoleOverRippleRatio()).toBe(100)
    expect(results).toContain('about 100 times smaller')
    expect(results).toContain('“100 times”')
  })
  it('no colour on the picture is claimed to be warm or cool (NASA prints no key), and nothing is marked right or wrong', () => {
    expect(results).toContain('No colour key is printed on the picture.')
  })
})

describe('Evidence 7 Stage 2: the Words and formulas box', () => {
  const page = clean(renderToStaticMarkup(createElement(MicrowaveDipoleExperiment, {})))
  const before = clean(renderToStaticMarkup(createElement(MicrowaveDipoleWordsBox, { afterRun: false })))
  const after = clean(renderToStaticMarkup(createElement(MicrowaveDipoleWordsBox, { afterRun: true })))
  const d = dipole(MEASURED_SPEED_KM_S)

  it('is collapsed, sits above Part 1 and after the links, and the introduction names its new words', () => {
    expect(page).toContain('<details')
    expect(page.indexOf('Words and formulas</summary>')).toBeGreaterThan(page.indexOf('Want to know more?'))
    expect(page.indexOf('Words and formulas</summary>')).toBeLessThan(page.indexOf('Part 1: Predict, then watch'))
    expect(page).toContain('blackbody, millikelvin, colour temperature and absolute zero')
  })
  it('before the run lists the eight words and the two safe formulas with neutral examples', () => {
    for (const w of ['Cosmic microwave background:', 'Kelvin (K):', 'Millikelvin (mK):', 'Blackbody:', 'Frequency:', 'Doppler shift:', 'km/s:', 'The glow’s own frame:']) expect(before).toContain(w)
    expect(before).toContain('From kelvin to degrees Celsius.')
    expect(before).toContain('−270.42 °C')
    expect(before).toContain('3 mK = 0.003 K')
  })
  it('before the run holds back the word "dipole", beta, T(theta), the size, the ratio, the quasar formula and every worked value (section 12)', () => {
    for (const held of ['Dipole:', 'β (beta)', 'Microkelvin', 'Sigma', 'Quasar:', 'Kinematic dipole', 'The temperature in a direction', 'T(θ)', 'The size of the pattern', 'How many times bigger', 'How big the quasar pattern', d.aheadK.toFixed(6), '6.7242', '0.0043', '2.22', '369.82', '0.0012']) expect(before).not.toContain(held)
  })
  it('after the run shows the five held formulas with the module\'s numbers, and the stated limit on x and alpha', () => {
    const r = kinematicDipoleRange(d.beta)
    for (const w of ['Dipole:', 'β (beta):', 'Microkelvin (µK):', 'Sigma (σ):', 'Quasar:', 'Kinematic dipole:']) expect(after).toContain(w)
    expect(after).toContain(d.beta.toFixed(7))
    expect(after).toContain(`${d.aheadK.toFixed(6)} K`)
    expect(after).toContain(`${d.behindK.toFixed(6)} K`)
    expect(after).toContain(`${(d.aheadMinusBehindK * 1000).toFixed(4)} mK`)
    expect(after).toContain(r.low.toFixed(4))
    expect(after).toContain(r.high.toFixed(4))
    expect(after).toContain((QUASAR_OBSERVED_AMPLITUDE / QUASAR_EXPECTED_AMPLITUDE).toFixed(2))
    expect(after).toContain('were not found in the pages read')
  })
})

describe('Evidence 7 Stage 2: links and source statements', () => {
  const page = clean(renderToStaticMarkup(createElement(MicrowaveDipoleExperiment, {})))
  const results = clean(renderToStaticMarkup(createElement(MicrowaveDipoleResults, { differenceGuess: 'about-0-007', speedGuess: 'about-300' })))
  const beforeLinks = page.slice(page.indexOf('Want to know more?'), page.indexOf('Part 1: Predict, then watch'))

  it('before the run lists the three background pages, each opening in a new tab, and none that explains the pattern', () => {
    const anchors = beforeLinks.match(/<a [^>]*>/g) ?? []
    expect(anchors.length).toBe(3)
    for (const a of anchors) expect(a).toContain('target="_blank" rel="noopener noreferrer"')
    for (const h of ['nist.gov/si-redefinition/kelvin', 'spectroscopy-101', 'pwg.gsfc.nasa.gov/stargaze/Q4.htm']) expect(beforeLinks).toContain(h)
    for (const h of ['lambda.gsfc.nasa.gov', 'arxiv.org', 'esa.int', 'cobe']) expect(beforeLinks).not.toContain(h)
    expect(beforeLinks).toContain('checked again on 13 December 2026')
  })
  it('the three moved pages are no longer repeated after the run', () => {
    for (const h of ['nist.gov/si-redefinition/kelvin', 'spectroscopy-101', 'pwg.gsfc.nasa.gov/stargaze/Q4.htm']) expect(results).not.toContain(h)
  })
  it('after the run adds NASA\'s COBE page, the Planck overview and Fixsen, each opening in a new tab', () => {
    for (const h of ['lambda.gsfc.nasa.gov/product/cobe/dmr_image.html', 'arxiv.org/abs/1807.06205', 'arxiv.org/abs/0911.1955']) {
      const i = results.indexOf(h)
      expect(i).toBeGreaterThan(0)
      expect(results.slice(i, i + 160)).toContain('target="_blank" rel="noopener noreferrer"')
    }
    expect(results).toContain('the whole text, with the two tables checked against the PDF’s page images on 13 December 2026')
    expect(results).toContain('Read in full on 13 December 2026.')
  })
  it('no longer says the review was read "through a summary", that no paper was read in full, or that the quasar papers were not', () => {
    expect(results).not.toContain('The rest was read through a summary')
    expect(results).not.toContain('no paper was read in full')
    expect(results).not.toContain('the Planck papers that give the')
    expect(results).not.toContain('The quasar papers were not read in full.')
    expect(results).not.toContain('converted web copy')
    expect(results).toContain('Not read: the SRoll2.2 paper')
    expect(results).toContain('now “exceeds 5σ”')
  })
  it('shows the Planck overview\'s wider give-or-take beside NASA\'s, changes no number, and its percent comes from the module', () => {
    expect(results).toContain('3362.08 ± 0.99 µK')
    expect(results).toContain('3362.08 ± 0.64 µK')
    expect(results).toContain(`${doubtPercent(0.99, 3362.08).toFixed(3)} percent`)
    expect(results).toContain('under 0.03 percent of the amplitude')
  })
})

describe('Evidence 7 Stage 3: the field guide, the tutor and Part 3', () => {
  const guide = clean(renderToStaticMarkup(createElement(MicrowaveDipoleFieldGuide)))
  const tutorSource = readFileSync('src/components/MicrowaveDipoleTutor.tsx', 'utf8')
  const tutorAtRest = clean(renderToStaticMarkup(createElement(MicrowaveDipoleTutor, { differenceGuess: DIFFERENCE_ANSWER_CHOICES[2].id, speedGuess: SPEED_ANSWER_CHOICES[2].id })))
  const results = clean(renderToStaticMarkup(createElement(MicrowaveDipoleResults, { differenceGuess: 'about-0-007', speedGuess: 'about-300' })))
  const mid = guideQuasarExpectation(1.5, 1)

  it('has its nine sections in order, the last two the sliders', () => {
    const titles = ['1. Where the pattern points', '2. Measured five ways', '3. Not only the Sun', '4. The satellite’s own motion as a ruler', '5. The quasar test, explained', '6. A test of the colours', '7. What would settle it', '8. Try it: how fast would we have to be moving?', '9. Try it: how big should the quasar pattern be?']
    const at = titles.map((t) => guide.indexOf(t))
    expect(at.every((i) => i >= 0)).toBe(true)
    expect([...at].sort((a, b) => a - b)).toEqual(at)
  })
  it('every link opens in a new tab and goes only to pages read', () => {
    const anchors = guide.match(/<a [^>]*>/g) ?? []
    expect(anchors.length).toBeGreaterThanOrEqual(10)
    for (const a of anchors) expect(a).toContain('target="_blank" rel="noopener noreferrer"')
    const hosts = anchors.map((a) => new URL(a.match(/href="([^"]+)"/)![1]).host)
    for (const h of hosts) expect(['arxiv.org', 'lambda.gsfc.nasa.gov']).toContain(h)
  })
  it('prints the five measurements and six speeds from the module, and the agreement figures', () => {
    for (const m of DIPOLE_MEASUREMENTS) expect(guide).toContain(`${m.amplitudeUk.value} ± ${m.amplitudeUk.giveOrTake}`)
    for (const v of RELATIVE_VELOCITIES) expect(guide).toContain(`${v.speedKmS.value} ± ${v.speedKmS.giveOrTake}`)
    expect(guide).toContain(`span ${dipoleMeasurementsAgreement().spreadUk.toFixed(1)} µK`)
    expect(guide).toContain('Every one of the five reaches the range of the last')
    expect(guide).toContain('Crater (near the boundary with Leo)')
  })
  it('starts both sliders on their presets: 370 km/s, and x 1.5 and alpha 1.0 giving 0.0062 and 2.52 times', () => {
    expect(guide).toMatch(/<input type="range"[^>]*min="1"[^>]*max="30000"[^>]*value="370"/)
    expect(guide).toMatch(/<input type="range"[^>]*min="1"[^>]*max="2"[^>]*value="1.5"/)
    expect(guide).toMatch(/<input type="range"[^>]*min="0.5"[^>]*max="1.5"[^>]*value="1"/)
    expect(guide).toContain(`<strong>${mid.expected.toFixed(4)}</strong>`)
    expect(guide).toContain(`<strong>${mid.observedOverExpected.toFixed(2)} times</strong>`)
    expect(mid.expected.toFixed(4)).toBe('0.0062')
    expect(mid.observedOverExpected.toFixed(2)).toBe('2.52')
    expect(guide).toContain('1.80 times')
  })
  it('says what was not read and that the single x and alpha are not known', () => {
    expect(guide).toContain('not found in the pages read')
    expect(guide).toContain('Not read:')
    expect(guide).toContain('The single x and α of the CatWISE quasars are not known to this page.')
    expect(guide).toContain('Not claimed: how the 2018 release does it, which was not read.')
  })
  it('the tutor source has the corrected sentence and points 8 to 10, with the field guide after them, and not the old wording', () => {
    expect(tutorSource).not.toContain('it did not\n            read the Planck papers or any paper in full')
    expect(tutorSource).not.toContain('the start of the 2025 review')
    for (const here of ['the Planck 2018 overview (its tables checked against the PDF)', '8. Not only the Sun.', '9. A test of the colours.', '10. More ways the second test is argued over.', 'deserves further scrutiny for possible systematics', 'five of the six authors of the 2021 quasar paper', 'does not choose between these']) expect(tutorSource).toContain(here)
    expect(tutorSource.indexOf('<MicrowaveDipoleFieldGuide />')).toBeGreaterThan(tutorSource.indexOf('10. More ways'))
    expect(tutorSource.indexOf('8. Not only the Sun.')).toBeGreaterThan(tutorSource.indexOf('7. What is settled'))
  })
  it('keeps the field guide and the explanation out of the tutor until the learner reaches it', () => {
    expect(tutorAtRest).not.toContain('Field guide')
    expect(tutorAtRest).not.toContain('8. Not only the Sun')
  })
  it('Part 3 gains the Still open bullet', () => {
    expect(results).toContain('Still open:')
    expect(results).toContain('which of the analyses (from about 3.3σ to the review’s 6.4σ) is closest to the truth')
  })
})

describe('Evidence 7 introduction additions (the opening, two ladders, the birth certificate, COBE, the teaser)', () => {
  const html = clean(renderToStaticMarkup(createElement(MicrowaveDipoleExperiment, {})))
  const part1 = html.indexOf('Part 1: Predict, then watch')
  const intro = withoutPaths(html.slice(0, part1))
  const at = (x: string) => html.indexOf(x)
  const speed = (id: string) => SPEED_LADDER.find((r) => r.id === id)!.speedKmS

  it('opens with the new hook, then the speed ladder with its caption, all before "The question"', () => {
    const order = ['Can you feel how fast you are moving?', 'A ladder of speeds', 'How to read the ladder of speeds.', 'The question.'].map(at)
    expect(order.every((i) => i >= 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)
    expect(html).toContain(`<strong>${speed('spin').toFixed(2)} km/s</strong>`)
    expect(html).toContain(`<strong>${speed('orbit').toFixed(2)} km/s</strong>`)
    expect(html).toContain('more than a hundred times as fast as a jet airliner')
    expect(ladderRatios().orbitOverJet).toBeGreaterThan(100)
  })
  it('the speed ladder is labelled on the picture, and its "?" box is not placed on the ruler and gives no size', () => {
    for (const l of ['A car on a motorway, 110 km/h', 'A jet airliner, 900 km/h', 'The Earth turning, at the equator', 'The Earth round the Sun', 'That is Prediction 2. It has no place on the ruler on purpose.']) expect(html).toContain(l)
    expect(html).toContain('A worked moment.')
    expect(html).toContain(`about ${Math.round(ladderRatios().orbitOverJet)} times that`)
  })
  it('puts the birth certificate after "Where the question comes from", with the cooling factor from the module, then the temperature ladder and its caption', () => {
    const order = ['Where the question comes from.', 'A light with a birth certificate.', 'A ladder of temperatures', 'How to read the ladder of temperatures.', 'The pieces, in steps.'].map(at)
    expect(order.every((i) => i >= 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)
    expect(html).toContain(`${(Math.round(coolingFactor() / 100) * 100).toLocaleString('en-US')} times</strong> colder`)
    expect(Math.round(coolingFactor() / 100) * 100).toBe(1100)
    expect(html).toContain('about 4.2 K'.replace('about ', ''))
    expect(html).toContain('roughly 400 particles of this light in every cubic centimetre')
  })
  it('the temperature ladder carries every rung, a note that 0 K is off the ruler, and the right sources', () => {
    for (const r of TEMPERATURE_LADDER) expect(html).toContain(r.label)
    expect(html).toContain('0 K, the coldest possible, is off the ruler')
    expect(html).toContain('Grey is quoted from NIST. The glow’s 3,000 K is from ESA.')
  })
  it('places "Listening for a whisper" and the COBE picture after the numbered steps and before the words list, with credit, licence and alt text', () => {
    const order = ['The pieces, in steps.', 'Listening for a whisper.', 'cobe-spacecraft.jpg', 'Words you will need.'].map(at)
    expect(order.every((i) => i >= 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)
    expect(html).toContain('Credit: NASA’s Goddard Space Flight Center (as NASA’s page credits it); Wikimedia Commons lists the artist as NASA’s Scientific Visualization Studio, NASA/GSFC/David Leisawitz, University of Maryland College Park, and Francis Reddy. Licence: public domain, as Wikimedia Commons records it;')
    expect(html).toMatch(/<img src="[^"]*cobe-spacecraft\.jpg" alt="An artist(?:'|&#x27;)s picture of a satellite in orbit/)
    expect(() => readFileSync('public/images/evidence-microwave-dipole/cobe-spacecraft.jpg')).not.toThrow()
    expect(html).toContain('18 November 1989')
    expect(html).toContain('0.03 percent')
  })
  it('ends "What you will do" with the teaser, and names the new words', () => {
    expect(at('What makes this page unusual')).toBeGreaterThan(at('What you will do.'))
    expect(html).toContain('colour temperature and absolute zero')
  })
  it('everything before Part 1 still gives none of the held-back answers or the pattern (section 12)', () => {
    for (const held of ['dipole', 'one thousandth', 'upper right', '369', '370 km/s', '6.7', 'anisotropy', '1 part in 100,000', 'warm side', 'cool side', 'warmer in one', 'warmer on one', 'lopsided']) expect(intro).not.toContain(held)
  })
  it('the SVS page is linked only after the run, in a new tab, with its reason', () => {
    const results = clean(renderToStaticMarkup(createElement(MicrowaveDipoleResults, { differenceGuess: 'x', speedGuess: 'y' })))
    expect(html).not.toContain('svs.gsfc.nasa.gov')
    const i = results.indexOf('svs.gsfc.nasa.gov/14715')
    expect(i).toBeGreaterThan(0)
    expect(results.slice(i, i + 120)).toContain('target="_blank" rel="noopener noreferrer"')
    expect(results).toContain('which is why it is listed after the run')
  })
})

describe('Evidence 7 re-audit (Step 7g, 13 December 2026)', () => {
  const html = clean(renderToStaticMarkup(createElement(MicrowaveDipoleExperiment, {})))
  const results = clean(renderToStaticMarkup(createElement(MicrowaveDipoleResults, { differenceGuess: 'about-0-007', speedGuess: 'about-300' })))
  const guide = clean(renderToStaticMarkup(createElement(MicrowaveDipoleFieldGuide)))
  const tutorSource = readFileSync('src/components/MicrowaveDipoleTutor.tsx', 'utf8')

  it('says "as of December 2026" in every place and no longer "as of November 2026"', () => {
    expect(html).toContain('Status as of December 2026')
    expect(html).toContain('This page was checked as of December 2026.')
    expect(results).toContain('(as of December 2026): Settled for the microwave sky')
    expect(html + results).not.toMatch(/as of November 2026/)
  })

  it('keeps the 12-06 hook before "The question"-style text, with neither answer', () => {
    expect(html).toContain('Can you feel how fast you are moving?')
    expect(html.indexOf('Can you feel how fast you are moving?')).toBeLessThan(html.indexOf('Part 1: Predict, then watch'))
  })

  it('gives the FIRAS temperature as 2.714 ± 0.022 K, not "(+0.022)"', () => {
    expect(guide).toContain('2.714 ± 0.022 K')
    expect(guide).toContain('prints the temperature with a plus sign, which is a typo')
    expect(guide).not.toContain('(+0.022)')
    expect(tutorSource).toContain('FIRAS_DIPOLE_TEMPERATURE_K.giveOrTake')
    expect(tutorSource).not.toContain('FIRAS_DIPOLE_TEMPERATURE_K.plus')
  })

  it('explains 0.64 against 0.99 as the same three parts added two ways', () => {
    expect(results).toContain('3362.08 ± 0.09 (statistical) ± 0.45 (systematic) ± 0.45 (calibration) µK')
    expect(results).toContain('Adding the three gives ± 0.99')
    expect(results).toContain('taking the root gives ± 0.64')
    expect(results).not.toContain('because its uncertainties are dominated by systematic effects')
  })

  it('says the 2021 paper has its numbers in the abstract and Section 4, and that Bashir and others is published and read in full', () => {
    expect(results).toContain('are in its abstract and Section 4')
    expect(results).toContain('published in the Astrophysical Journal (2026)')
    expect(results).toContain('about 2.3 to 2.4σ')
    expect(results).toContain('remains a statistically significant outlier')
  })

  it('states the newer work at summary level and keeps "Contested"', () => {
    expect(results).toContain('searched on 13 December 2026 with a tool that returns summaries of arXiv abstracts')
    expect(results).toContain('about 3.7 times the expected size at 5.4σ')
    expect(results).toContain('consistent at 1.56σ with 370 km/s')
    expect(results).toContain('Contested for the quasars')
    expect(guide).toContain('read only as summaries')
  })

  it('separates the sugar cube from ESA and gives the Earth’s speeds their sources', () => {
    expect(html).toContain('(A sugar cube is about that size; that comparison is this page’s own.)')
    expect(html).not.toContain('about the size of a sugar cube')
    expect(html).toContain('2π × 6,378.137 km ÷ 23.9345 hours')
    expect(html).toContain('29.78 km/s, is NASA’s')
  })

  it('adds NASA APOD after the run only, with the Local Group label, and corrects ESA’s and NIST’s addresses', () => {
    expect(results).toContain('apod.nasa.gov/apod/ap220403.html')
    expect(html).not.toContain('apod.nasa.gov')
    expect(results).toContain('is the Local Group’s, not the Solar System’s')
    expect(results).toContain('(21 March 2013)')
    expect(results).toContain('esa.int/articles/about-us/directorates/science/planck/planck-and-the-cosmic-microwave-background')
    expect(html).toContain('nist.gov/si-redefinition/kelvin-introduction')
    expect(html).toContain('Francis Reddy')
  })
})
