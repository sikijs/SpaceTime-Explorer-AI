import type { CSSProperties } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Gravitational Waves, Experiment 5: the picture added in the added-detail pass (docs/audit/gravitational-waves/05-enrichment-draft-wording.md,
// section 2, wording approved by the owner on 2026-11-29). It sits in Part 3 beside "What about a real source?", after the run, and not in the
// introduction (owner accepted this, §12): it is about the expansion of space, not about motion. It is the top section of NASA's infographic
// "What Is Cosmological Redshift?" (the first 436 rows of the 563 x 1280 web rendition), viewed on 2026-11-29 before this caption was written.
// It shows, from the top right: a "Big Bang" star, three growing circles of space with galaxies of the same size in each, an arrow
// "Expansion over time", three arrows each labelled "1 Wavelength" (short and blue, medium and yellow, long and red) and a downward arrow
// labelled "Increasing wavelength". White is the learner's guess and nothing else (CLAUDE.md §14), so nothing here is white.

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }

export function ExpansionStretchFigure() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/gw-redshift/cosmological-redshift-top.png`}
        alt="NASA's illustration of space expanding. Three circles of space, small at the top right and large at the lower left, hold galaxies that stay the same size. Beside them, three arrows get longer, each holding one wave: a short blue one, a medium yellow one and a long red one. A downward arrow at the right is labelled increasing wavelength."
        width={563}
        height={436}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 563px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>Space stretching light as it travels, as NASA illustrates it.</strong>{' '}
        <em>
          Illustration: NASA, ESA, Leah Hustak (STScI). Source:{' '}
          <ExternalLink href="https://science.nasa.gov/asset/webb/what-is-cosmological-redshift/">NASA Science, &ldquo;What Is Cosmological Redshift?&rdquo;</ExternalLink>. NASA&rsquo;s content is generally not subject to copyright, and NASA should be acknowledged as the source. This is the top part of NASA&rsquo;s longer picture, cropped, with no other change.
        </em>
        <br />
        <strong>How to read this picture.</strong> It is an illustration, not a measurement, and it draws <em>light</em>, not a gravitational wave.
        <br />
        &bull; <strong>The star at the top right, labelled &ldquo;Big Bang&rdquo;,</strong> is where the story starts. <strong>The three circles</strong> getting bigger toward the lower left are the same patch of space at three later times; the arrow marked &ldquo;Expansion over time&rdquo; shows the order. The galaxies inside stay the same size; only the space between them grows.
        <br />
        &bull; <strong>The three arrows on the right, each marked &ldquo;1 Wavelength&rdquo;,</strong> show one wave of light at the three times. <em>Wavelength</em> is the length of one wave, from one crest to the next. The top arrow holds a short, tightly packed blue wave; the middle one a longer yellow wave; the bottom one a long red wave. <strong>The downward arrow at the far right</strong>, marked &ldquo;Increasing wavelength&rdquo;, says that going down the picture means longer waves.
        <br />
        <strong>Look at:</strong> the three arrows, top to bottom. <strong>What it means:</strong> the light is the same light all the way down. It arrives with longer waves because the space it crossed grew. <strong>Why it matters:</strong> this is a second way for a wave to arrive stretched, different from the motion of the source in this experiment, and for a very distant source it is the larger part of the redshift, as the paragraph above says.
        <br />
        <strong>Look at:</strong> the galaxies in the three circles. <strong>What it means:</strong> they keep their size; only the space between them grows. <strong>Why it matters:</strong> it shows that the stretching is not the galaxies swelling or flying through space.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Imagined for explanation:</em> an illustration by NASA, ESA and STScI of how expanding space stretches light. It is not a measurement, it is not calculated on this page, and it carries no guess mark.
      </figcaption>
    </figure>
  )
}
