import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { runInvariantLightSpeedExperiment, tickCurve } from '../physics/invariantLightSpeedExperiment'
import { SPEED_OF_LIGHT_M_PER_S } from '../physics/lightClockExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'
import { MUTED_COLOR, TEXT_COLOR, YOURS_COLOR, svgStyle } from './GravitationalWaveExperiment'

// Relativity of Time and Motion, Experiment 5, added detail, interface part B: "Going further" (links) and the field guide, shown after the
// tutor's explanation. Wording approved by the owner on 2026-12-07 ("approved", all defaults): docs/audit/relativity-of-time-and-motion/
// 05-enrichment-draft-wording.md, sections 4, 6, 8 and 10. Sources read on 2026-12-07 through a summarising fetch tool, so quotations are extracts:
// NIST "Meter" (updated 28 May 2026), AIP "Michelson and Morley's experiment" (© 1996 AIP, undated), NASA Goddard "Ask an Astrophysicist:
// Relativity" (only the first 39,403 characters came through word for word), NASA Goddard's "Imagine the Universe!" dictionary (two lines of the
// "special relativity" entry read), Einstein Online "Elementary Tour, part 4" and "From light clocks to time dilation".
// Picture (downloaded 2026-12-07 and viewed): michelson-morley-1887.jpg, "Michelson morley experiment 1887.jpg" on Wikimedia Commons, author
// "Case Western Reserve University", "circa 1887", source a third-party site (cellularuniverse.org); the Commons page says "in the public domain
// in the United States" and warns that it "might not be in the public domain outside of the United States". 742 x 432 px, unchanged. A weaker licence
// and a low resolution, so the caption says so.
// Our own words, not from a read page: the "Two rules, one dial" graph and its sentences, the 1/299,792,458 s sum, "that is a fact about units".
// Not read: the APS page on the 1887 result (403); the rest of the NASA Goddard Q and A page; Einstein's 1905 paper.
// Every number comes from the physics module (CLAUDE.md §9). Nothing here is white (white is the learner's guess, §14).

const BASE = import.meta.env.BASE_URL
const paragraph: CSSProperties = { marginTop: 0, marginBottom: '0.5rem' }
const small: CSSProperties = { fontSize: '0.8125rem', marginTop: '0.25rem', marginBottom: '0.5rem' }
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }
const IMAGINED_COLOR = '#a78bfa' // violet: the everyday rule, imagined
const ACTUAL_COLOR = '#f59e0b' // amber: light's actual rule (as on the page's bars)
const REST_LINE = '#3b82f6' // blue: the rest clock
const fmt = (n: number) => n.toLocaleString('en-US')

const L = {
  einstein4: <ExternalLink href="https://www.einstein-online.info/en/?p=6559">Einstein Online: “Elementary Tour, part 4: The speed of light”</ExternalLink>,
  einsteinClock: <ExternalLink href="https://www.einstein-online.info/en/spotlight/light-clocks-time-dilation/">Einstein Online: “From light clocks to time dilation”</ExternalLink>,
  nasaQA: <ExternalLink href="https://imagine.gsfc.nasa.gov/ask_astro/relativity.html">NASA Goddard: “Ask an Astrophysicist: Relativity”</ExternalLink>,
  nasaDict: <ExternalLink href="https://imagine.gsfc.nasa.gov/resources/dict_qz.html">NASA Goddard: “Imagine the Universe! Dictionary” (entry “special relativity”)</ExternalLink>,
  aip: <ExternalLink href="https://history.aip.org/exhibits/einstein/ae20.htm">AIP: “Michelson and Morley’s experiment”</ExternalLink>,
  nistMeter: <ExternalLink href="https://www.nist.gov/si-redefinition/meter">NIST: “Meter”</ExternalLink>,
  commonsMM: <ExternalLink href="https://commons.wikimedia.org/wiki/File:Michelson_morley_experiment_1887.jpg">Wikimedia Commons</ExternalLink>,
}

// "Going further": the links after the explanation (draft wording section 4). Each opens in a new tab.
export function LightSpeedGoingFurther() {
  const items: { link: ReactNode; what: string }[] = [
    { link: L.einsteinClock, what: 'the light clock again, with the authors’ own animations (not copied here). It says which rule gives the longer tick.' },
    { link: L.einstein4, what: 'a plain page on light’s constant speed, “independent of the motion of the light source”, with cars on a highway. It also says moving clocks run slower. It names no experiment.' },
    { link: L.nasaQA, what: 'NASA Goddard’s questions and answers on relativity. It states the rule, the result for clocks, and says it has been “verified over and over by experiment”. It is a long page and the later part was not read.' },
    { link: L.nasaDict, what: 'NASA Goddard’s dictionary: the entry for “special relativity” says the speed of light from a uniformly moving source is “always the same”. Only two lines of the entry were read.' },
    { link: L.aip, what: 'the American Institute of Physics on Michelson and Morley’s experiment: what they did, and “No difference could be found.” The year is given only in a picture credit.' },
  ]
  return (
    <div style={{ marginTop: '1.5rem', fontSize: '0.875rem' }}>
      <p style={{ marginTop: 0, marginBottom: '0.25rem' }}>
        <strong>Going further.</strong> Pages from official sources, read on 7 December 2026. Each opens in a new tab. These pages say which rule gives the longer tick, or say that the
        rule has been tested, which is why they come only now. The addition rule, Fizeau&rsquo;s water experiment and the CERN test with light from a fast-moving source are in
        &ldquo;Can speeds simply be added?&rdquo; (Evidence and Imagination), so they are not repeated here; the real tests of clocks are in &ldquo;A moving clock&rdquo;.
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

// ---- Stop 1: "Two rules, one dial". Both ticks against the clock's speed, from the module; a pink slider for the learner's own speed. ----
const G = { width: 600, height: 300, left: 58, right: 580, top: 34, bottom: 252 }
const V_MAX = 0.99
const T_MAX = 8
const gx = (v: number) => G.left + (v / V_MAX) * (G.right - G.left)
const gy = (t: number) => G.bottom - (t / T_MAX) * (G.bottom - G.top)

export function TwoRulesGraph({ velocity }: { velocity: number }) {
  const curve = tickCurve(99)
  const run = runInvariantLightSpeedExperiment(velocity)
  const actualPath = curve.map((p, i) => `${i === 0 ? 'M' : 'L'}${gx(p.velocity).toFixed(1)},${gy(p.actualTick).toFixed(1)}`).join(' ')
  const px = gx(velocity)
  return (
    <svg className="narrow-scroll" width={G.width} height={G.height} viewBox={`0 0 ${G.width} ${G.height}`} style={svgStyle} role="img"
      aria-label={`How long one tick of the moving clock takes against the clock's speed, from 0 to 0.99 of the speed of light. The violet line, the everyday rule (imagined), stays at 1 second. The amber line, light's actual rule, rises from 1 second to about 7.1 seconds at 0.99c. A pink marker at ${velocity}c shows ${run.everydayRule.movingTickDuration.toFixed(3)} seconds under the everyday rule and ${run.actualRule.movingTickDuration.toFixed(3)} under light's actual rule.`}>
      <text x={14} y={20} fill={TEXT_COLOR} fontSize="13" fontWeight="bold">One tick on the lab’s clocks, against the clock’s speed</text>
      <line x1={G.left} y1={G.bottom} x2={G.right} y2={G.bottom} stroke={MUTED_COLOR} />
      <line x1={G.left} y1={G.top} x2={G.left} y2={G.bottom} stroke={MUTED_COLOR} />
      {[0, 2, 4, 6, 8].map((t) => (
        <g key={t}>
          <line x1={G.left - 4} y1={gy(t)} x2={G.right} y2={gy(t)} stroke={MUTED_COLOR} strokeOpacity={0.25} />
          <text x={G.left - 8} y={gy(t) + 4} fill={MUTED_COLOR} fontSize="10" textAnchor="end">{t} s</text>
        </g>
      ))}
      {[0, 0.2, 0.4, 0.6, 0.8, 0.99].map((v) => (
        <g key={v}>
          <line x1={gx(v)} y1={G.bottom} x2={gx(v)} y2={G.bottom + 4} stroke={MUTED_COLOR} />
          <text x={gx(v)} y={G.bottom + 17} fill={MUTED_COLOR} fontSize="10" textAnchor="middle">{v === 0.99 ? '0.99c' : `${v}c`}</text>
        </g>
      ))}
      <text x={(G.left + G.right) / 2} y={G.height - 10} fill={MUTED_COLOR} fontSize="10" textAnchor="middle">the moving clock’s speed (c is the speed of light)</text>
      <line x1={gx(0)} y1={gy(1)} x2={gx(V_MAX)} y2={gy(1)} stroke={REST_LINE} strokeWidth={4} strokeDasharray="8 6" />
      <line x1={gx(0)} y1={gy(1)} x2={gx(V_MAX)} y2={gy(1)} stroke={IMAGINED_COLOR} strokeWidth={2} />
      <path d={actualPath} fill="none" stroke={ACTUAL_COLOR} strokeWidth={3} />
      <text x={G.left + 10} y={gy(3.6)} fill={IMAGINED_COLOR} fontSize="11" fontWeight="bold">IMAGINED: everyday rule, 1 s at every speed</text>
      <text x={G.left + 10} y={gy(3.6) + 13} fill={REST_LINE} fontSize="10">(the rest clock’s tick, 1 s, lies under it)</text>
      <line x1={G.left + 30} y1={gy(3.6) + 19} x2={G.left + 30} y2={gy(1) - 4} stroke={IMAGINED_COLOR} strokeWidth={1} strokeDasharray="3 3" />
      <text x={gx(0.8) - 8} y={gy(3.2)} fill={ACTUAL_COLOR} fontSize="11" fontWeight="bold" textAnchor="end">Light’s actual rule</text>
      <line x1={gx(0.8) - 5} y1={gy(3.2) + 4} x2={gx(0.8)} y2={gy(1.667) - 4} stroke={ACTUAL_COLOR} strokeWidth={1} strokeDasharray="3 3" />
      <line x1={px} y1={gy(0)} x2={px} y2={gy(run.actualRule.movingTickDuration)} stroke={YOURS_COLOR} strokeWidth={1.5} strokeDasharray="4 3" />
      <circle cx={px} cy={gy(run.everydayRule.movingTickDuration)} r={5} fill={YOURS_COLOR} />
      <circle cx={px} cy={gy(run.actualRule.movingTickDuration)} r={5} fill={YOURS_COLOR} />
      <text x={G.left + 10} y={gy(7.5)} fill={YOURS_COLOR} fontSize="11" fontWeight="bold">
        your speed, {velocity}c: {run.actualRule.movingTickDuration.toFixed(3)} s (light’s actual rule), {run.everydayRule.movingTickDuration.toFixed(3)} s (everyday rule)
      </text>
    </svg>
  )
}

export function TwoRulesDial() {
  const [velocity, setVelocity] = useState(0.5)
  const run = runInvariantLightSpeedExperiment(velocity)
  const curve = tickCurve(99)
  const last = curve[curve.length - 1]
  const mid = curve[50]
  return (
    <div>
      <div style={{ padding: '0.75rem 1rem', border: '1px solid #cbd5e1', borderRadius: '8px', backgroundColor: '#ffffff' }}>
        <p style={{ ...small, marginTop: 0 }}>
          <label>
            <strong>Choose the moving clock’s speed:</strong>{' '}
            <input type="range" min={0} max={0.99} step={0.01} value={velocity} onChange={(e) => setVelocity(Number(e.target.value))} aria-label="The moving clock's speed as a fraction of the speed of light" style={{ verticalAlign: 'middle', width: '12rem' }} />{' '}
            <strong>{velocity.toFixed(2)}c</strong>
          </label>
        </p>
        <p style={{ ...paragraph, fontSize: '0.875rem' }}>
          Under the everyday rule (imagined) one tick takes <strong>{run.everydayRule.movingTickDuration.toFixed(3)} s</strong> and the light would go at {run.everydayRule.lightSpeedInLab.toFixed(3)}c. Under light’s actual rule one tick takes{' '}
          <strong>{run.actualRule.movingTickDuration.toFixed(3)} s</strong> and the light goes at {run.actualRule.lightSpeedInLab.toFixed(3)}c.
        </p>
        <p style={{ ...small, marginBottom: 0 }}>
          These are your own numbers. They are a model of one tick of an ideal light clock, and say nothing about a real clock. The pink marker follows your speed; the lines do not move.
        </p>
      </div>
      <figure style={{ margin: '0.75rem 0', padding: 0 }}>
        <TwoRulesGraph velocity={velocity} />
        <figcaption style={captionStyle}>
          <strong>How to read this graph.</strong> It shows how long one tick of the moving clock takes, on the lab’s clocks, for every speed from 0 to 0.99c (c is the speed of light).
          <br />
          &bull; <strong>The violet line</strong> is the everyday rule (<em>imagined</em>): the tick stays at 1 second at every speed. <strong>The amber line</strong> is light’s actual rule. <strong>The blue dashed line</strong> under the violet one is the
          rest clock, 1 second. <strong>The pink dots</strong> are your chosen speed on each line. Along the bottom is the speed; up the side is the tick in seconds.
          <br />
          <strong>A worked moment.</strong> At 0.5c the amber line is at {mid.actualTick.toFixed(3)} s and the violet line at {mid.everydayTick.toFixed(3)} s. At {last.velocity}c the amber line has climbed to {last.actualTick.toFixed(3)} s.
          <br />
          <strong>What to look for:</strong>
          <LookForList
            items={[
              {
                look: 'the amber line near the right-hand edge',
                means: `it bends sharply upward: ${mid.actualTick.toFixed(3)} s at 0.5c but ${last.actualTick.toFixed(3)} s at ${last.velocity}c.`,
                matters: 'the effect is small for slow clocks and grows very quickly as the speed gets close to the speed of light.',
              },
              {
                look: 'the flat violet line',
                means: 'under the everyday rule the tick never changes.',
                matters: 'the gap between the two lines is the whole difference between the two rules, at every speed.',
              },
            ]}
          />
          <strong>Where the real picture comes from.</strong> <em>Calculated here</em> from this page’s light clock (the same model as the three bars). The violet line is <strong>imagined</strong> for the question. Nothing was measured.
        </figcaption>
      </figure>
    </div>
  )
}

function MichelsonMorleyFigure() {
  return (
    <figure style={{ margin: '0.75rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/relativity-invariant-light/michelson-morley-1887.jpg`}
        alt="A grey, low-contrast black-and-white photograph of a large flat stone slab on a round base in a room with brick walls, with small optical parts standing on top of the slab."
        width={742}
        height={432}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 560px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>The apparatus Michelson and Morley used, about 1887.</strong>{' '}
        <em>
          Credit: Case Western Reserve University, circa 1887, via {L.commonsMM}. The Commons page says it is in the public domain in the United States and warns that it might not be elsewhere; its source is a
          third-party website and its details are thin. It is small (742 pixels wide) and was used unchanged.
        </em>
        <br />
        AIP says they “mounted their apparatus on a stone block floating in a pool of mercury” and sent one set of light beams along the Earth’s motion and another across it. The picture appears to show that block, with the
        optics on top (our reading: the Commons page does not say what it shows).
        <br />
        &bull; <strong>Why it is here:</strong> it is the apparatus of the test in the tutor’s point 4.
        <br />
        <strong>Where the real picture comes from.</strong> A <em>photograph</em> of the real apparatus. Nothing in it was calculated or imagined by us; the link between the slab and AIP’s description is our reading.
      </figcaption>
    </figure>
  )
}

export function LightSpeedFieldGuide() {
  const oneMetreNs = (1e9 / SPEED_OF_LIGHT_M_PER_S).toFixed(1)
  return (
    <div style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '2px solid #0066cc', fontSize: '0.875rem', color: '#333', lineHeight: 1.6 }}>
      <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.0625rem', color: '#0066cc' }}>Two rules, one dial: a field guide</h3>
      <p style={paragraph}>
        Optional. Four short stops on how the two rules compare at every speed, on the speed we fixed, on a test that found nothing, and on where this goes next. Like the experiment, these stops keep to a steady speed in a straight line, with no gravity.
      </p>

      <Section n={1} title="Two rules, one dial">
        <p style={paragraph}>Turn the dial to any speed and see both ticks at once, with the whole of both lines drawn behind it.</p>
        <TwoRulesDial />
        <Deeper items={[L.einsteinClock]} />
      </Section>

      <Section n={2} title="A speed we fixed">
        <p style={paragraph}>
          NIST says the metre was redefined in 1983 as “the length of the path traveled by light in a vacuum” in 1/{fmt(SPEED_OF_LIGHT_M_PER_S)} of a second, and that this “locked the speed of light at {fmt(SPEED_OF_LIGHT_M_PER_S)} meters per second”.
          So in one second light goes exactly {fmt(SPEED_OF_LIGHT_M_PER_S)} metres, and one metre takes it about {oneMetreNs} billionths of a second (our own sum: 1 ÷ {fmt(SPEED_OF_LIGHT_M_PER_S)} of a second). That is a fact about measuring units: it does
          not by itself say <em>why</em> nature has this rule.
        </p>
        <Deeper items={[L.nistMeter]} />
      </Section>

      <Section n={3} title="A test that found nothing">
        <p style={paragraph}>
          AIP says that in their experiment “No difference could be found”, and that it was only after lasers that it became easy to show “beyond reasonable doubt that the speed of light is invariable”.
        </p>
        <MichelsonMorleyFigure />
        <Deeper items={[L.aip]} />
      </Section>

      <Section n={4} title="Where this goes next">
        <p style={paragraph}>
          The addition rule and the tests with moving water (Fizeau, 1851) and with light from fast-moving particles (CERN, 1964) are in &ldquo;Can speeds simply be added?&rdquo; (Evidence and Imagination). The next chapter, &ldquo;Does motion change
          length?&rdquo;, turns the clock so that its mirrors lie along the motion.
        </p>
        <Deeper items={[L.nasaQA, L.nasaDict]} />
      </Section>

      <p style={{ ...small, marginTop: '1.5rem', marginBottom: 0 }}>
        <strong>About the sources.</strong> The quotations above were read on 7 December 2026 through a tool that summarises each page, so the wording is close to the pages’ own, not guaranteed word for word. The graph and its sentences, the
        sum about one metre, and the sentence that this is a fact about units are our own words and do not come from a page. The APS page on the 1887 result could not be read, and only part of NASA Goddard’s questions and answers
        and of its dictionary entry was read.
      </p>
    </div>
  )
}
