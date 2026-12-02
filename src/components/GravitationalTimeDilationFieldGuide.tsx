import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  GALILEO_DEVIATION,
  GALILEO_UNCERTAINTY,
  GPS_GRAVITY_GAIN_MICROSECONDS_PER_DAY,
  GPS_MOTION_LOSS_MICROSECONDS_PER_DAY,
  GRAVITY_PROBE_A_PPM_ESA,
  GRAVITY_PROBE_A_PPM_NASA_ABSTRACT,
  HAFELE_KEATING,
  JILA_2022_FRACTIONAL_UNCERTAINTY,
  POUND_REBKA_FRACTIONAL_SHIFT,
  POUND_REBKA_TOWER_METRES,
  galileoUncertaintyPercent,
  gpsNetMicrosecondsPerDay,
  gravityProbeToGalileoRatio,
  heightForFractionalShift,
  nistAluminiumClockFractionalUncertainty,
  towerFractionalGain,
  towerGainPerDaySeconds,
  yearsToGainOneSecond,
} from '../physics/gravitationalTimeDilationExperiment'
import { MUTED_COLOR, TEXT_COLOR, svgStyle } from './GravitationalWaveExperiment'
import { listStyle, paragraph } from './TidalEffectExperiment'

// Gravity and Curved Spacetime, Experiment 2: "The gravitational time-dilation field guide" (docs/audit/gravity-and-curved-spacetime/
// 02-gravity7-draft-wording.md, section 3; the Gravity 7 standard of 2026-11-28). It opens after the tutor's explanation, because it says what
// the clocks do (§12). Every figure is a constant or a function in the physics module, with its source. The pages were read on 2 December
// 2026 through a summarising tool, not word for word.

const BASE = import.meta.env.BASE_URL
export const GPS_IMAGE = `${BASE}images/gravity-time/gps-block-iif-nasa-art.jpg`

const GUIDE = '#7c3aed'
const AMBER = '#f59e0b'
const TEAL = '#2dd4bf'
const PINK = '#f472b6'
const INDIGO = '#818cf8'

// ---- the links (read on 2 December 2026) ----
interface GuideLinkData {
  href: string
  label: string
  what: string
}

export const GUIDE_LINKS: Record<string, GuideLinkData> = {
  nist2010: {
    href: 'https://www.nist.gov/news-events/news/2010/09/nist-pair-aluminum-atomic-clocks-reveal-einsteins-relativity-personal-scale',
    label: 'NIST: "Pair of Aluminum Atomic Clocks Reveal Einstein’s Relativity at a Personal Scale"',
    what: 'the 2010 release: one clock raised 33 centimeters, and the higher one ran slightly faster. (NIST; released 23 September 2010.)',
  },
  jila2022: {
    href: 'https://www.colorado.edu/jila/2022/02/16/jila-atomic-clocks-measure-einsteins-general-relativity-millimeter-scale',
    label: 'JILA: "JILA Atomic Clocks Measure Einstein’s General Relativity at Millimeter Scale"',
    what: 'the 2022 release: the effect measured across a single cloud of ultracold atoms about a millimeter tall. (JILA; 16 February 2022.)',
  },
  chou2010: {
    href: 'https://pubmed.ncbi.nlm.nih.gov/20929843',
    label: 'Chou, Hume, Rosenband and Wineland, "Optical Clocks and Relativity", Science 329 (24 September 2010)',
    what: 'the original paper. Only the abstract could be read (on PubMed; the Science page returned an access error): it says the team could detect time dilation from a height change of less than 1 meter.',
  },
  bothwell2022: {
    href: 'https://arxiv.org/abs/2109.12238',
    label: 'Bothwell and others, "Resolving the gravitational redshift across a millimetre-scale atomic sample", Nature 602 (2022)',
    what: 'the original JILA paper. The free arXiv copy of the abstract was read; the Nature page itself was not.',
  },
  poundObit: {
    href: 'https://physicstoday.aip.org/obituaries/robert-vivian-pound',
    label: 'Physics Today (AIP): "Robert Vivian Pound" (1 September 2010)',
    what: 'an obituary that describes the 1959–60 tower experiment, with its size of effect: 2.5 × 10⁻¹⁵ over the 23-meter tower. The original 1960 paper could not be read.',
  },
  poundGazette: {
    href: 'https://news.harvard.edu/gazette/story/2012/10/robert-vivian-pound/',
    label: 'Harvard Gazette: "Robert Vivian Pound" (15 October 2012)',
    what: 'Harvard’s memorial minute: "the first accurate terrestrial measurement of the ‘gravitational red shift’".',
  },
  usno: {
    href: 'https://www.dvidshub.net/news/printable/407785',
    label: 'US Naval Observatory: "USNO Marks 50 Year Anniversary of Breakthrough Relativity Experiment" (22 October 2021)',
    what: 'the flying-clocks experiment of 1971, with the predicted and measured clock differences. The original 1972 paper could not be read.',
  },
  gpaNtrs: {
    href: 'https://ntrs.nasa.gov/citations/19810032669',
    label: 'NASA Technical Reports Server: Vessot, Levine and others, "Test of relativistic gravitation with a space-borne hydrogen maser"',
    what: 'the abstract of the Gravity Probe A paper (record dated 29 December 1980).',
  },
  esaGalileo: {
    href: 'https://www.esa.int/Applications/Navigation/Galileo_satellites_prove_Einstein_s_Relativity_Theory_to_highest_accuracy_yet',
    label: 'ESA: "Galileo satellites prove Einstein’s Relativity Theory to highest accuracy yet" (4 December 2018)',
    what: 'a plain account of the 2018 test, and of Gravity Probe A’s result "to within 140 parts per million".',
  },
  esaGssc: {
    href: 'https://gssc.esa.int/news/galileo-general-relativity-tests-published/',
    label: 'ESA GNSS Science Support Centre: "Galileo General Relativity tests published" (10 December 2018)',
    what: 'the two research teams, the more than a thousand days of data, and links to both papers.',
  },
  delva: {
    href: 'https://arxiv.org/abs/1812.03711',
    label: 'Delva and others, "A gravitational redshift test using eccentric Galileo satellites", Physical Review Letters (7 December 2018)',
    what: 'the original paper (free arXiv copy): the result (+0.19 ± 2.48) × 10⁻⁵ and a 5.6-fold improvement on Gravity Probe A.',
  },
  herrmann: {
    href: 'https://arxiv.org/abs/1812.09161',
    label: 'Herrmann and others, "Test of the Gravitational Redshift with Galileo Satellites in an Eccentric Orbit", Physical Review Letters (7 December 2018)',
    what: 'the second team’s paper (free arXiv copy). Only the abstract was read: it says the uncertainty is "reduced by more than a factor 4" against Gravity Probe A. Its own number was not obtained.',
  },
  nistSecond: {
    href: 'https://www.nist.gov/si-redefinition/second-future',
    label: 'NIST: "Second: The Future"',
    what: 'why optical clocks may become the new definition of the second. (NIST; updated 25 September 2023.)',
  },
  bipm: {
    href: 'https://bipm.org/faq-redefinition-second',
    label: 'BIPM: "Frequently Asked Questions concerning the Redefinition of the Second"',
    what: 'the timetable for the decision, up to 2030. (The page says it was last updated 13 October 2026.)',
  },
  nistHow: {
    href: 'https://www.nist.gov/atomic-clocks/how-do-atomic-clocks-work',
    label: 'NIST: "How Do Atomic Clocks Work?"',
    what: 'how atomic clocks are built, and how good the best ones are. (NIST; updated 21 August 2026.)',
  },
  nistEinstein: {
    href: 'https://www.nist.gov/atomic-clocks/a-powerful-tool-for-science/putting-einstein-test',
    label: 'NIST: "Putting Einstein to the Test"',
    what: 'tests of this effect on aircraft, satellites and in the lab, and the GPS corrections of 7, 45 and 38 microseconds a day. (NIST; updated 17 April 2025.)',
  },
  esaAces: {
    href: 'https://www.esa.int/Science_Exploration/Human_and_Robotic_Exploration/ACES_Atomic_Clock_Ensemble_in_Space',
    label: 'ESA: "ACES: Atomic Clock Ensemble in Space" (20 August 2025)',
    what: 'the clocks that went to the International Space Station in April 2025, and what they will compare.',
  },
}

export const FIELD_GUIDE_AFTER_TUTOR_LINK_IDS = [
  'chou2010',
  'bothwell2022',
  'delva',
  'herrmann',
  'gpaNtrs',
  'esaGalileo',
  'esaAces',
  'nistSecond',
  'bipm',
  'poundObit',
  'poundGazette',
  'usno',
]

function GuideLinks({ ids, title = 'Go deeper' }: { ids: string[]; title?: string }) {
  return (
    <div style={{ marginTop: '0.75rem', fontSize: '0.875rem' }}>
      <p style={{ margin: '0 0 0.25rem', fontWeight: 'bold', color: GUIDE }}>{title}</p>
      <ul style={{ ...listStyle, marginBottom: 0 }}>
        {ids.map((id) => {
          const link = GUIDE_LINKS[id]
          return (
            <li key={id} style={{ marginBottom: '0.25rem' }}>
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>{' '}
              &mdash; {link.what}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export function GuideLinkList({ ids }: { ids: string[] }) {
  return (
    <ul style={{ marginTop: 0, marginBottom: 0, paddingLeft: '1.25rem' }}>
      {ids.map((id) => {
        const link = GUIDE_LINKS[id]
        return (
          <li key={id}>
            <a href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label}
            </a>{' '}
            &mdash; {link.what}
          </li>
        )
      })}
    </ul>
  )
}

function Section({ n, title, label, children }: { n: number; title: string; label: Kind; children: ReactNode }) {
  return (
    <section
      style={{
        marginTop: '1.5rem',
        padding: '1rem 1.25rem',
        border: '1px solid var(--border-color, #ddd)',
        borderLeft: `6px solid ${GUIDE}`,
        borderRadius: '8px',
        fontSize: '0.9375rem',
      }}
    >
      <h4 style={{ margin: '0 0 0.5rem', color: GUIDE, fontSize: '1.125rem' }}>
        {n}. {title}
      </h4>
      <KindLabel kind={label} />
      {children}
    </section>
  )
}

type Kind = 'measured' | 'ours' | 'open'

function KindLabel({ kind }: { kind: Kind }) {
  const text =
    kind === 'measured'
      ? 'Fact: measured, as reported by the sources named here'
      : kind === 'ours'
        ? 'Our own explanation or arithmetic, not a claim of any source'
        : 'Still open'
  const color = kind === 'measured' ? '#0f766e' : kind === 'ours' ? '#7c3aed' : '#b45309'
  return (
    <span
      style={{
        display: 'inline-block',
        marginBottom: '0.5rem',
        padding: '0.1rem 0.5rem',
        fontSize: '0.75rem',
        fontWeight: 'bold',
        color: '#fff',
        backgroundColor: color,
        borderRadius: '4px',
      }}
    >
      {text}
    </span>
  )
}

function Figure({ children, caption }: { children: ReactNode; caption: ReactNode }) {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      {children}
      <figcaption style={{ marginTop: '0.5rem', fontSize: '0.8125rem' }}>{caption}</figcaption>
    </figure>
  )
}

// ---- number formatting ----
const SUP: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻', '+': '' }
const sup = (n: number | string) => String(n).split('').map((c) => SUP[c] ?? c).join('')
export function sci(value: number, digits = 2): string {
  if (value === 0) return '0'
  const [mantissa, exponent] = value.toExponential(digits).split('e')
  return `${mantissa} × 10${sup(Number(exponent))}`
}
export function lengthText(metres: number): string {
  if (metres >= 1) return `${metres.toPrecision(3)} m`
  if (metres >= 0.01) return `${(metres * 100).toPrecision(3)} cm`
  if (metres >= 0.001) return `${(metres * 1000).toPrecision(3)} mm`
  return `${(metres * 1e6).toPrecision(3)} µm`
}
export function timeText(seconds: number): string {
  if (seconds >= 1) return `${seconds.toPrecision(3)} s`
  if (seconds >= 1e-3) return `${(seconds * 1e3).toPrecision(3)} ms`
  if (seconds >= 1e-6) return `${(seconds * 1e6).toPrecision(3)} µs`
  if (seconds >= 1e-9) return `${(seconds * 1e9).toPrecision(3)} ns`
  return `${(seconds * 1e12).toPrecision(3)} ps`
}
export function yearsText(years: number): string {
  if (years >= 1e9) return `${(years / 1e9).toPrecision(3)} billion years`
  if (years >= 1e6) return `${(years / 1e6).toPrecision(3)} million years`
  if (years >= 1e3) return `${Math.round(years).toLocaleString('en-US')} years`
  return `${years.toPrecision(3)} years`
}

// ---- section 3: the interactive element ----
export function HeightSlider() {
  const [heightExp, setHeightExp] = useState(0) // height = 10^heightExp metres, from 1 cm to 1 km
  const [clockExp, setClockExp] = useState(-17.5) // fractional uncertainty = 10^clockExp
  const height = 10 ** heightExp
  const clockFraction = 10 ** clockExp
  const nist = nistAluminiumClockFractionalUncertainty()
  return (
    <div style={{ margin: '1rem 0', padding: '1rem', border: '1px solid var(--border-color, #ddd)', borderRadius: '8px' }}>
      <p style={{ ...paragraph, fontWeight: 'bold' }}>Try it: how high before two clocks disagree?</p>
      <label style={{ display: 'block', marginBottom: '0.25rem' }}>
        Height between two identical clocks: <strong data-testid="height-value">{lengthText(height)}</strong>
      </label>
      <input
        type="range"
        min={-2}
        max={3}
        step={0.05}
        value={heightExp}
        onChange={(e) => setHeightExp(Number(e.target.value))}
        aria-label="Height between the two clocks, from 1 centimeter to 1 kilometer"
        style={{ width: '100%' }}
      />
      <table style={{ marginTop: '0.5rem', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
        <tbody>
          <tr>
            <td style={{ padding: '0.2rem 1rem 0.2rem 0' }}>The higher clock runs fast by this fraction</td>
            <td data-testid="height-fraction"><strong>{sci(towerFractionalGain(height))}</strong></td>
          </tr>
          <tr>
            <td style={{ padding: '0.2rem 1rem 0.2rem 0' }}>Time it gains in one day</td>
            <td data-testid="height-day"><strong>{timeText(towerGainPerDaySeconds(height))}</strong></td>
          </tr>
          <tr>
            <td style={{ padding: '0.2rem 1rem 0.2rem 0' }}>Time until it is one second ahead</td>
            <td data-testid="height-years"><strong>{yearsText(yearsToGainOneSecond(height))}</strong></td>
          </tr>
        </tbody>
      </table>

      <p style={{ ...paragraph, marginTop: '1rem' }}>
        Now turn it round. A clock is only as good as its <strong>fractional uncertainty</strong>: the fraction by which its rate might be off.
        Choose how good a clock is, and see the smallest height difference it could tell apart.
      </p>
      <label style={{ display: 'block', marginBottom: '0.25rem' }}>
        Clock&rsquo;s fractional uncertainty: <strong data-testid="clock-value">{sci(clockFraction)}</strong>
      </label>
      <input
        type="range"
        min={-21}
        max={-16}
        step={0.05}
        value={clockExp}
        onChange={(e) => setClockExp(Number(e.target.value))}
        aria-label="A clock's fractional uncertainty, from 1 in 10 to the 16 to 1 in 10 to the 21"
        style={{ width: '100%' }}
      />
      <div style={{ margin: '0.5rem 0', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <button type="button" className="toggle-button" onClick={() => setClockExp(Math.log10(nist))}>
          NIST aluminium clock ({sci(nist)})
        </button>
        <button type="button" className="toggle-button" onClick={() => setClockExp(Math.log10(JILA_2022_FRACTIONAL_UNCERTAINTY))}>
          JILA strontium clock ({sci(JILA_2022_FRACTIONAL_UNCERTAINTY, 1)})
        </button>
      </div>
      <p style={paragraph}>
        Smallest height difference it could tell apart: <strong data-testid="clock-height">{lengthText(heightForFractionalShift(clockFraction))}</strong>
      </p>
    </div>
  )
}

// ---- section 4: the staircase of tests ----
const CHART_W = 640
const CHART_H = 330

function LogBar({ y, value, min, max, left, width, color, label, valueText }: {
  y: number
  value: number
  min: number
  max: number
  left: number
  width: number
  color: string
  label: string
  valueText: string
}) {
  const share = (Math.log10(value) - Math.log10(min)) / (Math.log10(max) - Math.log10(min))
  const barWidth = Math.max(4, width * share)
  return (
    <g>
      <text x={left - 8} y={y + 14} textAnchor="end" fontSize="12" fill={TEXT_COLOR}>{label}</text>
      <rect x={left} y={y} width={barWidth} height={20} fill={color} rx={3} />
      <text x={left + barWidth + 8} y={y + 15} fontSize="12" fill={TEXT_COLOR}>{valueText}</text>
    </g>
  )
}

export function TestsChart() {
  const left = 210
  const width = 250
  const nist = nistAluminiumClockFractionalUncertainty()
  return (
    <svg
      viewBox={`0 0 ${CHART_W} ${CHART_H}`}
      role="img"
      aria-label={`A chart in two panels. Panel A: how close satellites and a rocket came to the predicted gravitational redshift. Gravity Probe A, ${GRAVITY_PROBE_A_PPM_ESA} parts per million (ESA); the Galileo satellites, ${sci(GALILEO_UNCERTAINTY, 2)}, about ${galileoUncertaintyPercent().toFixed(4)} percent. Panel B: how steady the best clocks are. The NIST aluminium clock, ${sci(nist)}; the JILA strontium clock, ${sci(JILA_2022_FRACTIONAL_UNCERTAINTY, 1)}. A shorter bar means a tighter result.`}
      style={svgStyle}
    >
      <rect x={0} y={0} width={CHART_W} height={CHART_H} fill="#0b1020" rx={8} />
      <text x={16} y={24} fontSize="13" fontWeight="bold" fill={TEXT_COLOR}>Panel A: how closely the prediction was confirmed (a shorter bar is tighter)</text>
      <LogBar y={42} value={GRAVITY_PROBE_A_PPM_ESA * 1e-6} min={1e-6} max={1e-3} left={left} width={width} color={AMBER} label="Gravity Probe A, 1976 (ESA)" valueText={`${GRAVITY_PROBE_A_PPM_ESA} ppm`} />
      <LogBar y={70} value={GRAVITY_PROBE_A_PPM_NASA_ABSTRACT * 1e-6} min={1e-6} max={1e-3} left={left} width={width} color={MUTED_COLOR} label="same, NASA abstract summary" valueText={`${GRAVITY_PROBE_A_PPM_NASA_ABSTRACT} ppm (not resolved)`} />
      <LogBar y={98} value={GALILEO_UNCERTAINTY} min={1e-6} max={1e-3} left={left} width={width} color={TEAL} label="Galileo 5 and 6, 2018" valueText={`${(GALILEO_UNCERTAINTY * 1e6).toFixed(1)} ppm`} />
      <text x={left} y={142} fontSize="11" fill={MUTED_COLOR}>log scale: each step across is 10 times larger (1 ppm to 1,000 ppm)</text>

      <text x={16} y={186} fontSize="13" fontWeight="bold" fill={TEXT_COLOR}>Panel B: how steady the best clocks are (a different kind of number)</text>
      <LogBar y={204} value={nist} min={1e-21} max={1e-16} left={left} width={width} color={INDIGO} label="NIST aluminium clock" valueText={sci(nist)} />
      <LogBar y={232} value={JILA_2022_FRACTIONAL_UNCERTAINTY} min={1e-21} max={1e-16} left={left} width={width} color={PINK} label="JILA strontium clock, 2022" valueText={sci(JILA_2022_FRACTIONAL_UNCERTAINTY, 1)} />
      <text x={left} y={276} fontSize="11" fill={MUTED_COLOR}>log scale: each step across is 10 times larger (10⁻²¹ to 10⁻¹⁶)</text>
      <text x={CHART_W / 2} y={312} fontSize="11" fill={MUTED_COLOR} textAnchor="middle">Panel A and Panel B are on different scales and must not be compared with each other.</text>
    </svg>
  )
}

function TestsChartCaption() {
  const ratio = gravityProbeToGalileoRatio()
  return (
    <>
      <p style={{ margin: '0 0 0.5rem' }}>
        <strong>How to read this chart.</strong> It has two panels, each on its own scale. In both, a <em>shorter bar means a tighter, more exact
        result</em>. The scale is logarithmic: every step to the right is 10 times bigger, so a bar twice as long is not twice the number.
      </p>
      <ul style={{ ...listStyle, margin: '0 0 0.5rem' }}>
        <li><strong>Panel A (amber and teal bars)</strong> shows how closely two tests of clocks at different heights confirmed the prediction. &ldquo;ppm&rdquo; is
          parts per million: 140 ppm means within 140 in every million, or 0.014 percent. The amber bar is Gravity Probe A (1976), at the figure ESA gives. The grey
          bar is the figure in NASA&rsquo;s summary of the paper&rsquo;s abstract: the two sources disagree, and we have not resolved it. The teal bar is the Galileo
          satellites (2018).</li>
        <li><strong>Panel B (indigo and pink bars)</strong> is a different thing: how steady two of the best clocks are, as a fraction. It is not a test of the
          prediction, so it has its own scale.</li>
      </ul>
      <p style={{ margin: '0 0 0.5rem' }}><strong>A worked moment.</strong> Galileo&rsquo;s result is (+{(GALILEO_DEVIATION * 1e5).toFixed(2)} ± {(GALILEO_UNCERTAINTY * 1e5).toFixed(2)}) × 10⁻⁵. Its
        uncertainty is {(GALILEO_UNCERTAINTY * 1e6).toFixed(1)} parts per million, or {galileoUncertaintyPercent().toFixed(5)} percent. ESA&rsquo;s 140 ppm divided by
        {' '}{(GALILEO_UNCERTAINTY * 1e6).toFixed(1)} ppm is {ratio.toFixed(1)}, the &ldquo;5.6-fold improvement&rdquo; the paper states. (That division is this page&rsquo;s arithmetic.)</p>
      <ul style={{ ...listStyle, margin: '0 0 0.5rem' }}>
        <li><strong>Look at</strong> the amber and teal bars in Panel A. <strong>What it means:</strong> the teal bar is about {ratio.toFixed(1)} times shorter, so
          the 2018 test pinned the answer down about {ratio.toFixed(1)} times more tightly. <strong>Why it matters:</strong> each new test narrows the room in which a
          different answer could hide.</li>
        <li><strong>Look at</strong> the grey bar. <strong>What it means:</strong> two reputable sources give different figures for the same 1976 result. <strong>Why it
          matters:</strong> a number from one page is not the last word, and a careful reader says when sources disagree.</li>
        <li><strong>Look at</strong> Panel B&rsquo;s two bars. <strong>What it means:</strong> the JILA clock is steadier than the NIST one by a factor of about
          {' '}{Math.round(nistAluminiumClockFractionalUncertainty() / JILA_2022_FRACTIONAL_UNCERTAINTY).toLocaleString('en-US')}. <strong>Why it matters:</strong> a steadier clock can
          notice a smaller height difference, which is how the 2022 test could work across a single millimeter-sized cloud.</li>
      </ul>
      <p style={{ margin: 0 }}>
        <strong>Where the real picture comes from.</strong> <em>Measured</em> (published): Gravity Probe A&rsquo;s 140 ppm (ESA) and 70 ppm (NASA abstract summary), Galileo&rsquo;s
        (+0.19 ± 2.48) × 10⁻⁵ (Delva and others, 2018), the NIST clock&rsquo;s &ldquo;1 second in about 3.7 billion years&rdquo; and the JILA clock&rsquo;s 7.6 × 10⁻²¹ (Bothwell and
        others, 2022). <em>Calculated here:</em> the percent, the ratio of {ratio.toFixed(1)} and NIST&rsquo;s fraction (1 second divided by 3.7 billion years of seconds). <em>Imagined:</em>
        nothing. It carries no guess mark.
      </p>
    </>
  )
}

// ---- the whole guide ----
export function GravitationalTimeDilationFieldGuide() {
  const hk = HAFELE_KEATING
  return (
    <div id="time-dilation-field-guide" style={{ marginTop: '3rem' }}>
      <div style={{ paddingTop: '1.5rem', borderTop: `6px solid ${GUIDE}` }}>
        <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>The gravitational time-dilation field guide</h3>
        <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
          You have run the experiment and heard the explanation. This guide is for the reader who now asks &ldquo;what else is there?&rdquo;. It has nine short
          sections, each with its own links, and one thing to try. Figures that change with time are dated, as of December 2026. A label on each section says whether
          it holds <strong>a fact reported by sources</strong>, <strong>our own explanation or arithmetic</strong>, or <strong>something still open</strong>. Every link
          opens in a new tab and was read on 2 December 2026, through a tool that summarises the page, so a quotation may not be word for word.
        </p>
      </div>

      <Section n={1} title="Myth, fact or still a mystery?" label="measured">
        <p style={paragraph}>
          <strong>Myth: &ldquo;it only happens in space.&rdquo;</strong> Fact: NIST measured it with two clocks 33 centimeters apart, in a laboratory. JILA measured it
          across about a millimeter.
        </p>
        <p style={paragraph}>
          <strong>Myth: &ldquo;the higher clock is broken, or the lower one is.&rdquo;</strong> Fact: both clocks work perfectly. As the tutor said, the difference is in
          how time passes at the two heights, and it is the same for everyone who looks.
        </p>
        <p style={paragraph}>
          <strong>Myth: &ldquo;the effect is big.&rdquo;</strong> Fact: for a clock 10 meters higher than another it is about 1 part in a thousand million million, as on this
          page&rsquo;s cabin. It takes the best clocks ever built to see it, and that is why it was never noticed in daily life.
        </p>
        <p style={paragraph}>
          <strong>Still open:</strong> how clocks behave when the clock itself is a quantum object. The 2022 paper&rsquo;s abstract says clocks &ldquo;will study the union of
          general relativity and quantum mechanics once they become sensitive to the finite wavefunction of quantum objects oscillating in curved spacetime&rdquo;.
          That has not been done.
        </p>
        <GuideLinks ids={['nist2010', 'jila2022', 'bothwell2022']} />
      </Section>

      <Section n={2} title="1959 to 1976: the first tests" label="measured">
        <p style={paragraph}>Long before the aluminium clocks, three experiments tested the same idea in three different ways.</p>
        <ul style={listStyle}>
          <li>
            <strong>1959&ndash;60, a tower.</strong> Robert Pound and Glen Rebka at Harvard measured the effect over a {POUND_REBKA_TOWER_METRES}-meter tower. Its size for that height
            is {sci(POUND_REBKA_FRACTIONAL_SHIFT, 1)}. (From Pound&rsquo;s obituary in <em>Physics Today</em>. We could not read the 1960 paper, so we give no precision for it.)
          </li>
          <li>
            <strong>1971, aeroplanes.</strong> Joseph Hafele and Richard Keating flew atomic clocks round the world. East: predicted {hk.east.predicted.value} ± {hk.east.predicted.plusMinus}
            {' '}nanoseconds, measured {hk.east.measured.value} ± {hk.east.measured.plusMinus}. West: predicted +{hk.west.predicted.value} ± {hk.west.predicted.plusMinus}, measured +
            {hk.west.measured.value} ± {hk.west.measured.plusMinus}. (US Naval Observatory.) <em>These flights mixed the clock&rsquo;s speed with its height, so they test both
            effects together, not height alone.</em>
          </li>
          <li>
            <strong>1976, a rocket.</strong> Gravity Probe A lifted a hydrogen maser clock 10,000 kilometers up. ESA says it confirmed the prediction &ldquo;to within
            {' '}{GRAVITY_PROBE_A_PPM_ESA} parts per million&rdquo;. The NASA record&rsquo;s summary of the paper&rsquo;s abstract reads {GRAVITY_PROBE_A_PPM_NASA_ABSTRACT}. We have not resolved the difference.
          </li>
        </ul>
        <p style={{ ...paragraph, fontSize: '0.8125rem' }}>
          <strong>About these sources.</strong> Pound-Rebka and Hafele-Keating are described through an obituary and a US Navy page; the original papers (Physical Review
          Letters, 1960, and <em>Science</em>, 1972) returned access errors and were not read.
        </p>
        <GuideLinks ids={['poundObit', 'poundGazette', 'usno', 'gpaNtrs']} />
      </Section>

      <Section n={3} title="Try it: how high before the clocks disagree?" label="ours">
        <p style={paragraph}>
          Two identical clocks, one above the other, in Earth&rsquo;s gravity. The effect is g × h ÷ c², the formula from the tutor&rsquo;s &ldquo;Going deeper&rdquo; box, with g = 9.81 m/s² and h
          the height between them. Slide the height and watch the numbers. Then turn it round and ask what a clock of a given quality could notice.
        </p>
        <HeightSlider />
        <div style={{ margin: '1rem 0', fontSize: '0.8125rem' }}>
            <>
              <strong>How to read this.</strong> The first slider is a height from 1 centimeter to 1 kilometer (each step is a multiplication, not an addition). The three numbers
              underneath are calculated from the formula. The second slider is a clock&rsquo;s fractional uncertainty. The buttons set it to the two real clocks. All of this is this
              page&rsquo;s arithmetic, not a claim by any paper.
              <ul style={{ ...listStyle, margin: '0.5rem 0' }}>
                <li><strong>A worked moment.</strong> At 100 meters: g × h = 981; c² = about 9 × 10¹⁶; so the fraction is about 1.09 × 10⁻¹⁴, or about 0.94 nanoseconds a day, which
                  adds up to one second in about 3 million years.</li>
                <li><strong>Look at</strong> the &ldquo;gains in one day&rdquo; number as you move the slider. <strong>What it means:</strong> ten times the height gives ten times the gain.
                  <strong> Why it matters:</strong> the effect is a steady, predictable slope, not a mystery, which is why clocks can be used to measure height.</li>
                <li><strong>Look at</strong> the second slider when you press the NIST button, then the JILA button. <strong>What it means:</strong> the NIST clock could in principle tell
                  apart a height difference of about 8 centimeters, and the JILA clock about 0.07 millimeters. <strong>Why it matters:</strong> the 2010 test (33 centimeters) needed a
                  clock like the first, and the 2022 test (about a millimeter) needed one like the second.</li>
              </ul>
              <strong>Where the real picture comes from.</strong> <em>Measured:</em> only the two clock figures on the buttons (NIST: &ldquo;1 second in about 3.7 billion years&rdquo;; JILA:
              7.6 × 10⁻²¹). <em>Calculated here:</em> everything else. <em>Imagined:</em> the pair of clocks at the height you choose.
            </>
        </div>
      </Section>

      <Section n={4} title="A staircase of tests" label="measured">
        <p style={paragraph}>
          Putting the tests side by side shows how the answer has been pinned down more and more tightly.
        </p>
        <Figure caption={<TestsChartCaption />}>
          <TestsChart />
        </Figure>
        <GuideLinks ids={['delva', 'herrmann', 'esaGalileo', 'esaGssc']} />
      </Section>

      <Section n={5} title="Clocks you can carry" label="measured">
        <p style={paragraph}>
          The clocks in these tests are <strong>optical clocks</strong>: they count the very fast ticks of light from atoms, rather than the slower microwaves that older atomic
          clocks use. NIST says optical clocks are &ldquo;currently 100 times more accurate than today&rsquo;s best cesium clocks&rdquo; and could be 1,000 times (page updated
          2023). In 2022 the international body that sets the units voted to redefine the second using optical clocks. The standards body BIPM says the decision on the new
          definition is planned for 2030, &ldquo;provided there is consensus and the mandatory criteria are met&rdquo; (page last updated 13 October 2026).
        </p>
        <GuideLinks ids={['nistSecond', 'bipm', 'nistHow']} />
      </Section>

      <Section n={6} title="Clocks as a height ruler" label="ours">
        <p style={paragraph}>
          If a clock can tell a height difference of one meter, it can be used the other way round: to measure height. The 2022 JILA release says clocks are &ldquo;poised to improve
          models and understanding of the shape of the Earth through the application of a measurement science called relativistic geodesy&rdquo;. The 2010 abstract says the technique
          &ldquo;may be extended to the field of geodesy, with applications in geophysics and hydrology&rdquo;.
        </p>
        <p style={paragraph}>
          <strong>Our own explanation.</strong> Geodesy is the science of measuring the Earth&rsquo;s shape. If two clocks, one on a hill and one in a valley, run at slightly different
          rates, the difference tells you how far apart they are in height, just as the slider in section 3 turned height into a rate. That is why a better clock is a better ruler.
          Cosmic Horizons 9, &ldquo;Can a clock tell its height?&rdquo;, works this out in full. No plain official page on this was found; the two quotations are from a release and an abstract.
        </p>
        <GuideLinks ids={['chou2010', 'jila2022']} />
      </Section>

      <Section n={7} title="GPS in one paragraph" label="measured">
        <p style={paragraph}>
          NIST says special relativity makes GPS satellite clocks fall behind clocks on the ground by {GPS_MOTION_LOSS_MICROSECONDS_PER_DAY} microseconds (millionths of a second) a day,
          because they move fast, while the weaker gravity at their height speeds them up by {GPS_GRAVITY_GAIN_MICROSECONDS_PER_DAY} microseconds a day. The net is{' '}
          {gpsNetMicrosecondsPerDay()} microseconds a day faster, which engineers had to correct so that the system tells the right time. The full story, with the two effects
          pulled apart, is in Experiment 9 of this chapter.
        </p>
        <Figure
          caption={
            <>
              <strong>How to read this picture.</strong> It is an artist&rsquo;s rendering of a GPS satellite (a Block II-F type) above the Earth, not a photograph.
              <strong> The gold box</strong> is the body of the satellite. <strong>The two blue panels</strong> are solar panels that make its power. <strong>The ring of rods under
              the body</strong> is the bank of antennas that point toward the Earth and send the timing signals. <strong>The Earth</strong> is at the bottom. It shows no result and no number.
              <ul style={{ ...listStyle, margin: '0.5rem 0' }}>
                <li><strong>Look at</strong> the antennas pointing down. <strong>What it means:</strong> the satellite sends its clock&rsquo;s time to the ground. <strong>Why it matters:</strong> a
                  clock that is a little wrong would give a wrong position, so each satellite carries clocks that are corrected as the text says.</li>
              </ul>
              <strong>Where the real picture comes from.</strong> <em>Imagined for explanation:</em> a rendering by NASA (credit &ldquo;NASA&rdquo;; the file is on Wikimedia Commons, where it is marked public
              domain, &ldquo;NASA material is not protected by copyright unless noted&rdquo;; the licence was read on Commons, not on a NASA page). The numbers in the paragraph are <em>measured and calculated
              by others</em>, from NIST. It carries no guess mark.
            </>
          }
        >
          <img
            src={GPS_IMAGE}
            alt="An artist's rendering of a GPS satellite with a gold body, two blue solar panels and a ring of antennas pointing toward the Earth below."
            style={{ width: '100%', maxWidth: '520px', borderRadius: '6px', display: 'block' }}
          />
        </Figure>
        <GuideLinks ids={['nistEinstein']} />
      </Section>

      <Section n={8} title="Still being tested" label="open">
        <ul style={listStyle}>
          <li>
            <strong>Clocks on the Space Station.</strong> ESA says its atomic-clock ensemble ACES was launched on 21 April 2025, docked the next day and was switched on for the first
            time on 28 April. It is planned as a two-year science mission, at about 400 kilometers, and ESA says it will compare clocks &ldquo;to one part in 10¹⁷&rdquo;. We found no
            page with results as of 2 December 2026.
          </li>
          <li>
            <strong>The new second.</strong> The decision is planned for 2030, and BIPM&rsquo;s page says it depends on consensus.
          </li>
          <li>
            <strong>Smaller and smaller.</strong> The 2022 test was across about a millimeter. Whether clocks can see this effect inside a single atom is the open question of section 1.
          </li>
          <li>
            <strong>Sources that disagree.</strong> Gravity Probe A&rsquo;s precision is 140 parts per million on ESA&rsquo;s page and 70 in the summary of the paper&rsquo;s abstract on NASA&rsquo;s
            record. Both are shown in section 4 so you can see how a careful reader treats it.
          </li>
        </ul>
        <GuideLinks ids={['esaAces', 'bipm']} />
      </Section>

      <Section n={9} title="Where to go next" label="ours">
        <p style={paragraph}>
          In this chapter: <strong>Experiment 3</strong> (tidal effects: why gravity is not just a push), <strong>Experiment 4</strong> (curved spacetime) and <strong>Experiment 9</strong> (real
          clocks in orbit, GPS). Later, in Cosmic Horizons: <strong>9</strong> (can a clock tell its height?), <strong>10</strong> (does time tick faster on the Moon?) and <strong>11</strong> (the fastest
          spacecraft).
        </p>
        <p style={paragraph}>
          If you read only three pages from this guide: NIST&rsquo;s 2010 release (the clearest account of the test), ESA&rsquo;s page on the 2018 Galileo test, and the NIST page on the future of the second.
        </p>
      </Section>

      <p style={{ marginTop: '1.5rem', fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
        <strong>Source note.</strong> Our own words, not from a page: the lift comparison in the introduction, the paragraph in the tutor saying that everyone agrees which clock is higher, the percent
        and the ratio of 5.6 in section 4, the &ldquo;smallest height a clock could tell apart&rdquo; in section 3, the sentence in section 5 about counting the ticks of light, and the explanation in section 6. Every figure comes from a page read on 2 December
        2026 through a tool that summarises, so the wording of a quotation may differ slightly from the page. Not read: the Science, Nature and Physical Review Letters pages, the 1960 and 1972 papers,
        and Herrmann and others&rsquo; own number. The picture in section 7 is public domain by the Commons statement, not confirmed on a NASA page.
      </p>
    </div>
  )
}
