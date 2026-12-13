import type { ReactNode } from 'react'
import { LIFETIME_ANSWER_CHOICES, MOUNT_BETA, MOUNT_BETA_IN_FLIGHT_AVERAGE, MOUNT_COUNT_SEA_GIVE_OR_TAKE, MOUNT_COUNT_SEA_PER_HOUR, MOUNT_COUNT_TOP_GIVE_OR_TAKE, MOUNT_COUNT_TOP_PER_HOUR, MOUNT_HEIGHT_M, SHARE_ANSWER_CHOICES, TESTED, mountNetCountSea, mountNetCountTop, resultsCheckUp, shareAfterLifetimes, stepsTable } from '../physics/muonLifetime'
import { ResultsTable } from './WideBinariesExperiment'

// Evidence and Imagination, Experiment 4: Part 3, the results (CLAUDE.md §14, "Reading the Results" and "Predictions and the Real Results").
// Every number is read from the physics module (CLAUDE.md §9); this file only sets it out. The tables are the real numbers and never change with the learner's guesses or settings. The wording is
// Wording approved by the owner line by line on 2026-10-31 (CLAUDE.md §28.1). Why a moving muon's lifetime is longer, and what the two tests show about it, are left to the tutor
// (CLAUDE.md §12, §13). The papers behind the numbers are listed at the end (Step 8), after the run: each link was opened on 2026-10-31; the Frisch and Smith page was refused and is not linked.

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

const noteStyle = { fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.75rem', marginBottom: '1.5rem' } as const
const paragraph = { marginTop: 0, marginBottom: '0.75rem' } as const

const n1 = (x: number) => x.toFixed(1)
const n2 = (x: number) => x.toFixed(2)
const n3 = (x: number) => x.toFixed(3)
const n4 = (x: number) => x.toFixed(4)
const cap = (w: string) => w.charAt(0).toUpperCase() + w.slice(1)
const spaced = (x: number) => String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')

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

export function MuonLifetimeResults({ shareGuess, lifetimeGuess }: { shareGuess: string | null; lifetimeGuess: string | null }) {
  const c = resultsCheckUp()
  const t = stepsTable()
  const keep = shareAfterLifetimes(1)
  const shareLabel = shareGuess !== null ? (SHARE_ANSWER_CHOICES.find((x) => x.id === shareGuess)?.label ?? '') : ''
  const lifetimeLabel = lifetimeGuess !== null ? (LIFETIME_ANSWER_CHOICES.find((x) => x.id === lifetimeGuess)?.label ?? '') : ''
  const tag1 = shareGuess !== null ? ` [your guess for Prediction 1: ${shareLabel} of every 100]` : ''
  const tag2 = lifetimeGuess !== null ? ` [your guess for Prediction 2: ${lifetimeLabel}]` : ''

  return (
    <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #0f766e' }}>
      <h3 style={{ margin: '0 0 0.5rem', color: '#0f766e' }}>Part 3: The results</h3>
      <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        <strong>What we are about to do.</strong> Here are the numbers behind the pictures, in three tables, each with a short guide. These tables are the real numbers, so they never change with your guesses or with your settings in Part 2.
      </p>

      <div className="exp-card" style={{ padding: '1rem', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
        <strong>Where this stands (as of December 2026): Settled.</strong>
        <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.25rem' }}>
          <li>
            <strong>Settled:</strong> muons that are moving have been timed in two old tests, one on a mountain in 1962 and one in a storage ring at CERN in 1977, and the results agree with special relativity. These tests are old. This page reports them. It does not report a new result.
          </li>
          <li>
            <strong>What was read:</strong> the Particle Data Group’s page for the muon’s lifetime at rest, the abstract of the CERN ring paper, Frisch and Smith’s 1963 paper on the mountain test (read from a scan of a teaching copy: its text on 5 December 2026, and pages 342 and 343, 346 to 348 and 353 to 355 as page images on 13 December 2026), the Particle Data Group’s cosmic-ray review of October 2021 (read as text from its PDF), the abstract of Rossi and Hall’s 1941 paper, and the plain pages listed below. Earlier versions of this page took the mountain figures from Wikipedia’s account of the paper, which differs from the paper in places (it gave 1,917 m and 412 muons an hour at sea level, where the paper gives 1,907 m and an average of 408). The CERN ring paper and Rossi and Hall’s paper were read only as abstracts.
          </li>
          <li>
            <strong>Not checked here:</strong> how muons are made and how high up, beyond the Particle Data Group’s review of October 2021 (its later editions were rewritten and no longer carry the passage), the plain pages from CERN and the Department of Energy and one educational page; the full text of the CERN ring paper and of Rossi and Hall’s paper; and whether the scan of the mountain paper matches the printed journal.
          </li>
        </ul>
      </div>

      <div style={{ marginBottom: '1.5rem', fontSize: '0.875rem' }}>
        <strong>Your predictions, beside the results.</strong> These are your guesses, shown again so that you can find the real result for each. They are not marked here.
        <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.25rem' }}>
          <li>
            <strong>Prediction 1</strong> (muons still alive at sea level): you guessed <strong>{shareGuess !== null ? `${shareLabel} of every 100` : '…'}</strong>. The real numbers are in Table 1, in the rows beginning “Mountain: muons alive at sea level”, and the count is in the second of them.
          </li>
          <li>
            <strong>Prediction 2</strong> (how long muons in the ring last): you guessed <strong>{lifetimeGuess !== null ? lifetimeLabel : '…'}</strong>. The real numbers are in Table 1, in the rows beginning “Ring”.
          </li>
        </ul>
      </div>

      <p style={paragraph}>
        <strong>How to read these results.</strong> A table of numbers is like a blood test: it means little until someone says what each number is and what it is compared with. So each table has a note under it, called “What this table tells us”. Table 1 sets each number
        beside a reference and says in plain words how they compare, with “more” or “less”. It does not say “good” or “bad”, because there is no accepted range for how closely a simple calculation should match a measurement. “Give-or-take” is the size of the doubt that the
        people who made a measurement put on it, so a difference smaller than the give-or-take is “inside” it.
      </p>

      <p style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Table 1. Check-up: the numbers beside a reference</p>
      <ResultsTable
        minWidth={820}
        head={['What we compare', 'Calculated or measured', 'Reference', 'How to read it']}
        rows={[
          [
            'Mountain: muons alive at sea level, lifetime unchanged (calculated here)',
            `${n1(c.mount.everyday * 100)} of every 100`,
            `counted at sea level: ${n1(c.mount.counted * 100)} of every 100, give-or-take ${n1(c.mount.countedGiveOrTake * 100)} (${mountNetCountSea()} ÷ ${mountNetCountTop()}, the paper’s figure)`,
            `${cap(c.mount.everydayVersusCounted)}: the count is ${n1(c.mount.countedOverEveryday)} times as large.`,
          ],
          [
            `Mountain: muons alive at sea level, longer lifetime (calculated here)${tag1}`,
            `${n1(c.mount.slow * 100)} of every 100`,
            `counted at sea level: ${n1(c.mount.counted * 100)} of every 100, give-or-take ${n1(c.mount.countedGiveOrTake * 100)}`,
            `${cap(c.mount.slowVersusCounted)}, by ${n1(Math.abs(c.mount.slowMinusCountedPer100))} of every 100, which is about ${n1(Math.abs(c.mount.slowMinusCountedInGiveOrTakes))} times the paper’s give-or-take. The calculation is simpler than the real test (it ignores muons slowing down on the way), so the page does not say how big a difference to expect.`,
          ],
          [
            'Mountain: the paper’s factor for how much longer a moving muon lasts',
            `measured: ${c.mount.factorMeasured}, give-or-take ${c.mount.factorMeasuredGiveOrTake}`,
            `the paper’s calculation: ${c.mount.factorPredicted}, give-or-take ${c.mount.factorPredictedGiveOrTake}`,
            c.mount.factorsOverlap
              ? `The two ranges overlap: the numbers differ by ${n1(c.mount.factorDifference)}, which is less than the two give-or-takes added together (${c.mount.factorMeasuredGiveOrTake} + ${c.mount.factorPredictedGiveOrTake} = ${n1(c.mount.factorMeasuredGiveOrTake + c.mount.factorPredictedGiveOrTake)}).`
              : 'The two ranges do not overlap.',
          ],
          [
            `Ring: average lifetime of the muons, calculated here${tag2}`,
            `${n2(c.ring.predictedUs)} µs`,
            `a muon at rest: ${n3(c.rest.us)} µs`,
            `More: ${n2(c.ring.predictedOverRest)} times as long.`,
          ],
          [
            'Ring: measured, positive muons (CERN, 1977)',
            `${n3(c.ring.plus.measuredUs)} µs, give-or-take ${n3(c.ring.plus.giveOrTakeUs)}`,
            `calculated: ${n2(c.ring.predictedUs)} µs`,
            `${c.ring.plus.differenceUs < 0 ? 'Less' : 'More'}, by ${n3(Math.abs(c.ring.plus.differenceUs))} µs, ${c.ring.plus.inside ? 'inside' : 'outside'} the measurement’s own give-or-take.`,
          ],
          [
            'Ring: measured, negative muons (CERN, 1977)',
            `${n3(c.ring.minus.measuredUs)} µs, give-or-take ${n3(c.ring.minus.giveOrTakeUs)}`,
            `calculated: ${n2(c.ring.predictedUs)} µs`,
            `${c.ring.minus.differenceUs < 0 ? 'Less' : 'More'}, by ${n3(Math.abs(c.ring.minus.differenceUs))} µs (${n3(Math.abs(c.ring.minus.differencePercent))} percent), which is ${n1(Math.abs(c.ring.minus.giveOrTakes))} times the measurement’s own give-or-take, so ${c.ring.minus.inside ? 'inside' : 'outside'} it. The paper states agreement to ${n1(c.ring.paperLimitPercent)} percent at 95 percent confidence, and ${n3(Math.abs(c.ring.minus.differencePercent))} percent is ${c.ring.minusInsidePaperLimit ? 'below' : 'above'} that. The page gives no further verdict.`,
          ],
          [
            'Rest lifetime: the CERN paper’s own value for negative muons, found by assuming special relativity',
            `${n4(c.rest.paperMinusUs)} µs, give-or-take ${n4(c.rest.paperMinusGiveOrTakeUs)}`,
            `the Particle Data Group’s average, measured at rest: ${n4(c.rest.us)} µs`,
            `${cap(c.rest.paperMinusVersusPdg)}, by ${n2(Math.abs(c.rest.paperMinusDifferencePercent))} percent. The paper’s value is worked out from the ring data, so the page does not say which of the two is more reliable.`,
          ],
        ]}
      />
      <Note
        items={[
          {
            label: 'What it is',
            text: 'the main numbers of this experiment, each set beside a reference: the count on the mountain, the calculation for the ring, the ring’s two measurements, and the muon’s lifetime at rest.',
          },
          {
            label: 'What it means',
            text: (
              <>
                On the mountain, if every muon lasted only {n3(c.rest.us)} µs, about {n1(c.mount.everyday * 100)} of every 100 would arrive alive. The count was {n1(c.mount.counted * 100)} of every 100, which is {n1(c.mount.countedOverEveryday)} times as many. The second calculation, with a longer
                lifetime, gives {n1(c.mount.slow * 100)}, which is {n1(Math.abs(c.mount.slowMinusCountedPer100))} above the count. In the ring, the calculated lifetime is {n2(c.ring.predictedUs)} µs, which is {n2(c.ring.predictedOverRest)} times the lifetime at rest. The two measured
                lifetimes are {n3(c.ring.plus.measuredUs)} and {n3(c.ring.minus.measuredUs)} µs, each within {n3(Math.abs(c.ring.minus.differenceUs))} µs of the calculation.
              </>
            ),
          },
          {
            label: 'Why it matters',
            text: (
              <>
                a count and two timings were made with very different methods. On the mountain, the count of {n1(c.mount.counted * 100)} of every 100 is far above the {n1(c.mount.everyday * 100)} that a lifetime of {n1(c.rest.us)} µs gives. In the ring, the measured lifetimes are about {n1(c.ring.plus.measuredOverRest)} times the lifetime at rest, and they land within about{' '}
                {n2(Math.abs(c.ring.minus.differencePercent))} percent of the calculation. Nothing on this page says why a moving muon should last longer. The tutor goes through that.
              </>
            ),
          },
          {
            label: 'How sure the numbers are',
            text: `the calculated numbers are exact arithmetic for the page’s simple model. The counts of ${MOUNT_COUNT_TOP_PER_HOUR} (give-or-take ${MOUNT_COUNT_TOP_GIVE_OR_TAKE}) and ${MOUNT_COUNT_SEA_PER_HOUR} (give-or-take ${MOUNT_COUNT_SEA_GIVE_OR_TAKE}) muons an hour are the averages in Frisch and Smith’s paper, read from a scan of a teaching copy. The paper’s own calculation used a rest lifetime of 2.211 microseconds, where this page uses the modern 2.197. The paper’s own “statistical” give-or-take covers chance only, and the authors add that their overall error is probably somewhat greater. The ring’s figures are from the CERN paper’s abstract, and the ring’s speed, 0.99942 c, is worked out here from the paper’s γ = 29.33, which the abstract gives. The model is simpler than the real mountain test: it uses one steady speed, ${MOUNT_BETA} c, which is the speed of the muons at the top, while the paper gives an average of about ${MOUNT_BETA_IN_FLIGHT_AVERAGE} c once the slowing in the air is allowed for (this model would give ${n1(c.mount.slowAtInFlightSpeed * 100)} of every 100 at that speed). So its ${n1(c.mount.slow * 100)} is not meant to match the count exactly.`,
          },
        ]}
      />

      <p style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Table 2. From the speed to the answer</p>
      <ResultsTable
        minWidth={760}
        head={['Step', 'Prediction 1: the mountain', 'Prediction 2: the ring', 'How to read it']}
        rows={[
          ['The speed, relative to the ground or the lab', `${t.one.beta} c`, `${t.two.beta.toFixed(5)} c`, 'As a fraction of c, the speed of light.'],
          ['The average lifetime at rest', `${n3(t.one.restLifetimeUs)} µs`, `${n3(t.two.restLifetimeUs)} µs`, 'The same for both: it is measured for a muon sitting still.'],
          ['How many times longer the average lifetime is at this speed', `${n2(t.one.timesLonger)} times`, `${n2(t.two.timesLonger)} times`, 'The number that the calculation uses for each speed. The tutor explains where it comes from.'],
          ['The average lifetime at this speed', `${n1(t.one.lifetimeUs)} µs`, `${n2(t.two.lifetimeUs)} µs`, 'The lifetime at rest multiplied by the line above.'],
          ['The trip', `${spaced(MOUNT_HEIGHT_M)} m at ${MOUNT_BETA} c takes ${n2(t.one.tripUs)} µs`, 'none: the muons go round and round until they decay', 'The mountain trip is distance ÷ speed. The ring has no fixed trip.'],
          ['The trip as a number of lifetimes', `${n2(t.one.tripLifetimesUnchanged)} (lifetime at rest), or ${n2(t.one.tripLifetimesLonger)} (longer lifetime)`, 'not used', `The trip time divided by the lifetime. Each lifetime keeps about ${n3(keep)} of the muons.`],
          ['The answer', `${n1(t.one.slowShare * 100)} of every 100 alive at sea level`, `${n2(t.two.lifetimeUs)} µs`, 'This is the number to compare with each prediction.'],
          ['What was measured', `${n1(t.one.counted * 100)} of every 100 counted`, `${n3(t.two.measuredPlusUs)} and ${n3(t.two.measuredMinusUs)} µs`, 'From the mountain count and the ring measurement.'],
        ]}
      />
      <Note
        items={[
          {
            label: 'What it is',
            text: 'the steps from the speed to the answer, for the two predictions side by side, so that no step is hidden.',
          },
          {
            label: 'What it means',
            text: (
              <>
                For the mountain, the longer lifetime is {n2(t.one.timesLonger)} × {n3(t.one.restLifetimeUs)} = {n1(t.one.lifetimeUs)} µs. The trip is {n2(t.one.tripUs)} µs, which is {n2(t.one.tripLifetimesLonger)} of that lifetime, and {n1(t.one.slowShare * 100)} of every 100 are left. For the ring, the lifetime is{' '}
                {n2(t.two.timesLonger)} × {n3(t.two.restLifetimeUs)} = {n2(t.two.lifetimeUs)} µs.
              </>
            ),
          },
          {
            label: 'Why it matters',
            text: `each step is plain arithmetic: one multiplication, one division and one repeated multiplication by ${n3(keep)}. The only thing the page has not explained is the “how many times longer” line, because that is what the tutor is for.`,
          },
          {
            label: 'How sure the numbers are',
            text: 'the arithmetic is exact for the numbers chosen. Whether nature follows it is what Tables 1 and 3 are about.',
          },
        ]}
      />

      <p style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Table 3. What has been tested, and what has not</p>
      <ResultsTable minWidth={680} head={['Idea', 'What has been found', 'Status']} rows={TESTED.map((r) => [r.idea, r.what, r.status])} />
      <Note
        items={[
          {
            label: 'What it is',
            text: 'a short list of the ideas on this page, each with what has been found and a plain label for how far it has been tested. It is a list of what this page found, not of every study.',
          },
          {
            label: 'What it means',
            text: 'three rows are measurements: the lifetime at rest, the count on the mountain and the ring. All three are old or settled. “Calculated here” means worked out on this page. “Imagined for the question” means a way of describing, with no measurement behind it. “Not covered here” means outside this experiment. It does not mean nothing has been done.',
          },
          {
            label: 'Why it matters',
            text: 'this is the line between what was measured and what this page worked out or imagined. The muon’s own description in Picture 3 is not a measurement. It is a calculation that gives the same share as the ground’s.',
          },
          {
            label: 'How sure the numbers are',
            text: 'the rest lifetime is from the Particle Data Group’s listing. The mountain count is from Frisch and Smith’s paper, read from a scan of a teaching copy. The ring figures are from the CERN paper’s abstract only, and its speed is worked out here from the paper’s γ.',
          },
        ]}
      />
      <div style={{ marginTop: '1.5rem', fontSize: '0.875rem' }}>
        <p style={{ marginTop: 0, marginBottom: '0.5rem' }}>
          <strong>The papers and pages behind these numbers.</strong> They are listed here, after the run, because they give away the answers to your predictions. Links open in a new tab. The links marked “read in a browser” were opened and read in full on 5 December 2026, and the plain pages were read again as page text on 13 December 2026 (Fermilab’s through a copy at the Internet Archive of 5 November). The others were opened on 31 October 2026, and
          of those only the abstracts of the CERN ring and MuLan papers, and the Particle Data Group’s listing, were read. Frisch and Smith’s paper was read from a scan of a teaching copy (eight of its fourteen pages as images).
        </p>
        <p style={{ margin: '0.5rem 0 0.25rem', fontWeight: 'bold' }}>The tests and the numbers</p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li>
            <ExternalLink href="https://web.archive.org/web/2023/https://web.mit.edu/8.13/8.13c/references-fall/muons/frisch-smith-1963.pdf">Frisch and Smith, “Measurement of the Relativistic Time Dilation Using μ-Mesons”, American Journal of Physics 31, 342 (1963)</ExternalLink>: the mountain test in Picture 1 and Table 1. This link goes to a scan of the whole paper on the Internet Archive (a copy of a teaching file kept by a university), because the journal’s own page refuses automatic requests. It is a scan, so some figures are hard to read. The mountain figures on this page were read from it on 5 December 2026.
          </li>
          <li>
            <ExternalLink href="https://archive.org/details/TimeDilation">“Time Dilation: An Experiment with Mu-Mesons” (film, 1963, Internet Archive)</ExternalLink>: a 36-minute teaching film in which Frisch and Smith run the mountain experiment, on top of Mount Washington and at MIT in Cambridge, Massachusetts. Its page (read in a browser) says the rights are held by the Education Development Center. The film itself was not played for this page.
          </li>
          <li>
            <ExternalLink href="http://web.archive.org/web/20260919024254/https://journals.aps.org/pr/abstract/10.1103/PhysRev.59.223">Rossi and Hall, “Variation of the Rate of Decay of Mesotrons with Momentum”, Physical Review 59, 223 (1941)</ExternalLink>: the first test. This link goes to a copy on the Internet Archive of the publisher’s abstract page (read in a browser). The abstract says that the softer group of mesotrons (the old name for muons) fell apart about three times faster than the more penetrating group, as the change in rate of a moving clock predicts, and gives a lifetime of 2.4 ± 0.3 millionths of a second. The full text is behind a subscription and was not read.
          </li>
          <li>
            <ExternalLink href="https://www.nature.com/articles/268301a0">Bailey, Borer, Combley and others, “Measurements of relativistic time dilatation for positive and negative muons in a circular orbit”, Nature 268, 301 (1977)</ExternalLink>: the CERN ring test in Picture 2 and Table 1. This link goes to the
            publisher’s page, which shows the abstract. The rest of the paper is behind a subscription and was not read.
          </li>
          <li>
            <ExternalLink href="https://arxiv.org/abs/2406.05150">Lobo, Pfeifer and Morais, “Experimental Bounds on Deformed Muon Lifetime Dilation”, Physics Letters B 866 (2025) 139511, arXiv:2406.05150</ExternalLink>: a recent paper that uses the lifetimes measured in the CERN ring to ask whether the effect changes at the very highest energies. Its abstract (read in a browser) says it sets a first limit of this kind. Only the abstract was read in a browser; the journal’s own page was not opened.
          </li>
          <li>
            <ExternalLink href="https://pdglive.lbl.gov/view/S004T">Particle Data Group, the muon’s mean life</ExternalLink>: the listing that gives the average lifetime of a muon at rest, {n4(c.rest.us)} µs, used throughout this page. The group collects published measurements, and each entry names the experiment it comes from.
          </li>
          <li>
            <ExternalLink href="https://arxiv.org/abs/2108.09182">The MuLan collaboration, “Mulan: a part-per-million measurement of the muon lifetime and determination of the Fermi constant” (arXiv, 2021)</ExternalLink>: the experiment that gives most of the weight to the lifetime at rest. This link goes to the abstract. The paper was not read. The refereed report behind the Particle Data Group’s average is Tishchenko and others, Physical Review D 87, 052003 (2013), which was not opened.
          </li>
        </ul>
        <p style={{ margin: '0.75rem 0 0.25rem', fontWeight: 'bold' }}>Plainer pages from official sources (all read in a browser)</p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li>
            <ExternalLink href="https://www.energy.gov/science/doe-explainsmuons">U.S. Department of Energy: DOE Explains…Muons</ExternalLink> (updated 16 March 2026): a plain page on muons. It says muons weigh more than 207 times as much as electrons, that they exist for only 2.2 microseconds before they decay, and that muons made in the air “constantly hit every inch of the Earth’s surface”.
          </li>
          <li>
            <ExternalLink href="https://home.cern/science/physics/cosmic-rays-particles-outer-space">CERN: Cosmic rays, particles from outer space</ExternalLink>: how cosmic rays hit the upper air and make pions, and how the charged pions “can swiftly decay, emitting particles called muons”. It also says that about one muon a second passes through a volume the size of a person’s head.
          </li>
          <li>
            <ExternalLink href="https://www.energy.gov/science/doe-explainsrelativity">U.S. Department of Energy: DOE Explains…Relativity</ExternalLink> (updated 6 November 2026): a plain page on relativity that works through the muon puzzle with the same idea as this page, with figures of its own (a muon “should travel only 0.4 miles”, and about 16 miles with time dilation). It uses a factor of about 40, where the mountain muons on this page have a factor of 10, so its numbers do not match the tables here.
          </li>
          <li>
            <ExternalLink href="https://news.fnal.gov/2025/06/muon-g-2-most-precise-measurement-of-muon-magnetic-anomaly/">Fermilab: Muon g-2 announces most precise measurement of the magnetic anomaly of the muon</ExternalLink> (3 June 2025): the final result of a muon experiment in a storage ring, to 127 parts per billion. It measures the muon’s tiny wobble, not its lifetime, and does not mention time dilation, so it is not a test of what this page is about.
          </li>
          <li>
            <ExternalLink href="https://pdg.lbl.gov/2021/reviews/rpp2021-rev-cosmic-rays.pdf">Particle Data Group, “Cosmic Rays” (October 2021 edition, section 30.3.1, “Muons”)</ExternalLink>: the official source for where most muons are made (“typically 15 km”) and for the rate at sea level, about one muon per square centimetre per minute. Later editions of the review were rewritten and no longer have this passage. A technical review, not a plain page. Read as text from its PDF on 13 December 2026.
          </li>
          <li>
            <ExternalLink href="https://imagine.gsfc.nasa.gov/ask_astro/relativity.html">NASA, Imagine the Universe, “Ask an Astrophysicist” on relativity</ExternalLink> (updated 22 October 2020): a short, plain NASA answer that says muons are made in the upper air, fall apart quickly, and last longer as seen from the ground because they move near the speed of light. Read as page text on 13 December 2026.
          </li>
          <li>
            <ExternalLink href="https://hyperphysics.gsu.edu/hbase/Particles/muonatm.html">HyperPhysics, “Atmospheric Muons” (Georgia State University)</ExternalLink>: an educational page that says most muons are thought to be made at about 15,000 metres. It is not an official source and gives no measurement, so this page calls 15 km “typical”; the Particle Data Group’s review above gives the same figure. (Read again on 13 December 2026.)
          </li>
        </ul>
        <p style={{ margin: '0.75rem 0 0', fontSize: '0.875rem' }}>
          <strong>Not linked, and why.</strong> The journal’s own pages for Frisch and Smith and for Rossi and Hall refused automatic requests on 5 December 2026 (the page for the mountain paper also on 31 October), so copies are linked instead. No plain page from an official source was found that explains
          a storage ring or the ring’s lifetime of about 64 millionths of a second, so the introduction explains the ring in its own words.
        </p>
      </div>
    </div>
  )
}
