import { useState } from 'react'
import type { ReactNode } from 'react'
import { ExternalLink } from './TidalEffectExperiment'
import { WormholeArtFigure } from './WormholeImages'
import { CASIMIR_FORCE_MEASUREMENTS, FIELD_GUIDE_FIGURES, FIELD_GUIDE_SLIDER, casimirEnergyPerAreaJPerM2, throatRadiusFraction } from '../physics/wormholes'

// Evidence and Imagination, Experiment 1, audit (Gravity 7 pass), Stage 3: the wormhole field guide, shown after the tutor's explanation.
// Wording: docs/audit/evidence-and-imagination/01-draft-wording.md, Stage 3 (approved by the owner on 2026-12-03, "all defaults"). Every link was read (abstract or page) on
// 2026-12-03 before it was listed; Morris and Thorne (1988) and the Nature paper were not, so neither is linked. The only picture is the Stage 1 art picture (CLAUDE.md §12:
// nothing here shows what the learner was asked to predict before they have seen the explanation). The slider's numbers come from the physics module (CLAUDE.md §9).

const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', fontSize: '0.95rem', lineHeight: 1.6 } as const
const small = { fontSize: '0.8125rem', lineHeight: 1.6 } as const
const sup: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' }
const sci = (x: number) => {
  const e = Math.floor(Math.log10(x))
  return `${(x / Math.pow(10, e)).toFixed(1)} × 10${String(e).split('').map((ch) => sup[ch]).join('')}`
}

function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section style={{ marginTop: '1.75rem', paddingTop: '1rem', borderTop: `2px solid ${GUIDE}` }}>
      <h4 style={{ margin: '0 0 0.75rem', color: GUIDE, fontSize: '1.125rem' }}>
        {n}. {title}
      </h4>
      {children}
    </section>
  )
}

function Deeper({ items }: { items: { href: string; label: string; what: string }[] }) {
  return (
    <div style={{ ...small, marginTop: '0.5rem' }}>
      <strong>Go deeper</strong> (links open in a new tab):
      <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.25rem' }}>
        {items.map((i) => (
          <li key={i.href}>
            <ExternalLink href={i.href}>{i.label}</ExternalLink>: {i.what}
          </li>
        ))}
      </ul>
    </div>
  )
}

const LINK = {
  einsteinRosen: { href: 'https://journals.aps.org/pr/abstract/10.1103/PhysRev.48.73', label: 'Einstein and Rosen (1935), abstract page', what: 'free to read; the scanned paper is an image, not text.' },
  fullerWheeler: { href: 'https://journals.aps.org/pr/abstract/10.1103/PhysRev.128.919', label: 'Fuller and Wheeler (1962), abstract page', what: 'only the abstract is free; the full paper needs a subscription.' },
  cosmicopia: { href: 'https://science.gsfc.nasa.gov/attic/cosmicopia.gsfc.nasa.gov/qa_sp_sl.html', label: 'NASA Cosmicopia: Are wormholes in space real?', what: 'NASA’s short answer (a 2005 page, kept in NASA’s archive).' },
  nasaBlackHoles: { href: 'https://science.nasa.gov/universe/black-holes/', label: 'NASA Science: Black Holes', what: 'says that black holes are not shortcuts or portals.' },
  lobo: { href: 'https://arxiv.org/abs/1604.02082', label: 'Lobo (2016), arXiv abstract', what: 'a review; states that the flare-out entails a violation of the null energy condition in general relativity.' },
  landis: { href: 'https://ntrs.nasa.gov/citations/20200000366', label: 'NASA Glenn, Landis (2019), abstract', what: 'a conference paper on negative mass and whether it could be made.' },
  visser: { href: 'https://arxiv.org/abs/gr-qc/9710001', label: 'Visser and Hochberg (1997), arXiv abstract', what: 'why the weighted energy through a throat must go negative.' },
  lamoreaux: { href: 'https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.78.5', label: 'Lamoreaux (1997), abstract page', what: 'the torsion-pendulum measurement; only the abstract is free.' },
  physicsWorld: { href: 'https://physicsworld.com/a/thermal-casimir-force-seen-for-the-first-time/', label: 'Physics World: Thermal Casimir force seen for the first time (2011)', what: 'a plain news piece on a Casimir measurement. It is a trade magazine, not an official lab page, and it does not mention negative energy.' },
  fordRoman: { href: 'https://arxiv.org/abs/gr-qc/9510071', label: 'Ford and Roman (1996), arXiv abstract', what: 'quantum limits on negative energy, applied to throats.' },
  maeda: { href: 'https://arxiv.org/abs/2107.07052', label: 'Maeda (2021), arXiv abstract', what: 'a mathematical wormhole whose negative energy sits near its throat, a few Planck lengths across.' },
  cardosoPani: { href: 'https://arxiv.org/abs/1707.03021', label: 'Cardoso and Pani (2017), arXiv abstract', what: 'how well the evidence for black hole horizons stands, and what better detectors could probe.' },
  wu: { href: 'https://arxiv.org/abs/2512.24730', label: 'Wu and others (2025, revised 2026), arXiv abstract', what: 'the search with no significant evidence for echoes (CC BY 4.0).' },
  lai: { href: 'https://arxiv.org/abs/2602.01615', label: 'Lai and others (2026), arXiv abstract', what: 'the search on GW231123.' },
  ligo: { href: 'https://www.ligo.caltech.edu/page/what-are-gw', label: 'LIGO Lab: What are gravitational waves?', what: 'a plain account of gravitational waves.' },
  caltech: { href: 'https://inqnet.caltech.edu/wormhole2022/', label: 'Caltech INQNET: Wormhole2022', what: 'the experiment team’s own page, with a plain-English summary and a Q&A.' },
  google: { href: 'https://research.google/blog/making-a-dual-of-a-traversable-wormhole-with-a-quantum-computer/', label: 'Google Research: Making a Dual of a Traversable Wormhole with a Quantum Computer (2022)', what: 'a popular account by two of the team.' },
  weinstein: { href: 'https://arxiv.org/abs/2308.00697', label: 'Weinstein (2023), arXiv abstract', what: 'one author’s commentary on an earlier stage of the debate over the experiment’s model; an unreviewed preprint.' },
  jafferis: { href: 'https://doi.org/10.1038/s41586-022-05424-3', label: 'Jafferis and others, Nature 612, 51 (2022), abstract page', what: 'the experiment’s own paper; only the abstract is free (30 November 2022).' },
  kobrin: { href: 'https://doi.org/10.1038/s41586-025-08939-7', label: 'Kobrin, Schuster and Yao, Nature 643, E17 (2025)', what: 'the published objection: the model does not show the features of gravity that were claimed. Only the abstract was read.' },
  reply: { href: 'https://doi.org/10.1038/s41586-025-08995-z', label: 'The authors’ reply, Nature 643, E20 (2025)', what: 'the team’s answer. Only the abstract was read.' },
  mohideen: { href: 'https://arxiv.org/abs/physics/9805038', label: 'Mohideen and Roy (1998), arXiv abstract', what: 'the Casimir force between a metal-coated ball and a plate, measured to about 1 percent at the closest gap.' },
  bressi: { href: 'https://arxiv.org/abs/quant-ph/0203002', label: 'Bressi and others (2002), arXiv abstract', what: 'the Casimir force between two flat plates, to about 15 percent.' },
  squeezed1: { href: 'https://arxiv.org/abs/1806.01269', label: 'arXiv:1806.01269 (2019), abstract', what: 'a paper on negative energy density in squeezed light, and a test of a quantum inequality with published data.' },
  squeezed2: { href: 'https://arxiv.org/abs/1005.5682', label: 'arXiv:1005.5682, abstract', what: 'says the two main ways to make negative energy density are the Casimir effect and the squeezed vacuum.' },
  lvk: { href: 'https://arxiv.org/abs/2603.19021', label: 'LIGO–Virgo–KAGRA, Tests of the Remnants (March 2026), arXiv abstract', what: 'the collaboration’s own search for echoes. Only the abstract was read.' },
  neural: { href: 'https://arxiv.org/abs/2609.18337', label: 'Searching for gravitational wave echo with group equivariant neural posterior estimation (2026), arXiv abstract', what: 'a neural-network search of events from the fourth observing run.' },
  nr: { href: 'https://arxiv.org/abs/2610.13206', label: 'Binary Ellis–Bronnikov wormholes in 3+1 numerical relativity (October 2026), arXiv abstract', what: 'the first full simulations of two wormholes orbiting each other, for one model.' },
}

// Section 2's interactive: the throat's remaining size on a chosen slice T. The numbers come from the physics module.
function ThroatSlider() {
  const [t, setT] = useState(0.5)
  const fraction = throatRadiusFraction(t)
  return (
    <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: `2px solid ${GUIDE}`, borderRadius: '8px' }}>
      <label htmlFor="wormhole-guide-slider" style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem' }}>
        Choose a moment, T (0 is the widest, 1 is shut)
      </label>
      <input
        id="wormhole-guide-slider"
        type="range"
        min={FIELD_GUIDE_SLIDER.minT}
        max={FIELD_GUIDE_SLIDER.maxT}
        step={FIELD_GUIDE_SLIDER.step}
        value={t}
        onChange={(e) => setT(Number(e.target.value))}
        style={{ width: '100%' }}
      />
      <p style={{ margin: '0.5rem 0 0.25rem', fontSize: '0.95rem' }}>
        <strong>T = {t.toFixed(2)}: the throat is {fraction.toFixed(2)} of its opening size.</strong>
        {t >= FIELD_GUIDE_SLIDER.maxT ? ' Almost shut. At T = 1 it is gone.' : ''}
      </p>
      <div aria-hidden="true" style={{ height: '14px', background: '#e5e7eb', borderRadius: '7px', overflow: 'hidden' }}>
        <div style={{ width: `${fraction * 100}%`, height: '100%', background: '#06b6d4' }} />
      </div>
      <p style={{ ...small, margin: '0.5rem 0 0', color: 'var(--text-muted)' }}>
        <strong>Calculated here</strong>, from the standard Kruskal relation (the same numbers as Picture 2). The Fuller–Wheeler abstract supports “pinches off in a finite time”, not these numbers. It is a picture of mathematics, not of anything seen.
      </p>
    </div>
  )
}

export function WormholeFieldGuide() {
  const q = FIELD_GUIDE_FIGURES.quantumExperiment
  const casimir = casimirEnergyPerAreaJPerM2(1e-6)
  const lam = FIELD_GUIDE_FIGURES.lamoreaux1997
  const mo = CASIMIR_FORCE_MEASUREMENTS.find((x) => x.id === 'mohideen1998')!
  const br = CASIMIR_FORCE_MEASUREMENTS.find((x) => x.id === 'bressi2002')!
  return (
    <div style={{ marginTop: '2rem', padding: '1.5rem', border: `2px solid ${GUIDE}`, borderRadius: '8px' }}>
      <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>The wormhole field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        The tutor has finished. This guide goes further. Each section stands alone, so read any of them in any order. Each says where its facts come from, and what is only this page’s own explanation.
      </p>

      <Section n={1} title="A tunnel, a particle, a pinch: where the idea came from">
        <p style={paragraph}>
          In 1935 Albert Einstein and Nathan Rosen were trying to describe a particle, not a tunnel. They changed the equations a little and found that physical space could be drawn as <strong>two identical sheets joined by a “bridge”</strong>, and they wrote that a
          particle would appear as that bridge. In 1962 Robert Fuller and John Wheeler asked whether a signal could cross such a bridge. Their paper’s summary says the throat of the (Schwarzschild) wormhole <strong>“pinches off in a finite time”</strong> and traps the
          signal, so that <strong>cause and effect are preserved</strong>: no signal can be sent from one side to the other. In 1988 Michael Morris and Kip Thorne asked a different question: what would it take to make a wormhole that a traveller could cross? They wrote
          their answer up as a paper “for teaching general relativity”.
        </p>
        <p style={{ ...paragraph, ...small }}>
          <em>The first two papers’ summaries (abstracts) were read for this page; neither full paper was. Morris and Thorne’s paper was not read at all.</em>
        </p>
        <Deeper items={[LINK.einsteinRosen, LINK.fullerWheeler, LINK.cosmicopia]} />
      </Section>

      <Section n={2} title="Watch the simplest throat close">
        <p style={paragraph}>
          Move the slider to choose a moment, T, from 0 (the widest) to 0.99. The picture shows how much of its opening size the throat has left. At T = 1 it is shut. A ray of light from one side would need more time than the throat stays open.
        </p>
        <ThroatSlider />
        <Deeper items={[LINK.fullerWheeler]} />
      </Section>

      <Section n={3} title="Why holding a tunnel open needs negative energy, and what physicists mean by it">
        <p style={paragraph}>
          A throat that stays open has to <strong>flare out</strong>, like the neck of a vase. In general relativity that flare <strong>cannot happen with ordinary matter</strong>: a review by Francisco Lobo puts it in one sentence, that the flaring-out of the throat
          “entails the violation of the null energy condition”. The null energy condition is a rule ordinary matter obeys: light rays passing it are bent together and never apart. So a wormhole needs something that spreads the rays instead, which is what “exotic matter” and
          “negative energy” mean here. A NASA Glenn scientist, Geoffrey Landis, writes in a 2019 talk that negative mass fits general relativity and is needed for any faster-than-light travel proposal, but that it is “still not clear whether bulk negative mass can be
          manufactured”.
        </p>
        <p style={paragraph}>
          <em>One thing to know:</em> Lobo says that in some other theories of gravity (changes to Einstein’s equations) ordinary matter may be enough. Those theories are not tested here. This page uses Einstein’s general relativity.
        </p>
        <Deeper items={[LINK.lobo, LINK.landis, LINK.visser]} />
      </Section>

      <Section n={4} title="The best-known negative energy we have measured: the Casimir effect">
        <p style={paragraph}>
          In 1997 S. K. Lamoreaux used a <strong>torsion pendulum</strong> (a thin wire that twists when pushed, like a very sensitive door-closer) to measure the force between two metal surfaces {lam.minGapM * 1e6} to {lam.maxGapM * 1e6} micrometres apart, in a vacuum. His
          abstract reports agreement with theory “at the level of {lam.agreementPercent}%”. That force is the Casimir effect, and it is the best-known, most directly measured example of an energy slightly below that of empty space. (Later work questioned some details, so we say <em>reported</em>.) For
          plates a micrometre apart the energy is {sci(casimir)} joules per square metre, and Table 1 shows how far that is from what a throat needs.
        </p>
        <p style={{ ...paragraph, ...small }}>
          <em>Where the number comes from:</em> this page’s own calculation with the standard Casimir formula (shown in the Words and formulas box); the formula itself was not read in a paper.
        </p>
        <p style={paragraph}>
          What was measured was a <em>force</em>; the energy is worked out from theory. In {mo.year} {mo.who} measured the force between a metal-coated ball and a plate at gaps from {mo.minGapUm} to {mo.maxGapUm} micrometres and found it within about{' '}
          {mo.percent} percent at the closest gap. In {br.year} {br.who} used two flat plates (the arrangement in this page’s pictures) and reached about {br.percent} percent, over {br.minGapUm} to {br.maxGapUm} micrometres.
        </p>
        <p style={paragraph}>
          <strong>A second kind of negative energy.</strong> Physicists also say that <strong>squeezed light</strong>, a special state of light that the LIGO detectors use to make their measurements more sensitive, has negative energy density in places and for short
          moments. We found no plain official page that says so, so this is a pointer to the research papers, not something we measured.
        </p>
        <Deeper items={[LINK.lamoreaux, LINK.mohideen, LINK.bressi, LINK.squeezed1, LINK.squeezed2, LINK.physicsWorld]} />
      </Section>

      <Section n={5} title="Do the quantum rules allow it? Two papers that disagree in tone">
        <p style={paragraph}>
          In 1996 L. H. Ford and Thomas A. Roman showed that quantum theory limits how much negative energy a simple quantum field can hold, and for how long. Applying that to a throat that stays still, they concluded that <strong>either the throat is only a little bigger than
          the smallest length in physics (the Planck length, about 10⁻³⁵ metres), or the negative energy is squeezed into a layer far thinner than the throat</strong>. Their summary says macroscopic wormholes are “very improbable”. They do not say impossible, and they say they{' '}
          <strong>argue</strong> that the limit carries over to curved space. In 2021 Hideki Maeda published a mathematical wormhole whose negative energy sits only near its throat. At about ten Planck lengths across, its total negative energy is{' '}
          <strong>about −5.8 × 10⁻⁴ grams</strong>. So a throat that small costs almost nothing, but a throat that small is far smaller than an atom’s nucleus.
        </p>
        <p style={{ ...paragraph, ...small }}>
          <em>The idea in one picture:</em> a trampoline can sag under a bowling ball (positive energy), but to hold a dent that points the other way you would need to push from below, and quantum rules say you can only push a little, for a little while. (The trampoline comparison is
          this page’s own, not from either paper.)
        </p>
        <Deeper items={[LINK.fordRoman, LINK.maeda]} />
      </Section>

      <Section n={6} title="What has been searched for: echoes">
        <p style={paragraph}>
          If the thing at the centre of a gravitational-wave event had a surface, or a throat, instead of a horizon, some ideas say the waves would <strong>bounce and come back as faint echoes</strong>. In 2017 Vitor Cardoso and Paolo Pani wrote that a black hole can never be
          positively proved, only that alternatives can be ruled out by a single observation; better detectors, they said, would probe closer to the horizon. Two searches from 2025 and 2026 are in Table 3. One found “no statistically significant evidence” for echoes in three
          events and sets limits; it says it does not rule out all echoes. The other looked at one very heavy event and found a Bayes factor whose natural logarithm is {FIELD_GUIDE_FIGURES.laiLogBayesFactor}, but says the result depends on the choices of waveform and prior and
          “does not provide robust evidence”. Both support the ordinary black-hole reading.
        </p>
        <p style={paragraph}>
          The collaboration that runs the detectors, LIGO, Virgo and KAGRA, ran its own tests on the events in its fourth catalogue and reported in March 2026: “We find no evidence for post-merger echoes in the events that were analyzed.” A neural-network search of events from the same
          run (revised 30 October 2026) also found “no significant evidence”. And in October 2026 the first full computer simulations of two wormholes orbiting each other, for one particular model, found that the throats “do not survive more than a few orbital periods”, so that the pair
          does not spiral together. None of this rules out every kind of wormhole: each looks for one sign, in one model.
        </p>
        <Deeper items={[LINK.cardosoPani, LINK.wu, LINK.lai, LINK.lvk, LINK.neural, LINK.nr, LINK.ligo]} />
      </Section>

      <Section n={7} title="A wormhole on a quantum computer: what it was, and what it was not">
        <p style={paragraph}>
          In November {q.year} a team from Google, Caltech, Harvard, MIT and Fermilab reported an experiment on Google’s <strong>Sycamore</strong> processor. A small quantum system, <strong>{q.learnedQubits} qubits plus {q.extraQubits} more</strong> ({q.totalQubits} in all), was set up so that
          its behaviour matches what a certain mathematical model of a wormhole predicts: more information got through when a negative-energy pulse was applied than when a positive one was. The team’s own page answers the plain question directly: <em>did they produce or observe a
          wormhole in ordinary space?</em> <strong>“No.”</strong> They say the experiment “does not substitute for direct probes of quantum gravity”, and that the same results can be described as a form of quantum teleportation. Google’s blog calls it a system{' '}
          <strong>“dual to”</strong> a wormhole, which is a statement about the mathematics, not about a tunnel. The signal is very delicate: with {Math.round((q.noiseThatHidesSignalFactor - 1) * 100)} percent more noise it would have vanished.
        </p>
        <p style={paragraph}>
          <strong>A debate.</strong> After the paper appeared, physicists Bryce Kobrin, Thomas Schuster and Norman Yao argued that the simplified model does not show the features of gravity that were claimed: “it does not thermalize and the teleportation signal does not resemble traversable wormhole behaviour”. Their objection was published in <em>Nature</em> in July 2025, together with the team’s reply: “it is meaningful to ask only about the interpretation of particular processes, here the two-sided teleportation; asking whether the Hamiltonian itself is ‘gravitational’ is not a meaningful question.” Caltech’s own press release says the experiment “has not created an actual wormhole”. <em>This is a disagreement between researchers, not a settled verdict. We read the two abstracts, not the papers; the original paper’s full text is behind a paywall.</em> A 2023 commentary by Galina Weinstein, which the guide links, is one author’s report of an earlier stage of the debate.
        </p>
        <Deeper items={[LINK.caltech, LINK.google, LINK.jafferis, LINK.kobrin, LINK.reply, LINK.weinstein]} />
        <p style={{ ...small, marginTop: '0.25rem' }}>
          <em>The Nature paper’s page was fetched, but only its abstract is free, so we link its abstract page.</em>
        </p>
      </Section>

      <Section n={8} title="How to read a wormhole headline, and how wormholes are pictured in films and art">
        <p style={paragraph}>
          Three questions to ask: <strong>(1) Was it seen, calculated, or simulated?</strong> (Nothing has been seen. The page’s pictures are calculated from mathematics. The 2022 experiment was a quantum-computer calculation.) <strong>(2) What does it assume?</strong>{' '}
          (Einstein’s general relativity; negative energy; a tunnel that stays still.) <strong>(3) Who says it is a wormhole, and what do they say about the limits?</strong> <em>(This checklist is this page’s own advice, not from a source.)</em>
        </p>
        <p style={paragraph}>
          Most people have met wormholes in films and art, not in physics. Here is one such picture. Compare it with the ESO picture in the introduction.
        </p>
        <WormholeArtFigure />
        <Deeper items={[LINK.cosmicopia, LINK.nasaBlackHoles, LINK.caltech]} />
      </Section>

      <section style={{ marginTop: '1.75rem', paddingTop: '1rem', borderTop: `2px solid ${GUIDE}` }}>
        <h4 style={{ margin: '0 0 0.75rem', color: GUIDE, fontSize: '1.125rem' }}>Where to next</h4>
        <p style={paragraph}>
          Experiment 2 of this group, “Can you travel back in time?”, uses a wormhole as one way the mathematics allows a path that returns before it left. It asks what else would have to be true.
        </p>
      </section>

      <section style={{ marginTop: '1.75rem', paddingTop: '1rem', borderTop: `2px solid ${GUIDE}` }}>
        <h4 style={{ margin: '0 0 0.5rem', color: GUIDE, fontSize: '1rem' }}>Where the guide’s facts come from</h4>
        <p style={{ ...small, margin: 0 }}>
          <strong>Read for this page</strong> (abstracts or pages, not full papers unless stated): the APS abstract pages of Einstein–Rosen (1935), Fuller–Wheeler (1962) and Lamoreaux (1997) (through a copy of the abstract text, because the APS pages are blocked); the arXiv abstracts of Ford–Roman, Cardoso–Pani, Weinstein, Wu and others, Lai and others, Mohideen and Roy, Bressi and others, the LVK remnant tests, the neural-network echo search and the numerical-relativity wormhole binaries; Lobo’s 2016 and 2007 reviews, Visser and Hochberg, Kuhfittig and Maeda in full; the abstract of Morris and Thorne (1988) through Crossref and the abstracts of the Kobrin–Schuster–Yao exchange in <em>Nature</em>; NASA Glenn’s Landis abstract; the Caltech, Fermilab and Google Research pages of 30 November 2022; NIST’s news item on the Casimir force; Physics World’s 2011 piece. <strong>This page’s own</strong> (not from a source): the trampoline comparison, the torsion-pendulum comparison, the three headline questions, the pictures’ calculations, the slider, and all plain-language definitions. <strong>Not read:</strong> Morris and Thorne (1988) beyond its abstract; Visser’s book; the Nature paper of 2022 (the full text is paywalled) and its 2025 Author Correction; Lamoreaux’s paper; Visser, Kar and Dadhich (only through Lobo’s review); the full text of the other papers above; Cardoso and Pani’s longer review. <strong>Not found:</strong> a plain official page for negative energy, the null energy condition or echoes (the Casimir effect has one: NIST, 2013). <strong>Dates:</strong> pages read 3 and 12 December 2026.
        </p>
      </section>
    </div>
  )
}
