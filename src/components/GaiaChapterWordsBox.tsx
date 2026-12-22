import type { CSSProperties } from 'react'
import {
  arcsecToMicro,
  arcsecToMilli,
  errorFraction,
  gaiaNumbers,
  GUESS_STAR_PARSEC,
  LIGHT_YEARS_PER_PARSEC,
  parallaxArcsec,
  parsecToLightYears,
  predictedDr4Error,
} from '../physics/gaiaChapter'
import { shortShiftText } from './GaiaChapterPictures'

// Our Eyes in Space, Chapter 4 (Gaia): the collapsed "Words and formulas" box (rule of 2026-11-07). The wording is Claude's DRAFT of 2026-12-22, for the owner's approval (CLAUDE.md §28.1).
// Before the run it gives every term but NO formula and no worked example, because the one formula of this chapter (shift = 1 ÷ distance) would answer Prediction 1 (CLAUDE.md §12); it says so.
// After the run it adds the formula and worked examples. Every number comes from the physics module (CLAUDE.md §9). The formula is this page's own, from ESA's definition of the parsec.

const entry: CSSProperties = { marginBottom: '0.4rem' }
const subhead: CSSProperties = { margin: '0.75rem 0 0.25rem', fontWeight: 'bold' }

export function GaiaChapterWordsBox({ afterRun }: { afterRun: boolean }) {
  const n = gaiaNumbers()
  const hundred = 100
  const thousand = 1000
  return (
    <details style={{ margin: '0.75rem 0 1rem', padding: '0.5rem 0.75rem', border: '1px solid #ccc', borderRadius: '6px', fontSize: '0.875rem' }}>
      <summary style={{ cursor: 'pointer', fontWeight: 'bold' }}>Words and formulas</summary>
      <p style={subhead}>Words</p>
      <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
        <li style={entry}>
          <strong>Parallax:</strong> the apparent shift of a nearby object against a far-away background when you look at it from two different places. Close one eye, then the other, and your finger seems to jump against the wall behind it. For a star, the two places are two points on Earth’s orbit round the Sun.
        </li>
        <li style={entry}>
          <strong>Arcsecond (″):</strong> a very small angle. A circle has 360 degrees, a degree is cut into 3,600 arcseconds, so one arcsecond is 1/3,600 of a degree. The full Moon is about half a degree wide, which is about 1,800 arcseconds. This is this page’s own plain definition.
        </li>
        <li style={entry}>
          <strong>Milliarcsecond (mas) and microarcsecond (µas):</strong> a thousandth and a millionth of an arcsecond. The prefix “milli” means a thousandth and “micro” a millionth.
        </li>
        <li style={entry}>
          <strong>Light-year:</strong> the distance that light travels in a year, about 9.5 million million kilometres (ESA).
        </li>
        <li style={entry}>
          <strong>Parsec:</strong> a unit of distance made for this method. ESA defines it as the distance at which a star’s parallax would be one arcsecond. One parsec is {LIGHT_YEARS_PER_PARSEC} light-years, or nearly 31 trillion kilometres (ESA).
        </li>
        <li style={entry}>
          <strong>Proper motion:</strong> the slow drift of a star across the sky because it is really moving. Gaia measures it at the same time as parallax. This chapter names it and does not model it.
        </li>
        <li style={entry}>
          <strong>Astrometry:</strong> measuring exactly where stars are in the sky, and how their positions change.
        </li>
        <li style={entry}>
          <strong>CCD:</strong> the light-sensing chip in a digital camera. Gaia’s camera has {106} of them side by side, about a billion pixels in all.
        </li>
        <li style={entry}>
          <strong>L2:</strong> a spot about 1.5 million kilometres from Earth, on the side away from the Sun, introduced in Chapter 0.
        </li>
        <li style={entry}>
          <strong>Basic angle:</strong> ESA’s name for the angle between Gaia’s two lines of sight, 106.5°.
        </li>
        <li style={entry}>
          <strong>Log scale:</strong> a scale where each step is ten times the one before, used when numbers range from very small to very large.
        </li>
      </ul>

      <p style={subhead}>Formulas, with a worked example</p>
      {!afterRun && (
        <p style={{ margin: 0 }}>
          This chapter has one formula, and it is the answer to the first prediction in disguise. It appears here after you press Run, with worked examples.
        </p>
      )}
      {afterRun && (
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li style={entry}>
            <strong>Yearly shift (in arcseconds) = 1 ÷ distance (in parsecs).</strong> This is this page’s own formula: no ESA page gives it, but it follows from ESA’s definition of the parsec (one parsec gives one arcsecond, so ten times farther gives a tenth of the shift). Worked examples: a star at {GUESS_STAR_PARSEC} parsecs shifts 1 ÷ {GUESS_STAR_PARSEC} = {parallaxArcsec(GUESS_STAR_PARSEC)} arcsecond, which is {Math.round(arcsecToMilli(n.shiftArcsec))} milliarcseconds. At {hundred} parsecs: 1 ÷ {hundred} = {shortShiftText(parallaxArcsec(hundred))}. At {thousand.toLocaleString('en-US')} parsecs: {shortShiftText(parallaxArcsec(thousand))}. Turned round, a star whose shift is 0.5 arcsecond is 1 ÷ 0.5 = 2 parsecs away.
          </li>
          <li style={entry}>
            <strong>Parsecs and light-years: light-years = parsecs × {LIGHT_YEARS_PER_PARSEC}.</strong> Worked example: {GUESS_STAR_PARSEC} parsecs × {LIGHT_YEARS_PER_PARSEC} = {Number(parsecToLightYears(GUESS_STAR_PARSEC).toPrecision(3))} light-years.
          </li>
          <li style={entry}>
            <strong>Small units:</strong> 1 arcsecond = {arcsecToMilli(1).toLocaleString('en-US')} mas = {arcsecToMicro(1).toLocaleString('en-US')} µas. Worked example: 24 µas ÷ 1,000 = 0.024 mas.
          </li>
          <li style={entry}>
            <strong>Error as a fraction of the shift = error ÷ shift.</strong> This page’s own measure, used later in the chapter. Worked example: for a star at {thousand.toLocaleString('en-US')} parsecs the shift is {Math.round(arcsecToMicro(parallaxArcsec(thousand))).toLocaleString('en-US')} µas, so an error of {predictedDr4Error(15)} µas (ESA’s prediction for a star of brightness 15; brightness is given as a number that gets bigger as stars get fainter) is {predictedDr4Error(15)} ÷ {Math.round(arcsecToMicro(parallaxArcsec(thousand))).toLocaleString('en-US')} = {Number((errorFraction(predictedDr4Error(15)!, thousand) * 100).toPrecision(2))} percent.
          </li>
        </ul>
      )}
    </details>
  )
}
