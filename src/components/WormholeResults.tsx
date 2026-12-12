import type { ReactNode } from 'react'
import { CROSS_CHOICES, ECHO_SEARCHES, MASS_CHOICES, PREDICTION_THROAT_RADIUS_M, MASS_DEFINITIONS, bayesFactorFromLog, exampleSteps, resultsCheckUp, surfaceFractionPhrase } from '../physics/wormholes'
import type { Comparison, CrossChoiceId, MassChoiceId } from '../physics/wormholes'
import { ResultsTable } from './WideBinariesExperiment'

// The plate area beside the surface of the observable universe, said as a percent below 1 and as a count at 1 or above (re-audit 2026-12-12; physics module).
export function surfaceFractionText(fraction: number): string {
  const phrase = surfaceFractionPhrase(fraction)
  return phrase.kind === 'percent' ? `about ${phrase.value} percent of the surface of the observable universe` : `${phrase.value} times the surface of the observable universe`
}

// Evidence and Imagination, Experiment 1: Part 3, the results (CLAUDE.md §14, "Reading the Results" and "Predictions and the Real Results").
// Every number is read from the physics module (CLAUDE.md §9); this file only sets it out. The tables are the real numbers and never change with the learner's guesses or settings. The wording is the
// owner's draft of 2026-10-29, approved line by line (CLAUDE.md §28.1). Why the simplest throat closes and why a flare needs negative energy are left to the tutor (CLAUDE.md §12, §13). The papers behind
// the numbers are listed at the end (Step 8), after the run, because some of them give the answers to the predictions. Each link was fetched on 2026-10-29; the three journal pages that blocked it are cited without links.

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

const noteStyle = { fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.75rem', marginBottom: '1.5rem' } as const
const paragraph = { marginTop: 0, marginBottom: '0.75rem' } as const

const SUPERSCRIPT: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' }
function sci(x: number, digits: number = 1): string {
  const exponent = Math.floor(Math.log10(x))
  const mantissa = x / Math.pow(10, exponent)
  return `${mantissa.toFixed(digits)} × 10${String(exponent).split('').map((c) => SUPERSCRIPT[c]).join('')}`
}
const n2 = (x: number) => x.toFixed(2)
const comparisonWord = (w: Comparison | string) => w.charAt(0).toUpperCase() + w.slice(1)

function Note({ items }: { items: { label: string; text: ReactNode }[] }) {
  return (
    <div style={noteStyle}>
      <p style={{ marginTop: 0, marginBottom: '0.5rem' }}>
        <strong>What this table tells us.</strong>
      </p>
      <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
        {items.map((item) => (
          <li key={item.label}>
            <strong>{item.label}:</strong> {item.text}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function WormholeResults({ crossGuess, massGuess }: { crossGuess: CrossChoiceId | null; massGuess: MassChoiceId | null }) {
  const c = resultsCheckUp()
  const s = exampleSteps()
  const crossLabel = crossGuess !== null ? (CROSS_CHOICES.find((x) => x.id === crossGuess)?.label ?? '') : ''
  const massLabel = massGuess !== null ? (MASS_CHOICES.find((x) => x.id === massGuess)?.label ?? '') : ''
  const tag1 = crossGuess !== null ? ` [your guess for Prediction 1: ${crossLabel}]` : ''
  const tag2 = massGuess !== null ? ` [your guess for Prediction 2: ${massLabel}]` : ''
  const [f1, f2, f3] = c.closingFractions
  const [t1, t2, t3] = c.closingTimes

  return (
    <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #0f766e' }}>
      <h3 style={{ margin: '0 0 0.5rem', color: '#0f766e' }}>Part 3: The results</h3>
      <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        <strong>What we are about to do.</strong> Here are the numbers behind the pictures, in three tables, each with a short guide. These tables are the real numbers, so they never change with your guesses or with your settings in Part 2.
      </p>

      <div className="exp-card" style={{ padding: '1rem', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
        <strong>Where this stands (as of December 2026): Open.</strong>
        <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.25rem' }}>
          <li>
            <strong>Settled:</strong> what the equations say. The simplest throat closes, and an open throat needs negative energy.
          </li>
          <li>
            <strong>Open:</strong> whether any wormhole exists. No one has seen one, and the {ECHO_SEARCHES.length} searches for echoes listed in Table 3 found nothing significant.
          </li>
          <li>The numbers come from this page’s own calculation, checked against the open papers named in the list after the run. Morris and Thorne’s own paper was not read.</li>
        </ul>
      </div>

      <div style={{ marginBottom: '1.5rem', fontSize: '0.875rem' }}>
        <strong>Your predictions, beside the results.</strong> These are your guesses, shown again so that you can find the real result for each. They are not marked here.
        <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.25rem' }}>
          <li>
            <strong>Prediction 1</strong> (could light cross the simplest wormhole?): you guessed <strong>{crossGuess !== null ? crossLabel : '…'}</strong>. The real result is in Table 1, in the row “The simplest throat, over time”.
          </li>
          <li>
            <strong>Prediction 2</strong> (the negative mass a {PREDICTION_THROAT_RADIUS_M} metre throat needs): you guessed <strong>{massGuess !== null ? massLabel : '…'}</strong>. The real number is in Table 1, in the row “Negative mass”, and in Table 2.
          </li>
        </ul>
      </div>

      <p style={paragraph}>
        <strong>How to read these results.</strong> A table of numbers is like a blood test: it means little until someone says what each number is and what it is compared with. So each table has a note under it, called “What this table tells us”. Table 1 is a check-up: it sets each number this page
        calculates beside a reference, and says in plain words how they compare, with “the same”, “more” or “less”. It does not say “good” or “bad”, because there is no accepted range for how closely such a calculation should match. Where there is no number to compare with, it says so.
      </p>

      <p style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Table 1. Check-up: the calculated numbers beside a reference</p>
      <ResultsTable
        minWidth={760}
        head={['What we compare', 'Calculated here', 'Reference', 'How to read it']}
        rows={[
          [
            `The simplest throat, over time${tag1}`,
            `at T = ${t1}, ${t2} and ${t3}: ${n2(f1)}, ${n2(f2)} and ${n2(f3)} of its opening size`,
            'its opening size at T = 0, which is 1.00',
            c.closingFallsEachTime ? `Less each time. By T = ${c.shutAtT} it is shut.` : 'Not less each time.',
          ],
          [
            `Negative mass, ${PREDICTION_THROAT_RADIUS_M} m throat${tag2}`,
            `${sci(c.massKg)} kg (${n2(c.massJupiters)} Jupiters)`,
            `the same density added up over the coordinate volume: ${sci(c.secondaryMassKg)} kg (${n2(c.secondaryJupiters)} Jupiters)`,
            `${comparisonWord(c.massVersusSecondary)}: ${n2(c.massRatio)} times.`,
          ],
          [
            '10 m throat: tension',
            `${sci(c.tension10mDynPerCm2)} dyn/cm²`,
            `Kuhfittig 2022: ${sci(c.publishedTension10mDynPerCm2, 0)} dyn/cm²`,
            `${comparisonWord(c.tension10mVersusPublished)}: ${n2(c.tension10mRatio)} times.`,
          ],
          [
            '3 km throat: tension',
            `${sci(c.tension3kmDynPerCm2)} dyn/cm²`,
            'the published statement: the same size as the pressure at the centre of a massive neutron star',
            'A comparison in words only. No number for the star was read.',
          ],
          [
            `Casimir energy, plates ${c.casimirGapM * 1e6} µm apart, 1 m²`,
            `${sci(c.casimirJPerM2)} J`,
            `the energy a ${PREDICTION_THROAT_RADIUS_M} m throat needs, ${sci(c.neededJ)} J`,
            `Less: the energy needed is ${sci(c.shortfall)} times as much.`,
          ],
        ]}
      />
      <Note
        items={[
          {
            label: 'What it is',
            text: 'the main numbers from this page’s calculation, each set beside a reference: the throat’s own starting size, the same mass added up a second way, a published figure, or the energy a throat needs. Two units appear. Tension is given in dyn/cm², an older unit of force per area, where 1 pascal (the unit used in the pictures) is 10 dyn/cm². Energy is given in joules (J), where lifting a small apple one metre takes about 1 joule.',
          },
          {
            label: 'What it means',
            text: (
              <>
                The simplest throat shrinks to {n2(f1)}, {n2(f2)} and {n2(f3)} of its opening size at T = {t1}, {t2} and {t3}, and is shut at T = {c.shutAtT}. A throat {PREDICTION_THROAT_RADIUS_M} m in radius needs {sci(c.massKg)} kg of negative mass, which is {n2(c.massJupiters)} Jupiters: that is what you get by adding up the negative energy along the throat itself (the proper volume). Adding it up in the plain
                coordinates the equations are written in (the coordinate volume) gives {n2(c.secondaryJupiters)} Jupiters. The two differ by π ÷ 2 = {n2(c.massRatio)} times because they measure volume in two ways; neither is wrong, and both say “about one Jupiter”. Another throat shape, in Maeda’s paper, comes to {n2(MASS_DEFINITIONS.maedaJupitersForOneMetre)} Jupiters for a 1 metre throat. The tension at a 10 m throat is {n2(c.tension10mRatio)} times Kuhfittig’s figure, and a 3 km throat has a tension of {sci(c.tension3kmDynPerCm2)} dyn/cm², which the published statement puts at the size of the pressure at the centre of a massive neutron star. The plates hold{' '}
                {sci(c.casimirJPerM2)} J per square metre, which is {sci(c.shortfall)} times too little. To make up the gap you would need plates covering {surfaceFractionText(c.fractionOfUniverseSurface)}, which is a rough illustration and not a design.
              </>
            ),
          },
          {
            label: 'Why it matters',
            text: 'a shape that the equations allow is not the same as a thing that exists. The numbers show what holding a tunnel open would cost: negative mass of about one Jupiter for a tunnel two metres across, a pull as strong as anything known in nature for a larger one, and a laboratory source of negative energy that is smaller by more than fifty powers of ten. Why the simplest throat closes, and why a flared tunnel needs negative energy at all, is for the tutor.',
          },
          {
            label: 'How sure the numbers are',
            text: `the mass is worked out on this page, and two ways of adding it up give ${n2(MASS_DEFINITIONS.properVolumeJupiters(PREDICTION_THROAT_RADIUS_M))} and ${n2(MASS_DEFINITIONS.coordinateVolumeJupiters(PREDICTION_THROAT_RADIUS_M))} Jupiters for a ${PREDICTION_THROAT_RADIUS_M} metre throat (Lobo’s 2007 review gives the second as a standard integral). This is the total for a throat that extends for ever; a wormhole whose negative energy is cut off close to the throat needs less (Visser, Kar and Dadhich, which we read only through Lobo’s review). Morris and Thorne’s paper itself was not read. The closing of the simplest throat uses a standard relation that was not checked against Fuller and Wheeler’s paper. Kuhfittig’s figure is read from a 2022 paper that repeats Morris and Thorne’s, and the Casimir energy is a standard formula for ideal plates, which real plates only approach.`,
          },
        ]}
      />

      <p style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Table 2. From the throat radius to the negative mass, for a {s.radiusM} metre throat</p>
      <ResultsTable
        minWidth={640}
        head={['Step', 'Value', 'How to read it']}
        rows={[
          ['Throat radius (b₀)', `${s.radiusM} m`, 'How wide the narrowest part of the tunnel is, measured from the middle to the wall.'],
          ['The speed of light squared (c²)', `${sci(s.c ** 2)} m²/s²`, 'The speed of light times itself. It turns a mass into an energy.'],
          ['The constant of gravity (G)', `${sci(s.g, 4)} m³/(kg s²)`, 'A number for how strong gravity is.'],
          ['The closed form: π × b₀ × c² ÷ (2 × G)', `${sci(s.closedFormKg)} kg`, `3.14 × ${s.radiusM} × ${sci(s.c ** 2)} ÷ (2 × ${sci(s.g, 4)}). The negative mass that a throat this size needs, added over both sides of the tunnel.`],
          ['The same mass by a separate sum', `${sci(s.numericKg)} kg`, `Adding up the negative density, slice by slice, over the whole tunnel. It is the same as the closed form to ${s.relativeDifference < 1e-9 ? 'ten figures' : 'a few figures'}.`],
          ['In Jupiters, and in Earths', `${n2(s.jupiters)} Jupiters, ${Math.round(s.earths)} Earths`, 'The mass divided by the mass of Jupiter, and of the Earth. This is the number to compare with Prediction 2.'],
          ['The energy of that mass (mass × c²)', `${sci(s.energyJ)} J`, 'The negative energy that the throat needs, in joules. It is the number compared with the Casimir energy in Table 1.'],
          ['The tension at the throat', `${sci(s.tensionPa)} Pa`, 'The pull along the tunnel, in pascals (force per square metre), that would hold the throat open.'],
        ]}
      />
      <Note
        items={[
          {
            label: 'What it is',
            text: 'the steps from the throat’s radius to the mass it needs, each with its number, so that no step is hidden.',
          },
          {
            label: 'What it means',
            text: (
              <>
                A throat {s.radiusM} m in radius gives π × {s.radiusM} × {sci(s.c ** 2)} ÷ (2 × {sci(s.g, 4)}) = {sci(s.closedFormKg)} kg. A separate sum over the tunnel gives the same, so the formula does what it says. That mass is {n2(s.jupiters)} Jupiters. Its energy, mass × c², is {sci(s.energyJ)} J. A throat twice as wide needs twice
                the mass, because b₀ appears once in the formula.
              </>
            ),
          },
          {
            label: 'Why it matters',
            text: 'the size of the cost grows with the size of the tunnel. A tunnel big enough for a person to pass needs far more than a tiny one.',
          },
          {
            label: 'How sure the numbers are',
            text: 'the formula is worked out on this page from the simplest throat in Morris and Thorne’s mathematics, and the choice of that shape was not checked against their paper. The agreement of the two sums shows that the arithmetic is right. It does not show that the shape is the one they used.',
          },
        ]}
      />

      <p style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Table 3. What has been looked for: searches for echoes</p>
      <ResultsTable
        minWidth={640}
        head={['Search', 'Events searched', 'What it found']}
        rows={ECHO_SEARCHES.map((e) => [`${e.authors} (${e.arxiv})`, e.events.join(', '), `${e.finding.charAt(0).toUpperCase()}${e.finding.slice(1)}.`])}
      />
      <Note
        items={[
          {
            label: 'What it is',
            text: 'two searches of gravitational-wave data for echoes, faint repeats that some ideas say a wormhole would leave and a black hole would not. These are the two searches this page read, not every search.',
          },
          {
            label: 'What it means',
            text: (
              <>
                The first search found no statistically significant evidence of echoes in {ECHO_SEARCHES[0].events.length} events. The second gives a <strong>log Bayes factor</strong> of {ECHO_SEARCHES[1].logBayesFactor} for echoes in {ECHO_SEARCHES[1].events.join(', ')}: that is the natural logarithm of the Bayes factor, so the Bayes factor itself is about {bayesFactorFromLog(ECHO_SEARCHES[1].logBayesFactor ?? 0).toFixed(1)} (this page’s own arithmetic). A Bayes factor above 1, which is a log above 0, favours echoes and a value below 1 disfavours them. The authors say that this one is not robust evidence: it depends on the waveform and prior they chose, and it is not unusual among simulated black-hole data.
              </>
            ),
          },
          {
            label: 'Why it matters',
            text: 'this is the only observational test in the table. It looks for one kind of sign, and finding none does not rule out every kind of wormhole.',
          },
          {
            label: 'How sure the numbers are',
            text: 'both rows come from the papers’ abstracts, which were read for this page. The full papers were not.',
          },
        ]}
      />

      <div style={{ marginTop: '1.5rem', fontSize: '0.875rem' }}>
        <p style={{ marginTop: 0, marginBottom: '0.5rem' }}>
          <strong>The papers behind these numbers.</strong> They are listed here, after the run, because some of them give the answers to your predictions. Links open in a new tab.
        </p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li>
            <ExternalLink href="https://arxiv.org/abs/1604.02082">Lobo, “From the Flamm–Einstein–Rosen bridge to the modern renaissance of traversable wormholes” (2016)</ExternalLink>: a review of the field, including why a tunnel that stays open must break the usual energy
            conditions.
          </li>
          <li>
            <ExternalLink href="https://arxiv.org/abs/gr-qc/9710001">Visser and Hochberg, “Generic wormhole throats” (1997)</ExternalLink>: why the weighted energy through a throat must go negative.
          </li>
          <li>
            <ExternalLink href="https://arxiv.org/abs/2202.00051">Kuhfittig, “Accounting for exotic matter and the extreme radial tension in Morris–Thorne wormholes” (2022)</ExternalLink>: the tension at the throat, the figure used in Table 1.
          </li>
          <li>
            <ExternalLink href="https://arxiv.org/abs/2107.07052">Maeda, “Simple traversable wormholes violating energy conditions only near the Planck scale” (2021)</ExternalLink>: an example of how the ideas have changed.
          </li>
          <li>
            <ExternalLink href="https://arxiv.org/abs/2512.24730">Wu and others, “Model-agnostic search of gravitational wave echoes in LVK data” (2025)</ExternalLink> and{' '}
            <ExternalLink href="https://arxiv.org/abs/2602.01615">Lai and others, “Testing the wormhole echo hypothesis for GW231123” (2026)</ExternalLink>: the two echo searches in Table 3.
          </li>
          <li>
            <ExternalLink href="https://doi.org/10.1038/s41586-022-05424-3">Jafferis and others, “Traversable wormhole dynamics on a quantum processor”, Nature (2022)</ExternalLink> and{' '}
            <ExternalLink href="https://doi.org/10.1038/s41586-025-08939-7">Kobrin, Schuster and Yao, “Experiments implementing small commuting models lack gravitational features”, <em>Nature</em> 643, E17 (23 July 2025)</ExternalLink> and{' '}
            <ExternalLink href="https://doi.org/10.1038/s41586-025-08995-z">the authors’ reply</ExternalLink>: the published objection to the quantum-processor “wormhole”, and the team’s answer. Only the abstracts were read.
          </li>
          <li>
            <ExternalLink href="https://arxiv.org/abs/2308.00697">Weinstein, “Debating the Reliability and Robustness of the Learned Hamiltonian in the Traversable Wormhole Experiment” (2023)</ExternalLink>: one author’s commentary on the debate, not a paper by the people who had it; unreviewed.
          </li>
          <li>
            <ExternalLink href="https://arxiv.org/abs/physics/9805038">Mohideen and Roy, “Precision Measurement of the Casimir Force from 0.1 to 0.9 microns” (1998)</ExternalLink> and{' '}
            <ExternalLink href="https://arxiv.org/abs/quant-ph/0203002">Bressi and others (2002)</ExternalLink>: how well the Casimir force has been measured, between a ball and a plate (about 1 percent) and between two flat plates (about 15 percent).
          </li>
          <li>
            <ExternalLink href="https://arxiv.org/abs/2603.19021">LIGO–Virgo–KAGRA, “GWTC-4.0: Tests of General Relativity III: Tests of the Remnants” (March 2026)</ExternalLink>: the collaboration’s own search for echoes. Only the abstract was read.
          </li>
          <li>
            <ExternalLink href="https://journals.aps.org/pr/abstract/10.1103/PhysRev.128.919">Fuller and Wheeler, “Causality and Multiply Connected Space-Time”, <em>Physical Review</em> 128, 919 (1962)</ExternalLink>: the paper whose abstract says the Schwarzschild throat “pinches off in a finite time”. Only the abstract is free; the full paper needs a subscription.
          </li>
          <li>
            <ExternalLink href="https://journals.aps.org/pr/abstract/10.1103/PhysRev.48.73">Einstein and Rosen, “The Particle Problem in the General Theory of Relativity”, <em>Physical Review</em> 48, 73 (1935)</ExternalLink>: the paper that first described a “bridge” joining two sheets of space, as a model of a particle. The abstract page is free; the scanned paper is free to download but is an image, not text.
          </li>
          <li>
            <strong>Not linked:</strong> Morris and Thorne, <em>American Journal of Physics</em> 56, 395 (1988). The full text could not be read for this page.
          </li>
        </ul>
        <p style={{ marginTop: '1rem', marginBottom: '0.5rem' }}>
          <strong>Plainer pages, held back until now</strong> because they hint at what a tunnel would cost.
        </p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li>
            <ExternalLink href="https://science.gsfc.nasa.gov/attic/cosmicopia.gsfc.nasa.gov/qa_sp_sl.html">NASA Cosmicopia: Are wormholes in space real, or are they only science fiction?</ExternalLink>: NASA’s short answer (a 2005 page, now in NASA’s archive): the mathematics allows
            wormholes, nobody knows how one would be made, and there is no evidence for one. It adds that nobody knows how to make the enormous amount of negative energy one would need.
          </li>
          <li>
            <ExternalLink href="https://ntrs.nasa.gov/citations/20200000366">NASA Glenn, Landis: Negative Mass in Contemporary Physics and its Application to Propulsion</ExternalLink>: a conference paper (10 November 2019) by a NASA scientist on negative mass (“exotic matter”) and whether it could be made. More technical than the other links.
          </li>
        </ul>
      </div>
    </div>
  )
}
