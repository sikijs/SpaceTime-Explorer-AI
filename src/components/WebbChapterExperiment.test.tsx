import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { WebbChapterExperiment } from './WebbChapterExperiment'
import { micrometreText, PictureGreenLanding, pictureGreenLandingCaption, PictureUltravioletLanding, pictureUltravioletLandingCaption, WebbDiagram, webbDiagramCaption } from './WebbChapterPictures'
import { WebbChapterWordsBox } from './WebbChapterWordsBox'
import { TRIAL_START, WebbChapterPartTwo } from './WebbChapterPartTwo'
import { DrawingLanding, drawingLandingCaption, DrawingWaves, drawingWavesCaption } from './WebbChapterDrawings'
import { WAVELENGTH_CHOICES } from '../physics/webbChapter'

// Render checks only (no browser): Our Eyes in Space, Chapter 6 (Webb), build steps 2 and 3: Picture 2 and the second guess's marks, and build step 2: the introduction, NASA's labelled diagram, "Webb at a glance", "How Webb works", the links, the Words box, Part 1 and Picture 1 with its caption.
const clean = (html: string) => html.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const count = (html: string, text: string) => html.split(text).length - 1
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')

describe('Webb chapter renders at rest', () => {
  const html = clean(renderToStaticMarkup(createElement(WebbChapterExperiment, {})))
  const intro = html.slice(0, html.indexOf('Part 1: Predict, then watch'))
  const introText = text(intro)

  it('has its title, the opening hook (with NASA as its source) and Part 1 with its lead', () => {
    expect(html).toContain('Webb: the Stretched Light')
    expect(html).toContain('data-testid="webb-chapter-hook"')
    expect(html).toContain('Light that changed colour on the way')
    expect(html).toContain('NASA, “NASA Webb Pushes Boundaries of Observable Universe Closer to Big Bang”')
    expect(html).toContain('Part 1: Predict, then watch')
    expect(html).toContain('What we are about to do.')
  })

  it('offers six choices for each prediction, and Run is not yet available', () => {
    for (const choice of WAVELENGTH_CHOICES) {
      expect(count(html, `aria-label="Prediction 1: ${choice.label}"`)).toBe(1)
      expect(count(html, `aria-label="Prediction 2: ${choice.label}"`)).toBe(1)
    }
    expect(html).toMatch(/<button[^>]*disabled[^>]*>Run<\/button>/)
    expect(html).toContain('Answer both predictions above to run the experiment.')
  })

  it('has Start over from the first screen, greyed out, and no "Change prediction"', () => {
    expect(html).toMatch(/<button[^>]*disabled[^>]*>Start over<\/button>/)
    expect(html).not.toContain('Change prediction')
  })

  it('shows NASA’s labelled diagram, unchanged, with the credit as printed and the guidelines linked', () => {
    expect(html).toContain('data-testid="webb-intro-picture"')
    expect(html).toContain('/images/our-eyes-webb/webb-spacecraft-diagram-2400.jpg')
    expect(introText).toContain('Image: STScI, NASA, ESA, CSA')
    expect(introText).toContain('used unchanged')
    expect(html).toContain('https://science.nasa.gov/asset/webb/webb-telescope-spacecraft-diagram/')
    expect(html).toContain('https://www.nasa.gov/nasa-brand-center/images-and-media/')
    for (const label of ['Primary mirror', 'Secondary mirror', 'Integrated Science Instrument Module', 'Sunshield', 'Spacecraft bus', 'Solar panel', 'High gain antenna', 'Star trackers', 'Momentum trim tab']) {
      expect(text(renderToStaticMarkup(webbDiagramCaption()))).toContain(label)
    }
    expect(renderToStaticMarkup(createElement(WebbDiagram))).toContain('alt="NASA')
  })

  it('has "Webb at a glance" with eight rows, a swipe hint and a note on where pages disagree', () => {
    expect(html).toContain('data-testid="webb-intro-detail"')
    for (const row of ['Launched', 'Who runs it', 'The mirror', 'The light it sees', 'The four instruments', 'The sunshield and the cold', 'Where it flies', 'Where it stands']) expect(introText).toContain(row)
    expect(introText).toContain('slide the table sideways')
    expect(introText).toContain('this page shows both and takes no side')
    expect(introText).toContain('No page read says anything about Webb’s funding')
    expect(introText).toContain('0.6 to 28.5 micrometres')
    expect(introText).toContain('28.8')
  })

  it('explains stretched light with a daily-life comparison and a numbered "How Webb works" that follows the labels', () => {
    expect(introText).toContain('What stretched light is.')
    expect(introText).toContain('balloon')
    expect(introText).toContain('this page’s own')
    expect(html).toContain('data-testid="webb-how-it-works"')
    expect(introText).toContain('The primary mirror')
    expect(introText).toContain('The sunshield keeps it cold')
    expect(introText).toContain('The orbit at L2 (not drawn)')
  })

  it('gives no answer before the run: no stretch factor, no arrival wavelength, no Hubble range, no formula', () => {
    for (const forbidden of ['15.44', '8.49', '8,492', '8.492', '1.88', '1,878', '1,877', 'Hubble: 0.1', '(1 + z) ×', 'arrival wavelength =']) {
      expect(html).not.toContain(forbidden)
    }
    expect(html).toContain('It appears here after you press Run')
  })

  it('says in plain words that predictions never change the pictures and which settings do', () => {
    expect(introText).toContain('Your predictions never change the real pictures or tables.')
    expect(introText).toContain('drawn on them in white')
  })

  it('has the neutral links before the run and the answer-giving links only after it', () => {
    expect(introText).toContain('Want to know more?')
    expect(html).toContain('https://science.nasa.gov/asset/webb/what-is-cosmological-redshift/')
    expect(html).toContain('https://www.esa.int/Science_Exploration/Space_Science/What_is_red_shift')
    expect(html).not.toContain('arxiv.org/abs/2505.11263')
    expect(html).not.toContain('hubble-vs-webb')
    expect(count(html, 'target="_blank"')).toBe(count(html, 'rel="noopener noreferrer"'))
  })

  it('has no temporary build note before the run', () => {
    expect(html).not.toContain('Build note')
  })
})

describe('Webb Words and formulas box', () => {
  it('holds back the rule until after the run, and gives it with a worked example after', () => {
    const before = clean(renderToStaticMarkup(createElement(WebbChapterWordsBox, { afterRun: false })))
    const after = clean(renderToStaticMarkup(createElement(WebbChapterWordsBox, { afterRun: true })))
    for (const word of ['Wavelength', 'Nanometre and micrometre', 'Infrared', 'Ultraviolet', 'Redshift', 'Galaxy', 'Cosmic dawn', 'Instrument', 'Sunshield', 'L2', 'Log scale']) expect(before).toContain(word)
    expect(before).not.toContain('(1 + z)')
    expect(before).not.toContain('8,492')
    expect(text(after)).toContain('arrival wavelength = (1 + z) × starting wavelength')
    expect(text(after)).toContain('550 nm × 15.44 = 8,492 nm')
    expect(text(after)).toContain('121.6 nm × 15.44 = 1,877.5 nm')
    expect(text(before)).not.toContain('1,877.5')
    expect(text(after)).toContain('No NASA, ESA or STScI page read states this rule')
    expect(text(after)).toContain('David Jeffery')
  })
})

describe('Webb Picture 1', () => {
  const guess = (id: 'w0_55' | 'w1' | 'w2' | 'w5' | 'w10' | 'w25' | null) => clean(renderToStaticMarkup(createElement(PictureGreenLanding, { guessId: id })))

  it('draws the real marks, the ranges and the arrow, with the numbers from the module', () => {
    const svg = guess(null)
    const t = text(svg)
    expect(t).toContain('Picture 1. Where does green light from the galaxy MoM-z14 land when Webb receives it?')
    expect(t).toContain('Hubble: 0.1 to 2.5 micrometres')
    expect(t).toContain('Webb: 0.6 to 28.5 micrometres')
    expect(t).toContain('MIRI: 5 to 28')
    expect(t).toContain('Every wave is stretched 15.44 times longer (calculated here)')
    expect(t).toContain('8.49 micrometres = 8,492 nm')
    expect(t).toContain('(calculated here)')
    expect(t).toContain('550 nm = 0.55 micrometres')
    expect(t).not.toContain('YOUR GUESS')
  })

  it('draws a white YOUR GUESS box that follows the guess and leaves the real marks where they are', () => {
    const real = (svg: string) => svg.replace(/<g><line x1="[\d.]+" y1="364"[\s\S]*?<\/g>\s*(?=<circle cx="\d+" cy="14)/, '')
    const a = guess('w1')
    const b = guess('w25')
    expect(text(a)).toContain('YOUR GUESS (Prediction 1): about 1 micrometre for green light')
    expect(text(b)).toContain('YOUR GUESS (Prediction 1): about 25 micrometres for green light')
    expect(a).not.toBe(b)
    for (const svg of [a, b]) expect(text(svg)).toContain('It arrives at Webb at')
    expect(real(a).includes('stroke="#22d3ee"')).toBe(real(b).includes('stroke="#22d3ee"'))
    expect(count(a, '#22d3ee')).toBe(count(b, '#22d3ee'))
  })

  it('has a caption that names every element, works the sum, and gives four look-fors in three parts', () => {
    const cap = text(renderToStaticMarkup(pictureGreenLandingCaption()))
    expect(cap).toContain('How to read Picture 1.')
    for (const part of ['The line of numbers', 'The grey bar', 'The violet bars', 'The green dot', 'The cyan diamond', 'The cyan arrow', 'The white arrow and its YOUR GUESS box']) expect(cap).toContain(part)
    expect(cap).toContain('A worked moment.')
    expect(cap).toContain('550 × 15.44 = 8,492 nanometres')
    expect(count(cap, 'Look at')).toBe(4)
    expect(count(cap, 'What it means')).toBe(4)
    expect(count(cap, 'Why it matters')).toBe(4)
    expect(cap).toContain('Where the real picture comes from.')
    expect(cap).toContain('Calculated here:')
    expect(cap).toContain('Chosen by this page:')
    expect(cap).toContain('Imagined:')
    expect(cap).toContain('does not say why one telescope or another did or did not find any galaxy')
    expect(cap).not.toContain('ultraviolet light arrives')
    expect(cap).not.toContain('1.88')
  })

  it('writes micrometres with a sensible number of figures', () => {
    expect(micrometreText(8.492)).toBe('8.49 micrometres')
    expect(micrometreText(0.55)).toBe('0.55 micrometres')
    expect(micrometreText(1)).toBe('1 micrometre')
    expect(micrometreText(25)).toBe('25 micrometres')
  })
})

describe('Webb Picture 2', () => {
  const pic = (id: 'w0_55' | 'w1' | 'w2' | 'w5' | 'w10' | 'w25' | null) => clean(renderToStaticMarkup(createElement(PictureUltravioletLanding, { guessId: id })))

  it('draws panel A (the line) and panel B (the waves) with their own titles and the numbers from the module', () => {
    const t = text(pic(null))
    expect(t).toContain('Picture 2. Where does ultraviolet light from the same galaxy land, and what does the stretch look like?')
    expect(t).toContain('Panel B. The same ultraviolet wave, as it left the galaxy and as it arrives, drawn to one scale')
    expect(t).toContain('Ultraviolet light leaves the galaxy at')
    expect(t).toContain('121.6 nm = 0.1216 micrometres')
    expect(t).toContain('1.88 micrometres = 1,878 nm')
    expect(t).toContain('As it left the galaxy: ultraviolet, 121.6 nm. About 19.7 waves fit in this length.')
    expect(t).toContain('As it arrives at Webb: infrared, 1,877.5 nm (calculated here). Only 1.28 waves fit in the same length.')
    expect(t).toContain('Every wave is stretched 15.44 times longer (calculated here)')
    expect(t).not.toContain('YOUR GUESS')
  })

  it('draws two white marks for the guess, which follow the guess and leave every real mark alone', () => {
    const a = pic('w1')
    const b = pic('w5')
    expect(text(a)).toContain('YOUR GUESS (Prediction 2): about 1 micrometre for ultraviolet light')
    expect(text(a)).toContain('about 1 micrometre for ultraviolet light = 1,000 nm')
    expect(text(b)).toContain('about 5 micrometres for ultraviolet light = 5,000 nm')
    expect(count(a, 'YOUR GUESS (Prediction 2)')).toBe(2)
    expect(a).not.toBe(b)
    // the real violet and cyan marks are the same whatever the guess is
    expect(count(a, '#22d3ee')).toBe(count(b, '#22d3ee'))
    expect(count(a, '#a78bfa')).toBe(count(b, '#a78bfa'))
  })

  it('says so when the guessed wave is longer than the length drawn, and not when it fits', () => {
    expect(text(pic('w5'))).toContain('Your guessed wave is 2.1 times longer than the length shown, so only a small part of one wave is drawn.')
    expect(text(pic('w5'))).toContain('one wave is longer than this length')
    expect(text(pic('w2'))).toContain('1.20 waves of your guessed length fit in the same length.')
    expect(text(pic('w2'))).not.toContain('longer than the length shown')
  })

  it('has a caption that names every element, works the sum, and gives four look-fors in three parts', () => {
    const cap = text(renderToStaticMarkup(pictureUltravioletLandingCaption()))
    expect(cap).toContain('How to read Picture 2.')
    for (const part of ['Panel A: the upper line.', 'The violet dot', 'the cyan diamond', 'the cyan arrow', 'Panel B: the waves.', 'The violet wave', 'The cyan wave', 'The bracket under each wave', 'The white marks']) expect(cap).toContain(part)
    expect(cap).toContain('121.6 × 15.44 = 1,877.5 nanometres')
    expect(cap).toContain('19.74 ÷ 1.28 = 15.44')
    expect(count(cap, 'Look at')).toBe(4)
    expect(count(cap, 'What it means')).toBe(4)
    expect(count(cap, 'Why it matters')).toBe(4)
    expect(cap).toContain('Where the real picture comes from.')
    for (const part of ['Measured and stated by', 'Calculated here:', 'Drawn here:', 'Imagined:']) expect(cap).toContain(part)
    expect(cap).toContain('does not say whether any telescope could or could not find this galaxy')
  })
})

describe('Webb Part 2', () => {
  const part = clean(renderToStaticMarkup(createElement(WebbChapterPartTwo, {})))
  const partText = text(part)

  it('is the pink Part 2 with its lead, which says what changes and what does not (rule 7)', () => {
    expect(part).toContain('data-testid="webb-part-two"')
    expect(part).toContain('#be185d')
    expect(partText).toContain('Part 2: Now try it yourself')
    expect(partText).toContain('What we are about to do.')
    expect(partText).toContain('Your guesses do not change the drawings or any table, but these settings do.')
    expect(partText).toContain('while every setting is on its starting value it says “the same”, so change a setting to see it move')
    expect(partText).toContain('they do not say that any real galaxy is like this')
    expect(partText).not.toContain('what if')
  })

  it('has a redshift slider and a colour slider, with a jump button for every value the pages give', () => {
    expect(part).toContain('aria-label="Galaxy\'s redshift, from 0 to 15"')
    expect(part).toContain('aria-label="Colour of light, from 100 to 800 nanometres, on a log scale"')
    for (const label of ['No stretch (0)', 'MoM-z14 (14.44)', 'JADES-GS-z14-0, NASA and ESA (14.32)', 'JADES-GS-z14-0, later value (14.18)']) expect(partText).toContain(label)
    for (const label of ['The ultraviolet line (121.6 nm)', 'Violet end of visible light (380 nm)', 'Green (550 nm)', 'Red end of visible light (700 nm)']) expect(partText).toContain(label)
  })

  it('starts on green light from MoM-z14, the same as Picture 1, with the readout from the module', () => {
    expect(TRIAL_START.z).toBe(14.44)
    expect(Math.pow(10, TRIAL_START.colourLog)).toBeCloseTo(550, 6)
    expect(partText).toContain('visible light of 550 nm from a galaxy of redshift 14.44 is stretched 15.44 times and arrives at 8.49 micrometres (8,492 nm)')
    expect(partText).toContain('outside the range that NASA states for Hubble (0.1 to 2.5 micrometres) and inside the range for Webb (0.6 to 28.5), under the bar for MIRI')
  })

  it('reads the other trial values from the module', () => {
    const uv = clean(renderToStaticMarkup(createElement(WebbChapterPartTwo, { trial: { z: 14.44, zJump: 'momz14', colourLog: Math.log10(121.6), colourJump: 'lyman' } })))
    expect(text(uv)).toContain('ultraviolet light of 121.6 nm from a galaxy of redshift 14.44 is stretched 15.44 times and arrives at 1.88 micrometres')
    expect(text(uv)).toContain('inside the range that NASA states for Hubble')
    expect(text(uv)).toContain('under the bar for NIRCam, NIRSpec, NIRISS')
    const none = clean(renderToStaticMarkup(createElement(WebbChapterPartTwo, { trial: { z: 0, zJump: 'none', colourLog: Math.log10(550), colourJump: 'green' } })))
    expect(text(none)).toContain('stretched 1.00 times and arrives at 0.55 micrometres')
    expect(text(none)).toContain('under none of the four instruments’ bars')
  })

  it('has both drawings with full captions, in three-part look-fors, and no white guess marks', () => {
    expect(part).toContain('Drawing A. Where does light of your chosen colour land for your chosen redshift?')
    expect(part).toContain('Drawing B. The waves of your chosen colour, as they left and as they arrive')
    expect(part).not.toContain('YOUR GUESS')
    for (const cap of [drawingLandingCaption(), drawingWavesCaption()]) {
      const t = text(renderToStaticMarkup(cap))
      expect(t).toContain('A worked moment.')
      expect(count(t, 'Look at')).toBe(3)
      expect(count(t, 'What it means')).toBe(3)
      expect(count(t, 'Why it matters')).toBe(3)
      expect(t).toContain('Where the real picture comes from.')
      expect(t).toContain('Imagined for the question:')
    }
  })

  it('draws Drawing A and Drawing B from the settings: more stretch moves the diamond, no stretch matches the waves', () => {
    const a1 = clean(renderToStaticMarkup(createElement(DrawingLanding, { z: 5, emittedNm: 550 })))
    const a2 = clean(renderToStaticMarkup(createElement(DrawingLanding, { z: 14.44, emittedNm: 550 })))
    expect(text(a1)).toContain('Every wave is stretched 6.00 times longer')
    expect(text(a2)).toContain('Every wave is stretched 15.44 times longer')
    expect(a1).not.toBe(a2)
    expect(text(a1)).toContain('3.3 micrometres')
    const b0 = text(clean(renderToStaticMarkup(createElement(DrawingWaves, { z: 0, emittedNm: 550 }))))
    expect(b0).toContain('No stretch: the two waves are the same length.')
    const b = text(clean(renderToStaticMarkup(createElement(DrawingWaves, { z: 14.44, emittedNm: 550 }))))
    expect(b).toContain('The lower wave is 15.44 times as long as the upper one (calculated here).')
    expect(b).toContain('About 19.3 waves fit in this length.')
    expect(b).toContain('1.25 waves fit in the same length.')
  })

  it('keeps the real pictures unchanged by the settings: Picture 1 is the same whatever Part 2 holds', () => {
    const p1 = renderToStaticMarkup(createElement(PictureGreenLanding, { guessId: 'w2' }))
    renderToStaticMarkup(createElement(WebbChapterPartTwo, { trial: { z: 3, zJump: null, colourLog: 2.5, colourJump: null } }))
    expect(renderToStaticMarkup(createElement(PictureGreenLanding, { guessId: 'w2' }))).toBe(p1)
  })
})
