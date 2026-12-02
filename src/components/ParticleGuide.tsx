import type { CSSProperties, ReactNode } from 'react'
import { Ext, linkItem } from './EnergyMomentumIntro'

// Spacetime Geometry 6: "A guide to the particles" (added 2 December 2026 at the owner's request, from
// docs/owner-source-text/fundamental-particles-quarks-at-the-centre.md; wording: docs/audit/spacetime-geometry/06-enrichment-draft-wording.md, Part 1, approved by
// the owner on 2026-12-02 with "all defaults"). It sits above Part 1 of Section A, collapsed, and says nothing about either section's guesses (§12):
// the neutron's decay and the proton's mass come in the panels after the tutors' explanations (MakingNewParticlesAddedDetail.tsx).
// Pages read on 2 December 2026 (by a helper): CERN "The Standard Model", "The Higgs boson", "Antimatter"; DOE Office of Science "DOE Explains... Quarks
// and Gluons", "Protons" and "Neutrinos". Claims that no page read supports are labelled "general physics, not from a page read".

const boxStyle: CSSProperties = {
  marginBottom: '2rem',
  padding: '0.75rem 1rem',
  fontSize: '0.875rem',
  color: 'var(--text-muted)',
  border: '2px solid #0066cc',
  borderRadius: '8px',
  backgroundColor: '#f0f7ff',
}
const subBoxStyle: CSSProperties = {
  margin: '0.5rem 0',
  padding: '0.5rem 0.75rem',
  border: '1px solid #bcd4ee',
  borderRadius: '6px',
  backgroundColor: 'white',
}
const subSummaryStyle: CSSProperties = { cursor: 'pointer', fontWeight: 'bold', color: '#0066cc' }
const tableStyle: CSSProperties = { borderCollapse: 'collapse', margin: '0.5rem 0', fontSize: '0.8125rem' }
const cellStyle: CSSProperties = { border: '1px solid #ccc', padding: '0.25rem 0.5rem', textAlign: 'left', verticalAlign: 'top' }
const noteStyle: CSSProperties = { fontSize: '0.75rem', fontStyle: 'italic' }
const pStyle: CSSProperties = { margin: '0.5rem 0' }

function SubBox({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details style={subBoxStyle}>
      <summary style={subSummaryStyle}>{title}</summary>
      {children}
    </details>
  )
}

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <table style={tableStyle}>
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h} style={cellStyle}>
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i}>
            {row.map((cell, j) => (
              <td key={j} style={cellStyle}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

// Short meanings for the "Words and formulas" box (Section A's list; Section B's own list is unchanged).
export const PARTICLE_GUIDE_WORDS: { term: string; meaning: string }[] = [
  { term: 'Elementary (fundamental) particle', meaning: 'a particle that, as far as experiments have shown, has no smaller pieces inside. An electron is one.' },
  { term: 'Composite particle', meaning: 'a particle made of smaller pieces. A proton is one: it is made of quarks and the glue that holds them.' },
  { term: 'Standard Model', meaning: 'the best-tested description of the elementary particles and of three of the four forces. It does not include gravity.' },
  { term: 'Quark', meaning: 'an elementary particle that is a building block of protons and neutrons. There are six kinds, called flavours.' },
  { term: 'Flavour', meaning: 'the kind of a quark: up, down, charm, strange, top or bottom.' },
  { term: 'Lepton', meaning: 'an elementary particle that is not made of quarks and feels no strong force: the electron, muon, tau and their three neutrinos.' },
  { term: 'Hadron', meaning: 'a particle made of quarks. Baryons (three quarks, such as the proton and neutron) and mesons (a quark and an antiquark, such as the pion) are hadrons.' },
  { term: 'Baryon and meson', meaning: 'a baryon has three quarks (a proton or neutron); a meson has a quark and an antiquark (a pion).' },
  { term: 'Colour charge', meaning: 'the kind of charge that the strong force acts on. The "colours" are only names; they are not real colours.' },
  { term: 'Confinement', meaning: 'quarks are never found alone; they stay inside composite particles. Pulling one out makes new particles instead.' },
  { term: 'Gluon', meaning: 'the particle that carries the strong force between quarks.' },
  { term: 'Boson', meaning: 'a particle with a whole-number spin, such as the photon, gluon, W, Z and the Higgs boson. The ones that carry forces are bosons.' },
  { term: 'Higgs field', meaning: 'a field that fills space and gives quarks and electrons their own masses. The Higgs boson is a ripple in it.' },
  { term: 'Antiparticle', meaning: 'a particle with the same mass as its partner and the opposite electric charge. The electron\'s is the positron.' },
  { term: 'Positron', meaning: 'the electron\'s antiparticle: the same mass, a positive charge.' },
  { term: 'Nucleus', meaning: 'the centre of an atom, made of protons and neutrons.' },
]

export function ParticleGuide() {
  return (
    <details style={boxStyle}>
      <summary style={{ cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem', color: '#0066cc' }}>
        🔬 A guide to the particles: click to open
      </summary>
      <p style={pStyle}>Not needed to run the experiment, but useful if the names of particles are new to you. Open any part.</p>

      <SubBox title="1. The map: what &quot;fundamental&quot; means">
        <p style={pStyle}>
          <strong>A fundamental (or elementary) particle</strong> is one that, as far as experiments have shown, has no smaller pieces inside.{' '}
          <strong>A composite particle</strong> is made of smaller pieces. An electron is fundamental. A proton is not: it is made of quarks and the glue that holds them. This is about what we
          know today, not a proof that nothing smaller can ever be found.
        </p>
        <p style={pStyle}>
          The best-tested description of the elementary particles and three of the four forces is called the <strong>Standard Model</strong>. CERN says its particles come in "two basic types
          called quarks and leptons", and "each group consists of six particles". There are also the particles that carry forces, and the Higgs boson. Counted the way the usual chart counts
          them, that makes <strong>17 kinds</strong>: 6 quarks, 6 leptons, 4 kinds of force carrier (photon, gluon, W and Z) and the Higgs boson.{' '}
          <span style={noteStyle}>
            (The 17 is the chart's way of counting: it groups W⁺ and W⁻ together and the eight kinds of gluon together, and leaves out antiparticles. It is not a count of every different state.)
          </span>
        </p>
        <pre style={{ fontSize: '0.8125rem', lineHeight: 1.4, overflowX: 'auto', margin: '0.5rem 0' }}>{`Elementary particles
├── Matter particles
│   ├── Quarks: up, down, charm, strange, top, bottom
│   │     build hadrons: baryons (proton, neutron) and mesons (pions, kaons)
│   └── Leptons: electron, muon, tau and their three neutrinos
└── Bosons
    ├── Photon: the electric and magnetic force
    ├── Gluons: the strong force
    ├── W and Z: the weak force
    └── Higgs boson: a ripple in the Higgs field`}</pre>
      </SubBox>

      <SubBox title="2. The six quarks">
        <p style={pStyle}>
          A quark's kind is called its <strong>flavour</strong>. There are six: <strong>up, down, charm, strange, top and bottom</strong>, in three pairs called generations. DOE's Office of
          Science says: "There are six different kinds of quarks with a wide range of masses."
        </p>
        <Table
          head={['Quark', 'Electric charge (an electron is −1)', 'Where you meet it']}
          rows={[
            ['Up', '+2/3', 'Inside every proton and neutron'],
            ['Down', '−1/3', 'Inside every proton and neutron'],
            ['Charm', '+2/3', 'In heavier particles made in collisions'],
            ['Strange', '−1/3', 'In kaons and other particles made in collisions'],
            ['Top', '+2/3', 'The heaviest known; lives too short a time to join any other particle'],
            ['Bottom', '−1/3', 'In heavier particles made in collisions'],
          ]}
        />
        <p style={pStyle}>
          <strong>A daily-life comparison:</strong> the six flavours are like six colours of building brick. Everyday matter uses only two (up and down); the others turn up in collisions like
          Section A's, and they decay again. <span style={noteStyle}>(A comparison; where each flavour is met is general physics, not from a page read.)</span>
        </p>
      </SubBox>

      <SubBox title="3. What a proton and a neutron are made of">
        <p style={pStyle}>
          DOE says: "Protons contain two up quarks and one down quark, while neutrons contain one up quark and two down quarks."
        </p>
        <p style={pStyle}>
          <strong>Worked check of the charges.</strong> Proton: up + up + down = +2/3 + 2/3 − 1/3 = <strong>+1</strong>. Neutron: up + down + down = +2/3 − 1/3 − 1/3 = <strong>0</strong>.
        </p>
        <p style={pStyle}>
          <strong>"Three quarks" is a shorthand.</strong> Those three are the ones that give the proton its charge. A real proton also has the glue between them (gluons) and short-lived quark and
          antiquark pairs that appear and vanish. It is not three beads on strings. <span style={noteStyle}>(General physics, not from a page read.)</span>
        </p>
        <p style={pStyle}>
          A neutron <strong>does not contain an electron</strong>: see the panel after Section B.
        </p>
      </SubBox>

      <SubBox title="4. Why quarks stay inside: colour and the strong force">
        <p style={pStyle}>
          Quarks carry a kind of charge called <strong>colour charge</strong>. DOE: "These so-called color charges are just names—they are not related to actual colors." There are three kinds, and
          the force between them, <strong>the strong force</strong>, is carried by particles called <strong>gluons</strong>. CERN: quarks "only mix in such ways as to form colourless objects."
        </p>
        <p style={pStyle}>
          <strong>Confinement.</strong> DOE says the strong force makes it "extremely difficult to separate quarks and gluons. Because of this, quarks and gluons are bound inside composite
          particles."
        </p>
        <p style={pStyle}>
          <strong>A daily-life comparison.</strong> Try to pull apart the two ends of a magnet that is stuck to a bar and you get two new bar magnets, never a lone north pole. Pulling a quark out
          of a proton works a little like that: the energy you put in makes a new quark and antiquark, and you end up with new composite particles. It is the same idea as Section A: energy of
          motion can make a particle. <span style={noteStyle}>(A comparison; not from a page read.)</span>
        </p>
        <p style={pStyle}>
          Particles made of quarks are called <strong>hadrons</strong>: <strong>baryons</strong> (three quarks, such as the proton and neutron) and <strong>mesons</strong> (a quark and an
          antiquark, such as the pion).
        </p>
      </SubBox>

      <SubBox title="5. The leptons: not made of quarks">
        <p style={pStyle}>
          The six <strong>leptons</strong> are the <strong>electron, muon and tau</strong>, each with its own <strong>neutrino</strong>. An electron is not made of quarks. The muon and tau are
          heavier, unstable cousins of the electron. A lepton carries no colour charge, so the strong force does not act on it. <span style={noteStyle}>(General physics, not from a page read.)</span>
        </p>
        <p style={pStyle}>
          <strong>A neutron is not a neutrino.</strong> A neutron is made of quarks and weighs about as much as a proton; a neutrino is a lepton with no electric charge and extremely little mass.
          DOE: a neutrino "is tiny, neutral, and weighs so little that no one has been able to measure its mass", and "Neutrinos change between types as they travel, something scientists call
          neutrino oscillation." <span style={noteStyle}>(That this change means they have some mass is standard physics, not said on the two pages read.)</span>
        </p>
      </SubBox>

      <SubBox title="6. The force carriers and the Higgs">
        <ul style={{ margin: '0.5rem 0', paddingLeft: '1.25rem' }}>
          <li>
            <strong>Photon:</strong> carries the electric and magnetic force. Quarks have electric charge, so they feel it. It has no mass.
          </li>
          <li>
            <strong>Gluon:</strong> carries the strong force between quarks (part 4).
          </li>
          <li>
            <strong>W and Z:</strong> carry the <strong>weak force</strong>, which can change one kind of quark into another and is what makes some particles decay.
          </li>
          <li>
            <strong>Higgs boson:</strong> a ripple in the <strong>Higgs field</strong>. CERN: "The stronger a particle interacts with the Higgs field, the heavier the particle ends up being",
            and "Photons, for example, do not interact with this field and therefore have no mass." The Higgs field gives the quarks and electrons their own masses. It does <strong>not</strong> give a
            proton most of its mass: see the panel after Section A.
          </li>
        </ul>
        <p style={pStyle}>
          A particle is a <strong>ripple in a field</strong> (a Higgs boson in the Higgs field, a photon in the electromagnetic field), not a tiny hard ball.{' '}
          <span style={noteStyle}>(General physics, not from a page read. The roles of W and Z are also general physics.)</span>
        </p>
      </SubBox>

      <SubBox title="7. Antiparticles">
        <p style={pStyle}>
          CERN: "every type of matter particle has a corresponding antiparticle with matching properties, except for opposite electrical charge", and a particle and its antiparticle "annihilate upon
          contact, leaving only energy behind". The electron's partner is the <strong>positron</strong>; the proton's is the <strong>antiproton</strong>.
        </p>
        <Table
          head={['Particle', 'Antiparticle']}
          rows={[
            ['Up quark, +2/3', 'Anti-up, −2/3'],
            ['Down quark, −1/3', 'Anti-down, +1/3'],
            ['Electron, −1', 'Positron, +1'],
          ]}
        />
        <p style={pStyle}>
          Antimatter does <strong>not</strong> have negative mass. The photon is its own antiparticle. <span style={noteStyle}>(General physics, not from a page read.)</span>
        </p>
      </SubBox>

      <SubBox title="8. From quarks to atoms">
        <p style={pStyle}>
          Quarks and gluons make protons and neutrons. A leftover of the strong force holds protons and neutrons together in a <strong>nucleus</strong>, against the electric push between the
          protons. The nucleus's positive charge then holds electrons near it, by the electric force, and that makes an <strong>atom</strong>.{' '}
          <strong>Electrons are linked to quarks by forces and by atoms, not by being made of quarks.</strong> <span style={noteStyle}>(General physics, not from a page read.)</span>
        </p>
      </SubBox>

      <SubBox title="9. What we do not know">
        <p style={pStyle}>
          The Standard Model says very well <strong>how</strong> the particles connect. It does not say <strong>why</strong> nature has these particles. Open questions include: why there are
          three generations; why the masses differ so much; why the universe has far more matter than antimatter; how neutrinos get their mass; how gravity fits in.
        </p>
        <p style={pStyle}>
          <strong>Not part of the Standard Model, and never seen as single particles:</strong> a <strong>graviton</strong> (a possible particle of gravity; gravitational waves are not single
          gravitons), and the particles that might make up <strong>dark matter</strong> (axions, WIMPs and others are only candidates). There is <strong>no evidence</strong> that quarks have smaller
          parts. <span style={noteStyle}>(General physics, not from a page read; CERN's page lists the limits only in outline.)</span>
        </p>
      </SubBox>

      <SubBox title="Common mix-ups">
        <Table
          head={['Mix-up', 'Better statement']}
          rows={[
            ['Everything is made of quarks', "Atoms' nuclei are; electrons, neutrinos and photons are not"],
            ['A neutron is a proton with an electron inside', 'It has different quarks (one up, two down)'],
            ['Quark colours are real colours', 'They are only names for a kind of charge'],
            ['Pulling hard enough frees a quark', 'The energy makes new particles instead'],
            ['A neutron and a neutrino are alike', 'One is made of quarks; the other is a lepton'],
            ['The Higgs supplies all of a proton\'s mass', 'See the panel after Section A'],
          ]}
        />
      </SubBox>

      <p style={pStyle}>
        <strong>In one paragraph.</strong> Quarks carry colour charge and electric charge. Gluons bind them into protons and neutrons. Leftovers of that force bind them into nuclei, and electricity
        holds electrons to nuclei. Electrons and neutrinos are leptons, not made of quarks. The weak force links the two families. Photons, W and Z carry the other forces, and the Higgs field gives
        the quarks and electrons their own masses.
      </p>

      <p style={{ margin: '0.75rem 0 0.25rem', fontWeight: 'bold' }}>Want to know more about the particles? (pages read on 2 December 2026)</p>
      <ul style={{ marginTop: 0, paddingLeft: '1.25rem' }}>
        <li style={linkItem}>
          <Ext href="https://home.cern/science/physics/standard-model">CERN, "The Standard Model"</Ext> (no date shown): the six quarks, six leptons and the forces, in CERN's words.
        </li>
        <li style={linkItem}>
          <Ext href="https://www.energy.gov/science/doe-explainsquarks-and-gluons">DOE Office of Science, "DOE Explains... Quarks and Gluons"</Ext> (updated 11 March 2026): the quark flavours,
          colour, why quarks stay inside, and why almost all of a proton's mass comes from the quarks and gluons' interaction.
        </li>
        <li style={linkItem}>
          <Ext href="https://www.energy.gov/science/doe-explainsprotons">DOE Office of Science, "DOE Explains... Protons"</Ext> (updated 9 March 2026): what a proton and a neutron are made of;
          protons are stable, neutrons decay.
        </li>
        <li style={linkItem}>
          <Ext href="https://www.energy.gov/science/doe-explainsneutrinos">DOE Office of Science, "DOE Explains... Neutrinos"</Ext> (updated 11 March 2026): what neutrinos are and how they
          change type.
        </li>
        <li style={linkItem}>
          <Ext href="https://home.cern/science/physics/higgs-boson">CERN, "The Higgs boson"</Ext> (no date shown): the Higgs field and the masses of elementary particles. (It does not say that a
          proton's mass comes mostly from the strong force; the DOE page does.)
        </li>
        <li style={linkItem}>
          <Ext href="https://home.cern/science/physics/antimatter">CERN, "Antimatter"</Ext> (no date shown): antiparticles and what happens when a particle meets its partner.
        </li>
      </ul>
      <p style={{ margin: 0, fontSize: '0.75rem' }}>
        No plain official page was found, and read, for what a neutron's decay makes or how long it takes (searched 2 December 2026), so the panel after Section B gives the products as general
        physics and no lifetime. The guide's remarks marked "general physics" are not from a page read.
      </p>
    </details>
  )
}
