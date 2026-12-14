import { useEffect, useState } from 'react'
import { REAL_EVENT_PRESETS, catalogueFacts, eventComparison, louderOutcome, realSignalFacts } from '../physics/gravitationalWaveRealEventsExperiment'
import { DurationCaption, DurationDrawing } from './GravitationalWaveRealEventsPictures'
import { ExternalLink } from './TidalEffectExperiment'
import { GravitationalWaveRealEventsFieldGuide } from './GravitationalWaveRealEventsFieldGuide'
import type { LouderChoice } from '../physics/gravitationalWaveRealEventsExperiment'

type TutorStep = 'observe' | 'compare' | 'conceptual' | 'explained'

interface GravitationalWaveRealEventsTutorProps {
  louderPrediction: LouderChoice
  // "Matched" is computed by the physics module (louderGuessMatches), never typed here (CLAUDE.md §9).
  matched: boolean
  // The comparison needs both events to have run; until then the tutor waits after its first question.
  bothDone: boolean
  onExplained?: () => void
}

const louderLabels: Record<LouderChoice, string> = {
  'black-holes': 'the black holes',
  'neutron-stars': 'the neutron stars',
  same: 'that the two would be the same',
}

const outcomeLabels: Record<LouderChoice, string> = {
  'black-holes': 'the black holes (GW150914)',
  'neutron-stars': 'the neutron stars (GW170817)',
  same: 'neither: they came out the same',
}

// Gravitational Waves, Experiment 4's tutor (Part 4), audited to the newer rules
// (docs/audit/gravitational-waves/04-draft-wording.md, section 8). The prompts point to the white YOUR GUESS mark by name and give
// no verdict; the explanation marks the guess, with every number and the "matched" taken from the physics module (CLAUDE.md §9).
// The wording is the owner's, approved on 2026-11-07 as drafted (CLAUDE.md §28.1).
export function GravitationalWaveRealEventsTutor({ louderPrediction, matched, bothDone, onExplained }: GravitationalWaveRealEventsTutorProps) {
  const [tutorStep, setTutorStep] = useState<TutorStep>('observe')
  const [responseInput, setResponseInput] = useState('')
  const { blackHoles: bh, neutronStars: ns, ratios } = eventComparison()
  const f3 = (value: number) => value.toFixed(3)

  const handleContinue = () => {
    if (responseInput.trim() === '') return

    if (tutorStep === 'observe') {
      setTutorStep('compare')
    } else if (tutorStep === 'compare') {
      setTutorStep('conceptual')
    } else if (tutorStep === 'conceptual') {
      setTutorStep('explained')
    }
    setResponseInput('')
  }

  // The explanation compares the two events, so it is given (and the tutor counts as finished) only once both have run.
  useEffect(() => {
    if (tutorStep === 'explained' && bothDone) onExplained?.()
  }, [tutorStep, bothDone, onExplained])

  const isResponseEmpty = responseInput.trim() === ''
  const paragraphStyle = { marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' } as const

  return (
    <div
      style={{
        marginTop: '2rem',
        padding: '1.5rem',
        border: '1px solid #d9e8f5',
        borderRadius: '8px',
        backgroundColor: '#f0f7ff',
      }}
    >
      <h2 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.125rem', color: '#0066cc' }}>
        Let's reflect on what you observed
      </h2>

      {tutorStep === 'explained' && !bothDone && (
        <p style={{ marginBottom: 0, fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
          Thank you. The tutor&rsquo;s explanation compares the two events, so it needs both of them. The second event is still playing in Part 1. The
          explanation appears here as soon as it has finished.
        </p>
      )}

      {tutorStep !== 'explained' && (
        <div>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333' }}>
            {tutorStep === 'observe' &&
              "What did you notice about this chirp compared to the ones you ran in the last two experiments?"}
            {tutorStep === 'compare' &&
              `On Picture 2, the white box marked YOUR GUESS shows that you predicted ${louderLabels[louderPrediction]}. Look at the white mark, at Panel A and Panel B, and at the rows "Final loudness" and "Time to reach the final pitch" in Table 1 in Part 3.${bothDone ? '' : ' So far only one event has run, so only one bar is drawn; the second is still playing in Part 1.'} If you have run other masses in Part 2, your guess is drawn on Drawing B too. What do you notice when you put your guess next to the real bars?`}
            {tutorStep === 'conceptual' &&
              'Why would the black holes and the neutron stars produce such different chirps?'}
          </p>

          <textarea
            value={responseInput}
            onChange={(e) => setResponseInput(e.target.value)}
            placeholder="Type your thoughts here..."
            style={{
              width: '100%',
              minHeight: '100px',
              padding: '0.75rem',
              fontSize: '0.875rem',
              border: '1px solid #ccc',
              borderRadius: '4px',
              fontFamily: 'inherit',
              resize: 'vertical',
            }}
          />

          <button
            onClick={handleContinue}
            disabled={isResponseEmpty}
            style={{
              marginTop: '0.75rem',
              padding: '0.5rem 1.5rem',
              fontSize: '0.875rem',
              fontWeight: 'bold',
              backgroundColor: isResponseEmpty ? '#ccc' : '#0066cc',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: isResponseEmpty ? 'not-allowed' : 'pointer',
              opacity: isResponseEmpty ? 0.6 : 1,
            }}
          >
            Continue
          </button>
        </div>
      )}

      {tutorStep === 'explained' && bothDone && (
        <div>
          <p style={paragraphStyle}>
            <strong>1. Your guess, marked.</strong> You guessed {louderLabels[louderPrediction]}. Here is what the two runs gave. GW150914 (the black holes, toy mass {bh.mass.toFixed(1)}) reached a final
            loudness of {f3(bh.finalLoudness)} after a run of {f3(bh.runTime)}. GW170817 (the neutron stars, toy mass {ns.mass.toFixed(1)}) reached {f3(ns.finalLoudness)} after a run of {f3(ns.runTime)}. So the
            louder, faster-rising chirp came from {outcomeLabels[louderOutcome()]}, and your guess {matched ? 'matched' : 'did not match'}.{' '}
            {louderPrediction === 'same' &&
              'You guessed that the two would come out the same. In one way they did: both end at the same pitch (see point 3). But the loudness and the time they take are very different, so on the question you were asked they did not come out the same.'}
            {louderPrediction === 'neutron-stars' &&
              'You guessed the neutron stars. On this page the bigger mass is what makes the chirp louder and quicker (point 2), so it was the black holes, the heavier pair, that made the louder, quicker chirp.'}
            {louderPrediction === 'black-holes' &&
              'You guessed the black holes. The reason is the mass: the black holes in this page are far heavier than the neutron stars, and mass is the only thing that differs between the two runs.'}{' '}
            You can see the same comparison on Picture 2 and Table 1, rows &ldquo;Final loudness&rdquo; and &ldquo;Time to reach the final pitch&rdquo;.
          </p>
          <p style={paragraphStyle}>
            <strong>2. Why the bigger mass gives a louder, quicker chirp, with the numbers.</strong> This page uses one simple rule for both events. The loudness at the final moment is proportional to
            the mass, and the run lasts 0.9 ÷ the mass. Check it: {bh.mass.toFixed(1)} ÷ {ns.mass.toFixed(1)} = {ratios.mass.toFixed(1)}, so GW150914&rsquo;s loudness should be {ratios.mass.toFixed(1)} times
            GW170817&rsquo;s: {f3(bh.finalLoudness)} ÷ {f3(ns.finalLoudness)} = {ratios.finalLoudness.toFixed(1)}. The run goes the other way: {f3(ns.runTime)} ÷ {f3(bh.runTime)} = {ratios.runTime.toFixed(1)}, so
            GW170817&rsquo;s run lasts about {Math.round(ratios.runTime)} times as long. A daily-life comparison: two swings pushed the same way, one carrying a heavy adult and one a small child. The heavy swing
            carries far more energy, so its effect is bigger, and in this toy model it also finishes its run sooner. (The real signals are different in detail. This page keeps only the rough direction.)
          </p>
          <p style={paragraphStyle}>
            <strong>3. What stayed the same.</strong> Both chirps climb in pitch from {f3(bh.startPitch)} to {f3(bh.finalPitch)}. Both give out the same share of their orbital energy by the final moment: GW150914
            started with {f3(bh.startEnergy)}, had {f3(bh.finalEnergyLeft)} left and radiated {f3(bh.finalEnergyRadiated)}; GW170817 started with {f3(ns.startEnergy)}, had {f3(ns.finalEnergyLeft)} left and radiated{' '}
            {f3(ns.finalEnergyRadiated)}. A tenth is left in both. So the heavier pair does not behave in a different way. It does the same thing, bigger and quicker.
          </p>
          <p style={paragraphStyle}>
            <strong>4. Multi-messenger astronomy.</strong> A gravitational wave is one way to learn about an event. Light is another. GW170817 was seen both ways: a burst of gamma rays reached telescopes about
            1.7 seconds after the wave. A merger of two neutron stars throws out hot, glowing debris (NASA). NASA says merging black holes very likely swallow any matter around them long before they crash, so a
            similar light show is not expected. For GW150914 a faint flash was reported by Fermi, but it was never confirmed, so this page says &ldquo;no confirmed light&rdquo;. Daily-life comparison: hearing a
            thunderclap tells you a storm happened; seeing the lightning too tells you where.
          </p>
          <p style={paragraphStyle}>
            <strong>5. What the light added.</strong> The light let telescopes find the galaxy, NGC 4993, within about half a day. It gave scientists a way to measure the event&rsquo;s distance and its place in the sky that
            the gravitational wave alone could not. That is why seeing one event two ways tells us more than either way alone.
          </p>
          <p style={paragraphStyle}>
            <strong>6. What the pink row in Part 2 showed.</strong> When you ran your own mass, its bars fell between the two real events&rsquo; bars, or beyond them, in the same order as the mass. That is the same rule
            as in point 2, applied to a mass of your choice. The pink row was a trial value. It does not say that a real system has that mass.
          </p>
          <p style={paragraphStyle}>
            <strong>7. What this toy model is, and is not.</strong> It is a simplified stand-in, not a faithful reconstruction of either real signal. The factor of {ratios.mass.toFixed(1)} is the ratio of two made-up
            masses, not a measurement. The real masses are in Table 2 and in the papers linked at the top of the page.
          </p>
          <p style={{ ...paragraphStyle, marginBottom: 0 }}>
            <strong>8. What you learned.</strong> (a) Putting two real events side by side with the same model shows how mass alone changes a chirp&rsquo;s loudness and speed. (b) Both events end at the same pitch and give
            out the same share of their energy, so mass changes the size and the timing, not the kind of chirp. (c) Light and gravitational waves together tell us more about an event than either alone, and only
            some kinds of event give both.
          </p>
          <GravitationalWaveRealEventsDurations />
          <GravitationalWaveRealEventsKilonova />
          <GravitationalWaveRealEventsSinceThen />
          <GravitationalWaveRealEventsLinks />
          <GravitationalWaveRealEventsFieldGuide />
        </div>
      )}
    </div>
  )
}

// The added-detail pass (docs/audit/gravitational-waves/04-enrichment-draft-wording.md, approved 2026-11-29). Exported so the render tests can read them.
const pointStyle = { marginTop: '1rem', marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' } as const

export function GravitationalWaveRealEventsDurations() {
  const f = realSignalFacts()
  return (
    <>
      <p style={pointStyle}>
        <strong>9. The real signals beside the toy ones.</strong> In this page&rsquo;s model the neutron-star run lasts <strong>{f.toyRunTimeRatio.toFixed(1)} times as long</strong> as the black-hole run ({REAL_EVENT_PRESETS[0].toyMass} &divide; {REAL_EVENT_PRESETS[1].toyMass}). The real signals went the same way, by far more. GW150914&rsquo;s chirp lasted about <strong>{f.gw150914.seconds} seconds</strong> and held about <strong>{f.gw150914.cycles} cycles</strong>. GW170817&rsquo;s stayed in LIGO&rsquo;s sensitive band for about <strong>{f.gw170817.seconds} seconds</strong> (counted from {f.gw170817.startHz} hertz) and held about <strong>{f.gw170817.cycles.toLocaleString('en-US')} cycles</strong>: <strong>hundreds of times</strong> as long and as many ({f.gw170817.cycles.toLocaleString('en-US')} &divide; {f.gw150914.cycles} = {f.cycleRatio.toFixed(0)} times as many cycles). <em>(The two counts start at different pitches, {f.gw170817.startHz} and 35 hertz, so the ratios are rough.)</em> The real chirp masses went the same way too: about <strong>{f.gw150914.chirpMassSuns} Suns</strong> for GW150914 (detector frame) against <strong>{f.gw170817.chirpMassSuns}</strong> for GW170817, about <strong>{f.chirpMassRatio.toFixed(0)} times</strong> apart. So the direction in this page&rsquo;s rule, a lighter pair gives a longer chirp, is the real one; the size is not, because the page&rsquo;s masses are made up.
      </p>
      <div style={{ marginBottom: '1rem' }}>
        <DurationDrawing />
        <DurationCaption />
      </div>
    </>
  )
}

export function GravitationalWaveRealEventsKilonova() {
  return (
    <p style={pointStyle}>
      <strong>10. What the light showed.</strong> The light did more than point to a galaxy. Telescopes saw a glow called a <strong>kilonova</strong> that was <strong>blue at first and turned red over the next few days</strong> (ESO), from material thrown out at up to <strong>one-fifth the speed of light</strong> (ESO). NASA says the visible and infrared light &ldquo;primarily arises through heating from the decay of radioactive elements formed in the neutron-rich debris&rdquo;. LIGO says the light showed signs of <strong>gold and platinum</strong>, helping to explain where about half of the elements heavier than iron are made; ESO says its spectra &ldquo;suggest the presence of caesium and tellurium&rdquo;. <em>(A plain comparison, this page&rsquo;s own: just as the colours of a firework tell you which metals are burning, the colours in a kilonova&rsquo;s light tell astronomers which elements are in it.)</em> LIGO&rsquo;s page and ESO&rsquo;s call it the first time a cosmic event was seen in both gravitational waves and light.
    </p>
  )
}

export function GravitationalWaveRealEventsSinceThen() {
  const c = catalogueFacts()
  return (
    <p style={pointStyle}>
      <strong>11. Since then.</strong> LIGO, Virgo and KAGRA have kept observing. By the catalogue of <strong>26 May 2026</strong> ({c.catalogue}) the total stood at <strong>{c.totalEvents}</strong> gravitational-wave events, and the fourth observing run alone made up about three-quarters of them (LIGO Lab). One of them, <strong>GW230529</strong> (2024), was most likely a neutron star with an object 2.5 to 4.5 times the Sun&rsquo;s mass; LIGO says its direction &ldquo;could not be determined because only one gravitational-wave detector was observing&rdquo;. LIGO adds that future events &ldquo;accompanied by bursts of electromagnetic radiation&rdquo; could be key. <em>(The catalogue&rsquo;s last part is still to be released; counts change.)</em>
    </p>
  )
}

const AFTER_LINKS: Array<{ href: string; label: string; what: string }> = [
  {
    href: 'https://www.eso.org/public/news/eso1733/',
    label: 'ESO press release: "ESO Telescopes Observe First Light from Gravitational Wave Source"',
    what: 'the optical and infrared light of GW170817: its blue-to-red colour change and the heavy elements. (16 October 2017; read 29 November 2026.)',
  },
  {
    href: 'https://www.ligo.caltech.edu/news/ligo20260526',
    label: 'LIGO Lab news: "GWTC-5.0: Updated LIGO–Virgo–KAGRA Catalog sets new records…"',
    what: 'the newest catalogue: 390 events and what the fourth observing run added. (26 May 2026; read 29 November 2026.)',
  },
  {
    href: 'https://www.ligo.caltech.edu/news/ligo20240405',
    label: 'LIGO Lab news: "LIGO-Virgo-KAGRA (LVK) Collaboration Detected a Remarkable Gravitational-Wave Signal"',
    what: 'GW230529, a neutron star with a heavier object, and why its sky position could not be found. (5 April 2024; read 29 November 2026.)',
  },
]

export function GravitationalWaveRealEventsLinks() {
  return (
    <div style={{ marginTop: '1.5rem', fontSize: '0.875rem', color: '#333' }}>
      <p style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>Want to know more?</p>
      <p style={{ marginTop: 0, fontSize: '0.75rem' }}>
        Each link opens in a new tab. They are listed here, after the tutor, because they say what the light showed and what has been found since. The page summaries were read through helpers on 29 November 2026, so a quotation should be checked against the live page. No official page read says whether a second neutron-star merger has been seen with light, so this page does not say.
      </p>
      <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
        {AFTER_LINKS.map((l) => (
          <li key={l.href} style={{ marginBottom: '0.5rem' }}>
            <ExternalLink href={l.href}>{l.label}</ExternalLink>: {l.what}
          </li>
        ))}
      </ul>
    </div>
  )
}
