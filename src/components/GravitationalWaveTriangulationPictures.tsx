import type { CSSProperties } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Gravitational Waves, Experiment 6: the photograph added in the added-detail pass (docs/audit/gravitational-waves/06-enrichment-draft-wording.md,
// section 1, wording approved by the owner on 2026-11-29). It sits in the introduction and shows nothing about timing or direction (§12). It is
// LIGO Lab's large rendition (1280 x 853) of "LHO Aerial 2023", viewed on 2026-11-29 before this caption was written. The photograph carries LIGO's
// own yellow labels: "Corner Station" where the arms meet, an arrow along one arm marked "4km (2.5mi)" ending at "End Station @4km (2.5mi)", and
// "Mid Station @2km (1.25mi)". The second arm runs to the left edge. White is the learner's guess and nothing else (CLAUDE.md §14), so nothing here is white.

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }

export function DetectorPhotoFigure() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/gw-triangulation/lho-aerial-2023.jpg`}
        alt="An aerial photograph of the LIGO Hanford detector on a flat, dry plain. Two very long, straight lines run away from a cluster of white buildings at the centre, one to the left edge of the picture and one up to the right. A yellow arrow along the right-hand line is marked 4 kilometres, and labels mark the corner station, a mid station at 2 kilometres and an end station at 4 kilometres."
        width={1280}
        height={853}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 700px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>LIGO Hanford, from the air.</strong>{' '}
        <em>
          Credit: Caltech/MIT/LIGO Lab. Source:{' '}
          <ExternalLink href="https://www.ligo.caltech.edu/page/ligo-detectors">LIGO Lab, &ldquo;LIGO&rsquo;s Dual Detectors&rdquo;</ExternalLink>. Used under LIGO&rsquo;s{' '}
          <ExternalLink href="https://www.ligo.caltech.edu/page/image-use-policy">image-use policy</ExternalLink>, which allows use for any purpose without prior permission, with this credit; Caltech, MIT, LIGO and the NSF do not endorse this page. Shown at a smaller size, with no other change.
        </em>
        <br />
        <strong>How to read this picture.</strong> It is a photograph of a real detector, taken from the air in 2023. The yellow words and arrow are LIGO&rsquo;s own labels, not ours.
        <br />
        &bull; <strong>The cluster of white buildings at the centre, labelled &ldquo;Corner Station&rdquo;,</strong> is where the detector&rsquo;s two arms meet.
        <br />
        &bull; <strong>The two long straight lines</strong> are the two arms. One runs up to the right and one to the left edge. <strong>The yellow arrow</strong> along the right-hand arm is marked &ldquo;4km (2.5mi)&rdquo;: the arm is 4 kilometres long. <strong>&ldquo;Mid Station&rdquo;</strong> marks the halfway point, 2 kilometres out, and <strong>&ldquo;End Station&rdquo;</strong> the far end, 4 kilometres out.
        <br />
        <strong>Look at:</strong> the two arms and the corner station where they meet. <strong>What it means:</strong> this one L-shaped instrument is a single detector, Hanford, in the state of Washington. Livingston, its twin, is about 3,000 kilometres away, and Virgo is in Italy. <strong>Why it matters:</strong> a detector sits in one place, so it can only say when a wave reached that place. To learn a direction, you have to compare several places.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a photograph of the real detector, credited to Caltech/MIT/LIGO Lab. <em>Calculated here:</em> nothing. <em>Imagined for the question:</em> nothing. It carries no guess mark.
      </figcaption>
    </figure>
  )
}
