import type { CSSProperties } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 11, re-audit (2026-12-10): the introduction's picture. Draft wording: docs/audit/cosmic-horizons/11-reaudit-draft-wording.md, section 4,
// Picture A (owner approved). The caption describes only what is visible in the file as saved (opened and looked at, 2026-12-10), plus NASA's own description of the
// heat shield (SVS 12992). Credit and terms as read on NASA's image page and NASA's Media Usage Guidelines (2026-12-10, read by a helper): NASA content generally is
// not subject to copyright in the United States and may be used for educational or informational purposes, with NASA acknowledged as the source.

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' }

export function ProbeOnTheGroundFigure() {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/cosmic-horizons-11/psp-clean-room-5D1_9384.jpg`}
        alt="A photograph of a spacecraft in a large white room. A flat dark shield sits on top. Below it is a body wrapped in grey and silver blankets, with a round dish on the right and a round orange mission patch on a silver panel at the front. The spacecraft stands on a white wheeled platform on a grey floor with yellow lines."
        width={1024}
        height={774}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>The Parker Solar Probe on the ground, 6 July 2018.</strong>
        <br />
        <em>
          Credit: NASA/Johns Hopkins APL/Ed Whitman, from NASA’s “Parker Solar Probe Beauty Images” (
          <ExternalLink href="https://svs.gsfc.nasa.gov/12997">svs.gsfc.nasa.gov</ExternalLink>
          ), shown unaltered. NASA’s Media Usage Guidelines (
          <ExternalLink href="https://www.nasa.gov/nasa-brand-center/images-and-media/">nasa.gov</ExternalLink>) allow educational use of NASA images when NASA is acknowledged as the source.
        </em>
        <br />
        <strong>How to read this picture.</strong> A photograph of the spacecraft in a clean room at Astrotech Space Operations in Titusville, Florida, a month before launch and after its heat shield had been fitted.
        <br />
        &bull; <strong>The dark flat shape at the top</strong> is the heat shield. NASA calls it the Thermal Protection System and says it is about eight feet (2.4 metres) across, made of two panels of carbon composite around a thick carbon-foam core, with a white coating on the side that faces the Sun.
        <br />
        &bull; <strong>The grey, silver and black body below it</strong> is the spacecraft itself, wrapped in thermal blankets. The round dish on the right and the round orange mission patch on the silver panel at the front are part of the spacecraft.
        <br />
        &bull; <strong>The white room, the wheeled platform and the yellow floor lines</strong> are the clean room, which is kept free of dust.
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the dark shield, and how it sits above the rest of the spacecraft. <strong>What it means:</strong> the Sun-facing side takes the heat, and the spacecraft’s equipment is behind that shield. <strong>Why it
        matters:</strong> the experiment below is about the clock of a real machine like this one, flown into the strongest sunlight and gravity we have ever sent anything to.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a real photograph, taken by Ed Whitman for Johns Hopkins Applied Physics Laboratory on NASA’s behalf. <em>Calculated here:</em> nothing. <em>Imagined:</em> nothing. It shows no clock and no time result.
      </figcaption>
    </figure>
  )
}
