import type { CSSProperties, ReactNode } from 'react'
import {
  HORNOF_CUBE_SPEED_FRACTION,
  HORNOF_SPHERE_SPEED_FRACTION,
  apparentTurnDegrees,
  frontFaceWidth,
  photographWidth,
  trailingFaceWidth,
} from '../physics/rotatedObject'
import { Ext, linkItem } from './EnergyMomentumIntro'

// Spacetime Geometry 10, added detail (2 December 2026; wording: docs/audit/spacetime-geometry/10-enrichment-draft-wording.md, approved by the owner the same day):
// tutor points 8 to 11, one real picture, a source note and a "Going further" list. All of it comes after the tutor's explanation (§12). Every number comes from
// src/physics/rotatedObject.ts. TU Wien's press page and the paper's abstract and text (arXiv 2409.04296v1) were read on 2 December 2026.

const paragraphStyle: CSSProperties = { marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }
const captionStyle: CSSProperties = { fontSize: '0.8125rem', color: 'var(--text-muted)', margin: '0.5rem 0 1rem' }

export const HORNOF_CUBE_IMAGE = `${import.meta.env.BASE_URL}images/spacetime-rotated-cube/hornof-2024-fig5-cube-0p8c.png`

const f = (value: number, digits: number) => value.toFixed(digits)

function Point({ children }: { children: ReactNode }) {
  return <p style={paragraphStyle}>{children}</p>
}

export function MoreOnRotatedObject() {
  const cube = HORNOF_CUBE_SPEED_FRACTION
  const sphere = HORNOF_SPHERE_SPEED_FRACTION
  const front = frontFaceWidth(cube)
  const trailing = trailingFaceWidth(cube)
  const photo = photographWidth(cube)
  const turnCube = apparentTurnDegrees(cube)
  const flat = frontFaceWidth(sphere)
  const turn06 = apparentTurnDegrees(0.6)
  return (
    <div>
      <Point>
        <strong>8. A real photograph, taken in a laboratory.</strong> In 2025 a team at TU Wien and the University of Vienna (Hornof and others, in <em>Communications Physics</em>; a free version is arXiv
        2409.04296) reproduced this effect in a laboratory. TU Wien says Terrell and Penrose "independently concluded" in 1959 that fast-moving objects should appear rotated, and that until now "this effect has
        never been demonstrated"; the paper's abstract calls its result "the first experimental evidence of the Terrell effect in a laboratory setup". <strong>What they did:</strong> they used "fs-laser pulses and
        a gated intensified camera that allows gating times as short as 300 ps" to bring about "a virtual reduction of the speed of light to less than 2 m/s", and took pictures of light reflected from "deliberately
        Lorentz-contracted objects", a sphere and a cube. <strong>So nothing was moved close to the speed of light.</strong> The objects were built already contracted and the light was slowed, to recreate the
        photograph. <strong>A worked check with this page's rule.</strong> For the paper's cube at {cube}c the contraction is D = {f(front, 2)}, so the front face is {f(front, 2)} of a side wide, the trailing face
        is {f(trailing, 2)} and the photograph is {f(front, 2)} + {f(trailing, 2)} = <strong>{f(photo, 2)}</strong> wide, turned by <strong>{f(turnCube, 1)}°</strong>. For the paper's sphere at {sphere}c, D ={' '}
        <strong>{f(flat, 3)}</strong>, so every metre of its width is about {f(flat * 100, 1)} cm: the paper says "the sphere has to be virtually flat". (Our arithmetic.) <strong>What this means.</strong> A
        laboratory has produced a photograph of the kind this page predicts. <strong>Why it matters.</strong> It moves the turned look from a calculation to a measurement, though a measurement of a recreation,
        not of a cube at {cube}c.
      </Point>

      <figure style={{ margin: '1rem 0', padding: 0 }}>
        <img
          src={HORNOF_CUBE_IMAGE}
          alt="A dark picture with glowing red-orange outlines: a narrower shape at the left and a wider one at the right, with bright corners at the top right, several doubled vertical lines, and a thin white outline laid over everything."
          width={771}
          height={583}
          style={{ width: '100%', maxWidth: '640px', height: 'auto', borderRadius: '6px', display: 'block', backgroundColor: '#000' }}
        />
        <figcaption style={captionStyle}>
          <p style={{ margin: '0.25rem 0' }}>
            <strong>How to read this picture.</strong> It is a real photograph from the laboratory experiment, not a drawing made for this page, of a cube that the paper models as moving at {cube}c from left to
            right. The red-orange glow is the light the camera caught. <strong>The thin white lines are not part of the photograph:</strong> they are the authors' computer simulation, laid on top "to guide the view
            and verify our theoretical description". The picture is <strong>harder to read than this page's drawings.</strong> The paper says "the doubling of the front and back faces and the triplicate left upper
            front corner are confusing", and explains that the camera was near, so "the assumption of parallel ray projection is not valid".
          </p>
          <ul style={{ margin: '0.25rem 0', paddingLeft: '1.25rem' }}>
            <li>
              <strong>Look at</strong> the white outline and the glowing outline together. <strong>What it means:</strong> the simulation, made with the same rule as this page, lands on the glowing edges, so the
              photograph matches the prediction. <strong>Why it matters:</strong> it is a check of the rule against a real picture.
            </li>
            <li>
              <strong>Look at</strong> the extra shape beside the main one, and the doubled vertical lines. <strong>What it means:</strong> the picture shows more than one face side by side, as a turned cube
              would; the doubled lines come from the near camera, as the paper says. The paper does not label the faces in its caption, so this page does not either. <strong>Why it matters:</strong> it shows the
              limits of the page's drawing: a real camera near the cube does not give the clean flat picture of a camera very far away.
            </li>
          </ul>
          <p style={{ margin: '0.25rem 0 0' }}>
            <strong>Where the real picture comes from.</strong> <em>Measured:</em> the glowing picture, in the laboratory, by Hornof and others (credit "D. Hornof, V. Helm, E. de Dios Rodriguez, T. Juffmann, P.
            Haslinger and P. Schattschneider, arXiv:2409.04296 (2024), CC BY 4.0", the licence as the arXiv listing states it). <em>Calculated here:</em> nothing; the white lines were calculated by the authors.{' '}
            <em>Imagined:</em> the cube is not really moving: the object is built already contracted and the light is slowed. This picture is shown as the authors made it, unaltered, and carries no guess mark.
          </p>
        </figcaption>
      </figure>

      <Point>
        <strong>9. What the paper says about distance.</strong> The paper's own theory gives the same rule as this page and the same conditions. For the turn it writes "sin α = Δx/Δz = v/c", and for the
        contraction "cos β = … = √(1 − (v/c)²)", then "So β = α": the sine of the turn is the speed and its cosine is the contraction. <strong>A worked check.</strong> At 0.6c, sin α = 0.6 gives α ={' '}
        <strong>{f(turn06, 1)}°</strong>, and the contraction D = 0.8 gives cos β = 0.8, so β = <strong>{f((Math.acos(0.8) * 180) / Math.PI, 1)}°</strong> too. (Our arithmetic.) <strong>The condition:</strong> the paper
        says the turned look "applies only for parallel ray projections, i.e. for objects with an extension much smaller than their distance to the observer". Its simulation of a cube of 1 m side moving at {cube}c shows
        the difference: at 100 m "almost parallel illumination", and at 5 m "the distorted vertical edges are hyperbolae". <strong>What this means.</strong> The turned look is for a small object far from the camera; a
        near camera bends the edges. <strong>Why it matters.</strong> It is the same condition as this page's "a camera very far away", and it is why the real photograph above looks messier than the drawings.
      </Point>

      <Point>
        <strong>10. How sure are we, and what is still open.</strong> What is firm: the laboratory paper (a published result; its abstract and text were read, but not the published version in{' '}
        <em>Communications Physics</em>) and TU Wien's statement. What is our own arithmetic: the {f(front, 2)}, {f(trailing, 2)}, {f(photo, 2)}, {f(turnCube, 1)}°, {f(turn06, 1)}° and {f(flat * 100, 1)} cm.{' '}
        <strong>Not read:</strong> Terrell's and Penrose's 1959 papers themselves (this page's statements about them come from secondary sources and from TU Wien's sentence), Weisskopf's 1960 article in{' '}
        <em>Physics Today</em>, and the published <em>Communications Physics</em> version of the paper. <strong>What this means.</strong> The effect is now seen in the laboratory; the old papers are still unread
        here. <strong>Why it matters.</strong> A careful reader says which is which.
      </Point>

      <Point>
        <strong>11. Where next?</strong> This is the last experiment of this group. "Putting It All Together", below on this page, steps back and shows how the ten experiments fit together.
      </Point>

      <p style={{ ...paragraphStyle, fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
        <strong>Source note.</strong> Our own words, not from a page: the worked checks ({f(front, 2)}, {f(trailing, 2)}, {f(photo, 2)}, {f(turnCube, 1)}°, {f(turn06, 1)}°, {f(flat * 100, 1)} cm), the sentence that
        ties the paper to this page, the sentences that say what the picture shows, the long train and its sound, and the page's own geometry. Quotations and figures from TU Wien and from Hornof and others (the arXiv
        abstract and the arXiv text, both read on 2 December 2026) are marked. <strong>Not read:</strong> Terrell 1959, Penrose 1959, Weisskopf 1960, and the published <em>Communications Physics</em> version of the
        paper (so its licence is not known).
      </p>

      <div style={{ marginTop: '1rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        <h4 style={{ margin: '0 0 0.5rem' }}>Going further</h4>
        <ul style={{ marginTop: 0, paddingLeft: '1.25rem' }}>
          <li style={linkItem}>
            <Ext href="https://arxiv.org/abs/2409.04296">Hornof and others, "A Snapshot of Relativistic Motion: Visualizing the Terrell Effect"</Ext> (arXiv 2409.04296; the abstract; published in{' '}
            <em>Communications Physics</em>, 2025): the laboratory paper. Written for physicists.
          </li>
          <li style={linkItem}>
            <Ext href="https://arxiv.org/html/2409.04296v1">The same paper's text on arXiv (HTML version)</Ext>: the paper's figures, including the cube, and its theory section.
          </li>
          <li style={linkItem}>
            <Ext href="https://www.tuwien.at/en/all-news/news/spezielle-relativitaetstheorie-sichtbar-gemacht">TU Wien, "A Snapshot of Relativistic Motion: Special relativity made visible"</Ext>: the press page, in
            plain words (also above Part 1).
          </li>
          <li style={linkItem}>
            <Ext href="https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/abs/apparent-shape-of-a-relativistically-moving-sphere/DD30A7EBF858269BB2B258C29037AC67">
              Penrose, "The apparent shape of a relativistically moving sphere" (1959)
            </Ext>{' '}
            (the citation page only, behind a paywall): the original note, which could not be read.
          </li>
        </ul>
      </div>
    </div>
  )
}
