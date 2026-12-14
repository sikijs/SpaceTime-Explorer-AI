import { useState } from 'react'
import {
  ENERGY_PART1_MASS,
  REAL_GW150914_ENERGY,
  energyGuessMatches,
  energyRunSummary,
  radiatedEnergyFacts,
} from '../physics/gravitationalWaveEnergyExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { GravitationalWaveEnergyFieldGuide } from './GravitationalWaveEnergyFieldGuide'
import type { EnergyChoice } from '../physics/gravitationalWaveEnergyExperiment'

// Gravitational Waves, Experiment 3's tutor (Part 4), audited to the newer rules
// (docs/audit/gravitational-waves/03-draft-wording.md, section 9). The prompts point to the white YOUR GUESS mark by name and
// give no verdict; the explanation marks the guess, with every number and the "matched" taken from the physics module
// (CLAUDE.md §9). All wording is draft for the owner's line-by-line approval (CLAUDE.md §28.1).

type TutorStep = 'observe' | 'compare' | 'conceptual' | 'explained'

interface GravitationalWaveEnergyTutorProps {
  energyPrediction: EnergyChoice
  onExplained?: () => void
}

const energyLabels: Record<EnergyChoice, string> = {
  increases: 'increases',
  decreases: 'decreases',
  'stays-the-same': 'stays the same',
}

export function GravitationalWaveEnergyTutor({ energyPrediction, onExplained }: GravitationalWaveEnergyTutorProps) {
  const light = energyRunSummary(ENERGY_PART1_MASS)
  const heavy = energyRunSummary(3)
  const f3 = (value: number) => value.toFixed(3)
  const matched = energyGuessMatches(energyPrediction)
  const [tutorStep, setTutorStep] = useState<TutorStep>('observe')
  const [responseInput, setResponseInput] = useState('')

  const handleContinue = () => {
    if (responseInput.trim() === '') return

    if (tutorStep === 'observe') {
      setTutorStep('compare')
    } else if (tutorStep === 'compare') {
      setTutorStep('conceptual')
    } else if (tutorStep === 'conceptual') {
      setTutorStep('explained')
      onExplained?.()
    }
    setResponseInput('')
  }

  const isResponseEmpty = responseInput.trim() === ''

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

      {(tutorStep === 'observe' || tutorStep === 'compare' || tutorStep === 'conceptual') && (
        <div>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333' }}>
            {tutorStep === 'observe' &&
              'Look at the brown line in Picture 3 and at the arm lengths in Picture 2. What did you notice about the orbital energy as the wave got faster and louder?'}
            {tutorStep === 'compare' &&
              `On Picture 3, the white box marked YOUR GUESS shows that you predicted the orbital energy ${energyLabels[energyPrediction]}. Look at the white mark, at the brown line and at the row "Orbital energy left" in Table 1 in Part 3. If you have run other masses in Part 2, your guess is drawn on Drawing C too. What do you notice when you put your guess next to the real line?`}
            {tutorStep === 'conceptual' &&
              'If the wave is carrying energy away, where does that energy come from?'}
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

      {tutorStep === 'explained' && (
        <div>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            <strong>0. Your guess, marked.</strong> You guessed that the orbital energy {energyLabels[energyPrediction]}. In the run it went from{' '}
            {f3(light.startEnergy)} to {f3(light.finalRemainingEnergy)}: it decreased. Your guess {matched ? 'matched' : 'did not match'}.
          </p>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            <strong>1. A gravitational wave carries real energy away from the orbiting pair</strong>{' '}
            — producing it is not free. Every bit of energy in the wave came from somewhere, and
            that somewhere is the orbit itself.
          </p>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            <strong>2. Losing that orbital energy is what causes the orbit to shrink</strong>, which
            is why the pair orbits faster and the wave chirps. A daily-life comparison: a pendulum swinging in air loses a little energy
            to the air with every swing, and with less energy it swings lower and lower. Nothing pulls it down directly. In the same way, a
            pair that has lost energy cannot keep its wide path and settles into a smaller one, and a smaller orbit is a faster one. This is
            the cause behind the effect you saw in &ldquo;The Chirp&rdquo;.
          </p>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            <strong>3. A bigger mass pair has more orbital energy to lose</strong>: in this page&rsquo;s formula the energy at the start is
            the mass, so a pair of mass 3.0 starts with {f3(heavy.startEnergy)}, ten times the {f3(light.startEnergy)} of the pair you
            watched. That is part of why it produces a louder wave.
          </p>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            <strong>4. The energy scale shown here is a simplified stand-in</strong>, not the real equations that actually govern how a
            real inspiral radiates energy. Its line is straight; a real inspiral loses energy faster the closer the pair gets.
          </p>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            <strong>5. A real detection shows this on an enormous scale</strong> — LIGO&rsquo;s GW150914 detection (2015) came from two
            black holes of about {REAL_GW150914_ENERGY.initialSolarMasses[0]} and {REAL_GW150914_ENERGY.initialSolarMasses[1]} solar masses,
            and about {REAL_GW150914_ENERGY.radiatedSolarMasses} solar masses&rsquo; worth of energy left as gravitational waves. At its peak
            the power in the waves was more than ten times the combined light power of all the stars and galaxies in the observable
            Universe.
          </p>
          <GravitationalWaveEnergyBinaryPulsar />
          <GravitationalWaveEnergyMassToEnergy />
          <GravitationalWaveEnergyPeakRate />
          <GravitationalWaveEnergyLinks />
          <GravitationalWaveEnergyFieldGuide />
        </div>
      )}
    </div>
  )
}

// The added-detail pass (docs/audit/gravitational-waves/03-enrichment-draft-wording.md, approved 2026-11-29). Exported so the render tests can read them.
const pointStyle = { marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' } as const

// 5.37e47 -> "5.4 × 10⁴⁷"
const superscripts = '⁰¹²³⁴⁵⁶⁷⁸⁹'
function scientific(value: number, digits = 1): string {
  const exponent = Math.floor(Math.log10(value))
  const mantissa = value / 10 ** exponent
  return `${mantissa.toFixed(digits)} × 10${String(exponent).split('').map((d) => superscripts[Number(d)]).join('')}`
}

export function GravitationalWaveEnergyBinaryPulsar() {
  const f = radiatedEnergyFacts()
  return (
    <p style={pointStyle}>
      <strong>6. The first check, on a pair of stars, forty-one years before LIGO.</strong> The idea in this page, that a pair of heavy objects loses orbital energy as it sends out waves, was checked long before LIGO. In <strong>{f.hulseTaylorYear}</strong> Russell Hulse and Joseph Taylor, using the Arecibo radio observatory in Puerto Rico, discovered a pair of stars about <strong>21,000 light-years</strong> away (LIGO Lab): a <strong>pulsar</strong> orbiting a neutron star. (A pulsar is a spinning neutron star whose radio beam sweeps past Earth like a lighthouse, so its pulses can be timed very exactly; the system is called PSR B1913+16.) Over several years Joseph Taylor and his colleagues timed the pulses and found that the orbit was <strong>slowly shrinking</strong>, and a paper of 1982 by Taylor and Joel Weisberg reported it. The rate that general relativity predicts from the waves carrying energy away <strong>agreed with the observed rate to within one half of one percent</strong> (LIGO Lab). LIGO&rsquo;s pages call this an <em>indirect</em> confirmation: the waves themselves were not detected, only what losing the energy did to the orbit. Hulse and Taylor received the Nobel Prize in Physics in <strong>1993</strong> (LIGO Lab). LIGO&rsquo;s detection of September {f.detectionYear} was the first time the waves themselves were sensed, <strong>{f.yearsBetween} years</strong> after the discovery ({f.detectionYear} &minus; {f.hulseTaylorYear}). <em>(The pulsar&rsquo;s orbital period and its shrink rate are not given here: no page read gives them.)</em>
    </p>
  )
}

export function GravitationalWaveEnergyMassToEnergy() {
  const f = radiatedEnergyFacts()
  return (
    <p style={pointStyle}>
      <strong>7. What &ldquo;3 Suns&rsquo; worth of energy&rdquo; means.</strong> Einstein&rsquo;s formula <strong>E = mc&sup2;</strong> says that mass and energy are two forms of the same thing, and that a little mass is a very large amount of energy, because <strong>c</strong>, the speed of light, is huge and is multiplied by itself. In GW150914 about <strong>{f.radiatedSolarMasses.toFixed(0)} Suns&rsquo; worth of mass</strong> became gravitational-wave energy (the paper; LIGO&rsquo;s summary says &ldquo;about three times the mass of the Sun&hellip; most of it emitted in a fraction of a second&rdquo;). Three Suns is &ldquo;nearly six million trillion trillion kilograms&rdquo; (LIGO&rsquo;s summary), about <strong>{scientific(f.radiatedMassKg, 2)} kg</strong>. With c = {f.speedOfLight.toLocaleString('en-US')} metres per second, <strong>E = {scientific(f.radiatedMassKg, 2)} &times; ({f.speedOfLight.toLocaleString('en-US')})&sup2; &asymp; {scientific(f.energyJoules)} joules</strong>. <em>(This arithmetic is this page&rsquo;s own; the paper gives the energy as 3.0 M&#8857;c&sup2;, not in joules. The page also found no plain official explainer of E = mc&sup2;, so the first sentence is in its own words.)</em>
    </p>
  )
}

export function GravitationalWaveEnergyPeakRate() {
  const f = radiatedEnergyFacts()
  return (
    <p style={pointStyle}>
      <strong>8. How fast it went, and a note on the comparison.</strong> The paper gives the peak rate of energy leaving in the waves as <strong>{scientific(f.peakErgPerSecond)} ergs per second, equivalent to {f.peakSolarMassesPerSecond} Suns&rsquo; worth of mass per second</strong>. At that peak rate the whole {f.radiatedSolarMasses.toFixed(0)} Suns&rsquo; worth would take {f.radiatedSolarMasses.toFixed(1)} &divide; {f.peakSolarMassesPerSecond} = <strong>{f.secondsAtPeakRate.toFixed(3)} seconds</strong>, about a sixtieth of a second, which fits LIGO&rsquo;s &ldquo;fraction of a second&rdquo;. <em>(Both figures are from the paper; the division is this page&rsquo;s own arithmetic.)</em> LIGO&rsquo;s two pages compare the peak power with the universe&rsquo;s starlight in two different ways: its science summary says &ldquo;more than ten times&rdquo; the combined light power of all the stars and galaxies in the observable universe, and its news release says &ldquo;about 50 times that of the whole visible universe&rdquo;. Part 3 of this page uses the first. The paper does not give a comparison, only the number above, so this page cannot say which multiple is better.
    </p>
  )
}

const AFTER_LINKS: Array<{ href: string; label: string; what: string }> = [
  {
    href: 'https://www.ligo.caltech.edu/page/what-are-gw',
    label: 'LIGO Lab: "What are Gravitational Waves?"',
    what: 'the story of Hulse and Taylor\'s 1974 discovery and how gravitational waves were first confirmed indirectly, before LIGO. (No date on the page; read 29 November 2026.)',
  },
  {
    href: 'https://www.ligo.caltech.edu/news/ligo20160211',
    label: 'LIGO Lab news release: "Gravitational Waves Detected 100 Years After Einstein\'s Prediction"',
    what: 'the announcement: about 3 Suns converted to gravitational waves, as E = mc² says, and the pulsar\'s shrinking orbit. (11 February 2016; read 29 November 2026.)',
  },
]

export function GravitationalWaveEnergyLinks() {
  return (
    <div style={{ marginTop: '1.5rem', fontSize: '0.875rem', color: '#333' }}>
      <p style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>Want to know more?</p>
      <p style={{ marginTop: 0, fontSize: '0.75rem' }}>
        Each link opens in a new tab. They are listed here, after the tutor, because they tell the story of the first check on a pair of stars and of the energy in the first detection. The page summaries were read through helpers on 29 November 2026, so a quotation should be checked against the live page. No plain official page was found on the binary pulsar&rsquo;s numbers or on E = mc&sup2;, and the Nobel Prize&rsquo;s own page could not be read, so none is linked.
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
