import type { CSSProperties } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Evidence and Imagination, Experiment 4, audit (Gravity 7 pass), Stage 1: two credited pictures for the introduction.
// Wording: docs/audit/evidence-and-imagination/04-draft-wording.md, section "Stage 1, 1c" (owner's "all defaults", 2026-12-05).
// Both pictures are from Wikimedia Commons. Their licences were read from each file's own Commons data on 2026-12-05 (the CERN and Fermilab pictures planned for the field guide could not be read at the source):
//  - Observation tower at the Mount Washington Observatory, by Famartin (own work, 3 Sept 2016), CC BY-SA 4.0. Viewed 2026-12-05: a round stone-and-shingle tower with a white dome and aerials, a red frame
//    beside it, a rocky summit and visitors, a deck behind, blue sky and cloud below to the left. Resized to 1200 x 900 pixels, re-encoded as JPEG; no other change.
//  - "Cosmic radiations in a diffusion cloud chamber", by Cloudylabs (own work, 5 Jan 2014), CC BY-SA 3.0. Viewed 2026-12-05: it is a screenshot of a slide, with the program's toolbar across the top and the
//    photographer's yellow labels (Alpha, Proton with "delta ray" (electrons), Low energy electrons, High energy electrons or muons). Resized to 1000 pixels wide, re-encoded as JPEG, and cropped on the page
//    (not in the file) to hide the toolbar, which the caption says. The photographer writes "muons (probably)", so the caption never says a trail is a muon.
// Neither picture shows the Frisch and Smith experiment itself, and neither gives an answer to either prediction (CLAUDE.md §12). Nothing is white (CLAUDE.md §14).

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }

export function MuonLifetimeMountWashingtonFigure() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/evidence-muons/mount-washington-observatory-tower.jpg`}
        alt="A round tower of grey wooden shingles with a white dome and aerials on top, standing on a rocky mountain summit under a blue sky. A red frame stands beside the tower and visitors walk among the rocks and along a deck behind it. Cloud fills the valley on the left."
        width={1200}
        height={900}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 640px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>The top of Mount Washington, New Hampshire.</strong>{' '}
        <em>
          Credit: Famartin, via{' '}
          <ExternalLink href="https://commons.wikimedia.org/wiki/File:2016-09-03_14_08_03_Observation_tower_at_the_Mount_Washington_Observatory_on_Mount_Washington_in_Sargent%27s_Purchase_Township,_Coos_County,_New_Hampshire.jpg">Wikimedia Commons</ExternalLink>
          , licensed{' '}
          <ExternalLink href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</ExternalLink>. Resized to 1200 &times; 900 pixels, with no other change.
        </em>
        <br />
        This is the tower of the Mount Washington Observatory on the summit, photographed in September 2016.
        <br />
        &bull; <strong>Why it is here:</strong> in 1962 two physicists, Frisch and Smith, counted muons on top of this mountain, and again at sea level, to see how many were still alive after the fall. Picture 1 shows their numbers.
        <br />
        &bull; <strong>Not shown here:</strong> the 1962 experiment, its equipment, or a muon. Muons are far too small to see. This only shows the place.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Photographed</em> by Famartin in 2016. It is not a measurement and gives no number.
      </figcaption>
    </figure>
  )
}

export function MuonLifetimeCloudChamberFigure() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      {/* The slide's toolbar (the top 13.6 percent of the file) is hidden by cropping on the page; the file itself is whole. */}
      <div style={{ width: 'min(100%, 640px)', overflow: 'hidden', borderRadius: '6px', aspectRatio: '1000 / 562', background: '#000' }}>
        <img
          src={`${BASE}images/evidence-muons/cloud-chamber-pic-du-midi.jpg`}
          alt="A black-and-white photograph of the inside of a cloud chamber. Thin white trails cross a dark background. One thick, beaded trail runs from lower left to the right and is labelled as a proton, and a short bright straight line at the lower left is labelled alpha. Fainter, thinner trails are labelled as electrons, and two long thin trails at the upper right are labelled high energy electrons or muons."
          width={1000}
          height={698}
          loading="lazy"
          decoding="async"
          style={{ display: 'block', width: '100%', height: 'auto', marginTop: '-13.6%' }}
        />
      </div>
      <figcaption style={captionStyle}>
        <strong>Fast particles from space, leaving trails in a cloud chamber.</strong>{' '}
        <em>
          Credit: Cloudylabs, via{' '}
          <ExternalLink href="https://commons.wikimedia.org/wiki/File:Cosmic_radiations_in_a_diffusion_cloud_chamber.png">Wikimedia Commons</ExternalLink>, licensed{' '}
          <ExternalLink href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</ExternalLink>. Resized to 1000 pixels wide and cropped to hide the program window above the picture. The yellow labels are the photographer&rsquo;s.
        </em>
        <br />
        A cloud chamber is a box of vapour in which a fast particle leaves a thin trail of tiny droplets, a bit like the white trail behind a high-flying jet. The photographer took this picture at the Pic du Midi, 2,877 m above sea level.
        <br />
        &bull; <strong>The thick, beaded trail</strong> is labelled a proton. <strong>The short bright line</strong> is labelled an alpha particle. <strong>The faint wandering trails</strong> are labelled low-energy electrons.
        <br />
        &bull; <strong>The two long, thin trails at the top right</strong> are labelled &ldquo;high energy electrons or muons&rdquo;. The photographer says the muons are only &ldquo;probably&rdquo; there, and the picture alone cannot tell an electron&rsquo;s trail from a muon&rsquo;s. So this page does not say which trail is a muon.
        <br />
        &bull; <strong>Why it is here:</strong> it shows that fast particles from space really do arrive at the ground, and that a cloud chamber lets you see them. It is not a measurement and gives no number.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Photographed</em> by one person in a small cloud chamber, then labelled by them on a slide.
      </figcaption>
    </figure>
  )
}
