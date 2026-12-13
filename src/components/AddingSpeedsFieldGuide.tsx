import { useState } from 'react'
import type { ReactNode } from 'react'
import { ExternalLink } from './TidalEffectExperiment'
import {
  SPEED_OF_LIGHT_M_PER_S,
  SPEED_SLIDERS,
  acceleratorHeadOn,
  fermiGrb090510,
  fizeau1851,
  fizeauAir1851,
  fizeauWorked,
  PION_SOURCE_SPEED,
  lightTimeNs,
  paperExtras,
  paperTiming,
  trialPicture,
} from '../physics/addingSpeeds'

// Evidence and Imagination, Experiment 3, audit (Gravity 7 pass), Stage 3: the field guide, shown after the tutor's explanation.
// Wording approved by the owner on 2026-12-04 ("all defaults"): docs/audit/evidence-and-imagination/03-draft-wording.md, section 3.3.
// Sources (2026-12-04): the 1964 paper, all three scanned pages read as images by me; Fizeau's 1851 paper, pages 1, 5, 6 and 7 of the 8-page scan read as images by me (my reading of the French);
// NIST "SI Units - Length", BIPM "SI base unit: metre", NASA's "Fermi Telescope Caps First Year With Glimpse of Space-Time", NASA's "Three Ways to Travel at (Nearly) the Speed of Light" and CERN's "How an
// accelerator works" and LHC pages, read by helper agents (their fetch tools return summaries, so their wording is close paraphrase). The Fermi arXiv record: abstract page only. Not read: von Laue 1907,
// the Mattingly review, the Fermi paper's body, Fizeau's pages 2 to 4 and 8. Every number comes from the physics module (CLAUDE.md §9). The slider's numbers are the learner's own trial values.
// The one picture is NASA's artist's illustration of the Fermi photon race (credit as NASA prints it); nothing here is white (CLAUDE.md §14), and the guide appears only after the explanation (CLAUDE.md §12).

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', fontSize: '0.95rem', lineHeight: 1.6 } as const
const small = { fontSize: '0.8125rem', lineHeight: 1.6 } as const
const n3 = (x: number) => x.toFixed(3)
// A speed to as many decimals as it needs (up to five), without trailing zeros: 0.99995 must not be shown as 1.000, because staying below c is the point.
const fmt = (x: number) => {
  const t = x.toFixed(5).replace(/0+$/, '')
  return t.endsWith('.') ? t + '0' : t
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

function LookFor({ look, means, matters }: { look: string; means: ReactNode; matters: string }) {
  return (
    <ul style={{ ...small, margin: '0.5rem 0', paddingLeft: '1.25rem' }}>
      <li>
        <strong>Look at:</strong> {look} <strong>What it means:</strong> {means} <strong>Why it matters:</strong> {matters}
      </li>
    </ul>
  )
}

const LINK = {
  fizeau: {
    href: 'https://www.academie-sciences.fr/pdf/dossiers/Fizeau/Fizeau_pdf/CR1851_p349.pdf',
    label: 'Fizeau (1851), Comptes Rendus 33, 349',
    what: 'his own paper, in French, as the Académie des sciences’ scan of the printed pages. The numbers in section 2 are on its pages 352 to 354.',
  },
  mm: {
    href: 'https://en.wikisource.org/wiki/Influence_of_Motion_of_the_Medium_on_the_Velocity_of_Light',
    label: 'Michelson and Morley (1886), Wikisource copy',
    what: 'the repeat of Fizeau’s experiment with longer tubes. A typed copy; its figures and equations were also checked in a scan of the journal.',
  },
  alvager: {
    href: 'https://docente.unife.it/guido.zavattini/allegati/alvaeger-pl1964.pdf',
    label: 'Alväger, Farley, Kjellman and Wallin (1964), scan of the paper',
    what: 'the three pages, with the drawing of the detectors and the four time spectra (Fig. 1). A university lecturer keeps the copy.',
  },
  alvagerDoi: {
    href: 'https://doi.org/10.1016/0031-9163(64)91095-9',
    label: 'The same paper, publisher’s record',
    what: 'the journal’s own record (Physics Letters 12, 260). The publisher’s page itself refused our check, so this is only the record.',
  },
  nistLength: {
    href: 'https://www.nist.gov/pml/owm/si-units-length',
    label: 'NIST: SI Units – Length',
    what: 'how the metre is defined by fixing the speed of light. A plain page.',
  },
  bipm: {
    href: 'https://bipm.org/en/si-base-units/metre',
    label: 'BIPM: SI base unit, the metre',
    what: 'the official definition from the body that keeps the SI units.',
  },
  fermiNasa: {
    href: 'https://www.nasa.gov/universe/fermi-telescope-caps-first-year-with-glimpse-of-space-time',
    label: 'NASA: Fermi Telescope Caps First Year With Glimpse of Space-Time',
    what: 'NASA’s account of the 2009 photon race, with the picture used here. A plain page.',
  },
  fermiArxiv: {
    href: 'https://arxiv.org/abs/0908.1832',
    label: 'Fermi GBM/LAT Collaborations (2009), arXiv abstract',
    what: 'the paper behind it (Nature 462, 331). We read the abstract page and part of the text.',
  },
  nasaThree: {
    href: 'https://www.nasa.gov/solar-system/three-ways-to-travel-at-nearly-the-speed-of-light',
    label: 'NASA: Three Ways to Travel at (Nearly) the Speed of Light',
    what: 'how particles reach nearly the speed of light, with the figure used in section 6. Plain; it is not about adding speeds.',
  },
  cernHow: {
    href: 'https://home.cern/science/accelerators/how-accelerator-works',
    label: 'CERN: How an accelerator works',
    what: 'electric fields speed particles up and magnets steer them. A plain page.',
  },
  cernLhc: {
    href: 'https://home.cern/science/accelerators/large-hadron-collider',
    label: 'CERN: The Large Hadron Collider',
    what: 'an overview of the machine NASA names. It says the protons run close to the speed of light, but gives no exact fraction.',
  },
  openstax: {
    href: 'https://openstax.org/books/university-physics-volume-3/pages/5-6-relativistic-velocity-transformation',
    label: 'OpenStax, University Physics Volume 3, section 5.6',
    what: 'the rule as a free university textbook prints it, with a worked example of a ship sending a laser signal. It does not mention Fizeau.',
  },
  lhaaso: {
    href: 'https://arxiv.org/abs/2402.06009',
    label: 'LHAASO Collaboration (2024), arXiv abstract',
    what: 'a later gamma-ray-burst test of whether light’s speed depends on its energy (Physical Review Letters 133, 071501). We read the abstract.',
  },
  nasaTen: {
    href: 'https://science.nasa.gov/solar-system/10-things-einstein-got-right/',
    label: 'NASA: 10 Things Einstein Got Right',
    what: 'a short list that includes light’s one speed. Plain to high-school level.',
  },
  doeRel: {
    href: 'https://www.energy.gov/science/doe-explainsrelativity',
    label: 'US Department of Energy: DOE Explains…Relativity',
    what: 'a plain page on the two ideas of special relativity.',
  },
}

// Section 1's interactive. Every number comes from the physics module (trialPicture); the pictured bars are drawn on a ruler from 0 to 2 c.
function RuleSliders() {
  const [ship, setShip] = useState(0.5)
  const [probe, setProbe] = useState(0.5)
  const t = trialPicture(ship, probe)
  const RULER = 2
  const bar = (value: number, colour: string, label: string) => (
    <div style={{ margin: '0.35rem 0' }}>
      <div style={{ width: `${(value / RULER) * 100}%`, minWidth: '2px', height: '22px', background: colour, borderRadius: '3px' }} aria-hidden="true" />
      <div style={{ fontSize: '0.8125rem' }}>{label}</div>
    </div>
  )
  return (
    <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: `2px solid ${GUIDE}`, borderRadius: '8px' }}>
      <label htmlFor="adding-speeds-guide-ship" style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.25rem' }}>
        The spaceship&rsquo;s speed relative to the lab: {t.ship.toFixed(2)} c
      </label>
      <input
        id="adding-speeds-guide-ship"
        type="range"
        min={SPEED_SLIDERS.ship.min}
        max={SPEED_SLIDERS.ship.max}
        step={SPEED_SLIDERS.ship.step}
        value={ship}
        onChange={(e) => setShip(Number(e.target.value))}
        style={{ width: '100%' }}
      />
      <label htmlFor="adding-speeds-guide-probe" style={{ display: 'block', fontWeight: 'bold', margin: '0.75rem 0 0.25rem' }}>
        The probe&rsquo;s speed relative to the spaceship: {t.probe.toFixed(2)} c{t.probeIsLight ? ' (a flash of light)' : ''}
      </label>
      <input
        id="adding-speeds-guide-probe"
        type="range"
        min={SPEED_SLIDERS.probe.min}
        max={SPEED_SLIDERS.probe.max}
        step={SPEED_SLIDERS.probe.step}
        value={probe}
        onChange={(e) => setProbe(Number(e.target.value))}
        style={{ width: '100%' }}
      />
      <div style={{ position: 'relative', marginTop: '0.75rem' }}>
        {bar(t.everyday, '#67b7c9', `the everyday sum: ${fmt(t.everyday)} c`)}
        {bar(t.rule, '#0e7490', `what the lab measures, by the rule: ${fmt(t.rule)} c`)}
        <div style={{ position: 'absolute', top: 0, bottom: 0, left: '50%', borderLeft: '2px dashed #a16207' }} aria-hidden="true" />
        <div style={{ position: 'absolute', top: '-1.1rem', left: '50%', transform: 'translateX(-50%)', fontSize: '0.75rem', color: '#a16207', fontWeight: 'bold' }}>c</div>
      </div>
      <p style={{ margin: '0.5rem 0 0.25rem', fontSize: '0.95rem' }}>
        <strong>
          The rule: top {t.ship.toFixed(2)} + {t.probe.toFixed(2)} = {fmt(t.top)}; bottom 1 + {t.ship.toFixed(2)} × {t.probe.toFixed(2)} = {fmt(t.bottom)}; result {fmt(t.top)} ÷ {fmt(t.bottom)} = {fmt(t.rule)} c. The everyday sum overshoots by {fmt(t.gap)} c.
        </strong>{' '}
        {t.everydayPassesC ? 'The everyday sum has gone past c; the rule has not.' : 'Both are still below c.'} {t.probeIsLight ? 'The probe is light, so the result is exactly c, whatever the ship does.' : ''}
      </p>
      <p style={{ ...small, margin: '0.25rem 0 0', color: 'var(--text-muted)' }}>
        <strong>Calculated here</strong> from the rule of this experiment (the same as Drawing A, but any setting). These are your own trial values, not measurements; they do not change the real pictures and tables above, and they do not say a real spaceship could move like this.
      </p>
    </div>
  )
}

export function AddingSpeedsFieldGuide() {
  const slow = trialPicture(0.1, 0.1)
  const fast = trialPicture(0.99, 0.99)
  const fz = fizeau1851()
  const water = fizeauWorked()
  const air = fizeauAir1851()
  const tm = paperTiming()
  const ex = paperExtras()
  const fm = fermiGrb090510()
  const h = acceleratorHeadOn()
  const c = SPEED_OF_LIGHT_M_PER_S.toLocaleString('en-US')
  return (
    <div style={{ marginTop: '2rem', padding: '1.5rem', border: `2px solid ${GUIDE}`, borderRadius: '8px' }}>
      <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>Field guide: adding speeds, then and now</h3>
      <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        The tutor has finished. This guide goes further. Each section stands alone, so read any of them in any order. Each says where its facts come from, and what is only this page&rsquo;s own explanation.
      </p>

      <Section n={1} title="The rule, step by step (try it)">
        <p style={paragraph}>
          Slide the two speeds and watch the two bars. The light bar is the everyday sum. The darker bar is what the lab measures by the rule. The dashed line marks the speed of light, c.
        </p>
        <RuleSliders />
        <LookFor
          look="the gap between the two bars when both sliders are small, and again when both are near the right-hand end."
          means={
            <>
              at {slow.ship} c and {slow.probe} c the gap is only {fmt(slow.gap)} c ({fmt(slow.everyday)} c against {fmt(slow.rule)} c). At {fast.ship} c and {fast.probe} c the everyday sum is {fmt(fast.everyday)} c, almost twice c, while the rule gives {fmt(fast.rule)} c, a little below c.
            </>
          }
          matters="it shows both halves of the story at once: the everyday sum is a good rule at low speeds, and the rule never lets two speeds below c add up to more than c."
        />
        <Deeper items={[LINK.openstax]} />
      </Section>

      <Section n={2} title="Fizeau’s water, in his own numbers">
        <p style={paragraph}>
          In 1851 Hippolyte Fizeau sent two beams of light through two glass tubes of flowing water, one beam with the flow and one against it, and watched the light and dark stripes (fringes) where the beams met. If the flow changes the light&rsquo;s speed, the stripes shift. His tubes were {fz.tubeLengthM} metres long and {fz.tubeDiameterMm} millimetres across. He worked out the water&rsquo;s speed by dividing the volume that flowed in one second by the area of the tube&rsquo;s cross-section. In the run his paper reports the water went at {fz.waterSpeedMPerS} metres a second.
        </p>
        <p style={paragraph}>
          His paper sets three pictures of the invisible &ldquo;ether&rdquo; that some people then thought carried light beside what he saw. Not carried along at all: no shift. Carried along completely by the water: a shift of {fz.fullDragShift.toFixed(2)} of a stripe&rsquo;s width. Partly carried, as Fresnel had proposed: {fz.fresnelShift.toFixed(2)}. He found {fz.observedShift.toFixed(2)}, the mean of {fz.observations} observations (the one-way shift was {fz.oneWayShift.toFixed(2)}). He calls that &ldquo;very close&rdquo; to Fresnel&rsquo;s number, and adds that a correction he could not work out, for the water not moving at the same speed in every part of the tube, would probably bring them closer still.
        </p>
        <p style={paragraph}>
          He reports an earlier test with moving air, at {air.airSpeedMPerS} metres a second, that showed no noticeable shift. Complete carrying would have given {air.fullDragShift}, and Fresnel&rsquo;s rule {air.fresnelShift}, too small to see. The title of his paper says the experiment &ldquo;appears to demonstrate&rdquo; that the motion of bodies changes the speed of light inside them.
        </p>
        <LookFor
          look={`the three numbers for water: ${fz.fullDragShift.toFixed(2)}, ${fz.observedShift.toFixed(2)} and ${fz.fresnelShift.toFixed(2)}.`}
          means={
            <>
              the water carried the light about half as far as complete carrying would have ({fz.observedShift.toFixed(2)} ÷ {fz.fullDragShift.toFixed(2)} = {fz.observedFraction.toFixed(2)}), and Fresnel&rsquo;s rule gives {fz.fresnelShift.toFixed(2)} ÷ {fz.fullDragShift.toFixed(2)} = {n3(fz.fresnelFraction)}. (He prints the shifts, not these fractions: the two divisions are ours.)
            </>
          }
          matters={`the everyday sum would add all of the water's speed to the light's, a fraction of 1. The measurement was a fraction of about a half. This page's rule gives ${n3(water.share)} for the water Michelson and Morley used.`}
        />
        <p style={{ ...small, color: 'var(--text-muted)' }}>
          <strong>Where this comes from:</strong> <em>measured</em> by Fizeau (1851) and, with longer tubes, by Michelson and Morley (1886). We read Fizeau&rsquo;s paper, pages 2 to 8 of the scan on 13 December 2026 and page 1 on 4 December, as page images, in French, so the translation is ours. That von Laue showed in 1907 that the rule gives Fresnel&rsquo;s fraction is stated in the English translation of his paper on Wikisource and in a Wikipedia account (both read as summaries, 13 December 2026); we did not read the German original.
        </p>
        <Deeper items={[LINK.fizeau, LINK.mm]} />
      </Section>

      <Section n={3} title="The 1964 test, as its authors set it up">
        <p style={paragraph}>
          The paper is called &ldquo;Test of the second postulate of special relativity in the GeV region&rdquo;. It begins by saying that the second postulate (the speed of light does not depend on how its source moves) had been tested before, but the results were either not very accurate or open to doubt, and it describes the test: neutral pions of energy above 6 GeV made by the proton synchrotron, whose speed the paper gives as {PION_SOURCE_SPEED} c <em>according to special relativity</em>, so worked out from the pions&rsquo; energy; the gamma rays they gave out, also above 6 GeV, seen at about 6 degrees to the proton beam.
        </p>
        <p style={paragraph}>
          To time the gamma rays, two detectors, A and B, were set {tm.separationM.toFixed(3)} metres apart, so that light takes almost exactly one beat of the accelerator&rsquo;s radio frequency ({tm.frequencyMHz.toFixed(5)} MHz, a beat every {tm.periodNs.toFixed(1)} billionths of a second) to cross it. The measured shift was &Delta; = {tm.shiftNs} ± {tm.shiftGiveOrTakeNs} billionths of a second, giving ({(tm.speedCmPerS / 1e10).toFixed(4)} ± {(tm.giveOrTakeCmPerS / 1e10).toFixed(4)}) × 10&sup1;&#8304; centimetres a second. As a check, the authors also recorded at two other positions, A&prime; and B&prime;, {ex.checkOffsetM} metres from A and B. Light takes {ex.checkShiftNs.toFixed(1)} billionths of a second to cross {ex.checkOffsetM} metres, and the paper says the expected shift of {Math.round(ex.checkShiftNs)} billionths of a second &ldquo;is well verified&rdquo;.
        </p>
        <p style={paragraph}>
          <strong>The authors&rsquo; own worry.</strong> The gamma rays crossed some beryllium, a thin window and about {ex.airPathM} metres of air before they were timed. The paper explains that light passing through material can in principle be absorbed and replaced by light sent out again by the material, which would spoil the test, and works out that this matters only after about {ex.airLimitKm} kilometres of air. {ex.airPathM} metres is {(ex.airShareOfLimit * 100).toFixed(1)} percent of that, and they conclude the effect is negligible here.
        </p>
        <p style={{ ...small, color: 'var(--text-muted)' }}>
          <strong>Where this comes from:</strong> <em>measured</em> by the authors (CERN, 1964). We read all three pages of the scan as pictures on 4 December 2026. We do not reproduce the paper&rsquo;s drawing (the publisher owns it); the link below goes to the scan.
        </p>
        <Deeper items={[LINK.alvager, LINK.alvagerDoi]} />
      </Section>

      <Section n={4} title="The metre is built from the speed of light">
        <p style={paragraph}>
          Today the speed of light is not something we measure in metres. NIST and the BIPM (the body that keeps the SI units) say the metre is defined by fixing c at exactly {c} metres a second. So one metre is the distance light travels in 1/{c} of a second: {lightTimeNs(1).toFixed(4)} billionths of a second. That is why the Words box lists the speed of light as exact, with no give-or-take.
        </p>
        <LookFor
          look={`the figure ${lightTimeNs(1).toFixed(4)} billionths of a second.`}
          means="light needs a little over 3 billionths of a second to cross one metre, and that time is how the metre is now fixed."
          matters="it shows what 'the speed of light' means in a modern measurement: because c is fixed by definition, a new 'measurement of c' is really a measurement of a length or a time. (This last sentence is this page's own summary, not a quotation.)"
        />
        <Deeper items={[LINK.nistLength, LINK.bipm]} />
      </Section>

      <Section n={5} title="A test from space: the photon race">
        <figure style={{ margin: '0.75rem 0', padding: 0 }}>
          <img
            src={`${BASE}images/evidence-adding-speeds/nasa-photon-race.jpg`}
            alt="An artist's picture on a purple and blue cloudy background. From a bright burst at the top right, a wavy pink-purple line runs to a pink-purple ball, and a wavy yellow dotted line runs to a yellow ball."
            width={1600}
            height={1080}
            loading="lazy"
            decoding="async"
            style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 640px)' }}
          />
          <figcaption style={{ marginTop: '0.5rem', ...small }}>
            <strong>An artist&rsquo;s picture of a photon race.</strong>{' '}
            <em>
              Credit: NASA/Sonoma State University/Aurore Simonnet, via <ExternalLink href={LINK.fermiNasa.href}>NASA</ExternalLink>. NASA content, used for education under{' '}
              <ExternalLink href="https://www.nasa.gov/multimedia/guidelines/index.html">NASA&rsquo;s media guidelines</ExternalLink>, with NASA acknowledged as the source. A resized copy (1600 &times; 1080 pixels), with no other change.
            </em>
            <br />
            Two photons leave the same burst of gamma rays at the same moment. NASA&rsquo;s caption says the purple one carries a million times the energy of the yellow one.
            <br />
            <strong>Where the real picture comes from.</strong> <em>Imagined:</em> an illustration, not a measurement. The real measurement is the Fermi telescope&rsquo;s data, described in the paper.
          </figcaption>
        </figure>
        <p style={paragraph}>
          In 2009 NASA&rsquo;s Fermi telescope caught a gamma-ray burst in a galaxy {fm.distanceBillionLightYears} billion light-years away. Two of its photons, whose energies differ by {fm.energyFactor.toLocaleString('en-US')} times, arrived, NASA says, within about {fm.arrivalGapSeconds} of a second of each other, after about {fm.travelBillionYears} billion years of travel. (The paper itself gives an upper limit on any delay, under 0.859 seconds, not a measured gap.) In the words NASA quotes from the Fermi team&rsquo;s Peter Michelson, &ldquo;To one part in 100 million billion, these two photons traveled at the same speed.&rdquo;
        </p>
        <p style={paragraph}>
          <strong>What this tests, and what it does not.</strong> It asks whether light&rsquo;s speed depends on its <em>energy</em>. It does not ask whether it depends on the speed of its source, which is what the 1964 test asked. Both are tests of the same family of ideas about light, made in very different ways.
        </p>
        <p style={{ ...small, color: 'var(--text-muted)' }}>
          <strong>Where this comes from:</strong> NASA&rsquo;s account of the result (read as a summary, 13 December 2026), and the paper itself, <em>partly read</em>: text decompressed from the PDF, with its tables garbled. NASA&rsquo;s figures (7.3 billion light-years, a million times the energy, about 7 billion years) are NASA&rsquo;s own and are not in the paper. The paper&rsquo;s redshift is 0.903 and its 31 GeV photon came 0.829 seconds after the burst began.
        </p>
        <p style={paragraph}>
          <strong>A later burst.</strong> GRB 221009A, seen by the LHAASO observatory in China, gave stronger limits: its 2024 paper says the effect would have to be more than 10 times the Planck energy for a linear dependence on energy, improving earlier bounds by factors of 5 to 7 (<em>Physical Review Letters</em> 133, 071501; abstract read only).
        </p>
        <Deeper items={[LINK.fermiNasa, LINK.fermiArxiv, LINK.lhaaso, LINK.nasaTen]} />
      </Section>

      <Section n={6} title="Particles today">
        <p style={paragraph}>
          NASA says accelerators &ldquo;like the Large Hadron Collider and Fermilab&rdquo; push particles up to {h.percentOfC.toFixed(8)} percent of the speed of light. (That is one figure for both machines, not a figure for the LHC alone.) Collider machines send two beams in opposite directions and make them meet. Suppose each beam moves at that speed in the lab. What does one particle see the other doing?
        </p>
        <p style={paragraph}>
          <strong>Worked out (our own arithmetic, with the rule of this page).</strong> Each speed is b = {h.beta}. The rule gives 2b ÷ (1 + b&sup2;). It falls short of c by (1 &minus; b)&sup2; ÷ (1 + b&sup2;). Here 1 &minus; b = {h.oneMinusBeta.toExponential(2)}, so (1 &minus; b)&sup2; = {h.oneMinusBetaSquared.toExponential(2)}, and 1 + b&sup2; is almost 2 ({h.onePlusBetaSquared.toFixed(6)}). So the shortfall is about {h.shortfall.toExponential(1)} of c. The everyday sum would say {h.everyday.toFixed(10)} c, almost twice the speed of light.
        </p>
        <LookFor
          look={`the shortfall of ${h.shortfall.toExponential(1)} against the everyday sum's excess of almost 1 c.`}
          means="the rule keeps the result below c, but by a very thin margin: far too thin to see in any single reading of the speed."
          matters="it shows why such machines need the rule at every step, and why a direct subtraction of two numbers this close to c loses the answer in rounding."
        />
        <p style={{ ...small, color: 'var(--text-muted)' }}>
          <strong>Where this comes from:</strong> the percentage is NASA&rsquo;s (read by a helper). CERN&rsquo;s Large Hadron Collider page says its two beams &ldquo;travel in opposite directions in separate beam pipes&rdquo; (read as a summary, 13 December 2026). The arithmetic is <em>calculated here</em>. It describes this model of two particles, not a measurement.
        </p>
        <Deeper items={[LINK.nasaThree, LINK.cernHow, LINK.cernLhc]} />
      </Section>

      <Section n={7} title="What these tests do and do not show (our own summary)">
        <p style={{ ...small, color: 'var(--text-muted)', margin: '0 0 0.5rem' }}>This section is this page&rsquo;s own summary; it is not from a source.</p>
        <ul style={{ ...paragraph, paddingLeft: '1.25rem' }}>
          <li>They test the rule for motion along one line, in the cases that were measured: slow water, a flash from a very fast source, and light of very different energies.</li>
          <li>They do not cover speeds that are not along one line. The page leaves those out, as the introduction says.</li>
          <li>They do not say anything about other ways of trying to go faster than light. The rule only says what two speeds below c add up to.</li>
        </ul>
        <Deeper items={[LINK.doeRel, LINK.nasaTen]} />
      </Section>

      <Section n={8} title="How to read a “faster than light” headline (our own checklist)">
        <p style={{ ...small, color: 'var(--text-muted)', margin: '0 0 0.5rem' }}>This checklist is this page&rsquo;s own; it is not from a source.</p>
        <ol style={{ ...paragraph, paddingLeft: '1.25rem' }}>
          <li>
            <strong>Which speed is it?</strong> The speed of a thing through space, the speed of a pattern (a shadow, a spot of light), or the sum of two speeds seen from different places are different things.
          </li>
          <li>
            <strong>Whose measurement is it?</strong> This page always says who measures. A speed means nothing until you know whose ruler and clock were used.
          </li>
          <li>
            <strong>Over what distance, and with what give-or-take?</strong> A speed worked out from a short distance with a big give-or-take is weak evidence.
          </li>
        </ol>
      </Section>

      <Section n={9} title="Next">
        <p style={paragraph}>
          The next experiment, &ldquo;How long does a muon live?&rdquo;, tests another prediction of special relativity with real particles. This one was about speeds; that one is about clocks.
        </p>
      </Section>

      <p style={{ ...small, marginTop: '1.75rem', paddingTop: '1rem', borderTop: `2px solid ${GUIDE}`, color: 'var(--text-muted)' }}>
        <strong>Where this guide comes from.</strong> <em>Read by the author, as pictures of the pages:</em> all three pages of the 1964 paper, Fizeau&rsquo;s paper (pages 2 to 8 on 13 December 2026, page 1 on 4 December; in French, the translation is ours), and five pages of a scan of Michelson and Morley&rsquo;s paper. <em>Read by helpers, whose summaries are close paraphrase (13 December 2026 or earlier):</em> OpenStax, the English translation of von Laue&rsquo;s paper, NIST, the BIPM, NASA (the Fermi article, &ldquo;Three Ways&rdquo;) and CERN pages. <em>Partly read:</em> the Fermi paper (text decompressed from the PDF, tables garbled). <em>Abstract only:</em> the LHAASO paper. <em>Not read:</em> the German original of von Laue (1907) and the Mattingly review. <em>Our own:</em> the divisions of Fizeau&rsquo;s shifts, the head-on arithmetic, and sections 7 and 8. We found no plain official page that explains adding speeds, Fizeau&rsquo;s experiment, refractive index in text, or a neutral pion falling apart while it is moving (searched again on 13 December 2026), so this page explains those in its own words.
      </p>
    </div>
  )
}
