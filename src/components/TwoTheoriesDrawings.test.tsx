import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { CabinDrawing, ChaseDrawing, SheetDrawing, TRAIN_SPEED_KMH, TrainDrawing } from './TwoTheoriesDrawings'
import { CHASER_FRACTION_OF_C, chaseArrowsFor } from '../physics/twoTheoriesDrawings'

// Render checks only (no browser): every part is labelled on the drawing, each caption has its three-part look-for and its source line, the two light arrows are equal, and
// nothing is white (white is only the learner's guess).
const render = (component: () => React.JSX.Element) => renderToStaticMarkup(createElement(component)).replace(/&#x27;/g, "'").replace(/<!-- -->/g, '')
const DRAWINGS = { train: TrainDrawing, chase: ChaseDrawing, cabin: CabinDrawing, sheet: SheetDrawing }

describe('The two-minute map drawings', () => {
  it('every drawing has a caption with one three-part look-for, "How to read this drawing." and a source line that says nothing is measured', () => {
    for (const [name, component] of Object.entries(DRAWINGS)) {
      const html = render(component)
      expect(html, name).toContain('How to read this drawing.')
      expect((html.match(/Look at:/g) ?? []).length, name).toBe(1)
      expect((html.match(/What it means:/g) ?? []).length, name).toBe(1)
      expect((html.match(/Why it matters:/g) ?? []).length, name).toBe(1)
      expect(html, name).toContain('Where this picture comes from.')
      expect(html, name).toContain('Imagined for illustration.')
      expect(html, name).toContain('Measured:')
      expect(html, name).toContain('role="img"')
      expect(html, name).toContain('aria-label=')
      expect(html, name).not.toContain('NaN')
      expect(html, name).not.toContain('undefined')
      expect(html, name).not.toMatch(/#fff(fff)?\b/i)
      expect(html, name).not.toMatch(/fill="white"|stroke="white"/)
    }
  })

  it('the train: labelled, at the guide\'s own 200 km/h, with the coffee falling straight down', () => {
    expect(TRAIN_SPEED_KMH).toBe(200)
    const html = render(TrainDrawing)
    for (const text of ['The smooth train', 'train at a steady 200 km/h', 'inside the carriage: curtains drawn', 'the coffee falls straight down', 'pot', 'cup', 'smooth, level track']) expect(html).toContain(text)
    expect(html).toContain('It pours exactly as it would in a parked train.')
    // the stream is a vertical line: both ends at one x
    const stream = html.match(/<line x1="352" y1="130" x2="352" y2="176"/)
    expect(stream).not.toBeNull()
  })

  it('the chase: labelled; the two light arrows end at the same point; the chaser\'s arrow is half as long; the wrong answer is not drawn', () => {
    const html = render(ChaseDrawing)
    for (const text of ['The chase', 'A. A lamp at rest', 'B. You chase the beam at half the speed of light', 'lamp', 'you', 'light: c', 'you: 0.5 c', 'the beam, as you measure it: still c', 'same length']) expect(html).toContain(text)
    const a = chaseArrowsFor(CHASER_FRACTION_OF_C)
    const startX = 120
    const lightEnd = startX + a.lightAtRest * 400
    const chaserEnd = startX + a.chaser * 400
    // the amber arrows' tips: row A at y=110 and the measured beam at y=262 are at the same x
    expect(html).toContain(`points="${lightEnd},110 `)
    expect(html).toContain(`points="${lightEnd},262 `)
    expect(html).toContain(`points="${chaserEnd},226 `)
    expect(chaserEnd - startX).toBe((lightEnd - startX) / 2)
    // the tempting wrong answer is not written anywhere on the drawing or its caption
    for (const wrong of ['c − 0.5 c', 'c - 0.5 c', '0.5 c?', 'half as fast', 'slower than c']) expect(html).not.toContain(wrong)
  })

  it('the chase caption says what the equal arrows mean without giving the sum', () => {
    const html = render(ChaseDrawing)
    expect(html).toContain('they are exactly the same length')
    expect(html).toContain('the odd fact that makes time and space give')
    expect(html).toContain('half the speed of light')
  })

  it('the cabin: both people float, both cabins and the planet are labelled', () => {
    const html = render(CabinDrawing)
    for (const text of ['The sealed cabin', 'A lift falling near a planet', 'A ship coasting, engine off', 'planet', 'far from any planet', 'falling']) expect(html).toContain(text)
    expect((html.match(/>floating</g) ?? []).length).toBe(2)
    expect(html).toMatch(/<text[^>]*>planet<\/text>/) // the planet's own label on the drawing, not the word in the caption
    expect(html).toContain('>falling<')
    expect(html).toContain('from inside a small, sealed cabin, nothing you could do would tell them apart')
    expect(html).not.toContain('gravity cannot simply be a pull') // a conclusion the approved caption did not draw
  })

  it('the sheet: labelled, with the ball at the middle of the dip and the guide\'s own caveat about space and time', () => {
    const html = render(SheetDrawing)
    for (const text of ['The rubber sheet', 'heavy ball (a planet or star)', 'marble following the curve', 'the dip: space, curved by the ball']) expect(html).toContain(text)
    expect(html).toContain('It helps, but it only shows the curving of space, not of time.')
    // the ball sits at the middle of the sheet (x = 380), where the dip is deepest
    expect(html).toMatch(/<circle cx="380" cy="[\d.]+" r="22"/)
    expect(html).toContain('matter tells spacetime how to curve, and spacetime tells matter how to move')
  })

  it('the grid of the sheet is symmetric about the ball: the first and last points of the middle row dip the same', () => {
    const html = render(SheetDrawing)
    const rows = [...html.matchAll(/<polyline points="([^"]+)" fill="none" stroke="#60a5fa" stroke-width="1" stroke-opacity="0.55"><\/polyline>/g)].map((m) => m[1].split(' ').map((p) => p.split(',').map(Number)))
    const row = rows[0]
    expect(row.length).toBe(41)
    expect(row[0][1]).toBeCloseTo(row[40][1], 6)
    expect(row[20][1]).toBeGreaterThan(row[0][1]) // deeper in the middle (larger y is lower on the page)
  })

  it('is deterministic', () => {
    for (const component of Object.values(DRAWINGS)) expect(render(component)).toBe(render(component))
  })

  it('every label lies inside its own picture, so none is clipped', () => {
    for (const [name, component] of Object.entries(DRAWINGS)) {
      const html = render(component)
      const view = html.match(/viewBox="0 0 (\d+) (\d+)"/)
      expect(view, name).not.toBeNull()
      const [width, height] = [Number(view![1]), Number(view![2])]
      const texts = [...html.matchAll(/<text x="([\d.-]+)" y="([\d.-]+)"/g)].map((m) => [Number(m[1]), Number(m[2])])
      expect(texts.length, name).toBeGreaterThan(3)
      for (const [x, y] of texts) {
        expect(x, `${name}: a label at x=${x}`).toBeGreaterThanOrEqual(0)
        expect(x, `${name}: a label at x=${x}`).toBeLessThanOrEqual(width)
        expect(y, `${name}: a label at y=${y}`).toBeGreaterThan(0)
        expect(y, `${name}: a label at y=${y}`).toBeLessThanOrEqual(height - 2)
      }
    }
  })
})
