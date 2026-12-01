import type { CSSProperties } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmology, Experiment 10: the photograph added in the added-detail pass (docs/audit/cosmology/10-enrichment-draft-wording.md, section 2; approved by the owner on
// 2026-11-30, all defaults). The picture was viewed on 2026-11-30 before the caption was written: a dark field of galaxies of many shapes, a golden crowd of
// smooth galaxies near the middle, bright blue and orange foreground stars with cross-shaped spikes, and a few faint curved streaks. It shows no number, so it
// can sit in the introduction (CLAUDE.md §12). ESA/Hubble images are Creative Commons Attribution 4.0 (esahubble.org/copyright, read 2026-11-30): the credit
// is shown unaltered. The caption leaves out the faint arcs (gravitational lensing is Cosmology 7's), as the owner's default for question B.

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }

export function GalaxyCrowdFigure() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/cosmology-fate/potw1833a.jpg`}
        alt="A Hubble space telescope picture of a dark sky filled with galaxies of many shapes and colours. A golden crowd of smooth, round galaxies sits near the middle; spiral galaxies and many faint small smudges are scattered around it, and a few bright blue and orange stars with cross-shaped spikes lie in front."
        width={1280}
        height={1228}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 560px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>A patch of sky seen by the Hubble Space Telescope.</strong> Every smudge of light in this picture is a galaxy, a huge family of stars, except the few bright points with cross-shaped spikes, which are single stars in our own galaxy, far closer to us. Some of the galaxies are spirals and some are smooth golden balls (called ellipticals). The golden ones crowded near the middle are a group of galaxies close together.
        <br />
        <em>
          Credit: ESA/Hubble &amp; NASA, RELICS. Licence: Creative Commons Attribution 4.0 (CC BY 4.0). Source:{' '}
          <ExternalLink href="https://esahubble.org/images/potw1833a/">esahubble.org/images/potw1833a</ExternalLink>. We resized it for this page and changed nothing else.
        </em>
        <br />
        <strong>What to look for.</strong>
        <br />
        &bull; <strong>Look at:</strong> the golden galaxies crowded near the middle. <strong>What it means:</strong> many galaxies sit close together there, while far fewer sit in the dark gaps around them. <strong>Why it matters:</strong> this page is about what happens to the space <em>between</em> galaxies like these, over a very long time.
        <br />
        &bull; <strong>Look at:</strong> the small, faint smudges. <strong>What it means:</strong> each is a galaxy too, much farther away than the big ones, so its light left it a very long time ago. <strong>Why it matters:</strong> these are the galaxies whose distances from us keep growing as the universe expands.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Observed:</em> a real image from the Hubble Space Telescope (the RELICS programme), prepared by ESA/Hubble. <em>Calculated here:</em> nothing. <em>Imagined for the question:</em> nothing. None of this page&rsquo;s numbers is drawn on it.
      </figcaption>
    </figure>
  )
}
