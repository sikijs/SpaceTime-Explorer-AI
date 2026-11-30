import type { CSSProperties } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmology, Experiment 8: the photograph added in the added-detail pass (docs/audit/cosmology/08-enrichment-draft-wording.md, section 1, wording
// approved by the owner on 2026-11-30, all defaults). The picture was viewed on 2026-11-30 before the caption was written: a black field of thousands
// of small galaxies, one blue six-spiked star at lower left, and an inset labelled only "JADES-GS-z14-0". It shows no map, radius, distance or number,
// so it can sit in the introduction (CLAUDE.md §12). ESA/Webb images are Creative Commons Attribution 4.0 (esawebb.org/copyright): "provided they are
// clearly and visibly credited"; the credit is shown unaltered. The caption says no year of the Big Bang and no distance; ESA's own wording is not used.

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }

export function DistantGalaxyFigure() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/cosmology-observable/jades-gs-z14-0-jades4.jpg`}
        alt="A Webb space telescope deep field: a black sky with thousands of small orange, white and blue galaxies and one bright blue star with six long spikes at the lower left. A tiny white square near the centre is joined by two lines to an enlarged inset at the upper right, labelled JADES-GS-z14-0, which shows a small reddish-orange elongated blob with an arrow pointing at it."
        width={1280}
        height={1251}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 560px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>A very distant galaxy, found by Webb.</strong> This Webb picture is a deep field: a small patch of sky with thousands of galaxies in it. The inset at the upper right enlarges one of them, <strong>JADES-GS-z14-0</strong>, which Webb confirmed in 2024 as one of the most distant galaxies it had seen. The bright star with six long spikes at lower left is in our own Milky Way; the spikes are an effect of the telescope&rsquo;s mirror.
        <br />
        <em>
          Credit: NASA, ESA, CSA, STScI, B. Robertson (UC Santa Cruz), B. Johnson (CfA), S. Tacchella (Cambridge), P. Cargile (CfA). Licence: Creative Commons Attribution 4.0 (CC BY 4.0). Source:{' '}
          <ExternalLink href="https://esawebb.org/images/jades4">esawebb.org/images/jades4</ExternalLink>. We resized it for this page and changed nothing else.
        </em>
        <br />
        <strong>What to look for.</strong>
        <br />
        &bull; <strong>Look at:</strong> the small white square and the lines that lead to the inset. <strong>What it means:</strong> the galaxy is a tiny dot in the big picture, and the inset only enlarges it. <strong>Why it matters:</strong> a galaxy this far away is far too faint to see without a very large telescope and a very long exposure. This page asks how far away such a galaxy is.
        <br />
        &bull; <strong>Look at:</strong> the galaxy&rsquo;s colour in the inset, reddish-orange. <strong>What it means:</strong> the light of very distant galaxies is stretched by the expansion of space toward longer, redder wavelengths (Cosmology 1 and 3); our reading of the picture is that part of the colour is this stretching. <strong>Why it matters:</strong> that stretching is what the page&rsquo;s &ldquo;redshift&rdquo; number measures.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a real image from Webb&rsquo;s NIRCam camera, released by ESA/Webb in 2024. <em>Calculated here:</em> nothing. <em>Imagined for the question:</em> nothing. The picture does not say how far away the galaxy is.
      </figcaption>
    </figure>
  )
}
