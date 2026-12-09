import type { CSSProperties } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 9, re-audit (2026-12-09): the introduction's picture. Draft wording: docs/audit/cosmic-horizons/09-reaudit-draft-wording.md, B
// (owner's "all defaults"). The caption describes only what is visible in the file as saved (checked by eye, 2026-12-09). Credit and licence as read on the
// Wikimedia Commons file page by a helper through a summarising tool; the licence line is to be read again on the page. The file is small (234 x 220 pixels).

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' }

export function JilaStrontiumFigure() {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/cosmic-horizons-9/jila-strontium-clock-blatt-2009.jpg`}
        alt="A dark photograph of laboratory equipment lit by blue laser light. Round windows of a chamber glow blue, a bright blue dot sits near the middle, and a blue beam crosses from the lower right towards the upper left."
        width={234}
        height={220}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>The inside of an atomic clock experiment at JILA, a laboratory in Colorado (photographed 20 May 2009).</strong>
        <br />
        <em>
          Credit: Sebastian Blatt, JILA, University of Colorado. Source: Wikimedia Commons, “JILA’s strontium optical atomic clock” (
          <ExternalLink href="https://commons.wikimedia.org/wiki/File:JILA%27s_strontium_optical_atomic_clock.jpg">commons.wikimedia.org</ExternalLink>
          ), shown unaltered. The Commons page gives it as public domain, a US government work (source: National Science Foundation).
        </em>
        <br />
        <strong>How to read this picture.</strong> This is a small, dark photograph, and it is an older experiment from the laboratory that later measured the gravitational effect across a millimetre.
        <br />
        &bull; <strong>The round, glowing windows</strong> are windows of the chamber that holds the atoms. Light has to get in and out, so the chamber has windows all round.
        <br />
        &bull; <strong>The blue beam</strong> crossing the picture is laser light. (That the beam is laser light is our reading of the picture.)
        <br />
        &bull; <strong>The bright blue dot near the middle</strong> is, as the Commons page describes the photograph, glowing strontium atoms. (We did not read the page ourselves; a helper did.)
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the bright blue dot. <strong>What it means:</strong> the atoms that a clock like this counts fit into a spot far smaller than the chamber around them. <strong>Why it
        matters:</strong> a clock built on atoms this small can be tested across a tiny height, and the next pages ask how small.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a real photograph of a real laboratory, taken on 20 May 2009. <em>Calculated here:</em> nothing.{' '}
        <em>Imagined:</em> nothing. It shows no clock reading and no height result.
      </figcaption>
    </figure>
  )
}
