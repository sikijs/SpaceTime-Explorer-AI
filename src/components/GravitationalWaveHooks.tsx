import type { ReactNode } from 'react'

// Gravitational Waves 1 to 6, opening hooks (draft wording approved by the owner on 2026-12-20): a boxed callout in the style of Cosmology 1,
// Relativity 1 to 11, Gravity 1 to 9 and Gravitational Waves 7 (title, two paragraphs, a source line). Each hook states real, sourced facts and
// nothing that answers its chapter's prediction (CLAUDE.md §12). The sixth hook's Moon comparison is our own arithmetic, said so in its source line.

function WaveHook({ testId, title, source, children }: { testId: string; title: string; source: string; children: ReactNode }) {
  return (
    <div
      data-testid={testId}
      style={{ borderLeft: '5px solid #d97706', background: 'rgba(217, 119, 6, 0.07)', borderRadius: '0 8px 8px 0', padding: '0.9rem 1.1rem', marginBottom: '1.25rem', color: 'var(--text)' }}
    >
      <p style={{ margin: '0 0 0.5rem', fontSize: '1.125rem', fontWeight: 'bold' }}>{title}</p>
      {children}
      <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>Where these facts come from: {source} As of December 2026.</p>
    </div>
  )
}

const p = { margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.6 } as const

export function RipplesHook() {
  return (
    <WaveHook
      testId="ripples-hook"
      title="A measurement a ten-thousandth of a proton wide"
      source="LIGO&rsquo;s pages &ldquo;What are gravitational waves?&rdquo;, &ldquo;What is LIGO?&rdquo; and the GW150914 press release, and the discovery paper (arXiv 1602.03837)."
    >
      <p style={p}>
        Albert Einstein predicted gravitational waves in 1916. LIGO&rsquo;s two detectors are each shaped like an L, made of two steel tubes 4
        kilometres long. LIGO says a change in length smaller than one ten-thousandth of the diameter of a proton can be detected.
      </p>
      <p style={p}>
        At 09:50:45 UTC on 14 September 2015, both detectors, thousands of kilometres apart, observed the same signal. Can spacetime itself ripple,
        and what would a ripple do? You will guess first.
      </p>
    </WaveHook>
  )
}

export function ChirpHook() {
  return (
    <WaveHook testId="chirp-hook" title="Two-tenths of a second" source="LIGO&rsquo;s &ldquo;Gravitational wave sources&rdquo; page.">
      <p style={p}>
        The first pair of merging black holes that LIGO detected produced a signal just two-tenths of a second long. LIGO can turn such signals into
        sound, so that anyone can listen to the final moments. That sound is called a chirp.
      </p>
      <p style={p}>What would you hear? You will guess how it changes, and whether the heavy pairs and light pairs finish at the same time.</p>
    </WaveHook>
  )
}

export function EnergyLossHook() {
  return (
    <WaveHook
      testId="energy-loss-hook"
      title="Something made that wave"
      source="the LIGO GW150914 press release and LIGO&rsquo;s &ldquo;What is LIGO?&rdquo; page."
    >
      <p style={p}>
        The first gravitational-wave signal LIGO detected came from an event that took place 1.3 billion years ago. Two objects were circling each
        other, and that motion made a wave that crossed space and still shook a detector 4 kilometres long.
      </p>
      <p style={p}>
        A wave carries something away from the thing that makes it. This chapter asks what that does to the two objects&rsquo; orbital energy. You
        will guess first.
      </p>
    </WaveHook>
  )
}

export function RealEventsHook() {
  return (
    <WaveHook
      testId="real-events-hook"
      title="Two detections, two years apart"
      source="the LIGO press releases for GW150914 and GW170817."
    >
      <p style={p}>
        On 14 September 2015, LIGO detected a signal from an event that took place 1.3 billion years ago. On 17 August 2017, at 8:41 a.m. Eastern
        time, it detected another. This time about 70 ground- and space-based observatories followed up to look for it.
      </p>
      <p style={p}>This chapter sets the two events side by side. You will guess how they compare.</p>
    </WaveHook>
  )
}

export function RedshiftHook() {
  return (
    <WaveHook
      testId="redshift-hook"
      title="Doppler, and an expanding universe"
      source="ESA&rsquo;s &ldquo;What is red shift?&rdquo; page (28 April 2003)."
    >
      <p style={p}>
        ESA says the Austrian mathematician Christian Andreas Doppler discovered that the frequency of sound waves changes if the source of the
        sound and the observer are moving relative to each other. And since 1929, when Edwin Hubble found that the Universe is expanding, we have
        known that most other galaxies are moving away from us.
      </p>
      <p style={p}>So many of the sources of gravitational waves must be racing away too. Does that change what a detector hears? You will guess first.</p>
    </WaveHook>
  )
}

export function TriangulationHook() {
  return (
    <WaveHook
      testId="triangulation-hook"
      title="A patch of sky 130 Moons wide"
      source="the LIGO science summary &ldquo;GW170817 and the gamma-ray burst&rdquo; (the paper, arXiv 1710.05832, gives the 28 square degrees). The Moon comparison is our own arithmetic, not from a page."
    >
      <p style={p}>
        When the gravitational waves of GW170817 arrived, three detectors working together narrowed the source down to a patch of sky of 28 square
        degrees, with 90 percent confidence. A full Moon covers about 0.21 square degrees, so that patch is about 130 Moons.
      </p>
      <p style={p}>No single detector can see where a wave comes from. How can three of them point at the sky? You will guess first.</p>
    </WaveHook>
  )
}
