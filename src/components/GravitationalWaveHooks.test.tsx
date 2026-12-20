import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { ChirpHook, EnergyLossHook, RealEventsHook, RedshiftHook, RipplesHook, TriangulationHook } from './GravitationalWaveHooks'

const HOOKS = [
  ['ripples-hook', RipplesHook],
  ['chirp-hook', ChirpHook],
  ['energy-loss-hook', EnergyLossHook],
  ['real-events-hook', RealEventsHook],
  ['redshift-hook', RedshiftHook],
  ['triangulation-hook', TriangulationHook],
] as const

describe('Gravitational Waves opening hooks (chapters 1 to 6)', () => {
  it.each(HOOKS)('%s is a boxed callout with a title and a dated source line', (id, Hook) => {
    const html = renderToStaticMarkup(createElement(Hook))
    expect(html).toContain(`data-testid="${id}"`)
    expect(html).toContain('Where these facts come from:')
    expect(html).toContain('As of December 2026.')
    expect(html).toContain('5px solid #d97706')
  })

  it('does not give away a chapter prediction (CLAUDE.md §12)', () => {
    const text = (el: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(el).replace(/data-testid="[^"]*"/, '').toLowerCase()
    expect(text(createElement(ChirpHook))).not.toContain('hz')
    expect(text(createElement(ChirpHook))).not.toContain('increases')
    expect(text(createElement(RealEventsHook))).not.toContain('solar masses')
    expect(text(createElement(RedshiftHook))).not.toContain('siren')
    expect(text(createElement(TriangulationHook))).not.toContain('milliseconds')
  })
})
