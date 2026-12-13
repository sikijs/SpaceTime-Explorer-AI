import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { ExternalLink } from './TidalEffectExperiment'
import {
  DIPOLE_MEASUREMENTS,
  FIRAS_DIPOLE_AMPLITUDE_MK,
  FIRAS_DIPOLE_TEMPERATURE_K,
  GUIDE_ALPHA_PRESET,
  GUIDE_SPEED_MAX_KM_S,
  GUIDE_SPEED_MIN_KM_S,
  GUIDE_X_PRESET,
  KINEMATIC_ALPHA_RANGE,
  KINEMATIC_X_RANGE,
  MEASURED_SPEED_KM_S,
  MONOPOLE_TEMPERATURE,
  QUASAR_EXPECTED_AMPLITUDE,
  QUASAR_OBSERVED_AMPLITUDE,
  RELATIVE_VELOCITIES,
  dipoleMeasurementsAgreement,
  guideQuasarExpectation,
  guideSpeedFigures,
  kinematicDipoleRange,
  betaOf,
} from '../physics/microwaveDipole'

// Evidence and Imagination, Experiment 7, audit (Gravity 7 pass), Stage 3: the field guide, shown after the tutor's explanation.
// Wording: docs/audit/evidence-and-imagination/07-draft-wording-stage3.md, section C (owner's "all defaults", 2026-12-06).
// Sources, read on 2026-12-06: the whole text of the Planck 2018 overview (arXiv:1807.06205, through arXiv's web copy; Tables 2 and 3 read twice, not against the PDF); the text of the 2025 Colloquium (arXiv:2505.23526, from the
// PDF's streams; no figures or tables); NASA LAMBDA's "COBE DMR Images"; the abstract of Fixsen 2009; the abstracts of the quasar papers. The FIRAS values are the Colloquium's quotation of a 1994 paper that was not read.
// Not read: the 2022 and 2023 radio-galaxy papers, Ellis and Baldwin 1984, how the 2018 Planck release is calibrated, what the four coming surveys will do (only the section headings and the first paragraph of Section V).
// Our own wording, not from a source: the aberration pointer in section 5, the summary in section 7 and the two sliders. The single x and alpha of the CatWISE quasars are not known to this page; the sliders show the review's shaded
// ranges only, and the page keeps the paper's quoted "about 0.007". Every figure comes from the physics module (CLAUDE.md §9).

const paragraph: CSSProperties = { marginTop: 0, marginBottom: '0.5rem' }
const small: CSSProperties = { fontSize: '0.8125rem', marginTop: '0.25rem', marginBottom: '0.5rem' }
const n1 = (x: number) => x.toFixed(1)
const n2 = (x: number) => x.toFixed(2)
const n4 = (x: number) => x.toFixed(4)
const n6 = (x: number) => x.toFixed(6)
const th: CSSProperties = { textAlign: 'left', borderBottom: '2px solid #ccc', padding: '0.35rem 0.5rem' }
const td: CSSProperties = { verticalAlign: 'top', borderBottom: '1px solid #e5e5e5', padding: '0.35rem 0.5rem' }

const LINK = {
  overview: <ExternalLink href="https://arxiv.org/abs/1807.06205">Planck 2018 results. I. Overview (arXiv)</ExternalLink>,
  colloquium: <ExternalLink href="https://arxiv.org/abs/2505.23526">Colloquium: The Cosmic Dipole Anomaly (arXiv)</ExternalLink>,
  nasa: <ExternalLink href="https://lambda.gsfc.nasa.gov/product/cobe/dmr_image.html">NASA LAMBDA: COBE DMR Images</ExternalLink>,
  fixsen: <ExternalLink href="https://arxiv.org/abs/0911.1955">Fixsen 2009 (arXiv)</ExternalLink>,
  quasars2021: <ExternalLink href="https://arxiv.org/abs/2009.14826">The 2021 quasar paper (arXiv)</ExternalLink>,
  quasars2026: <ExternalLink href="https://arxiv.org/abs/2511.00822">The 2026 quasar reanalysis (arXiv)</ExternalLink>,
}

function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section style={{ marginTop: '1.5rem' }}>
      <h4 style={{ margin: '0 0 0.5rem', fontSize: '1rem' }}>
        {n}. {title}
      </h4>
      {children}
    </section>
  )
}

function Deeper({ items }: { items: ReactNode[] }) {
  return (
    <p style={{ ...small, color: 'var(--text-muted)' }}>
      <strong>Look further:</strong>{' '}
      {items.map((item, i) => (
        <span key={i}>
          {i > 0 && ' · '}
          {item}
        </span>
      ))}
    </p>
  )
}

// "Try it" 2's picture: the expected quasar dipole against the observed one on a ruler from 0 to 0.02, with the review's shaded range.
function QuasarBars({ expected }: { expected: number }) {
  const W = 640
  const x = (v: number) => 30 + (v / 0.02) * (W - 60)
  const range = kinematicDipoleRange(betaOf(MEASURED_SPEED_KM_S))
  return (
    <svg viewBox={`0 0 ${W} 164`} width="100%" style={{ background: '#0f172a', borderRadius: '6px', maxWidth: 700, display: 'block' }} role="img" aria-label="A ruler from 0 to 0.02 showing the expected size of the quasar dipole as a cyan bar with the review's shaded range, and the observed size, 0.01554, as a green bar.">
      <text x={30} y={14} fill="#e2e8f0" fontSize={12}>
        Size of the quasar pattern (D)
      </text>
      <line x1={x(0)} y1={46} x2={x(0.02)} y2={46} stroke="#94a3b8" />
      {[0, 0.005, 0.01, 0.015, 0.02].map((v) => (
        <g key={v}>
          <line x1={x(v)} y1={42} x2={x(v)} y2={50} stroke="#94a3b8" />
          <text x={x(v)} y={38} fill="#cbd5e1" fontSize={10} textAnchor="middle">
            {v}
          </text>
        </g>
      ))}
      <rect x={x(range.low)} y={58} width={x(range.high) - x(range.low)} height={14} fill="#164e63" />
      <text x={x(range.high) + 8} y={69} fill="#a5f3fc" fontSize={11}>
        the review’s shaded range, {n4(range.low)} to {n4(range.high)}
      </text>
      <rect x={x(0)} y={82} width={x(expected) - x(0)} height={16} fill="none" stroke="#22d3ee" strokeWidth={2} strokeDasharray="5 3" />
      <text x={30} y={114} fill="#67e8f9" fontSize={11}>
        Expected from our motion (your x and α): {n4(expected)}
      </text>
      <rect x={x(0)} y={122} width={x(QUASAR_OBSERVED_AMPLITUDE) - x(0)} height={16} fill="#15803d" />
      <text x={30} y={154} fill="#86efac" fontSize={11}>
        Observed in the quasar counts: {QUASAR_OBSERVED_AMPLITUDE} (a quoted figure; the paper’s expected value is “about {QUASAR_EXPECTED_AMPLITUDE}”)
      </text>
    </svg>
  )
}

export function MicrowaveDipoleFieldGuide() {
  const [speed, setSpeed] = useState<number>(Math.round(MEASURED_SPEED_KM_S))
  const [x, setX] = useState<number>(GUIDE_X_PRESET)
  const [alpha, setAlpha] = useState<number>(GUIDE_ALPHA_PRESET)
  const trial = guideSpeedFigures(speed)
  const q = guideQuasarExpectation(x, alpha)
  const top = guideQuasarExpectation(KINEMATIC_X_RANGE.high, KINEMATIC_ALPHA_RANGE.high)
  const agree = dipoleMeasurementsAgreement()
  const sun = RELATIVE_VELOCITIES.find((v) => v.id === 'sun-cmb')!
  return (
    <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '3px solid #0066cc' }}>
      <h3 style={{ margin: '0 0 0.5rem', color: '#0066cc' }}>Field guide: the sky’s warm side, and how well it has been tested</h3>
      <p style={paragraph}>
        You have now seen the pattern, the speed it gives and the second test. This guide is for anyone who wants to look further. Each section says where its facts come from. Links open in a new tab.
      </p>

      <Section n={1} title="Where the pattern points">
        <p style={paragraph}>
          The warm side of the sky lies at Galactic longitude {sun.longitudeDegrees}° and latitude {sun.latitudeDegrees}°. The Planck overview says this is “just inside the little-known constellation of Crater (near the boundary with Leo)”, and that its error ellipse is only “a few arcsec in radius”, so small that it is empty in most star catalogues. The size of the
          pattern is known to about 0.025 percent. <em>From the Planck 2018 overview.</em>
        </p>
        <Deeper items={[LINK.overview]} />
      </Section>

      <Section n={2} title="Measured five ways">
        <div style={{ overflowX: 'auto' }}>
          <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', minWidth: 560 }}>
            <thead>
              <tr>
                {['Experiment', 'Amplitude (µK)', 'Longitude (°)', 'Latitude (°)'].map((h) => (
                  <th key={h} style={th}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DIPOLE_MEASUREMENTS.map((m) => (
                <tr key={m.id}>
                  <td style={td}>{m.label}</td>
                  <td style={td}>
                    {m.amplitudeUk.value} ± {m.amplitudeUk.giveOrTake}
                  </td>
                  <td style={td}>{m.longitudeDegrees}</td>
                  <td style={td}>{m.latitudeDegrees}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ ...paragraph, marginTop: '0.5rem' }}>
          Every one of the five reaches the range of the last (Planck HFI, 2018). The five values span {n1(agree.spreadUk)} µK, which is about {n2(agree.spreadPercentOfHfi)} percent of the amplitude. The overview says the uncertainties are “dominated by systematic effects”. <em>From Table 2 of the Planck 2018 overview.</em>
        </p>
        <Deeper items={[LINK.overview]} />
      </Section>

      <Section n={3} title="Not only the Sun">
        <div style={{ overflowX: 'auto' }}>
          <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', minWidth: 560 }}>
            <thead>
              <tr>
                {['What', 'Speed (km/s)', 'Toward Galactic (l, b)'].map((h) => (
                  <th key={h} style={th}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {RELATIVE_VELOCITIES.map((v) => (
                <tr key={v.id}>
                  <td style={td}>{v.label}</td>
                  <td style={td}>
                    {v.speedKmS.value} ± {v.speedKmS.giveOrTake}
                  </td>
                  <td style={td}>
                    ({v.longitudeDegrees}°, {v.latitudeDegrees}°)
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ ...paragraph, marginTop: '0.5rem' }}>
          The overview adds these using “non-relativistic velocity addition” and “assuming uncorrelated errors”, so they are rough sums. <em>From Table 3 of the Planck 2018 overview.</em>
        </p>
        <Deeper items={[LINK.overview]} />
      </Section>

      <Section n={4} title="The satellite’s own motion as a ruler">
        <p style={paragraph}>
          Planck moves round the Sun, and that adds a smaller, known version of the same effect, which the overview calls the “orbital dipole”. In the 2015 data release, the overview says, the satellite’s calibration from 30 to 353 GHz “was based on the orbital dipole”: the effect was used as a ruler, because the satellite’s own speed is known very exactly. The 545 GHz
          channel was calibrated on Uranus and Neptune instead. <em>From the Planck 2018 overview. Not claimed: how the 2018 release does it, which was not read.</em>
        </p>
        <Deeper items={[LINK.overview]} />
      </Section>

      <Section n={5} title="The quasar test, explained">
        <p style={paragraph}>
          If we are moving, two things happen to faraway sources. Their light is Doppler-boosted, so a few more of them are bright enough to be counted on the side we move toward, and their positions bunch up on that side (aberration, Spacetime Geometry 7). The extra count should follow{' '}
          <strong>D = [2 + x(1 + α)] × β</strong>, where x is how quickly the counts rise as a survey goes deeper and α is the sources’ spectral index. Because 2 + x(1 + α) is bigger than 1, the pattern in the counts should be <strong>bigger</strong> than the microwave pattern by that factor. The review shades
          the expected value for x from {KINEMATIC_X_RANGE.low} to {KINEMATIC_X_RANGE.high} and α from {KINEMATIC_ALPHA_RANGE.low} to {KINEMATIC_ALPHA_RANGE.high}. <em>From the Colloquium (Eqs. 20 and 21); the aberration pointer is this page’s own.</em>
        </p>
        <Deeper items={[LINK.colloquium, LINK.quasars2021]} />
      </Section>

      <Section n={6} title="A test of the colours">
        <p style={paragraph}>
          A Doppler shift raises every frequency by the same small fraction, so the pattern should have the colour signature of the glow itself. COBE’s other instrument, FIRAS, measured the pattern’s colours and found them consistent with that, with a temperature of {FIRAS_DIPOLE_TEMPERATURE_K.value} ± {FIRAS_DIPOLE_TEMPERATURE_K.giveOrTake} K (at 95 percent confidence) and an amplitude of{' '}
          {FIRAS_DIPOLE_AMPLITUDE_MK.value} ± {FIRAS_DIPOLE_AMPLITUDE_MK.giveOrTake} mK. The review says this agrees with the glow’s average, {MONOPOLE_TEMPERATURE.value} ± {MONOPOLE_TEMPERATURE.giveOrTake} K, “lending credence to the kinematic interpretation of the dipole”. This checks the explanation of the microwave pattern. It says nothing about the quasars.{' '}
          <em>From the 1994 paper&rsquo;s abstract (read on 13 December 2026); the Colloquium prints the temperature with a plus sign, which is a typo.</em>
        </p>
        <Deeper items={[LINK.colloquium, LINK.fixsen, LINK.nasa]} />
      </Section>

      <Section n={7} title="What would settle it, and what to keep in mind">
        <p style={paragraph}>
          The review says that almost all of the samples used so far, except the CatWISE quasars, have too few sources to detect the expected motion dipole above about 1σ, which is the review authors’ view and not a settled point. It names four coming surveys that it expects to tell us more:
          <strong> SPHEREx, Euclid, Rubin/LSST and the Square Kilometre Array</strong>. Only the section headings and the first paragraph of that part of the review were read here, so nothing is said about what each survey will do. A settled result and a contested one can share a page: the microwave pattern has been measured by several satellites and
          checked in its colours, while the quasar and radio counts are still being argued over, by the authors of the review on one side and the authors of the 2026 reanalysis (3.27σ to 3.63σ) on the other. A reply by the review&rsquo;s authors (2026) says the quasars&rsquo; dipole is still anomalously high once clustering is allowed for, and newer radio and DESI papers point both ways (see Part 3&rsquo;s &ldquo;Newer work&rdquo;, read only as summaries). <em>From the Colloquium (its Sections IV and V); the summary is this page&rsquo;s own.</em>
        </p>
        <Deeper items={[LINK.colloquium, LINK.quasars2026]} />
      </Section>

      <Section n={8} title="Try it: how fast would we have to be moving?">
        <p style={paragraph}>
          Slide the speed and watch the temperatures. These are your own trial values, not measurements.
        </p>
        <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
          Speed: <strong>{speed} km/s</strong>
          {speed === Math.round(MEASURED_SPEED_KM_S) && ' (about the measured speed)'}
          <input
            type="range"
            min={GUIDE_SPEED_MIN_KM_S}
            max={GUIDE_SPEED_MAX_KM_S}
            step={1}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            aria-label="A trial speed, in kilometres per second"
            style={{ display: 'block', width: '100%', maxWidth: 700 }}
          />
        </label>
        <p style={{ ...small, marginBottom: '0.5rem' }}>
          Straight ahead: <strong>{n6(trial.aheadK)} K</strong> · straight behind: <strong>{n6(trial.behindK)} K</strong> · sideways: <strong>{n6(trial.sidewaysK)} K</strong> · difference ahead minus behind: <strong>{trial.differenceMk.toFixed(4)} mK</strong> · {n2(trial.overMeasured)} times the measured speed.
        </p>
      </Section>

      <Section n={9} title="Try it: how big should the quasar pattern be?">
        <p style={paragraph}>
          Choose x and α inside the ranges the review shades. The single x and α for this quasar sample were <strong>not found in the pages read</strong>, so this page keeps the paper’s quoted “about {QUASAR_EXPECTED_AMPLITUDE}” as its figure.
        </p>
        <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
          x = <strong>{x.toFixed(1)}</strong>
          <input
            type="range"
            min={KINEMATIC_X_RANGE.low}
            max={KINEMATIC_X_RANGE.high}
            step={0.1}
            value={x}
            onChange={(e) => setX(Number(e.target.value))}
            aria-label="x, the slope of the source counts"
            style={{ display: 'block', width: '100%', maxWidth: 700 }}
          />
        </label>
        <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
          α = <strong>{alpha.toFixed(1)}</strong>
          <input
            type="range"
            min={KINEMATIC_ALPHA_RANGE.low}
            max={KINEMATIC_ALPHA_RANGE.high}
            step={0.1}
            value={alpha}
            onChange={(e) => setAlpha(Number(e.target.value))}
            aria-label="alpha, the sources' spectral index"
            style={{ display: 'block', width: '100%', maxWidth: 700 }}
          />
        </label>
        <p style={{ ...small, marginBottom: '0.5rem' }}>
          Expected D = (2 + {x.toFixed(1)} × (1 + {alpha.toFixed(1)})) × β = {n2(q.factorOverCmbDipole)} × {n6(betaOf(MEASURED_SPEED_KM_S))} = <strong>{n4(q.expected)}</strong>. The observed {QUASAR_OBSERVED_AMPLITUDE} is <strong>{n2(q.observedOverExpected)} times</strong> that. At x = {KINEMATIC_X_RANGE.high} and α ={' '}
          {KINEMATIC_ALPHA_RANGE.high}, the largest value in the shaded ranges ({n4(top.expected)}), it is still {n2(top.observedOverExpected)} times.
        </p>
        <QuasarBars expected={q.expected} />
        <p style={small}>These are your own trial values on a quoted formula. They do not say what x and α really are for this sample.</p>
      </Section>

      <p style={{ ...small, marginTop: '1.5rem', color: 'var(--text-muted)' }}>
        <strong>What was read and what was not.</strong> Read in full on 13 December 2026: the Colloquium (text and figures; published in <em>Reviews of Modern Physics</em> 97, 041001 on 11 December 2025), the 2021 quasar paper, Bashir and others (2026, published in <em>The Astrophysical Journal</em>), the Planck 2018 overview (its tables checked against the PDF&rsquo;s page images), the dipole section of Planck 2018 III, Fixsen (2009), and Ellis and Baldwin (1984, an archive scan); NASA&rsquo;s pages on the dipole and the COBE maps (page text); the abstract of the 1994 COBE FIRAS paper. <strong>Read only as summaries (13 December 2026):</strong> the newer quasar and radio papers named in Part 3. <strong>Not read:</strong> the papers behind the 2022 and 2023 radio-galaxy results, the SRoll2.2 paper, how the 2018 Planck release is calibrated, and what the four coming surveys will do. <strong>Our own wording, not from a source:</strong> the aberration pointer in section 5, the summary in section 7 and the two sliders.{' '}
        <strong>The single x and α of the CatWISE quasars are not known to this page.</strong>
      </p>
    </div>
  )
}
