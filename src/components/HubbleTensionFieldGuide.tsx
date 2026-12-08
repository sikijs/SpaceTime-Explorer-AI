import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  DISTANCE_LADDER,
  H0DN_PUBLISHED_TENSION,
  HUBBLE_TIMELINE,
  ladderChain,
  ladderDistanceFromSlider,
  LADDER_LANDMARKS,
  LADDER_SLIDER_MAX_LY,
  LADDER_SLIDER_MIN_LY,
  MEASUREMENTS,
  EARLY_MEASUREMENT,
  rungForDistance,
  SHOES_PUBLISHED_SIGMA,
  tensionSigma,
  WEBB_CEPHEID_RESULT,
} from '../physics/hubbleTension'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 1: "The Hubble tension field guide", shown after the tutor's explanation so it gives away nothing before the learner has
// guessed (CLAUDE.md §12). Draft wording: docs/audit/cosmic-horizons/01-reaudit-draft-wording.md, section E (owner's "all defaults", 2026-12-08). Every link
// was fetched and read on 2026-12-08 by a research agent, except the ACT paper, whose abstract was read directly. The numbers come from the physics module.
// Pattern copied from Gravity and Curved Spacetime 7 (BlackHoleFieldGuide): numbered sections, a label for the kind of fact, links beside each section.

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const TEAL = '#2dd4bf'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const

const quote = (text: string) => <>&ldquo;{text}&rdquo;</>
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

function Label({ kind }: { kind: 'measured' | 'real-physics' | 'sketch' | 'quiz' }) {
  const text =
    kind === 'measured'
      ? 'Real measurements, as published'
      : kind === 'real-physics'
        ? 'Real figures from NASA’s picture, used in a drawing on this page'
        : kind === 'quiz'
          ? 'Statements people make, checked against the sources'
          : 'A sketch drawn for this page, not data'
  const color = kind === 'measured' ? '#0f766e' : kind === 'real-physics' ? '#7c3aed' : kind === 'quiz' ? '#b45309' : '#64748b'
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
  nasaTension: {
    href: 'https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-constant-and-tension/',
    label: 'NASA: The Hubble Constant and Hubble Tension',
    what: 'the ladder step by step, and the ideas people have put forward to explain the tension (updated August 2025).',
  },
  cern: {
    href: 'https://home.cern/science/physics/12-steps-idea-discovery/',
    label: 'CERN: 12 steps, from idea to discovery',
    what: 'a plain page on sigma, with a worked example.',
  },
  webb2023: {
    href: 'https://science.nasa.gov/blogs/webb/2023/09/12/webb-confirms-accuracy-of-universes-expansion-rate-measured-by-hubble-deepens-mystery-of-hubble-constant-tension/',
    label: 'NASA: Webb confirms accuracy of the universe’s expansion rate measured by Hubble',
    what: 'the first Webb check (12 September 2023): more than 320 Cepheids, with NGC 5584 at 72 million light-years.',
  },
  webb2024: {
    href: 'https://science.nasa.gov/missions/webb/nasas-webb-hubble-telescopes-affirm-universes-expansion-rate-puzzle-persists/',
    label: 'NASA: Webb and Hubble affirm the universe’s expansion rate puzzle persists',
    what: 'the second check (11 March 2024): about 1,000 Cepheids in five galaxies, out to NGC 5468 at 130 million light-years.',
  },
  esaWebb: {
    href: 'https://www.esa.int/Science_Exploration/Space_Science/Webb/Webb_Hubble_confirm_Universe_s_expansion_rate',
    label: 'ESA: Webb and Hubble confirm the Universe’s expansion rate',
    what: 'the same second check from ESA (11 March 2024), with a quote from Adam Riess.',
  },
  gaia: {
    href: 'https://science.nasa.gov/missions/hubble/hubble-and-gaia-team-up-to-fuel-cosmic-conundrum/',
    label: 'NASA: Hubble and Gaia team up',
    what: 'parallax explained with the Moon seen from Greece (a 2018 page, so its figures are older than this page’s).',
  },
  eso: {
    href: 'https://supernova.eso.org/exhibition/1111/?lang=en',
    label: 'ESO Supernova Planetarium: How astronomers measure distances',
    what: 'parallax, standard candles and redshift as the steps of the ladder.',
  },
  nasa2022: {
    href: 'https://science.nasa.gov/missions/hubble/hubble-reaches-new-milestone-in-mystery-of-universes-expansion-rate',
    label: 'NASA: Hubble reaches new milestone in mystery of the universe’s expansion rate',
    what: 'the 2022 SH0ES result in plain words (19 May 2022), with its figures of that year.',
  },
  noirlab: {
    href: 'https://noirlab.edu/public/news/noirlab2611/',
    label: 'NSF NOIRLab: The local universe’s expansion rate is clearer than ever, but still doesn’t add up',
    what: 'the community report in plain words (April 2026).',
  },
  uchicago: {
    href: 'https://news.uchicago.edu/story/new-webb-telescope-data-suggests-our-model-universe-may-hold-after-all',
    label: 'University of Chicago: New Webb Telescope data suggests our model of the universe may hold up after all',
    what: 'the Chicago-Carnegie team’s own account (13 August 2024), with plain explanations of the red-giant and carbon-star methods. It is written from that team’s point of view.',
  },
  starchild: {
    href: 'https://starchild.gsfc.nasa.gov/docs/StarChild/questions/cepheids.html',
    label: 'NASA StarChild: Cepheids',
    what: 'a short, plain page: Leavitt’s 1912 finding.',
  },
  esaPlanck2013: {
    href: 'https://www.esa.int/Science_Exploration/Space_Science/Planck/Planck_reveals_an_almost_perfect_Universe',
    label: 'ESA: Planck reveals an almost perfect Universe',
    what: 'the first Planck map (21 March 2013), with that release’s 67.15.',
  },
  riess2024: { href: 'https://arxiv.org/abs/2401.04773', label: 'Riess et al. 2024', what: 'the paper behind the Webb difference of −0.01 ± 0.03 magnitudes.' },
  freedman: { href: 'https://arxiv.org/abs/2408.06153', label: 'Freedman et al. 2024 (version 3, March 2025)', what: 'the Chicago-Carnegie paper, with its own statement about the standard model.' },
  h0dn: { href: 'https://arxiv.org/abs/2510.23823', label: 'The Local Distance Network (2025)', what: 'the community report, with its own two tension figures.' },
  act: {
    href: 'https://arxiv.org/abs/2503.14454',
    label: 'The Atacama Cosmology Telescope: DR6 constraints on extended cosmological models (2025)',
    what: 'a paper from another microwave-background telescope that tests proposed fixes. It is written for scientists.',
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
const QUIZ: Array<{ q: string; verdict: string; answer: ReactNode }> = [
  {
    q: '“Five sigma means the cause must be a mistake in a measurement.”',
    verdict: 'Not so',
    answer: (
      <>
        Sigma counts only random chance. It says that chance is an unlikely explanation. It does not say what the real explanation is, and a mistake that affects a whole measurement in the same way would not show up in sigma at all.
        CERN&rsquo;s page works a plain example: with 100 events expected, one sigma is 10, and 150 events seen is 5 sigma.
      </>
    ),
  },
  {
    q: '“Webb showed that crowding had spoiled the Hubble telescope’s Cepheid stars.”',
    verdict: 'No',
    answer: (
      <>
        Webb&rsquo;s measurements differed from Hubble&rsquo;s by {WEBB_CEPHEID_RESULT.differenceMagnitudes} ± {WEBB_CEPHEID_RESULT.uncertaintyMagnitudes} magnitudes, which is smaller than the give-or-take, so the two agreed. The
        authors report that unrecognised crowding is rejected as the explanation, at {WEBB_CEPHEID_RESULT.crowdingRejectedAtSigma} sigma ({WEBB_CEPHEID_RESULT.source}).
      </>
    ),
  },
  {
    q: '“Every team agrees that the tension is real.”',
    verdict: 'No',
    answer: (
      <>
        The Chicago-Carnegie team&rsquo;s best value is {two(MEASUREMENTS.find((m) => m.name === 'CCHP 2024')!.value)}, and its authors call their results consistent with the standard model of the universe. The SH0ES team and the 2025 community
        report find the higher value. That is why the status on this page is Contested.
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

// ---- 3. How far can each ruler reach? (the slider) ----
function lightYearsText(ly: number): string {
  if (ly >= 1e9) return `${(ly / 1e9).toPrecision(3)} billion light-years`
  if (ly >= 1e6) return `${(ly / 1e6).toPrecision(3)} million light-years`
  return `${Math.round(ly / 1e3)} thousand light-years`
}

function LadderSlider() {
  const [position, setPosition] = useState(0.5)
  const [distance, setDistance] = useState<number | null>(null)
  const ly = distance ?? ladderDistanceFromSlider(position)
  const rung = rungForDistance(ly)
  const chain = ladderChain(ly)
  const decades = Math.log10(LADDER_SLIDER_MAX_LY / LADDER_SLIDER_MIN_LY)
  const positionOf = (d: number) => Math.log10(d / LADDER_SLIDER_MIN_LY) / decades
  return (
    <div>
      <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.25rem' }}>
        Pick a distance: <span style={{ color: GUIDE }}>{lightYearsText(ly)}</span>
      </label>
      <input
        type="range"
        min={0}
        max={1000}
        value={Math.round((distance === null ? position : positionOf(distance)) * 1000)}
        onChange={(e) => {
          setDistance(null)
          setPosition(Number(e.target.value) / 1000)
        }}
        aria-label="A distance from 1 thousand to 1 billion light-years, in equal steps of powers of ten"
        style={{ width: '100%' }}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        <span>1 thousand</span>
        <span>1 million</span>
        <span>1 billion light-years</span>
      </div>
      <p style={{ margin: '0.5rem 0 0.25rem', fontSize: '0.875rem' }}>Or jump to a real galaxy:</p>
      <div>
        {LADDER_LANDMARKS.map((l) => (
          <button
            key={l.name}
            type="button"
            className={`toggle-button${distance === l.lightYears ? ' is-selected' : ''}`}
            onClick={() => setDistance(l.lightYears)}
            style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.35rem 0.9rem', fontSize: '0.8125rem' }}
          >
            {l.name}, {lightYearsText(l.lightYears)}
          </button>
        ))}
      </div>
      {distance !== null && (
        <p style={{ margin: '0 0 0.5rem', fontSize: '0.8125rem', color: 'var(--text-muted)' }}>Distance as given by: {LADDER_LANDMARKS.find((l) => l.lightYears === distance)?.source}.</p>
      )}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', margin: '0.5rem 0' }}>
        {DISTANCE_LADDER.map((r) => {
          const active = rung?.id === r.id
          const inChain = chain.some((c) => c.id === r.id)
          return (
            <div
              key={r.id}
              style={{
                flex: '1 1 180px',
                padding: '0.5rem 0.75rem',
                borderRadius: '6px',
                border: `2px solid ${active ? GUIDE : inChain ? '#a78bfa' : 'var(--border-color, #ccc)'}`,
                backgroundColor: active ? 'rgba(124, 58, 237, 0.15)' : 'transparent',
                fontSize: '0.8125rem',
              }}
            >
              <strong>{r.name}</strong>
              <br />
              {r.fromLightYears === 0 ? '0' : lightYearsText(r.fromLightYears)} to {lightYearsText(r.toLightYears)}
              <br />
              {active ? <strong style={{ color: GUIDE }}>This is the rung for this distance</strong> : inChain ? 'A rung this distance relies on' : 'Not used at this distance'}
            </div>
          )
        })}
      </div>
      <p style={{ margin: '0.5rem 0 0', fontSize: '0.9375rem' }}>
        {rung ? (
          <>
            At <strong>{lightYearsText(ly)}</strong> the rung to use is <strong>{rung.name.toLowerCase()}</strong>.{' '}
            {chain.length > 1
              ? `It relies on ${chain
                  .slice(1)
                  .map((c) => c.name.toLowerCase())
                  .join(', which relies on ')}. A mistake in a lower rung carries up into every rung above it.`
              : 'It is the first rung, so it rests on no other. Every other rung rests on it.'}
          </>
        ) : (
          'This distance is beyond the three rungs drawn.'
        )}
      </p>
    </div>
  )
}

// ---- 4. Who found what, and when ----
function Timeline() {
  return (
    <ol style={{ listStyle: 'none', margin: '0.5rem 0', padding: '0 0 0 1rem', borderLeft: `3px solid ${GUIDE}` }}>
      {HUBBLE_TIMELINE.map((e) => {
        const m = e.measurement ? MEASUREMENTS.find((x) => x.name === e.measurement) : undefined
        return (
          <li key={`${e.year}-${e.month}-${e.label}`} style={{ margin: '0 0 0.6rem', fontSize: '0.875rem' }}>
            <strong style={{ color: GUIDE }}>{e.label}.</strong> {e.what}
            {m && <> Value used on this page: <strong>{m.value} ± {two(m.uncertainty)}</strong> km/s/Mpc.</>}{' '}
            <span style={{ color: 'var(--text-muted)' }}>({e.source})</span>
          </li>
        )
      })}
    </ol>
  )
}

// ---- 5. Two camps, one set of numbers ----
function CampsTable() {
  const late = MEASUREMENTS.filter((m) => m.name !== EARLY_MEASUREMENT.name)
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem', margin: '0.5rem 0' }}>
      <thead>
        <tr style={{ borderBottom: '2px solid var(--border-color, #ccc)', textAlign: 'left' }}>
          <th style={{ padding: '0.4rem 0.5rem 0.4rem 0' }}>Measurement</th>
          <th style={{ padding: '0.4rem 0.5rem' }}>H₀ (km/s/Mpc)</th>
          <th style={{ padding: '0.4rem 0', textAlign: 'right' }}>Sigma from Planck 2018 (this page&rsquo;s rule)</th>
        </tr>
      </thead>
      <tbody>
        <tr style={{ borderBottom: '1px solid var(--border-color, #ccc)' }}>
          <td style={{ padding: '0.4rem 0.5rem 0.4rem 0' }}>{EARLY_MEASUREMENT.name} (early universe)</td>
          <td style={{ padding: '0.4rem 0.5rem' }}>
            {EARLY_MEASUREMENT.value} ± {EARLY_MEASUREMENT.uncertainty}
          </td>
          <td style={{ padding: '0.4rem 0', textAlign: 'right' }}>not applicable</td>
        </tr>
        {late.map((m) => (
          <tr key={m.name} style={{ borderBottom: '1px solid var(--border-color, #ccc)' }}>
            <td style={{ padding: '0.4rem 0.5rem 0.4rem 0' }}>{m.name} (nearby universe)</td>
            <td style={{ padding: '0.4rem 0.5rem' }}>
              {m.value} ± {two(m.uncertainty)}
            </td>
            <td style={{ padding: '0.4rem 0', textAlign: 'right' }}>{two(tensionSigma(EARLY_MEASUREMENT, m))}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function HubbleTensionFieldGuide() {
  return (
    <div id="hubble-tension-field-guide" style={{ marginTop: '3rem' }}>
      <div style={{ paddingTop: '1.5rem', borderTop: `6px solid ${GUIDE}` }}>
        <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>The Hubble tension field guide</h3>
        <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
          You have seen two real measurements and the size of what sets them apart. Now meet the story around them. Everything here is as of December 2026, and the dates sit beside the figures, because this is a field that keeps changing. A label shows what kind of fact each
          section holds: <strong>real measurements, as published</strong>; <strong>real figures from NASA&rsquo;s picture, used in a drawing on this page</strong>; or <strong>a sketch</strong> drawn for this page. Every link opens in a new tab and was read on 8 December 2026.
        </p>
      </div>

      <Section n={1} title="Myth, fact or still a mystery?">
        <Label kind="quiz" />
        <p style={paragraph}>Three things people say about the Hubble tension. Think first, then press the button.</p>
        <MythQuiz />
        <GuideLinks ids={['nasaTension', 'cern', 'riess2024', 'freedman']} />
      </Section>

      <Section n={2} title="Webb’s check, in a picture">
        <Label kind="measured" />
        <p style={paragraph}>
          The introduction mentioned a worry: that in a crowded patch of sky, the Hubble telescope might have blurred a Cepheid together with its neighbours. The Webb telescope was used to test it. This picture, made by NASA&rsquo;s illustrators, shows the idea.
        </p>
        <figure style={{ margin: '0.75rem 0', padding: 0 }}>
          <img
            src={`${BASE}images/cosmic-horizons-1/uncrowding-cepheids-webb-hubble.jpg`}
            alt="An illustration titled Uncrowding Cepheids in the near-infrared over a spiral galaxy, NGC 5584. At the top, a drawing of the Hubble telescope, a box of blue dots with one red dot, and a blurry pixelated grey square labelled HST WFC3-IR with a white circle. Below, a drawing of the Webb telescope, a box with fewer blue dots and the Cepheid marked in orange, and a sharper grey square labelled JWST NIRCam with an orange circle."
            width={1400}
            height={790}
            loading="lazy"
            decoding="async"
            style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 700px)' }}
          />
          <figcaption style={{ marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' }}>
            <strong>Uncrowding Cepheids in the Near Infrared.</strong>
            <br />
            <em>
              Credit: NASA, ESA, CSA, Adam Riess (JHU, STScI); Illustration: Joyce Kang (STScI). Source:{' '}
              <ExternalLink href="https://science.nasa.gov/asset/webb/uncrowding-cepheids-in-the-near-infrared">NASA, &ldquo;Uncrowding Cepheids in the Near Infrared&rdquo;</ExternalLink> (12 September 2023). NASA&rsquo;s page says NASA images are in the public domain and
              available for use without restriction. We made a smaller copy (1400 &times; 790 pixels), converted to JPEG, and changed nothing else.
            </em>
            <br />
            <strong>How to read this picture.</strong> The title reads &ldquo;Uncrowding Cepheids in the near-infrared&rdquo;, and the galaxy behind it is NGC 5584 (Webb NIRCam and Hubble WFC3 together). Two rows are drawn.
            <br />
            &bull; <strong>Top row:</strong> a drawing of the Hubble telescope, a box of blue dots (stars along our line of sight, with &ldquo;Depth&rdquo; marked), and on the right a pixelated grey square labelled <strong>HST WFC3-IR</strong> with a white circle. The Cepheid is one red dot among many stars in the box.
            <br />
            &bull; <strong>Bottom row:</strong> the same for the Webb telescope: fewer, sharper dots, the Cepheid marked in orange, and a sharper grey square labelled <strong>JWST NIRCam</strong> with an orange circle.
            <br />
            <strong>Look at</strong> the two grey squares. <strong>What it means:</strong> the Webb square separates more individual points than the Hubble one, which is blurrier. <strong>Why it matters:</strong> this was the worry the Webb telescope was used to test, whether crowding in
            Hubble&rsquo;s pictures had spoiled the Cepheid brightnesses. The result of the test is in the tutor&rsquo;s point 5.
            <br />
            <strong>Where the real picture comes from.</strong> <em>Measured:</em> the grey squares are from the two telescopes&rsquo; observations, as the picture says. <em>Calculated here:</em> nothing. <em>Imagined for the question:</em> the boxes of dots are an
            illustration and not a map of real stars.
          </figcaption>
        </figure>
        <GuideLinks ids={['webb2023', 'webb2024', 'esaWebb']} />
        <p style={{ fontSize: '0.8125rem', margin: '0.5rem 0 0' }}>
          <strong>About these sources.</strong> ESA&rsquo;s page also uses the phrase {quote('less than one percent')}. It is easy to misread as the size of the tension, so it is not used on this page.
        </p>
      </Section>

      <Section n={3} title="How far can each ruler reach?">
        <Label kind="real-physics" />
        <p style={paragraph}>
          The distance ladder has three steps, and each one measures a different range of distance. Move the slider, or jump to a real galaxy, to see which step a team would use there and which steps that one rests on.
        </p>
        <LadderSlider />
        <p style={{ fontSize: '0.8125rem', margin: '0.75rem 0 0' }}>
          <strong>About these sources.</strong> The three ranges are the ones written on NASA&rsquo;s 2016 &ldquo;Three steps to the Hubble Constant&rdquo; illustration in the introduction. The parallax limit has moved since 2016, so the figures are rough. The jump buttons show only where each galaxy sits on the ladder by its distance, not which method any team used there. The rung for each distance
          comes from the page&rsquo;s own tested code, not from the picture.
        </p>
        <GuideLinks ids={['gaia', 'eso']} />
      </Section>

      <Section n={4} title="Who found what, and when">
        <Label kind="sketch" />
        <p style={paragraph}>A timeline, oldest first and not to scale. Each line names the page it comes from. Where a value is used on this page it is the one in the table, taken from the paper.</p>
        <Timeline />
        <p style={{ fontSize: '0.8125rem', margin: '0.25rem 0 0.5rem' }}>
          <strong>Two words from the Chicago-Carnegie story.</strong> <em>TRGB</em> is the tip of the red giant branch: the University of Chicago&rsquo;s page explains it as low-mass stars that reach a fixed maximum brightness. <em>JAGB</em> is the name of a second method that the same page explains with carbon stars. Both are ways that team measures distances without using Cepheids.
        </p>
        <GuideLinks ids={['starchild', 'esaPlanck2013', 'nasa2022', 'noirlab', 'uchicago']} />
      </Section>

      <Section n={5} title="Two camps, one set of numbers">
        <Label kind="measured" />
        <CampsTable />
        <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.25rem', fontSize: '0.9375rem' }}>
          <li>
            <strong>The SH0ES team</strong> states a {SHOES_PUBLISHED_SIGMA}-sigma difference from what Planck predicts (arXiv:2112.04510, abstract).
          </li>
          <li>
            <strong>The community report</strong> (the Local Distance Network) states {H0DN_PUBLISHED_TENSION.flatLcdmWithCmb} sigma from flat ΛCDM fitted to Planck, SPT and ACT data, and {H0DN_PUBLISHED_TENSION.withBbnAndBao} sigma with BBN and BAO data (arXiv:2510.23823, abstract).
          </li>
          <li>
            <strong>The Chicago-Carnegie team</strong> says its results are consistent with the current standard ΛCDM model (arXiv:2408.06153, abstract).
          </li>
        </ul>
        <p style={{ fontSize: '0.8125rem', margin: '0.75rem 0 0' }}>
          <strong>About these sources.</strong> The numbers in the table are the ones this page uses, and the last column is this page&rsquo;s simple rule. The report&rsquo;s {H0DN_PUBLISHED_TENSION.flatLcdmWithCmb} sigma is against several early-universe data sets combined, not Planck alone, so it is not
          the same number as this page&rsquo;s column. This guide says whose number is whose. It does not say which team is right.
        </p>
        <GuideLinks ids={['h0dn', 'freedman', 'noirlab']} />
      </Section>

      <Section n={6} title="What could explain it?">
        <Label kind="measured" />
        <p style={paragraph}>
          There are two broad ideas, and neither has been shown to be true. One is that one or more of the measurements has an error nobody has found yet. The other is that the standard model of the universe, which the early-universe value depends on, is missing something.
        </p>
        <ul style={{ margin: '0 0 0.5rem', paddingLeft: '1.25rem', fontSize: '0.9375rem' }}>
          <li>
            NSF NOIRLab&rsquo;s April 2026 release names dark energy, new particles and modified gravity as ways the standard model could be incomplete. It also reports that the community report&rsquo;s authors find that a single overlooked error in the local distance
            measurements cannot explain the disagreement.
          </li>
          <li>NASA&rsquo;s page names <em>early dark energy</em> as one proposed candidate. It does not explain it.</li>
          <li>
            One test of such ideas: the Atacama Cosmology Telescope&rsquo;s 2025 paper reports no evidence for early dark energy, and says that models introduced to increase the Hubble constant are not favoured by its data.
          </li>
        </ul>
        <p style={{ fontSize: '0.8125rem', margin: '0.5rem 0 0' }}>
          <strong>About these sources.</strong> No plain page from an official source that explains early dark energy could be read, so it is named here and not explained, and no link is given for it. The ACT paper is written for scientists: its abstract was read, not the whole paper.
        </p>
        <GuideLinks ids={['noirlab', 'nasaTension', 'act']} />
        <p style={{ fontSize: '0.875rem', margin: '1rem 0 0' }}>
          <strong>What this guide does not tell you:</strong> which measurement, if either, is wrong; what early dark energy is; and anything published after the sources above were read.
        </p>
      </Section>
    </div>
  )
}
