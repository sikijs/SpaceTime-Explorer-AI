import type { CSSProperties } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 5: the picture added to the introduction in the re-audit (docs/audit/cosmic-horizons/05-reaudit-draft-wording.md,
// section B1; the owner's "all defaults" on 2026-12-09). The image was downloaded from ESA/Webb (esawebb.org/images/weic2603a/, the 1280 x 533
// "screen" size) and viewed on 2026-12-09 before the caption was written. ESA/Webb releases its images under CC BY 4.0 (esawebb.org/copyright, as
// read on 2026-12-09) and asks for the full credit line, unshortened. The caption gives no age, share or count, so it can sit in the introduction
// before the predictions (CLAUDE.md §12).

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' }

export function MomZ14Figure() {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/cosmic-horizons-5/mom-z14-esa-webb-weic2603a.jpg`}
        alt="A wide black field of sky covered with thousands of tiny galaxies and a few bright blue stars with long spikes. At the lower right a thin outlined box, joined by two lines to a spot in the field, magnifies one object labelled MoM-z14: a small, blurry yellow-green smudge."
        width={1280}
        height={533}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 720px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>The galaxy MoM-z14 in a Webb picture of one patch of sky.</strong>
        <br />
        <em>
          Credit: NASA, ESA, CSA, STScI, R. Naidu (MIT), Image Processing: J. DePasquale (STScI). Source: ESA/Webb picture weic2603a (
          <ExternalLink href="https://esawebb.org/images/weic2603a/">esawebb.org/images/weic2603a</ExternalLink>), shown at the 1280 &times; 533 pixel size, unaltered. ESA/Webb releases its pictures
          under the <ExternalLink href="https://esawebb.org/copyright/">Creative Commons Attribution 4.0 International licence</ExternalLink>.
        </em>
        <br />
        <strong>How to read this picture.</strong> A Webb infrared picture of one small patch of sky, with one object magnified.
        <br />
        &bull; <strong>The wide field</strong> is thousands of galaxies at once, most of them tiny specks. Most are much nearer than MoM-z14.
        <br />
        &bull; <strong>The few bright blue stars with long spikes</strong> are stars in our own Milky Way, far nearer than any of the galaxies. (That the spikes come from the telescope&rsquo;s optics is our summary, not a sentence from ESA&rsquo;s page.)
        <br />
        &bull; <strong>The outlined box at the lower right</strong>, joined by two thin lines to a spot in the field, is MoM-z14 magnified. It is a small, blurry yellow-green smudge.
        <br />
        &bull; <strong>The colours</strong> are not what an eye would see. Webb sees infrared light, which the picture&rsquo;s makers turned into colours we can see. (That the colours are assigned this way is our summary.)
        <br />
        <strong>Look at</strong> the magnified smudge. <strong>What it means:</strong> the farthest galaxy confirmed with a spectrum shows up as a smear only a few dots across, with no spiral arms or other detail. <strong>Why it matters:</strong> a picture like this cannot tell
        us how far away it is. Its distance comes from the stretching of its light, measured in a spectrum, which is what this experiment is about.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> the light, by Webb&rsquo;s NIRCam camera, for the team led by Rohan Naidu. <em>Calculated here:</em> nothing. <em>Imagined for the question:</em> nothing.
      </figcaption>
    </figure>
  )
}
