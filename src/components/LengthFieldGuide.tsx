import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { REST_LENGTH, contractedLength, lengthFractionAt, speedForLengthFraction } from '../physics/lengthContractionExperiment'
import { SPEED_OF_LIGHT_M_PER_S, speedForTickFactor } from '../physics/lightClockExperiment'
import { ExternalLink } from './TidalEffectExperiment'

// Relativity of Time and Motion, Experiment 6, added detail, interface part B: "Going further" (links) and the field guide, shown after the
// tutor's explanation. Wording approved by the owner on 2026-12-07 ("approved", all defaults): docs/audit/relativity-of-time-and-motion/
// 06-enrichment-draft-wording.md, sections 4, 6, 8 and 10. Sources read on 2026-12-07 through a summarising fetch tool, so quotations are extracts:
// CERN news "Thick-skinned: Using heavy-ion collisions at the LHC, scientists determine the thickness of neutron 'skin' in lead-208 nuclei"
// (Naomi Dinmore, 15 Nov 2023, tag "General public"): "These nuclei are Lorentz-contracted by factors of up to 2500, meaning they are 'squashed' into a
// flat pancake moving at close to the speed of light." BNL newsroom "Imaging Nuclear Shapes by Smashing them to Smithereens" (6 Nov 2024), an image
// caption only: "The incoming uranium nuclei, exaggerated in size, are shown contracted along the beam direction" "illustrating the effects of
// traveling close to the speed of light." Einstein Online "Elementary Tour, part 3: The relativity of space and time" (no author or date).
// Picture (downloaded 2026-12-07 and viewed): star-gold-ion-collision.jpg, "View of gold ions collision.jpg" on Wikimedia Commons, author
// "Brookhaven National Laboratory", 31 January 2012, "Credit: Image courtesy of Brookhaven National Laboratory.", licensed CC BY 2.0 (a credit is
// required), 1226 x 946 px, used unchanged. The Commons page does not say how it was made; calling it a computer-reconstructed event display, not a
// photograph, is our reading of its Commons category ("Digitally reconstructed particle tracks") and its description (a "3-D digital camera").
// Our own words, not from a read page: the "How much shorter?" tool and its sentences, the 0.4 mm and 99.999992 percent sums, "nobody holds a ruler
// to a nucleus". Not read: the NASA crew letter (403), four SLAC PDFs (unreadable scans), BNL's RHIC page (404). This guide claims no direct sighting.
// Every number comes from the physics module (CLAUDE.md §9). Nothing here is white (white is the learner's guess, §14).

const BASE = import.meta.env.BASE_URL
const paragraph: CSSProperties = { marginTop: 0, marginBottom: '0.5rem' }
const small: CSSProperties = { fontSize: '0.8125rem', marginTop: '0.25rem', marginBottom: '0.5rem' }
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }
const fmt = (n: number) => n.toLocaleString('en-US')

const L = {
  einstein3: <ExternalLink href="https://www.einstein-online.info/en/?p=6554">Einstein Online: “Elementary Tour, part 3: The relativity of space and time”</ExternalLink>,
  cern: <ExternalLink href="https://home.cern/news/news/physics/thick-skinned-using-heavy-ion-collisions-lhc-scientists-determine-thickness">CERN: “Thick-skinned: Using heavy-ion collisions at the LHC, scientists determine the thickness of neutron ‘skin’ in lead-208 nuclei”</ExternalLink>,
  bnl: <ExternalLink href="https://www.bnl.gov/newsroom/news.php?a=122119">Brookhaven National Laboratory: “Imaging Nuclear Shapes by Smashing them to Smithereens”</ExternalLink>,
  commons: <ExternalLink href="https://commons.wikimedia.org/wiki/File:View_of_gold_ions_collision.jpg">Wikimedia Commons</ExternalLink>,
  cc: <ExternalLink href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</ExternalLink>,
}

// "Going further": the links after the explanation (draft wording section 4). Each opens in a new tab.
export function LengthGoingFurther() {
  const items: { link: ReactNode; what: string }[] = [
    { link: L.einstein3, what: 'a plain page with no equations that says moving clocks run slower and that a measuring rod whizzing past appears shortened. It names no experiment for the shortening. Its picture is © CERN and is not copied here.' },
    { link: L.cern, what: 'a news page for the general public: lead nuclei at the Large Hadron Collider “are Lorentz-contracted by factors of up to 2500”, “squashed” into a flat pancake. It gives a factor, not a speed. The article is mainly about something else.' },
    { link: L.bnl, what: 'a press release about nuclear shapes. The length point is only in an image caption: its uranium nuclei “are shown contracted along the beam direction”.' },
  ]
  return (
    <div style={{ marginTop: '1.5rem', fontSize: '0.875rem' }}>
      <p style={{ marginTop: 0, marginBottom: '0.25rem' }}>
        <strong>Going further.</strong> Pages from official sources, read on 7 December 2026. Each opens in a new tab. These pages say that moving things are measured shorter, which is why they come only now. The muon&rsquo;s own view
        of its road is in &ldquo;How long does a muon live?&rdquo; (Evidence and Imagination), so it is not repeated here. No plain NASA or ESA page on length contraction was found; a NASA crew letter on it could not be read.
      </p>
      <ul style={{ marginTop: 0, marginBottom: 0, paddingLeft: '1.25rem' }}>
        {items.map((item, i) => (
          <li key={i}>
            {item.link} — {item.what}
          </li>
        ))}
      </ul>
    </div>
  )
}

function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section style={{ marginTop: '1.5rem' }}>
      <h4 style={{ margin: '0 0 0.5rem', fontSize: '1rem' }}>
        {n}. {title}
      </h4>
      {children}
    </section>
  )
}

function Deeper({ items }: { items: ReactNode[] }) {
  return (
    <p style={{ ...small, color: '#475569' }}>
      <strong>Look further:</strong>{' '}
      {items.map((item, i) => (
        <span key={i}>
          {i > 0 && ' · '}
          {item}
        </span>
      ))}
    </p>
  )
}

// A length in metres, in plain units: millimetres, metres or kilometres, to three significant figures.
export function plainLength(metres: number): string {
  const unit = (n: number, one: string, many: string) => `${fmt(n)} ${n === 1 ? one : many}`
  if (metres >= 1000) return unit(parseFloat((metres / 1000).toPrecision(3)), 'kilometre', 'kilometres')
  if (metres >= 1) return unit(parseFloat(metres.toPrecision(3)), 'metre', 'metres')
  if (metres >= 0.0001) return unit(parseFloat((metres * 1000).toPrecision(3)), 'millimetre', 'millimetres')
  return unit(parseFloat((metres * 1e6).toPrecision(3)), 'micrometre', 'micrometres')
}

const RESTS = [
  { id: 'stick', label: '1 metre', metres: 1 },
  { id: 'train', label: '100 metres', metres: 100 },
  { id: 'far', label: '1,000 kilometres', metres: 1_000_000 },
  { id: 'clock', label: 'Half a light-second', metres: REST_LENGTH * SPEED_OF_LIGHT_M_PER_S },
] as const
const HALF = speedForLengthFraction(0.5)
const SPEED_CHOICES = [0.1, 0.5, HALF, 0.99]

// Stop 1's interactive element: how long a moving thing measures from the lab. The size changes the numbers but never the fraction. The learner's own
// choices; nothing here is a measurement of any real object.
export function HowMuchShorter() {
  const [restIndex, setRestIndex] = useState(3)
  const [speedText, setSpeedText] = useState('0.5')
  const rest = RESTS[restIndex]
  const v = speedText.trim() === '' ? NaN : Number(speedText)
  const valid = Number.isFinite(v) && v >= 0 && v < 1
  const moving = valid ? contractedLength(rest.metres, v) : null
  const fraction = valid ? lengthFractionAt(v) : null
  const lost = moving !== null ? rest.metres - moving : null
  const toggle = (active: boolean): CSSProperties => ({ marginRight: '0.5rem', marginBottom: '0.4rem', padding: '0.25rem 0.75rem', fontSize: '0.8125rem', fontWeight: active ? 'bold' : 'normal', outline: active ? '2px solid #be185d' : 'none' })
  return (
    <div style={{ padding: '0.75rem 1rem', border: '1px solid #cbd5e1', borderRadius: '8px', backgroundColor: '#ffffff' }}>
      <p style={{ ...small, marginTop: 0 }}>
        <strong>Choose the length at rest.</strong>{' '}
        {RESTS.map((r, i) => (
          <button key={r.id} type="button" aria-pressed={restIndex === i} className="toggle-button" style={toggle(restIndex === i)} onClick={() => setRestIndex(i)}>
            {r.label}
          </button>
        ))}
      </p>
      <p style={small}>
        <strong>Choose a speed</strong> (a fraction of the speed of light).{' '}
        {SPEED_CHOICES.map((s) => (
          <button key={s} type="button" aria-pressed={valid && v === s} className="toggle-button" style={toggle(valid && v === s)} onClick={() => setSpeedText(s === HALF ? HALF.toFixed(3) : String(s))}>
            {s === HALF ? HALF.toFixed(3) : s}c
          </button>
        ))}{' '}
        <label>
          or type one (0 up to, not including, 1):{' '}
          <input type="number" step="any" min={0} max={0.999999} value={speedText} onChange={(e) => setSpeedText(e.target.value)} aria-label="Speed as a fraction of the speed of light" style={{ width: '6rem' }} />
        </label>
      </p>
      {moving !== null && fraction !== null && lost !== null ? (
        <p style={{ ...paragraph, fontSize: '0.875rem' }}>
          At rest it is <strong>{plainLength(rest.metres)}</strong> long. Moving along its own length at {v}c, the lab measures it as <strong>{plainLength(moving)}</strong>: it keeps <strong>{fraction.toFixed(4)}</strong> of its length and is
          shorter by <strong>{plainLength(lost)}</strong> ({(lost / rest.metres * 100).toPrecision(2)} percent). Choose another length and watch the numbers change but not the fraction.
        </p>
      ) : (
        <p style={{ ...paragraph, fontSize: '0.875rem' }}>Type a speed from 0 up to (but not including) 1, for example 0.5.</p>
      )}
      <p style={{ ...small, marginBottom: 0 }}>
        These are your own numbers. They are for an ideal moving object measured as in this page, and are not a measurement of any real object.
      </p>
    </div>
  )
}

function StarFigure() {
  return (
    <figure style={{ margin: '0.75rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/relativity-length/star-gold-ion-collision.jpg`}
        alt="A round, black picture filled with thousands of thin blue, green and red lines that fan out from a small circle at the centre in every direction, inside a ring of straight edges, with a red star labelled STAR at the lower left and the words Brookhaven National Laboratory at the lower right."
        width={1226}
        height={946}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 560px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>One of the first full-energy collisions between gold ions at the Relativistic Heavy Ion Collider, recorded by the STAR detector.</strong>{' '}
        <em>
          Image courtesy of Brookhaven National Laboratory, via {L.commons} ({L.cc}: a credit is required; the picture is used unchanged, at 1226 pixels wide).
        </em>
        <br />
        The lines are the paths of thousands of particles that came out of the collision, seen end-on.
        <br />
        &bull; <strong>Why it is here:</strong> the gold nuclei in such collisions are described as contracted along the beam (the tutor&rsquo;s point 8). It does <strong>not</strong> show the contraction: it shows what came out of the collision.
        <br />
        <strong>Where the real picture comes from.</strong> A <em>computer picture made from measurements</em> by a particle detector (our reading of how Commons files it). Nothing in it was calculated or imagined by us.
      </figcaption>
    </figure>
  )
}

export function LengthFieldGuide() {
  const factor = 2500
  const speed = speedForTickFactor(factor)
  const kept = lengthFractionAt(speed)
  const millimetres = contractedLength(1, speed) * 1000
  return (
    <div style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '2px solid #0066cc', fontSize: '0.875rem', color: '#333', lineHeight: 1.6 }}>
      <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.0625rem', color: '#0066cc' }}>How much shorter? A field guide</h3>
      <p style={paragraph}>
        Optional. Four short stops on how much shorter a moving thing is for any length and speed, on real machines, on what a factor of {fmt(factor)} means, and on where this goes next. Like the experiment, these stops keep to a steady
        speed in a straight line, with no gravity.
      </p>

      <Section n={1} title="How much shorter?">
        <p style={paragraph}>
          Pick a length at rest and a speed. The length changes the numbers; only the speed decides the fraction that is kept.
        </p>
        <HowMuchShorter />
        <Deeper items={[L.einstein3]} />
      </Section>

      <Section n={2} title="Real machines">
        <p style={paragraph}>
          CERN says that lead nuclei in the Large Hadron Collider “are Lorentz-contracted by factors of up to {fmt(factor)}, meaning they are ‘squashed’ into a flat pancake moving at close to the speed of light”. Brookhaven’s laboratory shows its colliding
          uranium nuclei “contracted along the beam direction”. <strong>A limit worth saying:</strong> nobody holds a ruler to a nucleus. These are descriptions of what physicists work out from what they measure, not a measurement of the shortening by itself.
        </p>
        <StarFigure />
        <Deeper items={[L.cern, L.bnl]} />
      </Section>

      <Section n={3} title={`A factor of ${fmt(factor)}, in numbers`}>
        <p style={paragraph}>
          A factor of {fmt(factor)} means a length shrinks to 1/{fmt(factor)} of itself: {kept.toFixed(4)} of it is kept, which is {millimetres.toPrecision(2)} millimetres for every metre. The speed that gives that factor is about{' '}
          {(speed * 100).toFixed(6)} percent of the speed of light (our own sums, using the rule of this chapter). CERN gives a factor and no speed.
        </p>
      </Section>

      <Section n={4} title="Where this goes next">
        <p style={paragraph}>
          We found the shortening by timing light, because a moving length cannot be measured directly yet. Why not is the next chapter, &ldquo;At the same time&hellip; for whom?&rdquo;. The muon&rsquo;s own view of its road is in &ldquo;How long does a
          muon live?&rdquo; (Evidence and Imagination). How a very fast object looks to a camera is the question of &ldquo;What does a fast cube look like?&rdquo; (Spacetime Geometry).
        </p>
        <Deeper items={[L.einstein3]} />
      </Section>

      <p style={{ ...small, marginTop: '1.5rem', marginBottom: 0 }}>
        <strong>About the sources.</strong> The quotations above were read on 7 December 2026 through a tool that summarises each page, so the wording is close to the pages’ own, not guaranteed word for word. The “How much shorter?” tool and its sentences,
        the sums in stop 3, the sentence that nobody holds a ruler to a nucleus, and the reading of the picture as a computer picture are our own words and do not come from a page. A NASA crew letter on shortening could not be read (it returned an
        error), four SLAC documents were unreadable scans, and a Brookhaven page was not found, so none is used; no direct sighting is claimed.
      </p>
    </div>
  )
}
