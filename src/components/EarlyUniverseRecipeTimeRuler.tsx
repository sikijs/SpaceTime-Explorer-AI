import type { CSSProperties } from 'react'
import {
  AGE_OF_UNIVERSE_YEARS,
  FIRST_MINUTES_BRACKET_S,
  OLDEST_LIGHT_YEARS,
  TIME_RULER_TICKS,
  onePartInAgeOfUniverse,
  timeRulerPosition,
  timeRulerSteps,
} from '../physics/earlyUniverseRecipe'
import { CaptionBlock } from './BlackHoleGrowthPictures'

// Evidence and Imagination, Experiment 6: "A ruler for time", a drawing of this page's own in the introduction (docs/audit/evidence-and-imagination/06-draft-wording-intro.md, section 3; owner's "all defaults", 2026-12-06).
// Every position and every number comes from the physics module (CLAUDE.md §9). Cyan is what this page calculates (the unit conversions); nothing is white (CLAUDE.md §14). It draws the first few minutes as a bracket from 1 second to 10 minutes,
// which is this page's own wide reading of "a few", so it does not show the wait that the experiment asks about (CLAUDE.md §12). The 380,000 years is ESA's Planck map caption, the 13.77 billion years is the NASA/WMAP timeline's own label.

const W = 700
const H = 250
const X0 = 30
const X1 = W - 30
const px = (seconds: number) => X0 + timeRulerPosition(seconds) * (X1 - X0)
const svgStyle: CSSProperties = { background: '#0f172a', borderRadius: '6px', maxWidth: 760, display: 'block' }
const spaced = (x: number) => String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ',')

export function TimeRuler() {
  const ticks = TIME_RULER_TICKS
  const bracketA = px(FIRST_MINUTES_BRACKET_S.from)
  const bracketB = px(FIRST_MINUTES_BRACKET_S.to)
  // Labels sit in two rows so the close-together ticks (a minute, an hour, a day) do not run into each other.
  const row = (i: number) => (i % 2 === 0 ? 106 : 130)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={svgStyle} role="img" aria-label="A ruler for time on a squeezed scale, from 1 second at the left to 13.77 billion years at the right, with the first few minutes marked as a bracket at the far left and the oldest light we can see marked far to the right.">
      <text x={X0} y={20} fill="#e2e8f0" fontSize={13} fontWeight="bold">
        A ruler for time (a squeezed scale: each step to the right multiplies the time)
      </text>
      <line x1={X0} y1={86} x2={X1} y2={86} stroke="#94a3b8" strokeWidth={2} />
      {ticks.map((t, i) => (
        <g key={t.id}>
          <line x1={px(t.seconds)} y1={78} x2={px(t.seconds)} y2={94} stroke="#22d3ee" strokeWidth={2} />
          <line x1={px(t.seconds)} y1={94} x2={px(t.seconds)} y2={i >= 5 ? 176 : row(i) - 12} stroke="#475569" strokeWidth={1} strokeDasharray="2 3" />
          <text x={px(t.seconds)} y={row(i)} fill="#67e8f9" fontSize={11} textAnchor={i === 0 ? 'start' : i === ticks.length - 1 ? 'end' : 'middle'}>
            {t.label}
          </text>
        </g>
      ))}
      <path d={`M ${bracketA} 72 L ${bracketA} 62 L ${bracketB} 62 L ${bracketB} 72`} fill="none" stroke="#f59e0b" strokeWidth={2.5} />
      <text x={bracketA} y={52} fill="#fbbf24" fontSize={12} fontWeight="bold">
        The first few minutes: what this page is about
      </text>
      <text x={px(ticks[5].seconds)} y={192} fill="#67e8f9" fontSize={11} textAnchor="middle">
        the oldest light we can see (the map above)
      </text>
      <text x={px(ticks[6].seconds)} y={192} fill="#67e8f9" fontSize={11} textAnchor="end">
        today
      </text>
      <text x={X0} y={226} fill="#94a3b8" fontSize={11}>
        Cyan is calculated here. The bracket, 1 second to 10 minutes, is this page’s own wide reading of “a few”.
      </text>
    </svg>
  )
}

export function timeRulerCaption() {
  const steps = timeRulerSteps()
  const oneIn = onePartInAgeOfUniverse(FIRST_MINUTES_BRACKET_S.to)
  return (
    <CaptionBlock
      title="the ruler for time"
      intro={
        <>
          This ruler is there to give the numbers in the timeline above a size you can feel. It is drawn on a squeezed scale, because on an ordinary ruler one second and 13.77 billion years could never fit on the same page. On this scale, each step to the right <em>multiplies</em> the time by a fixed
          amount, instead of adding to it.
        </>
      }
      bullets={[
        <>
          <strong>The cyan ticks and labels</strong> are lengths of time: 1 second, 1 minute, 1 hour, 1 day, 1 year, 380,000 years and 13.77 billion years. A year is 365.25 days here, which is how astronomers count it.
        </>,
        <>
          <strong>The distance from one tick to the next</strong> is not the same, because the time is multiplied each time: by {steps[0]} (seconds in a minute), {steps[1]}, {steps[2]}, {steps[3]}, about {spaced(steps[4])} (the years between one year and the oldest light), and then about {spaced(steps[5])} to today.
        </>,
        <>
          <strong>The amber bracket</strong> marks “the first few minutes”, from 1 second to 10 minutes. It is what this experiment is about.
        </>,
        <>
          <strong>“The oldest light we can see”</strong> is the glow in the map above, set free about {spaced(OLDEST_LIGHT_YEARS)} years after the start. <strong>“Today”</strong> is the universe’s age, {AGE_OF_UNIVERSE_YEARS / 1e9} billion years.
        </>,
      ]}
      worked={
        <>
          One minute is 60 times as long as 1 second, yet its tick sits only about {(Math.log10(60) / 18).toFixed(2)} of the way along the ruler (the ruler counts how many times you multiply, and 60 is a small multiplication next to the others). The oldest light is {spaced(OLDEST_LIGHT_YEARS)} years, which is about{' '}
          {spaced((OLDEST_LIGHT_YEARS * 365.25 * 24 * 3600) / 1e12)} trillion seconds. Ten minutes, the end of the bracket, is 600 seconds, which is about one part in {Math.round(oneIn / 1e12)} trillion of the 13.77 billion years.
        </>
      }
      lookFor={[
        {
          look: <>The amber bracket at the far left, and how much empty ruler lies between it and the “oldest light” tick.</>,
          means: <>The first few minutes end at 10 minutes, which is about {(Math.log10(600) / 18 * 100).toFixed(0)} percent of the way along this squeezed ruler. The oldest light is about {(Math.log10(380000 * 365.25 * 24 * 3600) / 18 * 100).toFixed(0)} percent of the way. They are a long way apart.</>,
          matters: <>It shows how far apart the two are: the minutes this page is about came long before the glow in the map above was set free, so that map is not a picture of them.</>,
        },
        {
          look: <>The uneven gaps between the cyan ticks: a short gap from 1 minute to 1 hour, a long gap from 1 year to 380,000 years.</>,
          means: <>The gap from 1 minute to 1 hour is a multiplication by {steps[1]}, so it is short. The gap from 1 year to 380,000 years is a multiplication by {spaced(steps[4])}, so it is long. On a squeezed scale, equal distances mean equal multiplications, not equal amounts of time.</>,
          matters: <>It tells you the ruler is not to scale in time. A long step along it can be a huge stretch of time and a short step a small one, which is how one page can hold both a second and the age of the universe.</>,
        },
      ]}
      whereFrom={
        <>
          <strong>Calculated here:</strong> the ticks and the bracket, from the unit conversions in the physics module (60 seconds in a minute, 3,600 in an hour, 86,400 in a day, 365.25 days in a year). <strong>Quoted from the pictures on this page:</strong> the 380,000 years (ESA’s Planck map caption; the NASA timeline says 375,000) and the 13.77 billion years (the NASA/WMAP timeline’s own label).{' '}
          <strong>Measured:</strong> nothing is measured in this drawing. <strong>Imagined for the question:</strong> only the width of the bracket, 10 minutes, which is this page’s own wide reading of “a few”.
        </>
      }
    />
  )
}
