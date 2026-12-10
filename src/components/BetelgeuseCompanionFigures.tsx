import type { CSSProperties } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 12, re-audit (2026-12-10): the introduction's picture. Draft wording: docs/audit/cosmic-horizons/12-reaudit-draft-wording.md, section 4,
// Picture A (owner approved). The caption describes what is visible in the file as saved (opened and looked at, 2026-12-10) and ESA/Hubble's own description. Credit
// and terms as read on ESA/Hubble's usage page (2026-12-10, through a helper): released under Creative Commons Attribution 4.0 International, with the credit clear
// and unaltered. The image page itself states no licence beyond its link to that page. Pictures of the 1996 Hubble image and ESO's SPHERE image come later, in the
// field guide after the tutor, because they would give away Prediction 1 and bear on Prediction 2 (§12).

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' }

export function WakeArtistsConceptFigure() {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/cosmic-horizons-12/betelgeuse-wake-artists-concept-opo2602.jpg`}
        alt="An illustration. A small round, mottled orange star sits in the middle of a huge, soft orange haze. A tiny bright dot lies just below the star, and from it a dark red curved band sweeps round to the right, widening as it goes. The words Artist's Concept are in the lower right corner."
        width={1280}
        height={720}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>An artist’s idea of Betelgeuse and its companion.</strong> This is an illustration, not a photograph. Nobody has taken a picture like this.
        <br />
        <em>
          Credit: NASA, ESA, E. Wheatley (STScI); science: A. Dupree (CfA), from ESA/Hubble (
          <ExternalLink href="https://esahubble.org/images/opo2602/">esahubble.org</ExternalLink>
          ), 5 January 2026, shown unaltered. ESA/Hubble releases its images under a Creative Commons Attribution 4.0 licence (
          <ExternalLink href="https://esahubble.org/copyright/">esahubble.org/copyright</ExternalLink>).
        </em>
        <br />
        <strong>How to read this picture.</strong>
        <br />
        &bull; <strong>The ball in the middle</strong> is Betelgeuse, drawn with a mottled surface. No telescope can show a star’s surface this sharply.
        <br />
        &bull; <strong>The wide orange haze round it</strong> is the star’s extended outer atmosphere: a thin, huge cloud of gas that reaches far beyond the star’s surface.
        <br />
        &bull; <strong>The tiny bright dot below the star</strong> is the companion. ESA/Hubble says it is “not to scale”: it would be a pinprick next to Betelgeuse, which is hundreds of times larger. Its distance from the star is to scale compared with the star’s width.
        <br />
        &bull; <strong>The dark red curve</strong> is the wake, a trail of denser gas that astronomers think the companion stirs up as it moves through the star’s atmosphere. It starts thin at the companion and widens as it spreads out. The words “Artist’s Concept” are printed in the corner.
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the tiny dot and the dark curve that starts at it. <strong>What it means:</strong> a small star circling very close to a giant one would drag a trail of gas behind it, a little as a boat leaves a wake on water. <strong>Why it
        matters:</strong> a wake like this is one of the signs astronomers have looked for, because the companion itself is almost too faint to see in the star’s glare.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> nothing. <em>Calculated here:</em> nothing. <em>Imagined:</em> the whole picture is an artist’s idea, made at the Space Telescope Science Institute for NASA and ESA to show the result of a 2026 study led by Andrea Dupree. It carries no number and shows no measurement.
      </figcaption>
    </figure>
  )
}
