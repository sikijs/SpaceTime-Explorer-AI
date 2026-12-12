import type { CSSProperties, ReactNode } from 'react'
import { CAPERS_LRD_Z9, DUN_AONGHASA } from '../physics/blackHoleGrowth'
import { DUN_AONGHASA_EDDINGTON_RATIO, DUN_AONGHASA_RANGE_SOLAR, GUIDE_TIMELINE, RACS_J0320_35, dunAonghasaFactor, guideAges, guideWorkedSum, systematicFactors } from '../physics/blackHoleGrowthGuide'
import { ExternalLink } from './TidalEffectExperiment'
import { commas, efficiencyPercent, myr, n1 } from './BlackHoleGrowthPictures'

// Cosmic Horizons, Experiment 23 in the specification's numbering (the learner's 22): the field guide, shown after the tutor's explanation so it gives away nothing before the
// learner has guessed (CLAUDE.md §12). Wording: docs/audit/cosmic-horizons/23-reaudit-draft-wording.md (owner's "all defaults", 2026-12-12). Numbers come from the physics modules (§9).
// Read as full text on 2026-12-12: the CAPERS-LRD-z9 discovery paper, Rusakov, Pacucci and Whalen. Read as page text: NASA's Chandra release and ESA's Euclid release. Abstract only: the
// Euclid paper (Wolf and others). Our own wording, not from a source: section 3's worked sum and section 5.

const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' }
const cell = { padding: '0.45rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }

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

function Table({ head, rows, minWidth }: { head: string[]; rows: ReactNode[][]; minWidth: number }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ borderCollapse: 'collapse', width: '100%', minWidth, fontSize: '0.875rem' }}>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} style={{ ...cell, fontWeight: 'bold' }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} style={cell}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function suns(x: number): string {
  return x >= 1e6 ? `${x < 1e7 ? n1(x / 1e6) : commas(x / 1e6)} million Suns` : `${commas(x)} Suns`
}

export function BlackHoleGrowthFieldGuide() {
  const s = guideWorkedSum()
  const sys = systematicFactors()
  const ages = guideAges()
  const dunFactor = dunAonghasaFactor()
  return (
    <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: `6px solid ${GUIDE}` }}>
      <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>Field guide: the little red dots, the speed limit and what we know</h3>
      <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        <strong>What we are about to do.</strong> You have guessed, watched, read the results and heard the tutor. This guide gathers what is left in seven short sections, each marked with where its words come from. Nothing here changes the results.
      </p>

      <Section n={1} title="A different kind of dot: the quasar Dún Aonghasa">
        <figure style={{ margin: '0 0 0.75rem', padding: 0 }}>
          <img
            src={`${import.meta.env.BASE_URL}images/cosmic-horizons-23/euclid-quasar-j1504.jpg`}
            alt="A dark square of sky dotted with faint stars and a few small galaxies in white, yellow and blue. Exactly at the centre is a small orange-red dot, with a larger white fuzzy galaxy a little to its lower right. A larger red blob sits near the top right."
            width={1200}
            height={1200}
            decoding="async"
            style={{ display: 'block', maxWidth: '520px', width: '100%', height: 'auto', borderRadius: '6px' }}
          />
          <figcaption style={captionStyle}>
            <strong>How to read this picture.</strong> This is a real picture from ESA’s Euclid space telescope. The small orange-red dot exactly at the centre of the square is a <strong>quasar</strong>, the very bright centre of a young galaxy, where a black hole is feeding. It is called
            J1504+6252, and ESA gives it the nickname Dún Aonghasa. Nothing in the picture is labelled. The other red blob, near the top right, is not the quasar. Euclid’s colours are chosen, not what an eye would see.
            <br />
            <strong>What to look for.</strong>
            <br />
            &bull; <strong>Look at</strong> how small and plain the red dot is, among many other galaxies. <strong>What it means:</strong> this is the most distant quasar found so far, seen as it was {myr(DUN_AONGHASA.esaAgeYears)} after the Big Bang (redshift {DUN_AONGHASA.redshift}), with a black hole of about {suns(DUN_AONGHASA.massSolar)}.
            <strong> Why it matters:</strong> a black hole this heavy, this early, is the same kind of puzzle as the one in this page, but it is a different object from CAPERS-LRD-z9 and a different kind of source from the six little red dots of the introduction.
            <br />
            &bull; <strong>Look at</strong> the other galaxies around it. <strong>What it means:</strong> they are at many different distances, and most are nearer. <strong>Why it matters:</strong> finding a quasar this far away in a field like this takes a search of a very large area of sky.
            <br />
            <strong>Where the picture comes from.</strong> <em>Measured:</em> by Euclid (ESA and the Euclid Consortium, with NASA); the black hole’s mass comes from Webb, as ESA says. <em>Calculated here:</em> nothing. <em>Imagined:</em> nothing, but the colours are assigned.
            <br />
            <em>Credit: ESA/Euclid/Euclid Consortium/NASA, Wolf et al. 2026 (CC BY-SA 3.0 IGO or ESA Standard Licence), unaltered.</em>
          </figcaption>
        </figure>
      </Section>

      <Section n={2} title="Four statements, checked">
        <Label kind="quiz" />
        <Table
          head={['What people say', 'What the source says', 'How sure']}
          minWidth={560}
          rows={[
            [
              `“CAPERS-LRD-z9’s black hole weighs ${suns(10 ** CAPERS_LRD_Z9.logMass)}.”`,
              <>
                That is the discovery paper’s “canonical” estimate, from one line in the spectrum. It gives a deliberately wide range of {suns(CAPERS_LRD_Z9.minMassSolar)} to {suns(CAPERS_LRD_Z9.maxMassSolar)}, says the method may be uncertain by {n1(sys.low)} to {n1(sys.high)} times at these distances, and did not measure how fast the black hole is feeding.
              </>,
              'An estimate with a wide range (paper read in full).',
            ],
            [
              '“A black hole feeding at the limit multiplies its mass by the same factor in every equal span of time.”',
              <>
                A published review says the e-folding time is about {Math.round(s.growthTimeYears / 1e6)} million years at {efficiencyPercent(s.efficiency)} percent efficiency. This page’s calculation gives {myr(s.growthTimeYears)}.
              </>,
              'Settled physics (review read in part).',
            ],
            [
              `“Dún Aonghasa’s black hole weighs ${suns(DUN_AONGHASA.massSolar)}.”`,
              <>
                ESA’s release says “360 million-sun-mass”. The paper’s abstract gives a reference estimate with a spread of about {n1(dunFactor)} times either way, and other ways of measuring it give {commas(Math.round(DUN_AONGHASA_RANGE_SOLAR.low / 1e6))} to {commas(Math.round(DUN_AONGHASA_RANGE_SOLAR.high / 1e6))} million Suns. It says the black hole is feeding at about {DUN_AONGHASA_EDDINGTON_RATIO.low} to {DUN_AONGHASA_EDDINGTON_RATIO.high} of the limit.
              </>,
              'An estimate (abstract only; full paper not read).',
            ],
            [
              '“A black hole has been seen feeding faster than the limit.”',
              <>
                NASA’s release says one object, RACS J0320-35 (about a billion Suns, seen {myr(RACS_J0320_35.ageYears)} after the Big Bang), is “estimated at {RACS_J0320_35.eddingtonRatio} times the Eddington limit”, and that if it has fed like that for long, it could have begun as a black hole of less than a hundred Suns.
              </>,
              'An estimate with an “if” (page read).',
            ],
          ]}
        />
      </Section>

      <Section n={3} title="A worked sum">
        <Label kind="ours" />
        <p style={paragraph}>This is the page’s own calculation, set out step by step, with the numbers the results use.</p>
        <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem' }}>
          <li>
            <strong>One growth time.</strong> At {efficiencyPercent(s.efficiency)} percent efficiency the mass is multiplied by 2.72 every {myr(s.growthTimeYears)}. At {n1(s.lowEfficiency * 100)} percent (a black hole that is not spinning) it is every {myr(s.lowGrowthTimeYears)}.
          </li>
          <li>
            <strong>How many growth times.</strong> From {s.seedSolar} Suns to {suns(s.targetSolar)} is a factor of {commas(s.targetSolar / s.seedSolar)}. The number of growth times is the natural logarithm of that, {n1(s.growthTimesNeeded)}.
          </li>
          <li>
            <strong>The time.</strong> {n1(s.growthTimesNeeded)} × {myr(s.growthTimeYears)} = {myr(s.neededYears)} at {efficiencyPercent(s.efficiency)} percent, and {n1(s.growthTimesNeeded)} × {myr(s.lowGrowthTimeYears)} = {myr(s.lowNeededYears)} at {n1(s.lowEfficiency * 100)} percent.
          </li>
          <li>
            <strong>The time available.</strong> A seed that begins to feed when the universe is 100 million years old, in a universe that is {myr(ages.capersYears)} old when we see CAPERS-LRD-z9, has {myr(s.availableYears)}.
          </li>
          <li>
            <strong>The smallest seed that fits at {efficiencyPercent(s.efficiency)} percent.</strong> {suns(s.smallestSeedSolar)} needs {n1(s.smallestGrowthTimes)} growth times, which is {myr(s.smallestYears)}, the whole time available.
          </li>
        </ul>
        <p style={paragraph}>These are what the model gives for a black hole that feeds at the limit all the time. It does not say how any real black hole grew.</p>
      </Section>

      <Section n={4} title="What has happened, and when">
        <Label kind="summary" />
        <Table head={['When', 'What', 'How it was read']} minWidth={520} rows={GUIDE_TIMELINE.map((r) => [r.when, r.what, r.how])} />
      </Section>

      <Section n={5} title="How sure are we?">
        <Label kind="ours" />
        <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem' }}>
          <li>
            <strong>Settled:</strong> the speed limit on how fast a black hole can take in gas, and that feeding at it multiplies the mass by the same factor in equal spans of time.
          </li>
          <li>
            <strong>Strong evidence:</strong> that the James Webb Space Telescope sees growing black holes very early in the history of the universe.
          </li>
          <li>
            <strong>An estimate with a wide range:</strong> the mass of CAPERS-LRD-z9’s black hole ({suns(CAPERS_LRD_Z9.minMassSolar)} to {suns(CAPERS_LRD_Z9.maxMassSolar)}), and the mass of Dún Aonghasa’s.
          </li>
          <li>
            <strong>Open:</strong> what the little red dots are, how any of these black holes grew, and whether they began heavy, fed faster than the limit, or have lower masses than first thought. Weak links in this guide: the seed’s start at 100 million years is a choice for the question, not a measurement; the Euclid paper was read only as an abstract; and no plain official page on the Eddington limit was found.
          </li>
        </ul>
      </Section>

      <Section n={6} title="Where the sources differ">
        <Label kind="sources" />
        <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem' }}>
          <li>
            <strong>The discovery paper</strong> says a seed from a single star, feeding exactly at the limit, would be too small; it would need either a heavy seed, or bursts of feeding faster than the limit. It calls this an inference, not a measurement.
          </li>
          <li>
            <strong>Pacucci and others, and Whalen and others,</strong> propose models in which the black holes begin heavy, in dense gas. They are models that reproduce the light of little red dots, not measurements of any one black hole’s mass.
          </li>
          <li>
            <strong>Rusakov and others, and NASA and ESA/Webb’s “black hole stars”,</strong> say the masses may be much lower than first thought, because of the gas around the black hole. Rusakov’s result is for other little red dots (at redshifts 3.4 to 6.7), not for CAPERS-LRD-z9, whose lowest mass was chosen so that it would still stand if that idea is right.
          </li>
          <li>
            <strong>ESA’s Euclid release</strong> says that Dún Aonghasa, which is feeding at a relatively slow rate, “must have” reached its mass in “extremely rapid growth episodes” early on.
          </li>
        </ul>
        <p style={paragraph}>This page does not choose between them.</p>
      </Section>

      <Section n={7} title="Where the ideas come from, and where to go next">
        <p style={paragraph}>
          This page used ideas from earlier experiments: the size of a black hole and the light from falling gas (Black Holes Experiments 1 and 8), how a seed may form (Black Holes Experiment 9), redshift and look-back time (Cosmic Horizons Experiment 5), and black holes that merge (Cosmic Horizons Experiments 17 to 19).
          The papers and pages behind the numbers are listed in Part 3, and for a plain account of the little red dots see <ExternalLink href="https://science.nasa.gov/missions/chandra/nasa-connects-little-red-dots-with-chandra-webb/">NASA: NASA connects little red dots with Chandra, Webb</ExternalLink>.
        </p>
      </Section>
    </div>
  )
}
