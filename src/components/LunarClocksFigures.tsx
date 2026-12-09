import type { CSSProperties } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 10, re-audit (2026-12-09): the introduction's picture. Draft wording: docs/audit/cosmic-horizons/10-reaudit-draft-wording.md, B
// (owner's "all defaults"). The caption describes only what is visible in the file as saved (opened and looked at, 2026-12-09). Credit and terms as read on
// NASA's image page and NASA's Media Usage Guidelines (2026-12-09): NASA content generally is not subject to copyright in the United States and may be used for
// educational or informational purposes, with NASA acknowledged as the source.

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' }

export function HelloMoonFigure() {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/cosmic-horizons-10/hello-moon-artemis-ii-art002e004411.jpg`}
        alt="A photograph in black space. The white metal body of a spacecraft fills the left side, with a dark solar panel across its lower left. A small, bright, round Moon sits alone in the dark near the centre right."
        width={1920}
        height={1440}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>The Moon seen from the Orion spacecraft on its way there, 3 April 2026.</strong>
        <br />
        <em>
          Credit: NASA (JSC), “Hello, Moon”, image art002e004411 (
          <ExternalLink href="https://www.nasa.gov/image-detail/amf-art002e004411/">nasa.gov</ExternalLink>
          ), shown unaltered. NASA’s Media Usage Guidelines allow educational use of NASA images when NASA is acknowledged as the source.
        </em>
        <br />
        <strong>How to read this picture.</strong> A photograph taken on 3 April 2026, on the second day of the Artemis II flight, by a camera on the tip of one of the Orion spacecraft’s solar panels.
        <br />
        &bull; <strong>The white shape on the left</strong> is the body of the spacecraft.
        <br />
        &bull; <strong>The dark panel at the lower left</strong> is one of its solar panels.
        <br />
        &bull; <strong>The small bright disc in the dark</strong> is the Moon.
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the small bright disc. <strong>What it means:</strong> this is the Moon on the second day of the flight, still only a small disc in the picture. <strong>Why it
        matters:</strong> a place that people now fly to is a place that will need clocks for navigation and for talking to the Earth, and the questions below are about those clocks.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a real photograph taken by NASA’s Artemis II mission. <em>Calculated here:</em> nothing. <em>Imagined:</em> nothing. It shows no
        clock and no time result.
      </figcaption>
    </figure>
  )
}
