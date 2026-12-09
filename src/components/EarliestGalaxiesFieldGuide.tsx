import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  distanceThenLightYearsPlanck,
  distanceTodayLightYearsPlanck,
  EARLIEST_GALAXIES_TIMELINE,
  LYMAN_ALPHA_NM,
  lightBandForWavelengthNm,
  lightTravelYearsPlanck,
  lymanAlphaInNircamRange,
  MAX_REDSHIFT,
  MOM_Z14_REDSHIFT,
  NIRCAM_LYMAN_ALPHA_REDSHIFT_LIMITS,
  NUMBER_DENSITY_EXCESS,
  observedWavelengthNm,
  WEBB_NIRCAM_RANGE_NM,
} from '../physics/earliestGalaxies'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 5: "The earliest galaxies field guide", shown after the tutor's explanation so it gives away nothing before the learner
// has guessed (CLAUDE.md §12). Draft wording: docs/audit/cosmic-horizons/05-reaudit-draft-wording.md, section D (owner's "all defaults", 2026-12-09).
// Sources: every link was fetched on 2026-12-09, through a summarising tool, so no line below is a word-for-word quote and none is shown as one. The
// numbers (the two distances, the light travel time, the count and its range, the camera's reach, the timeline) come from the physics module
// (CLAUDE.md §9). Our own wording, not from a source: the quiz's reading of the numbers and the slider. Pattern copied from Cosmic Horizons 1 to 4.

const GUIDE = '#7c3aed'
const TEAL = '#2dd4bf'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const billions = (years: number) => (years / 1e9).toFixed(2)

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

function Label({ kind }: { kind: 'measured' | 'page-numbers' | 'quiz' | 'summary' | 'sketch' }) {
  const text =
    kind === 'measured'
      ? 'Real measurements, as published'
      : kind === 'page-numbers'
        ? 'Real figures from this page’s own formula'
        : kind === 'quiz'
          ? 'Statements people make, checked against the sources'
          : kind === 'summary'
            ? 'What the papers say, in our words'
            : 'A list drawn for this page, not data'
  const color = kind === 'measured' ? '#0f766e' : kind === 'page-numbers' ? '#7c3aed' : kind === 'quiz' ? '#b45309' : kind === 'summary' ? '#0369a1' : '#64748b'
  return (
    <span style={{ display: 'inline-block', marginBottom: '0.5rem', padding: '0.1rem 0.5rem', fontSize: '0.75rem', fontWeight: 'bold', color: '#fff', backgroundColor: color, borderRadius: '4px' }}>
      {text}
    </span>
  )
}

// ---- the links (each page was fetched on 2026-12-09, through a summarising tool) ----
interface GuideLinkData {
  href: string
  label: string
  what: string
}
export const GUIDE_LINKS: Record<string, GuideLinkData> = {
  naidu: {
    href: 'https://arxiv.org/abs/2505.11263',
    label: 'A Cosmic Miracle: a remarkably luminous galaxy at z=14.44 confirmed with JWST (Naidu et al., 2025)',
    what: 'the paper that reports MoM-z14 and its count of bright galaxies. It is written for scientists.',
  },
  esaRelease: {
    href: 'https://esawebb.org/news/weic2603/',
    label: 'ESA/Webb: Webb pushes boundaries of observable Universe closer to Big Bang (28 January 2026)',
    what: 'ESA’s announcement of MoM-z14, in plain words. It rounds the paper’s count to “100 times”.',
  },
  nasaMilestone: {
    href: 'https://science.nasa.gov/asset/webb/webb-spectra-reach-new-milestone-in-redshift-frontier/',
    label: 'NASA: Webb spectra reach a new milestone in the redshift frontier',
    what: 'how Webb’s camera finds candidates by the Lyman break and its spectrograph then measures the exact redshift (written in 2022, about an earlier record).',
  },
  nasaRedshift: {
    href: 'https://science.nasa.gov/asset/webb/what-is-cosmological-redshift/',
    label: 'NASA: What is cosmological redshift?',
    what: 'how the expansion of the universe stretches light and moves the most distant galaxies’ light into the infrared.',
  },
  nircam: {
    href: 'https://science.nasa.gov/mission/webb/nircam/',
    label: 'NASA: NIRCam, Webb’s near-infrared camera',
    what: 'the camera and the range of light it is designed to capture, 0.6 to 5 microns.',
  },
  curtisLake: {
    href: 'https://arxiv.org/abs/2212.04568',
    label: 'Spectroscopic confirmation of four metal-poor galaxies at z=10.3-13.2 (Curtis-Lake et al., 2023)',
    what: 'the paper behind JADES-GS-z13-0. It is written for scientists.',
  },
  bunker: {
    href: 'https://arxiv.org/abs/2302.07256',
    label: 'JADES NIRSpec spectroscopy of GN-z11 (Bunker et al., 2023)',
    what: 'the paper that gives GN-z11 a redshift of 10.603. It is written for scientists.',
  },
  carniani: {
    href: 'https://arxiv.org/abs/2405.18485',
    label: 'Spectroscopic confirmation of two luminous galaxies at z∼14 (Carniani et al., 2024)',
    what: 'the paper that first reported JADES-GS-z14-0 at 14.32. It is written for scientists.',
  },
  helton: {
    href: 'https://arxiv.org/abs/2512.19695',
    label: 'Ultra-deep rest-frame optical spectroscopy of JADES-GS-z14-0 (Helton et al., version 2, November 2026)',
    what: 'a Webb paper that gives this galaxy as about 14.18, from emission lines. It is written for scientists.',
  },
  fontana: {
    href: 'https://arxiv.org/abs/2610.12121',
    label: 'Too many or too bright? Status and perspectives in the study of the UV luminosity function at z ≥ 10 (October 2026)',
    what: 'a review of what is known about bright galaxies at redshifts above 10, including that the confirmed record is 14.44. It is written for scientists.',
  },
  heintz: {
    href: 'https://arxiv.org/abs/2606.30787',
    label: 'JWST spectroscopy of galaxies at z > 10: damped Lyα absorbers reveal efficient star formation and hidden redshift biases (Heintz et al., June 2026)',
    what: 'a paper on 25 galaxies above redshift 10, and on how gas absorption can bias a redshift. It is written for scientists.',
  },
  sun: {
    href: 'https://arxiv.org/abs/2307.15305',
    label: 'Bursty star formation naturally explains the abundance of bright galaxies at cosmic dawn (Sun et al., 2023)',
    what: 'one proposed explanation for the many bright galaxies. It is written for scientists.',
  },
  dekel: {
    href: 'https://arxiv.org/abs/2303.04827',
    label: 'Efficient formation of massive galaxies at cosmic dawn by feedback-free starbursts (Dekel et al., 2023)',
    what: 'another proposed explanation. It is written for scientists.',
  },
  zhang: {
    href: 'https://arxiv.org/abs/2609.28257',
    label: 'JWST evidence for a sharp “Cosmic Daybreak” at z = 15 (Zhang et al., September 2026)',
    what: 'a speculative 2026 paper that proposes a sudden start to galaxy formation near redshift 15, linked to a kind of dark matter. It is written for scientists.',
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
const travelBn = billions(lightTravelYearsPlanck(MOM_Z14_REDSHIFT))
const thenBn = billions(distanceThenLightYearsPlanck(MOM_Z14_REDSHIFT))
const nowBn = billions(distanceTodayLightYearsPlanck(MOM_Z14_REDSHIFT))

const QUIZ: Array<{ q: string; verdict: string; answer: ReactNode }> = [
  {
    q: '“The galaxy we see is the galaxy as it is today.”',
    verdict: 'No',
    answer: (
      <>
        The light from MoM-z14 travelled for about {travelBn} billion years (this page&rsquo;s model, Table 1), so the picture shows the galaxy as it was then. Whatever the galaxy has become since, we cannot see it yet. It is like starlight: you see the star
        as it was when that light left, not as it is tonight.
      </>
    ),
  },
  {
    q: '“A bigger redshift only means farther away.”',
    verdict: 'Not quite',
    answer: (
      <>
        A redshift measures how much the light was stretched on its way. A bigger redshift means the light left earlier and was stretched more, and that goes with a greater distance, but there are two distances. When the light left, MoM-z14 was about{' '}
        {thenBn} billion light-years from where we are now. Space has stretched since, so it is now about {nowBn} billion light-years away. Neither is the {travelBn} billion years the light travelled. (These are this page&rsquo;s model numbers.)
      </>
    ),
  },
  {
    q: '“Webb found galaxies that the models say cannot exist.”',
    verdict: 'Not settled',
    answer: (
      <>
        The paper reports about {NUMBER_DENSITY_EXCESS.best} times more bright galaxies than the models predicted, with a range of {NUMBER_DENSITY_EXCESS.low} to {NUMBER_DENSITY_EXCESS.high}; ESA&rsquo;s announcement rounds this to &ldquo;100 times&rdquo;. That is more
        than expected, which is not the same as impossible. What built them so fast is still open. Two papers propose explanations, bursty star formation and &ldquo;feedback-free&rdquo; starbursts (see the links), and another paper argues
        that some redshifts may be biased, so the count could change. We do not pick one.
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

// ---- 2. How far can the camera see the line? (the slider) ----
const SCALE_MAX_NM = 4000 // the longest wavelength the bar draws: at the model's largest redshift (30) the line arrives at 3,769 nm

function StretchSlider() {
  const [z, setZ] = useState(1)
  const nm = observedWavelengthNm(LYMAN_ALPHA_NM, z)
  const band = lightBandForWavelengthNm(nm)
  const inRange = lymanAlphaInNircamRange(z)
  const pos = (x: number) => `${Math.max(0, Math.min(1, x / SCALE_MAX_NM)) * 100}%`
  return (
    <div>
      <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.25rem' }}>
        The redshift: <span style={{ color: GUIDE }}>{z.toFixed(1)}</span>
      </label>
      <input
        type="range"
        min={0}
        max={MAX_REDSHIFT * 10}
        step={1}
        value={Math.round(z * 10)}
        onChange={(e) => setZ(Number(e.target.value) / 10)}
        aria-label={`The redshift, from 0 to ${MAX_REDSHIFT}`}
        style={{ width: '100%' }}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        <span>0</span>
        <span>{MAX_REDSHIFT / 2}</span>
        <span>{MAX_REDSHIFT}</span>
      </div>
      <div style={{ position: 'relative', height: '1.6rem', margin: '0.75rem 0 0.25rem', backgroundColor: 'rgba(100,116,139,0.18)', borderRadius: '3px' }} aria-hidden="true">
        <div
          style={{ position: 'absolute', top: 0, bottom: 0, left: pos(WEBB_NIRCAM_RANGE_NM.min), width: `calc(${pos(Math.min(WEBB_NIRCAM_RANGE_NM.max, SCALE_MAX_NM))} - ${pos(WEBB_NIRCAM_RANGE_NM.min)})`, backgroundColor: 'rgba(15,118,110,0.35)' }}
        />
        <div style={{ position: 'absolute', top: '-0.2rem', bottom: '-0.2rem', width: '4px', left: `calc(${pos(nm)} - 2px)`, backgroundColor: GUIDE }} />
      </div>
      <div style={{ position: 'relative', height: '1rem', fontSize: '0.75rem', color: 'var(--text-muted)' }} aria-hidden="true">
        <span style={{ position: 'absolute', left: 0 }}>0 nm</span>
        <span style={{ position: 'absolute', left: pos(WEBB_NIRCAM_RANGE_NM.min), transform: 'translateX(-50%)' }}>600</span>
        <span style={{ position: 'absolute', right: 0 }}>4,000 nm</span>
      </div>
      <p style={{ margin: '0.5rem 0 0' }}>
        The Lyman-alpha line, which leaves at {LYMAN_ALPHA_NM} nm, arrives at <strong>{Math.round(nm).toLocaleString('en-US')} nm</strong>, which is <strong>{band}</strong> light. It is{' '}
        <strong>{inRange ? 'inside' : 'outside'}</strong> the range of Webb&rsquo;s NIRCam camera (the green band, {WEBB_NIRCAM_RANGE_NM.min} to {WEBB_NIRCAM_RANGE_NM.max.toLocaleString('en-US')} nm).
      </p>
      <p style={{ margin: '0.5rem 0 0', fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
        The camera&rsquo;s range would hold the line from a redshift of about {NIRCAM_LYMAN_ALPHA_REDSHIFT_LIMITS.lowest.toFixed(1)} up to about {NIRCAM_LYMAN_ALPHA_REDSHIFT_LIMITS.highest.toFixed(1)}. This page&rsquo;s model stops at {MAX_REDSHIFT}, so the bar stops there too.
        The arrival wavelength is the formula wavelength × (1 + redshift) from Picture 1. The bar is a drawing made for this page, not data.
      </p>
    </div>
  )
}

// ---- 3. Who found what, and when ----
function Timeline() {
  return (
    <ol style={{ listStyle: 'none', margin: '0.5rem 0', padding: '0 0 0 1rem', borderLeft: `3px solid ${GUIDE}` }}>
      {EARLIEST_GALAXIES_TIMELINE.map((e) => (
        <li key={`${e.year}-${e.month}-${e.source}`} style={{ margin: '0 0 0.6rem', fontSize: '0.875rem' }}>
          <strong style={{ color: GUIDE }}>{e.label}.</strong> {e.what} <span style={{ color: 'var(--text-muted)' }}>({e.source})</span>
        </li>
      ))}
    </ol>
  )
}

export function EarliestGalaxiesFieldGuide() {
  return (
    <div id="earliest-galaxies-field-guide" style={{ marginTop: '3rem' }}>
      <div style={{ paddingTop: '1.5rem', borderTop: `6px solid ${GUIDE}` }}>
        <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>The earliest galaxies field guide</h3>
        <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
          You have seen how stretched light gives a galaxy&rsquo;s redshift, and how the record compares with what the models expected. Now meet the story around it. Everything here is as of December 2026, and the dates sit beside the figures, because this is a
          field that is still moving. A label at the top of each section says what it holds: <strong>real measurements, as published</strong>; <strong>real figures from this page&rsquo;s own formula</strong>; <strong>what the papers say, in our words</strong>; or <strong>a list or drawing made for this page</strong>. Every link opens in a new tab and was
          fetched on 9 December 2026, through a summarising tool, not read word for word.
        </p>
      </div>

      <Section n={1} title="Myth, fact or still a mystery?">
        <Label kind="quiz" />
        <p style={paragraph}>Three things people say about these galaxies. Think first, then press the button.</p>
        <MythQuiz />
        <GuideLinks ids={['naidu', 'esaRelease', 'sun', 'dekel']} />
      </Section>

      <Section n={2} title="How far can the camera see the line?">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          Move the redshift and watch where the stretched Lyman-alpha line lands, and whether Webb&rsquo;s NIRCam camera can still catch it. This is the idea behind Picture 1, with the whole camera range drawn.
        </p>
        <StretchSlider />
        <GuideLinks ids={['nasaRedshift', 'nircam', 'nasaMilestone']} />
      </Section>

      <Section n={3} title="Who found what, and when">
        <Label kind="sketch" />
        <p style={paragraph}>
          The record, oldest first and not to scale. Each line names the page it comes from. A redshift can be revised: the line for JADES-GS-z14-0 changes from 14.32 to about 14.18, which is why Table 2 shows the newer value.
        </p>
        <Timeline />
        <GuideLinks ids={['curtisLake', 'bunker', 'carniani', 'naidu', 'esaRelease', 'fontana', 'helton']} />
      </Section>

      <Section n={4} title="How sure are we?">
        <Label kind="summary" />
        <p style={paragraph}>
          <strong>A spectrum settles it better than colours.</strong> A galaxy first picked out by its colours through filters has only an estimated redshift, which can be wrong. A spectrum measures where lines and edges fall, which is why only spectra make a galaxy
          &ldquo;confirmed&rdquo; on this page.
        </p>
        <p style={paragraph}>
          <strong>Even a spectrum can mislead.</strong> According to Helton and colleagues, gas that absorbs light (damped Lyman-alpha absorption) can make the Lyman-alpha break look farther than the galaxy is, which is how they explain why the first value for
          JADES-GS-z14-0 (14.32) was higher than the later one (about 14.18), measured from emission lines. Heintz and colleagues describe the same kind of bias across 25 galaxies above redshift 10. Our reading: the record is solid at about 14, and its last
          decimal place can still move.
        </p>
        <p style={paragraph}>
          <strong>Candidates beyond 15 are not confirmed.</strong> The October 2026 review says the largest confirmed redshift is still {MOM_Z14_REDSHIFT}. Any candidates farther than that have no spectrum yet.
        </p>
        <GuideLinks ids={['helton', 'heintz', 'fontana', 'nasaMilestone']} />
      </Section>

      <Section n={5} title="What the teams themselves say">
        <Label kind="summary" />
        <p style={paragraph}>
          <strong>Naidu and colleagues (2025)</strong> report MoM-z14 at a redshift of {MOM_Z14_REDSHIFT}, confirmed with Webb&rsquo;s NIRSpec spectrograph, and a count of bright galaxies about {NUMBER_DENSITY_EXCESS.best} times what earlier models predicted (range{' '}
          {NUMBER_DENSITY_EXCESS.low} to {NUMBER_DENSITY_EXCESS.high}). <strong>ESA&rsquo;s announcement</strong> says the same in plain words and rounds the count to 100 times.
        </p>
        <p style={paragraph}>
          <strong>Sun and colleagues</strong> and <strong>Dekel and colleagues</strong> each propose an explanation for the many bright galaxies (bursty star formation, and &ldquo;feedback-free&rdquo; starbursts; we took this from their titles and did not read the full papers). <strong>Zhang and colleagues (September 2026)</strong>{' '}
          go further and propose a sudden start of galaxy formation near redshift 15, tied to a kind of dark matter. That is a speculative proposal, not a finding.
        </p>
        <p style={{ fontSize: '0.8125rem', margin: '0 0 0.5rem' }}>
          <strong>About these sources.</strong> The descriptions above come from the papers&rsquo; pages and abstracts as read through a summarising tool on 9 December 2026, not word for word. The word &ldquo;speculative&rdquo; for the Zhang paper is ours:
          we did not search for other teams&rsquo; responses to it.
        </p>
        <GuideLinks ids={['naidu', 'esaRelease', 'sun', 'dekel', 'zhang']} />
      </Section>

      <Section n={6} title="What this guide does not tell you">
        <p style={paragraph}>
          What built these galaxies so fast; whether the count of bright galaxies will hold up as more spectra come in; what lies beyond redshift 14.44; and anything published after December 2026.
        </p>
      </Section>
    </div>
  )
}
