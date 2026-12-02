import type { CSSProperties } from 'react'
import { PROTON_REST_ENERGY_MEV } from '../physics/makingNewParticles'
import { Ext, linkItem } from './EnergyMomentumIntro'

// Spacetime Geometry 6, added detail (2 December 2026; wording: docs/audit/spacetime-geometry/06-enrichment-draft-wording.md, approved by the owner
// the same day): the two panels from the particle guide's file, the "Going further" lists and the source note. Each appears only after a tutor's
// explanation (§12). Pages were read on 2 December 2026 by helpers (the ATLAS and CMS papers as abstracts only).

const panelStyle: CSSProperties = {
  marginTop: '1.5rem',
  padding: '1rem 1.25rem',
  border: '1px solid #d9e8f5',
  borderRadius: '8px',
  backgroundColor: '#f0f7ff',
  fontSize: '0.95rem',
  color: '#333',
  lineHeight: 1.6,
}
const noteStyle: CSSProperties = { fontSize: '0.8125rem', fontStyle: 'italic' }

// After Section A's explanation: where a proton's mass comes from. DOE: "almost all the perceived mass"; CERN: the Higgs field gives elementary particles
// mass. No page read gives a percentage, so none is stated.
export function ProtonMassPanel() {
  return (
    <div style={panelStyle}>
      <h3 style={{ margin: '0 0 0.5rem', fontSize: '1rem', color: '#0066cc' }}>Where does a proton's mass come from?</h3>
      <p style={{ margin: '0 0 0.5rem' }}>
        A proton weighs about {Math.round(PROTON_REST_ENERGY_MEV)} MeV as an energy (the page already uses this figure, from NIST's table of values). DOE says: "The interaction between quarks
        and gluons is responsible for almost all the perceived mass of protons and neutrons." <strong>The Higgs field gives the quarks their own masses</strong> (CERN),{' '}
        <strong>but those are only a small part.</strong>{' '}
        <span style={noteStyle}>(The "small part" follows from DOE's "almost all"; no page read gives a number, so none is stated here.)</span>
      </p>
      <p style={{ margin: '0 0 0.5rem' }}>
        <strong>What this means.</strong> Most of a proton's mass is the energy of the quarks' motion and of the gluon field, not the quarks' own masses added. <strong>Why it matters.</strong> It is
        Section A's idea again: a thing's rest mass is its total energy as seen when it is at rest, so energy inside a thing counts as mass. A gluon has no mass of its own, yet its energy adds to
        the proton's. <span style={noteStyle}>(General physics, not from a page read.)</span>
      </p>
      <p style={{ margin: 0 }}>
        <strong>Do not confuse this with</strong> "binding always makes a thing heavier": a nucleus is lighter than its separate protons and neutrons, because energy is given off when it forms.{' '}
        <span style={noteStyle}>(General physics, not from a page read.)</span>
      </p>
    </div>
  )
}

// After Section B's explanation: a real decay of an ordinary particle. DOE says only that neutrons "break down due to radioactive decay" and that protons are stable;
// the products and the quark-level change are general physics, not from a page read, and no lifetime is given (§29 rule 3(c)).
export function NeutronDecayPanel() {
  return (
    <div style={panelStyle}>
      <h3 style={{ margin: '0 0 0.5rem', fontSize: '1rem', color: '#0066cc' }}>A real decay: a neutron becomes a proton</h3>
      <p style={{ margin: '0 0 0.5rem' }}>
        A neutron on its own does not last for ever. DOE says neutrons "break down due to radioactive decay", while "protons are stable". What it becomes is a{' '}
        <strong>proton, an electron and an antineutrino</strong>. <span style={noteStyle}>(The products are standard physics, not from a page read.)</span>
      </p>
      <p style={{ margin: '0 0 0.5rem' }}>
        <strong>At the quark level:</strong> one <strong>down</strong> quark changes into an <strong>up</strong> quark. The neutron's quarks, up + down + down, become up + up + down: a proton.{' '}
        <strong>The weak force does this</strong>, through a W particle that exists only for an instant. <span style={noteStyle}>(General physics, not from a page read.)</span>
      </p>
      <p style={{ margin: '0 0 0.5rem' }}>
        <strong>Worked charge check.</strong> The neutron is 0. After: proton +1, electron −1, antineutrino 0, total +1 − 1 + 0 = 0. The charge is the same.
      </p>
      <p style={{ margin: '0 0 0.5rem' }}>
        <strong>Not in the neutron beforehand.</strong> The electron and antineutrino did not hide inside it. They are made in the decay, like the pieces in Section B's ledger, which are made from the
        parent's energy.
      </p>
      <p style={{ margin: '0 0 0.5rem' }}>
        <strong>What this means.</strong> One kind of quark became another, and two new particles appeared. <strong>Why it matters.</strong> It is "decay is making a particle backward": energy and
        charge are conserved while the particles change.
      </p>
      <p style={{ margin: 0 }}>
        <strong>Why neutrons inside a nucleus do not all decay.</strong> Whether a decay can happen depends on the energy of the whole system before and after, and binding can make it impossible.{' '}
        <span style={noteStyle}>(General physics, not from a page read.)</span>
      </p>
    </div>
  )
}

const listBox: CSSProperties = { marginTop: '1rem', fontSize: '0.875rem', color: 'var(--text-muted)' }

export function HiggsGoingFurtherA() {
  return (
    <div style={listBox}>
      <h4 style={{ margin: '0 0 0.5rem' }}>Going further</h4>
      <ul style={{ marginTop: 0, paddingLeft: '1.25rem' }}>
        <li style={linkItem}>
          <Ext href="https://home.cern/science/physics/higgs-boson">CERN, "The Higgs boson"</Ext> and <Ext href="https://home.cern/science/physics/higgs-boson/how">"How did we find it"</Ext> (no
          date shown): the discovery announced on 4 July 2012, about one collision in a billion, and the Higgs's very short life.
        </li>
        <li style={linkItem}>
          <Ext href="https://arxiv.org/abs/1207.7214">ATLAS Collaboration, arXiv 1207.7214</Ext> (<em>Physics Letters B</em> 716, 2012; the abstract): the mass 126.0 ± 0.4 (statistical) ± 0.4
          (systematic) GeV and the 5.9 standard deviations. It is written for physicists.
        </li>
        <li style={linkItem}>
          <Ext href="https://arxiv.org/abs/1207.7235">CMS Collaboration, arXiv 1207.7235</Ext> (<em>Physics Letters B</em> 716, 2012; the abstract): the mass 125.3 ± 0.4 (statistical) ± 0.5
          (systematic) GeV, the 5.0 standard deviations and the five kinds of decay searched. It is written for physicists.
        </li>
        <li style={linkItem}>
          <Ext href="https://pdglive.lbl.gov/Particle.action?node=S126&init=0">Particle Data Group, "Higgs boson" listing</Ext> (2026 release): the mass 125.13 ± 0.11 GeV and the decay width. A table
          of numbers.
        </li>
      </ul>
    </div>
  )
}

export function HiggsGoingFurtherB() {
  return (
    <div style={listBox}>
      <h4 style={{ margin: '0 0 0.5rem' }}>Going further</h4>
      <ul style={{ marginTop: 0, paddingLeft: '1.25rem' }}>
        <li style={linkItem}>
          <Ext href="https://pdglive.lbl.gov/Particle.action?node=S126&init=0">Particle Data Group, "Higgs boson" listing</Ext> (2026 release): the decay width of 3.0 million electron-volts that
          gives the Higgs's life. A table of numbers.
        </li>
        <li style={linkItem}>
          <Ext href="https://arxiv.org/abs/1207.7235">CMS Collaboration, arXiv 1207.7235</Ext> (the abstract): the five kinds of decay searched for the new particle in 2012.
        </li>
      </ul>
    </div>
  )
}

export function HiggsSourceNote() {
  return (
    <p style={{ margin: '1rem 0 0', fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
      <strong>Source note.</strong> Our own words, not from a page: the worked checks, the 127.0 GeV and 8.6 TeV, the lifetime from the width, the sentences that tie each source to this page, the
      bananas-and-rocks sentence and the earlier derivation steps. Figures and quotations from CERN, the ATLAS and CMS papers and the Particle Data Group were read on 2 December 2026 (the papers as
      abstracts only). <strong>Not read:</strong> the 1955 antiproton discovery and the Nobel pages (blocked), the masses of the W and Z, the neutral pion's lifetime and branching fraction (not read again
      that day), a plain page on head-on beams against a fixed target, and any plain page on what a neutron's decay makes or how long it takes.
    </p>
  )
}
