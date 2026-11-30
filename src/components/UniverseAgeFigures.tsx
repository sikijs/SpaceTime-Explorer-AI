import type { CSSProperties } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmology, Experiment 6: the two photographs added in the added-detail pass (docs/audit/cosmology/06-enrichment-draft-wording.md, section 1, wording
// approved by the owner on 2026-11-30 with "go ahead with the draft", all defaults). Both pictures were viewed on 2026-11-30 before the captions were written.
// Both are ESA/Hubble pictures under Creative Commons Attribution 4.0 (esahubble.org/copyright), whose credit rule asks for the credit line to be shown unaltered.
// The Deep Field shows no label, curve, timeline or number, so it can sit in the introduction (CLAUDE.md §12); ESA/Hubble's own "5% of its current age"
// sentence is deliberately not copied, because it hints that the universe has a known age. NGC 6752 is for the tutor only (after the guesses are marked): its
// page says it is "over 10 billion years old", which touches the oldest-stars marker.

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }
const imageStyle: CSSProperties = { display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 560px)' }

export function DeepFieldFigure() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/cosmology-age/xdf-heic1214a.jpg`}
        alt="A Hubble Space Telescope picture of a black patch of sky crowded with thousands of galaxies: a few large orange ovals, some blue-white spirals and very many tiny red, blue and white smudges, with a few bright points with spikes."
        width={1280}
        height={1117}
        loading="lazy"
        decoding="async"
        style={imageStyle}
      />
      <figcaption style={captionStyle}>
        <strong>A tiny patch of sky, seen for a very long time.</strong> This Hubble picture, the Hubble eXtreme Deep Field, combines more than two million seconds of observing time on one small patch of sky in the constellation Fornax. The patch is less than a tenth of the width of the full Moon,
        about a 30 millionth of the whole sky, and it holds about 5,500 galaxies (ESA/Hubble). Every smudge, oval and spiral in it is a galaxy of its own. A few bright points with spikes are stars; the spikes are an effect of the telescope&rsquo;s mirror.
        <br />
        <em>
          Credit: NASA, ESA, G. Illingworth, D. Magee, and P. Oesch (University of California, Santa Cruz), R. Bouwens (Leiden University), and the HUDF09 Team. Licence: Creative Commons Attribution 4.0 (CC BY 4.0). Source:{' '}
          <ExternalLink href="https://esahubble.org/images/heic1214a/">esahubble.org/images/heic1214a</ExternalLink>. We resized it for this page and changed nothing else.
        </em>
        <br />
        <strong>What to look for.</strong>
        <br />
        &bull; <strong>Look at:</strong> how many galaxies fit in so small a patch. <strong>What it means:</strong> the universe holds far more galaxies than we could ever count by looking at the whole sky one patch at a time. <strong>Why it matters:</strong> the page below treats the whole
        universe as one smooth thing with a single size and a single age. That is a simplification, and this picture shows how much real detail it leaves out.
        <br />
        &bull; <strong>Look at:</strong> the different shapes and colours: ovals, spirals and tiny smudges. <strong>What it means:</strong> galaxies differ in shape, brightness and distance. <strong>Why it matters:</strong> the &ldquo;size of the universe&rdquo; on this page is the stretching of
        the space between galaxies like these, not the size of any one of them.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a real combined photograph from the Hubble Space Telescope (NASA/ESA), released by ESA/Hubble in 2012. <em>Calculated here:</em> nothing. <em>Imagined for the question:</em> nothing. The picture says nothing about the age of the universe.
      </figcaption>
    </figure>
  )
}

export function GlobularClusterFigure() {
  return (
    <figure style={{ margin: '0.5rem 0 1rem 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/cosmology-age/ngc6752-potw1205a.jpg`}
        alt="A Hubble Space Telescope picture of the globular cluster NGC 6752: thousands of white and blue-white stars packed more and more densely toward a bright centre, with a few brighter stars showing spikes, on a dark sky."
        width={1280}
        height={892}
        loading="lazy"
        decoding="async"
        style={imageStyle}
      />
      <figcaption style={captionStyle}>
        <strong>A globular cluster: NGC 6752.</strong> A globular cluster is a ball of hundreds of thousands of stars held together by their own gravity. This one is about 13,000 light-years away. ESA/Hubble describes it as &ldquo;over 10 billion years old&rdquo; and as one of &ldquo;the most ancient collections of stars known&rdquo;.
        <br />
        <em>
          Credit: ESA/Hubble &amp; NASA. Licence: Creative Commons Attribution 4.0 (CC BY 4.0). Source: <ExternalLink href="https://esahubble.org/images/potw1205a">esahubble.org/images/potw1205a</ExternalLink>. We resized it for this page and changed nothing else.
        </em>
        <br />
        <strong>What to look for.</strong>
        <br />
        &bull; <strong>Look at:</strong> how crowded the stars are toward the middle. <strong>What it means:</strong> these stars were born together, long ago, and have stayed together since. <strong>Why it matters:</strong> because the stars of a cluster are all about the same age, astronomers can read one age
        for the whole cluster, which is why clusters are used as clocks.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a real photograph from the Hubble Space Telescope (ESA/NASA). &ldquo;Over 10 billion years&rdquo; is ESA/Hubble&rsquo;s own rounded phrase, not the age used in this page&rsquo;s grey line. <em>Calculated here:</em> nothing. <em>Imagined for the question:</em> nothing.
      </figcaption>
    </figure>
  )
}
