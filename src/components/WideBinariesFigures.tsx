import type { CSSProperties } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 7, re-audit (2026-12-09): the introduction's picture. Draft wording: docs/audit/cosmic-horizons/07-reaudit-draft-wording.md, B
// (owner's "all defaults"). Credit and licence as read on ESA's page for the picture by the helper agent on 2026-12-09, through a summarising tool; the
// licence line is to be read again on the page by the owner before release. The caption is written for this page.

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' }

export function GaiaSkyFigure() {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/cosmic-horizons-7/gaia-dr4-milky-way-hammer.png`}
        alt="An oval map of the whole sky on a dark background. A bright band of stars runs across the middle, brightest and orangest at the centre, with dark brown dust lanes cutting across it. Two small bright patches, the Magellanic Clouds, lie below the band at the lower right."
        width={2000}
        height={1000}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 720px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>The whole sky, as ESA’s Gaia spacecraft measured it (Gaia Data Release 4, 2 December 2026).</strong>
        <br />
        <em>
          Credit: ESA/Gaia/DPAC (acknowledgements: Sandro Moreira, Andre Moitinho, University of Lisbon, and the Gaia Archive Visualisation Service). Source: ESA, “The Milky Way in
          full colour from Gaia’s Data Release 4 (Hammer projection)” (
          <ExternalLink href="https://www.esa.int/media/about-us/directorates/science/gaia/the-milky-way-in-full-colour-from-gaia-s-data-release-4-hammer-projection">
            esa.int
          </ExternalLink>
          ), 2000 × 1000 pixels, unaltered. ESA gives the licence as CC BY-SA 3.0 IGO or the ESA Standard Licence.
        </em>
        <br />
        <strong>How to read this picture.</strong> The sky is a sphere around us, so to draw all of it on a flat page the picture squashes it into an oval, as a world map does for the Earth.
        <br />
        &bull; <strong>The bright band across the middle</strong> is the disc of our own Galaxy, seen from the inside. We live in that disc, so it circles the whole sky.
        <br />
        &bull; <strong>The brightest, orange-tinted patch</strong> at the centre of the band is the direction of the middle of the Galaxy, where the stars are most crowded.
        <br />
        &bull; <strong>The dark brown lanes</strong> cutting across the band are clouds of dust that hide the stars behind them. (That the lanes are dust is our summary.)
        <br />
        &bull; <strong>The two small bright patches</strong> at the lower right are the Large and Small Magellanic Clouds, two small galaxies beside our own. (Our summary.)
        <br />
        &bull; <strong>The colours</strong> show the colour of the stars’ light, as Gaia measured it, so the brightest patch looks warm and the faint outskirts look blue-grey.
        <br />
        <strong>A pair of stars 10,000 AU apart is far too small to see here.</strong> On this scale one pixel covers a patch of sky wide enough to hold a great many stars, so
        every wide binary is hidden inside a speck.
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the brightest part of the band. <strong>What it means:</strong> each tiny speck there is made of many stars, too crowded to separate on this
        picture. <strong>Why it matters:</strong> the wide-binary test needs the motion of each star on its own, and Gaia is the one survey that measured that for so many.
        <br />
        &bull; <strong>Look at</strong> the dark lanes. <strong>What it means:</strong> dust hides some stars, so Gaia could not measure every star in the Galaxy. <strong>Why it
        matters:</strong> not every star can be used. The studies on this page keep only pairs that are near and well measured (within 130 to 250 parsecs of us), a small part of the two billion.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured</em> by ESA’s Gaia spacecraft: the positions, brightnesses and colours of about two billion stars. The
        picture was assembled from those measurements by Gaia’s data-processing team. <em>Calculated here:</em> nothing. <em>Imagined:</em> nothing. It shows no wide binaries and no
        result about gravity.
      </figcaption>
    </figure>
  )
}
