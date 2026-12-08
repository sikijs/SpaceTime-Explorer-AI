import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  DARK_ENERGY_TIMELINE,
  DES_RECALIBRATION,
  FITS,
  NEWER_RESULT_NAME,
  oneSidedChance,
  PUBLISHED_SIGMAS,
  sigmaLabel,
} from '../physics/evolvingDarkEnergy'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 2: "The dark energy field guide", shown after the tutor's explanation so it gives away nothing before the learner has
// guessed (CLAUDE.md §12). Draft wording: docs/audit/cosmic-horizons/02-reaudit-draft-wording.md, section E (owner's "all defaults", 2026-12-08).
// Every link was fetched and read on 2026-12-08 by a research agent. The sigma figures, the labels and the chances come from the physics module.
// Pattern copied from Cosmic Horizons 1 (HubbleTensionFieldGuide) and Gravity and Curved Spacetime 7 (BlackHoleFieldGuide).

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const TEAL = '#2dd4bf'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const quote = (text: string) => <>&ldquo;{text}&rdquo;</>

function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section
      style={{ marginTop: '1.5rem', padding: '1rem 1.25rem', border: '1px solid var(--border-color, #ddd)', borderLeft: `6px solid ${GUIDE}`, borderRadius: '8px', fontSize: '0.9375rem' }}
    >
      <h4 style={{ margin: '0 0 0.75rem', color: GUIDE, fontSize: '1.125rem' }}>
        {n}. {title}
      </h4>
      {children}
    </section>
  )
}

function Label({ kind }: { kind: 'measured' | 'page-numbers' | 'sketch' | 'quiz' | 'quotes' }) {
  const text =
    kind === 'measured'
      ? 'Real measurements, as published'
      : kind === 'page-numbers'
        ? 'Real figures from this page’s own numbers'
        : kind === 'quiz'
          ? 'Statements people make, checked against the sources'
          : kind === 'quotes'
            ? 'Real statements, quoted from pages that were read'
            : 'A sketch drawn for this page, not data'
  const color = kind === 'measured' ? '#0f766e' : kind === 'page-numbers' ? '#7c3aed' : kind === 'quiz' ? '#b45309' : kind === 'quotes' ? '#0369a1' : '#64748b'
  return (
    <span style={{ display: 'inline-block', marginBottom: '0.5rem', padding: '0.1rem 0.5rem', fontSize: '0.75rem', fontWeight: 'bold', color: '#fff', backgroundColor: color, borderRadius: '4px' }}>
      {text}
    </span>
  )
}

// ---- the links (each page was fetched and read on 2026-12-08) ----
interface GuideLinkData {
  href: string
  label: string
  what: string
}
export const GUIDE_LINKS: Record<string, GuideLinkData> = {
  nasaDark: {
    href: 'https://science.nasa.gov/dark-energy/',
    label: 'NASA: Dark Energy, inside our accelerating, expanding universe',
    what: 'the 1998 supernova discovery in plain words (dated 12 August 2026).',
  },
  desSupernovae: {
    href: 'https://www.darkenergysurvey.org/darchive/type-ia-supernovae-how-des-used-exploding-stars-to-measure-dark-energy/',
    label: 'The Dark Energy Survey: Type Ia supernovae',
    what: 'how exploding stars are used as “standard lightbulbs” to measure dark energy (12 August 2024).',
  },
  desiJuly: {
    href: 'https://www.desi.lbl.gov/2026/07/30/new-desi-dr2-lyman-alpha-results-shed-light-on-dark-energy/',
    label: 'DESI: New DR2 Lyman-alpha results shed light on dark energy',
    what: 'DESI’s own release on its July 2026 analysis (30 July 2026).',
  },
  desiGuide: {
    href: 'https://www.desi.lbl.gov/2025/03/19/desi-dr2-results-march-19-guide/',
    label: 'DESI: DR2 results, March 19 guide',
    what: 'BAO as a standard ruler, and the 3D map of 18.7 million objects. It is a results guide, not a primer.',
  },
  fermilabMap: {
    href: 'https://news.fnal.gov/2025/03/desi-opens-access-to-the-largest-3d-map-of-the-universe-yet/',
    label: 'Fermilab: DESI opens access to the largest 3D map of the universe yet',
    what: 'how DESI measures redshift to make a 3D map (19 March 2025). It does not mention BAO.',
  },
  fermilabDes2024: {
    href: 'https://news.fnal.gov/2024/01/final-supernova-results-from-dark-energy-survey-offer-unique-insights-into-the-expansion-of-the-universe/',
    label: 'Fermilab: Final supernova results from the Dark Energy Survey',
    what: 'the only official page read that explains w in plain words: whether dark energy stays constant (w = −1) or changes (8 January 2024).',
  },
  fermilabDes2026: {
    href: 'https://news.fnal.gov/2026/01/dark-energy-survey-scientists-release-new-analysis-of-how-the-universe-expands/',
    label: 'Fermilab: Dark Energy Survey scientists release a new analysis of how the universe expands',
    what: 'the Year-6 analysis (22 January 2026). The release gives no sigma, so none is quoted on this page.',
  },
  berkeley1998: {
    href: 'https://www2.lbl.gov/supernova/',
    label: 'Berkeley Lab: the Supernova Cosmology Project',
    what: 'the 1998 news item on distant supernovae that are too far away for their redshifts. Its style is dated.',
  },
  desDovekie: {
    href: 'https://arxiv.org/abs/2511.07517',
    label: 'DES-Dovekie: the Dark Energy Survey supernova reanalysis (November 2025)',
    what: 'the paper behind the recalibrated result. It is written for scientists.',
  },
  desiLyman: {
    href: 'https://arxiv.org/abs/2607.27410',
    label: 'DESI DR2 Results IV: the Lyman-alpha forest (July 2026)',
    what: 'the paper behind the July 2026 result. It is written for scientists.',
  },
}

function GuideLinks({ ids }: { ids: string[] }) {
  return (
    <div style={{ marginTop: '0.75rem', fontSize: '0.875rem' }}>
      <strong>Want to know more?</strong>
      <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.25rem' }}>
        {ids.map((id) => (
          <li key={id}>
            <ExternalLink href={GUIDE_LINKS[id].href}>{GUIDE_LINKS[id].label}</ExternalLink>: {GUIDE_LINKS[id].what}
          </li>
        ))}
      </ul>
    </div>
  )
}

// ---- 1. Myth, fact or still a mystery? ----
const sigma = (name: string) => PUBLISHED_SIGMAS.find((p) => p.name === name)!.sigma
const oneIn = (chance: number): string => {
  const n = 1 / chance
  if (n < 10) return `1 in ${n.toFixed(1)}`
  if (n < 1e6) return `1 in ${(Math.round(n / 10) * 10).toLocaleString('en-US')}`
  return `1 in ${(n / 1e6).toFixed(1)} million`
}

const QUIZ: Array<{ q: string; verdict: string; answer: ReactNode }> = [
  {
    q: '“A result of 3 sigma means that dark energy changes.”',
    verdict: 'Not so',
    answer: (
      <>
        A hint is not a discovery. Counting one direction, chance alone gives a result at least 3 sigma away about once in {oneIn(oneSidedChance(3)).replace('1 in ', '')} tries, and the usual bar for calling a difference real is 5 sigma,
        about once in {oneIn(oneSidedChance(5)).replace('1 in ', '')}. The slider in section 3 shows each figure.
      </>
    ),
  },
  {
    q: '“Newer data confirmed the hint.”',
    verdict: 'No',
    answer: (
      <>
        The Dark Energy Survey&rsquo;s 2025 recalibration reduced its own preference from {DES_RECALIBRATION.beforeSigma} to {DES_RECALIBRATION.afterSigma} sigma, and the team calls it {quote('only a weak preference')} ({DES_RECALIBRATION.source}). DESI&rsquo;s July 2026 analysis
        found {sigma(NEWER_RESULT_NAME)} sigma with the microwave background and 3.2 with supernovae, and DESI&rsquo;s own release says the result moves {quote('toward ΛCDM')} and that the hints {quote('may fade away, or alternatively, that a more complex model may be needed')}.
      </>
    ),
  },
  {
    q: '“All the supernova collections agree.”',
    verdict: 'No',
    answer: (
      <>
        The same DESI data gives {FITS.map((f) => `${f.sigma} sigma with ${f.name}`).join(', ').replace(/, ([^,]*)$/, ' and $1')}. They differ because each collection was gathered by different telescopes and calibrated in different ways.
      </>
    ),
  },
]

function MythQuiz() {
  const [open, setOpen] = useState<boolean[]>(QUIZ.map(() => false))
  return (
    <div>
      {QUIZ.map((item, i) => (
        <div key={item.q} style={{ marginBottom: '0.75rem' }}>
          <p style={{ margin: '0 0 0.25rem', fontWeight: 'bold' }}>{item.q}</p>
          {!open[i] ? (
            <button
              type="button"
              className="toggle-button"
              onClick={() => setOpen((o) => o.map((v, j) => (j === i ? true : v)))}
              style={{ padding: '0.35rem 0.9rem', fontSize: '0.875rem' }}
            >
              Show the answer
            </button>
          ) : (
            <p style={{ margin: 0, padding: '0.5rem 0.75rem', borderLeft: `4px solid ${TEAL}`, backgroundColor: 'rgba(45, 212, 191, 0.08)' }}>
              <strong>{item.verdict}.</strong> {item.answer}
            </p>
          )}
        </div>
      ))}
    </div>
  )
}

// ---- 3. How strong is a sigma? (the slider) ----
const SLIDER_MAX = 6
const SIGMA_WORDS = { hint: 'a hint', evidence: 'what is often called evidence', discovery: 'the usual bar for a discovery' } as const

function SigmaSlider() {
  const [value, setValue] = useState(3)
  const chance = oneSidedChance(value)
  const label = sigmaLabel(value)
  return (
    <div>
      <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.25rem' }}>
        Pick a result: <span style={{ color: GUIDE }}>{value.toFixed(1)} sigma</span>
      </label>
      <input
        type="range"
        min={0}
        max={SLIDER_MAX * 10}
        value={Math.round(value * 10)}
        onChange={(e) => setValue(Number(e.target.value) / 10)}
        aria-label="A result from 0 to 6 sigma"
        style={{ width: '100%' }}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        <span>0</span>
        <span>3</span>
        <span>6 sigma</span>
      </div>
      <p style={{ margin: '0.5rem 0 0.25rem', fontSize: '0.875rem' }}>Or jump to a published result:</p>
      <div>
        {PUBLISHED_SIGMAS.map((p) => (
          <button
            key={p.name}
            type="button"
            className={`toggle-button${value === p.sigma ? ' is-selected' : ''}`}
            onClick={() => setValue(p.sigma)}
            style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.35rem 0.9rem', fontSize: '0.8125rem' }}
          >
            {p.name}, {p.sigma}
          </button>
        ))}
      </div>
      <p style={{ margin: '0.5rem 0 0', fontSize: '0.9375rem' }}>
        At <strong>{value.toFixed(1)} sigma</strong>, counting one direction, chance alone would give a result at least this far from a constant dark energy about <strong>{oneIn(chance)}</strong>. This page&rsquo;s rule calls it <strong>{SIGMA_WORDS[label]}</strong>.
      </p>
      <p style={{ margin: '0.5rem 0 0', fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
        The lines at 3 and 5 sigma are rules of thumb that some sciences use. They are not a law of nature.
      </p>
    </div>
  )
}

// ---- 4. Who found what, and when ----
function Timeline() {
  return (
    <ol style={{ listStyle: 'none', margin: '0.5rem 0', padding: '0 0 0 1rem', borderLeft: `3px solid ${GUIDE}` }}>
      {DARK_ENERGY_TIMELINE.map((e) => {
        const s = e.sigmaName ? PUBLISHED_SIGMAS.find((p) => p.name === e.sigmaName) : undefined
        return (
          <li key={`${e.year}-${e.month}`} style={{ margin: '0 0 0.6rem', fontSize: '0.875rem' }}>
            <strong style={{ color: GUIDE }}>{e.label}.</strong> {e.what}
            {s && (
              <>
                {' '}
                Preference over a constant dark energy: <strong>{s.sigma} sigma</strong>.
              </>
            )}{' '}
            <span style={{ color: 'var(--text-muted)' }}>({e.source})</span>
          </li>
        )
      })}
    </ol>
  )
}

export function EvolvingDarkEnergyFieldGuide() {
  return (
    <div id="dark-energy-field-guide" style={{ marginTop: '3rem' }}>
      <div style={{ paddingTop: '1.5rem', borderTop: `6px solid ${GUIDE}` }}>
        <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>The dark energy field guide</h3>
        <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
          You have seen how dark energy was described, how much it could change a distance, and how strong the claimed evidence is. Now meet the story around it. Everything here is as of December 2026, and the dates sit beside the figures, because this is a field that keeps changing.
          A label shows what kind of fact each section holds: <strong>real measurements, as published</strong>; <strong>real figures from this page&rsquo;s own numbers</strong>; or <strong>a sketch</strong> drawn for this page. Every link opens in a new tab and was read on 8 December 2026.
        </p>
      </div>

      <Section n={1} title="Myth, fact or still a mystery?">
        <Label kind="quiz" />
        <p style={paragraph}>Three things people say about the evidence for a changing dark energy. Think first, then press the button.</p>
        <MythQuiz />
        <GuideLinks ids={['nasaDark', 'desSupernovae', 'desiJuly']} />
      </Section>

      <Section n={2} title="The map and the ruler">
        <Label kind="measured" />
        <p style={paragraph}>
          The introduction explained the BAO ruler in words. This is the DESI team&rsquo;s own picture of it, measured at different times in the past. It has two parts: a plot on top, and below it the same plot with the team&rsquo;s hand-written notes.
        </p>
        <figure style={{ margin: '0.75rem 0', padding: 0 }}>
          <img
            src={`${BASE}images/cosmic-horizons-2/bao-bubbles-noirlab2408e.jpg`}
            alt="A tall graphic in two parts. The top part is a plot with lookback time in billions of years along the bottom, from 0 to 11, and distance measurement relative to the standard model up the side, from 0.7 to 1.3. A solid line sits at 1.0 and a dashed line labelled DESI w0wa CDM stays close to it. Seven coloured boxes, each with a bump, are joined to dots with small bars. The lower part repeats the plot faded, with hand-written notes and drawings of bubbles."
            width={1066}
            height={1200}
            loading="lazy"
            decoding="async"
            style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 560px)' }}
          />
          <figcaption style={{ marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' }}>
            <strong>How Baryon Acoustic Oscillations are used to measure the expanding universe.</strong>
            <br />
            <em>
              Credit: DESI collaboration/A. de Mattia. Licence: Creative Commons Attribution 4.0 (CC BY 4.0), as stated on{' '}
              <ExternalLink href="https://noirlab.edu/public/copyright/">NOIRLab&rsquo;s copyright page</ExternalLink>. Source:{' '}
              <ExternalLink href="https://noirlab.edu/public/images/noirlab2408e">NOIRLab, &ldquo;How Baryon Acoustic Oscillations Are Used to Measure the Expanding Universe&rdquo;</ExternalLink>. We made a smaller copy (1066 &times; 1200 pixels) and changed nothing else.
            </em>
            <br />
            <strong>How to read this picture.</strong> The top part is a plot. The notes in the lower part explain it, in the DESI team&rsquo;s own handwriting.
            <br />
            &bull; <strong>The bottom axis</strong> is &ldquo;lookback time [billions of years]&rdquo;, from 0 to 11. <em>Lookback time</em> is how long ago the light set out. The notes say that at the right-hand end the universe was about one fifth of its present age and one third of its present size.
            <br />
            &bull; <strong>The side axis</strong>, &ldquo;Distance measurement relative to ΛCDM&rdquo;, runs from 0.7 to 1.3. A value of 1.0 is the constant dark energy&rsquo;s prediction. The notes call it {quote('the size of BAO predicted by the standard cosmological model: ΛCDM')}.
            <br />
            &bull; <strong>Each coloured box</strong> shows one kind of galaxy, called a <em>tracer</em>, measuring the BAO peak at a different time. The notes name them: bright nearby galaxies, big elliptical galaxies, faint spiral galaxies, ellipticals and spirals combined, quasars, and clouds in front of distant
            quasars. Each box has a bump, the {quote('BAO peak')}. The notes call its position the {quote('bubble size')}, and say {quote('bubble size at different times = ruler for measuring universe expansion')}.
            <br />
            &bull; <strong>Each dot with a bar</strong>, joined to a box by a thin line, is the measured value for that tracer, with its give-or-take.
            <br />
            &bull; <strong>The dashed line</strong>, labelled &ldquo;DESI w₀wₐCDM&rdquo;, is the evolving dark energy&rsquo;s prediction, drawn against the solid line at 1.0.
            <br />
            <strong>Look at</strong> how far the dashed line is from the solid line at 1.0. <strong>What it means:</strong> across the whole range of time, the two predictions stay close together on this axis. <strong>Why it matters:</strong> this is why the differences are hard to see, and why
            surveys of millions of galaxies are needed. (It is the same kind of small difference that Picture 2&rsquo;s distance chart showed for your collection.)
            <br />
            <strong>Look at</strong> the bars on the dots. <strong>What it means:</strong> each measurement has its own give-or-take, shown by the bar. <strong>Why it matters:</strong> whether a dot sits on the line or off it only means something when it is compared with its bar.
            <br />
            <strong>Where the real picture comes from.</strong> <em>Measured:</em> the dots and bars, from DESI&rsquo;s data. <em>Calculated here:</em> nothing. <em>Imagined for the question:</em> the notes and the bubbles are an illustration by the DESI team.
            <br />
            <strong>Our reading.</strong> The phrase &ldquo;stay close together&rdquo; is our reading of the plot against its 0.7 to 1.3 axis. DESI&rsquo;s page for the picture gives only its title, so no figure for the gap is stated there.
          </figcaption>
        </figure>
        <GuideLinks ids={['desiGuide', 'fermilabMap']} />
      </Section>

      <Section n={3} title="How strong is a sigma?">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          The page has quoted sigma figures from several teams. Move the slider, or jump to one of the published results, to see how strong each one is by this page&rsquo;s own rule, and how often chance alone would give a result that big.
        </p>
        <SigmaSlider />
      </Section>

      <Section n={4} title="Who found what, and when">
        <Label kind="sketch" />
        <p style={paragraph}>A timeline, oldest first and not to scale. Each line names the page it comes from. The sigma figures are the ones this page uses.</p>
        <Timeline />
        <GuideLinks ids={['berkeley1998', 'fermilabDes2024', 'fermilabDes2026', 'desDovekie', 'desiLyman']} />
      </Section>

      <Section n={5} title="What the teams themselves say">
        <Label kind="quotes" />
        <p style={paragraph}>
          The Dark Energy Survey&rsquo;s team calls the recalibrated result {quote('only a weak preference')} ({DES_RECALIBRATION.source}). DESI&rsquo;s release for July 2026 says the result shifts toward ΛCDM and that the hints {quote('may fade away, or alternatively, that a more complex model may be needed')}.
          Neither team says that dark energy changes, and neither says that it does not. This guide does not say who is right.
        </p>
        <GuideLinks ids={['desDovekie', 'desiJuly']} />
      </Section>

      <Section n={6} title="What this guide does not tell you">
        <p style={paragraph}>
          Whether dark energy changes; what dark energy is; and anything published after the sources above were read. It also does not give the Dark Energy Survey&rsquo;s Year-6 numbers, which were only seen in a search summary and not read on a page.
        </p>
      </Section>
    </div>
  )
}
