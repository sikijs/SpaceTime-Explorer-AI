import type { CSSProperties } from 'react'

// Cosmic Horizons, Experiment 14, re-audit (2026-12-11): the introduction's picture. Draft wording: docs/audit/cosmic-horizons/14-reaudit-draft-wording.md, section 4
// (owner's "go ahead", defaults). The caption describes what is visible in the file as saved (opened and looked at, 2026-12-11). Credit line exactly as NASA's page gives it
// (read 2026-12-11). Two corrections to the approved draft, from reading that page: it states no licence, so none is claimed here; and it never says the red ring is
// hydrogen, so the caption says only "glowing red gas". The caption gives no size, age, distance or speed (the page itself gives a speed, so the picture's page is linked
// only after the results: §12).

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' }

export function RemnantEdgeFigure() {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/cosmic-horizons-14/snr-0509-675-hubble-heritage.jpg`}
        alt="A thin, glowing red ring, slightly lopsided, with brighter threads along its upper left edge, on a black background full of white and blue stars. Inside the ring the sky is dark, with ordinary stars. A small red-orange group of stars sits at the lower right."
        width={2000}
        height={960}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>The glowing edge of the remnant, photographed by the Hubble Space Telescope.</strong> The red ring is the outer edge of the cloud thrown out by the explosion, lit
        up where it runs into the thin gas around it. The stars scattered over and around it are ordinary stars, in front of the ring or behind it; they have nothing to do
        with the explosion.
        <br />
        <em>Credit: NASA, ESA, and the Hubble Heritage Team (STScI/AURA). Acknowledgment: J. Hughes (Rutgers University).</em>
        <br />
        <strong>How to read this picture.</strong>
        <br />
        &bull; <strong>The red ring</strong> is the outermost edge of the remnant. <strong>The black space inside it</strong> is not empty of the remnant: its other layers do not show up in this picture.
        <br />
        &bull; <strong>The white and blue dots</strong> are ordinary stars.
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the thin red ring, and at how clean its edge is. <strong>What it means:</strong> the explosion threw out gas that has spread into a ball with a sharp edge. <strong>Why it matters:</strong>{' '}
        this is only the outside. The question of this experiment is about layers inside it, which a picture like this cannot show.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a real Hubble image, with colours chosen for display. <em>Calculated here:</em> nothing.{' '}
        <em>Imagined:</em> nothing. It shows no calcium shells; those come from a different instrument and appear after you have guessed.
      </figcaption>
    </figure>
  )
}
