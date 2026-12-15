import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  COUNT_AXIS,
  RACE_AXIS_YEARS,
  RACE_EVENTS,
  SUPERNOVA_COUNTS,
  averageUncertaintyShare,
  countFraction,
  raceFraction,
  raceYearsBetween,
  romanToEarlyCountRatio,
} from '../physics/darkEnergyExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Cosmology, Experiment 5: "The Dark Energy field guide" (Step 10, 15 December 2026), shown after the tutor's explanation so that it gives away nothing before the learner has
// guessed (CLAUDE.md §12). Draft wording: docs/audit/cosmology/05-fieldguide-draft-wording.md (owner's standing "approve all defaults", 15 December 2026). Every number comes from the
// physics module (CLAUDE.md §9). Two NASA pictures are shown (Roman's artist concept and its Abell 3128 deep field; NASA's media guidelines, read 15 December 2026, say NASA images are
// generally not subject to copyright in the United States and may be used for educational purposes with NASA acknowledged). The Royal Swedish Academy, Berkeley Lab and NASA pages
// were read as raw text by helpers.

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const
const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const captionStyle = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' } as const
const fmt = (n: number, digits = 0) => n.toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: digits })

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

// ---- Section 2: our own timeline of the race ----
const TL = { left: 50, right: 710, y: 190 }
const tx = (year: number) => TL.left + raceFraction(year) * (TL.right - TL.left)
const EVENT_TEXT: Record<string, { lines: string[]; colour: string; up: boolean }> = {
  scpStart: { lines: ['1988', 'Perlmutter’s team', 'sets to work'], colour: '#2dd4bf', up: true },
  hzStart: { lines: ['end of 1994', 'Schmidt’s team', 'is launched'], colour: '#f59e0b', up: false },
  bothAnnounce: { lines: ['Jan and Feb 1998', 'both teams announce', 'the same result'], colour: '#c084fc', up: true },
  nobel: { lines: ['4 Oct 2011', 'the Nobel Prize in', 'Physics is announced'], colour: '#c084fc', up: false },
  romanFirstImages: { lines: ['7 Dec 2026', 'Roman’s first', 'images are released'], colour: '#38bdf8', up: true },
}

function RacePicture() {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const ticks = [1990, 2000, 2010, 2020, 2030]
  return (
    <svg viewBox="0 0 760 340" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img"
      aria-label={`A timeline from ${RACE_AXIS_YEARS.min} to ${RACE_AXIS_YEARS.max} with five marks: Perlmutter's team sets to work in 1988, Schmidt's team is launched at the end of 1994, both teams announce the same result in January and February 1998, the Nobel Prize is announced in 2011, and Roman's first images are released in December 2026.`}>
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">The race, on one timeline</text>
      <text x={16} y={42} fill={muted} fontSize={11}>A straight scale in years. Teal: Supernova Cosmology Project. Amber: High-z team. Violet: both teams, or the prize.</text>
      <line x1={TL.left} y1={TL.y} x2={TL.right} y2={TL.y} stroke={muted} strokeWidth={2} />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={tx(t)} y1={TL.y - 5} x2={tx(t)} y2={TL.y + 5} stroke={muted} />
          <text x={tx(t)} y={TL.y + 20} fill={muted} fontSize={10} textAnchor="middle">{t}</text>
        </g>
      ))}
      {RACE_EVENTS.map((e) => {
        const t = EVENT_TEXT[e.id]
        const x = tx(e.year)
        const anchor = e.year > 2020 ? 'end' : 'middle'
        const y0 = t.up ? 74 : 258
        return (
          <g key={e.id}>
            <line x1={x} y1={TL.y} x2={x} y2={t.up ? y0 + 36 : y0 - 16} stroke={t.colour} strokeWidth={3} />
            <circle cx={x} cy={TL.y} r={5} fill={t.colour} />
            {t.lines.map((line, i) => (
              <text key={line} x={anchor === 'end' ? x + 4 : x} y={y0 + i * 14} fill={t.colour} fontSize={11} textAnchor={anchor} fontWeight={i === 0 ? 'bold' : 'normal'}>{line}</text>
            ))}
          </g>
        )
      })}
      <line x1={tx(1988)} y1={TL.y - 12} x2={tx(1998)} y2={TL.y - 12} stroke={text} strokeWidth={1.5} />
      <line x1={tx(1988)} y1={TL.y - 16} x2={tx(1988)} y2={TL.y - 8} stroke={text} strokeWidth={1.5} />
      <line x1={tx(1998)} y1={TL.y - 16} x2={tx(1998)} y2={TL.y - 8} stroke={text} strokeWidth={1.5} />
      <text x={tx(1993)} y={TL.y - 18} fill={text} fontSize={11} textAnchor="middle">{raceYearsBetween('scpStart', 'bothAnnounce')} years, 1988 to 1998</text>
      <text x={16} y={326} fill={muted} fontSize={11}>The years are taken from the sources; the 1994 mark is “the end of 1994”. Calculated here: the gaps between marks.</text>
    </svg>
  )
}

// ---- Section 3: the two NASA pictures ----
function RomanPictures() {
  return (
    <div>
      <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
        <img
          src={`${BASE}images/cosmology-darkenergy/roman-spacecraft-beauty-pass-2026.jpg`}
          alt="An artist's picture of the Nancy Grace Roman Space Telescope: a dark grey, boxy spacecraft with a wide round opening at one end and large flat panels, floating in front of a purple glowing web of cosmic structure with small galaxies scattered through it."
          width={1400}
          height={787}
          loading="lazy"
          decoding="async"
          style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px' }}
        />
        <figcaption style={captionStyle}>
          <strong>The telescope built to carry on the search.</strong> NASA’s Nancy Grace Roman Space Telescope, shown in a NASA illustration. NASA’s gallery says its primary mirror is 2.4 metres across, and its mission page lists a launch on 30 August 2026 and calls it an “Active Mission”. NASA’s dark-energy page says Roman will use three methods, including Type Ia supernovae, the same kind of exploding star as in this experiment.
          <br />
          <em>Credit: NASA’s Goddard Space Flight Center/Conceptual Image Lab (NASA’s gallery prints this credit beside the picture, which is a NASA illustration). We resized it to 1,400 pixels wide and changed nothing else.</em>
          <br />
          <strong>How to read this picture.</strong> It is an <strong>illustration</strong>, not a photograph: the spacecraft and the purple glowing web behind it are drawn, not observed. The dark panels are sun shields and the round opening is where light enters. The purple web stands for the large-scale pattern of galaxies in the universe (our reading; the page gives no caption).
          <br />
          <strong>What to look for</strong>
          <br />
          &bull; <strong>Look at</strong> the wide opening at the front. <strong>What it means:</strong> it admits light to a 2.4-metre mirror. <strong>Why it matters:</strong> a bigger mirror collects more light, so it can see fainter, more distant supernovae.
          <br />
          &bull; <strong>Look at</strong> the web of purple behind it. <strong>What it means:</strong> the artist is showing the universe’s large-scale structure, which Roman will map. <strong>Why it matters:</strong> NASA says Roman will study dark energy by three methods, one of which is supernovae. (The reading of the web is ours.)
          <br />
          <strong>Where the real picture comes from.</strong> <em>Measured:</em> nothing. <em>Calculated here:</em> nothing. <em>Imagined:</em> everything in the picture; it is an artist’s concept.
        </figcaption>
      </figure>

      <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
        <img
          src={`${BASE}images/cosmology-darkenergy/roman-abell-3128-stsci-01m8yem6dkgdvynzaxyc0f3dbx.jpg`}
          alt="A wide field of thousands of tiny galaxies and a few bright, spiky stars on black. In the middle, a loose crowd of larger, soft white and yellow elliptical galaxies forms a cluster. The picture is a patchwork, with black notches at the top corners and bottom edge."
          width={1400}
          height={948}
          loading="lazy"
          decoding="async"
          style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px' }}
        />
        <figcaption style={captionStyle}>
          <strong>Roman’s first look at a crowd of galaxies.</strong> NASA’s caption says this deep-field image from Roman “centers on Abell 3128”, a galaxy cluster with “a few hundred members located about 800 million light-years away”. Foreground stars “photobomb hundreds of thousands of galaxies”, and the picture captures “a small section of the cosmic web”. It was released on 7 December 2026 and covers 1.1 by 0.8 degrees of sky, 15 million light-years across, in the constellation Horologium.
          <br />
          <em>Credit: Image: NASA, Caltech/IPAC, STScI; Image Processing: Robert Hurt (Caltech/IPAC), Alyssa Pagan (STScI), Joseph DePasquale (STScI), Dario Fadda (STScI), Vihang Mehta (Caltech/IPAC), Maxime Rizzo (NASA-GSFC). We resized NASA’s 2,000-pixel version to 1,400 pixels wide and changed nothing else.</em>
          <br />
          <strong>How to read this picture.</strong> The large, soft white and yellow blobs near the middle are the biggest galaxies of the cluster. The thousands of tiny specks everywhere are other galaxies, mostly much farther away. The bright spiky dots are stars of our own galaxy, in front. The black notches are where the patchwork has no data (our observation; the caption does not mention them).
          <br />
          <strong>What to look for</strong>
          <br />
          &bull; <strong>Look at</strong> the tiny specks between the big galaxies. <strong>What it means:</strong> NASA counts “hundreds of thousands of galaxies” in this one picture. <strong>Why it matters:</strong> a telescope that sees so many galaxies at once can also catch the rare supernova that flares in one of them.
          <br />
          &bull; <strong>Look at</strong> how much sky one picture covers. <strong>What it means:</strong> 15 million light-years across, from one pointing. <strong>Why it matters:</strong> NASA says Roman’s sweeping surveys will find “tens of thousands” of exploding stars, and a wide view is how a survey covers so much sky.
          <br />
          <strong>Where the real picture comes from.</strong> <em>Measured:</em> a real observation by Roman on 26 and 27 October 2026, processed by NASA and STScI. <em>Calculated here:</em> nothing. <em>Imagined:</em> nothing. It shows no supernova.
        </figcaption>
      </figure>
    </div>
  )
}

// ---- Section 4: from dozens to tens of thousands ----
const BAR = { left: 330, right: 700, top: 70, rowH: 44 }
function CountPicture() {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const w = BAR.right - BAR.left
  const rows = [
    { label: 'First announcement, Jan 1998', value: SUPERNOVA_COUNTS.scpJanuary1998, colour: '#2dd4bf', suffix: '' },
    { label: 'Analysed by Dec 1998', value: SUPERNOVA_COUNTS.scpAnalysedDecember1998, colour: '#2dd4bf', suffix: '' },
    { label: 'Both teams, as the 2011 prize says', value: SUPERNOVA_COUNTS.bothTeamsNobel, colour: '#c084fc', suffix: 'over ' },
    { label: 'Roman’s planned surveys', value: SUPERNOVA_COUNTS.romanAtLeast, colour: '#38bdf8', suffix: 'tens of thousands, shown as ', inside: true },
  ]
  const ticks = [10, 100, 1_000, 10_000, 100_000]
  const axisY = BAR.top + rows.length * BAR.rowH + 6
  return (
    <svg viewBox="0 0 760 352" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img"
      aria-label={`Four bars on a logarithmic scale, in number of supernovae: ${SUPERNOVA_COUNTS.scpJanuary1998} in the first announcement, ${SUPERNOVA_COUNTS.scpAnalysedDecember1998} analysed by December 1998, over ${SUPERNOVA_COUNTS.bothTeamsNobel} for both teams in the 2011 prize, and tens of thousands, shown as ${fmt(SUPERNOVA_COUNTS.romanAtLeast)}, for Roman's planned surveys.`}>
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">How many exploding stars: then and planned (a logarithmic scale)</text>
      <text x={16} y={42} fill={muted} fontSize={11}>Each step of ten times along the scale is the same width, so 10 to 100 looks the same as 1,000 to 10,000.</text>
      {rows.map((r, i) => {
        const y = BAR.top + i * BAR.rowH
        const len = countFraction(r.value) * w
        return (
          <g key={r.label}>
            <text x={BAR.left - 8} y={y + 20} fill={text} fontSize={11} textAnchor="end">{r.label}</text>
            <rect x={BAR.left} y={y + 4} width={len} height={26} fill={r.colour} opacity={0.85} />
            {'inside' in r && r.inside ? (
              <text x={BAR.left + len - 8} y={y + 22} fill="#0f172a" fontSize={11} fontWeight="bold" textAnchor="end">{r.suffix}{fmt(r.value)}</text>
            ) : (
              <text x={BAR.left + len + 8} y={y + 22} fill={r.colour} fontSize={11} fontWeight="bold">{r.suffix}{fmt(r.value)}</text>
            )}
          </g>
        )
      })}
      <line x1={BAR.left} y1={axisY} x2={BAR.right} y2={axisY} stroke={muted} />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={BAR.left + countFraction(t) * w} y1={axisY} x2={BAR.left + countFraction(t) * w} y2={axisY + 5} stroke={muted} />
          <text x={BAR.left + countFraction(t) * w} y={axisY + 18} fill={muted} fontSize={10} textAnchor="middle">{fmt(t)}</text>
        </g>
      ))}
      <text x={BAR.left + w / 2} y={axisY + 34} fill={muted} fontSize={11} textAnchor="middle">number of supernovae</text>
      <text x={16} y={axisY + 62} fill={text} fontSize={12} fontWeight="bold">Roman’s planned surveys are at least {fmt(romanToEarlyCountRatio())} times the first announcement’s 40 (our division).</text>
      <text x={16} y={axisY + 80} fill={muted} fontSize={11}>The counts are as the sources print them; the sources count different things (see section 7).</text>
    </svg>
  )
}

function CountSlider() {
  const [exponent, setExponent] = useState<number>(Math.log10(SUPERNOVA_COUNTS.scpJanuary1998))
  const count = Math.round(10 ** exponent)
  const share = averageUncertaintyShare(count)
  return (
    <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
      <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try a number of supernovae (trial values)</p>
      <label style={{ display: 'block', marginBottom: '0.5rem' }}>
        Supernovae measured: <strong>{fmt(count)}</strong>
        <input
          type="range"
          min={Math.log10(COUNT_AXIS.min)}
          max={Math.log10(20_000)}
          step={0.01}
          value={exponent}
          onChange={(e) => setExponent(Number(e.target.value))}
          aria-label="Trial number of supernovae, on a logarithmic scale from 10 to 20,000"
          style={{ display: 'block', width: '100%', maxWidth: '420px' }}
        />
      </label>
      <p style={{ margin: '0 0 0.25rem' }}>
        1 ÷ √{fmt(count)} = <strong>{fmt(share * 100, 1)} percent</strong>. The average of {fmt(count)} similar measurements is uncertain by about {fmt(share * 100, 1)} percent of the spread of a single one.
      </p>
      <p style={{ ...note, margin: '0.25rem 0 0' }}>
        These are trial values from a standard rule of statistics (ours, not from a page we read): quadruple the number and the random uncertainty halves. They leave out systematic errors, which the Academy says were a worry: “The potential pitfalls had been numerous”.
      </p>
    </div>
  )
}

const LINKS = [
  { href: 'https://science.nasa.gov/mission/roman-space-telescope/dark-energy', label: 'NASA Science: “Roman and dark energy” (updated 21 August 2026)', what: 'the three ways Roman will study dark energy, “tens of thousands of exploding stars”, and NASA’s own caution that the data “could still go either way”.' },
  { href: 'https://science.nasa.gov/asset/roman/abell-3128/', label: 'NASA Science: Roman’s Abell 3128 image (7 December 2026)', what: 'the picture above in full, with its caption, its credits and downloads, the exposure dates and the colours used.' },
  { href: 'https://science.nasa.gov/mission/roman-space-telescope/', label: 'NASA Science: the Nancy Grace Roman Space Telescope mission page (updated 8 December 2026)', what: 'the telescope’s status, its seven first images and its science goals.' },
]

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '1988', what: 'Saul Perlmutter’s team, the Supernova Cosmology Project, sets to work (Berkeley Lab says the search was begun by Carl Pennypacker and Saul Perlmutter).', src: 'Royal Swedish Academy; Berkeley Lab' },
    { when: 'End of 1994', what: 'Brian Schmidt’s team, the High-z Supernova Search Team, is launched, with Adam Riess playing a crucial role.', src: 'Royal Swedish Academy' },
    { when: '8 Jan 1998', what: 'The Supernova Cosmology Project makes the first public announcement of evidence that the expansion is accelerating, at a press conference sponsored by the American Astronomical Society in Washington, D.C.', src: 'Berkeley Lab (2007)' },
    { when: 'Feb 1998', what: 'At a UCLA symposium the High-z team gives its first presentation of its own results. “It was clear that both groups had reached the same conclusion.”', src: 'Berkeley Lab (2007)' },
    { when: '17 Dec 1998', what: 'Science names the discovery its “Breakthrough of the Year” (Berkeley Lab’s release of that date).', src: 'Berkeley Lab (1998)' },
    { when: '4 Oct 2011', what: 'The Nobel Prize in Physics goes half to Perlmutter and a quarter each to Schmidt and Riess, “for the discovery of the accelerating expansion of the Universe through observations of distant supernovae”.', src: 'Royal Swedish Academy' },
    { when: '7 Dec 2026', what: 'NASA releases the first images from the Nancy Grace Roman Space Telescope, which will study dark energy by three methods, including Type Ia supernovae.', src: 'NASA Science' },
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

export function DarkEnergyFieldGuide() {
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }} data-testid="dark-energy-field-guide">
      <h3 style={{ marginTop: 0, color: GUIDE }}>The Dark Energy field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You have seen how a distant supernova’s dimness can reveal how the universe has been expanding. This guide is the story of the race behind that, and of the new telescope that has just sent back its first pictures: which popular ideas are wrong, how the two rival teams’ paths ran, how a few dozen
        exploding stars grew to tens of thousands, and where the sources disagree. Seven short sections, with the sources beside them. Every item is marked as a measurement, a calculation made on this page, or something still open.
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
              <td style={cell}>“Astronomers expected the expansion to be speeding up.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Berkeley Lab’s 1998 release: “At the time almost everybody assumed that the universe was slowing down, due to gravity acting on the matter in the universe.”</td>
            </tr>
            <tr>
              <td style={cell}>“One team found it and the other copied the result.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Two teams worked separately. Berkeley Lab says the Supernova Cosmology Project announced first, on 8 January 1998, and that the High-z team gave its first presentation in February; “both groups had reached the same conclusion”. Perlmutter: “It’s important to have two competing teams; it keeps us all from fooling ourselves.”</td>
            </tr>
            <tr>
              <td style={cell}>“Einstein called the cosmological constant his biggest blunder, so dark energy cannot be it.”</td>
              <td style={cell}><strong>Not settled</strong></td>
              <td style={cell}>Berkeley Lab says Einstein called it “the biggest blunder of my life”. NASA’s 2006 page says astrophysicists “came to the realization that Einstein may have been right after all”. NASA’s Roman page adds that “there’s enough uncertainty in the data that it could still go either way”.</td>
            </tr>
            <tr>
              <td style={cell}>“Dark energy has been seen directly.”</td>
              <td style={cell}><strong>No</strong></td>
              <td style={cell}>It was found through its effect: the Academy says the two teams found “over 50 distant supernovae whose light was weaker than expected”. Adam Riess, 2006: “we know very little about it, so each clue is precious”.</td>
            </tr>
            <tr>
              <td style={cell}>“We know what dark energy is.”</td>
              <td style={cell}><strong>Still a mystery</strong></td>
              <td style={cell}>The Academy: “what that dark energy is remains an enigma”. NASA’s Roman page: recent results “hint that dark energy may be changing over time in ways we don’t yet understand”.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="The race, on one timeline">
        <Label kind="measured" />
        <p style={paragraph}>
          The Royal Swedish Academy of Sciences says: “The research teams raced to map the Universe by locating the most distant supernovae.” Perlmutter’s team set to work in 1988; Schmidt’s was launched at the end of 1994. The picture puts the key years on one scale, and the gaps between them
          are our subtraction. Perlmutter told Berkeley Lab in 1998: “We worked ten years before we finally got the answers to our questions.”
        </p>
        <RacePicture />
        <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            <li><strong>The line</strong> is time, from {RACE_AXIS_YEARS.min} to {RACE_AXIS_YEARS.max}, on a straight scale: equal gaps are equal numbers of years.</li>
            <li><strong>The teal mark</strong> is Perlmutter’s team starting; <strong>the amber mark</strong> is Schmidt’s team starting; <strong>the violet marks</strong> are the 1998 announcements and the 2011 prize; <strong>the blue mark</strong> is Roman’s first images.</li>
            <li><strong>The labels</strong> sit above or below the line so that they do not collide.</li>
          </ul>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>A worked moment.</strong> 1998 − 1988 = {raceYearsBetween('scpStart', 'bothAnnounce')} years, the “ten years” Perlmutter mentions. 1998 − 1994 = {raceYearsBetween('hzStart', 'bothAnnounce')} years for the second team. 2011 − 1998 = {raceYearsBetween('bothAnnounce', 'nobel')} years from announcement to prize. 2026 − 1998 = {raceYearsBetween('bothAnnounce', 'romanFirstImages')} years from the discovery to Roman’s first pictures.</p>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
          <LookForList
            items={[
              { look: 'The gap between the teal and the amber marks, and the violet mark right after the amber one.', means: `Perlmutter’s team started ${raceYearsBetween('scpStart', 'hzStart')} years before the other (1988 and 1994), yet both announced within weeks of each other in 1998.`, matters: 'Two groups that worked separately reached the same answer, which is what makes the result trustworthy: it is not one team’s mistake.' },
              { look: 'The long stretch from the violet marks to the blue mark.', means: `${raceYearsBetween('bothAnnounce', 'romanFirstImages')} years from the 1998 result to Roman’s first pictures.`, matters: 'A discovery in 1998 is still being followed up with new telescopes in 2026, because what dark energy is remains open.' },
            ]}
          />
        </div>
        <p style={note}>
          <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> the years (Royal Swedish Academy of Sciences, 2011; Berkeley Lab, 1998 and 2007; NASA, 2026). <em>Calculated here:</em> the positions on the scale and the gaps between years. The end-of-1994 and the January and February 1998 marks are shown as 1994 and 1998.
        </p>
      </Section>

      <Section n={3} title="The telescope built to carry on the search">
        <Label kind="measured" />
        <p style={paragraph}>
          NASA’s Nancy Grace Roman Space Telescope is designed, NASA says, to “settle essential questions in the areas of dark energy, exoplanets, and astrophysics”. NASA’s dark-energy page says Roman “will see thousands of exploding stars called supernovae across vast stretches of time and space” and that its surveys “will reveal tens of thousands of exploding stars and hundreds of
          millions of distant galaxies”. It names three methods: Type Ia supernovae (this experiment’s), baryon acoustic oscillations and weak lensing. The page adds that “Roman, Rubin, and Euclid will usher in a new era of dark energy discovery”. NASA released Roman’s first seven images in December 2026.
        </p>
        <RomanPictures />
      </Section>

      <Section n={4} title="From dozens of exploding stars to tens of thousands">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          In 1998 the two teams between them found “over 50” supernovae whose light was weaker than expected, the Academy says. NASA says Roman will find “tens of thousands”. Why does the number matter? (A daily-life comparison: ask 40 people which flavour of ice cream they like and the answer could easily be off by a lot; ask 10,000 and it will be much closer to the truth.) The picture sets the counts side by side, and the slider shows how
          the random uncertainty of an average shrinks as the count grows.
        </p>
        <CountPicture />
        <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            <li><strong>Each bar</strong> is a count of supernovae, on a logarithmic scale: each step of ten times along the bottom is the same width.</li>
            <li><strong>The teal bars</strong> are the Supernova Cosmology Project’s counts: 40 in the January 1998 announcement (a Science report quoted by Berkeley Lab), and “the first 42 out of the more than 80 supernovae it has discovered” analysed by December 1998. <strong>The violet bar</strong> is both teams together in the 2011 prize text. <strong>The blue bar</strong> is Roman’s planned surveys; NASA says “tens of thousands”, which we show as 10,000 (the least that could mean).</li>
          </ul>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>A worked moment.</strong> 10,000 ÷ 40 = {fmt(romanToEarlyCountRatio())}, so Roman’s surveys are at least {fmt(romanToEarlyCountRatio())} times the first announcement’s count.</p>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
          <LookForList
            items={[
              { look: 'The three short bars at the top and the long blue bar at the bottom.', means: `From 40 to at least ${fmt(SUPERNOVA_COUNTS.romanAtLeast)}: at least ${fmt(romanToEarlyCountRatio())} times as many.`, matters: 'The 1998 result rested on a few dozen exploding stars. With tens of thousands, small effects that were hidden in the scatter can start to show, such as whether dark energy changes over time (Cosmic Horizons 2).' },
              { look: 'The two teal bars that are nearly the same length.', means: `40 and 42 are close: the counts depend on which announcement is meant.`, matters: 'Even the “how many” of a famous discovery depends on the source (section 7).' },
            ]}
          />
        </div>
        <p style={note}>
          <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> 40, 42, “more than 80 discovered” (Berkeley Lab), “over 50” (Royal Swedish Academy) and “tens of thousands” (NASA). <em>Calculated here:</em> the bar lengths and the ratio 250. <em>Not claimed:</em> that Roman will find exactly 10,000.
        </p>
        <CountSlider />
      </Section>

      <Section n={5} title="The story, in order">
        <Label kind="measured" />
        <Timeline />
        <p style={{ ...paragraph, marginTop: '0.75rem' }}>
          A detail from Berkeley Lab’s 1998 release shows how the work was done: “Just after a new moon, when the sky is dark, we make images of 50 to 100 patches of sky” (Gerson Goldhaber). Perlmutter called getting telescope time “a chicken and egg problem”. When the two teams’ results matched, he said they “are in remarkably violent agreement”. The Academy says the discovery “came as a complete surprise even to the Laureates themselves”, and that “the scientists found reassurance in the fact that
          both groups had reached the same astonishing conclusion”.
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Measured:</em> the Royal Swedish Academy of Sciences’ 2011 press release, Berkeley Lab’s 1998 release and 2007 anniversary article, and NASA’s Roman pages (raw text, read by helpers on 15 December 2026).
        </p>
      </Section>

      <Section n={6} title="How sure are we?">
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <thead>
            <tr>
              <th style={cell}>Finding</th>
              <th style={cell}>How it is known</th>
              <th style={cell}>How sure</th>
            </tr>
          </thead>
          <tbody>
            <tr><td style={cell}>The expansion is speeding up</td><td style={cell}>Two separate teams, 1998; the 2011 prize; later work</td><td style={cell}><strong>Established</strong></td></tr>
            <tr><td style={cell}>Dark energy makes up about 68 to 70 percent</td><td style={cell}>NASA 68 percent; Berkeley Lab 1998 “as much as 70 percent”; the Academy “about three quarters”</td><td style={cell}><strong>Measured</strong>, but sources round differently (tutor point 10)</td></tr>
            <tr><td style={cell}>The counts of 1998 (40, 42, over 50)</td><td style={cell}>Berkeley Lab and the Academy</td><td style={cell}><strong>Published</strong>, counting different things</td></tr>
            <tr><td style={cell}>What dark energy is</td><td style={cell}>“remains an enigma” (the Academy)</td><td style={cell}><strong>Open</strong></td></tr>
            <tr><td style={cell}>Whether dark energy changes over time</td><td style={cell}>NASA: “could still go either way”</td><td style={cell}><strong>Open</strong> (Cosmic Horizons 2)</td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={7} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>How many supernovae.</strong> Berkeley Lab’s 1998 release says the first 42 of “more than 80” were analysed; its 2007 article quotes a report of “a total of 40” in January 1998; the Academy says “over 50” for both teams together. They count different things at different dates.</li>
          <li><strong>The share of dark energy.</strong> Berkeley Lab 1998: “as much as 70 percent”; the Academy: “about three quarters”; NASA’s Roman page: “about 68%”. This page uses 70 and tutor point 10 discusses the spread.</li>
          <li><strong>When the speed-up began.</strong> NASA’s 2006 Hubble page gives both “about five to six billion years ago” and, in its background list, “around 4 to 5 billion years ago”.</li>
          <li><strong>Who was first.</strong> The Supernova Cosmology Project announced first (8 January 1998); the High-z team presented in February. Both then agreed. The Academy shares the prize between the two teams’ leaders.</li>
          <li><strong>Not covered:</strong> whether dark energy changes (Cosmic Horizons 2); why two ways of measuring the expansion rate disagree (Cosmic Horizons 1); how old the universe is (Cosmology 6); the universe’s fate (Cosmology 10); the Nobel Prize’s own pages (blocked); how the Rubin Observatory will study dark energy beyond NASA’s mention of it (Rubin’s own pages returned nothing); Roman’s launch details (NASA’s page lists 30 August 2026 and shows seven images, and a NASA blog headline says it arrived at its working orbit; we did not read that blog).</li>
        </ul>
      </Section>

      <div style={{ ...note, marginTop: '1.5rem', fontSize: '0.875rem', color: 'inherit' }}>
        <p style={{ margin: '0 0 0.25rem' }}>
          <strong>Going further.</strong> Three pages, each opening in a new tab. (The Academy’s and Berkeley Lab’s pages and NASA’s 2006 page are already listed above and are not repeated.)
        </p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          {LINKS.map((link) => (
            <li key={link.href}>
              <ExternalLink href={link.href}>{link.label}</ExternalLink>: {link.what}
            </li>
          ))}
        </ul>
      </div>

      <p style={{ ...note, marginTop: '1.5rem' }}>
        <strong>Source note.</strong> Read on 15 December 2026 as raw text, by helpers: the Royal Swedish Academy of Sciences’ 2011 press release, Berkeley Lab’s 1998 release and 2007 article, NASA’s Roman mission, dark-energy and gallery pages, NASA’s Abell 3128 and Orion pages (cut off at about 39,400 characters) and NASA’s media guidelines (updated 27 October 2026), which say NASA images “generally are not subject to copyright in the United States”, may be used for educational purposes, and that NASA should be acknowledged.
        Not read: the Nobel Prize’s own pages (403), the Academy’s “Information for the Public” PDF (unreadable), Rubin Observatory’s science pages (empty), the 2004 Hubble farthest-supernova release, and the Roman blog about its arrival.
      </p>
    </div>
  )
}
