import type { CSSProperties } from 'react'

// Cosmic Horizons, Experiment 18 in the specification's numbering (the learner's 17), re-audit (2026-12-11): the introduction's picture. Draft wording:
// docs/audit/cosmic-horizons/18-reaudit-draft-wording.md, section 4 (owner's "all defaults"). The picture is LIGO's plot "10 Years Later: LIGO Hears Loud and Clear" from LIGO
// Caltech's news release of 10 September 2025 (read as raw page text on 2026-12-11). LIGO's own caption there says: "This plot shows gravitational-wave signals recorded by the LIGO
// Hanford detector almost ten years apart. The top shows data from LIGO's first-ever detection ... GW150914, captured in 2015. The bottom shows the signal known as GW250114, captured
// in 2025. ... The purple line shows the data, which are a combination of the signal plus background detector noise. ... The green line shows the best-fit prediction from general
// relativity for each signal. The much lower noise seen today is thanks to cutting-edge improvements made to the LIGO detectors", and the credit line is "LIGO/J. Tissino
// (GSSI)/R. Hurt (Caltech-IPAC)". LIGO's Image Use Policy was read only through a summarising tool, so no licence name is claimed. LIGO's caption gives "about 1.3 billion
// light-years" for both events, which is not the page's own 1.14; this caption therefore gives no distance. The picture shows no horizon, no area and no number the
// learner is asked to predict (§12).

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' }

export function LigoSignalsFigure() {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/cosmic-horizons-18/ligo-gw150914-gw250114-hanford-signals.jpg`}
        alt="Two wavy traces on black, one above the other, each drawn as a jagged purple line with a smooth glowing green line through it. The top trace is labelled GW150914, September 2015, Hanford; the bottom GW250114, January 2025, Hanford. A time axis between them runs from minus 0.2 seconds to 0. In the top trace the purple line is large and the green wave stands out only near the right; in the bottom trace the purple line hugs the green one and the green wave is bigger and clearer. The title reads 10 Years Later: LIGO Hears Loud and Clear."
        width={1600}
        height={900}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>The clearest signal ever heard.</strong> A plot from LIGO of two gravitational-wave signals recorded by its Hanford detector, almost ten years apart. The top one, from September 2015,
        is the very first gravitational-wave signal ever detected. The bottom one, from January 2025, is the one this experiment is about. In each, the jagged purple line is the data, which is the
        signal plus the background noise of the detector, and the smooth green line is the best-fit prediction from general relativity. In 2015 the record is mostly noise, with the wave standing out
        only near the end. In 2025 the record follows the green wave closely from start to finish, because the detectors have been improved to hush the noise. (This is LIGO’s own explanation, in our
        words.) That is why this signal could be used to test a prediction.
        <br />
        <em>Credit: LIGO/J. Tissino (GSSI)/R. Hurt (Caltech-IPAC), from LIGO Caltech’s news release of 10 September 2025, shown here at a smaller size.</em>
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> how closely the purple line follows the green one in the bottom trace, and how little it does in the top. <strong>What it means:</strong> the 2025 detector heard the wave with much less noise. <strong>Why it matters:</strong> the more clearly the wave is heard, the more exactly the masses and the spin of the black holes can be worked out, and the areas are worked out from those.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> real data from the Hanford detector. <em>Calculated:</em> the green lines, fitted from general relativity by the scientists. <em>Imagined:</em> nothing. It shows no black hole and no area.
      </figcaption>
    </figure>
  )
}

// The detectors paragraph's picture (owner's "all defaults", 2026-12-11): LIGO's aerial photograph of the Hanford observatory (2023), from LIGO Caltech's page "LIGO's Dual Detectors"
// (read as raw page text on 2026-12-11), whose own caption reads: "Aerial photograph (taken in 2023) of LIGO Hanford Observatory showing the scale of the instrument and the
// locations of the 'Corner Station' (where the laser is generated) and one arm's 'End-Station', where the all-important test-mass mirror resides. Note that the arm is so long that
// the perspective distorts the distance between the Mid- and End-Station. (Credit: Caltech/MIT/LIGO Lab)". The same photograph is on NASA Space Place's page "What is a gravitational
// wave?", which the experiment already links before the run. LIGO's Image Use Policy was read only through a summarising tool, so no licence name is claimed. The picture shows no
// area, direction or ratio, so it gives neither prediction away (§12). Our own wording, not LIGO's: "the two rulers", and "a passing wave changes the two arms' lengths by different amounts".
export function LigoHanfordFigure() {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/cosmic-horizons-18/ligo-hanford-aerial-2023-arm-length.jpg`}
        alt="An aerial photograph of a flat, dry, brown-green desert plain under a blue sky with distant hills. Two long, straight, narrow structures run out from a cluster of white and blue buildings in the middle and meet there at a right angle. A yellow arrow along the right-hand one is labelled 4 km (2.5 mi), with yellow labels Corner Station at the buildings, Mid Station at 2 km (1.25 mi) and End Station at 4 km (2.5 mi) near the far end."
        width={1280}
        height={853}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>One of LIGO’s two detectors.</strong> An aerial photograph, taken in 2023, of LIGO’s observatory at Hanford, Washington, in a dry desert region. Two long, straight arms run out from the Corner
        Station near the middle, where the laser is generated. The yellow arrow marks one arm: 4 km (2.5 miles) to the End Station, where one of the all-important mirrors sits, with the Mid Station halfway, at
        2 km. The arm is so long that perspective makes the distance between the Mid and End stations look shorter than it is (LIGO’s own note). The yellow labels were added by LIGO.
        <br />
        <em>Credit: Caltech/MIT/LIGO Lab, from LIGO Caltech’s page “LIGO’s Dual Detectors”, shown here at a smaller size.</em>
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the two arms meeting at the Corner Station at right angles. <strong>What it means:</strong> the two rulers of the paragraph above, built at full size. <strong>Why it matters:</strong> a
        passing wave changes the two arms’ lengths by different amounts, and the detector compares them. (This last remark is ours.)
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a real photograph. <em>Calculated here:</em> nothing. <em>Imagined:</em> nothing.
      </figcaption>
    </figure>
  )
}
