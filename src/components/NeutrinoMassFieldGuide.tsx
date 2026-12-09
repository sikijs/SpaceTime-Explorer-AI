import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  BOUNDS,
  DESI_JULY_2026,
  largestLightestUnder,
  massesForLightest,
  NEUTRINO_TIMELINE,
  oscillationFloor,
  roomUnder,
} from '../physics/neutrinoMass'
import type { Ordering } from '../physics/neutrinoMass'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 4: "The neutrino mass field guide", shown after the tutor's explanation so it gives away nothing before the learner has
// guessed (CLAUDE.md §12). Draft wording: docs/audit/cosmic-horizons/04-reaudit-draft-wording.md, section E (owner's "approved", 2026-12-08). Every link
// was fetched and read on 2026-12-08, except the three Fermilab neutrino pages in the introduction (blocked that day). The quotes from the July 2026 DESI
// paper were checked in the paper's own HTML on 2026-12-08. The floors, the ceilings, the three masses and the timeline's numbers come from the physics
// module. Pattern copied from Cosmic Horizons 1 to 3 and Gravity and Curved Spacetime 7.

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const TEAL = '#2dd4bf'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const quote = (text: string) => <>&ldquo;{text}&rdquo;</>
const four = (n: number) => n.toFixed(4)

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
        ? 'Real figures from this page’s own formula'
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
  desiGuide: {
    href: 'https://www.desi.lbl.gov/2025/03/19/desi-dr2-results-march-19-guide/',
    label: 'DESI: DR2 results, March 19 guide',
    what: 'DESI’s own guide to its March 2025 results, with a one-line summary of the neutrino limit. It is a results guide, not a primer.',
  },
  fermilabMap: {
    href: 'https://news.fnal.gov/2025/03/desi-opens-access-to-the-largest-3d-map-of-the-universe-yet/',
    label: 'Fermilab: DESI opens access to the largest 3D map of the universe yet',
    what: 'how DESI measures redshift to make a 3D map (19 March 2025). It does not mention BAO or neutrinos.',
  },
  kit: {
    href: 'https://www.kit.edu/kit/english/pi_2025_029_astroparticle-physics-neutrinos-weigh-less-than-0-45-electronvolts.php',
    label: 'KIT: Neutrinos weigh less than 0.45 electronvolts',
    what: 'KATRIN’s result in plain words (11 April 2025). It uses terms such as “beta decay” without explaining them.',
  },
  desiJuly: {
    href: 'https://arxiv.org/abs/2607.27410',
    label: 'DESI DR2 Results IV: the Lyman-alpha forest (July 2026)',
    what: 'the paper with DESI’s newest neutrino-mass limits, in its section on neutrino masses. It is written for scientists.',
  },
  desiNeutrino: {
    href: 'https://arxiv.org/abs/2503.14744',
    label: 'Constraints on neutrino physics from DESI DR2 BAO and DR1 full shape (Elbers et al., 2025)',
    what: 'the paper behind the March 2025 limit. It is written for scientists.',
  },
  nufit: {
    href: 'https://arxiv.org/abs/2410.05380',
    label: 'NuFit-6.0: updated global analysis of three-flavor neutrino oscillations (2024)',
    what: 'the global fit from which the two floors are worked out. Its Table 1 gives the gaps used here.',
  },
  katrinPaper: {
    href: 'https://arxiv.org/abs/2406.13516',
    label: 'Direct neutrino-mass measurement based on 259 days of KATRIN data (2024)',
    what: 'the paper behind KATRIN’s limit. It was published in Science in April 2025.',
  },
  planck: { href: 'https://arxiv.org/abs/1807.06209', label: 'Planck 2018 results VI: cosmological parameters', what: 'the paper behind the 2018 limit.' },
  negativeMass: {
    href: 'https://arxiv.org/abs/2605.21456',
    label: 'Negative neutrino mass or negative dark energy? (Kıbrıs et al., 2026)',
    what: 'a 2026 paper on the mismatch between the sky’s limit and the oscillation floor. It is written for scientists.',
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
const floorNormal = oscillationFloor('normal')
const floorInverted = oscillationFloor('inverted')
const ceilingRatio = roomUnder(DESI_JULY_2026.value, 'normal').ratio

const QUIZ: Array<{ q: string; verdict: string; answer: ReactNode }> = [
  {
    q: '“Neutrinos weigh nothing.”',
    verdict: 'No',
    answer: (
      <>
        Oscillation experiments show that the masses are not zero: the three together cannot be less than {four(floorNormal)} eV if the pattern is the normal ordering, or {four(floorInverted)} eV if it is the inverted ordering. Those are this page&rsquo;s
        floors, worked out from the gaps in NuFIT 6.0.
      </>
    ),
  },
  {
    q: '“Cosmology has measured the neutrino mass.”',
    verdict: 'No',
    answer: (
      <>
        It has set an upper limit, a ceiling, and a limit says &ldquo;less than&rdquo;, not &ldquo;equal to&rdquo;. DESI&rsquo;s July 2026 ceiling is {DESI_JULY_2026.value} eV, which is just {ceilingRatio.toFixed(3)} times the normal-ordering floor.
      </>
    ),
  },
  {
    q: '“The laboratory and the sky now disagree.”',
    verdict: 'Not settled',
    answer: (
      <>
        The July 2026 DESI paper says its ceiling is {quote('nearly identical to the lower limit from neutrino oscillations under the normal mass ordering')} and that {quote('the inverted ordering is excluded at more than 3σ')}. It then adds that this {quote('should not be interpreted as strong evidence for the normal ordering, since most of the posterior volume is inconsistent with both mass orderings')}. So the paper itself does not say that the laboratory and the sky disagree. It may mean an error somewhere, new physics, or that the standard model of the universe needs a small change.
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

// ---- 3. Build your own neutrinos (the slider and the switch) ----
const MASS_BAR_MAX_EV = 0.075 // the longest single bar the picture can draw: the heaviest mass at the largest lightest mass (0.05 eV) is 0.0708 eV
const TOTAL_BAR_MAX_EV = 0.2

function Bar({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0.2rem 0', fontSize: '0.8125rem' }}>
      <span style={{ width: '9.5rem', flex: '0 0 auto' }}>{label}</span>
      <span style={{ flex: '1 1 auto', height: '0.9rem', backgroundColor: 'rgba(100,116,139,0.18)', borderRadius: '3px', position: 'relative' }}>
        <span style={{ display: 'block', height: '100%', width: `${Math.max(0, Math.min(1, value / max)) * 100}%`, backgroundColor: color, borderRadius: '3px' }} />
      </span>
      <span style={{ width: '5rem', textAlign: 'right', flex: '0 0 auto' }}>{four(value)} eV</span>
    </div>
  )
}

function BuildNeutrinos() {
  const [lightest, setLightest] = useState(0)
  const [ordering, setOrdering] = useState<Ordering>('normal')
  const m = massesForLightest(lightest, ordering)
  const ceiling = DESI_JULY_2026.value
  const under = m.sum <= ceiling
  const largestNormal = largestLightestUnder(ceiling, 'normal')
  const labels = ordering === 'normal' ? ['Lightest (ν₁)', 'Middle (ν₂)', 'Heaviest (ν₃)'] : ['Middle (ν₁)', 'Heaviest (ν₂)', 'Lightest (ν₃)']
  const values = [m.m1, m.m2, m.m3] // in the order of the labels: for the inverted ordering ν₁ is the middle mass, ν₂ the heaviest and ν₃ the lightest
  return (
    <div>
      <div style={{ marginBottom: '0.5rem' }}>
        {(['normal', 'inverted'] as const).map((o) => (
          <button
            key={o}
            type="button"
            className={`toggle-button${ordering === o ? ' is-selected' : ''}`}
            onClick={() => setOrdering(o)}
            style={{ marginRight: '0.5rem', padding: '0.35rem 0.9rem', fontSize: '0.8125rem' }}
          >
            {o === 'normal' ? 'Normal ordering' : 'Inverted ordering'}
          </button>
        ))}
      </div>
      <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.25rem' }}>
        The lightest neutrino’s mass: <span style={{ color: GUIDE }}>{four(lightest)} eV</span>
      </label>
      <input
        type="range"
        min={0}
        max={500}
        step={1}
        value={Math.round(lightest * 10000)}
        onChange={(e) => setLightest(Number(e.target.value) / 10000)}
        aria-label="The lightest neutrino's mass, from 0 to 0.05 electron-volts"
        style={{ width: '100%' }}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        <span>0</span>
        <span>0.025</span>
        <span>0.05 eV</span>
      </div>
      <div style={{ margin: '0.75rem 0 0.25rem' }}>
        {labels.map((l, i) => (
          <Bar key={l} label={l} value={values[i]} max={MASS_BAR_MAX_EV} color={GUIDE} />
        ))}
        <Bar label="Total of the three" value={m.sum} max={TOTAL_BAR_MAX_EV} color={under ? '#0f766e' : '#b45309'} />
      </div>
      <p style={{ margin: '0.5rem 0 0', fontSize: '0.9375rem' }}>
        The three masses add up to <strong>{four(m.sum)} eV</strong>. DESI&rsquo;s July 2026 ceiling is {ceiling} eV, so this total is <strong>{under ? 'below' : 'above'}</strong> it.{' '}
        {ordering === 'inverted' ? (
          <>
            Even with the lightest neutrino at zero, the inverted ordering gives {four(floorInverted)} eV, which is above the ceiling, so <strong>no lightest mass fits under it</strong>.
          </>
        ) : (
          <>
            For the normal ordering, the largest lightest mass that stays under the ceiling is <strong>{largestNormal === null ? 'none' : `${four(largestNormal)} eV`}</strong>, so the lightest neutrino would have to be almost massless.
          </>
        )}
      </p>
      <p style={{ margin: '0.5rem 0 0', fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
        With the lightest at zero, the totals are this page&rsquo;s two floors: {four(floorNormal)} eV (normal) and {four(floorInverted)} eV (inverted). The gaps between the masses are the ones measured by oscillation experiments, from NuFIT 6.0. Which ordering is true has not been settled.
      </p>
    </div>
  )
}

// ---- 4. Who found what, and when ----
function Timeline() {
  return (
    <ol style={{ listStyle: 'none', margin: '0.5rem 0', padding: '0 0 0 1rem', borderLeft: `3px solid ${GUIDE}` }}>
      {NEUTRINO_TIMELINE.map((e) => {
        const bound = e.boundName ? BOUNDS.find((b) => b.name === e.boundName) : undefined
        return (
          <li key={`${e.year}-${e.month}`} style={{ margin: '0 0 0.6rem', fontSize: '0.875rem' }}>
            <strong style={{ color: GUIDE }}>{e.label}.</strong> {e.what}
            {bound && (
              <>
                {' '}
                {bound.kind === 'direct' ? 'Limit: ' : 'Ceiling on the sum of the three masses: '}
                <strong>{bound.value} eV</strong>
                {bound.kind === 'direct' ? ' for one kind of neutrino.' : '.'}
              </>
            )}{' '}
            <span style={{ color: 'var(--text-muted)' }}>({e.source})</span>
          </li>
        )
      })}
    </ol>
  )
}

export function NeutrinoMassFieldGuide() {
  return (
    <div id="neutrino-mass-field-guide" style={{ marginTop: '3rem' }}>
      <div style={{ paddingTop: '1.5rem', borderTop: `6px solid ${GUIDE}` }}>
        <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>The neutrino mass field guide</h3>
        <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
          You have seen how a tiny mass leaves a mark on the sky, and how the floor and the ceilings compare. Now meet the story around it. Everything here is as of December 2026, and the dates sit beside the figures, because this is a field that keeps changing. A label shows what kind of fact
          each section holds: <strong>real measurements, as published</strong>; <strong>real figures from this page&rsquo;s own formula</strong>; or <strong>a sketch</strong> drawn for this page. Every link opens in a new tab and was read on 8 December 2026 (three Fermilab pages in the
          introduction excepted, as it says there).
        </p>
      </div>

      <Section n={1} title="Myth, fact or still a mystery?">
        <Label kind="quiz" />
        <p style={paragraph}>Three things people say about the weight of neutrinos. Think first, then press the button.</p>
        <MythQuiz />
        <GuideLinks ids={['desiJuly', 'nufit', 'kit']} />
      </Section>

      <Section n={2} title="The sky’s map">
        <Label kind="measured" />
        <p style={paragraph}>The cosmic web that DESI maps, and whose clumps the neutrino sea very slightly smooths.</p>
        <figure style={{ margin: '0.75rem 0', padding: 0 }}>
          <img
            src={`${BASE}images/cosmic-horizons-4/desi-year3-data-slice-noirlab2512b.jpg`}
            alt="A black rectangle with a fan-shaped wedge of fine blue and white threads and dots, widest at the top and narrowing to a bright white point at the bottom, with darker curved gaps running across it."
            width={1200}
            height={600}
            loading="lazy"
            decoding="async"
            style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 700px)' }}
          />
          <figcaption style={{ marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' }}>
            <strong>DESI Year-3 Data Slice.</strong>
            <br />
            <em>
              Credit: DESI Collaboration/DOE/KPNO/NOIRLab/NSF/AURA/R. Proctor. Licence: Creative Commons Attribution 4.0 (CC BY 4.0), as stated on{' '}
              <ExternalLink href="https://noirlab.edu/public/copyright/">NOIRLab&rsquo;s copyright page</ExternalLink>. Source:{' '}
              <ExternalLink href="https://noirlab.edu/public/images/noirlab2512b/">NOIRLab, &ldquo;DESI Year-3 Data Slice&rdquo;</ExternalLink> (19 March 2025; NOIRLab lists it as artwork). We made a smaller copy (1200 &times; 600 pixels) and changed nothing else.
            </em>
            <br />
            <strong>How to read this picture.</strong> A rendering made from DESI&rsquo;s data. NOIRLab&rsquo;s page describes it as the largest 3D map of the universe ever made, with most galaxies and clusters lying along the strands of a web shaped by gravity, and voids between them.
            <br />
            &bull; <strong>The fan-shaped wedge</strong> is a slice through the 3D map. <em>Our reading:</em> the narrow point at the bottom is where we are, and the fan opens toward more distant space. NOIRLab&rsquo;s page does not say this.
            <br />
            &bull; <strong>The fine blue and white threads and dots</strong> make up the map. NOIRLab&rsquo;s page says that most galaxies lie along strands, with voids between.
            <br />
            &bull; <strong>The darker curved gaps</strong> across the wedge are visible in the picture. NOIRLab&rsquo;s page does not explain them, so we do not either.
            <br />
            <strong>Look at</strong> the web of threads and the dark gaps. <strong>What it means:</strong> matter is gathered into threads, with emptier voids between. <strong>Why it matters:</strong> the neutrino sea very slightly smooths the smallest clumps, and DESI measures the pattern of the
            clumps to look for that smoothing.
            <br />
            <strong>Where the real picture comes from.</strong> <em>Measured:</em> the galaxy positions behind it, by DESI. <em>Calculated here:</em> nothing. <em>Imagined for the question:</em> the rendering is an artist&rsquo;s image made from that data.
          </figcaption>
        </figure>
        <GuideLinks ids={['desiGuide', 'fermilabMap']} />
      </Section>

      <Section n={3} title="Build your own neutrinos">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          Oscillation experiments measure the gaps between the three masses, not the masses themselves. Pick an ordering and move the lightest neutrino&rsquo;s mass to see the other two, and how the total compares with DESI&rsquo;s ceiling.
        </p>
        <BuildNeutrinos />
      </Section>

      <Section n={4} title="Who found what, and when">
        <Label kind="sketch" />
        <p style={paragraph}>A timeline, oldest first and not to scale. Each line names the page it comes from. The limits are the ones this page uses.</p>
        <Timeline />
        <GuideLinks ids={['planck', 'katrinPaper', 'nufit', 'desiNeutrino', 'negativeMass', 'desiJuly']} />
      </Section>

      <Section n={5} title="What the teams themselves say">
        <Label kind="quotes" />
        <p style={paragraph}>
          The July 2026 DESI paper says that its ceiling is {quote('nearly identical to the lower limit from neutrino oscillations under the normal mass ordering')}, that the inverted ordering is {quote('excluded at more than 3σ')} in this analysis, and that this {quote('should not be interpreted as strong evidence for the normal ordering')}. KIT&rsquo;s release says that KATRIN found neutrinos weigh less than 0.45 electronvolts, nearly half the earlier limit. This guide does not say who is right.
        </p>
        <p style={{ fontSize: '0.8125rem', margin: '0 0 0.5rem' }}>
          <strong>About these sources.</strong> The DESI quotes were checked in the paper&rsquo;s own web page on 8 December 2026. The KIT line was read on KIT&rsquo;s page through a summarising tool, not word for word.
        </p>
        <GuideLinks ids={['desiJuly', 'kit']} />
      </Section>

      <Section n={6} title="What this guide does not tell you">
        <p style={paragraph}>
          Whether the sky and the laboratory really disagree; which mass ordering is true; KATRIN&rsquo;s final result (about a quarter of its data had been analysed by April 2025, according to KIT&rsquo;s release); and anything published after the sources above were read.
        </p>
      </Section>
    </div>
  )
}
