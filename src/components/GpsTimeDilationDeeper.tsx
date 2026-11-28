import type { CSSProperties, ReactNode } from 'react'
import { deeperNumbers } from '../physics/gpsTimeDilationExperiment'
import { PartA, PartB, PartIntro } from './GpsTimeDilationDeeperIntro'
import { Answer, Fig07, pStyle } from './GpsTimeDilationDeeperFigures'

// Gravity and Curved Spacetime, Experiment 9, "Putting It All Together": the collapsed "Go deeper" box, version 2
// (docs/audit/gravity-and-curved-spacetime/09-synthesis-go-deeper-v2-plan.md, approved by the owner on 2026-11-28 with "all defaults").
// It opens with the owner's Introduction A (special relativity) and B (general relativity) from "einstein-relativity-illustrated .md",
// converted word for word into GpsTimeDilationDeeperIntro.tsx, with the owner's pictures in GpsTimeDilationDeeperFigures.tsx. After them
// stay only the items A and B do not say: mass and energy, special and general side by side, the confusion questions and the exercises.
// Every number this file shows comes from the physics module (CLAUDE.md §9). It carries no prediction and no guess mark, and it sits after
// the tutor's explanation.

const h3: CSSProperties = { margin: '2rem 0 0.5rem', fontSize: '1.25rem', color: '#0066cc' }
const h4: CSSProperties = { margin: '1.5rem 0 0.5rem', fontSize: '1.0625rem' }
const cell: CSSProperties = { border: '1px solid var(--border-color, #ccc)', padding: '0.4rem 0.6rem', textAlign: 'left', verticalAlign: 'top' }

export function GoDeeperBox({ links }: { links?: ReactNode }) {
  const d = deeperNumbers()
  const e = d.energy
  return (
    <details
      style={{
        marginTop: '1.5rem',
        padding: '0.75rem 1rem',
        fontSize: '0.9375rem',
        lineHeight: 1.6,
        border: '2px solid #0066cc',
        borderRadius: '8px',
        backgroundColor: 'rgba(0, 102, 204, 0.05)',
      }}
    >
      <summary style={{ cursor: 'pointer', fontWeight: 'bold', fontSize: '1.0625rem', color: '#0066cc' }}>Go deeper: the ideas under the two theories (click to open)</summary>

      <div style={{ marginTop: '0.75rem' }}>
        <p style={pStyle}>
          You do not need any of this to have understood the experiments. It is for the reader who asks &ldquo;but why those two?&rdquo; and &ldquo;what is the equation behind it?&rdquo;. It sets out what each theory starts from, step by step, with the numbers worked out. None of it is new physics: each piece
          is a name for something you already saw.
        </p>
        <p style={{ ...pStyle, color: 'var(--text-muted)' }}>
          <strong>In this box:</strong> Part A, special relativity: the two postulates &middot; Part B, general relativity: the foundations and the extra law &middot; Part C, more: mass and energy, special and general side by side, questions that cause confusion, and exercises to try.
        </p>

        <h3 style={h3}>Part A and Part B: the starting ideas</h3>
        <PartIntro />
        <PartA />
        <PartB />

        <h3 style={h3}>Part C: more</h3>
        <h4 style={h4}>C1. Mass and energy</h4>
        <p style={pStyle}>
          <strong>Rest energy.</strong> E = mc². For one gram (0.001 kg): 0.001 &times; (3 &times; 10&#8312;)² = <strong>{(e.oneGramJoules / 1e13).toFixed(0)} &times; 10¹³ joules</strong>. That is the energy tied up in the mass, not a promise that all of it can be released: a nuclear reaction releases only the small part of the mass that goes
          missing.
        </p>
        <p style={pStyle}>
          <strong>Moving objects.</strong> Total energy E = &gamma; &times; mc². As the speed gets close to c, &gamma; grows without limit, so reaching c would need unlimited energy. That is why no object with mass can reach light speed.
        </p>
        <p style={pStyle}>
          <strong>Light.</strong> A photon has no rest mass but has energy and momentum: E = pc = hf (h is Planck&rsquo;s constant and f the frequency). It always travels at c. Special relativity does not define &ldquo;what time feels like to a photon&rdquo;, because a photon has no rest frame.
        </p>
        <Fig07 />

        <h4 style={h4}>C2. Special and general relativity, side by side</h4>
        <div style={{ overflowX: 'auto', marginBottom: '0.75rem' }}>
          <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: '0.875rem' }}>
            <thead>
              <tr>
                <th style={cell}>Question</th>
                <th style={cell}>Special relativity</th>
                <th style={cell}>General relativity</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={cell}>What is the geometry?</td>
                <td style={cell}>Flat spacetime.</td>
                <td style={cell}>Spacetime that can be curved and can change.</td>
              </tr>
              <tr>
                <td style={cell}>What is central?</td>
                <td style={cell}>Light has the same speed for everyone, and space and time mix.</td>
                <td style={cell}>Gravity is the shape of spacetime.</td>
              </tr>
              <tr>
                <td style={cell}>What happens in a small falling cabin?</td>
                <td style={cell}>Its rules hold.</td>
                <td style={cell}>It reduces to special relativity there, with tidal effects across a wide cabin.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p style={pStyle}>General relativity does not throw special relativity away. It contains it.</p>

        <h4 style={h4}>C3. Questions that cause confusion</h4>
        <ol style={{ marginTop: 0, marginBottom: '0.75rem', paddingLeft: '1.25rem' }}>
          <li>
            <strong>&ldquo;Does relativity mean everything is relative?&rdquo;</strong> No: see A7.
          </li>
          <li>
            <strong>&ldquo;Is time dilation only what a distant person sees?&rdquo;</strong> No. What you see also depends on how long light takes to reach you. Relativity is about the real clock readings once that is allowed for, including the readings when clocks are brought back together (the twins).
          </li>
          <li>
            <strong>&ldquo;Is gravity caused only by mass?&rdquo;</strong> Mass matters most, but energy, motion and pressure count too (B5).
          </li>
          <li>
            <strong>&ldquo;Does acceleration automatically slow a clock?&rdquo;</strong> No single rule says so. Compare whole paths.
          </li>
          <li>
            <strong>&ldquo;Why does spacetime have these rules at all?&rdquo;</strong> The theories explain a great deal and predict precisely, and they have passed tests. They do not explain why the rules are what they are; every explanation ends at some starting principle.
          </li>
        </ol>

        <h4 style={h4}>C4. Try it yourself</h4>
        <p style={pStyle}>
          <strong>A. A moving clock.</strong> A spacecraft moves at 0.6c for 20 seconds by laboratory clocks. How much time does its own clock record?
        </p>
        <Answer>
          &radic;(1 &minus; 0.36) = 0.8, and 20 &times; 0.8 = <strong>{d.exercises.movingClockSeconds.toFixed(0)} seconds</strong>.
        </Answer>
        <p style={{ ...pStyle, marginTop: '0.75rem' }}>
          <strong>B. A higher clock.</strong> A clock 100 m higher gains about {d.height.nanosecondsPerDayAt100m.toFixed(2)} nanoseconds a day (the picture in B2.4). What is the gain at 200 m?
        </p>
        <Answer>
          For small heights the gain is in proportion to the height: 2 &times; {d.height.nanosecondsPerDayAt100m.toFixed(2)} &asymp; <strong>{d.height.nanosecondsPerDayAt200m.toFixed(1)} ns a day</strong> ({d.height.nanosecondsPerDayAt200m.toFixed(2)} with more decimals). (The{' '}
          {d.height.nanosecondsPerDayAt100m.toFixed(2)} is g &times; h &divide; c² &times; 86,400 s = 9.81 &times; 100 &divide; 9 &times; 10¹⁶ &times; 86,400.)
        </Answer>
        <p style={{ ...pStyle, marginTop: '0.75rem' }}>
          <strong>C. Two speeds.</strong> A spacecraft at 0.5c sends a probe forward at 0.5c relative to itself. How fast is the probe in the original frame?
        </p>
        <Answer>
          (0.5c + 0.5c) &divide; (1 + 0.25) = <strong>{d.exercises.twoSpeedsFractionOfC.toFixed(1)}c</strong>, not 1.0c. (At 0.8c and 0.8c it would be 1.6c &divide; 1.64 = {d.exercises.twoFastSpeedsFractionOfC.toFixed(3)}c: never c or more.)
        </Answer>

        {links}
      </div>
    </details>
  )
}
