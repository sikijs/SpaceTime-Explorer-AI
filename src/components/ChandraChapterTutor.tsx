import { useState } from 'react'
import {
  ANGLE_CHOICES,
  BAND_KEV,
  BOLTZMANN_EV_PER_K,
  chandraNumbers,
  CHANDRA_TECH,
  CLUSTER_GAS_K,
  CLUSTER_RANGE_K,
  coneCheckDeg,
  CORONA_K,
  ENERGY_CHOICES,
  exitAngleDeg,
  FOCAL_LENGTH_M,
  halfMileWidthMm,
  HARVARD_SHARPER_TIMES,
  markGuesses,
  NASA_SHARPER_TIMES,
  SHELLS,
  shellGrazingAngleDeg,
  type AngleChoiceId,
  visibleLightEnergyKeV,
  type EnergyChoiceId,
} from '../physics/chandraChapter'
import { ChandraChapterFieldGuide } from './ChandraChapterFieldGuide'
import { degreesText, keVText, lowerFirst, millionsText } from './ChandraChapterPictures'

// Our Eyes in Space, Chapter 2 (Chandra): Part 4, the tutor. The wording is Claude's DRAFT of 2026-12-21, for the owner's approval (CLAUDE.md §28.1). Three typed questions (observe, compare with the predictions,
// one conceptual question), then the explanation, which marks both guesses first. Every number comes from the physics module (chandraChapter.ts), never typed in by hand (CLAUDE.md §9). The predictions are marked
// only in the explanation (CLAUDE.md §12, §13). The tutor says what is known and what is not (the link between temperature and photon energy, and the angle rule, are this page's own; two sharpness figures disagree)
// and gives no verdict between sources. The field guide (ChandraChapterFieldGuide.tsx) follows the explanation.

type TutorStep = 'observe' | 'compare' | 'conceptual' | 'explained'

interface ChandraChapterTutorProps {
  energyGuess: EnergyChoiceId | null
  angleGuess: AngleChoiceId | null
  onExplained?: () => void
  // For render tests only: start at a later step so that the explanation can be checked without clicking through the questions.
  initialStep?: TutorStep
}

const paragraphStyle = { marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' } as const
const withCommas = (x: number) => Math.round(x).toLocaleString('en-US')

export function ChandraChapterTutor({ energyGuess, angleGuess, onExplained, initialStep = 'observe' }: ChandraChapterTutorProps) {
  const [tutorStep, setTutorStep] = useState<TutorStep>(initialStep)
  const [responseInput, setResponseInput] = useState('')

  const handleContinue = () => {
    if (responseInput.trim() === '') return
    if (tutorStep === 'observe') setTutorStep('compare')
    else if (tutorStep === 'compare') setTutorStep('conceptual')
    else if (tutorStep === 'conceptual') {
      setTutorStep('explained')
      onExplained?.()
    }
    setResponseInput('')
  }
  const isResponseEmpty = responseInput.trim() === ''

  const n = chandraNumbers()
  const marks = markGuesses(energyGuess, angleGuess)
  const label = (choices: readonly { id: string; label: string }[], id: string | null) => (id === null ? 'nothing' : lowerFirst(choices.find((c) => c.id === id)!.label))
  const outer = SHELLS[0]
  const radius = outer.diameterM / 2
  const [coneLow, coneHigh] = coneCheckDeg(1)
  const exit = exitAngleDeg(radius)

  return (
    <div style={{ marginTop: '2rem', padding: '1.5rem', border: '1px solid #d9e8f5', borderRadius: '8px', backgroundColor: '#f0f7ff' }} data-testid="chandra-tutor">
      <h2 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.125rem', color: '#0066cc' }}>Let's reflect on what you observed</h2>
      {(tutorStep === 'observe' || tutorStep === 'compare' || tutorStep === 'conceptual') && (
        <div>
          {tutorStep === 'observe' && (
            <>
              <p style={paragraphStyle}>
                Look at <strong>Picture 1</strong>: where does the cyan diamond sit on the scale, and what is it measuring? Where are the two grey diamonds, and what do they stand for? Then look at <strong>Picture 2</strong>: where does the cyan diamond sit, and where is the grey one?
              </p>
              <p style={paragraphStyle}>Tell me what you see, in your own words. There is no wrong answer here.</p>
            </>
          )}
          {tutorStep === 'compare' && (
            <>
              <p style={paragraphStyle}>Now bring your guesses back. They are drawn in white on the real pictures, so you can see each guess next to the real numbers.</p>
              <ul style={{ ...paragraphStyle, paddingLeft: '1.25rem' }}>
                <li>
                  <strong>The white arrow and the box “YOUR GUESS (Prediction 1)” in Picture 1</strong> is your guess for the energy of a typical X-ray photon from gas at 50 million degrees. How does it sit beside the cyan diamond and the cyan band?
                </li>
                <li>
                  <strong>The white arrow and the box “YOUR GUESS (Prediction 2)” in Picture 2</strong> is your guess for the angle at which X-rays meet the outermost mirror. How does it sit beside the cyan diamond, and beside the grey one at 90 degrees?
                </li>
              </ul>
              <p style={paragraphStyle}>
                Then check <strong>Table 1</strong>, which shows your guesses in brackets on the rows that carry the real numbers. Did anything surprise you? I won’t say yet whether your guesses were close, so tell me what you notice first.
              </p>
            </>
          )}
          {tutorStep === 'conceptual' && (
            <>
              <p style={paragraphStyle}>
                One last question before the explanation. A friend says: <strong>“Why not make Chandra’s mirror a big dish, like the one on Hubble, and point it at the sky?”</strong> What would go wrong with X-rays, and what do you think Chandra’s designers did instead?
              </p>
              <p style={paragraphStyle}>Make a guess, even if you are not sure. You can look at Drawing B in Part 2 for a hint about the shape they chose.</p>
            </>
          )}
          <textarea
            value={responseInput}
            onChange={(e) => setResponseInput(e.target.value)}
            placeholder="Type your thoughts here..."
            style={{ width: '100%', minHeight: '100px', padding: '0.75rem', fontSize: '0.875rem', border: '1px solid #ccc', borderRadius: '4px', fontFamily: 'inherit', resize: 'vertical' }}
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
          {/* The predictions are marked here, in the explanation, and nowhere earlier, so the learner reasons first (CLAUDE.md §12). */}
          <p style={paragraphStyle}>
            <strong>Your predictions.</strong> For Prediction 1 you answered <em>{label(ENERGY_CHOICES, marks.energy.guess)} per photon</em>. The rule E ≈ kT gives {keVText(n.clusterEnergyKeV)}, which is nearest to <em>{label(ENERGY_CHOICES, marks.energy.answer)}</em>, so{' '}
            {marks.energy.matched ? 'your prediction matched.' : 'your prediction did not match.'} For Prediction 2 you answered <em>{label(ANGLE_CHOICES, marks.angle.guess)}</em>. The rule gives {degreesText(n.outerShellAngleDeg)}, which is nearest to <em>{label(ANGLE_CHOICES, marks.angle.answer)}</em>, so{' '}
            {marks.angle.matched ? 'your prediction matched.' : 'your prediction did not match.'} Nothing here is graded.
          </p>
          <p style={paragraphStyle}>
            <strong>1. What gives off X-rays.</strong> The Chandra X-ray Center puts it this way: the speed of the particles sets a limit on the energy of the light they give off, and the speed is also a measure of temperature. So the hotter the gas, the more energetic its light. Think of a piece of metal in a fire: it glows dull red, then
            orange, then white as it gets hotter (this comparison is this page’s own). For a number, this page uses the rule E ≈ kT: the temperature times a constant, k = {(BOLTZMANN_EV_PER_K * 1e5).toFixed(3)} × 10⁻⁵ electron-volts per kelvin. For gas at {millionsText(CLUSTER_GAS_K)} degrees, that is 8.617 × 10⁻⁵ × 50,000,000 = {withCommas(n.clusterEnergyKeV * 1000)} eV,
            which is {keVText(n.clusterEnergyKeV)}. A photon of green light carries about 2 eV, so an X-ray photon from this gas carries about {withCommas(n.clusterEnergyKeV / visibleLightEnergyKeV())} times as much. No official page states this link between temperature and energy; it is standard physics and a rule of thumb for one typical number, not a prediction of the whole spread of energies.
          </p>
          <p style={paragraphStyle}>
            <strong>2. The gas that outweighs the galaxies.</strong> In a cluster of galaxies, the Chandra X-ray Center says, there are vast clouds of gas at {CLUSTER_RANGE_K.min / 1e6} to {CLUSTER_RANGE_K.max / 1e6} million degrees that no optical telescope can see, and the hot gas holds more mass than all the galaxies in the cluster. By the rule, that gas gives photons of {keVText(n.clusterEnergyLowKeV)} to{' '}
            {keVText(n.clusterEnergyHighKeV)}, inside the {BAND_KEV.min} to {BAND_KEV.max} keV band that Chandra’s main camera is built for. The Sun’s corona, at about {millionsText(CORONA_K)} degrees, would give {keVText(n.coronaEnergyKeV)}, a little below the band (and the Center says it is too close and bright for Chandra). What this says about dark matter is the
            subject of later chapters, and this one does not claim it.
          </p>
          <p style={paragraphStyle}>
            <strong>3. Why X-rays need barrels.</strong> The Chandra X-ray Center says X-ray photons penetrate into an ordinary mirror in much the same way that bullets slam into a wall. A bullet that hits a wall head-on goes in; one that hits at a grazing angle ricochets, and so do X-rays. So Chandra’s mirrors are lined up nearly parallel to the incoming X-rays, and the X-rays skim along the inside of
            them. That makes them look more like glass barrels than the familiar dish shape.
          </p>
          <p style={paragraphStyle}>
            <strong>4. The angle, worked out.</strong> The rule is angle ≈ r ÷ 4f. For the outermost shell, r = {outer.diameterM} ÷ 2 = {radius} m and f = {FOCAL_LENGTH_M} m, so r ÷ 4f = {radius} ÷ {(4 * FOCAL_LENGTH_M).toFixed(2)} = {(radius / (4 * FOCAL_LENGTH_M)).toFixed(4)} radians, which is {degreesText(n.outerShellAngleDeg)}: about {Math.round(n.headOnRatio)} times shallower than a head-on beam. The four nested shells
            are narrower and so meet the X-rays at shallower angles still: {SHELLS.map((s) => degreesText(shellGrazingAngleDeg(s.id))).join(', ')}. Yet they all bring their X-rays to the same focus, {FOCAL_LENGTH_M} m away. By the law of reflection (standard physics, not from a page), an X-ray that glances off a surface is turned by twice its angle to the surface. A front mirror and a back mirror each do that,
            which turns the ray by about four times the grazing angle in all: for the outermost shell, {exit.toFixed(2)} degrees toward the axis. That fits the guide’s published exit-cone angles for this shell, {(coneLow * 4).toFixed(2)} and {(coneHigh * 4).toFixed(2)} degrees, and the cross-check in Table 1 (the cone angles divided by four, {coneLow.toFixed(3)} to {coneHigh.toFixed(3)}, against {n.outerShellAngleDeg.toFixed(3)}). The
            division by four, and the step from two reflections to “four times”, are this page’s own reading of the guide’s numbers: the guide gives the cone angles and does not say them in these words, and no page says why each pair has two mirrors.
          </p>
          <p style={paragraphStyle}>
            <strong>5. About the question you were asked.</strong> A big dish would face the X-rays head-on, and head-on X-rays go into the mirror instead of bouncing, so a dish would catch almost none of them. Chandra’s designers lined the mirrors up nearly along the beam instead, and nested four pairs, one inside another, so that the X-rays caught by each add up at the same focus. Seen from the front, each barrel’s wall is only a thin ring, so
            the mirrors’ effective area, the area that actually catches X-rays, is small beside their width: {CHANDRA_TECH.effectiveAreaCm2At1keV} cm² for X-rays of 1 keV, less than one sheet of A4 paper (the ring picture is this page’s own explanation; the figure is from the Center’s specifications page, revised 2008).
          </p>
          <p style={paragraphStyle}>
            <strong>6. The price of sharpness.</strong> NASA says the mirrors were polished to the smoothness of a few atoms: imagine making the surface of the Earth so smooth that the highest mountain was less than two metres tall. They are also lined up to about 1.3 micrometres along their length. The result is a sharpness of 0.5 arcsecond, which the Center compares to reading a newspaper from half a mile away. At half a mile, 0.5 arcsecond spans{' '}
            {halfMileWidthMm().toFixed(2)} mm; the pages do not say how big the print is, so this page does not compare the two. The Center also says Chandra’s images are “twenty-five times sharper than the best previous X-ray telescope”, while NASA’s page says “eight times greater resolution”. That is {HARVARD_SHARPER_TIMES} against {NASA_SHARPER_TIMES}; neither page says which telescope it compares with, and this page does not know why they differ.
          </p>
          <p style={paragraphStyle}>
            <strong>7. How sure are we?</strong> The temperatures, the shell widths, the focal length and the cone angles are the pages’ own. The link between temperature and energy is a rule of thumb that this page worked out. The angle rule is an approximation, checked against the guide’s cone angles by this page’s own division by four. The band comes from a page revised in 2008. The pages were read through a tool that summarises pages,
            so exact wording should be checked on the pages, and parts of the guide’s chapters on the instruments reached the reader only as a summary.
          </p>
          <p style={{ ...paragraphStyle, marginBottom: 0 }}>
            <strong>8. Where next?</strong> The next chapter looks at Planck, a telescope for microwaves: the faint glow left over from the early universe, and why its detectors had to be cooled to a tenth of a degree above absolute zero.
          </p>
          <ChandraChapterFieldGuide />
        </div>
      )}
    </div>
  )
}
