import type { CSSProperties } from 'react'

// Cosmic Horizons, Experiment 15, re-audit (2026-12-11): the introduction's picture. Draft wording: docs/audit/cosmic-horizons/15-reaudit-draft-wording.md, section 4 (owner's
// "all defaults"). The caption describes what is visible in the file as saved (opened and looked at, 2026-12-11) and NASA's own description of the photograph ("View of the
// Neutron Star Interior Composition ExploreR (NICER) payload, attached to ... ELC-2 on the S3 Truss", NASA ID iss057e055500, 22 October 2018, taken by the External High
// Definition Camera 1). NASA's page for this photograph stated no licence on what was read, so none is claimed. It shows no neutron star, so it gives neither prediction away
// (§12): no gravity figure and no black-hole comparison.

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' }

export function NicerPhotographFigure() {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/cosmic-horizons-15/nicer-payload-on-the-space-station-iss057e055500.jpg`}
        alt="A white box with a honeycomb of small round openings at one end, mounted on a metal frame in front of a huge solar panel of purple-blue cells with orange edges, against the black of space. Blue circuit boards sit on the frame below, and a yellow pole crosses the lower part of the picture."
        width={1920}
        height={1078}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>The telescope that measured it.</strong> A photograph of NICER, NASA’s X-ray telescope, bolted to the outside of the International Space Station. The white box with the
        honeycomb of small round openings is the instrument; the openings are where X-rays come in. Behind it is part of one of the Station’s solar panels, and beyond that, the black of
        space. NICER was not made to take pictures of neutron stars. It counts X-rays and records exactly when each one arrives, and that timing is what lets scientists work out how big a
        spinning neutron star is. (This description of what NICER does is ours, from NASA’s NICER page, not a quotation.)
        <br />
        <em>Credit: NASA (the Station’s External High Definition Camera 1), NASA ID iss057e055500, 22 October 2018.</em>
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the small round openings in a honeycomb. <strong>What it means:</strong> each lets X-rays into the instrument. <strong>Why it matters:</strong> X-rays do not get through
        the air, so a telescope like this has to be above it, and the Station is one place to put it.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a real photograph, taken by a camera on the Station. <em>Calculated here:</em> nothing. <em>Imagined:</em> nothing. It
        shows no neutron star.
      </figcaption>
    </figure>
  )
}
