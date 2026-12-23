import type { CSSProperties } from 'react'
import { GREEN_NM, LYMAN_ALPHA_NM, MOM_Z14, nmToUm, webbNumbers } from '../physics/webbChapter'
import { micrometreText } from './WebbChapterPictures'

// Our Eyes in Space, Chapter 6 (Webb): the collapsed "Words and formulas" box (rule of 2026-11-07). The wording is Claude's DRAFT of 2026-12-23, for the owner's approval (CLAUDE.md §28.1).
// Before the run it gives every term but NO formula and no worked example, because the chapter's formula (the wave arrives 1 + z times longer) would answer the predictions (CLAUDE.md §12); it says so.
// After the run it adds the formula and a worked example. Every number comes from the physics module (CLAUDE.md §9). No NASA, ESA or STScI page read states the formula; the sums are this page's own.

const entry: CSSProperties = { marginBottom: '0.4rem' }
const subhead: CSSProperties = { margin: '0.75rem 0 0.25rem', fontWeight: 'bold' }

export function WebbChapterWordsBox({ afterRun }: { afterRun: boolean }) {
  const n = webbNumbers()
  return (
    <details style={{ margin: '0.75rem 0 1rem', padding: '0.5rem 0.75rem', border: '1px solid #ccc', borderRadius: '6px', fontSize: '0.875rem' }}>
      <summary style={{ cursor: 'pointer', fontWeight: 'bold' }}>Words and formulas</summary>
      <p style={subhead}>Words</p>
      <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
        <li style={entry}>
          <strong>Wavelength:</strong> the length of one wave of light, from one crest to the next. Different colours of light have different wavelengths: blue light has shorter waves than red light.
        </li>
        <li style={entry}>
          <strong>Nanometre and micrometre:</strong> a nanometre (nm) is a billionth of a metre. A micrometre is a millionth of a metre, so 1 micrometre is 1,000 nanometres. Visible light has wavelengths of about 380 to 700 nanometres, which is 0.38 to 0.70 micrometres.
        </li>
        <li style={entry}>
          <strong>Infrared:</strong> “the light beyond the red end of the visible spectrum” (NASA). The eye cannot see it. Infrared is heat radiation, so warm things give it out.
        </li>
        <li style={entry}>
          <strong>Ultraviolet:</strong> light with waves shorter than violet, beyond the other end of the visible spectrum. The eye cannot see it either.
        </li>
        <li style={entry}>
          <strong>Redshift (cosmological redshift):</strong> the stretching of light by the expanding universe. NASA says: “The universe is expanding, and that expansion stretches light traveling through space.” Stars and galaxies keep their size; the space between them grows, and the light’s waves grow with it. A galaxy’s <em>redshift</em> is also the number, called z, that says how much its light has been stretched. It is not the same as the pitch of a siren dropping as it drives away.
        </li>
        <li style={entry}>
          <strong>Galaxy:</strong> stars, planets and vast clouds of gas and dust, all bound together by gravity (NASA, “Galaxy Basics”).
        </li>
        <li style={entry}>
          <strong>Cosmic dawn:</strong> the time, about 50 million to 1 billion years after the Big Bang, when the first stars and galaxies formed (NASA). The Big Bang is the beginning of the universe, which NASA says is about 13.8 billion years old.
        </li>
        <li style={entry}>
          <strong>Instrument:</strong> a device on the telescope that sorts and records the light. Webb has four: NIRCam, NIRSpec, NIRISS (the three near-infrared ones) and MIRI (the mid-infrared one).
        </li>
        <li style={entry}>
          <strong>Sunshield:</strong> the five thin layers that keep the Sun’s, Earth’s and Moon’s heat off Webb’s mirrors and instruments.
        </li>
        <li style={entry}>
          <strong>L2:</strong> the second Lagrange point, a spot about 1.5 million kilometres from Earth, on the far side from the Sun, where Webb flies (from Chapter 0).
        </li>
        <li style={entry}>
          <strong>Log scale:</strong> a scale where each step is a multiple of the one before, used when numbers range from very small to very large.
        </li>
      </ul>

      <p style={subhead}>Formulas, with a worked example</p>
      {!afterRun && (
        <p style={{ margin: 0 }}>
          This chapter has one rule, and it is the answer to the predictions in disguise. It appears here after you press Run, with a worked example.
        </p>
      )}
      {afterRun && (
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li style={entry}>
            <strong>z = (arrival wavelength − starting wavelength) ÷ starting wavelength.</strong> This is the definition of redshift: how much longer the wave became, as a share of how long it was. It follows that <strong>arrival wavelength = (1 + z) × starting wavelength</strong>, so every wave arrives (1 + z) times longer. No NASA, ESA or STScI page read states this rule; the sums on this page are this page’s own, from the definition. A university page, David Jeffery’s at the University of Nevada, Las Vegas, writes it as z + 1 = a₀ ÷ a(t), the size of the universe now over its size when the light left. Worked example, green light from MoM-z14 (z = {MOM_Z14.z}): 1 + {MOM_Z14.z} = {n.stretch.toFixed(2)}, and {GREEN_NM} nm × {n.stretch.toFixed(2)} = {Math.round(n.green.observedNm).toLocaleString('en-US')} nm, which is {micrometreText(nmToUm(n.green.observedNm))}. Check by the definition: ({Math.round(n.green.observedNm).toLocaleString('en-US')} − {GREEN_NM}) ÷ {GREEN_NM} = {((n.green.observedNm - GREEN_NM) / GREEN_NM).toFixed(2)}. The ultraviolet line works the same way: {LYMAN_ALPHA_NM} nm × {n.stretch.toFixed(2)} = {n.ultraviolet.observedNm.toLocaleString('en-US', { maximumFractionDigits: 1 })} nm, which is {micrometreText(nmToUm(n.ultraviolet.observedNm))}.
          </li>
          <li style={entry}>
            <strong>Nanometres and micrometres.</strong> micrometres = nanometres ÷ 1,000. Worked example: {Math.round(n.green.observedNm).toLocaleString('en-US')} ÷ 1,000 = {nmToUm(n.green.observedNm).toFixed(3)} micrometres.
          </li>
        </ul>
      )}
    </details>
  )
}
