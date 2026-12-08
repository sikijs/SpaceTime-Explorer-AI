import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  EARLY_MEASUREMENT,
  HSC_Y3_BEFORE,
  LUMPINESS_TIMELINE,
  MEASUREMENTS,
  measurementsCovering,
  OTHER_SURVEYS,
  PLANCK_OWN,
  s8,
  tensionSigma,
} from '../physics/lumpiness'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 3: "The lumpiness field guide", shown after the tutor's explanation so it gives away nothing before the learner has
// guessed (CLAUDE.md §12). Draft wording: docs/audit/cosmic-horizons/03-reaudit-draft-wording.md, section E (owner's "approve", 2026-12-08). Every link
// was fetched and read on 2026-12-08 by a research agent, and the abstracts of the Subaru and UNIONS papers and the quoted lines were read through a
// summarising tool, which the guide says. The S8 values, the sigmas and the "which bars cover this value" list come from the physics module.
// Pattern copied from Cosmic Horizons 1 and 2 (HubbleTensionFieldGuide, EvolvingDarkEnergyFieldGuide) and Gravity and Curved Spacetime 7.

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const TEAL = '#2dd4bf'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const quote = (text: string) => <>&ldquo;{text}&rdquo;</>
const three = (n: number) => n.toFixed(3)
const two = (n: number) => n.toFixed(2)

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
  fermilab: {
    href: 'https://news.fnal.gov/2026/01/dark-energy-survey-scientists-release-new-analysis-of-how-the-universe-expands/',
    label: 'Fermilab: Dark Energy Survey scientists release a new analysis of how the universe expands',
    what: 'the Year 6 result in plain words (22 January 2026). Its only pictures are photographs of the camera.',
  },
  aura: {
    href: 'https://www.aura-astronomy.org/blog/2026/01/22/dark-energy-survey-scientists-release-analysis-of-all-six-years-of-survey-data/',
    label: 'AURA: Dark Energy Survey scientists release analysis of all six years of survey data',
    what: 'NSF NOIRLab’s release of the same result (22 January 2026), with short plain definitions of weak lensing, galaxy clustering and S₈.',
  },
  leiden: {
    href: 'https://www.universiteitleiden.nl/en/news/2025/03/kids-doesnt-shake-up-cold-dark-matter-model-after-all',
    label: 'Leiden University: KiDS doesn’t shake up the cold dark matter model after all',
    what: 'the KiDS-Legacy result in plain words (28 March 2025), with 41 million galaxies.',
  },
  review: {
    href: 'https://arxiv.org/abs/2602.12238',
    label: 'Status of the S₈ tension: a 2026 review (Pantos and Perivolaropoulos)',
    what: 'a review that compares many measurements. It is written for scientists.',
  },
  kidsLegacy: { href: 'https://arxiv.org/abs/2503.19441', label: 'KiDS-Legacy (Wright et al., 2025)', what: 'the paper behind the KiDS-Legacy value. It is written for scientists.' },
  kids1000: { href: 'https://arxiv.org/abs/2007.15633', label: 'KiDS-1000 (Asgari et al., 2020)', what: 'the paper behind the first KiDS value. It is written for scientists.' },
  desPaper: {
    href: 'https://arxiv.org/abs/2602.10065',
    label: 'Dark Energy Survey Year 6: cosmic shear (2026)',
    what: 'the paper behind the DES values. It has a second version (23 November 2026). It is written for scientists.',
  },
  subaru: {
    href: 'https://arxiv.org/abs/2511.18134',
    label: 'Subaru Hyper Suprime-Cam Year 3 reanalysis (posted November 2025)',
    what: 'the paper behind the Subaru reanalysis. Its abstract was read through a summarising tool, not the whole paper.',
  },
  unions: {
    href: 'https://arxiv.org/abs/2605.13547',
    label: 'UNIONS cosmic shear (May 2026)',
    what: 'the paper behind the UNIONS value. Its abstract was read through a summarising tool, not the whole paper.',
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
const byName = (name: string) => MEASUREMENTS.find((m) => m.name === name)!
const desNla = byName('DES Y6 (NLA)')
const desTatt = byName('DES Y6 (TATT)')
const kidsLegacy = byName('KiDS-Legacy')
const hsc = OTHER_SURVEYS.find((m) => m.name === 'HSC Y3 (reanalysis)')!

const QUIZ: Array<{ q: string; verdict: string; answer: ReactNode }> = [
  {
    q: '“KiDS’s tension went away, so the lumpiness question is settled.”',
    verdict: 'Not so',
    answer: (
      <>
        The Dark Energy Survey&rsquo;s Year 6 result still sits below the microwave-background value. Its own paper gives {desNla.paperSigma.split(' ')[0]} and {desTatt.paperSigma.split(' ')[0]} sigma for its two ways of treating one effect, and a February 2026 review puts it at 2.4 to 2.7
        sigma. The two figures come from different papers and different comparisons, so each is credited to its own source. By this page&rsquo;s simple rule the two DES values are {two(tensionSigma(EARLY_MEASUREMENT, desNla))} and {two(tensionSigma(EARLY_MEASUREMENT, desTatt))} sigma away.
      </>
    ),
  },
  {
    q: '“All lensing surveys find the universe smoother than predicted.”',
    verdict: 'No',
    answer: (
      <>
        KiDS-Legacy found S₈ = {three(kidsLegacy.value)}, in agreement with the microwave background. A reanalysis of Subaru&rsquo;s Hyper Suprime-Cam data (final version September 2026) moved from {three(HSC_Y3_BEFORE.value)} to {three(hsc.value)}, toward the microwave-background value. DES Year 6 stays lower. So the picture is mixed, not
        one survey after another saying the same thing. (The Subaru figures were read from the paper&rsquo;s abstract through a summarising tool.)
      </>
    ),
  },
  {
    q: '“A gap of about 2 sigma is a discovery of new physics.”',
    verdict: 'No',
    answer: (
      <>
        About 2 sigma is a hint. The Dark Energy Survey&rsquo;s own release says the gap has widened with new data {quote('though not definitively enough to overturn existing theory')}. The 2026 review says that survey systematics may contribute and that new physics is not excluded. Neither an error nor new physics has been shown.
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

// ---- 3. Build your own universe (the two sliders) ----
function BuildUniverse() {
  const [sigma8, setSigma8] = useState(0.8)
  const [omegaMatter, setOmegaMatter] = useState(0.3)
  const value = s8(sigma8, omegaMatter)
  const covering = measurementsCovering(value)
  return (
    <div>
      <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.25rem' }}>
        σ₈, how lumpy matter is on a certain scale: <span style={{ color: GUIDE }}>{sigma8.toFixed(3)}</span>
      </label>
      <input
        type="range"
        min={700}
        max={900}
        step={5}
        value={Math.round(sigma8 * 1000)}
        onChange={(e) => setSigma8(Number(e.target.value) / 1000)}
        aria-label="σ₈ from 0.700 to 0.900"
        style={{ width: '100%' }}
      />
      <label style={{ display: 'block', fontWeight: 'bold', margin: '0.5rem 0 0.25rem' }}>
        Ωm, the share of the universe’s energy that is matter: <span style={{ color: GUIDE }}>{omegaMatter.toFixed(3)}</span>
      </label>
      <input
        type="range"
        min={200}
        max={400}
        step={5}
        value={Math.round(omegaMatter * 1000)}
        onChange={(e) => setOmegaMatter(Number(e.target.value) / 1000)}
        aria-label="Ωm from 0.200 to 0.400"
        style={{ width: '100%' }}
      />
      <button
        type="button"
        className="toggle-button"
        onClick={() => {
          setSigma8(PLANCK_OWN.sigma8)
          setOmegaMatter(PLANCK_OWN.omegaMatter)
        }}
        style={{ margin: '0.5rem 0', padding: '0.35rem 0.9rem', fontSize: '0.8125rem' }}
      >
        Set to Planck’s own σ₈ ({PLANCK_OWN.sigma8}) and Ωm ({PLANCK_OWN.omegaMatter})
      </button>
      <p style={{ margin: '0.5rem 0 0', fontSize: '0.9375rem' }}>
        S₈ = σ₈ × √(Ωm ÷ 0.3) = {sigma8.toFixed(3)} × √({omegaMatter.toFixed(3)} ÷ 0.3) = <strong>{three(value)}</strong>.{' '}
        {covering.length > 0 ? (
          <>
            The error bar of {covering.length === 1 ? 'this published measurement' : 'these published measurements'} covers that value: <strong>{covering.join(', ')}</strong>.
          </>
        ) : (
          'No published measurement on this page has an error bar that covers that value.'
        )}
      </p>
      <p style={{ margin: '0.5rem 0 0', fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
        Lensing fixes S₈, not σ₈ and Ωm separately, so many pairs of sliders give the same S₈. Try two different pairs that give the same number.
      </p>
    </div>
  )
}

// ---- 4. Who found what, and when ----
function Timeline() {
  const all = [...MEASUREMENTS, ...OTHER_SURVEYS]
  return (
    <ol style={{ listStyle: 'none', margin: '0.5rem 0', padding: '0 0 0 1rem', borderLeft: `3px solid ${GUIDE}` }}>
      {LUMPINESS_TIMELINE.map((e) => {
        const ms = (e.measurements ?? []).map((n) => all.find((m) => m.name === n)!)
        return (
          <li key={`${e.year}-${e.month}`} style={{ margin: '0 0 0.6rem', fontSize: '0.875rem' }}>
            <strong style={{ color: GUIDE }}>{e.label}.</strong> {e.what}
            {ms.length > 0 && (
              <>
                {' '}
                S₈ used on this page: <strong>{ms.map((m) => `${m.name} ${three(m.value)}`).join(', ')}</strong>.
              </>
            )}{' '}
            <span style={{ color: 'var(--text-muted)' }}>({e.source})</span>
          </li>
        )
      })}
    </ol>
  )
}

export function LumpinessFieldGuide() {
  return (
    <div id="lumpiness-field-guide" style={{ marginTop: '3rem' }}>
      <div style={{ paddingTop: '1.5rem', borderTop: `6px solid ${GUIDE}` }}>
        <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>The lumpiness field guide</h3>
        <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
          You have seen how lumpy matter is, by the measurements of several surveys, and how they compare. Now meet the story around it. Everything here is as of December 2026, and the dates sit beside the figures, because this is a field that keeps changing. A label shows what kind of fact each
          section holds: <strong>real measurements, as published</strong>; <strong>real figures from this page&rsquo;s own formula</strong>; or <strong>a sketch</strong> drawn for this page. Every link opens in a new tab and was read on 8 December 2026.
        </p>
      </div>

      <Section n={1} title="Myth, fact or still a mystery?">
        <Label kind="quiz" />
        <p style={paragraph}>Three things people say about the lumpiness of the universe. Think first, then press the button.</p>
        <MythQuiz />
        <GuideLinks ids={['fermilab', 'review']} />
      </Section>

      <Section n={2} title="How DES maps matter">
        <Label kind="measured" />
        <p style={paragraph}>The Dark Energy Survey&rsquo;s own drawing of how it turns the shapes of millions of galaxies into a map of matter.</p>
        <figure style={{ margin: '0.75rem 0', padding: 0 }}>
          <img
            src={`${BASE}images/cosmic-horizons-3/des-mapping-matter-noirlab2603c.jpg`}
            alt="An illustration titled Mapping the distribution of matter in the universe. A large panel shows a blue telescope dome at the right, with wavy yellow strands of light running left past orange blobs to distant yellow galaxies over a faint web of dark matter. Three small panels at the right show yellow ovals and orange dots joined by white lines, each with a small key."
            width={1200}
            height={675}
            loading="lazy"
            decoding="async"
            style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 700px)' }}
          />
          <figcaption style={{ marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' }}>
            <strong>Mapping the distribution of matter in the universe.</strong>
            <br />
            <em>
              Credit: Jessie Muir, DES Collaboration. Licence: Creative Commons Attribution 4.0 (CC BY 4.0), as stated on{' '}
              <ExternalLink href="https://noirlab.edu/public/copyright/">NOIRLab&rsquo;s copyright page</ExternalLink>. Source:{' '}
              <ExternalLink href="https://noirlab.edu/public/images/noirlab2603c/">NOIRLab, &ldquo;Mapping matter distribution (horizontal)&rdquo;</ExternalLink> (22 January 2026). We made a smaller copy (1200 &times; 675 pixels) and changed nothing else.
            </em>
            <br />
            <strong>How to read this picture.</strong> A drawing by a DES scientist.
            <br />
            &bull; <strong>The big panel</strong> shows a telescope dome at the right, with wavy yellow strands of light running left to the distant galaxies, past dim orange blobs and a faint web of dark matter.
            <br />
            &bull; <strong>The three small panels</strong> at the right show yellow ovals (the shapes of faraway &ldquo;source&rdquo; galaxies) and orange dots (the positions of nearer &ldquo;lens&rdquo; galaxies), joined by white lines. NOIRLab&rsquo;s page says these are the correlations used to map the
            distribution of matter. Each small panel has a key in its corner.
            <br />
            <strong>Look at</strong> how the yellow strands wobble on the way to the dome. <strong>What it means:</strong> each strand is light from a distant galaxy, bent a little by matter on the way. <strong>Why it matters:</strong> the survey adds up millions of these small bends to make its map.
            <br />
            <strong>Where the real picture comes from.</strong> <em>Measured:</em> nothing. It is an illustration. <em>Calculated here:</em> nothing. <em>Imagined for the question:</em> the whole picture, drawn for the DES release.
          </figcaption>
        </figure>
        <GuideLinks ids={['aura', 'fermilab']} />
      </Section>

      <Section n={3} title="Build your own universe">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          Lensing measures one combined number, S₈, made from two ingredients: σ₈ (how lumpy matter is on a certain scale) and Ωm (how much of the universe&rsquo;s energy is matter). Move the two sliders and watch S₈ and which published measurements agree with it.
        </p>
        <BuildUniverse />
      </Section>

      <Section n={4} title="Who found what, and when">
        <Label kind="sketch" />
        <p style={paragraph}>A timeline, oldest first and not to scale. Each line names the page it comes from. The S₈ values are the ones this page uses.</p>
        <Timeline />
        <GuideLinks ids={['leiden', 'kids1000', 'kidsLegacy', 'subaru', 'desPaper', 'unions']} />
      </Section>

      <Section n={5} title="What the teams themselves say">
        <Label kind="quotes" />
        <p style={paragraph}>
          Fermilab&rsquo;s release (22 January 2026) says clumpiness {quote('appears less pronounced than current cosmological models predict')} and that the gap has widened with new data, {quote('though not definitively enough to overturn existing theory')}. Leiden&rsquo;s release (28 March 2025)
          quotes the KiDS team&rsquo;s Konrad Kuijken: {quote('everything suddenly fits exactly')}. The 2026 review says that survey systematics may contribute and that new physics is not excluded. This guide does not say who is right.
        </p>
        <p style={{ fontSize: '0.8125rem', margin: '0 0 0.5rem' }}>
          <strong>About these sources.</strong> These lines were read through a summarising tool, not word for word from the pages, so they are quoted exactly as that tool returned them and should be checked against the pages before being repeated.
        </p>
        <GuideLinks ids={['fermilab', 'leiden', 'review']} />
      </Section>

      <Section n={6} title="Two more surveys">
        <Label kind="measured" />
        <p style={paragraph}>Two surveys reported after this page&rsquo;s tables were made. They are shown here only, and Part 3&rsquo;s tables have not been changed. The last column is this page&rsquo;s own simple rule, as for every other survey.</p>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem', margin: '0.5rem 0' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--border-color, #ccc)', textAlign: 'left' }}>
              <th style={{ padding: '0.4rem 0.5rem 0.4rem 0' }}>Survey</th>
              <th style={{ padding: '0.4rem 0.5rem' }}>S₈</th>
              <th style={{ padding: '0.4rem 0', textAlign: 'right' }}>Sigma from Planck (this page’s rule)</th>
            </tr>
          </thead>
          <tbody>
            {OTHER_SURVEYS.map((m) => (
              <tr key={m.name} style={{ borderBottom: '1px solid var(--border-color, #ccc)' }}>
                <td style={{ padding: '0.4rem 0.5rem 0.4rem 0' }}>{m.name}</td>
                <td style={{ padding: '0.4rem 0.5rem' }}>
                  {three(m.value)} +{three(m.up)} −{three(m.down)}
                </td>
                <td style={{ padding: '0.4rem 0', textAlign: 'right' }}>{two(tensionSigma(EARLY_MEASUREMENT, m))}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p style={{ fontSize: '0.8125rem', margin: '0.5rem 0 0' }}>
          <strong>About these sources.</strong> Both abstracts were read through a summarising tool, not the whole papers. UNIONS&rsquo;s uncertainties are large, about 8 to 9 percent of its value, so its sigma from Planck is small by this page&rsquo;s rule. The Subaru reanalysis&rsquo;s earlier value was {three(HSC_Y3_BEFORE.value)}.
        </p>
        <GuideLinks ids={['subaru', 'unions']} />
        <p style={{ fontSize: '0.875rem', margin: '1rem 0 0' }}>
          <strong>What this guide does not tell you:</strong> which survey, if any, is wrong; whether new physics is involved; the Euclid survey&rsquo;s first results (none were found); and anything published after the sources above were read.
        </p>
      </Section>
    </div>
  )
}
