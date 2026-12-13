import type { CSSProperties } from 'react'
import {
  GLOW_RELEASE_TEMPERATURE_K,
  MICROWAVE_TEMPERATURE_K,
  SPEED_LADDER,
  TEMPERATURE_LADDER,
  coolingFactor,
  ladderRatios,
  speedLadderPosition,
  temperatureLadderPosition,
} from '../physics/microwaveDipole'
import { CaptionBlock } from './BlackHoleGrowthPictures'

// Evidence and Imagination, Experiment 7: the introduction's two drawings of this page's own ("A ladder of speeds", "A ladder of temperatures") and one credited picture (COBE in orbit).
// Wording: docs/audit/evidence-and-imagination/07-draft-wording-intro.md (owner's "all defaults", 2026-12-06). Every position and number comes from the physics module (CLAUDE.md §9). Cyan is what this page calculates, grey is quoted
// from another source, amber marks the question the learner is asked, and nothing is white (CLAUDE.md §14). Nothing here says that there is a pattern in the glow, how big it is, or how fast anything moves relative to it (CLAUDE.md §12):
// the "?" box on the speed ladder is deliberately not placed on the ruler.
// Sources, read 2026-12-06: NIST "Kelvin: Introduction" (4.2 K, about 294 K, an old-fashioned bulb's colour temperature about 3,000 K, the Sun's surface about 5,800 K); ESA "Planck and the cosmic microwave background" (set free at around
// 3000 K); the Earth's two speeds are Frontier 11's figures (its module cites NASA's Earth fact sheet, not re-read here). The picture: NASA's Scientific Visualization Studio, "COBE Celebrates 35th Launch Anniversary" (svs.gsfc.nasa.gov/14715,
// read in full); file "COBE Celebrates 35th Launch Anniversary (SVS14715 - COBE satellite diagram no labels).jpg" on Wikimedia Commons, credit "NASA's Scientific Visualization Studio - NASA/GSFC/David Leisawitz, University of Maryland College
// Park", licence Public domain as Commons records it (the NASA page's own reuse terms were not read). A 1280 x 1506 copy, viewed on screen 2026-12-06.

const BASE = import.meta.env.BASE_URL
const svgStyle: CSSProperties = { background: '#0f172a', borderRadius: '6px', maxWidth: 760, display: 'block' }
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }
const W = 700
const X0 = 40
const X1 = W - 40
const n2 = (x: number) => x.toFixed(2)
const spaced = (x: number) => String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ',')

export function SpeedLadder() {
  const px = (v: number) => X0 + speedLadderPosition(v) * (X1 - X0)
  const rows = [78, 112, 146, 78]
  return (
    <svg viewBox={`0 0 ${W} 262`} width="100%" style={svgStyle} role="img" aria-label="A ladder of speeds on a squeezed ruler from 0.01 to 100 kilometres per second: a car, a jet airliner, the Earth turning and the Earth round the Sun, and a dashed box off the ruler for the speed you will be asked to guess.">
      <text x={X0} y={20} fill="#e2e8f0" fontSize={13} fontWeight="bold">
        A ladder of speeds (a squeezed scale: each step to the right multiplies the speed)
      </text>
      <line x1={X0} y1={58} x2={X1} y2={58} stroke="#94a3b8" strokeWidth={2} />
      {[0.01, 0.1, 1, 10, 100].map((v) => (
        <g key={v}>
          <line x1={px(v)} y1={53} x2={px(v)} y2={63} stroke="#475569" />
          <text x={px(v)} y={46} fill="#94a3b8" fontSize={10} textAnchor="middle">
            {v}
          </text>
        </g>
      ))}
      <text x={X1} y={34} fill="#94a3b8" fontSize={10} textAnchor="end">
        km/s
      </text>
      {SPEED_LADDER.map((r, i) => (
        <g key={r.id}>
          <line x1={px(r.speedKmS)} y1={52} x2={px(r.speedKmS)} y2={64} stroke="#22d3ee" strokeWidth={3} />
          <line x1={px(r.speedKmS)} y1={64} x2={px(r.speedKmS)} y2={rows[i] - 11} stroke="#475569" strokeDasharray="2 3" />
          <text x={px(r.speedKmS)} y={rows[i]} fill="#67e8f9" fontSize={11} textAnchor={i === 0 ? 'start' : i === SPEED_LADDER.length - 1 ? 'end' : 'middle'}>
            {r.label}
          </text>
          <text x={px(r.speedKmS)} y={rows[i] + 13} fill="#67e8f9" fontSize={11} fontWeight="bold" textAnchor={i === 0 ? 'start' : i === SPEED_LADDER.length - 1 ? 'end' : 'middle'}>
            {r.speedKmS < 0.1 ? r.speedKmS.toFixed(3) : n2(r.speedKmS)} km/s
          </text>
        </g>
      ))}
      <rect x={X0 + 60} y={188} width={W - 2 * X0 - 120} height={40} rx={6} fill="none" stroke="#f59e0b" strokeWidth={2} strokeDasharray="6 4" />
      <text x={W / 2} y={205} fill="#fbbf24" fontSize={12} fontWeight="bold" textAnchor="middle">
        ? Where would the Solar System, relative to the glow, go?
      </text>
      <text x={W / 2} y={221} fill="#fbbf24" fontSize={11} textAnchor="middle">
        That is Prediction 2. It has no place on the ruler on purpose.
      </text>
      <text x={X0} y={252} fill="#94a3b8" fontSize={11}>
        Cyan is calculated here (km/h to km/s, and the Earth’s two speeds).
      </text>
    </svg>
  )
}

export function speedLadderCaption() {
  const r = ladderRatios()
  const orbit = SPEED_LADDER.find((x) => x.id === 'orbit')!.speedKmS
  const spin = SPEED_LADDER.find((x) => x.id === 'spin')!.speedKmS
  const jet = SPEED_LADDER.find((x) => x.id === 'jet')!.speedKmS
  return (
    <CaptionBlock
      title="the ladder of speeds"
      intro={
        <>
          It lines up some speeds you may know, on a squeezed ruler where each step to the right is a multiplication, so that a car and the Earth can sit on the same page.
        </>
      }
      bullets={[
        <>
          <strong>Each cyan rung</strong> is a speed in kilometres per second (km/s): a car on a motorway at 110 km/h is {SPEED_LADDER[0].speedKmS.toFixed(3)} km/s; a jet airliner at 900 km/h is {n2(jet)} km/s; the Earth’s turning at the equator is {n2(spin)} km/s; and the Earth’s trip round the Sun is {n2(orbit)} km/s.
        </>,
        <>
          <strong>The dashed amber box</strong> has no place on the ruler on purpose. It is the speed you will be asked to guess.
        </>,
      ]}
      worked={
        <>
          900 km/h ÷ 3,600 seconds in an hour = {n2(jet)} km/s. The Earth’s trip round the Sun, {n2(orbit)} km/s, is {n2(orbit)} ÷ {n2(jet)} = about {Math.round(r.orbitOverJet)} times that.
        </>
      }
      lookFor={[
        {
          look: <>The Earth’s turning and its trip round the Sun.</>,
          means: <>The Earth’s turning is only about {Math.round(r.spinOverJet)} times a jet’s speed, and its trip round the Sun is about {Math.round(r.orbitOverSpin)} times faster than its turning.</>,
          matters: <>Even the speeds you already live with differ by a very large factor, so a guess about a speed in space is best made on a scale of multiplications, as Prediction 2’s buttons are.</>,
        },
        {
          look: <>The dashed box.</>,
          means: <>No speed has been placed for it.</>,
          matters: <>Nothing here tells you where it goes, and the experiment will draw it later.</>,
        },
      ]}
      whereFrom={
        <>
          <strong>Calculated here:</strong> the conversions from km/h to km/s, and the Earth’s turning speed at the equator, 0.4651 km/s, from NASA’s equatorial radius and sidereal rotation period (2π × 6,378.137 km ÷ 23.9345 hours); the Earth’s orbital speed, 29.78 km/s, is NASA’s (its Earth fact sheet, “mean orbital velocity”, read on 13 December 2026). <strong>Measured:</strong> nothing. <strong>Imagined for the question:</strong> only the dashed box.
        </>
      }
    />
  )
}

export function TemperatureLadder() {
  const px = (k: number) => X0 + temperatureLadderPosition(k) * (X1 - X0)
  const order = TEMPERATURE_LADDER.map((r) => r)
  // Two rows of labels so close rungs (the two at 3,000 K, the Sun) do not run into each other.
  const labelY: Record<string, number> = { 'glow-today': 108, mercury: 138, room: 108, 'glow-released': 138, bulb: 170, sun: 108 }
  const anchor: Record<string, 'start' | 'middle' | 'end'> = { 'glow-today': 'start', mercury: 'start', room: 'middle', 'glow-released': 'end', bulb: 'end', sun: 'end' }
  return (
    <svg viewBox={`0 0 ${W} 245`} width="100%" style={svgStyle} role="img" aria-label="A ladder of temperatures on a squeezed ruler from 1 kelvin to 10,000 kelvin, with the glow today at about 2.7 kelvin, mercury losing its electrical resistance at 4.2, room temperature at about 294, the glow when it was set free and an old-fashioned bulb at about 3,000, and the Sun's surface at about 5,800.">
      <text x={X0} y={20} fill="#e2e8f0" fontSize={13} fontWeight="bold">
        A ladder of temperatures (a squeezed scale: each step to the right multiplies the temperature)
      </text>
      <line x1={X0} y1={64} x2={X1} y2={64} stroke="#94a3b8" strokeWidth={2} />
      {[1, 10, 100, 1000, 10000].map((k) => (
        <g key={k}>
          <line x1={px(k)} y1={59} x2={px(k)} y2={69} stroke="#475569" />
          <text x={px(k)} y={52} fill="#94a3b8" fontSize={10} textAnchor="middle">
            {spaced(k)}
          </text>
        </g>
      ))}
      <text x={X1} y={36} fill="#94a3b8" fontSize={10} textAnchor="end">
        kelvin (K)
      </text>
      {order.map((r) => (
        <g key={r.id}>
          <line x1={px(r.kelvin)} y1={58} x2={px(r.kelvin)} y2={70} stroke={r.glow ? '#22d3ee' : '#94a3b8'} strokeWidth={3} />
          <line x1={px(r.kelvin)} y1={70} x2={px(r.kelvin)} y2={labelY[r.id] - 11} stroke="#475569" strokeDasharray="2 3" />
          <text x={px(r.kelvin)} y={labelY[r.id]} fill={r.glow ? '#67e8f9' : '#cbd5e1'} fontSize={11} textAnchor={anchor[r.id]}>
            {r.label}
          </text>
          <text x={px(r.kelvin)} y={labelY[r.id] + 13} fill={r.glow ? '#67e8f9' : '#cbd5e1'} fontSize={11} fontWeight="bold" textAnchor={anchor[r.id]}>
            {r.id === 'glow-today' ? MICROWAVE_TEMPERATURE_K : r.kelvin < 10 ? `${r.kelvin}` : `about ${spaced(r.kelvin)}`} K
          </text>
        </g>
      ))}
      <text x={X0} y={214} fill="#94a3b8" fontSize={11}>
        0 K, the coldest possible, is off the ruler (a squeezed scale cannot show zero).
      </text>
      <text x={X0} y={232} fill="#94a3b8" fontSize={11}>
        Cyan is the glow. Grey is quoted from NIST. The glow’s 3,000 K is from ESA.
      </text>
    </svg>
  )
}

export function temperatureLadderCaption() {
  const factor = Math.round(coolingFactor() / 100) * 100 // 1,100.7 to the nearest hundred, said as "about"
  return (
    <CaptionBlock
      title="the ladder of temperatures"
      intro={
        <>
          It lines up some temperatures on a squeezed ruler, where each step to the right multiplies the temperature, in kelvin (K).
        </>
      }
      bullets={[
        <>
          <strong>The two cyan rungs</strong> are the glow today ({MICROWAVE_TEMPERATURE_K} K) and the glow when it was set free (about {spaced(GLOW_RELEASE_TEMPERATURE_K)} K, from ESA).
        </>,
        <>
          <strong>The grey rungs</strong> are things you may know: a metal, mercury, at the temperature where it loses all electrical resistance (4.2 K), a room (about 294 K), an old-fashioned light bulb by its colour temperature (about 3,000 K) and the Sun’s surface (about 5,800 K). All the grey values are NIST’s.
        </>,
      ]}
      worked={
        <>
          From {spaced(GLOW_RELEASE_TEMPERATURE_K)} K down to {MICROWAVE_TEMPERATURE_K} K is {spaced(GLOW_RELEASE_TEMPERATURE_K)} ÷ {MICROWAVE_TEMPERATURE_K} = about {spaced(factor)} times colder.
        </>
      }
      lookFor={[
        {
          look: <>How close the glow today sits to the left end of the ruler.</>,
          means: <>At {MICROWAVE_TEMPERATURE_K} K it is colder than the 4.2 K at which mercury loses all its electrical resistance.</>,
          matters: <>This is why the glow is so hard to measure: almost anything warm near the detector is far hotter than the glow itself.</>,
        },
        {
          look: <>The two rungs at about 3,000 K.</>,
          means: <>The glow started with a temperature about equal to an old-fashioned bulb’s colour temperature.</>,
          matters: <>The same light that began about as hot as a bulb’s glow is now this cold, because the universe has grown about {spaced(factor)} times.</>,
        },
      ]}
      whereFrom={
        <>
          <strong>Calculated here:</strong> the positions on the squeezed ruler, and the “{spaced(factor)} times”. <strong>Quoted:</strong> the grey values from NIST, the 3,000 K from ESA, and the {MICROWAVE_TEMPERATURE_K} K from this page’s own average (Fixsen 2009, linked after the run). <strong>Measured:</strong> nothing is measured in this drawing. <strong>Imagined for the question:</strong> nothing.
        </>
      }
    />
  )
}

export function CobeSpacecraftFigure() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/evidence-microwave-dipole/cobe-spacecraft.jpg`}
        alt="An artist's picture of a satellite in orbit above the blue Earth: a large silver cone on top, a black-and-white striped body, and six flat panels spread out on either side."
        width={1280}
        height={1506}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 420px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>An artist’s picture of COBE in orbit.</strong>{' '}
        <em>
          Credit: NASA’s Goddard Space Flight Center (as NASA’s page credits it); Wikimedia Commons lists the artist as NASA’s Scientific Visualization Studio, NASA/GSFC/David Leisawitz, University of Maryland College Park, and Francis Reddy. Licence: public domain, as Wikimedia Commons records it; NASA’s media guidelines (read on 13 December 2026) say NASA material is generally not subject to copyright in the United States, with NASA acknowledged. Source: NASA SVS, “COBE Celebrates 35th Launch Anniversary” (14715); file “COBE Celebrates 35th Launch Anniversary (SVS14715 – COBE satellite diagram no labels)” on Wikimedia Commons. A smaller copy, with no other change.
        </em>
        <br />
        <strong>How to read this picture.</strong> This is an artist’s concept, not a photograph, of the COBE satellite in orbit, with the Earth below. <strong>The big silver cone</strong> at the top is the shield NASA describes; the instruments sit inside it. <strong>The flat panels</strong> on either side look like solar panels; this is this page’s reading, not NASA’s caption.{' '}
        <strong>Look at:</strong> how much of the satellite is shield. <strong>What it means:</strong> most of what you see exists to keep the detectors cold and quiet. <strong>Why it matters:</strong> measuring a glow just above absolute zero takes more than a good detector; it takes keeping everything else out of the way. <strong>Where the real picture comes from:</strong> an artist’s concept by NASA (<em>imagined</em>); <em>measured:</em> nothing; <em>calculated here:</em> nothing.
      </figcaption>
    </figure>
  )
}
