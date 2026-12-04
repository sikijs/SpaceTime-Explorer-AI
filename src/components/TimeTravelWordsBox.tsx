import type { CSSProperties } from 'react'
import { exampleSteps, gpsClockFigures, tutorFigures } from '../physics/timeTravel'

// Evidence and Imagination, Experiment 2, audit (Gravity 7 pass), Stage 2: the collapsed "Words and formulas" box (rule of 2026-11-07).
// Wording approved by the owner on 2026-12-03 ("all defaults"): docs/audit/evidence-and-imagination/02-draft-wording.md, Stage 2, section 2.
// Part A (words) and Part B (basic formulas) show from the start. Part C (the page's own formulas, with the run's numbers) shows only after Run has finished, because its numbers give away
// both predictions (CLAUDE.md §12). Every number comes from the physics module (`exampleSteps`, `tutorFigures`, `gpsClockFigures`), never typed in (CLAUDE.md §9).
// Sources: NIST "How Do You Measure a Second?" (9,192,631,770 cycles; atoms absorb microwaves) and NIST "Putting Einstein to the Test", read by a helper on 2026-12-03.
// The time-zone comparison is this page's own. The microsecond and nanosecond meanings are general knowledge (no plain official page found, stated on the page).
// "Chronology protection" is held back (it is named in the tutor and the papers list), and nothing here gives either prediction's answer before the run.

const entry: CSSProperties = { marginBottom: '0.4rem' }
const subhead: CSSProperties = { margin: '0.75rem 0 0.25rem', fontWeight: 'bold' }
const n = (x: number) => String(Number(x.toFixed(2)))

export function TimeTravelWordsBox({ afterRun }: { afterRun: boolean }) {
  const g = gpsClockFigures()
  const s = exampleSteps()
  const t = tutorFigures()
  const metres = (x: number) => String(Number(x.toPrecision(2)))
  return (
    <details style={{ margin: '0.75rem 0 1rem', padding: '0.5rem 0.75rem', border: '1px solid #ccc', borderRadius: '6px', fontSize: '0.875rem' }}>
      <summary style={{ cursor: 'pointer', fontWeight: 'bold' }}>Words and formulas</summary>
      <p style={subhead}>Words</p>
      <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
        <li style={entry}>
          <strong>Time dilation:</strong> a moving clock counts fewer ticks than a clock that stays still. A clock higher up, where gravity is weaker, counts more. Both are real and have been measured (NIST; NASA).
        </li>
        <li style={entry}>
          <strong>Atomic clock:</strong> a clock that keeps time by counting the very regular &ldquo;quantum jumps&rdquo; of atoms. In a caesium clock, atoms absorb microwaves of one exact frequency, and <strong>9,192,631,770 cycles of it make one second</strong> (NIST).
        </li>
        <li style={entry}>
          <strong>Caesium (cesium):</strong> the metal whose atoms most atomic clocks use. &ldquo;Cesium&rdquo; is the American spelling.
        </li>
        <li style={entry}>
          <strong>Microsecond</strong> and <strong>nanosecond:</strong> a millionth of a second (0.000001 s) and a billionth of a second (0.000000001 s). Light travels about {metres(g.lightMetresInOneMicrosecond)} metres in a microsecond and about {metres(g.lightMetresInOneNanosecond)} metres
          in a nanosecond. (Our own arithmetic: about 300,000 km in a second, divided by a million or by a billion. We found no plain official page that defines these two words.)
        </li>
        <li style={entry}>
          <strong>Spacetime diagram:</strong> a drawing with space across and time up, so that a journey becomes a line. This page&rsquo;s Pictures 2 and 3 are spacetime diagrams.
        </li>
        <li style={entry}>
          <strong>Worldline:</strong> the line a thing leaves on a spacetime diagram as it goes through time. A clock that stays still makes a straight line going up.
        </li>
        <li style={entry}>
          <strong>Light cone:</strong> the events that light, or anything slower than light, could reach from one event (Spacetime Geometry chapter).
        </li>
        <li style={entry}>
          <strong>Closed timelike curve:</strong> a path that always goes forward in your own time and still returns to an earlier moment.
        </li>
        <li style={entry}>
          <strong>Offset:</strong> the gap between two clocks that started equal and have been on different journeys.
        </li>
        <li style={entry}>
          <strong>Wormhole, mouth and throat:</strong> a possible tunnel with two openings, the mouths, and a narrow middle, the throat.
        </li>
        <li style={entry}>
          <strong>Negative energy:</strong> the odd kind of energy that a throat which stays open would need (the experiment before this one).
        </li>
        <li style={entry}>
          <strong>Light-year and light-travel time:</strong> a light-year is the distance light covers in one year. Light-travel time is how long light takes to cross a distance.
        </li>
        <li style={entry}>
          <strong>Gödel&rsquo;s universe:</strong> a 1949 model of a spinning universe in which light cones tilt. It is one of the two ideas this page names; the other is the wormhole.
        </li>
        <li style={entry}>
          <strong>Grandfather paradox:</strong> the puzzle that if you went back and stopped your own grandfather having children, you could not have been born to go back.
        </li>
        <li style={entry}>
          <strong>Model</strong> and <strong>idealisation:</strong> a simplified version of the real thing, with some details left out on purpose so that the main idea stands out. Every picture on this page is one.
        </li>
        {!afterRun && (
          <li style={entry}>
            <em>One more entry, and the page&rsquo;s own formulas, appear here after the run, because they name what the page is asking about.</em>
          </li>
        )}
        {afterRun && (
          <li style={entry}>
            <strong>Chronology protection:</strong> a conjecture, argued in 1992, that nature does not allow closed timelike curves to form. A conjecture is an idea that has been argued for and not proved. The tutor and the papers list below return to it.
          </li>
        )}
      </ul>

      <p style={subhead}>Formulas</p>
      <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
        <li style={entry}>
          <strong>Speed as a fraction of light.</strong> &beta; = v &divide; c: the speed v as a fraction of the speed of light c. A speed of 0.5 c is half the speed of light, and &beta; = 0.5.
        </li>
        <li style={entry}>
          <strong>Light-travel time.</strong> Time = distance &divide; speed. Light takes 1 year to cross 1 light-year.
        </li>
        <li style={entry}>
          <strong>A small time, as a distance.</strong> Light covers about 300,000 km a second. In the {g.netMicrosecondsPerDay} millionths of a second of the introduction&rsquo;s GPS example it covers about {Math.round(g.positionErrorKmAfterOneDay)} km (NIST: {g.gravityMicrosecondsPerDay} millionths fast from
          weaker gravity, {g.speedMicrosecondsPerDay} slow from speed, {g.netMicrosecondsPerDay} net).
        </li>
      </ul>

      {afterRun && (
        <>
          <p style={subhead}>The page&rsquo;s own formulas, with this run&rsquo;s numbers</p>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            <li style={entry}>
              <strong>Moving clock.</strong> A moving clock counts k times as many years as a clock that stays still, where k = &radic;(1 &minus; &beta;&sup2;). <em>Worked example from this run:</em> &beta; = {s.speed}, &beta;&sup2; = {n(s.speedSquared)}, 1 &minus; {n(s.speedSquared)} = {n(s.oneMinusSquared)}, k = {n(s.factor)}.
            </li>
            <li style={entry}>
              <strong>B&rsquo;s clock.</strong> B&rsquo;s years = T &times; k = {s.tripYears} &times; {n(s.factor)} = <strong>{n(s.movingYears)} years</strong>.
            </li>
            <li style={entry}>
              <strong>The offset.</strong> &Delta; = T &minus; T &times; k = T (1 &minus; k) = {s.tripYears} &minus; {n(s.movingYears)} = <strong>{n(s.offsetYears)} years</strong>.
            </li>
            <li style={entry}>
              <strong>The closed-path test.</strong> A path back exists in this model when <strong>&Delta; &gt; d &divide; c</strong>. Here {n(s.offsetYears)} years &gt; {n(s.lightTravelYears)} year. <em>Daily-life comparison (our own):</em> a border between two time zones an hour apart. Fly west for
              30 minutes and you land with the local clock reading 30 minutes <em>earlier</em> than when you took off. That is only a change of label. The tunnel here is the same kind of jump, but of years, and the clocks at the mouths really differ by that much.
            </li>
            <li style={entry}>
              <strong>Time gained, at best.</strong> &Delta; &minus; d &divide; c = {n(s.offsetYears)} &minus; {n(s.lightTravelYears)} = <strong>{n(s.timeGainedYears)} years</strong> earlier.
            </li>
            <li style={entry}>
              <strong>Smallest speed for a path back</strong> (with T = {s.tripYears} years and {n(s.separationLy)} light-year): about <strong>{String(Number(t.smallestSpeedAtOneLightYear.toFixed(3)))} c</strong>, the speed at which &Delta; = {n(s.lightTravelYears)} year.
            </li>
          </ul>
          <p style={{ margin: '0.5rem 0 0' }}>
            <em>All of these are this page&rsquo;s model. None is a measurement of a wormhole, and none has been seen.</em>
          </p>
        </>
      )}
    </details>
  )
}
