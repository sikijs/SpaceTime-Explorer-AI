import type { CSSProperties } from 'react'
import { ARCSEC_PER_DEG, euclidNumbers, FIRST_RELEASE, moonAreaDeg2, MOON_WIDTH_DEG, SKY_AREA_DEG2, SURVEY_AREA } from '../physics/euclidChapter'
import { percentOfSkyText } from './EuclidChapterPictures'

// Our Eyes in Space, Chapter 7 (Euclid): the collapsed "Words and formulas" box (rule of 2026-11-07). The wording is Claude's DRAFT of 2026-12-23, for the owner's approval (CLAUDE.md §28.1).
// Before the run it gives every term but NO formula and no worked example, because the chapter's formulas (the share is the area over the whole sky's area; the Moons are the area over one Moon's area) would
// answer both predictions (CLAUDE.md §12); it says so. After the run it adds the formulas and worked examples. Every number comes from the physics module (CLAUDE.md §9). The sums are this page's own.

const entry: CSSProperties = { marginBottom: '0.4rem' }
const subhead: CSSProperties = { margin: '0.75rem 0 0.25rem', fontWeight: 'bold' }

export function EuclidChapterWordsBox({ afterRun }: { afterRun: boolean }) {
  const n = euclidNumbers()
  const sky = Math.round(SKY_AREA_DEG2).toLocaleString('en-US')
  return (
    <details style={{ margin: '0.75rem 0 1rem', padding: '0.5rem 0.75rem', border: '1px solid #ccc', borderRadius: '6px', fontSize: '0.875rem' }}>
      <summary style={{ cursor: 'pointer', fontWeight: 'bold' }}>Words and formulas</summary>
      <p style={subhead}>Words</p>
      <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
        <li style={entry}>
          <strong>Degree and square degree:</strong> a degree is a way to measure how far apart two things look in the sky: a full circle all the way round is 360 degrees, and the full Moon is about half a degree across (NASA). A <em>square degree</em> is a patch of sky that is one degree wide and one degree high, and it is how the area of a patch of sky is measured.
        </li>
        <li style={entry}>
          <strong>Arcsecond:</strong> a degree is divided into 60 arcminutes, and each arcminute into 60 arcseconds, so there are {ARCSEC_PER_DEG.toLocaleString('en-US')} arcseconds in a degree. It is used for very small patches, such as the picture of one of Hubble’s cameras.
        </li>
        <li style={entry}>
          <strong>Field of view:</strong> the patch of sky that a camera sees in one picture.
        </li>
        <li style={entry}>
          <strong>Survey:</strong> a telescope’s plan to photograph a large area of sky one patch after another and put the pictures together, to make a map.
        </li>
        <li style={entry}>
          <strong>Galaxy:</strong> stars, planets and vast clouds of gas and dust, all bound together by gravity (NASA, “Galaxy Basics”).
        </li>
        <li style={entry}>
          <strong>Dark matter and dark energy:</strong> NASA says that normal matter makes up 5 percent of the universe, dark matter 27 percent and dark energy 68 percent; ESA says that “95% of the Universe is made up of dark matter and dark energy”. Dark matter is the name for mass that is missing: ESA says “a typical galaxy’s missing mass is ten times larger than the mass of its visible stars”. Dark energy is the name for whatever is behind the fact that “the rate at which the Universe expands is accelerating” (ESA). They are the questions that Euclid was built for, and this chapter names them without explaining them: the Cosmology group does.
        </li>
        <li style={entry}>
          <strong>Weak gravitational lensing:</strong> matter “can act like a magnifying glass, bending and distorting light from galaxies and clusters behind it” (ESA). When the bending is slight, each galaxy’s shape is changed by only “a few percent”, so it can only be found by studying very many galaxies (ESA).
        </li>
        <li style={entry}>
          <strong>The cosmic web:</strong> this page’s own plain word for the way that galaxies are spread across the universe: in long threads and clumps, with huge empty spaces between them. No plain official page was found that defines it.
        </li>
        <li style={entry}>
          <strong>Data release:</strong> a day when a mission puts a batch of its data, such as pictures and lists of galaxies, in front of scientists and everyone else.
        </li>
        <li style={entry}>
          <strong>L2:</strong> the second Lagrange point, a spot about 1.5 million kilometres from Earth, on the far side from the Sun, where Webb and Euclid fly (from Chapters 0 and 6).
        </li>
        <li style={entry}>
          <strong>Log scale:</strong> a scale where each step is a multiple of the one before, used when numbers range from very small to very large.
        </li>
      </ul>

      <p style={subhead}>Formulas, with a worked example</p>
      {!afterRun && (
        <p style={{ margin: 0 }}>
          This chapter has a few formulas, and they are the answers to the predictions in disguise. They appear here after you press Run, with worked examples.
        </p>
      )}
      {afterRun && (
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li style={entry}>
            <strong>The whole sky’s area = 4π × (180 ÷ π)² square degrees.</strong> A sphere has 4π steradians, and one steradian is (180 ÷ π)² square degrees. Worked: 4 × 180 × 180 ÷ π = 129,600 ÷ 3.1416 = {sky} square degrees. No official page read states this; it is this page’s own sum.
          </li>
          <li style={entry}>
            <strong>Share of the sky = area ÷ the whole sky’s area.</strong> Worked, for the six-year survey: {SURVEY_AREA.paper.toLocaleString('en-US')} ÷ {sky} = {(n.surveyPercent / 100).toFixed(4)}, which is {percentOfSkyText(n.surveyPercent)}.
          </li>
          <li style={entry}>
            <strong>The Moon’s area = π × (width ÷ 2)².</strong> Worked: the full Moon is about {MOON_WIDTH_DEG} of a degree across (NASA), so π × {MOON_WIDTH_DEG / 2}² = {moonAreaDeg2().toFixed(5)} square degrees.
          </li>
          <li style={entry}>
            <strong>Number of full Moons = area ÷ the Moon’s area.</strong> Worked, for the first big release of {FIRST_RELEASE.date}: {FIRST_RELEASE.areaDeg2.toLocaleString('en-US')} ÷ {moonAreaDeg2().toFixed(5)} = {n.releaseMoons.toLocaleString('en-US', { maximumFractionDigits: 0 })} full Moons. ESA gives “9500 full Moons”; this page’s sum is a little more.
          </li>
          <li style={entry}>
            <strong>A camera’s field = width × height ÷ 3,600².</strong> Worked, for Hubble’s WFC3/UVIS camera, 162 by 162 arcseconds: 162 × 162 ÷ 12,960,000 = 0.002025 square degrees. (Used in Part 2.)
          </li>
        </ul>
      )}
    </details>
  )
}
