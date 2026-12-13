import { useState } from 'react'
import type { ReactNode } from 'react'
import { ExternalLink } from './TidalEffectExperiment'
import {
  GUIDE_BIRTH_HEIGHT_M,
  GUIDE_SPEEDS,
  MOUNT_BETA,
  MOUNT_BETA_TOP_RANGE_HIGH,
  MOUNT_BETA_TOP_RANGE_LOW,
  MOUNT_BACKGROUND_SEA_PER_HOUR,
  MOUNT_BACKGROUND_TOP_PER_HOUR,
  MOUNT_COUNT_SEA_GIVE_OR_TAKE,
  MOUNT_COUNT_SEA_PER_HOUR,
  MOUNT_COUNT_TOP_GIVE_OR_TAKE,
  MOUNT_COUNT_TOP_PER_HOUR,
  MOUNT_IRON_FEET,
  MOUNT_RUN_COUNTS_SEA,
  MOUNT_RUN_COUNTS_TOP,
  REST_LIFETIME_GIVE_OR_TAKE_US,
  REST_LIFETIME_US,
  RING_MEASURED_TAU_MINUS_US,
  RING_MEASURED_TAU_PLUS_US,
  ROSSI_HALL_LIFETIME_GIVE_OR_TAKE_US,
  ROSSI_HALL_LIFETIME_US,
  guideFigures,
  halfLifeUs,
  lightDistanceInOneLifetimeM,
  mountCountedShare,
  mountCountedShareGiveOrTake,
  ringBeta,
  shareAfterLifetimes,
} from '../physics/muonLifetime'

// Evidence and Imagination, Experiment 4, audit (Gravity 7 pass), Stage 3: the field guide, shown after the tutor's explanation.
// Wording: docs/audit/evidence-and-imagination/04-draft-wording.md, section 3b (owner's "all defaults", 2026-12-05).
// Sources, all read in Chrome by the author on 2026-12-05 unless said otherwise: Berkeley Lab "Radioactivity"; Fermilab "Muons"; DOE "DOE Explains...Muons"; the Fermilab Muon g-2 final-result release
// (3 June 2025); CERN Courier "Muon g-2: the promise of a generation" (15 April 2021) and "Cosmic rays for cultural heritage" (24 April 2023); the Wayback copy of the APS abstract page of Rossi and Hall (1941);
// the arXiv abstract page of Lobo and others. Frisch and Smith (1963): the text of the 14-page scan, with Table I and the results sum checked on the page images. Not read: the full text of Rossi and Hall, of Bailey
// and others and of Lobo and others; the film was not played; no official page on the ring's 64 us lifetime was found. Every number comes from the physics module (CLAUDE.md §9). The slider's numbers are the learner's
// own trial values, not measurements. Pictures (Wikimedia Commons, licences read from each file's Commons data on 2026-12-05): the CERN g-2 storage ring, 1974 (CERN, CC BY 4.0), and the Fermilab g-2 ring
// magnet, 2017 (Reidar Hahn / Fermilab, CC BY-SA 4.0, resized to 1400 pixels wide). The muography figure planned in the draft was dropped: it is a technical map of detector positions, not a picture of muon data.
// Nothing here is white (CLAUDE.md §14), and the guide appears only after the explanation (CLAUDE.md §12).

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', fontSize: '0.95rem', lineHeight: 1.6 } as const
const small = { fontSize: '0.8125rem', lineHeight: 1.6 } as const
const n1 = (x: number) => x.toFixed(1)
const n2 = (x: number) => x.toFixed(2)
const spaced = (x: number) => String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
// A speed to as many decimals as it needs (up to five), without trailing zeros: 0.99999 must not be shown as 1.000, because staying below c is the point.
const fmt = (x: number) => {
  const t = x.toFixed(5).replace(/0+$/, '')
  return t.endsWith('.') ? t + '0' : t
}
// A share out of every 100; below 0.01 it is written "less than 0.01", as in Drawing A.
const per100 = (share: number) => (share * 100 < 0.01 ? 'less than 0.01' : share * 100 < 1 ? (share * 100).toFixed(2) : n1(share * 100))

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

function Figure({ src, alt, width, height, caption }: { src: string; alt: string; width: number; height: number; caption: ReactNode }) {
  return (
    <figure style={{ margin: '0.75rem 0', padding: 0 }}>
      <img src={`${BASE}images/evidence-muons/${src}`} alt={alt} width={width} height={height} loading="lazy" decoding="async" style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 640px)' }} />
      <figcaption style={{ marginTop: '0.5rem', ...small }}>{caption}</figcaption>
    </figure>
  )
}

const LINK = {
  berkeley: { href: 'https://abc.lbl.gov/wallchart/chapters/03/0.html', label: 'Berkeley Lab: Radioactivity (Nuclear Science Wall Chart)', what: 'why a crowd of unstable particles shrinks in a regular way, and the relation half-life = 0.693 × average lifetime. A plain page, dated 2000.' },
  doeMuons: { href: 'https://www.energy.gov/science/doe-explainsmuons', label: 'US Department of Energy: DOE Explains…Muons', what: 'a plain page on muons, with a Fast Facts list: about one muon hits every square centimetre of the Earth every minute at sea level, and scientists use muons to peer inside the pyramids.' },
  rossi: { href: 'http://web.archive.org/web/20260919024254/https://journals.aps.org/pr/abstract/10.1103/PhysRev.59.223', label: 'Rossi and Hall (1941), abstract page (a copy on the Internet Archive)', what: 'the publisher’s abstract of the first test. The full text is behind a subscription and was not read.' },
  fs: { href: 'https://web.archive.org/web/2023/https://web.mit.edu/8.13/8.13c/references-fall/muons/frisch-smith-1963.pdf', label: 'Frisch and Smith (1963), a scan of the whole paper', what: 'the paper, with its Table I of hourly counts on page 7 and its final calculation on page 14. A scan of a teaching copy, so some figures are hard to read.' },
  film: { href: 'https://archive.org/details/TimeDilation', label: '“Time Dilation: An Experiment with Mu-Mesons” (film, 1963)', what: 'a 36-minute film of the mountain experiment with Frisch and Smith. Not played for this page; the rights are held by the Education Development Center.' },
  courierHistory: { href: 'https://cerncourier.com/a/muon-g-2-the-promise-of-a-generation/', label: 'CERN Courier: Muon g-2, the promise of a generation (2021)', what: 'a magazine article on the CERN g-2 experiments (1959 to 1979) and what followed at Brookhaven and Fermilab. It is about the muon’s wobble, not its lifetime.' },
  bailey: { href: 'https://www.nature.com/articles/268301a0', label: 'Bailey and others (1977), Nature 268, 301', what: 'the lifetime of muons in the CERN ring; the publisher’s page shows the abstract only.' },
  lobo: { href: 'https://arxiv.org/abs/2406.05150', label: 'Lobo, Pfeifer and Morais (2025), arXiv:2406.05150', what: 'a recent paper that uses the CERN ring’s lifetimes to look for a change to time dilation at very high energy. Abstract read.' },
  fnalMuons: { href: 'https://www.fnal.gov/pub/science/particle-physics/experiments/muons.html', label: 'Fermilab: Muons', what: 'what the Muon g-2 and Mu2e experiments use muons for.' },
  fnalRelease: { href: 'https://news.fnal.gov/2025/06/muon-g-2-most-precise-measurement-of-muon-magnetic-anomaly/', label: 'Fermilab: Muon g-2 announces most precise measurement of the magnetic anomaly of the muon (2025)', what: 'the final result, to 127 parts per billion, and the ring’s journey from Brookhaven in 2013.' },
  courierHeritage: { href: 'https://cerncourier.com/a/cosmic-rays-for-cultural-heritage/', label: 'CERN Courier: Cosmic rays for cultural heritage (2023)', what: 'how cosmic muons are used to look inside pyramids, volcanoes and old walls (a magazine article by a muographer).' },
  cernCosmic: { href: 'https://home.cern/science/physics/cosmic-rays-particles-outer-space', label: 'CERN: Cosmic rays, particles from outer space', what: 'how cosmic rays make pions that decay into muons.' },
  doeRel: { href: 'https://www.energy.gov/science/doe-explainsrelativity', label: 'US Department of Energy: DOE Explains…Relativity', what: 'the muon puzzle in plain words, with a different factor (about 40) from this page’s 10.' },
}

export function MuonLifetimeFieldGuide() {
  const [step, setStep] = useState(GUIDE_SPEEDS.indexOf(MOUNT_BETA))
  const g = guideFigures(GUIDE_SPEEDS[step])
  const ring = ringBeta()
  const lightM = lightDistanceInOneLifetimeM()
  const half = halfLifeUs()
  const share = mountCountedShare()
  const shareGive = mountCountedShareGiveOrTake()
  return (
    <div style={{ marginTop: '2rem', padding: '1.5rem', border: `1px solid ${GUIDE}`, borderRadius: '8px' }}>
      <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>Field guide</h3>
      <p style={{ ...paragraph, color: 'var(--text-muted)' }}>
        You have finished the run and the tutor. These pages go further. Each section has links. One section has a slider that lets you try other speeds. The slider is your own trial value and does not say what real muons did.
      </p>

      <Section n={1} title="A clock made of a crowd">
        <p style={paragraph}>
          Nobody can say when one particular muon will fall apart. But a crowd of them shrinks in a regular way, so the crowd works as a clock. Berkeley Lab&rsquo;s page on radioactivity says the exact lifetime of one nucleus cannot be predicted, but the average lifetime of a sample of many can be predicted and measured. It also says the number left after a time t is N = N₀e<sup>−t ÷ T</sup>, and that the half-life is 0.693 T, where T is the average lifetime.
        </p>
        <p style={paragraph}>
          For a muon at rest the average lifetime is {REST_LIFETIME_US.toFixed(3)} µs, so the half-life is 0.693 × {REST_LIFETIME_US.toFixed(3)} = {n2(half)} µs. After one half-life, {n1(shareAfterLifetimes(half / REST_LIFETIME_US) * 100)} of every 100 are left. After one average lifetime, {n1(shareAfterLifetimes(1) * 100)} of every 100 are left, a little fewer, because the average
          lifetime is longer than the half-life.
        </p>
        <LookFor
          look={`the two numbers ${n2(half)} µs and ${REST_LIFETIME_US.toFixed(3)} µs.`}
          means={`the half-life is the time for half of the crowd to go. The average lifetime is longer, so by then more than half have gone: ${n1(shareAfterLifetimes(1) * 100)} are left, not 50.`}
          matters="this page and the papers speak of the average lifetime. If you meet the half-life in a table, it is a different number for the same particle."
        />
        <p style={{ ...small, color: 'var(--text-muted)' }}>
          <strong>Where this comes from:</strong> Berkeley Lab&rsquo;s page, read in a browser on 5 December 2026 (it is about atomic nuclei, and a muon decays by the same rule). The arithmetic is <em>calculated here</em>.
        </p>
        <Deeper items={[LINK.berkeley, LINK.doeMuons]} />
      </Section>

      <Section n={2} title="1941: Rossi and Hall, the first test">
        <p style={paragraph}>
          Bruno Rossi and David Hall published the first test in the journal Physical Review in February 1941. In those days muons were called <em>mesotrons</em>. Their abstract says they studied two groups of mesotrons, sorted by how much lead they could pass through. The group that was easier to stop &ldquo;was found to disintegrate at a rate about three times faster&rdquo; than the group that went deeper, &ldquo;in agreement with the theoretical predictions based on the relativity change in rate of a moving clock&rdquo;. It gives a lifetime of ({ROSSI_HALL_LIFETIME_US} ± {ROSSI_HALL_LIFETIME_GIVE_OR_TAKE_US}) millionths of a second.
        </p>
        <LookFor
          look={`the lifetime ${ROSSI_HALL_LIFETIME_US} ± ${ROSSI_HALL_LIFETIME_GIVE_OR_TAKE_US} µs.`}
          means={`the modern value, ${REST_LIFETIME_US.toFixed(3)} µs, lies inside that give-or-take, ${n1(Math.abs(ROSSI_HALL_LIFETIME_US - REST_LIFETIME_US))} below the 1941 figure, which is less than the ± ${ROSSI_HALL_LIFETIME_GIVE_OR_TAKE_US}.`}
          matters={`the 1941 measurement was rough by today's standards but already pointed at the right number. The modern figure's give-or-take, ${REST_LIFETIME_GIVE_OR_TAKE_US} µs, is about ${spaced(ROSSI_HALL_LIFETIME_GIVE_OR_TAKE_US / REST_LIFETIME_GIVE_OR_TAKE_US)} times smaller than the 1941 one.`}
        />
        <p style={{ ...small, color: 'var(--text-muted)' }}>
          <strong>Where this comes from:</strong> <em>measured</em> by Rossi and Hall. This page read only the publisher&rsquo;s abstract (on a copy at the Internet Archive). It does not say how they set up the experiment, where, or how high up, because the full text was not read.
        </p>
        <Deeper items={[LINK.rossi]} />
      </Section>

      <Section n={3} title="1962: Frisch and Smith on Mount Washington">
        <p style={paragraph}>
          David Frisch and James Smith wanted muons of nearly one speed. They put a plastic counter on top of Mount Washington under {MOUNT_IRON_FEET} feet of iron. Muons slower than {MOUNT_BETA_TOP_RANGE_LOW} c were stopped by the iron before they got to the counter, and muons faster than {MOUNT_BETA_TOP_RANGE_HIGH} c went straight through it. So a muon that stopped inside the counter and then fell apart, which the counter could record, was a muon with a speed between {MOUNT_BETA_TOP_RANGE_LOW} c and {MOUNT_BETA_TOP_RANGE_HIGH} c when it arrived at the top.
        </p>
        <p style={paragraph}>
          Then they took the equipment to Cambridge, Massachusetts, 10 feet above sea level, and counted the same kind of muon there. Air slows muons down a little, so they took one foot of iron away to make up for it. They ran the counter for six separate hours on the mountain and five at sea level. Here are the hourly counts of decays that they printed in their Table I:
        </p>
        <div style={{ overflowX: 'auto', margin: '0 0 0.75rem' }}>
          <table style={{ ...small, borderCollapse: 'collapse', minWidth: 320 }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left', padding: '0.25rem 0.75rem 0.25rem 0', borderBottom: '1px solid #ccc' }}>Hour</th>
                <th style={{ textAlign: 'left', padding: '0.25rem 0.75rem', borderBottom: '1px solid #ccc' }}>On the mountain</th>
                <th style={{ textAlign: 'left', padding: '0.25rem 0.75rem', borderBottom: '1px solid #ccc' }}>At sea level</th>
              </tr>
            </thead>
            <tbody>
              {MOUNT_RUN_COUNTS_TOP.map((top, i) => (
                <tr key={i}>
                  <td style={{ padding: '0.25rem 0.75rem 0.25rem 0' }}>{i + 1}</td>
                  <td style={{ padding: '0.25rem 0.75rem' }}>{top}</td>
                  <td style={{ padding: '0.25rem 0.75rem' }}>{MOUNT_RUN_COUNTS_SEA[i] ?? 'no run'}</td>
                </tr>
              ))}
              <tr>
                <td style={{ padding: '0.25rem 0.75rem 0.25rem 0', borderTop: '1px solid #ccc', fontWeight: 'bold' }}>Average</td>
                <td style={{ padding: '0.25rem 0.75rem', borderTop: '1px solid #ccc', fontWeight: 'bold' }}>
                  {MOUNT_COUNT_TOP_PER_HOUR} ± {MOUNT_COUNT_TOP_GIVE_OR_TAKE}
                </td>
                <td style={{ padding: '0.25rem 0.75rem', borderTop: '1px solid #ccc', fontWeight: 'bold' }}>
                  {MOUNT_COUNT_SEA_PER_HOUR} ± {MOUNT_COUNT_SEA_GIVE_OR_TAKE}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <LookFor
          look="the counts down each column."
          means={`they are not all the same from hour to hour: the mountain column runs from ${Math.min(...MOUNT_RUN_COUNTS_TOP)} to ${Math.max(...MOUNT_RUN_COUNTS_TOP)}, and the sea-level column from ${Math.min(...MOUNT_RUN_COUNTS_SEA)} to ${Math.max(...MOUNT_RUN_COUNTS_SEA)}. The first sea-level hour, ${MOUNT_RUN_COUNTS_SEA[0]}, is one of the highest.`}
          matters={`this is why the paper uses averages and a give-or-take. Counts of random events vary from hour to hour. Taking off the backgrounds (${MOUNT_BACKGROUND_TOP_PER_HOUR} an hour on the mountain, ${MOUNT_BACKGROUND_SEA_PER_HOUR} at sea level) the share that arrived is ${n1(share * 100)} of every 100, give-or-take ${n1(shareGive * 100)}.`}
        />
        <p style={{ ...small, color: 'var(--text-muted)' }}>
          <strong>Where this comes from:</strong> <em>measured</em> by Frisch and Smith. The numbers and the set-up are from the text of the paper&rsquo;s 14-page scan, read on 5 December 2026, with Table I and the final calculation checked on the page images. The page cannot say how sure the paper&rsquo;s
          own estimate is; the authors write that their overall error is probably somewhat greater than the one they quote. The film was not played.
        </p>
        <Deeper items={[LINK.fs, LINK.film]} />
      </Section>

      <Section n={4} title="1974 to 1977: the ring at CERN">
        <Figure
          src="cern-g2-storage-ring-1974.jpg"
          alt="A black-and-white photograph of a large hall with a ring of black magnet blocks about the height of a person, the blocks numbered 27, 29, 31, 32 and 33. Three people work at the ring, a ladder and a crane stand inside it, and cables, racks and pipes run round it."
          width={1429}
          height={1122}
          caption={
            <>
              <strong>The storage ring of the muon g-2 experiment at CERN, September 1974.</strong>{' '}
              <em>
                Credit: CERN, via{' '}
                <ExternalLink href="https://commons.wikimedia.org/wiki/File:Storage_ring.jpg">Wikimedia Commons</ExternalLink>, licensed <ExternalLink href="https://creativecommons.org/licenses/by/4.0">CC BY 4.0</ExternalLink>. The Commons page gives CERN&rsquo;s own record as its source. Used with no change.
              </em>
              <br />
              The black blocks are the magnets that hold the muons on a circle. This photograph is of the CERN ring as it was in 1974, three years before the 1977 lifetime paper; this page has not confirmed from a source that it is the same ring or the same run.
              <br />
              <strong>Where the real picture comes from.</strong> <em>Photographed</em> at CERN. It is not a measurement and gives no number.
            </>
          }
        />
        <p style={paragraph}>
          The CERN Courier says the CERN g-2 storage ring &ldquo;entered operation in 1974&rdquo;, as part of a campaign of experiments that ran from 1959 to 1979. They were built to measure the muon&rsquo;s tiny wobble in a magnetic field (the &ldquo;g-2&rdquo; of the name), not its lifetime. In 1977 a paper by Bailey and others reported the lifetimes of muons stored in a CERN storage ring. The page uses its numbers for Prediction 2: {n2(guideFigures(ring).lifetimeUs)} µs calculated, {RING_MEASURED_TAU_PLUS_US} and {RING_MEASURED_TAU_MINUS_US} µs measured.
        </p>
        <p style={paragraph}>
          In 2025 three physicists, Lobo, Pfeifer and Morais, used those lifetimes for a new purpose. Their abstract says they used data from the Muon Storage Ring experiment at CERN to check whether time dilation is changed at the scale of quantum gravity, and sets what it calls the first limit of that kind from this channel. They suggest that a more precise measurement of the muon&rsquo;s lifetime at different energies would help.
        </p>
        <p style={{ ...small, color: 'var(--text-muted)' }}>
          <strong>Where this comes from:</strong> the CERN Courier article (read in a browser, 5 December 2026) for the dates; the abstracts of Bailey and others and of Lobo and others (read); the figures from the physics module. The full texts of both papers were not read here.
        </p>
        <Deeper items={[LINK.courierHistory, LINK.bailey, LINK.lobo]} />
      </Section>

      <Section n={5} title="Try other speeds">
        <p style={paragraph}>
          The page&rsquo;s mountain muons moved at {MOUNT_BETA} c. Move the slider to try other speeds. It shows how long a muon lasts, as the ground&rsquo;s clocks measure it, and how far it goes on average before it falls apart. For comparison, light goes only {lightM.toFixed(0)} metres in one average lifetime
          at rest. It also shows the share of muons born {spaced(GUIDE_BIRTH_HEIGHT_M)} metres up (a typical height, from the Particle Data Group’s cosmic-ray review of October 2021) that would still be alive at the ground. These are your own trial values for a simple model: the real muons were made at many heights and speeds.
        </p>
        <div style={{ margin: '0.75rem 0' }}>
          <label htmlFor="muon-guide-speed" style={{ ...small, display: 'block', fontWeight: 'bold' }}>
            Speed of the muon, as a fraction of c: <span>{fmt(g.beta)} c</span>
            {GUIDE_SPEEDS[step] === ring ? ' (the ring’s speed)' : GUIDE_SPEEDS[step] === MOUNT_BETA ? ' (the mountain’s speed)' : ''}
          </label>
          <input id="muon-guide-speed" type="range" min={0} max={GUIDE_SPEEDS.length - 1} step={1} value={step} onChange={(e) => setStep(Number(e.target.value))} style={{ width: 'min(100%, 420px)' }} aria-valuetext={`${fmt(g.beta)} c`} />
        </div>
        <ul style={{ ...paragraph, paddingLeft: '1.25rem' }} data-testid="guide-readout">
          <li>
            <strong>Lifetime as the ground measures it:</strong> {n1(g.lifetimeUs)} µs, which is {n2(g.gamma)} times the {REST_LIFETIME_US.toFixed(3)} µs at rest.
          </li>
          <li>
            <strong>Average distance before falling apart:</strong> {spaced(g.decayLengthM)} metres, which is {n2(g.decayLengthOverLightDistance)} times the {lightM.toFixed(0)} metres that light goes in one lifetime at rest.
          </li>
          <li>
            <strong>Out of every 100 muons born {spaced(GUIDE_BIRTH_HEIGHT_M)} m up, alive at the ground:</strong> {per100(g.slowClockShareFrom15km)} with the longer lifetime, and {per100(g.everydayShareFrom15km)} if the lifetime did not change.
          </li>
        </ul>
        <LookFor
          look="the average distance as you move the slider from the left end to the right end."
          means="it grows from a few hundred metres to well over a hundred kilometres. At the ring's speed it is about 19 kilometres, and at the mountain's speed about 6.6 kilometres."
          matters="a muon born 15 kilometres up can only arrive in numbers if its average distance is a good part of 15 kilometres. At slow speeds it is far too short, and at the highest speeds nearly all arrive."
        />
        <p style={{ ...small, color: 'var(--text-muted)' }}>
          <strong>Where this comes from:</strong> <em>calculated here</em> by the page&rsquo;s own simple model (one steady speed, no energy loss), using the rule worked out in the tutor. The 15 km height is a typical figure from an educational page. Nothing here is a measurement.
        </p>
      </Section>

      <Section n={6} title="Muons today">
        <Figure
          src="fermilab-g2-ring-2017.jpg"
          alt="A view from above of a very large blue ring of magnet, in a hall with white walls, with yellow and black racks of equipment standing in the middle of the ring and a few people standing among them. Pipes, cables and walkways surround it."
          width={1400}
          height={934}
          caption={
            <>
              <strong>The Muon g-2 storage ring at Fermilab, March 2017.</strong>{' '}
              <em>
                Credit: Reidar Hahn / Fermilab, via{' '}
                <ExternalLink href="https://commons.wikimedia.org/wiki/File:Fermilab_g-2_(E989)_ring.jpg">Wikimedia Commons</ExternalLink>, licensed <ExternalLink href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</ExternalLink>. Resized to 1,400 pixels wide, with no other change.
              </em>
              <br />
              The Commons page describes it as the storage-ring magnet at Fermilab that was first designed for an earlier experiment. The Fermilab release says the ring was moved from Brookhaven in New York to Fermilab in 2013, and that the experiment started up on 31 May 2017.
              <br />
              <strong>Where the real picture comes from.</strong> <em>Photographed</em> at Fermilab. It is not a measurement and gives no number.
            </>
          }
        />
        <p style={paragraph}>
          Muons are still going round rings. Fermilab&rsquo;s Muon g-2 experiment announced its final result on 3 June 2025, a measurement of the muon&rsquo;s wobble to 127 parts in a billion. That is not a lifetime test. The release as read does not mention time dilation, so this page does not say that the experiment tested it.
        </p>
        <p style={paragraph}>
          Muons from cosmic rays are also used as a tool. The Department of Energy says about one muon passes through every square centimetre of ground every minute at sea level, and that scientists use them to peer inside large, dense objects such as the pyramids. The CERN Courier tells the story: in 1965 the physicist Luis Alvarez proposed using cosmic muons to look inside an Egyptian pyramid; his team put a detector in the Pyramid of Khafre and found no hidden chamber, but the method spread to other pyramids, volcanoes and old walls. The article says that, despite their short lifetime, &ldquo;relativistic dilation allows most of them to survive the journey from the upper atmosphere to Earth&rsquo;s surface&rdquo;, which is what you found on this page.
        </p>
        <p style={{ ...small, color: 'var(--text-muted)' }}>
          <strong>Where this comes from:</strong> the Fermilab release, DOE&rsquo;s muon page and the CERN Courier article, all read in a browser on 5 December 2026. The Courier article is a magazine piece by a muographer, not a paper.
        </p>
        <Deeper items={[LINK.fnalRelease, LINK.fnalMuons, LINK.courierHeritage, LINK.cernCosmic, LINK.doeMuons]} />
      </Section>

      <Section n={7} title="What these tests do and do not show (our own summary)">
        <p style={{ ...small, color: 'var(--text-muted)', margin: '0 0 0.5rem' }}>This section is this page&rsquo;s own summary; it is not from a source.</p>
        <ul style={{ ...paragraph, paddingLeft: '1.25rem' }}>
          <li>They show that muons moving at nearly the speed of light last longer, as the ground measures it, by the factor that special relativity gives, in the speeds that were tested.</li>
          <li>They do not show what happens to other clocks, or to muons in other conditions. Those are separate tests.</li>
          <li>The page&rsquo;s model is simpler than the mountain paper. It uses one steady speed, where the real muons slowed down on the way, and the paper says its own error is probably a little larger than it quotes.</li>
          <li>The ring tests and the mountain test are different kinds of check: one counts how many survive a fall, and the other times how long muons last.</li>
        </ul>
        <Deeper items={[LINK.doeRel]} />
      </Section>

      <Section n={8} title="Next">
        <p style={paragraph}>
          The next experiment in this group turns from motion to gravity: whether a radio signal that passes close to the Sun arrives late, and by how much.
        </p>
      </Section>

      <p style={{ ...small, marginTop: '1.75rem', paddingTop: '1rem', borderTop: `2px solid ${GUIDE}`, color: 'var(--text-muted)' }}>
        <strong>Where this guide comes from.</strong> <em>Read by the author, in a browser, on 5 December 2026, and again as page text on 13 December 2026 (Fermilab&rsquo;s Muons page through an Internet Archive copy of 5 November):</em> Berkeley Lab&rsquo;s Radioactivity page; Fermilab&rsquo;s Muons page and Muon g-2 release; DOE&rsquo;s Muons page; both CERN Courier articles; the abstract pages of Rossi and Hall and of
        Lobo and others; and the text of the 14-page scan of Frisch and Smith, with Table I and the final calculation checked as images (eight of its fourteen pages viewed as images on 13 December 2026). The Particle Data Group&rsquo;s cosmic-ray review of October 2021 was read as text from its PDF. <em>Not read:</em> the full text of Rossi and Hall, Bailey and others, and Lobo and others; the film (not played). <em>Our own:</em> sections 1, 5 and 7 are this page&rsquo;s own explanation and arithmetic, and
        section 7 is a summary, not a source. <em>Not found:</em> any official page that gives the ring&rsquo;s lifetime of about 64 millionths of a second, or that explains a storage ring in plain words. The two pictures are credited under each.
      </p>
    </div>
  )
}
