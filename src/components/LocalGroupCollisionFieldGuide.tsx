import type { CSSProperties, ReactNode } from 'react'
import { MERGER_DISTANCE_KPC } from '../physics/localGroupCollision'
import { GAIA_DR4, GUIDE_TIMELINE, SAWALA_2025, SAWALA_DR4, WU_2026, WU_DR4, fallSum, sidewaysTable } from '../physics/localGroupCollisionGuide'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 25 in the specification's numbering (the learner's 24): the field guide, shown after the tutor's explanation and before the closing recap, so it gives
// away nothing before the learner has guessed (CLAUDE.md §12). Wording: docs/audit/cosmic-horizons/25-reaudit-draft-wording.md (owner's "approved", 2026-12-12). Numbers come from the
// physics modules (§9). The diagram in section 3 is an original drawing made for this page from the facts in the 2025 paper; no third-party picture or text is reproduced in it.
// Read as full text: Sawala and others 2025, Wu and others 2026. Read as abstracts: the two Data Release 4 papers. Read as page text: NASA's 2012 release, ESA Cosmos, NOIRLab's and ESA/Hubble's picture pages.

const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' }
const cell = { padding: '0.45rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const n1 = (x: number): string => x.toFixed(1)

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

function Picture({ file, alt, width, height, maxWidth, children }: { file: string; alt: string; width: number; height: number; maxWidth: number; children: ReactNode }) {
  return (
    <figure style={{ margin: '0 0 0.75rem', padding: 0 }}>
      <img
        src={`${import.meta.env.BASE_URL}images/cosmic-horizons-25/${file}`}
        alt={alt}
        width={width}
        height={height}
        decoding="async"
        style={{ display: 'block', maxWidth: `${maxWidth}px`, width: '100%', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>{children}</figcaption>
    </figure>
  )
}

// An original sketch of the two kinds of run in the 2025 study (CLAUDE.md §14: every box labelled; it is a sketch, not drawn to scale).
function PathsDiagram() {
  const TEXT = '#e2e8f0'
  const MUTED = '#94a3b8'
  const A = '#5eead4'
  const B = '#fbbf24'
  const box = (x: number, y: number, w: number, h: number, stroke: string) => <rect x={x} y={y} width={w} height={h} rx={10} fill="#0b1020" stroke={stroke} strokeWidth={2} />
  const t = (x: number, y: number, s: string, opts: { bold?: boolean; color?: string; size?: number; anchor?: 'start' | 'middle' } = {}) => (
    <text x={x} y={y} fill={opts.color ?? TEXT} fontSize={opts.size ?? 15} fontWeight={opts.bold ? 700 : 400} textAnchor={opts.anchor ?? 'start'} fontFamily="system-ui, sans-serif">
      {s}
    </text>
  )
  const arrow = (d: string) => <path d={d} fill="none" stroke={MUTED} strokeWidth={2.5} markerEnd="url(#paths-arrow)" />
  return (
    <svg viewBox="0 0 680 540" style={{ display: 'block', maxWidth: '640px', width: '100%', height: 'auto', borderRadius: '6px', background: '#0b1020' }} role="img" aria-label="A sketch of two kinds of run in the 2025 study. Today, Andromeda is approaching and its sideways motion is uncertain. Path A, a wide flyby: the galaxies pass and move apart, and after ten billion years there are still two galaxies. Path B, a closer pass: dynamical friction pulls the galaxies back and their centers come within 20 kiloparsecs, which the study counts as a merger.">
      <defs>
        <marker id="paths-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={MUTED} />
        </marker>
      </defs>
      {box(190, 18, 300, 86, MUTED)}
      {t(340, 46, 'TODAY', { bold: true, anchor: 'middle' })}
      {t(340, 70, 'Andromeda is approaching.', { anchor: 'middle' })}
      {t(340, 92, 'Its sideways motion is uncertain.', { anchor: 'middle', color: MUTED })}
      {arrow('M 340 104 L 340 128 L 170 128 L 170 160')}
      {arrow('M 340 128 L 510 128 L 510 160')}
      {box(20, 164, 300, 140, A)}
      {t(170, 192, 'PATH A: a wide flyby', { bold: true, anchor: 'middle', color: A })}
      {t(170, 220, 'The galaxies come close,', { anchor: 'middle' })}
      {t(170, 242, 'then move apart again.', { anchor: 'middle' })}
      {t(170, 272, 'Most such runs stay more than', { anchor: 'middle', color: MUTED, size: 14 })}
      {t(170, 292, `about ${SAWALA_2025.nonMergingStayBeyondKpc} kpc apart.`, { anchor: 'middle', color: MUTED, size: 14 })}
      {box(360, 164, 300, 140, B)}
      {t(510, 192, 'PATH B: a closer pass', { bold: true, anchor: 'middle', color: B })}
      {t(510, 220, 'Dynamical friction drags the', { anchor: 'middle' })}
      {t(510, 242, 'galaxies back for another pass.', { anchor: 'middle' })}
      {t(510, 272, 'Their centers come within', { anchor: 'middle', color: MUTED, size: 14 })}
      {t(510, 292, `${MERGER_DISTANCE_KPC} kpc.`, { anchor: 'middle', color: MUTED, size: 14 })}
      {arrow('M 170 304 L 170 340')}
      {arrow('M 510 304 L 510 340')}
      {box(20, 344, 300, 120, A)}
      {t(170, 372, 'AFTER 10 BILLION YEARS', { bold: true, anchor: 'middle', color: A })}
      {t(170, 400, 'Still two galaxies.', { anchor: 'middle' })}
      {t(170, 430, 'That is not the same as', { anchor: 'middle', color: MUTED, size: 14 })}
      {t(170, 450, '“they will never merge”.', { anchor: 'middle', color: MUTED, size: 14 })}
      {box(360, 344, 300, 120, B)}
      {t(510, 372, 'WITHIN 10 BILLION YEARS', { bold: true, anchor: 'middle', color: B })}
      {t(510, 400, 'Counted as a merger.', { anchor: 'middle' })}
      {t(510, 430, `Median ${SAWALA_2025.medianMergerGyr} billion years,`, { anchor: 'middle', color: MUTED, size: 14 })}
      {t(510, 450, 'among the runs that merge.', { anchor: 'middle', color: MUTED, size: 14 })}
      {t(340, 494, 'A sketch of two kinds of run: not drawn to scale, and not a forecast.', { anchor: 'middle', color: MUTED, size: 13 })}
      {t(340, 514, `Just over half of the study’s runs are Path B (${SAWALA_2025.fourBodyPercent} percent in its main figure).`, { anchor: 'middle', color: MUTED, size: 13 })}
    </svg>
  )
}

export function LocalGroupCollisionFieldGuide() {
  const f = fallSum()
  const rows = sidewaysTable()
  return (
    <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: `6px solid ${GUIDE}` }}>
      <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>Field guide: Andromeda, two studies and the new Gaia data</h3>
      <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        <strong>What we are about to do.</strong> You have guessed, watched, read the results and heard the tutor. This guide gathers what is left in eight short sections, each marked with where its words come from. Nothing here changes the results.
      </p>

      <Section n={1} title="A look at the whole galaxy">
        <Picture
          file="noirlab-andromeda-panorama.jpg"
          alt="A wide black strip with sawtooth edges. In the middle is a tilted oval galaxy with a glowing yellow centre, a ring of dark dust, and pink-red patches along its arms. A bright round companion galaxy sits up and to the left of the centre."
          width={1280}
          height={323}
          maxWidth={760}
        >
          <strong>The whole Andromeda galaxy, in a picture made at Kitt Peak National Observatory.</strong> A real photograph, built from ten overlapping frames. NOIRLab says it was made from five filters and has about 600 million pixels.
          <br />
          <strong>How to read it.</strong>
          <br />
          &bull; <strong>The sawtooth edge of the black strip</strong> is where the ten frames of the camera end. NOIRLab says the picture was made from ten “pointings” of the camera along the galaxy.
          <br />
          &bull; <strong>The pink-red patches</strong> along the arms are where new stars are forming. NOIRLab says its red filter (H-alpha) shows “star forming regions in vivid detail”.
          <br />
          &bull; <strong>The glowing yellow centre</strong> is the galaxy’s crowded middle, where the stars are thickest.
          <br />
          <strong>What to look for.</strong>
          <br />
          &bull; <strong>Look at</strong> the size of the oval compared with the black strip. <strong>What it means:</strong> Andromeda is huge on the sky. NOIRLab says you could line seven full moons across the picture. <strong>Why it matters:</strong> NOIRLab says Andromeda is “very similar in size and mass to our own” galaxy, which is why the two pull on each other so strongly.
          <br />
          &bull; <strong>Look at</strong> what is missing: any sign of motion. <strong>What it means:</strong> one picture shows where the galaxy is, not where it is going. <strong>Why it matters:</strong> its sideways motion is a shift of only a few tens of millionths of an arcsecond a year, which has to be measured over years.
          <br />
          <strong>Where the picture comes from.</strong> <em>Measured:</em> by the Mayall 4-metre telescope at Kitt Peak, for the Local Group Survey. <em>Calculated here:</em> nothing. <em>Imagined:</em> nothing; the colours come from the five filters.
          <br />
          <em>Credit: Local Group Survey Team and T.A. Rector (University of Alaska Anchorage). Licence: CC BY 4.0 (NOIRLab).</em>
        </Picture>
      </Section>

      <Section n={2} title="The forecast of 2012">
        <Label kind="summary" />
        <p style={paragraph}>
          In 2012 NASA said that the Milky Way and Andromeda were bound to collide, with the encounter “predicted to happen four billion years from now”. NASA’s page for that release now begins with an editor’s note: later Hubble and Gaia observations “now cast doubt on the certainty of the Milky Way colliding with the Andromeda Galaxy”.
        </p>
        <Picture
          file="nasa-2012-collision-sequence.jpg"
          alt="Eight views of a night sky over the same dark horizon, in two columns of four. In the first, a small Andromeda galaxy sits beside the glowing band of the Milky Way. In the next ones it grows larger and tilts, then fills the sky with pink star-forming clouds, becomes a twisted pair, then two glowing blobs, and in the last one a single glowing ball."
          width={800}
          height={1000}
          maxWidth={420}
        >
          <strong>NASA’s illustration of the 2012 forecast.</strong> This is an artist’s picture, not a photograph. It shows eight views of the sky as it might look from Earth, in reading order: left to right, then down.
          <br />
          <strong>How to read it.</strong>
          <br />
          &bull; <strong>The dark ridge along the bottom of each view</strong> is the horizon, the same place in all eight.
          <br />
          &bull; <strong>The band of light</strong> in the first views is the Milky Way, seen from inside. <strong>The small oval</strong> beside it is Andromeda.
          <br />
          &bull; <strong>The pink-red clouds</strong> in the middle views are gas where new stars are forming as the galaxies disturb each other.
          <br />
          &bull; <strong>The last views</strong> show two glowing blobs and then one: the forecast’s end state, a single galaxy. The times for each view are in NASA’s text, not in the picture.
          <br />
          <strong>What to look for.</strong>
          <br />
          &bull; <strong>Look at</strong> Andromeda growing from view to view. <strong>What it means:</strong> as it comes nearer, it looks bigger. <strong>Why it matters:</strong> its approach is not in doubt; what is in doubt is whether it ends in a collision.
          <br />
          &bull; <strong>Look at</strong> the last view. <strong>What it means:</strong> in the 2012 forecast the two galaxies end as one. <strong>Why it matters:</strong> the 2025 and 2026 studies disagree about how likely that ending is.
          <br />
          <strong>Where the picture comes from.</strong> <em>Measured:</em> nothing in the picture; the 2012 forecast rested on Hubble’s measurements of Andromeda’s motion. <em>Calculated here:</em> nothing. <em>Imagined:</em> every view: the artists drew them to illustrate the forecast.
          <br />
          <em>Credit: NASA, ESA, Z. Levay and R. van der Marel (STScI), T. Hallas, and A. Mellinger (picture STScI-PRC12-20b). Licence: CC BY 4.0 (ESA/Hubble’s copy). The title in the picture is the artists’ own.</em>
        </Picture>
      </Section>

      <Section n={3} title="The 2025 study: two paths">
        <Label kind="summary" />
        <p style={paragraph}>
          Three different things can happen, and they are easy to mix up. <strong>A close pass:</strong> the galaxies come near each other and may move apart again. <strong>A head-on collision:</strong> a nearly central meeting (ESA’s release, not the paper, puts the chance of a head-on collision in 4 to 5 billion years at about 2 percent). <strong>A merger:</strong> the study counts two galaxies as merged when their centers come within {SAWALA_2025.mergerKpc} kpc; the time when they first do is “a lower limit for the time of the merger”, not a date for its completion.
        </p>
        <figure style={{ margin: '0 0 0.75rem', padding: 0 }}>
          <PathsDiagram />
          <figcaption style={captionStyle}>
            <strong>Two kinds of run in the 2025 study.</strong> This is a sketch drawn for this page, not a picture from the paper or a measurement.
            <br />
            <strong>How to read it.</strong>
            <br />
            &bull; <strong>The top box</strong> is where every run starts: the galaxies as measured today. <strong>The two arrows</strong> split the runs by what happens next.
            <br />
            &bull; <strong>The left (teal) boxes, Path A:</strong> the galaxies pass at a wide distance and move apart. <strong>The right (amber) boxes, Path B:</strong> the pass is close enough that the drag of dynamical friction (a galaxy moving through another’s invisible halo loses energy) draws them back.
            <br />
            <strong>What to look for.</strong>
            <br />
            &bull; <strong>Look at</strong> the “after 10 billion years” box. <strong>What it means:</strong> the study followed each run for 10 billion years only. <strong>Why it matters:</strong> “no merger within 10 billion years” does not mean “never”.
            <br />
            &bull; <strong>Look at</strong> the last line. <strong>What it means:</strong> just over half of the study’s runs are Path B ({SAWALA_2025.fourBodyPercent} percent in the paper’s main figure; its text says “just over 50%”). <strong>Why it matters:</strong> a coin toss between two futures, under the study’s assumptions, not a fact about the real galaxies.
            <br />
            <strong>Where the picture comes from.</strong> <em>Measured:</em> nothing. <em>Calculated here:</em> nothing; the numbers (the 200 kpc, the {SAWALA_2025.mergerKpc} kpc, the {SAWALA_2025.medianMergerGyr} billion years, the {SAWALA_2025.fourBodyPercent} percent) are from the 2025 paper. <em>Imagined:</em> the boxes and arrows: a sketch of two kinds of run.
          </figcaption>
        </figure>
        <p style={paragraph}>
          <strong>The numbers.</strong> About half of the runs reach the merger limit within 10 billion years: {SAWALA_2025.fourBodyPercent} percent in the paper’s main figure (“just over 50%” in its words), and {SAWALA_2025.hstGaiaDr2FourBodyPercent} percent with earlier Hubble and Gaia measurements. Of those that merge, the median time is {SAWALA_2025.medianMergerGyr} billion years ({n1(SAWALA_2025.medianMergerGyrSmallerThreshold)} with a limit of {SAWALA_2025.smallerMergerKpc} kpc). Most of the rest never come within about {SAWALA_2025.nonMergingStayBeyondKpc} kpc. With only the two big galaxies, {SAWALA_2025.twoBodyPercent} percent merge; adding M33 raises it to {SAWALA_2025.withM33Percent} percent; adding only the Large Magellanic Cloud lowers it to {SAWALA_2025.withLmcPercent} percent; with both it is {SAWALA_2025.fourBodyPercent}. These are separate model runs, not shares that add up.
        </p>
        <p style={paragraph}>
          <strong>Why a tiny sideways motion matters.</strong> Across the range allowed by the measurements of Andromeda’s sideways motion, the paper’s merger fraction runs from close to zero to above 90 percent. The study drew {SAWALA_2025.fiducialSamples.toLocaleString('en-US')} random cases for its main model, each uncertain number drawn from its give-or-take, ignoring values more than twice as far off as the give-or-take.
        </p>
      </Section>

      <Section n={4} title="The 2026 study">
        <Label kind="summary" />
        <p style={paragraph}>
          Wu and others used the 2025 team’s own public code with newer Gaia measurements of Andromeda, corrected for Gaia’s systematic offsets. They found about <strong>{WU_2026.mergerPercent} percent</strong> merging within 10 billion years, with a median merger time of {WU_2026.medianMergerGyr} billion years. Their range of {WU_2026.rangePercent.twoSigma[0]} to {WU_2026.rangePercent.twoSigma[1]} percent is the probability across the values of Andromeda’s sideways motion within two standard errors, with every other input held fixed: it is not an error on the 90 percent.
        </p>
        <p style={paragraph}>
          The paper says the main difference from 2025 is the sideways motion. It also finds the opposite effect for the Large Magellanic Cloud: with the new motion, the cloud makes the orbit more head-on and <em>raises</em> the chance of a merger. The 46.7 ± 24.0 km/s comes from the authors’ own 2025 paper (not read for this page), and the sentence that gives it does not name its frame.
        </p>
      </Section>

      <Section n={5} title="Since 2 December 2026: Gaia’s new data">
        <Label kind="summary" />
        <p style={paragraph}>
          Gaia’s fourth data release came out on {GAIA_DR4.releaseDate === '2026-12-02' ? '2 December 2026' : GAIA_DR4.releaseDate}. It holds {GAIA_DR4.months} months of observations, against {GAIA_DR4.previousMonths} for the one before; the next release is {GAIA_DR4.nextRelease}. The first two papers that use it for Andromeda have appeared on arXiv within days, and neither has been through peer review:
        </p>
        <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem' }}>
          <li>
            <strong>Wu, Huang and Zhang (7 December)</strong> found, in the abstract, a sideways motion of ({WU_DR4.proper.raMicroarcsec}, {WU_DR4.proper.decMicroarcsec}) millionths of an arcsecond a year, a sideways speed of {WU_DR4.transverseKmS} ± {WU_DR4.transversePlusMinus} km/s in the Milky Way’s frame, and a merger probability of {WU_DR4.mergerPercent} percent within 10 billion years, with a median merger time of {WU_DR4.medianMergerGyr} billion years.
          </li>
          <li>
            <strong>Sawala, Häkkinen and Kivekäs (4 December)</strong> found, in the abstract, a sideways speed of {SAWALA_DR4.transverseKmS} km/s and a total speed of {SAWALA_DR4.totalKmS} km/s for Andromeda relative to the Milky Way’s disc. They give no merger probability, and say that such speeds imply a mass for the Local Group much higher than other methods give, so that fundamental assumptions may need to be revisited.
          </li>
        </ul>
        <p style={paragraph}>
          <strong>The two speeds differ by nearly a factor of ten.</strong> They are given in different ways (one in the Milky Way’s frame, the other relative to its disc after a correction), and the abstracts do not say whether that explains the gap. This page does not choose between them.
        </p>
        <Label kind="ours" />
        <p style={paragraph}>
          <strong>What the page’s two-body model would give for these speeds.</strong> This is our own sum, with the total mass of both studies ({f.straightFallGyr.toFixed(1)} billion years for a straight fall; the pair is not bound above about {Math.round(f.unboundAboveKmS)} km/s). It is not the papers’ result: they use richer models, and the two new speeds are given in different frames.
        </p>
        <Table
          head={['Sideways speed', 'Where it is from', 'First pass in this page’s model']}
          minWidth={520}
          rows={rows.map((r) => [
            `${n1(r.sidewaysKmS)} km/s`,
            r.label,
            r.bound ? `${n1(r.firstPassKpc)} kpc, and the pair swings back` : `${n1(r.firstPassKpc)} kpc, and the pair is not bound: it passes once and does not return`,
          ])}
        />
      </Section>

      <Section n={6} title="Four statements, checked">
        <Label kind="quiz" />
        <Table
          head={['What people say', 'What the sources say', 'How sure']}
          minWidth={560}
          rows={[
            [
              '“The Milky Way and Andromeda will certainly collide in about four billion years.”',
              <>
                That was NASA’s forecast in 2012 (“predicted to happen four billion years from now”), and its page now carries an editor’s note that later results cast doubt on the certainty. The 2025 study found a merger in just over half of its runs within 10 billion years, with a median of {SAWALA_2025.medianMergerGyr} billion years among those that merge; the 2026 study found about {WU_2026.mergerPercent} percent and {WU_2026.medianMergerGyr} billion years.
              </>,
              'Not settled.',
            ],
            [
              '“The 2025 study found a 50-50 chance.”',
              <>
                The paper’s text says “just over 50%” merge, and its main figure shows {SAWALA_2025.fourBodyPercent} percent. ESA’s release says “50-50”. The study adds that “no merger within 10 billion years” does not mean “never”.
              </>,
              'Close to even odds under the study’s assumptions.',
            ],
            [
              '“Better measurements will settle it.”',
              <>
                The 2025 paper says that better measurements of Andromeda’s sideways motion alone may not settle it if they stay within one standard error of the old value. The first two papers on Gaia’s new data give {n1(WU_DR4.transverseKmS)} and {SAWALA_DR4.transverseKmS} km/s.
              </>,
              'Not yet.',
            ],
            [
              '“A close pass is a merger.”',
              <>
                No. The studies count a merger when the two centers come within {SAWALA_2025.mergerKpc} kpc, and most runs that do not merge stay beyond about {SAWALA_2025.nonMergingStayBeyondKpc} kpc. In this page’s model, with only two points, the galaxies would swing apart again after a close pass.
              </>,
              'Clear: it depends on the definition.',
            ],
          ]}
        />
      </Section>

      <Section n={7} title="What has happened, and when">
        <Label kind="summary" />
        <Table head={['When', 'What', 'How it was read']} minWidth={520} rows={GUIDE_TIMELINE.map((r) => [r.when, r.what, r.how])} />
      </Section>

      <Section n={8} title="How sure are we, and where the sources differ">
        <Label kind="ours" />
        <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem' }}>
          <li>
            <strong>Settled:</strong> that Andromeda is approaching, and its distance.
          </li>
          <li>
            <strong>Well established:</strong> the calculation of a two-body orbit: a straight fall takes about {f.straightFallGyr.toFixed(1)} billion years, not the {f.constantSpeedGyr.toFixed(1)} that distance divided by speed would give, and a first pass at about {Math.round(f.firstPass2026Kpc)} kpc for the 2026 study’s sideways speed.
          </li>
          <li>
            <strong>Contested:</strong> Andromeda’s sideways motion, the chance of a merger, and the effect of the Large Magellanic Cloud.
          </li>
          <li>
            <strong>Open:</strong> which of the new Gaia results will stand, and whether the mass of the Local Group has to be rethought.
          </li>
        </ul>
        <p style={paragraph}>
          <strong>Where the sources differ.</strong> The merger chance: just over 50 percent, about {WU_2026.mergerPercent} percent and {WU_DR4.mergerPercent} percent. The sideways speed: 76, 46.7, {n1(WU_DR4.transverseKmS)} and {SAWALA_DR4.transverseKmS} km/s, given in different frames. The number of runs of the 2025 study: {SAWALA_2025.fiducialSamples.toLocaleString('en-US')} in the paper, 100,000 in ESA’s release. The chance of a head-on collision: about 2 percent, from ESA’s release only. Weak links in this guide: the two new papers were read as abstracts only, and the 46.7 ± 24.0 km/s comes from a paper not read.{' '}
          For a plain account of the new data release see <ExternalLink href="https://www.cosmos.esa.int/web/gaia/dr4">ESA Cosmos: Gaia Data Release 4</ExternalLink>.
        </p>
      </Section>
    </div>
  )
}
