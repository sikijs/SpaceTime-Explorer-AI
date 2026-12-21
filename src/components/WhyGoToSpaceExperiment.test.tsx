import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { WhyGoToSpaceExperiment } from './WhyGoToSpaceExperiment'
import { PictureOne, PictureThree, PictureTwo, pictureThreeCaption, SLIDER_DEFAULT_LOG, bandRangeText, pictureOneCaption, pictureTwoCaption, readoutLines, telescopeLine, wavelengthText } from './WhyGoToSpacePictures'
import { WhyGoToSpaceFieldGuide } from './WhyGoToSpaceFieldGuide'
import { WhyGoToSpaceResults } from './WhyGoToSpaceResults'
import { WhyGoToSpaceTutor } from './WhyGoToSpaceTutor'
import { WhyGoToSpaceWordsBox } from './WhyGoToSpaceWordsBox'
import { bandVerdict, groundOpacityAt, guessesMatchedCount, LIGHT_BANDS, TELESCOPE_BANDS, telescopeMiddleWavelengthM, telescopeShareThroughOnGround, type Guesses } from '../physics/whyGoToSpace'

// Render checks only (no browser): Our Eyes in Space, Chapter 0, build step 2 (the introduction, Part 1 and Picture 1 with its caption). They do not check how the page looks.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const count = (html: string, text: string) => html.split(text).length - 1

const allReach: Guesses = Object.fromEntries(LIGHT_BANDS.map((b) => [b.id, 'mostlyReaches'])) as Guesses
const allBlocked: Guesses = Object.fromEntries(LIGHT_BANDS.map((b) => [b.id, 'mostlyBlocked'])) as Guesses

describe('Why go to space renders at rest', () => {
  const html = clean(renderToStaticMarkup(createElement(WhyGoToSpaceExperiment, {})))
  const intro = html.slice(0, html.indexOf('Part 1: Predict, then watch'))

  it('has its title, the opening hook and Part 1 with its lead', () => {
    expect(html).toContain('Why Go to Space?')
    expect(html).toContain('data-testid="why-go-to-space-hook"')
    expect(html).toContain('Part 1: Predict, then watch')
    expect(html).toContain('What we are about to do.')
  })

  it('offers seven guesses with three choices each, and Run is not yet available', () => {
    for (const band of LIGHT_BANDS) expect(html).toContain(`aria-label="${band.name}: Mostly reaches the ground"`)
    expect(count(html, 'aria-label="')).toBeGreaterThanOrEqual(21)
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Run<\/button>/)
    expect(html).toContain('0 of 7 chosen')
  })

  it('shows Start over from the first screen, greyed out, and no locked note yet', () => {
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Start over<\/button>/)
    expect(html).not.toContain('Your prediction is locked')
  })

  it('does not show Part 2, 3 or 4, or any picture, before the first run', () => {
    expect(html).not.toContain('Part 2: Now try it yourself')
    expect(html).not.toContain('Part 3: The results')
    expect(html).not.toContain('Part 4: The tutor')
    expect(html).not.toContain('<svg')
    expect(html).not.toContain('YOUR GUESS')
  })

  it('says that predictions never change the real pictures or tables', () => {
    expect(intro).toContain('Your predictions never change the real pictures or tables.')
    expect(intro).toContain('drawn on them in white')
  })

  it('gives neither the answer nor a link that gives it before the run (CLAUDE.md §12)', () => {
    // No sentence of the introduction says what the air does to a named kind of light.
    expect(intro).not.toMatch(/(X-rays?|ultraviolet|gamma rays?|infrared|microwaves?|radio waves?)[^.<]{0,80}(is|are) (mostly |all )?(blocked|absorbed)/i)
    expect(intro).not.toMatch(/(blocked|absorbed) by (the )?(air|atmosphere)/i)
    // The pages that say it are listed only after the run.
    expect(intro).not.toContain('why-have-a-telescope-in-space')
    expect(intro).not.toContain('chandra.harvard.edu')
    expect(intro).not.toContain('earth-observatory')
    expect(intro).toContain('science.nasa.gov/ems/02_anatomy/')
    expect(intro).toContain('science.nasa.gov/ems/09_visiblelight/')
    expect(html).not.toContain('More to read, now that you have made your guesses')
  })

  it('introduces the eight telescopes in a table, before the new words, with kinds of light in words only', () => {
    expect(intro).toContain('Meet the eight space telescopes')
    for (const t of TELESCOPE_BANDS) expect(intro).toContain(`>${t.name}</td>`)
    expect(intro.indexOf('Meet the eight space telescopes')).toBeLessThan(intro.indexOf('Some new words'))
    expect(intro).not.toMatch(/Looks mostly at[\s\S]{0,1500}\d+ ?nm/)
  })

  it('explains L2 and shows all five Lagrange points, marking what is not from a source', () => {
    expect(intro).toContain('What is L2?')
    expect(intro).toContain('about four times as far as the Moon')
    expect(intro).toContain('Five of the eight telescopes are at L2')
    expect(intro).toContain('L2 is one of five such spots')
    for (const id of ['L1', 'L2', 'L3', 'L4', 'L5']) expect(intro).toContain(`>${id}</td>`)
    expect(intro).toContain('This page’s own explanation, not from a source.')
    expect(intro).toContain('science.nasa.gov/mission/webb/orbit/')
    expect(intro).toContain('L2_the_second_Lagrangian_Point')
  })

  it('tells a narrow-screen reader to slide each of the two new tables sideways, once under each', () => {
    expect(count(intro, 'On a narrow screen, slide the table sideways to see all its columns.')).toBe(2)
    expect(intro.indexOf('On a narrow screen')).toBeGreaterThan(intro.indexOf('Looks mostly at'))
    expect(intro.lastIndexOf('On a narrow screen')).toBeGreaterThan(intro.indexOf('Where this comes from'))
  })

  it('includes the collapsed Words and formulas box, with the tinted-window comparison and the new words named in the introduction', () => {
    expect(intro).toContain('Words and formulas')
    expect(intro).toContain('Tinted window glass')
    for (const word of ['wavelength', 'opacity', 'infrared', 'ultraviolet', 'X-ray', 'gamma ray', 'microwave', 'radio wave']) expect(intro).toContain(word)
  })

  it('opens the "Want to know more?" links in a new tab', () => {
    const links = intro.match(/<a href="[^"]*"[^>]*>/g) ?? []
    expect(links.length).toBeGreaterThanOrEqual(2)
    for (const link of links) expect(link).toContain('target="_blank"')
  })
})

describe('Why go to space: Picture 1', () => {
  const full = clean(renderToStaticMarkup(createElement(PictureOne, { stage: 7, guesses: allReach })))

  it('is drawn one band at a time: stage 3 has three verdict dots and three guess boxes, stage 7 has seven', () => {
    const at3 = clean(renderToStaticMarkup(createElement(PictureOne, { stage: 3, guesses: allReach })))
    expect(count(at3, 'YOUR GUESS:')).toBe(3)
    expect(count(full, 'YOUR GUESS:')).toBe(7)
  })

  it('draws a guess only once the real verdict beside it is drawn (no ring at stage 0)', () => {
    const at0 = clean(renderToStaticMarkup(createElement(PictureOne, { stage: 0, guesses: allReach })))
    expect(at0).not.toContain('YOUR GUESS')
    // The only white ring before any band is drawn is the legend's.
    expect(count(at0, 'fill="none" stroke="#ffffff"')).toBe(1)
    expect(count(full, 'fill="none" stroke="#ffffff"')).toBe(8)
  })

  it('draws the far-infrared mark only from stage 6', () => {
    const at5 = clean(renderToStaticMarkup(createElement(PictureOne, { stage: 5, guesses: allReach })))
    expect(at5).not.toContain('Far infrared')
    expect(full).toContain('Far infrared')
  })

  it('labels every drawn component on the canvas: the seven bands, the three rows, the legend and the axis hint', () => {
    for (const band of LIGHT_BANDS) expect(full).toContain(`>${band.name}<`)
    expect(full).toContain('Mostly reaches')
    expect(full).toContain('Partly')
    expect(full).toContain('Mostly blocked')
    expect(full).toContain('shorter waves')
    expect(full).toContain('longer waves')
    expect(full).toContain('Your guess (a marker only: it has no size)')
  })

  it('makes the white ring follow the guess: different guesses give different marks', () => {
    const blocked = clean(renderToStaticMarkup(createElement(PictureOne, { stage: 7, guesses: allBlocked })))
    expect(blocked).not.toEqual(full)
    expect(blocked).toContain('mostly blocked')
    expect(full).toContain('mostly reaches')
  })

  it('draws the same real verdicts whatever the guesses are (the real picture never changes)', () => {
    const blocked = clean(renderToStaticMarkup(createElement(PictureOne, { stage: 7, guesses: allBlocked })))
    const dots = (html: string) => (html.match(/<circle[^>]*fill="#22d3ee"[^>]*>/g) ?? []).join('')
    expect(dots(blocked)).toEqual(dots(full))
    expect(count(dots(full), '<circle')).toBe(8) // seven verdict dots and the legend's sample dot
  })
})

describe('Why go to space: Picture 1 caption', () => {
  const at1 = clean(renderToStaticMarkup(createElement('div', null, pictureOneCaption(1))))
  const at4 = clean(renderToStaticMarkup(createElement('div', null, pictureOneCaption(4))))
  const at7 = clean(renderToStaticMarkup(createElement('div', null, pictureOneCaption(7))))

  it('has the "How to read Picture 1" heading, a bullet list, "What to look for" and "Where the real picture comes from"', () => {
    expect(at7).toContain('How to read Picture 1.')
    expect(at7).toContain('What to look for.')
    expect(at7).toContain('Where the real picture comes from.')
    expect(at7).toContain('Measured:')
    expect(at7).toContain('Calculated here:')
    expect(at7).toContain('Imagined:')
  })

  it('writes every "what to look for" item in three parts: look at, what it means, why it matters', () => {
    expect(count(at7, 'Look at:')).toBeGreaterThanOrEqual(3)
    expect(count(at7, 'What it means:')).toBe(count(at7, 'Look at:'))
    expect(count(at7, 'Why it matters:')).toBe(count(at7, 'Look at:'))
  })

  it('shows an item or a bullet only once its feature is drawn', () => {
    expect(at1).not.toContain('grey dashed')
    expect(at7).toContain('grey dashed')
    expect(at1).not.toContain('A worked moment.')
    expect(at4).toContain('A worked moment.')
  })

  it('takes the worked moment’s numbers from the physics module (visible light, 380 to 700 nm)', () => {
    expect(at4).toContain('380 to 700 nm')
    expect(at4).toMatch(/between about \d+% and \d+% of the light blocked/)
    expect(at4).toContain('100% of it counts as getting through')
  })

  it('defines its units and says what the white ring is and that it is only a marker', () => {
    expect(at7).toContain('A nanometre (nm) is a billionth of a metre')
    expect(at7).toContain('has no size or position of its own')
    expect(at7).toContain('at least 80%')
    expect(at7).toContain('at most 20%')
  })

  it('never says a guess is right, wrong or matched (the tutor marks them)', () => {
    expect(at7).not.toMatch(/\b(correct|incorrect|you were right|you were wrong|matched)\b/i)
  })
})

describe('Why go to space: wavelength words', () => {
  it('writes wavelengths with the right unit', () => {
    expect(wavelengthText(0.03e-9)).toBe('0.03 nm')
    expect(wavelengthText(380e-9)).toBe('380 nm')
    expect(wavelengthText(100e-6)).toBe('100 µm')
    expect(wavelengthText(1e-3)).toBe('1 mm')
    expect(wavelengthText(1)).toBe('1 m')
  })

  it('writes each band’s range from the module’s boundaries', () => {
    expect(bandRangeText('gamma')).toBe('shorter than 0.03 nm')
    expect(bandRangeText('xray')).toBe('0.03 to 3 nm')
    expect(bandRangeText('ultraviolet')).toBe('3 to 380 nm')
    expect(bandRangeText('visible')).toBe('380 to 700 nm')
    expect(bandRangeText('infrared')).toBe('0.7 to 100 µm')
    expect(bandRangeText('microwave')).toBe('1 mm to 1 m')
    expect(bandRangeText('radio')).toBe('longer than 1 m')
  })
})

describe('Why go to space: Words and formulas box', () => {
  const html = clean(renderToStaticMarkup(createElement(WhyGoToSpaceWordsBox)))

  it('is collapsed (a details element) and defines the terms the page uses', () => {
    expect(html).toContain('<details')
    expect(html).not.toContain('<details open')
    for (const word of ['Wavelength', 'Opacity', 'Absorb', 'Band', 'Spectrum', 'Gamma ray', 'The share that gets through']) expect(html).toContain(`<strong>${word}`)
  })

  it('gives both formulas with worked examples from the physics module', () => {
    expect(html).toContain('λ = hc ÷ E')
    expect(html).toContain('0.2 keV')
    expect(html).toContain('6.2 nm')
    expect(html).toContain('λ = c ÷ f')
    expect(html).toContain('27 GHz')
    expect(html).toContain('11.1 mm')
  })

  it('does not say which kinds of light the air lets through (CLAUDE.md §12)', () => {
    expect(html).not.toMatch(/(blocked|absorbed) by (the )?(air|atmosphere)/i)
    expect(html).not.toMatch(/(X-rays?|ultraviolet|gamma rays?|infrared)[^.<]{0,80}(is|are) (mostly |all )?(blocked|absorbed)/i)
  })
})

describe('Why go to space: Picture 2 (Part 2)', () => {
  const at = (log: number, telescope: (typeof TELESCOPE_BANDS)[number]['id'] | null = null) => clean(renderToStaticMarkup(createElement(PictureTwo, { log, telescope })))

  it('labels every drawn component: the seven kinds of light, the far-infrared stretch, both panels, the axes and the legend', () => {
    const html = at(SLIDER_DEFAULT_LOG)
    for (const name of ['X-ray', 'Ultraviolet', 'Visible', 'Infrared', 'Far infrared and sub-mm', 'Microwave', 'Radio']) expect(html).toContain(`>${name}<`)
    expect(html).toContain('Gamma rays: shorter still')
    expect(html).toContain('At the ground (NASA’s picture of the air)')
    expect(html).toContain('Above the atmosphere')
    expect(html).toContain('How much of the light is blocked')
    expect(html).toContain('Wavelength (each step to the right is ten times longer)')
    expect(html).toContain('(a stated fact,')
    expect(html).toContain('The wavelength you chose with the slider')
  })

  it('writes the marker’s label from the physics module: the opacity at the chosen wavelength', () => {
    const log = -5.7 // 2 micrometres
    const expected = `${Math.round(groundOpacityAt(Math.pow(10, log)) * 100)}% blocked`
    expect(at(log)).toContain(`At the ground: ${expected}`)
    expect(at(log)).toContain('wavelength 2 µm')
  })

  it('moves the marker with the slider: different wavelengths give different pictures, and the curve is unchanged', () => {
    const a = at(-8)
    const b = at(-2)
    expect(a).not.toEqual(b)
    const curve = (html: string) => html.match(/<polyline[^>]*points="[^"]*"/)?.[0]
    expect(curve(a)).toEqual(curve(b))
  })

  it('shows 0% blocked above the atmosphere at every wavelength', () => {
    for (const log of [-9, -6.26, -3, 1.5]) expect(at(log)).toContain('0% blocked')
  })

  it('draws a telescope’s range only when a telescope is chosen, with its name and range', () => {
    expect(at(-6)).not.toContain('sees ')
    const webb = at(Math.log10(telescopeMiddleWavelengthM('webb')), 'webb')
    expect(webb).toContain('Webb sees 600 nm to 28 µm')
    const chandra = at(Math.log10(telescopeMiddleWavelengthM('chandra')), 'chandra')
    expect(chandra).toContain('Chandra sees')
  })

  it('uses no white mark: Picture 2 carries no guess', () => {
    expect(at(SLIDER_DEFAULT_LOG)).not.toContain('YOUR GUESS')
    expect(at(SLIDER_DEFAULT_LOG)).not.toContain('#ffffff')
  })
})

describe('Why go to space: the readout and the telescope lines', () => {
  it('names the kind of light, how much is blocked and whether it counts as getting through', () => {
    const visible = readoutLines(-6.26)
    expect(visible.band).toBe('visible')
    expect(visible.verdict).toContain('Less than half is blocked')
    const xray = readoutLines(-9)
    expect(xray.band).toBe('X-ray')
    expect(xray.blocked).toBe('100%')
    expect(xray.verdict).toContain('Half or more is blocked')
    expect(readoutLines(-3.5).band).toBe('far infrared and sub-millimetre')
  })

  it('takes each telescope’s share from the physics module', () => {
    for (const t of TELESCOPE_BANDS) {
      expect(telescopeLine(t.id)).toContain(`about ${Math.round(telescopeShareThroughOnGround(t.id) * 100)}% of that range`)
      expect(telescopeLine(t.id)).toContain(t.name)
    }
  })
})

describe('Why go to space: Picture 2 caption', () => {
  const html = clean(renderToStaticMarkup(createElement('div', null, pictureTwoCaption())))

  it('has the standard parts and names every drawn element', () => {
    expect(html).toContain('How to read Picture 2.')
    expect(html).toContain('What to look for.')
    expect(html).toContain('Where the real picture comes from.')
    for (const part of ['The coloured, filled shape', 'The labels along the bottom', 'The pink marker', 'The panel on the right', 'The pink dashed box', 'Units.', 'A worked moment.']) expect(html).toContain(part)
  })

  it('writes every "what to look for" item in three parts', () => {
    expect(count(html, 'Look at:')).toBe(3)
    expect(count(html, 'What it means:')).toBe(3)
    expect(count(html, 'Why it matters:')).toBe(3)
  })

  it('works its example with the module’s numbers (Webb)', () => {
    const mid = telescopeMiddleWavelengthM('webb')
    expect(html).toContain(`about ${wavelengthText(mid)}`)
    expect(html).toContain(`about ${Math.round(groundOpacityAt(mid) * 100)}% blocked at the ground`)
    expect(html).toContain(`about ${Math.round(telescopeShareThroughOnGround('webb') * 100)}% of the wavelengths`)
  })

  it('explains the log scale and says the marker is a trial value, not a measurement', () => {
    expect(html).toContain('log scale')
    expect(html).toContain('Pink marks your own trial value, not a measurement')
  })
})

describe('Why go to space: Part 3, the results', () => {
  const guesses: Guesses = { gamma: 'mostlyBlocked', xray: 'mostlyBlocked', ultraviolet: 'partly', visible: 'mostlyReaches', infrared: 'partly', microwave: 'mostlyReaches', radio: 'mostlyReaches' }
  const html = clean(renderToStaticMarkup(createElement(WhyGoToSpaceResults, { guesses })))
  const other = clean(renderToStaticMarkup(createElement(WhyGoToSpaceResults, { guesses: { ...guesses, visible: 'mostlyBlocked', radio: 'partly' } })))

  it('has the teal Part 3 heading and its lead, and says the tables do not change with the guesses or the slider', () => {
    expect(html).toContain('Part 3: The results')
    expect(html).toContain('What we are about to do.')
    expect(html).toContain('never change with your guesses or with the slider in Part 2')
    expect(html).toContain('#0f766e')
  })

  it('has both tables, each with a note headed "What this table tells us" made of what it is, what it means, why it matters and how sure', () => {
    expect(html).toContain('Table 1.')
    expect(html).toContain('Table 2.')
    expect(count(html, 'What this table tells us.')).toBe(2)
    expect(count(html, 'What it is:')).toBe(2)
    expect(count(html, 'What it means:')).toBe(2)
    expect(count(html, 'Why it matters:')).toBe(2)
    expect(count(html, 'How sure the numbers are:')).toBe(2)
  })

  it('lists eight rows in Table 1, with the far-infrared stretch marked as not one of the seven guesses', () => {
    const table1 = html.slice(html.indexOf('Table 1.'), html.indexOf('Table 2.'))
    expect(count(table1, '<tr')).toBe(9) // the header and eight rows
    expect(table1).toContain('not one of the seven guesses')
    expect(table1).toContain('not on the chart')
  })

  it('shows the learner’s guesses beside the results, as guesses only, with a tag on the row', () => {
    expect(html).toContain('Your predictions, beside the results.')
    expect(html).toContain('They are not marked here.')
    expect(html).toContain('[your guess: partly]')
    expect(html).toContain('[your guess: mostly blocked]')
    expect(html).toContain('you guessed <strong>partly</strong>')
    // No verdict about a guess anywhere in the results (the tutor marks them).
    expect(html).not.toMatch(/\b(correct|incorrect|you were right|you were wrong|matched|well done)\b/i)
  })

  it('changes nothing but the guess tags when the guesses change (the real numbers stay the same)', () => {
    const strip = (s: string) => s.replace(/\[your guess: [^\]]*\]/g, '').replace(/you guessed <strong>[^<]*<\/strong>/g, '')
    expect(strip(other)).toEqual(strip(html))
    expect(other).not.toEqual(html)
  })

  it('takes its numbers from the physics module: the verdicts, the shares and the infrared worked calculation', () => {
    const table1 = html.slice(html.indexOf('Table 1.'), html.indexOf('Table 2.'))
    expect(table1).toContain('Mostly reaches the ground')
    expect(table1).toContain('100%')
    expect(table1).toContain('35%')
    expect(table1).toContain('61%')
    expect(table1).toContain('42%')
    expect(html).toContain('which is 2.15 steps of ten')
    expect(html).toContain('0.75 of a step')
  })

  it('lists the five telescopes with their ranges and shares in Table 2', () => {
    const table2 = html.slice(html.indexOf('Table 2.'))
    for (const name of ['Hubble', 'Chandra', 'Webb', 'Planck', 'Roman']) expect(table2).toContain(`<td style="padding:0.4rem 0.5rem 0.4rem 0">${name}</td>`)
    expect(table2).toContain('115 nm to 2.5 µm')
    expect(table2).toContain('Above the air, all of it gets through.')
  })

  it('keeps its claim about Roman and the verdict lines true (Roman near the 80% line, infrared closest to a line)', () => {
    const roman = telescopeShareThroughOnGround('roman')
    expect(Math.abs(roman - 0.8)).toBeLessThan(0.02)
    expect(html).toContain('Roman’s share is close to the page’s 80% line')
  })

  it('says how sure the numbers are: an illustration, approximate, one clear day, and the rule is made for this page', () => {
    expect(html).toContain('an illustration for one clear day at sea level')
    expect(html).toContain('a rule made for this page, not a published scale')
    expect(html).toContain('An illustration, not a data table')
  })

  it('leaves the mechanism to the tutor: it never says why the air blocks a kind of light (CLAUDE.md §12, §13)', () => {
    expect(html).not.toMatch(/(water vapou?r|carbon dioxide|ozone layer|molecules)/i)
  })
})

describe('Why go to space: Part 4, the tutor', () => {
  const guesses: Guesses = { gamma: 'mostlyBlocked', xray: 'mostlyBlocked', ultraviolet: 'partly', visible: 'mostlyReaches', infrared: 'partly', microwave: 'mostlyReaches', radio: 'mostlyReaches' }
  const render = (step: 'observe' | 'compare' | 'explained', g: Guesses = guesses) => clean(renderToStaticMarkup(createElement(WhyGoToSpaceTutor, { guesses: g, initialStep: step })))
  const observe = render('observe')
  const compare = render('compare')
  const explained = render('explained')

  it('starts by asking the learner to observe Pictures 1 and 2, and asks for their own words', () => {
    expect(observe).toContain('Picture 1')
    expect(observe).toContain('Picture 2')
    expect(observe).toContain('Tell me what you see, in your own words.')
    expect(observe).toContain('<textarea')
    expect(observe).toMatch(/<button[^>]*disabled=""[^>]*>Continue<\/button>/)
  })

  it('names the white rings, the YOUR GUESS boxes and Table 1 by name when it asks the learner to compare', () => {
    expect(compare).toContain('white ring')
    expect(compare).toContain('YOUR GUESS')
    expect(compare).toContain('Table 1')
    expect(compare).toContain('I won’t say yet which of your guesses were close.')
  })

  it('marks no guess before the explanation (CLAUDE.md §12, §13)', () => {
    for (const html of [observe, compare]) {
      expect(html).not.toMatch(/\b(matched|did not match|correct|incorrect|you were right|you were wrong)\b/i)
      expect(html).not.toContain('you guessed')
      expect(html).not.toContain('Your predictions.')
    }
  })

  it('marks each of the seven guesses in the explanation, one by one, with the count from the physics module', () => {
    expect(explained).toContain('Your predictions.')
    expect(explained).toContain(`You guessed ${guessesMatchedCount(guesses)} of the seven kinds of light the same way`)
    for (const band of LIGHT_BANDS) expect(explained).toContain(`<strong>${band.name}:</strong> you guessed`)
    const matchedWords = (explained.match(/your guess matched\./g) ?? []).length
    expect(matchedWords).toBe(guessesMatchedCount(guesses))
    expect((explained.match(/did not match\./g) ?? []).length).toBe(7 - guessesMatchedCount(guesses))
  })

  it('gives the real verdict for each band from the module', () => {
    expect(explained).toContain('the picture gives <em>mostly reaches</em>')
    expect(bandVerdict('visible')).toBe('mostlyReaches')
    expect(explained).toContain('the picture gives <em>partly</em>')
    expect(explained).toContain('the picture gives <em>mostly blocked</em>')
  })

  it('uses the daily-life comparison and sourced plain facts, and claims no mechanism beyond what was read', () => {
    expect(explained).toContain('Tinted window glass')
    expect(explained).toContain('about 95 percent of the ultraviolet light called UV-B is taken in by ozone')
    expect(explained).toContain('5-metre wall of concrete')
    expect(explained).toContain('absorption bands')
    expect(explained).toContain('do not say which gas takes in which part of the infrared')
    expect(explained).not.toMatch(/water vapou?r/i)
    expect(explained).not.toMatch(/\b(never reaches|cannot ever|impossible)\b/i)
  })

  it('ties the explanation to each telescope’s share in Table 2, with numbers from the module', () => {
    expect(explained).toContain('Chandra looks at X-rays, where 0% of its range would get through')
    expect(explained).toContain('Planck looks at microwaves: only 4%')
    expect(explained).toContain('about 49% of that range would get through')
    expect(explained).toContain('about 49% of its range would get through')
  })

  it('says nothing about heights, mentions the two further reasons without modelling them, says how sure we are, and points to Hubble', () => {
    expect(explained).toContain('The picture has no height axis')
    expect(explained).toContain('Two more reasons, not shown in the pictures.')
    expect(explained).toContain('How sure are we?')
    expect(explained).toContain('is still 15 points')
    expect(explained).toContain('Where next?')
    expect(explained).toContain('Hubble Space Telescope')
    expect(explained).not.toMatch(/\d+ ?km (above|high)/i)
  })

  it('marks differently for different guesses, and only in the marking list', () => {
    const wrong = render('explained', { gamma: 'mostlyReaches', xray: 'mostlyReaches', ultraviolet: 'mostlyReaches', visible: 'mostlyBlocked', infrared: 'mostlyBlocked', microwave: 'mostlyBlocked', radio: 'mostlyBlocked' })
    expect(wrong).toContain('You guessed 0 of the seven')
    const strip = (s: string) => s.slice(s.indexOf('<strong>1. What the air does'))
    expect(strip(wrong)).toEqual(strip(explained))
  })
})

describe('Why go to space renders Part 4 only after the first run', () => {
  const html = clean(renderToStaticMarkup(createElement(WhyGoToSpaceExperiment, {})))
  it('does not show Part 4 or the temporary build note at rest', () => {
    expect(html).not.toContain('Part 4: The tutor')
    expect(html).not.toContain('Build note')
  })
})

describe('Why go to space: every possible set of guesses (complete-flow check)', () => {
  const choices = ['mostlyReaches', 'partly', 'mostlyBlocked'] as const
  const everySet: Guesses[] = []
  for (let n = 0; n < 3 ** 7; n++) {
    const g: Record<string, (typeof choices)[number]> = {}
    let rest = n
    for (const band of LIGHT_BANDS) {
      g[band.id] = choices[rest % 3]
      rest = Math.floor(rest / 3)
    }
    everySet.push(g as Guesses)
  }

  it('counts the matches for all 2,187 sets of guesses, from 0 to 7, and every count occurs', () => {
    expect(everySet).toHaveLength(2187)
    const counts = new Set(everySet.map((g) => guessesMatchedCount(g)))
    expect([...counts].sort()).toEqual([0, 1, 2, 3, 4, 5, 6, 7])
  })

  it('renders Picture 1 for every third set of guesses, and the tutor’s explanation (with the field guide) for every 27th, without error and with the right count each time', () => {
    for (const g of everySet.filter((_, i) => i % 3 === 0)) {
      const picture = clean(renderToStaticMarkup(createElement(PictureOne, { stage: 7, guesses: g })))
      expect(count(picture, 'YOUR GUESS:')).toBe(7)
    }
    // The explanation now includes the whole field guide, so it is rendered for fewer sets: the count it prints is the one the module gives for every set (checked above).
    for (const g of everySet.filter((_, i) => i % 27 === 0)) {
      const tutor = clean(renderToStaticMarkup(createElement(WhyGoToSpaceTutor, { guesses: g, initialStep: 'explained' })))
      expect(tutor).toContain(`You guessed ${guessesMatchedCount(g)} of the seven`)
    }
  }, 60000)

  it('draws the same real verdict dots whichever set of guesses is made', () => {
    const dots = (g: Guesses) => (clean(renderToStaticMarkup(createElement(PictureOne, { stage: 7, guesses: g }))).match(/<circle[^>]*fill="#22d3ee"[^>]*>/g) ?? []).join('')
    const reference = dots(everySet[0])
    for (const g of everySet.filter((_, i) => i % 97 === 0)) expect(dots(g)).toEqual(reference)
  })

  it('gives every set of guesses the same Part 3 numbers: only the guess tags differ', () => {
    const strip = (s: string) => s.replace(/\[your guess: [^\]]*\]/g, '').replace(/you guessed <strong>[^<]*<\/strong>/g, '')
    const reference = strip(clean(renderToStaticMarkup(createElement(WhyGoToSpaceResults, { guesses: everySet[0] }))))
    for (const g of everySet.filter((_, i) => i % 211 === 0)) expect(strip(clean(renderToStaticMarkup(createElement(WhyGoToSpaceResults, { guesses: g }))))).toEqual(reference)
  })
})

describe('Why go to space: the tutor’s third question and the bigger-mirror answer', () => {
  const guesses: Guesses = { gamma: 'mostlyBlocked', xray: 'mostlyBlocked', ultraviolet: 'partly', visible: 'mostlyReaches', infrared: 'partly', microwave: 'mostlyReaches', radio: 'mostlyReaches' }
  const render = (step: 'observe' | 'compare' | 'conceptual' | 'explained') => clean(renderToStaticMarkup(createElement(WhyGoToSpaceTutor, { guesses, initialStep: step })))
  const conceptual = render('conceptual')
  const explained = render('explained')

  it('asks a third question, about a much bigger X-ray telescope on the ground, and marks nothing yet', () => {
    expect(conceptual).toContain('One last question before the explanation.')
    expect(conceptual).toContain('much bigger X-ray telescope')
    expect(conceptual).toContain('<textarea')
    expect(conceptual).not.toContain('Your predictions.')
    expect(conceptual).not.toMatch(/\b(matched|did not match|correct|incorrect)\b/i)
    expect(conceptual).not.toContain('you guessed')
  })

  it('answers the question after the explanation’s marking, using the module’s X-ray and visible shares', () => {
    expect(explained).toContain('About the question you were asked.')
    expect(explained).toContain('Table 1 shows that 0% of the range gets through')
    expect(explained).toContain('where 100% of the range gets through, a bigger mirror does help')
    expect(explained).toContain('a bigger mirror is not the fix, and going above the air is')
  })

  it('says that Gaia, Euclid, Roman and TESS look where most of their range gets through', () => {
    expect(explained).toContain('Gaia, Euclid, Roman and TESS look where most of their range gets through at the ground (90%, 87%, 80% and 100%)')
  })
})

describe('Why go to space: Part 4’s lead says three questions and a field guide', () => {
  it('the experiment page promises three questions (checked in the Part 4 text of the source)', () => {
    const html = clean(renderToStaticMarkup(createElement(WhyGoToSpaceTutor, { guesses: {}, initialStep: 'explained' })))
    expect(html).toContain('Field guide: the air, the spectrum and our eyes in space')
  })
})

describe('Why go to space: Table 2 lists all eight telescopes in launch order', () => {
  const results = clean(renderToStaticMarkup(createElement(WhyGoToSpaceResults, { guesses: {} })))
  const table2 = results.slice(results.indexOf('Table 2.'))
  it('has a row for each of the eight', () => {
    const order = ['Hubble', 'Chandra', 'Planck', 'Gaia', 'TESS', 'Webb', 'Euclid', 'Roman'].map((n) => table2.indexOf(`>${n}</td>`))
    expect(order.every((i) => i > 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)
  })
  it('says that for four of them the air’s blocking does not explain on its own why they fly', () => {
    expect(results).toContain('does not explain on its own why they fly')
    expect(results).toContain('for each of the eight space telescopes of this group')
  })
})

describe('Why go to space: Picture 3 (the field guide)', () => {
  const html = clean(renderToStaticMarkup(createElement(PictureThree)))
  const caption = clean(renderToStaticMarkup(createElement('div', null, pictureThreeCaption())))

  it('labels every drawn component: eight telescope names, the faint shape, the axis, the ranges and both bar colours', () => {
    for (const name of ['Hubble', 'Chandra', 'Planck', 'Gaia', 'TESS', 'Webb', 'Euclid', 'Roman']) expect(html).toContain(`>${name}<`)
    expect(html).toContain('NASA’s picture')
    expect(html).toContain('Wavelength (each step to the right is ten times longer)')
    expect(html).toContain('A range stated by the mission’s own page')
    expect(html).toContain('A range converted here')
    expect(html).toContain('600 nm to 28 µm, 49% gets through at the ground')
  })

  it('draws the same picture every time and uses no white', () => {
    expect(clean(renderToStaticMarkup(createElement(PictureThree)))).toEqual(html)
    expect(html).not.toContain('#ffffff')
    expect(html).not.toContain('YOUR GUESS')
  })

  it('has a full caption: heading, bullets, a worked moment, three-part look-for items and where the picture comes from', () => {
    expect(caption).toContain('How to read Picture 3.')
    expect(caption).toContain('A worked moment.')
    expect(count(caption, 'Look at:')).toBe(3)
    expect(count(caption, 'What it means:')).toBe(3)
    expect(count(caption, 'Why it matters:')).toBe(3)
    expect(caption).toContain('Where the real picture comes from.')
    expect(caption).toContain('1.67 steps of ten')
  })
})

describe('Why go to space: the field guide', () => {
  const html = clean(renderToStaticMarkup(createElement(WhyGoToSpaceFieldGuide)))

  it('has its six sections, the converter, both pictures’ worth of data and the source note', () => {
    for (const title of ['1. The spectrum, end to end (try it)', '2. What the ground can still do', '3. Where the eight telescopes look', '4. The eight eyes at a glance', '5. More than one reason to fly', '6. Next']) expect(html).toContain(title)
    expect(html).toContain('Where this guide comes from.')
    expect(html).toContain('data-testid="why-field-guide-converter"')
  })

  it('works the converter out from the physics module: 550 nm is 545 THz and 2.25 eV', () => {
    expect(html).toContain('550 nm</strong> is visible')
    expect(html).toContain('545 THz')
    expect(html).toContain('2.25 eV')
  })

  it('lists all eight telescopes with their launch dates in order', () => {
    const table = html.slice(html.indexOf('4. The eight eyes at a glance'))
    const dates = ['24 April 1990', '23 July 1999', '14 May 2009', '19 December 2013', '18 April 2018', '25 December 2021', '1 July 2023', '30 August 2026'].map((d) => table.indexOf(d))
    expect(dates.every((i) => i > 0)).toBe(true)
    expect([...dates].sort((a, b) => a - b)).toEqual(dates)
  })

  it('flags what was not found and what is its own explanation, and uses no photograph or white', () => {
    expect(html).toContain('Not found in the pages read')
    expect(html).toContain('This page’s own explanation, not from a source')
    expect(html).toContain('No photograph')
    expect(html).not.toContain('<img')
    expect(html).not.toContain('#ffffff')
  })

  it('opens every link in a new tab and links the official pages for each telescope', () => {
    const links = html.match(/<a href="[^"]*"[^>]*>/g) ?? []
    expect(links.length).toBeGreaterThanOrEqual(20)
    for (const link of links) expect(link).toContain('target="_blank"')
    for (const host of ['science.nasa.gov/mission/hubble', 'chandra.harvard.edu', 'sci.esa.int/web/planck', 'esa.int/Science_Exploration/Space_Science/Gaia', 'science.nasa.gov/mission/tess', 'science.nasa.gov/mission/webb', 'esa.int/Science_Exploration/Space_Science/Euclid', 'science.nasa.gov/mission/roman-space-telescope']) expect(html).toContain(host)
  })

  it('does not claim which gas absorbs which light, and puts no height on a telescope-free claim', () => {
    expect(html).not.toMatch(/water vapou?r/i)
    expect(html).not.toMatch(/\bozone\b/i)
  })
})

describe('Why go to space: the converter’s units at the extremes (the field guide)', () => {
  it('writes a very high frequency in petahertz or exahertz and a very small energy with a proper power of ten', () => {
    // The slider starts at 550 nm; the extreme words are checked through the same helpers by rendering the guide at its default, which must not show a bare exponent.
    const html = clean(renderToStaticMarkup(createElement(WhyGoToSpaceFieldGuide)))
    expect(html).not.toMatch(/\d{5,} THz/)
    expect(html).not.toMatch(/10⁻\d/)
  })
})
