import type { CSSProperties, ReactNode } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Evidence and Imagination, Experiment 2, audit (Gravity 7 pass), Stage 1b: the added introduction blocks.
// Wording approved by the owner on 2026-12-03 (docs/audit/evidence-and-imagination/02-draft-wording.md, "Stage 1b" and "revision 2": blocks 1 to 5, decisions F to I).
// Sources were read by helper agents on 2026-12-03 (fetch tools return summaries, so quotes are close paraphrase); I did not read the pages myself. In particular:
// ESA "Timing is everything"; NIST "Putting Einstein to the Test" (7 + 45 -> 38 microseconds a day) and its 2026 blog (Hafele and Keating; 38 would make GPS "useless");
// NIST 2010 aluminium clocks (33 cm, 90 billionths of a second over 79 years); the US Navy / USNO 2021 article (59 +/- 10 ns, 273 +/- 7 ns; predictions 40 +/- 23, 275 +/- 21);
// Ashby, Physics Today 2002 (more than 11 km in a day); Princeton Alumni Weekly and the Linda Hall Library (Sagan and Thorne; neither mentions the 1988 paper);
// the Stanford Encyclopedia of Philosophy "Time Travel and Modern Physics" (revised 2023; its last ~26,000 characters were read only in summary and nothing from them is used).
// The 11 km and 0.014 s lines are worked here from NIST's 38 microseconds. The whirlpool comparison is this page's own.
// Nothing here gives either prediction's answer, mentions chronology protection, or draws a traveller (CLAUDE.md §12; specification Decisions 7 and 8).

const paragraph: CSSProperties = { marginTop: 0, marginBottom: '0.5rem' }
const list: CSSProperties = { margin: '0.25rem 0 0.75rem', paddingLeft: '1.25rem' }
const small: CSSProperties = { marginTop: 0, marginBottom: '0.75rem', fontSize: '0.875rem' }
const cell: CSSProperties = { border: '1px solid #ccc', padding: '0.4rem 0.6rem', verticalAlign: 'top', textAlign: 'left' }

function Source({ children }: { children: ReactNode }) {
  return <p style={small}>{children}</p>
}

// Block 1: before "The question".
export function TimeTravelOpeningBlock() {
  return (
    <p style={paragraph}>
      <strong>Start with a strange fact.</strong> You are travelling in time right now. Not backwards, and not in a machine: you are moving forward, one second every second, like everyone else. So the real question is not &ldquo;can we move in time?&rdquo; It is
      &ldquo;can anyone move through it at a <em>different</em> rate from everyone else, or turn round and go the other way?&rdquo; The first half of that has already been answered by experiment, with clocks you could hold in your hand. The second half has not.
      This page keeps the two apart: what has been measured, and what exists only in the mathematics.
    </p>
  )
}

// Blocks 4, 2 and 5, in that order, after the ESO picture.
export function TimeTravelStoriesBlock() {
  return (
    <div>
      <p style={paragraph}>
        <strong>A universe that spins.</strong> In 1949 the mathematician Kurt Gödel found a surprising answer to Einstein&rsquo;s equations: a model of a universe in which all the matter is rotating. Its spacetime has paths that loop back to their own past.
      </p>
      <p style={paragraph}>
        You met light cones in the Spacetime Geometry chapter: at every moment, the cone of everything light could reach from there. In Gödel&rsquo;s model the rotating matter makes the cones <strong>tilt</strong>. The Stanford Encyclopedia of Philosophy says such
        tilting can produce closed timelike curves, and that in Gödel&rsquo;s spacetime one passes through every point. The tilt means a path that always goes forward in the traveller&rsquo;s own time can still come round to where it began, at an earlier moment.
      </p>
      <p style={paragraph}>
        <strong>A comparison of our own (not from a source):</strong> think of a whirlpool in a river. A leaf on its surface keeps moving downstream along the water, yet the flow carries it round in a circle. Gödel&rsquo;s rotation does something like that to the cones.
      </p>
      <p style={paragraph}>
        <strong>What the model is not.</strong> It is a model, drawn to show what Einstein&rsquo;s equations <em>allow</em>. The same entry says the loops in Gödel&rsquo;s spacetime are not free-falling paths, so following one would need a traveller to keep accelerating, and
        published fuel calculations &ldquo;should discourage any would-be time travelers&rdquo;. It does not say our universe is built like this, and <strong>this page does not either</strong>. This experiment draws the other idea, the wormhole, because it needs only the
        clock arithmetic you already know.
      </p>
      <Source>
        <em>Where this comes from:</em> the Stanford Encyclopedia of Philosophy, &ldquo;Time Travel and Modern Physics&rdquo;. We read most of the entry word for word, and checked each statement quoted on this page against its text on 12 December. The whirlpool comparison is ours.
      </Source>

      <p style={paragraph}>
        <strong>A novel asked for a shortcut.</strong> In the early 1980s the astronomer Carl Sagan was writing a novel, <em>Contact</em> (published 1985). He wanted a character to cross huge distances, and he took the idea of a black hole to the physicist Kip Thorne. Thorne
        said a black hole would tear a traveller apart, but that a wormhole &ldquo;might do the job&rdquo;. Sagan changed his book.
      </p>
      <p style={paragraph}>
        That exchange gave physicists a question worth calculating: what would it take for a person to cross a wormhole? In 1988 Thorne and two colleagues, Michael Morris and Ulvi Yurtsever, published the paper this page draws, which asks what else such a wormhole could do if
        its two mouths were treated like the twins. It was asked as mathematics, not as a plan for a machine.
      </p>
      <Source>
        <em>Where this comes from:</em> two secondary sources, a university alumni magazine (Princeton Alumni Weekly) and a library&rsquo;s history-of-science page (the Linda Hall Library). <strong>Neither says that the novel led to the 1988 paper, so this page says only that the
        conversation happened and that the paper came a few years later.</strong>
      </Source>

      <p style={paragraph}>
        <strong>The puzzle everyone asks about.</strong> If a path back in time existed, people would ask: <em>what if you went back and stopped your own grandfather from having children?</em> Then you would never have been born, so you could not have gone back. This is called
        the <strong>grandfather paradox</strong>. The Stanford Encyclopedia of Philosophy states it as: you &ldquo;kill your grandfather, thereby preventing your own existence&rdquo;.
      </p>
      <p style={paragraph}>
        <strong>What physicists say about it.</strong> In some simple model worlds the equations allow a consistent story, and in a consistent story some circumstance will have to occur that makes the attempt fail (the Encyclopedia’s wording). A jammed pistol would be one; that example is ours. The same entry says that a closer
        analysis of these paradoxes &ldquo;largely reversed&rdquo; the old view that any such path must be thrown out. It also says the story can often be completed in many different ways, and it does not claim the puzzle is solved.
      </p>
      <p style={paragraph}>
        <strong>What this page does and does not do.</strong> It does <strong>not</strong> say that a path back in time exists, and it does not resolve the grandfather paradox. Prediction 2 asks only whether the page&rsquo;s <strong>model</strong> contains such a path. The
        paradox is only something people ask <em>if</em> one did.
      </p>
      <Source>
        <em>Where this comes from:</em> the Stanford Encyclopedia of Philosophy. The quoted statement and the summary of the physicists&rsquo; view were read word for word; the entry&rsquo;s conclusions, which sum up what is left of the paradox, were read word for word on 12 December and are quoted below.
      </Source>
    </div>
  )
}

// Block 3: after the GPS picture, before "What you will do".
export function TimeTravelRealClocksBlock() {
  return (
    <div>
      <p style={paragraph}>
        <strong>Forward time travel is real, and very small.</strong> Nobody has yet been sent into the future by a lot. But clocks have been sent into the future by a <em>little</em>, and measured:
      </p>
      <div style={{ overflowX: 'auto', marginBottom: '0.75rem' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.875rem', minWidth: 640 }}>
          <thead>
            <tr>
              <th style={cell}>Where</th>
              <th style={cell}>What was found</th>
              <th style={cell}>Source</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={cell}>
                <strong>Airliners, 1971</strong>
              </td>
              <td style={cell}>
                Hafele and Keating flew four caesium atomic clocks round the world, once east and once west, and compared them with clocks at the US Naval Observatory. The eastward clocks lost 59 ± 10 billionths of a second; the westward clocks gained 273 ± 7
                billionths. Relativity had predicted a loss of 40 ± 23 and a gain of 275 ± 21.
              </td>
              <td style={cell}>
                <ExternalLink href="https://www.dvidshub.net/news/printable/407785">US Navy / USNO 50th-anniversary article</ExternalLink> (the numbers);{' '}
                <ExternalLink href="https://www.nist.gov/blogs/taking-measure/putting-einstein-test-worlds-most-accurate-clocks">NIST</ExternalLink> (says the results agreed with the predictions within the margin of error)
              </td>
            </tr>
            <tr>
              <td style={cell}>
                <strong>The International Space Station</strong>
              </td>
              <td style={cell}>After six months at about 28,800 km/h, the astronauts return 0.007 seconds &ldquo;younger&rdquo; than if they had stayed on the ground.</td>
              <td style={cell}>
                <ExternalLink href="https://www.esa.int/media/timing-is-everything">ESA, &ldquo;Timing is everything&rdquo;</ExternalLink>
              </td>
            </tr>
            <tr>
              <td style={cell}>
                <strong>Two clocks one foot apart</strong>
              </td>
              <td style={cell}>
                NIST put two aluminium atomic clocks 33 cm apart in height. The higher clock ran slightly faster, as predicted. Over a 79-year lifetime the gap would be about 90 billionths of a second.
              </td>
              <td style={cell}>
                <ExternalLink href="https://www.nist.gov/news-events/news/2010/09/nist-pair-aluminum-atomic-clocks-reveal-einsteins-relativity-personal-scale">NIST, 2010</ExternalLink>
              </td>
            </tr>
            <tr>
              <td style={cell}>
                <strong>GPS satellites</strong>
              </td>
              <td style={cell}>Without correction, GPS clocks would run about 38 millionths of a second a day too fast compared with clocks on the ground.</td>
              <td style={cell}>
                <ExternalLink href="https://www.nist.gov/atomic-clocks/a-powerful-tool-for-science/putting-einstein-test">NIST, &ldquo;Putting Einstein to the Test&rdquo;</ExternalLink>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
        <strong>What this table tells us.</strong>
      </p>
      <ul style={list}>
        <li>
          <strong>What it is:</strong> four real measurements or official figures, from very different clocks.
        </li>
        <li>
          <strong>What it means:</strong> moving fast makes a clock run slow, and being higher up (less gravity) makes it run fast. The two effects are real and have been measured. A satellite has both; GPS&rsquo;s 38 millionths of a second is the <em>net</em> of them (NIST:
          about 7 millionths slow from speed, 45 millionths fast from height).
        </li>
        <li>
          <strong>Why it matters:</strong> these differences are tiny, far too small for anyone to notice. Yet satellites depend on them. <strong>Worked here:</strong> light covers about 300,000 km every second, so in 38 millionths of a second it covers 300,000 × 0.000038 =
          about 11 km. A GPS receiver works out where you are from signal timing, so an uncorrected clock would put you about 11 km wrong after one day (Ashby, <ExternalLink href="https://physicstoday.aip.org/features/relativity-and-the-global-positioning-system">Physics Today</ExternalLink>,
          reaches the same size). Over a year the clock would have run ahead by 38 millionths × 365 = about 0.014 seconds.
        </li>
      </ul>
      <p style={paragraph}>
        So the first half of the strange fact is settled: <strong>a clock that moves or sits higher really ends up in the future of one that does not</strong>. Everyday speeds make the gap tiny.{' '}
        <strong>How big could the gap be, and could it ever be turned into something stronger than &ldquo;a little into the future&rdquo;? That is what the rest of this page asks.</strong>
      </p>
    </div>
  )
}
