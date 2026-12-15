import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  LIGHT_TRAVEL_SLIDER_BILLION_YEARS,
  NASA_GN_Z11_PERCENT_OF_PRESENT_AGE,
  PUBLISHED_MOMZ14,
  recordDistanceTodayGrowthFactor,
  recordGalaxyRows,
  recordTravelGainBillionYears,
  threeDistancesForLightTravel,
} from '../physics/observableUniverseExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'
import { LEFT_COLOR, TODAY_COLOR, TRAVEL_COLOR } from './ObservableUniversePictures'

// Cosmology, Experiment 8: "The Observable Universe field guide" (Step 10, 15 December 2026), shown after the tutor's explanation so that it gives away nothing before the learner
// has guessed (CLAUDE.md §12). Draft wording: docs/audit/cosmology/08-fieldguide-draft-wording.md (owner's standing "approve all defaults", 15 December 2026). Every number comes from the
// physics module (CLAUDE.md §9). One NASA picture is shown (NASA's media guidelines, read 15 December 2026, say NASA images are generally not subject to copyright in the United States and
// may be used for educational purposes with NASA acknowledged). NASA's GN-z11 page and NASA's "Ask an Astrophysicist" cosmology page were read as raw text by helpers on 15 December 2026.

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const
const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const captionStyle = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' } as const
const fmt = (n: number, digits = 0) => n.toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: digits })
const bil = (lightYears: number, digits = 1) => fmt(lightYears / 1e9, digits)

function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section style={{ marginTop: '1.5rem', padding: '1rem 1.25rem', border: '1px solid var(--border-color, #ddd)', borderLeft: `6px solid ${GUIDE}`, borderRadius: '8px', fontSize: '0.9375rem' }}>
      <h4 style={{ margin: '0 0 0.75rem', color: GUIDE, fontSize: '1.125rem' }}>
        {n}. {title}
      </h4>
      {children}
    </section>
  )
}

function Label({ kind }: { kind: 'measured' | 'page-numbers' | 'summary' | 'debated' }) {
  const text =
    kind === 'measured'
      ? 'Real measurements and records, as published'
      : kind === 'page-numbers'
        ? 'Figures calculated on this page'
        : kind === 'debated'
          ? 'Still debated, or still open'
          : 'What the sources say, in our words'
  const color = kind === 'measured' ? '#0f766e' : kind === 'page-numbers' ? '#7c3aed' : kind === 'debated' ? '#b45309' : '#0369a1'
  return <p style={{ margin: '0 0 0.75rem', fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '0.04em', textTransform: 'uppercase', color }}>{text}</p>
}

// ---- Section 2: our own picture of three record galaxies ----
const PLOT = { left: 196, right: 700, top: 86, rowH: 92, axisMax: 40 }
const px = (billionLightYears: number) => PLOT.left + (Math.min(billionLightYears, PLOT.axisMax) / PLOT.axisMax) * (PLOT.right - PLOT.left)
const RECORD_NAMES: Record<string, { name: string; note: string }> = {
  previous: { name: 'The earlier record', note: 'redshift 8.68 (NASA, 2016)' },
  gnz11: { name: 'GN-z11', note: 'redshift 11.1 (NASA, 2016)' },
  momz14: { name: 'MoM-z14', note: 'redshift 14.44 (NASA, 2026)' },
}

function RecordPicture() {
  const rows = recordGalaxyRows()
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const axisY = PLOT.top + rows.length * PLOT.rowH + 2
  const ticks = [0, 10, 20, 30, 40]
  return (
    <svg viewBox="0 0 760 440" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img"
      aria-label={`Three record-breaking galaxies, each with three bars in billions of light-years. Blue bar: how far its light travelled, from NASA: ${rows.map((r) => r.nasaTravelBillionYears).join(', ')}. Gold bar: how far away it is today, calculated on this page: ${rows.map((r) => bil(r.model.distanceTodayLightYears)).join(', ')}. Green bar: how far away it was when the light left, calculated on this page: ${rows.map((r) => bil(r.model.distanceWhenLightLeftLightYears)).join(', ')}.`}>
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">Three record galaxies, three distances each</text>
      <text x={16} y={42} fill={muted} fontSize={11}>Blue: how far the light travelled (NASA). Gold and green: today and when the light left (calculated here).</text>
      <text x={16} y={58} fill={muted} fontSize={11}>All on one straight scale, 0 to 40 billion light-years.</text>
      {rows.map((r, i) => {
        const y = PLOT.top + i * PLOT.rowH
        const today = r.model.distanceTodayLightYears / 1e9
        const left = r.model.distanceWhenLightLeftLightYears / 1e9
        return (
          <g key={r.id}>
            <text x={PLOT.left - 10} y={y + 16} fill={text} fontSize={12} fontWeight="bold" textAnchor="end">{RECORD_NAMES[r.id].name}</text>
            <text x={PLOT.left - 10} y={y + 31} fill={muted} fontSize={10} textAnchor="end">{RECORD_NAMES[r.id].note}</text>
            <rect x={PLOT.left} y={y} width={px(r.nasaTravelBillionYears) - PLOT.left} height={18} fill={TRAVEL_COLOR} opacity={0.9} />
            <text x={px(r.nasaTravelBillionYears) + 6} y={y + 13} fill={TRAVEL_COLOR} fontSize={11} fontWeight="bold">{fmt(r.nasaTravelBillionYears, 1)}</text>
            <rect x={PLOT.left} y={y + 22} width={px(today) - PLOT.left} height={18} fill={TODAY_COLOR} opacity={0.9} />
            <text x={px(today) + 6} y={y + 35} fill={TODAY_COLOR} fontSize={11} fontWeight="bold">{fmt(today, 1)}</text>
            <rect x={PLOT.left} y={y + 44} width={px(left) - PLOT.left} height={18} fill={LEFT_COLOR} opacity={0.9} />
            <text x={px(left) + 6} y={y + 57} fill={LEFT_COLOR} fontSize={11} fontWeight="bold">{fmt(left, 1)}</text>
          </g>
        )
      })}
      <line x1={PLOT.left} y1={axisY} x2={PLOT.right} y2={axisY} stroke={muted} />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={px(t)} y1={axisY} x2={px(t)} y2={axisY + 5} stroke={muted} />
          <text x={px(t)} y={axisY + 18} fill={muted} fontSize={10} textAnchor="middle">{t}</text>
        </g>
      ))}
      <text x={(PLOT.left + PLOT.right) / 2} y={axisY + 34} fill={muted} fontSize={11} textAnchor="middle">billions of light-years</text>
      <text x={16} y={axisY + 56} fill={muted} fontSize={11}>The blue bars are NASA’s light-travel times, in billions of years (one light-year per year).</text>
    </svg>
  )
}

function TravelSlider() {
  const { min, max, step, start } = LIGHT_TRAVEL_SLIDER_BILLION_YEARS
  const [travel, setTravel] = useState<number>(start)
  const r = threeDistancesForLightTravel(travel * 1e9)
  return (
    <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
      <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try a light-travel time (trial values)</p>
      <label style={{ display: 'block', marginBottom: '0.5rem' }}>
        The light has been travelling for: <strong>{fmt(travel, 1)} billion years</strong>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={travel}
          onChange={(e) => setTravel(Number(e.target.value))}
          aria-label={`Trial light-travel time in billions of years, from ${min} to ${max}`}
          style={{ display: 'block', width: '100%', maxWidth: '420px' }}
        />
      </label>
      <p style={{ margin: '0 0 0.25rem' }}>
        In this page’s model, a source whose light has travelled <strong>{fmt(travel, 1)} billion years</strong> has a redshift of <strong>{fmt(r.redshift, 2)}</strong>. It is <strong>{bil(r.distanceTodayLightYears)} billion light-years</strong> away today, which is <strong>{fmt(r.todayOverTravelled, 2)} times</strong> the distance the light travelled,
        and it was <strong>{bil(r.distanceWhenLightLeftLightYears, 2)} billion light-years</strong> away when the light left.
      </p>
      <p style={{ ...note, margin: '0.25rem 0 0' }}>
        These are trial values from this page’s model (a Hubble constant of 70, 70 percent dark energy), not a real galaxy. Guess 1 asked about 10 billion years of travel; this lets you try any other. Each one is the same calculation as Part 2’s, found from the travel time instead of the redshift.
      </p>
    </div>
  )
}

// ---- Section 3: the NASA picture ----
function NasaTimelinePicture() {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/cosmology-observable/hubble-gn-z11-universe-timeline-stsci-01evvh3bngj3mxcw7vh19sen86.jpg`}
        alt="A wide black strip headed 'Hubble spectroscopically confirms farthest galaxy to date', running from the Hubble Space Telescope and 'Present day' at the left to a white glow labelled 'Big Bang' at the right. A scale along the top gives redshift 0, 8, 12 and 20; a scale along the bottom gives billions of years ago: 0, 13.0, 13.4, 13.5 and 13.8. Two small circled galaxies are marked: 'Previous record holder' at z = 8.68 and 'Farthest galaxy Hubble has seen' at z = 11.1."
        width={1600}
        height={853}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', width: '760px', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>One strip, two ways to say “how far back”.</strong> NASA’s graphic for the 3 March 2016 announcement of GN-z11. NASA’s description: it “shows a timeline of the universe, stretching from the present day (left) all the way back to the big bang (right)”, with the position of the record-breaking galaxy and “the previous record holder’s position”.
        <br />
        <em>Credit: NASA, ESA, P. Oesch and B. Robertson (University of California, Santa Cruz), and A. Feild (STScI). We used NASA’s picture, resized to 1,600 by 853 pixels, and changed nothing else. The page prints no reuse statement of its own.</em>
        <br />
        <strong>How to read this picture.</strong> <strong>The strip</strong> is an artist’s timeline of the universe. <strong>The left end</strong> is now (the Hubble telescope and “Present day”); <strong>the right end</strong> is the Big Bang, the white glow. <strong>The scale along the top</strong> is redshift, the number from Cosmology 1: 0, 8, 12, 20. <strong>The scale along the bottom</strong> is “billions of years ago”: 0, 13.0, 13.4, 13.5, 13.8. The two scales label the same moments, so you can read one off the other. <strong>The two circled galaxies</strong> are the “previous record holder” (z = 8.68) and the galaxy that was “farthest” when the picture was made, GN-z11 (z = 11.1). <strong>The shaded names along the strip</strong> (“Modern galaxies form”, “Reionization Era”, “First stars?”, “Cosmic Dark Ages”) are NASA’s own names for stretches of history; this page does not use them and does not explain them.
        <br />
        <strong>A worked moment.</strong> Put your finger on redshift 12 along the top. Straight below it the bottom scale reads 13.4: light from redshift 12 left 13.4 billion years ago. Now go to redshift 8: below it is 13.0. Going from redshift 8 to redshift 12 is a big step on the top scale and only 13.4 − 13.0 = 0.4 billion years on the bottom one.
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> how the redshift numbers on the top are spaced against the years on the bottom. <strong>What it means:</strong> as drawn, redshift 8 sits at 13.0 billion years ago and redshift 12 at 13.4, so the top scale is squeezed together near the Big Bang. <strong>Why it matters:</strong> a record that looks like a big jump in redshift can be a small step back in time.
        <br />
        &bull; <strong>Look at</strong> the two circled galaxies. <strong>What it means:</strong> NASA’s text gives 13.2 billion years for the earlier record (redshift 8.68) and 13.4 for GN-z11 (redshift 11.1): 13.4 − 13.2 = 0.2 billion years more. <strong>Why it matters:</strong> that new record in light-travel time was a gain of 0.2 ÷ 13.8, about 1.4 percent of the universe’s history. The page’s three distances are about something else.
        <br />
        &bull; <strong>Look at</strong> what the whole strip is measured in. <strong>What it means:</strong> every number on it is a time: “billions of years ago”, which is the light’s travel time. <strong>Why it matters:</strong> that is only the first of this page’s three distances. A strip like this cannot show how far away the galaxy is today, or was when its light left; section 2 does.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> the redshift of GN-z11, found from Hubble’s spectrum (NASA, 2016). <em>Drawn by NASA:</em> the whole strip, which is an illustration, not a photograph. <em>Calculated here:</em> nothing in the picture; the subtractions in this caption are ours. <em>Out of date:</em> the words “farthest galaxy Hubble has seen” describe 2016; section 4 gives what has happened since.
      </figcaption>
    </figure>
  )
}

const LINKS = [
  { href: 'https://science.nasa.gov/missions/hubble/hubble-team-breaks-cosmic-distance-record/', label: 'NASA Science: “Hubble Team Breaks Cosmic Distance Record” (3 March 2016)', what: 'the announcement of GN-z11: its redshift of 11.1, light that left 13.4 billion years ago and the picture above.' },
]

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '1997', what: 'A question to NASA’s “Ask an Astrophysicist” about the cosmic particle horizon is answered: “Its size certainly grows, but with the age of the Universe, not with the expansion of the Universe.” (The page gives the date the question was sent, not the answer’s.)', src: 'NASA' },
    { when: '2004', what: 'Davis and Lineweaver put the present distance to the particle horizon at “about 46 Glyr” and say galaxies at redshift about 1.8 are crossing our event horizon (tutor points 9 and 10).', src: 'Paper' },
    { when: '2005', what: 'Gott and others give the comoving radius of the oldest light as 14,000 Mpc, about 45.7 billion light-years (tutor point 9).', src: 'Paper' },
    { when: '21 Mar 2013', what: 'ESA and NASA release Planck’s map: the oldest light left about 370,000 to 380,000 years after the Big Bang.', src: 'ESA, NASA' },
    { when: '3 Mar 2016', what: `NASA announces GN-z11 at redshift 11.1: “the farthest galaxy ever seen”, 13.4 billion years in the past, “just 400 million years after the Big Bang”, when the universe was “only ${NASA_GN_Z11_PERCENT_OF_PRESENT_AGE} percent of its present age”.`, src: 'NASA' },
    { when: '2018', what: 'Planck’s final results give the universe’s age as 13.787 billion years and the oldest light’s redshift as 1089.80.', src: 'Planck paper' },
    { when: '30 May 2024', what: 'NASA and ESA report JADES-GS-z14-0 at redshift 14.32, 290 million years after the Big Bang (shown in the introduction’s picture).', src: 'NASA, ESA' },
    { when: '21 May 2025', what: 'NASA’s “How Big is Space?” says the observable universe is “about 92 billion light-years across”.', src: 'NASA' },
    { when: '28 Jan 2026', what: `NASA announces MoM-z14 at redshift ${PUBLISHED_MOMZ14.redshift}, seen 280 million years after the Big Bang, in a paper in the Open Journal of Astrophysics. The page does not call it a record.`, src: 'NASA' },
  ]
  return (
    <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
      <tbody>
        {items.map((t) => (
          <tr key={t.when}>
            <td style={{ ...cell, fontWeight: 'bold', whiteSpace: 'nowrap' }}>{t.when}</td>
            <td style={cell}>{t.what}</td>
            <td style={{ ...cell, color: 'var(--text-muted)' }}>{t.src}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function ObservableUniverseFieldGuide() {
  const rows = recordGalaxyRows()
  const first = rows[0]
  const gn = rows[1]
  const mom = rows[2]
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }} data-testid="observable-field-guide">
      <h3 style={{ marginTop: 0, color: GUIDE }}>The Observable Universe field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You have seen three distances for one source. This guide follows the record-breaking galaxies astronomers have found, asks why a new record in redshift can be only a small step back in time, and sorts popular ideas about “the edge of the universe” into myth, fact and open question. Seven short sections, with
        the sources beside them. Every item is marked as a measurement, a calculation made on this page, or something still open.
      </p>

      <Section n={1} title="Myth, fact or still a mystery?">
        <Label kind="summary" />
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <thead>
            <tr>
              <th style={cell}>Claim</th>
              <th style={cell}>Verdict</th>
              <th style={cell}>In plain words</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={cell}>“The farthest we can see is 13.8 billion light-years.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>NASA says MoM-z14’s light has been travelling “for about 13.5 of the universe’s estimated 13.8 billion years”, and adds that “discussion of physical distances and ‘years ago’ becomes tricky when looking this far”. In this page’s model that galaxy is {bil(mom.model.distanceTodayLightYears)} billion light-years away today (calculated here).</td>
            </tr>
            <tr>
              <td style={cell}>“The edge of what we can see is the edge of space.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>NASA’s Ask an Astrophysicist: “the observable universe may be a fraction of the universe”, and “There could be much more of the Universe out there beyond what we can see.”</td>
            </tr>
            <tr>
              <td style={cell}>“Looking farther means looking further back in time.”</td>
              <td style={cell}><strong>Fact</strong></td>
              <td style={cell}>NASA: “the farther into the distance that we look, the farther back into time that we look.” Light from the Sun is 8 minutes old; light from GN-z11 was 13.4 billion years old on arrival (NASA, 2016).</td>
            </tr>
            <tr>
              <td style={cell}>“We see the same distance in every direction, so we must be at the centre.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>NASA says of the expansion that “our position within the Universe is typical, not special” and that “We are not located at the center of the Universe”. (Our reading: an observer in another galaxy would have a sphere of their own. No page we read says it in those words.)</td>
            </tr>
            <tr>
              <td style={cell}>“The part we can see stays the same size.”</td>
              <td style={cell}><strong>It grows, with a catch</strong></td>
              <td style={cell}>NASA (1997): “Its size certainly grows, but with the age of the Universe.” NASA (2011) adds that because the expansion is speeding up, light from galaxies beyond a certain distance “will never be able to reach us” (tutor point 10).</td>
            </tr>
            <tr>
              <td style={cell}>“With a good enough telescope we could see all the way back to the Big Bang.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>NASA: “‘Recombination’ is a sort of absolute limit for us to see”, because before it “no photon could ‘escape’”. Beyond the oldest light, light cannot show us more.</td>
            </tr>
            <tr>
              <td style={cell}>“The record-holding galaxy will stay the record.”</td>
              <td style={cell}><strong>Records fall</strong></td>
              <td style={cell}>In 2016 NASA called GN-z11 “the farthest galaxy ever seen”, and team member van Dokkum said the record “will likely stand until the launch of the James Webb Space Telescope”. NASA’s 2026 page calls GN-z11 “at the time the most distant ever”.</td>
            </tr>
            <tr>
              <td style={cell}>“Is the whole universe finite or infinite?”</td>
              <td style={cell}><strong>Open</strong></td>
              <td style={cell}>NASA (2025): “we don’t actually know if the universe is finite or infinite.”</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="A new record in redshift, a small step in time">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          Three galaxies, each with three bars: the earlier record NASA’s 2016 page names (redshift 8.68), GN-z11 (11.1) and MoM-z14 (14.44). The blue bar is the light’s journey as NASA gives it. NASA prints no distance in light-years for any of them, so the gold and green bars are this page’s model’s answers (calculated here), the
          same calculation as in Parts 1 and 2. (A daily-life comparison: moving the finish line of a marathon from the 40th kilometre to the 42nd changes the time very little, however much of a “record” the distance sounds like.)
        </p>
        <RecordPicture />
        <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            <li><strong>Each group of three bars</strong> is one galaxy, named on the left with its redshift. All bars share one straight scale along the bottom, in billions of light-years.</li>
            <li><strong>The blue bar</strong> is how far the light travelled: NASA’s light-travel time in billions of years, which is also billions of light-years, since light covers one light-year in a year.</li>
            <li><strong>The gold bar</strong> is how far away the galaxy is today, and <strong>the green bar</strong> is how far away it was when its light left. Both are calculated here, in this page’s model, so they use this page’s 13.47-billion-year universe rather than NASA’s 13.8.</li>
            <li><strong>Redshift</strong> is the number from Cosmology 1: a bigger redshift means light that left earlier.</li>
          </ul>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>A worked moment.</strong> The blue bars grow from {fmt(first.nasaTravelBillionYears, 1)} to {fmt(mom.nasaTravelBillionYears, 1)} billion years: {fmt(mom.nasaTravelBillionYears, 1)} − {fmt(first.nasaTravelBillionYears, 1)} = {fmt(recordTravelGainBillionYears(), 1)} billion years more, even though the redshift went from {first.redshift} to {mom.redshift}. The gold bars grow from {bil(first.model.distanceTodayLightYears)} to {bil(mom.model.distanceTodayLightYears)}: {bil(mom.model.distanceTodayLightYears)} ÷ {bil(first.model.distanceTodayLightYears)} = {fmt(recordDistanceTodayGrowthFactor(), 2)}, about one tenth more.</p>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
          <LookForList
            items={[
              { look: 'The three blue bars, almost the same length.', means: `They are ${fmt(first.nasaTravelBillionYears, 1)}, ${fmt(gn.nasaTravelBillionYears, 1)} and ${fmt(mom.nasaTravelBillionYears, 1)} billion years, only ${fmt(recordTravelGainBillionYears(), 1)} apart.`, matters: 'Each record is a very young galaxy, so each has been travelling for nearly the universe’s whole age, and the age is the ceiling for this bar.' },
              { look: 'The gold bars, much longer than the blue ones.', means: `Today the model puts them at ${bil(first.model.distanceTodayLightYears)}, ${bil(gn.model.distanceTodayLightYears)} and ${bil(mom.model.distanceTodayLightYears)} billion light-years: about ${fmt(mom.model.todayOverTravelled, 1)} times the light’s journey for the last one.`, matters: 'The same stretching you met in Part 1: the light’s journey is only the first of the three distances.' },
              { look: 'The green bars, tiny beside the others.', means: `When their light left, the model puts the galaxies only ${bil(first.model.distanceWhenLightLeftLightYears)}, ${bil(gn.model.distanceWhenLightLeftLightYears)} and ${bil(mom.model.distanceWhenLightLeftLightYears)} billion light-years away, and the last is the closest.`, matters: 'A later record left even earlier and even closer, and then the stretching carried it farther.' },
            ]}
          />
        </div>
        <p style={note}>
          <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> the redshifts and light-travel times (NASA, 2016 for the first two, NASA, 2026 for MoM-z14). <em>Calculated here:</em> every gold and green bar, and the subtractions and ratios. <em>Not claimed:</em> that these three are the only records, or that NASA says any of these distances today. Our model is a little off from the published universe (Part 3, Table 1), so treat the gold and green bars as a good guide, not a measurement.
          NASA’s 400 million and 280 million years after the Big Bang for GN-z11 and MoM-z14 sit close to the model’s {fmt(gn.modelYearsAfterBigBang / 1e6, 0)} and {fmt(mom.modelYearsAfterBigBang / 1e6, 0)} million.
        </p>
        <TravelSlider />
      </Section>

      <Section n={3} title="One strip, two scales: redshift and years ago">
        <Label kind="measured" />
        <p style={paragraph}>
          When the news says a galaxy is “at redshift 11” or “13.4 billion years ago”, these are two labels for the same thing. NASA’s graphic from the day GN-z11 was announced puts both scales on one strip. The strip is from 2016, before Webb, so it stops at GN-z11.
        </p>
        <NasaTimelinePicture />
      </Section>

      <Section n={4} title="A timeline">
        <Label kind="measured" />
        <Timeline />
        <p style={note}>Only dates that appear on a page we read. Tutor points 8 to 11 cover MoM-z14 and the edge in detail; this table does not repeat them.</p>
      </Section>

      <Section n={5} title="How sure are we?">
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <thead>
            <tr>
              <th style={cell}>Finding</th>
              <th style={cell}>How it is known</th>
              <th style={cell}>How sure</th>
            </tr>
          </thead>
          <tbody>
            <tr><td style={cell}>GN-z11 is at redshift 11.1</td><td style={cell}>Hubble’s Wide Field Camera 3 measured it from the galaxy’s spectrum (NASA, 2016)</td><td style={cell}><strong>Measured</strong>; NASA says the team “confirmed” it</td></tr>
            <tr><td style={cell}>MoM-z14 is at redshift 14.44</td><td style={cell}>Webb’s NIRSpec; the paper’s title says “confirmed with JWST” (NASA, 2026)</td><td style={cell}><strong>Measured</strong></td></tr>
            <tr><td style={cell}>“Light travelled for about 13.5 billion years”</td><td style={cell}>NASA’s statement, against an estimated age of 13.8</td><td style={cell}><strong>Reported</strong>; NASA itself says such “years ago” talk “becomes tricky”</td></tr>
            <tr><td style={cell}>The gold and green bars (distance today, distance when the light left)</td><td style={cell}>This page’s simplified model; no published figure</td><td style={cell}><strong>Our calculation</strong>; the model is 1.3 to 2.4 percent below published values for the oldest light</td></tr>
            <tr><td style={cell}>MoM-z14 is the farthest galaxy known</td><td style={cell}>NASA’s page makes no such claim</td><td style={cell}><strong>Not claimed</strong> here</td></tr>
            <tr><td style={cell}>Whether the whole universe is finite or infinite</td><td style={cell}>No source read answers it</td><td style={cell}><strong>Open</strong></td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={6} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>Light-travel times.</strong> NASA’s 13.5 billion years for MoM-z14 uses an age of 13.8 billion; this page’s model has 13.47, so it gives {bil(mom.model.lightTravelYears, 2)}. The blue bars in section 2 are NASA’s, the gold and green are the model’s.</li>
          <li><strong>“Farthest”.</strong> NASA’s 2016 page says GN-z11 is “the farthest galaxy ever seen”; NASA’s 2026 page about MoM-z14 makes no record claim. The 2016 graphic in section 3 is out of date on this point.</li>
          <li><strong>NASA’s Ask an Astrophysicist.</strong> Its answers were written over many years and do not always agree: one says the oldest light began “around 380,000 years after the big bang”, another “about half a million years”; one says the part we can see always grows, another that some light will never reach us. We quote the sentences, not the answers’ dates (the page prints the date each question was sent).</li>
          <li><strong>The era names on NASA’s strip.</strong> “Reionization Era” and “Cosmic Dark Ages” are NASA’s own labels and are not explained here; “First stars?” is NASA’s own question mark.</li>
          <li><strong>Not covered:</strong> how a galaxy’s redshift is measured from its spectrum; how galaxies this early could form (Cosmic Horizons 5); the exact size of the edge, which tutor point 9 weighs; why galaxies of the same redshift look so different. No plain NASA or ESA page was found for what makes a record a record (searched 15 December 2026).</li>
        </ul>
      </Section>

      <Section n={7} title="Going further">
        <p style={paragraph}>One new page, opening in a new tab. (The pages already listed above are not repeated.)</p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          {LINKS.map((link) => (
            <li key={link.href}>
              <ExternalLink href={link.href}>{link.label}</ExternalLink>: {link.what}
            </li>
          ))}
        </ul>
      </Section>

      <p style={{ ...note, marginTop: '1.5rem' }}>
        <strong>Source note.</strong> Read on 15 December 2026 as raw text, by helpers: NASA’s GN-z11 page (3 March 2016), NASA’s MoM-z14 page (28 January 2026; shows “Last Updated Sep 21, 2026”) and NASA’s “Ask an Astrophysicist” cosmology page (“Page Last Updated: Oct 22, 2020”; the questions carry the dates they were sent, from 1996 to 2011, and the quotations are from the answers). NASA’s media guidelines
        (read 15 December 2026) say NASA images “generally are not subject to copyright in the United States”, may be used for educational purposes, and that NASA should be acknowledged. Not read: NASA’s Hubble eXtreme Deep Field pages (the address tried returned “not found”), NASA’s JADES-GS-z13-0 page (not found by search), an ESA/Webb page for JADES-GS-z14-0 (not found), and any ESA or NOIRLab page on the observable universe.
      </p>
    </div>
  )
}
