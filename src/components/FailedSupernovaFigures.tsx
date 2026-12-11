import type { CSSProperties } from 'react'

// Cosmic Horizons, Experiment 17 in the specification's numbering (the learner's 16), re-audit (2026-12-11): the introduction's picture. Draft wording:
// docs/audit/cosmic-horizons/17-reaudit-draft-wording.md, section 4 (owner's "all defaults"). The picture is NASA Space Place's photograph of the Andromeda galaxy (page "What
// is a light-year?", which the experiment already links); NASA's own caption on that page reads "An image of the Andromeda galaxy, as seen by NASA's GALEX observatory. Credit:
// NASA/JPL-Caltech", and the page stated no licence on what was read, so none is claimed. The caption describes what is visible in the file as saved (opened and looked at,
// 2026-12-11). It shows no vanished star and no black hole, so it gives neither prediction away and prefers neither reading of what the star became (§12). Our own wording, not
// from the page: the ultraviolet remark, the stars-in-front remark, and the young-stars remark.

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' }

export function AndromedaFigure() {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/cosmic-horizons-17/andromeda-galaxy-galex-nasa-jpl-caltech.jpg`}
        alt="A tilted spiral galaxy, blue-white along its arms with a yellowish glowing core, running from lower left to upper right across a black field. A small yellow-orange oval galaxy lies below and to the right of it. Many small yellow dots and a few larger blue ones are scattered over the black, and the top corners have a scalloped dark edge."
        width={800}
        height={600}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>The galaxy where it happened.</strong> A photograph of the Andromeda galaxy, the nearest large galaxy to ours, taken by NASA’s GALEX observatory. The blue-white swirl is Andromeda’s
        disc of stars; the yellow glow at the middle is its core; the small oval below it is a smaller galaxy beside it. The dots scattered over the black are stars of our own galaxy, in front of
        it. NASA’s Space Place page gives its distance as 2.5 million light-years, so we see it as it was 2.5 million years ago. The star in this experiment is one star among the billions in this
        picture, far too small to pick out. (GALEX looked at the sky in ultraviolet light, and the colours are chosen for display. That detail, and the remark about the stars in front, are ours, not
        from the page.)
        <br />
        <em>Credit: NASA/JPL-Caltech, from NASA Space Place, “What is a light-year?”.</em>
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the yellow glow at the middle and the blue-white arms. <strong>What it means:</strong> the arms are where young stars are; the glow is older ones. <strong>Why it
        matters:</strong> a massive star, the kind that ends in a collapse, is short-lived and is found among the young stars, so the places to look for a vanishing one are in the arms. (This
        explanation is ours, a standard account, not from the page.)
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a real photograph. <em>Calculated here:</em> nothing. <em>Imagined:</em> nothing. It shows no vanished star.
      </figcaption>
    </figure>
  )
}
