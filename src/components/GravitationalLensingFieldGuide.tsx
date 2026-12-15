import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  EARENDEL,
  LENSED_RECORDS,
  WEBB_COWLS,
  ageShareWhenLightLeft,
  ageWhenLightLeftBillionYears,
  cowlsOneIn,
  recordFraction,
  refsdalDaysBetweenSightings,
  strongLensGrowthFactor,
} from '../physics/gravitationalLensingExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Cosmology, Experiment 7: "The Gravitational Lensing field guide" (Step 10, 15 December 2026), shown after the tutor's explanation so that it gives away nothing before the learner has
// guessed (CLAUDE.md §12). Draft wording: docs/audit/cosmology/07-fieldguide-draft-wording.md (owner's standing "approve all defaults", 15 December 2026). Every number comes from the
// physics module (CLAUDE.md §9). Two NASA pictures are shown (NASA's media guidelines, read 15 December 2026, say NASA images are generally not subject to copyright in the United States
// and may be used for educational purposes with NASA acknowledged). The NASA, ESA and ESA/Webb pages were read as raw text by helpers; both pictures were opened and looked at.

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

// ---- Section 2: our own picture of how far back three lenses let us see ----
const PLOT = { left: 190, right: 700, top: 78, rowH: 56 }
const px = (d: number) => PLOT.left + recordFraction(d) * (PLOT.right - PLOT.left)
const NAMES: Record<string, { name: string; note: string }> = {
  euclidRing: { name: 'Euclid’s Einstein ring', note: 'background galaxy' },
  refsdal: { name: 'Supernova Refsdal', note: 'exploded star' },
  earendel: { name: 'Earendel', note: 'single star' },
}

function RecordPicture() {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const axisY = PLOT.top + LENSED_RECORDS.length * PLOT.rowH + 4
  const ticks = [0, 2, 4, 6, 8, 10, 12, 14]
  return (
    <svg viewBox="0 0 760 330" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img"
      aria-label={`Three bars of distance in billions of light-years: the background galaxy behind Euclid's Einstein ring, ${LENSED_RECORDS[0].sourceBillionLightYears}; supernova Refsdal, ${LENSED_RECORDS[1].sourceBillionLightYears}; and the star Earendel, ${LENSED_RECORDS[2].sourceBillionLightYears}. Small amber marks show the nearer lens in front of the first two.`}>
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">Three things a lens let us see, and how far away they are</text>
      <text x={16} y={42} fill={muted} fontSize={11}>Teal bar: the distance of the thing magnified. Amber mark: the lens in front (none given for Earendel).</text>
      {LENSED_RECORDS.map((r, i) => {
        const y = PLOT.top + i * PLOT.rowH
        return (
          <g key={r.id}>
            <text x={PLOT.left - 10} y={y + 14} fill={text} fontSize={12} fontWeight="bold" textAnchor="end">{NAMES[r.id].name}</text>
            <text x={PLOT.left - 10} y={y + 28} fill={muted} fontSize={10} textAnchor="end">{NAMES[r.id].note}</text>
            <rect x={PLOT.left} y={y} width={px(r.sourceBillionLightYears) - PLOT.left} height={26} fill="#2dd4bf" opacity={0.85} />
            <text x={px(r.sourceBillionLightYears) + 8} y={y + 18} fill="#2dd4bf" fontSize={12} fontWeight="bold">{fmt(r.sourceBillionLightYears, 2).replace(/0$/, '')}</text>
            {r.lensBillionLightYears !== null && (
              <g>
                <polygon points={`${px(r.lensBillionLightYears)},${y + 26} ${px(r.lensBillionLightYears) - 6},${y + 38} ${px(r.lensBillionLightYears) + 6},${y + 38}`} fill="#f59e0b" />
                <text x={px(r.lensBillionLightYears) + 10} y={y + 38} fill="#f59e0b" fontSize={10}>lens: {r.lensBillionLightYears === 0.59 ? '0.59' : fmt(r.lensBillionLightYears)}</text>
              </g>
            )}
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
      <text x={(PLOT.left + PLOT.right) / 2} y={axisY + 34} fill={muted} fontSize={11} textAnchor="middle">distance (billions of light-years)</text>
      <text x={16} y={312} fill={muted} fontSize={11}>As each source states them: 4.42 and 0.59 (ESA); 9.3 and “about five” (NASA); 12.9 (NASA, light-travel time).</text>
    </svg>
  )
}

function TravelSlider() {
  const [travel, setTravel] = useState<number>(EARENDEL.travelBillionYears)
  const age = ageWhenLightLeftBillionYears(travel)
  const share = ageShareWhenLightLeft(travel) * 100
  return (
    <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
      <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try a light-travel time (trial values)</p>
      <label style={{ display: 'block', marginBottom: '0.5rem' }}>
        The light has travelled for: <strong>{fmt(travel, 1)} billion years</strong>
        <input
          type="range"
          min={0}
          max={13.8}
          step={0.1}
          value={travel}
          onChange={(e) => setTravel(Number(e.target.value))}
          aria-label="Trial light-travel time in billions of years, from 0 to 13.8"
          style={{ display: 'block', width: '100%', maxWidth: '420px' }}
        />
      </label>
      <p style={{ margin: '0 0 0.25rem' }}>
        13.8 − {fmt(travel, 1)} = <strong>{fmt(age, 1)} billion years</strong>: the universe’s age when that light set out, which is <strong>{fmt(share, 1)} percent</strong> of its age now.
      </p>
      <p style={{ ...note, margin: '0.25rem 0 0' }}>
        These are trial values from a simple subtraction (the universe’s age now, 13.8 billion years, minus the travel time). For Earendel’s 12.9 it gives 6.5 percent; NASA says “only 7 percent”, a figure that goes with its redshift of 6.2.
      </p>
    </div>
  )
}

// ---- Sections 3 and 4: the two NASA pictures ----
function EarendelPicture() {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/lensing/earendel-sunrise-arc-hubble-stsci-01fws4xz7qt98wrwsztg9e86zx.jpg`}
        alt="A tall Hubble picture of a dark field of many small galaxies in white, yellow, orange and blue. In the lower middle a small white box is joined by two lines to a large inset above it. In the inset a thin red curved streak runs from lower left to upper right, and a white arrow points to a faint dot on the streak."
        width={1122}
        height={1400}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', width: '560px', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>The farthest single star ever seen.</strong> NASA’s caption heading: “The Sunrise Arc Galaxy With Lensed Star Earendel”. NASA says the star “is positioned along a ripple in spacetime that gives it extreme magnification”, and that its light “has taken 12.9 billion years to reach Earth”. The whole scene “is viewed through the distorted lens created by a massive galaxy cluster”.
        <br />
        <em>Credit: NASA, ESA, Brian Welch (JHU), Dan Coe (STScI); Image Processing: NASA, ESA, Alyssa Pagan (STScI) (NASA’s release of 30 March 2022). We converted NASA’s 1,604 by 2,000 annotated version to a JPEG 1,122 by 1,400 pixels and changed nothing else. The page prints no reuse statement of its own.</em>
        <br />
        <strong>How to read this picture.</strong> <strong>The large picture</strong> is a Hubble view of a patch of sky crowded with galaxies; the cluster that acts as the lens is among them (our reading). <strong>The small white box</strong> near the bottom marks the patch that is enlarged in <strong>the inset</strong> above. <strong>In the inset</strong>, the thin red curved streak is the “Sunrise Arc”, a distant galaxy stretched into a crescent by the lens; <strong>the white arrow</strong> points to Earendel on that arc. The colours are assigned to different filters by NASA (blue, green and red stand for three bands of light).
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the thin red arc in the inset. <strong>What it means:</strong> one distant galaxy, smeared into a long curve. <strong>Why it matters:</strong> the shape is the lens’s signature: this galaxy is not really a streak, it is its light bent into one.
        <br />
        &bull; <strong>Look at</strong> the faint dot at the arrow’s tip. <strong>What it means:</strong> a single star whose light took 12.9 billion years to arrive. <strong>Why it matters:</strong> NASA says it is visible only because it sits along the line of “most extreme magnification”, a thousandfold or more.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a real Hubble observation. <em>Calculated here:</em> nothing. <em>Added by NASA:</em> the white box, the lines to the inset and the arrow; the inset is an enlargement of the boxed patch.
      </figcaption>
    </figure>
  )
}

function RefsdalPicture() {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/lensing/supernova-refsdal-four-images-hubble-stsci-01evvcf8w50fvwvx0vgdwxv6ed.jpg`}
        alt="A tall Hubble picture of a field of orange and white galaxies and two bright blue-white stars with spikes, labelled Supernova Refsdal and Galaxy Cluster MACS J1149.6+2223. An inset enlarges one galaxy, a bright oval glow, with four yellow dots around it, each marked by a white arrow."
        width={1120}
        height={1400}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', width: '560px', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>One exploding star, four pictures of it.</strong> NASA’s caption: the lens is “producing multiple images of a single distant supernova far behind it”, and the images “are arranged around the galaxy in a cross-shaped pattern called an Einstein Cross”. The galaxy cluster is “located more than 5 billion light-years away”, the supernova “9.3 billion light-years from Earth”, and “The four images were spotted on Nov. 11, 2014.”
        <br />
        <em>Credit: NASA, ESA, S. Rodney (JHU) and the Frontier SN team, T. Treu (UCLA), P. Kelly (UC Berkeley), and the GLASS team, J. Lotz (STScI) and the Frontier Fields team, M. Postman (STScI) and the CLASH team, Z. Levay (STScI). We resized NASA’s 2,400 by 3,000 picture to 1,120 by 1,400 pixels and changed nothing else. The page prints no reuse statement of its own.</em>
        <br />
        <strong>How to read this picture.</strong> <strong>The large picture</strong> is a patch of sky behind the cluster MACS J1149.6+2223, full of galaxies. <strong>The small white box</strong> marks one galaxy, enlarged in <strong>the inset</strong>. <strong>In the inset</strong> the bright oval glow in the middle is that galaxy, and <strong>the four yellow dots</strong> around it, each marked by a white arrow, are four images of the same supernova, named Refsdal. The bright blue-white stars with long spikes are stars of our own galaxy, in front (the spikes are an effect of the telescope; our remark).
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the four yellow dots in a cross around the galaxy. <strong>What it means:</strong> one star, seen four times, because its light reaches us by four different routes round the lensing galaxy (our explanation, the standard one). <strong>Why it matters:</strong> NASA says the cluster’s mass models could predict where another image would appear.
        <br />
        &bull; <strong>Look at</strong> the date in the caption. <strong>What it means:</strong> the four images were spotted on 11 November 2014. <strong>Why it matters:</strong> NASA reports that the supernova made its predicted reappearance on 11 December 2015, {refsdalDaysBetweenSightings()} days later (our subtraction).
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a real Hubble observation combining three months of data. <em>Calculated here:</em> the {refsdalDaysBetweenSightings()} days. <em>Added by NASA:</em> the box, the inset and the arrows.
      </figcaption>
    </figure>
  )
}

const LINKS = [
  { href: 'https://science.nasa.gov/missions/hubble/record-broken-hubble-spots-farthest-star-ever-seen/', label: 'NASA Science: “Record Broken: Hubble Spots Farthest Star Ever Seen” (30 March 2022)', what: 'the discovery of Earendel: its distance, the “caustic” that magnifies it, and the people behind it.' },
  { href: 'https://science.nasa.gov/missions/webb/webb-reveals-colors-of-earendel-most-distant-star-ever-detected/', label: 'NASA Science: “Webb Reveals Colors of Earendel, Most Distant Star Ever Detected” (9 August 2023)', what: 'what Webb added: the star’s type, its brightness and a magnification of at least 4,000.' },
  { href: 'https://science.nasa.gov/missions/hubble/caught-in-the-act-hubble-captures-first-ever-predicted-exploding-star/', label: 'NASA Science: “Caught in the Act: Hubble Captures First-Ever Predicted Exploding Star” (16 December 2015)', what: 'a short page on supernova Refsdal and its predicted return (the longer release it links to could not be read).' },
  { href: 'https://science.nasa.gov/asset/hubble/lensed-star-earendel/', label: 'NASA Science: “Lensed Star Earendel” (the picture above, with its caption)', what: 'the picture in full resolution, with its credit and filters.' },
  { href: 'https://science.nasa.gov/image-detail/hubble-macs-j1149-62223-stsci-01evvcf8w50fvwvx0vgdwxv6ed/', label: 'NASA Science: “Hubble Spots the First Gravitationally Lensed Supernova” (the Refsdal picture, with its caption)', what: 'the four-image picture and its caption.' },
]

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '11 Nov 2014', what: 'Hubble spots four images of supernova Refsdal around a galaxy in the cluster MACS J1149.6+2223, in a cross-shaped pattern called an Einstein Cross.', src: 'NASA' },
    { when: '11 Dec 2015', what: `Refsdal makes its predicted reappearance (${refsdalDaysBetweenSightings()} days after the first sighting). NASA calls it the first-ever predicted exploding star.`, src: 'NASA' },
    { when: '30 Mar 2022', what: 'NASA announces Earendel: its light “has taken 12.9 billion years to reach Earth”, magnified “a thousandfold or more”. Lead author Brian Welch: “We almost didn’t believe it at first.”', src: 'NASA' },
    { when: '9 Aug 2023', what: 'Webb shows Earendel to be a massive B-type star, magnified by a factor of at least 4,000.', src: 'NASA' },
    { when: 'Sep 2023', what: 'During Euclid’s early testing, archive scientist Bruno Altieri sees “a hint of a very special phenomenon”: the Einstein ring round the galaxy NGC 6505.', src: 'ESA' },
    { when: '10 Feb 2025', what: 'ESA announces the ring: the galaxy is around 590 million light-years away, the background galaxy 4.42 billion. Until then “less than 1000 strong lenses were known”; Euclid is “expected to find around 100 000”.', src: 'ESA' },
    { when: '30 Sep 2025', what: 'Webb’s COSMOS-Web survey inspects more than 42,000 galaxies by eye and picks out more than 400 promising lensing candidates.', src: 'ESA/Webb' },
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

export function GravitationalLensingFieldGuide() {
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }} data-testid="lensing-field-guide">
      <h3 style={{ marginTop: 0, color: GUIDE }}>The Gravitational Lensing field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You have weighed a cluster from the ring it makes. This guide is about the other thing a lens can do: act as a natural telescope. It tells the stories of a single star seen from 12.9 billion light-years away and an exploding star that appeared four times and then returned on schedule, and asks which popular ideas
        about lenses are wrong, how rare they are, and where the sources differ. Seven short sections, with the sources beside them. Every item is marked as a measurement, a calculation made on this page, or something still open.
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
              <td style={cell}>“A gravitational lens always makes a neat ring.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>ESA/Webb: “Depending on how perfect the alignment is, the light from the background galaxy can be bent into an arc, a circle or even split into multiple images.” This page’s perfect ring is the special case.</td>
            </tr>
            <tr>
              <td style={cell}>“Lensing only works on galaxies.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>NASA’s Hubble team magnified a single star, Earendel, and a supernova, Refsdal.</td>
            </tr>
            <tr>
              <td style={cell}>“A lensed picture is a faithful photograph.”</td>
              <td style={cell}><strong>No</strong></td>
              <td style={cell}>NASA says Earendel’s home galaxy is “magnified and distorted by gravitational lensing into a long crescent”. The lens stretches and copies what it shows.</td>
            </tr>
            <tr>
              <td style={cell}>“Strong lenses are common.”</td>
              <td style={cell}><strong>Rare, for now</strong></td>
              <td style={cell}>ESA: “Until now, less than 1000 strong lenses were known”, and Euclid is “expected to find around 100 000”: about {fmt(strongLensGrowthFactor())} times as many.</td>
            </tr>
            <tr>
              <td style={cell}>“Lensing tells us what dark matter is made of.”</td>
              <td style={cell}><strong>Where, not what</strong></td>
              <td style={cell}>NASA says Refsdal’s predictions let astronomers “test their models of how mass – especially that of mysterious dark matter – is distributed within this galaxy cluster”. That is where the mass is, not what it is (tutor point 7).</td>
            </tr>
            <tr>
              <td style={cell}>“A lensed supernova is seen once and is gone.”</td>
              <td style={cell}><strong>Not always</strong></td>
              <td style={cell}>Refsdal appeared four times in 2014 and, NASA says, reappeared on 11 December 2015 “as predicted by several different models”.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="How far back a lens lets us see">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          Three lensed discoveries, each on its own bar: the galaxy behind the ring that ESA’s Euclid telescope found, supernova Refsdal, and the star Earendel. Slide the light-travel time below to find out how old the universe was when light that has travelled for that long set out.
          (A daily-life comparison: a letter that took twelve years to reach you was posted twelve years ago; the older the letter, the younger the sender’s world when it left.)
        </p>
        <RecordPicture />
        <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            <li><strong>Each teal bar</strong> reaches out to the distance of one thing a lens magnified, in billions of light-years, on a straight scale from 0 to 14. A longer bar is farther away.</li>
            <li><strong>The amber triangle</strong> on the first two bars marks the lens, the galaxy or cluster in front. It is nearer than the thing it magnifies. NASA’s Earendel pages give no distance for the lens cluster, so none is drawn.</li>
            <li><strong>A light-year</strong> is the distance light travels in a year; “12.9 billion light-years” means light that set out 12.9 billion years ago.</li>
          </ul>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>A worked moment.</strong> The universe is 13.8 billion years old. Light that has travelled for 12.9 billion years set out when it was 13.8 − 12.9 = {fmt(ageWhenLightLeftBillionYears(12.9), 1)} billion years old, {fmt(ageShareWhenLightLeft(12.9) * 100, 1)} percent of its age now. NASA says “only 7 percent”.</p>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
          <LookForList
            items={[
              { look: 'The three bars, getting longer from the Euclid ring to Earendel.', means: 'From 4.42 to 9.3 to 12.9 billion light-years.', matters: 'Each lens opened a view further back in time than a telescope alone would allow.' },
              { look: 'The amber triangles, always well short of the bar’s end.', means: 'The lens is nearer than the thing it magnifies: 0.59 against 4.42, and about 5 against 9.3.', matters: 'A lens has to be in front, between us and what we are looking at.' },
              { look: 'The longest bar, and how little of the universe’s age lies before it.', means: 'Earendel’s light set out when the universe was about 0.9 billion years old.', matters: 'It is a glimpse of a star from the universe’s first few percent: the kind of object the telescope alone could not find.' },
            ]}
          />
        </div>
        <p style={note}>
          <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> the distances (ESA for 4.42 and 0.59; NASA for 9.3, “about five billion years” and 12.9). <em>Calculated here:</em> the bar lengths, 13.8 − 12.9 and the percentages. <em>Not claimed:</em> that all three distances mean exactly the same thing: ESA and NASA give them in light-years as each page does (section 7).
        </p>
        <TravelSlider />
      </Section>

      <Section n={3} title="The farthest single star ever seen">
        <Label kind="measured" />
        <p style={paragraph}>
          In March 2022 NASA’s Hubble team announced Earendel, a name that means “morning star” in Old English, its light having “taken 12.9 billion years to reach Earth”, from when the universe was “only 7 percent of its current age”. NASA says a star at that distance would be impossible to see without the natural magnification of a huge galaxy cluster, and that “Its brightness is magnified a thousandfold or more.” The star sits
          on or very near “a ripple in the fabric of space”, which NASA calls a “caustic”, “analogous to the rippled surface of a swimming pool creating patterns of bright light”. Hubble’s team estimated it to be “at least 50 times the mass of our Sun and millions of times as bright”. In 2023 Webb showed it to be a massive B-type star, “more than twice as hot as our Sun, and about a million times more luminous”, magnified by a factor of “at least 4,000”, and still “a single point of light”, with “hints of a cooler, redder companion star”.
        </p>
        <EarendelPicture />
      </Section>

      <Section n={4} title="A supernova that came back on schedule">
        <Label kind="measured" />
        <p style={paragraph}>
          Supernova Refsdal was first spotted in November 2014 behind the cluster MACS J1149.5+2223. NASA says astronomers “spotted four separate images of the supernova in a rare arrangement known as an Einstein Cross”, and that the light from the cluster “has taken about five billion years to reach us” while the supernova “exploded much earlier, nearly 10 billion years ago”. Different mass models of the cluster, “whose immense gravity is warping the supernova’s light”, were used to predict where and when another image would appear, which let astronomers “test their models of how mass – especially that of mysterious dark matter – is distributed within this galaxy cluster”.
          NASA’s image page records the reappearance on 11 December 2015: {refsdalDaysBetweenSightings()} days after the first sighting, and the first supernova ever predicted.
        </p>
        <RefsdalPicture />
      </Section>

      <Section n={5} title="A timeline">
        <Label kind="measured" />
        <Timeline />
        <p style={note}>Only dates that appear on a page we read. Einstein’s 1936 idea and the first lens, in 1979, are in the tutor’s point 11. The page’s Euclid pictures appear in the introduction and the Bullet Cluster in point 10.</p>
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
            <tr><td style={cell}>Earendel is a star about 12.9 billion light-years away</td><td style={cell}>Hubble 2022; Webb 2023 (a “massive B-type star”)</td><td style={cell}><strong>Reported</strong>; NASA says Hubble “not able to determine if Earendel is a binary star”</td></tr>
            <tr><td style={cell}>Earendel is magnified by at least 1,000 (Hubble) or 4,000 (Webb)</td><td style={cell}>NASA’s two releases</td><td style={cell}><strong>Reported</strong>, as lower limits</td></tr>
            <tr><td style={cell}>Refsdal was predicted to reappear and did</td><td style={cell}>NASA, December 2015</td><td style={cell}><strong>Established</strong> (reported by NASA)</td></tr>
            <tr><td style={cell}>Euclid will find about 100,000 strong lenses</td><td style={cell}>ESA’s expectation</td><td style={cell}><strong>An expectation</strong>, not a count</td></tr>
            <tr><td style={cell}>What dark matter is made of</td><td style={cell}>No source read answers it</td><td style={cell}><strong>Open</strong></td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={7} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>Earendel’s distance.</strong> NASA’s Hubble release says “12.9 billion years” of light travel; its annotated-image caption says “nearly 13 billion light-years”. This guide uses 12.9.</li>
          <li><strong>Earendel’s magnification.</strong> “a thousandfold or more” (Hubble, 2022) against “at least 4,000” (Webb, 2023). The later figure is a lower limit from newer data, not a contradiction.</li>
          <li><strong>The Refsdal cluster’s name and distance.</strong> NASA’s pages write both “MACS J1149.5+2223” and “MACS J1149.6+2223”, and give “about five billion years”, “5 billion light-years” and “more than 5 billion light-years”.</li>
          <li><strong>The distances in section 2.</strong> ESA gives light-years for the ring’s galaxies; NASA gives light-travel time for Earendel and light-years for Refsdal; they are not all the same kind of distance in an expanding universe, so the bars show each source’s figure as printed.</li>
          <li><strong>Not covered:</strong> the longer NASA release on Refsdal (the number of models and the predicted time window; that page could not be read, so those details are left out); how magnification is calculated; microlensing; the time delay between images; why the lens’s mass sets the ring’s size, which is this page’s own topic.</li>
        </ul>
      </Section>

      <div style={{ ...note, marginTop: '1.5rem', fontSize: '0.875rem', color: 'inherit' }}>
        <p style={{ margin: '0 0 0.25rem' }}>
          <strong>Going further.</strong> Five pages, each opening in a new tab. (The pages already listed above are not repeated.) Counts: Webb’s COSMOS-Web survey found “more than {fmt(WEBB_COWLS.candidates)}” candidates among “more than {fmt(WEBB_COWLS.galaxiesInspected)}” galaxies, about 1 in {fmt(cowlsOneIn())}, and ESA’s page on that survey is listed above.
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
        <strong>Source note.</strong> Read on 15 December 2026 as raw text, by helpers: NASA’s Hubble release on Earendel (all 46,973 characters), NASA’s Webb release (its first 39,355 of 48,745 characters), NASA’s short Refsdal page, the two picture pages and Earendel’s asset page, ESA’s Euclid ring page and ESA/Webb’s COSMOS-Web page (both in full), and NASA’s media guidelines (updated 27 October 2026), which say NASA images “generally are not subject to copyright in the United States”, may be used for educational purposes, and that NASA should be acknowledged.
        Not read: the longer NASA release “Hubble Captures First-Ever Predicted Exploding Star” (the fetch of that page was declined, so we use none of its details, such as the number of models); the Refsdal discovery paper; the Webb Earendel page’s credits block.
      </p>
    </div>
  )
}
