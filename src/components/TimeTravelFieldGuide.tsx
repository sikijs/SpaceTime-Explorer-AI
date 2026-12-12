import { useState } from 'react'
import type { ReactNode } from 'react'
import { ExternalLink } from './TidalEffectExperiment'
import { BUILD_UP_SLIDER, buildUpTimeFigures, friendlyDuration } from '../physics/timeTravel'

// Evidence and Imagination, Experiment 2, audit (Gravity 7 pass), Stage 3: the field guide, shown after the tutor's explanation.
// Wording approved by the owner on 2026-12-03 ("approved"): docs/audit/evidence-and-imagination/02-draft-wording.md, Stage 3, section 5.
// Sources (helpers, 2026-12-03; I checked the key passages of the first myself): Morris, Thorne and Yurtsever 1988 (four scanned pages, OCR; its two figures were not read);
// the Stanford Encyclopedia of Philosophy entry (read word for word to the end); abstracts only for Hawking (INSPIRE), Visser, Luminet, the 2024 and 2025 papers and the 2026 quantum paper;
// Gödel's paper and Kim and Thorne 1991 were not read, and Kim and Thorne's verdict is not stated because the two sources read disagree. The slider's numbers come from the physics module (CLAUDE.md §9).
// No pictures: none with a checked licence was found for these topics. Nothing here is white (CLAUDE.md §14), and the guide appears only after the explanation (CLAUDE.md §12).

const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', fontSize: '0.95rem', lineHeight: 1.6 } as const
const small = { fontSize: '0.8125rem', lineHeight: 1.6 } as const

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
  mty: { href: 'https://authors.library.caltech.edu/9262/', label: 'Morris, Thorne and Yurtsever (1988), Caltech record', what: 'the four-page paper behind this page’s model. The copy is a scan of the printed pages.' },
  paw: { href: 'https://paw.princeton.edu/article/physicist-hollywood', label: 'Princeton Alumni Weekly: A Physicist in Hollywood', what: 'a profile of Kip Thorne, with the story of Carl Sagan, the novel Contact and the wormhole.' },
  lindaHall: { href: 'https://www.lindahall.org/about/news/scientist-of-the-day/kip-thorne/', label: 'Linda Hall Library: Kip Thorne', what: 'a short biography, describing Sagan’s letter and Thorne’s answer.' },
  godel: { href: 'https://journals.aps.org/rmp/abstract/10.1103/RevModPhys.21.447', label: 'Gödel (1949), journal record', what: 'the paper on the rotating universe. The page shows the title and date and is marked free to read; we did not read the paper.' },
  sep: { href: 'https://plato.stanford.edu/entries/Time-travel-phys/', label: 'Stanford Encyclopedia of Philosophy: Time Travel and Modern Physics', what: 'a long, careful article (Smeenk, Arntzenius and Maudlin; revised 2023). Not a plain-language page.' },
  hawking: { href: 'https://inspirehep.net/literature/319817', label: 'Hawking (1992), INSPIRE record', what: 'the chronology protection paper: the record and its abstract. We read only the abstract.' },
  visser: { href: 'https://arxiv.org/abs/hep-th/9202090', label: 'Visser (1993; arXiv 1992)', what: 'a reply to Hawking that, in the model problems it studies, supports him; its section II states the closed-path rule used on this page.' },
  kimThorne: { href: 'https://doi.org/10.1103/PhysRevD.43.3929', label: 'Kim and Thorne (1991), journal record', what: 'the other side of the argument: they conjecture that closed curves form without difficulty. Only the abstract was read, through INSPIRE.' },
  lobo: { href: 'https://arxiv.org/abs/0710.4474', label: 'Lobo (2007), arXiv', what: 'a review whose section IV sets out the mouth-moving construction and its sign. Read in part.' },
  luminet: { href: 'https://arxiv.org/abs/2101.08592', label: 'Luminet (2021), arXiv abstract', what: 'a survey from Gödel to chronological protection; says no protection mechanism is currently known.' },
  bunyaratavej: { href: 'https://arxiv.org/abs/2408.06023', label: 'Bunyaratavej, Burikham and Senjaya (2024), arXiv abstract', what: 'a black-hole model where the authors say the conjecture holds.' },
  parkMaeda: { href: 'https://arxiv.org/abs/2509.19744', label: 'Park and Maeda (2025), arXiv abstract', what: 'another black-hole model where chronology stays protected.' },
  quantum: { href: 'https://arxiv.org/abs/2607.27473', label: 'Morapakula and Ikeda (2026), arXiv abstract', what: 'a circuit that simulates Deutsch’s model of closed curves on quantum hardware.' },
}

// Section 2's interactive. Every number comes from the physics module.
function BuildUpSlider() {
  const [beta, setBeta] = useState(0.8)
  const f = buildUpTimeFigures(beta)
  return (
    <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: `2px solid ${GUIDE}`, borderRadius: '8px' }}>
      <label htmlFor="time-travel-guide-slider" style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem' }}>
        Choose the speed of the moving mouth, as a fraction of the speed of light
      </label>
      <input
        id="time-travel-guide-slider"
        type="range"
        min={BUILD_UP_SLIDER.minBeta}
        max={BUILD_UP_SLIDER.maxBeta}
        step={BUILD_UP_SLIDER.step}
        value={beta}
        onChange={(e) => setBeta(Number(e.target.value))}
        style={{ width: '100%' }}
      />
      <p style={{ margin: '0.5rem 0 0.25rem', fontSize: '0.95rem' }}>
        <strong>
          At {beta.toFixed(2)} c, with the mouths {f.separationLy} light-year apart, the moving mouth must travel for {friendlyDuration(f.yearsNeeded)} before the gap between the clocks reaches {f.separationLy} year.
        </strong>
      </p>
      <p style={{ ...small, margin: '0.25rem 0 0', color: 'var(--text-muted)' }}>
        <strong>Calculated here</strong> from the twin formula: the gap grows by about {f.offsetPerYear.toFixed(3)} years for every year of travel at this speed, so it needs 1 &divide; {f.offsetPerYear.toFixed(3)} years. This is this page&rsquo;s own arithmetic, with the turn-around left out. These are
        your own trial values; they do not change the real pictures and tables above, and they do not say a wormhole like this exists.
      </p>
    </div>
  )
}

export function TimeTravelFieldGuide() {
  return (
    <div style={{ marginTop: '2rem', padding: '1.5rem', border: `2px solid ${GUIDE}`, borderRadius: '8px' }}>
      <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>Field guide: the evidence and the imagination</h3>
      <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        The tutor has finished. This guide goes further. Each section stands alone, so read any of them in any order. Each says where its facts come from, and what is only this page&rsquo;s own explanation.
      </p>

      <Section n={1} title="What the 1988 paper does and does not say">
        <p style={paragraph}>
          The paper is four pages long. Its idea, in four steps: (1) take a wormhole whose two mouths start side by side; (2) leave one mouth at rest and send the other out to near the speed of light, turn it round and bring it back; (3) the mouth that moved &ldquo;ages&rdquo; less
          than the other, as seen from outside, the twins again; (4) so, at late times, going through the wormhole from the mouth that moved to the other one is a path back in time.
        </p>
        <p style={paragraph}>
          <strong>What is not in the paper.</strong> It gives no formula for how long the trip must be. It gives no rule that compares the gap between the clocks with the light-travel time outside; that rule is stated by Visser (1993). It gives no mass in kilograms, only in geometric units.
          It gives no number for how the turning round changes the gap.
        </p>
        <Deeper items={[LINK.mty, LINK.paw, LINK.lindaHall]} />
      </Section>

      <Section n={2} title="Try it: how long must the moving mouth travel?">
        <p style={paragraph}>
          In this page&rsquo;s model, a path back does not appear at the moment of the first push. It appears only when the gap between the two clocks has grown longer than the light-travel time outside. Slide the speed and see how long that takes when the mouths end 1 light-year apart.
        </p>
        <BuildUpSlider />
        <ul style={{ ...small, margin: '0 0 0.5rem', paddingLeft: '1.25rem' }}>
          <li>
            <strong>Look at:</strong> the number of years as you slide from slow to fast. <strong>What it means:</strong> the faster the mouth goes, the sooner the gap beats the light-travel time; a slow mouth needs a very long wait. <strong>Why it matters:</strong> the model needs two things
            at once, a big enough gap and mouths close enough together, and the gap takes time to build.
          </li>
        </ul>
        <p style={{ ...small, color: 'var(--text-muted)' }}>
          <strong>Where this comes from:</strong> <em>calculated here</em> from the twin formula, not from a source. The 1988 paper does not give it.
        </p>
      </Section>

      <Section n={3} title="Gödel’s spinning universe">
        <p style={paragraph}>
          In 1949 Kurt G&ouml;del found a model of a universe in which all the matter rotates. The Stanford Encyclopedia of Philosophy says the rotating matter tilts the light cones, that in this spacetime closed timelike curves pass through every point, and that these loops are not free-falling paths: a
          traveller would have to keep accelerating to follow one, and published fuel calculations &ldquo;should discourage any would-be time travelers&rdquo;. It does not say our universe is like this, and neither does this page. We give no number for how fast such a universe would
          spin, because we did not read one at a source.
        </p>
        <Deeper items={[LINK.godel, LINK.sep]} />
      </Section>

      <Section n={4} title="What might stop a time machine">
        <p style={paragraph}>
          In 1992 Stephen Hawking suggested that nature stops closed timelike curves from forming. It is a conjecture: an idea argued for and not proved. Here is who says what, as far as we read:
        </p>
        <ul style={{ ...paragraph, paddingLeft: '1.25rem' }}>
          <li>
            <strong>Hawking (1992).</strong> The abstract says: &ldquo;It seems the back reaction would prevent closed timelike curves from appearing. These results strongly support the chronology protection conjecture.&rdquo;
          </li>
          <li>
            <strong>Kim and Thorne (1991).</strong> They found the energy build-up &ldquo;extremely weak&rdquo; and <strong>conjectured the opposite</strong>: that quantum gravity cuts it off and &ldquo;spacetime&hellip; develops closed timelike curves without difficulty&rdquo;. Their abstract sets the two conjectures side by side and does not settle them.
          </li>
          <li>
            <strong>Visser (1993; posted 1992).</strong> In the model problems he studies, the build-up of energy becomes large before quantum gravity would matter, &ldquo;thus supporting Hawking&rsquo;s conjecture&rdquo;; he says his estimate is &ldquo;radically different from that of Kim and Thorne&rdquo;.
          </li>
          <li>
            <strong>Luminet&rsquo;s survey (2021).</strong> Such mechanisms &ldquo;remain presently unknown, even when quantum fluctuations near horizons are taken into account.&rdquo;
          </li>
          <li>
            <strong>Two recent papers (2024, 2025).</strong> In the two particular black-hole models they study, chronology stays protected, by different means: one says the conjecture is &ldquo;proven&rdquo; in its black-hole spacetime, the other that the region with closed curves is hidden behind a new singularity. Neither had a journal reference on arXiv when we looked; the second says &ldquo;Accepted in PLB&rdquo;.
          </li>
          <li>
            <strong>The Stanford Encyclopedia (2023).</strong> &ldquo;There are several partial results that do not fully settle the question.&rdquo;
          </li>
        </ul>
        <p style={paragraph}>
          <strong>In short:</strong> argued for, supported in some models, contested by Kim and Thorne&rsquo;s conjecture, unproved in general. <strong>October to December 2026.</strong> Papers from this period still treat the question model by model: one proves that a whole class of spacetimes cannot contain a closed timelike curve (arXiv:2610.33706), and another finds a collapse model in which a short-lived region of closed curves disappears (arXiv:2612.10509). Neither settles the general question. (Abstracts read.)
        </p>
        <Deeper items={[LINK.hawking, LINK.kimThorne, LINK.visser, LINK.lobo, LINK.luminet, LINK.bunyaratavej, LINK.parkMaeda, LINK.sep]} />
      </Section>

      <Section n={5} title="Quantum mechanics and the loop">
        <p style={paragraph}>
          Physicists have asked what quantum mechanics says about a loop in time. The Stanford Encyclopedia describes one approach, by David Deutsch: quantum mechanics can give a consistent story for any starting state. But the entry says that in this account &ldquo;one does not obtain genuine
          time travel&rdquo;: no system travels to an earlier time in the same world, because the picture needs many worlds. In 2026 a team ran a circuit on IBM quantum hardware that simulates the mathematics of this model for a single qubit. It simulates the mathematics. It travels nowhere.
        </p>
        <Deeper items={[LINK.sep, LINK.quantum]} />
      </Section>

      <Section n={6} title="How to read a time-travel headline (our own checklist)">
        <p style={{ ...small, color: 'var(--text-muted)', margin: '0 0 0.5rem' }}>This checklist is this page&rsquo;s own; it is not from a source.</p>
        <ol style={{ ...paragraph, paddingLeft: '1.25rem' }}>
          <li>
            <strong>Forward or backward?</strong> Forward has been measured (the table in the introduction). Backward has never been seen.
          </li>
          <li>
            <strong>A measurement or a model?</strong> A calculation in a model is not an observation.
          </li>
          <li>
            <strong>Does it need a wormhole or negative energy?</strong> None has been seen (the experiment before this one).
          </li>
          <li>
            <strong>Does it say &ldquo;closed timelike curve&rdquo;?</strong> Then it means a path back in time in a model.
          </li>
          <li>
            <strong>Is a quantum computer involved?</strong> It simulates the mathematics. It does not travel.
          </li>
          <li>
            <strong>What would count as proof?</strong> The Stanford Encyclopedia: &ldquo;a demonstration of its actuality&rdquo;.
          </li>
        </ol>
      </Section>

      <Section n={7} title="Where next">
        <p style={paragraph}>
          Experiment 3 (adding speeds) and Experiment 4 (do fast muons live longer?) are settled tests of the same special relativity.
        </p>
      </Section>

      <p style={{ ...small, marginTop: '1.75rem', paddingTop: '1rem', borderTop: `2px solid ${GUIDE}`, color: 'var(--text-muted)' }}>
        <strong>Where this guide comes from.</strong> <em>Read word for word</em> (most of it on 3 December, and every statement we quote again on 12 December): the Stanford Encyclopedia of Philosophy entry; and, on 3 December, the 1988 paper (its four scanned pages, read by character recognition; its two figures were not read).{' '}
        <em>Read in the text, in part:</em> Visser (sections I and II) and Lobo (section IV). <em>Read as abstracts only:</em> Hawking and Kim and Thorne (INSPIRE), Luminet, the 2024 and 2025 papers, the 2026 quantum paper and the October to December 2026 papers named in section 4. <em>Not read:</em> G&ouml;del&rsquo;s paper, the body of any other paper, Kim and Thorne, the 1988 paper&rsquo;s figures. <em>Our own:</em> the slider&rsquo;s
        arithmetic and the headline checklist. We found no plain official page for closed timelike curves, light cones, spacetime diagrams or the twin paradox, so this page explains them in its own words.
      </p>
    </div>
  )
}
