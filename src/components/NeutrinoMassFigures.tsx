import type { CSSProperties } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 4: the picture added to the introduction in the re-audit (docs/audit/cosmic-horizons/04-reaudit-draft-wording.md,
// section B1; owner's "approved" on 2026-12-08). The photograph was fetched and viewed on 2026-12-08 before the caption was written. KIT states no licence
// for it; its site rule (kit.edu/legals.php, read 2026-12-08) allows further use for pedagogic, scientific or private purposes with the source indicated,
// and the caption says so (the owner's default on 2026-12-08, with the option to ask presse@kit.edu). It gives no number, so it can sit in the
// introduction before the predictions (CLAUDE.md §12). Its source is named without a link, and the release's title is left out, because the release
// states KATRIN's limit, which the page keeps back until Picture 3 (the link is in the list after the results). The other two pictures of this page's introduction are reused from Experiment 2 and Cosmology 3.

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' }

export function KatrinSpectrometerFigure() {
  return (
    <figure style={{ margin: '0.75rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/cosmic-horizons-4/katrin-main-spectrometer-kit-pi2025029.jpg`}
        alt="A photograph inside a huge curved vessel with polished steel walls. Rings of ribs run round the wall and grow smaller toward a bright round end at the right. A single person in a white cleanroom suit, hood and goggles stands at the left, small beside the wall."
        width={1230}
        height={692}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 640px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>Inside the main spectrometer of the KATRIN experiment.</strong>
        <br />
        <em>
          Credit: M. Zacher / KATRIN Coll. Source: KIT press release 029/2025 (11 April 2025), where the picture is captioned &ldquo;Interior view of the KATRIN main spectrometer&rdquo;. The link to that release is in the
          list below the results, because the release states KATRIN&rsquo;s limit, which this page keeps back until then. KIT states no licence for this picture. KIT&rsquo;s website allows further use{' '}
          <ExternalLink href="https://www.kit.edu/legals.php">for pedagogic, scientific or private purposes, with the source indicated</ExternalLink>, and asks for KIT&rsquo;s approval for commercial use. We use it as it is, at 1230 &times; 692
          pixels, and changed nothing.
        </em>
        <br />
        <strong>How to read this picture.</strong> A photograph taken inside the main vessel of the KATRIN experiment.
        <br />
        &bull; <strong>The huge curved wall of polished steel</strong>, with rings running round it, is the inside of the vessel. The rings get smaller toward the bright round end at the right.
        <br />
        &bull; <strong>The one person in a white cleanroom suit</strong> at the left, face covered, shows how big the vessel is.
        <br />
        &bull; <strong>The bright round end</strong> at the far right is where the vessel narrows.
        <br />
        <strong>Look at</strong> the person next to the wall. <strong>What it means:</strong> the instrument is very large. <strong>Why it matters:</strong> this is the laboratory side of the question, an experiment built to weigh a neutrino directly. (That the size
        is needed to weigh one is our summary, not a sentence from KIT&rsquo;s page.)
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> nothing. It is a photograph. <em>Calculated here:</em> nothing. <em>Imagined for the question:</em> nothing.
      </figcaption>
    </figure>
  )
}
