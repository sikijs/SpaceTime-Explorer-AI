import type { CSSProperties, ReactNode } from 'react'
import { BORISOV_2I, OUMUAMUA_1I } from '../physics/interstellarVisitor'
import { GUIDE_TIMELINE, JPL_LATER_FIT, NASA_AT_DISCOVERY, SPADA_FITS, discoverySpeedCheck, gasPushShareAt1Au, guideWorkedSum, orbitFitRows } from '../physics/interstellarVisitorGuide'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 24 in the specification's numbering (the learner's 23): the field guide, shown after the tutor's explanation so it gives away nothing before the
// learner has guessed (CLAUDE.md §12). Wording: docs/audit/cosmic-horizons/24-reaudit-draft-wording.md (owner's "approved", 2026-12-12). Numbers come from the physics modules (§9).
// Read as full text on 2026-12-12: Spada and others (the orbit this page uses) and the orbit parts of the discovery paper. Read as raw data: JPL's database and close-approach table.
// Read as page text: NASA's and ESA's 3I/ATLAS pages and NOIRLab's picture page. Our own wording, not from a source: section 3's worked sum and section 5.

const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' }
const cell = { padding: '0.45rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const n1 = (x: number): string => x.toFixed(1)
const n2 = (x: number): string => x.toFixed(2)
const n3 = (x: number): string => x.toFixed(3)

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

export function InterstellarVisitorFieldGuide() {
  const s = guideWorkedSum()
  const fits = orbitFitRows()
  const disc = discoverySpeedCheck()
  const push = gasPushShareAt1Au()
  return (
    <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: `6px solid ${GUIDE}` }}>
      <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>Field guide: the visitor, its orbit and what we know</h3>
      <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        <strong>What we are about to do.</strong> You have guessed, watched, read the results and heard the tutor. This guide gathers what is left in seven short sections, each marked with where its words come from. Nothing here changes the results.
      </p>

      <Section n={1} title="A second look at the comet">
        <figure style={{ margin: '0 0 0.75rem', padding: 0 }}>
          <img
            src={`${import.meta.env.BASE_URL}images/cosmic-horizons-24/gemini-north-3i-atlas.jpg`}
            alt="A picture of a comet on a black background. A cream-coloured glowing round head sits in the middle, with a faint tail trailing to the left. All around it, every star is smeared into a short streak made of red, green and blue dots, and a few bright stars show a rainbow-coloured streak."
            width={954}
            height={1142}
            decoding="async"
            style={{ display: 'block', maxWidth: '480px', width: '100%', height: 'auto', borderRadius: '6px' }}
          />
          <figcaption style={captionStyle}>
            <strong>Gemini North’s picture of the comet, September 2025.</strong> This is a real photograph. NOIRLab says it was made from exposures taken through four filters (red, green, blue and ultraviolet).
            <br />
            <strong>How to read it.</strong>
            <br />
            &bull; <strong>The cream-coloured head and the faint tail to the left</strong> are the comet. NOIRLab’s title for the picture is “Growing Tail of Interstellar Comet 3I/ATLAS”.
            <br />
            &bull; <strong>The coloured streaks</strong> are the background stars. NOIRLab says the comet stayed fixed in the middle of the telescope’s view while the exposures were taken, so the stars moved relative to it and show up as colourful streaks.
            <br />
            <strong>What to look for.</strong>
            <br />
            &bull; <strong>Look at</strong> the tail. <strong>What it means:</strong> a comet grows a tail as the Sun warms it (NASA’s “Comets” page). <strong>Why it matters:</strong> 3I/ATLAS behaves like a comet from our own solar system in this respect, so its look does not show where it came from; its path does.
            <br />
            &bull; <strong>Look at</strong> the streaks. <strong>What it means:</strong> the stars are not moving; the comet is, against the stars. <strong>Why it matters:</strong> the comet’s motion against the stars is what astronomers measure to work out its orbit.
            <br />
            &bull; <strong>Look at</strong> what is missing: a path. <strong>What it means:</strong> one picture shows where the comet was at one moment. <strong>Why it matters:</strong> its path, and how the Sun bent it, comes from many such measurements, which is what Pictures 1 and 2 are built from.
            <br />
            <strong>Where the picture comes from.</strong> <em>Measured:</em> by Gemini North, with the Gemini Multi-Object Spectrograph (International Gemini Observatory, NSF NOIRLab). <em>Calculated here:</em> nothing. <em>Imagined:</em> nothing; the colours come from the four filters.
            <br />
            <em>
              Credit: International Gemini Observatory/NOIRLab/NSF/AURA/Shadow the Scientist. Image Processing: J. Miller &amp; M. Rodriguez (International Gemini Observatory/NSF NOIRLab), T.A. Rector (University of Alaska Anchorage/NSF NOIRLab), M. Zamani (NSF NOIRLab). Licence: CC BY 4.0.
            </em>
          </figcaption>
        </figure>
      </Section>

      <Section n={2} title="Four statements, checked">
        <Label kind="quiz" />
        <Table
          head={['What people say', 'What the sources say', 'How sure']}
          minWidth={560}
          rows={[
            [
              '“The Sun bent its path by about 19 degrees.”',
              <>
                The bend is 2 arcsin(1 ÷ e), which is {n1(s.bendDegrees)} degrees for the orbit this page uses, and {n1(fits[1].bendDegrees)} degrees for JPL’s later fit. Wikipedia’s “angle between the asymptotes”, {n1(s.asymptoteAngleDegrees)} degrees, is a different number: it is 180 degrees plus the bend.
              </>,
              'Calculated from the orbit; no source states the bend itself.',
            ],
            [
              '“It sped up as it fell towards the Sun.”',
              <>
                NASA’s FAQ gives {NASA_AT_DISCOVERY.mph.toLocaleString('en-US')} miles an hour ({n1(disc.nasaKmS)} km/s) at discovery, {Math.round(NASA_AT_DISCOVERY.distanceFromSunKm / 1e6)} million km from the Sun, and 153,000 miles an hour ({n1(s.speedAtClosestKmS)} km/s) at its closest approach. The Sun’s gravity alone gives {n1(disc.modelKmS)} km/s at that distance and {n1(s.speedAtClosestKmS)} km/s
                at the closest approach, with {n1(s.speedFarAwayKmS)} km/s far away.
              </>,
              'Strong: two NASA figures and a calculation agree.',
            ],
            [
              '“NASA says it left at the same speed as it came in.”',
              <>True of the speed far from the Sun ({n1(s.speedFarAwayKmS)} km/s), on the way in and on the way out. At the Sun it was going faster, {n1(s.speedAtClosestKmS)} km/s, and it slowed again as it left.</>,
              'A matter of where on the path.',
            ],
            [
              '“The comet’s own gas pushes it.”',
              <>
                Spada and others measured a tiny push (about {(push.pushAuPerDay2 * 1e8).toFixed(1)} × 10⁻⁸ AU/day² at 1 AU, against the Sun’s pull of {(push.sunPullAuPerDay2 * 1e4).toFixed(2)} × 10⁻⁴ AU/day²: about {n3(push.share * 100)} percent, our own comparison). The paper warns that its systematic uncertainties exceed its formal errors.
              </>,
              'A real but small effect; its exact size is uncertain.',
            ],
          ]}
        />
      </Section>

      <Section n={3} title="A worked sum">
        <Label kind="ours" />
        <p style={paragraph}>These are the page’s own calculations with the numbers the results use.</p>
        <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem' }}>
          <li>
            <strong>The orbit.</strong> Eccentricity {s.eccentricity}, closest approach {s.closestApproachAu} AU.
          </li>
          <li>
            <strong>The speed at closest approach.</strong> The square of the speed there is the square of the speed far away plus the square of the escape speed: {n1(s.speedFarAwayKmS)}² + {n1(s.escapeSpeedAtClosestKmS)}² gives {n1(s.speedAtClosestKmS)} km/s.
          </li>
          <li>
            <strong>The bend.</strong> 2 arcsin(1 ÷ {s.eccentricity}) = {n1(s.bendDegrees)} degrees. Counted from the Sun, the path sweeps through 180 + {n1(s.bendDegrees)} = {n1(s.asymptoteAngleDegrees)} degrees.
          </li>
          <li>
            <strong>The two earlier visitors, worked the same way.</strong> ʻOumuamua (e = {OUMUAMUA_1I.eccentricity}) is bent by {n1(s.oumuamuaBendDegrees)} degrees and Borisov (e = {BORISOV_2I.eccentricity}) by {n1(s.borisovBendDegrees)} degrees: the smaller the eccentricity, the bigger the bend.
          </li>
        </ul>
      </Section>

      <Section n={4} title="What has happened, and when">
        <Label kind="summary" />
        <Table head={['When', 'What', 'How it was read']} minWidth={520} rows={GUIDE_TIMELINE.map((r) => [r.when, r.what, r.how])} />
      </Section>

      <Section n={5} title="How sure are we?">
        <Label kind="ours" />
        <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem' }}>
          <li>
            <strong>Settled:</strong> that the comet came from outside the solar system, and the shape of its path to about three figures.
          </li>
          <li>
            <strong>Two versions of the orbit:</strong> this page uses the fit made before the passage near Jupiter (e = {n3(SPADA_FITS[1].eccentricity)}); NASA JPL’s later fit, made on {JPL_LATER_FIT.solutionDate}, has e = {n3(JPL_LATER_FIT.eccentricity)}. The speeds shown here agree to 0.1 km/s, and the bend changes by about {n2(fits[1].bendDegrees - fits[0].bendDegrees)} degrees.
          </li>
          <li>
            <strong>An estimate:</strong> the size of the gas push, whose systematic uncertainties exceed the formal ones.
          </li>
          <li>
            <strong>Not part of this experiment:</strong> what the comet is made of and how old it is. Weak links in this guide: JPL’s later fit was read as a database record, and the reason it differs is not stated; the physics of the gas push was not worked here.
          </li>
        </ul>
      </Section>

      <Section n={6} title="Where the sources differ">
        <Label kind="sources" />
        <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem' }}>
          <li>
            <strong>The eccentricity:</strong> Spada and others’ three fits give {SPADA_FITS.map((f) => n3(f.eccentricity)).join(', ')} ({SPADA_FITS.map((f) => f.label).join('; ')}); the discovery paper’s first fit gave 6.13 ± 0.02; JPL’s later fit gives {n3(JPL_LATER_FIT.eccentricity)}.
          </li>
          <li>
            <strong>The date of the closest approach:</strong> NASA’s FAQ says 30 October 2025; ESA, JPL and the papers say 29 October.
          </li>
          <li>
            <strong>Two speeds:</strong> NASA’s {n1(disc.nasaKmS)} km/s at discovery and {n1(s.speedAtClosestKmS)} km/s at the closest approach are at different places on the path, so they do not conflict with each other or with the {n1(s.speedFarAwayKmS)} km/s far away.
          </li>
        </ul>
        <p style={paragraph}>This page does not choose between the fits: they agree to the figures shown.</p>
      </Section>

      <Section n={7} title="Where the ideas come from, and where to go next">
        <p style={paragraph}>
          Orbits that close or stay open, and escape speeds, are the ideas of Gravity Experiment 6, and ESA’s{' '}
          <ExternalLink href="https://www.esa.int/Enabling_Support/Space_Transportation/Types_of_orbits">Types of orbits</ExternalLink> explains them for the Earth. The papers and pages behind the numbers are listed in Part 3. The next chapter turns from a visitor passing the Sun to our own galaxy and its nearest large neighbour.
        </p>
      </Section>
    </div>
  )
}
