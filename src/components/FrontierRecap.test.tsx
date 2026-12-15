import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { FrontierRecap } from './FrontierRecap'

// Render checks only (no browser): the dates of the Frontier recap and of the Evidence and Imagination group's overview sentence, brought to December 2026 at the end of Step 7
// (docs/audit/closing-step-7-draft-wording.md). They do not check how the page looks.
const clean = (html: string) => html.replace(/<!-- -->/g, '')

describe('Frontier recap dates (closing step of Step 7, 13 December 2026)', () => {
  const html = clean(renderToStaticMarkup(createElement(FrontierRecap)))

  it('says everything is "as of December 2026" in its opening paragraph and again in section 4, and never "as of November 2026"', () => {
    expect((html.match(/as of\s*December 2026/g) ?? []).length).toBe(2)
    expect(html).not.toMatch(/as of\s*November 2026/)
  })

  it('still says the experiments’ own pages carry their own month, which is true of the pages not yet re-audited', () => {
    expect(html).toContain('“as of October”, “November” or “December 2026”')
  })
})

describe('Evidence and Imagination group overview (closing step of Step 7)', () => {
  const app = readFileSync('src/App.tsx', 'utf8')
  const start = app.indexOf("'Evidence and Imagination: What Has Been Tested, What Has Not':\n")
  const overview = app.slice(start, app.indexOf("'Black Holes and Strong Gravity':", start))

  it('says each experiment’s status is "as of December 2026", not October', () => {
    expect(start).toBeGreaterThan(0)
    expect(overview).toContain('how settled its result is, as of December 2026.')
    expect(overview).not.toContain('October 2026')
  })
})
