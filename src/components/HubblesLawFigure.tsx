import type { CSSProperties } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmology, Experiment 1: the photograph added in the added-detail pass (docs/audit/cosmology/01-enrichment-draft-wording.md, section 1,
// wording approved by the owner on 2026-11-30). ESA/Hubble's heic0813a, "The Coma Galaxy Cluster as seen by Hubble"; licence Creative Commons
// Attribution 4.0 (esahubble.org/copyright, read 2026-11-30); credit line as the page gives it. ESA/Hubble's own screen-size copy (1280 x 909),
// no other change. Viewed on 2026-11-30 before the caption was written: a plain photograph on black, many large soft cream-coloured oval galaxies,
// one blue-white swirled galaxy at the upper left, a few bright spiked stars, and many tiny orange and white background galaxies. It carries
// no label and shows nothing about speed or redshift (CLAUDE.md §12). Nothing here is white (CLAUDE.md §14).

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }

export function HubblesLawComaFigure() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/cosmology-hubble/coma-heic0813a.jpg`}
        alt="A Hubble Space Telescope photograph of part of a cluster of galaxies, on a black background. Several large, soft, cream-coloured oval galaxies are scattered across it, with one blue-white swirled galaxy near the top left, a few bright stars with spikes, and a great many tiny orange and white galaxies in the background."
        width={1280}
        height={909}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 700px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>The Coma Cluster of galaxies, from Hubble.</strong>{' '}
        <em>
          Credit: NASA, ESA, and the Hubble Heritage Team (STScI/AURA). Acknowledgment: D. Carter (Liverpool John Moores University) and the Coma HST ACS Treasury Team (ESA/Hubble, image heic0813a). Source:{' '}
          <ExternalLink href="https://esahubble.org/images/heic0813a/">ESA/Hubble, &ldquo;The Coma Galaxy Cluster as seen by Hubble&rdquo;</ExternalLink>. Licence:{' '}
          <ExternalLink href="https://esahubble.org/copyright/">Creative Commons Attribution 4.0</ExternalLink>. ESA/Hubble&rsquo;s own screen-size copy, with no other change.
        </em>
        <br />
        <strong>How to read this picture.</strong> This is a photograph taken by the Hubble Space Telescope of a small part of the Coma Cluster, a crowd of galaxies. ESA/Hubble says it is over 300 million light-years away and holds
        thousands of galaxies; this page uses 100 Mpc, which is about 326 million light-years (one Mpc is about 3.26 million light-years).
        <br />
        &bull; <strong>The large, soft, cream-coloured ovals</strong> are galaxies, each made of billions of stars. Most of the big ones here are of this smooth, oval kind. <strong>The blue-white galaxy near the top left, with its swirled
        shape,</strong> is a different kind. <strong>The sharp stars with spikes</strong> are stars of our own galaxy, in front. <strong>The many tiny orange and white specks</strong> are fainter, far more distant galaxies in the background.
        <br />
        <strong>Look at:</strong> the big cream-coloured ovals. <strong>What it means:</strong> each is a whole galaxy, and all of them lie at about the same distance from us, so they make a good group to measure together.{' '}
        <strong>Why it matters:</strong> the Coma Cluster is one of the two real clusters this page checks its numbers against (the Virgo Cluster is the other), so this is the sort of object the page&rsquo;s distances and speeds are about.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a photograph by the Hubble Space Telescope, credited above. <em>Calculated here:</em> nothing. <em>Imagined for the question:</em> nothing. It carries no guess mark.
      </figcaption>
    </figure>
  )
}
