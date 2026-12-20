import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import {
  BlackHoleHook,
  CurvatureSourceHook,
  CurvedSpacetimeHook,
  EquivalenceHook,
  GpsClocksHook,
  LightBendingHook,
  OrbitHook,
  TidalHook,
  TimeDilationHook,
} from './GravityHooks'

const HOOKS = [
  ['equivalence-hook', EquivalenceHook],
  ['gravity-time-hook', TimeDilationHook],
  ['tidal-hook', TidalHook],
  ['curved-spacetime-hook', CurvedSpacetimeHook],
  ['curvature-source-hook', CurvatureSourceHook],
  ['orbit-hook', OrbitHook],
  ['black-hole-hook', BlackHoleHook],
  ['light-bending-hook', LightBendingHook],
  ['gps-clocks-hook', GpsClocksHook],
] as const

describe('Gravity and Curved Spacetime opening hooks', () => {
  it.each(HOOKS)('%s is a boxed callout with a title and a dated source line', (id, Hook) => {
    const html = renderToStaticMarkup(createElement(Hook))
    expect(html).toContain(`data-testid="${id}"`)
    expect(html).toContain('Where these facts come from:')
    expect(html).toContain('As of December 2026.')
    expect(html).toContain('5px solid #d97706')
  })

  it('does not name the effect a chapter teaches after the run (spec exclusions, CLAUDE.md §12)', () => {
    expect(renderToStaticMarkup(createElement(TidalHook)).replace(/data-testid="[^"]*"/, '').toLowerCase()).not.toContain('tidal')
    expect(renderToStaticMarkup(createElement(OrbitHook)).toLowerCase()).not.toContain('free fall')
    expect(renderToStaticMarkup(createElement(GpsClocksHook))).not.toContain('microseconds')
    expect(renderToStaticMarkup(createElement(LightBendingHook))).not.toContain('1.75')
  })
})
