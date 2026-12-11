import type { CSSProperties, ReactNode } from 'react'
import { M87_RING_2017_TO_2021, SGR_A_STAR, distanceRatio, massRatio, shadowOverHorizon } from '../physics/blackHoleShadow'
import { GUIDE_TIMELINE, PHOTON_RING_SCALE, RING_SCALE_M87, ringToShadowSum, sourceDifferences } from '../physics/blackHoleShadowGuide'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 21 in the specification's numbering (the learner's 20): the field guide, shown after the tutor's explanation so it gives away nothing before the
// learner has guessed (CLAUDE.md §12). Wording: docs/audit/cosmic-horizons/21-reaudit-draft-wording.md (owner's "all defaults", 2026-12-11). Numbers come from the physics modules (§9).
// Read as full text on 2026-12-11: M87* Papers I and VI, Sagittarius A* Papers I and VI, arXiv:2509.24593, ESO eso1907 and eso2208, and the Max Planck release of January 2024.
// Read through page summaries only: the 2026 campaign note and the independent check. Our own wording, not from a source: section 3's worked sum and section 5.

const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' }
const cell = { padding: '0.45rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const f1 = (n: number) => n.toFixed(1)

function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section style={{ marginTop: '1.5rem', padding: '1rem 1.25rem', border: '1px solid var(--border-color, #ddd)', borderLeft: `6px solid ${GUIDE}`, borderRadius: '8px', fontSize: '0.9375rem' }}>
      <h4 style={{ margin: '0 0 0.75rem', color: GUIDE, fontSize: '1.125rem' }}>
        {n}. {title}
      </h4>
      {children}
    </section>
  )
}

function Label({ kind }: { kind: 'sources' | 'quiz' | 'ours' | 'summary' }) {
  const map = {
    sources: ['What the sources say, side by side', '#0369a1'],
    quiz: ['Statements people make, checked against the sources', '#b45309'],
    ours: ['Our own explanation, not a source’s', '#be185d'],
    summary: ['What the sources say, in our words', '#0369a1'],
  } as const
  const [text, color] = map[kind]
  return (
    <span style={{ display: 'inline-block', marginBottom: '0.5rem', marginRight: '0.5rem', padding: '0.1rem 0.5rem', fontSize: '0.75rem', fontWeight: 'bold', color: '#fff', backgroundColor: color, borderRadius: '4px' }}>
      {text}
    </span>
  )
}

function statements(): Array<{ q: string; verdict: string; answer: ReactNode }> {
  const ratio = shadowOverHorizon()
  return [
    {
      q: 'The picture is a photograph of the black hole.',
      verdict: 'Not quite.',
      answer: (
        <>
          A black hole gives out no light of its own. The picture shows hot gas glowing round it and, in the middle, the dark patch where light is missing. ESO calls the shadow “the closest we can come to an image of the black hole itself”
          (release eso1907).
        </>
      ),
    },
    {
      q: 'The dark patch is the black hole’s edge.',
      verdict: 'No.',
      answer: (
        <>
          The shadow is a different, larger circle. For a black hole that does not spin it is {ratio.toFixed(2)} times as wide as the event horizon (Table 2 and Picture 2). Spin changes this a little, and the page does not model it.
        </>
      ),
    },
    {
      q: 'The ring changes size from year to year.',
      verdict: 'No.',
      answer: (
        <>
          The 2017 to 2021 study finds a persistent ring of {M87_RING_2017_TO_2021.ringMicroarcsec} ± {M87_RING_2017_TO_2021.ringUncertainty} µas. What changes is the brightness round the ring: from 2017 to 2018 its brightest part moved by about 30
          degrees.
        </>
      ),
    },
    {
      q: 'The ring matching the calculated size proves general relativity is right.',
      verdict: 'It fits, but how tightly is still open.',
      answer: (
        <>
          The Sagittarius A* team finds the observed ring size within about 10 percent of the predictions for a spinning black hole (Sagittarius A* Paper VI). The masses and the ring-to-shadow link carry their own give-or-take, so how tightly the
          sizes test gravity is still being worked out.
        </>
      ),
    },
  ]
}

export function BlackHoleShadowFieldGuide() {
  const sum = ringToShadowSum()
  const diffs = sourceDifferences()
  return (
    <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: `6px solid ${GUIDE}` }}>
      <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>Field guide: the shadow, the ring and what we know</h3>
      <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        <strong>What we are about to do.</strong> You have guessed, watched, read the results and heard the tutor. This guide gathers what is left in seven short sections, each marked with where its words come from. Nothing here changes the results.
      </p>

      <Section n={1} title="The two pictures, on one scale">
        <figure style={{ margin: '0 0 0.75rem', padding: 0 }}>
          <img
            src={`${import.meta.env.BASE_URL}images/cosmic-horizons-21/eso2208-m87-and-sgra-side-by-side.jpg`}
            alt="Two square frames side by side, labelled M87* on the left and Sgr A* on the right. Each shows a glowing orange and yellow ring with a dark patch in the middle. The ring on the right is a little larger and lumpier, with two bright patches."
            width={1280}
            height={646}
            decoding="async"
            style={{ display: 'block', maxWidth: '640px', width: '100%', height: 'auto', borderRadius: '6px' }}
          />
          <figcaption style={captionStyle}>
            <strong>How to read this picture.</strong> This is the same pair of photographs as in Part 3, but ESO has put them on one scale, so the two rings can be compared directly. The labels name the black holes.
            <br />
            <strong>What to look for</strong>
            <br />
            &bull; <strong>Look at</strong> the two ring sizes. <strong>What it means:</strong> on one scale the rings are close in size: {f1(M87_RING_2017_TO_2021.ringMicroarcsec)} µas for M87* and {f1(SGR_A_STAR.ringMicroarcsec)} µas for Sagittarius A*.{' '}
            <strong>Why it matters:</strong> M87* is about {(Math.round(massRatio() / 100) * 100).toLocaleString('en-US')} times heavier than Sagittarius A*, yet the rings look about alike, because it is also about {(Math.round(distanceRatio() / 100) * 100).toLocaleString('en-US')} times farther away.
            <br />
            &bull; <strong>Look at</strong> the bright lumps. <strong>What it means:</strong> the glow is uneven, and different on the two. <strong>Why it matters:</strong> the lumps are the churning gas, and they change; the ring’s size does not.
            <br />
            <strong>Where the picture comes from.</strong> <em>Measured:</em> by the EHT Collaboration, from 2017 observations, turned into pictures by computer methods. <em>Calculated here:</em> nothing. <em>Imagined:</em> nothing.
            <br />
            <em>Credit: EHT Collaboration, from ESO release eso2208 (eso2208-eht-mwd, Creative Commons Attribution 4.0). I looked at the picture; its labels are ESO’s.</em>
          </figcaption>
        </figure>
      </Section>

      <Section n={2} title="Myth, fact or still open?">
        <Label kind="quiz" />
        <p style={paragraph}>Four things people say. Open each to see what the sources say.</p>
        {statements().map((s) => (
          <details key={s.q} style={{ marginBottom: '0.5rem' }}>
            <summary style={{ cursor: 'pointer', fontWeight: 'bold' }}>{s.q}</summary>
            <p style={{ ...paragraph, marginTop: '0.5rem' }}>
              <strong>{s.verdict}</strong> {s.answer}
            </p>
          </details>
        ))}
      </Section>

      <Section n={3} title="From ring to shadow: a worked sum">
        <Label kind="ours" />
        <p style={paragraph}>
          The EHT teams turn a ring size into a size for the black hole using a scaling factor they work out from computer models of the glowing gas. For M87* they find a factor of about {RING_SCALE_M87.typical} (between {RING_SCALE_M87.low} and{' '}
          {RING_SCALE_M87.high}), where the thinnest ring of light alone would give {PHOTON_RING_SCALE.low} to {PHOTON_RING_SCALE.high}. The factor is larger because the glowing gas also shines from outside that thinnest ring.
        </p>
        <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem' }}>
          <li>
            Ring {sum.ring} µas ÷ factor {sum.scale} = about <strong>{f1(sum.fromRing)} µas</strong> for the size scale GM ÷ (distance × c²).
          </li>
          <li>
            From the mass and distance directly, this page gets <strong>{f1(sum.fromMass)} µas</strong>, and the paper gives {sum.paper.value} ± {sum.paper.uncertainty} µas.
          </li>
          <li>The two routes agree within the paper’s give-or-take. That is the check: a ring that is about {sum.scale} times that size scale, and a mass and distance that give the same size scale.</li>
        </ul>
        <p style={paragraph}>This is a simplified version of what the teams do, and only the numbers for M87* are used here.</p>
      </Section>

      <Section n={4} title="What has happened, and when">
        <Label kind="summary" />
        <div style={{ overflowX: 'auto' }}>
          <table style={{ borderCollapse: 'collapse', width: '100%', minWidth: 520, fontSize: '0.875rem' }}>
            <thead>
              <tr>
                {['When', 'What', 'How it was read'].map((h) => (
                  <th key={h} style={{ ...cell, fontWeight: 'bold' }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {GUIDE_TIMELINE.map((row) => (
                <tr key={row.when + row.what}>
                  <td style={cell}>{row.when}</td>
                  <td style={cell}>{row.what}</td>
                  <td style={cell}>{row.how}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section n={5} title="How sure are we?">
        <Label kind="ours" />
        <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem' }}>
          <li>
            <strong>Strong:</strong> two rings have been measured, their sizes are close to what the black holes’ masses and distances give, and the ring of M87* has kept its size across 2017, 2018 and 2021.
          </li>
          <li>
            <strong>Weak links:</strong> each black hole’s mass carries its own give-or-take (Table 3); turning a ring into a shadow adds about 10 percent; this page’s formula leaves out spin; the independent 42 µas result is not by the EHT team and
            was read through a page summary only; and no page from the EHT’s own website could be read for this guide.
          </li>
        </ul>
      </Section>

      <Section n={6} title="Where the sources differ">
        <Label kind="sources" />
        <div style={{ overflowX: 'auto' }}>
          <table style={{ borderCollapse: 'collapse', width: '100%', minWidth: 560, fontSize: '0.875rem' }}>
            <thead>
              <tr>
                {['What', 'One source', 'Another', 'Why they differ'].map((h) => (
                  <th key={h} style={{ ...cell, fontWeight: 'bold' }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {diffs.map((d) => (
                <tr key={d.id}>
                  <td style={cell}>{d.thing}</td>
                  <td style={cell}>{d.one}</td>
                  <td style={cell}>{d.other}</td>
                  <td style={cell}>{d.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section n={7} title="What this guide does not tell you">
        <p style={paragraph}>
          It does not say how the gas glows, how the pictures are made from the dishes’ signals, or what spin does to the shadow. It does not say whether the match between ring and calculation is as tight as general relativity could be tested, because the
          teams themselves say that is still being worked out. For the sources, see the list in Part 3, and for a plain account see{' '}
          <ExternalLink href="https://www.eso.org/public/news/eso1907/">ESO’s release of the first M87* picture</ExternalLink>.
        </p>
      </Section>
    </div>
  )
}
