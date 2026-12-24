import {
  planckDetectorCelsius,
  planckDetectorTimesColder,
  planckFluctuationMicroK,
  PLANCK_HFI,
  PLANCK_LFI,
  solarDipoleMilliK,
  SZ_TRANSITION_GHZ,
} from '../physics/techniqueToolbox'
import { Card, heading, Label, Links, paragraph, UsedBy } from './ToolboxCard'
import {
  DrawingBullet,
  drawingBulletCaption,
  DrawingComponents,
  drawingComponentsCaption,
  DrawingDeformable,
  drawingDeformableCaption,
  DrawingNestedMirrors,
  drawingNestedMirrorsCaption,
  DrawingPlanckDetectors,
  drawingPlanckDetectorsCaption,
  DrawingSz,
  drawingSzCaption,
} from './ToolboxChapterPictures4'

// Our Eyes in Space, Chapter 10 ("The Toolbox"), build step 6: families 9 to 12 (the oldest light, X-ray tricks, putting two kinds of evidence together, the craft inside the telescope).
// See docs/experiments/our-eyes-in-space/chapter-10-toolbox.md. All wording is Claude's DRAFT of 2026-12-24, for the owner's approval (CLAUDE.md §28.1).
// Every pairing of a telescope with a technique comes from `techniqueToolbox.ts` (through `UsedBy`); the numbers come from the same module (Chapter 3's figures for Planck).

const familyHeading = { ...heading, fontSize: '1.15rem', marginTop: '2rem' } as const

export function ToolboxFamiliesThree() {
  return (
    <>
      {/* ---------------- 9. The oldest light ---------------- */}
      <h4 id="toolbox-oldest-light" style={familyHeading}>
        9. The oldest light
      </h4>
      <p style={paragraph}>
        The oldest light we can see is the cosmic microwave background (Chapter 3): faint, cold microwaves from the early universe. Planck, which was built to map it, used tools that are quite unlike those of a camera. (Planck finished its observing in 2013.)
      </p>

      <Card id="microwave-detectors" title="Radiometers and bolometers: two ways to catch microwaves">
        <p style={paragraph}>
          <Label>What it is.</Label>
          Two kinds of detector for microwaves. A <strong>radiometer</strong> is a tuned receiver, like a radio. A <strong>bolometer</strong> measures how much a wave warms a tiny absorber, as a thermometer would.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          A car radio picks a station by tuning to its frequency. A thermometer left in the sun warms up, and by how much tells you how strong the sun is.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          ESA says that Planck’s low-frequency instrument is “an array of {PLANCK_LFI.receivers} tuned radio receivers”, covering {PLANCK_LFI.fromGHz} to {PLANCK_LFI.toGHz} gigahertz (GHz, billions of waves a second), and its high-frequency instrument is “an array of {PLANCK_HFI.bolometers} bolometric detectors”, covering {PLANCK_HFI.fromGHz} GHz to 1 terahertz (a thousand GHz). The bolometers were cooled to “about one-tenth of a degree above absolute zero”, which is {planckDetectorCelsius().toFixed(2)} °C, about {Math.round(planckDetectorTimesColder())} times colder than the 2.725 K sky (Chapter 3’s sum). That matters because the sky’s variations are, ESA says, “millionths of a degree” (one part in 100,000 of 2.725 K is about {planckFluctuationMicroK().toFixed(0)} millionths).
        </p>
        <DrawingPlanckDetectors />
        {drawingPlanckDetectorsCaption()}
        <UsedBy id="microwave-detectors" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          A sky seen at many frequencies can have its different glows told apart.
        </p>
        <Links items={[{ key: 'planckInstruments', finds: 'ESA’s page on Planck’s instruments' }]} />
      </Card>

      <Card id="polarisation" title="Polarisation mapping">
        <p style={paragraph}>
          <Label>What it is.</Label>
          Light is a wave, and a wave can vibrate in one direction more than others. Which way it vibrates is its <strong>polarisation</strong>. A polarisation map shows that direction across the sky.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          Polarised sunglasses cut the glare from a wet road: the glare is light that vibrates mostly one way, and the lenses block that way.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          ESA’s page on Planck’s instruments lists the sensitivity for “polarised intensity” of both the low- and the high-frequency instrument. That page is a table of figures and gives no plain description, so this card says only that Planck measured polarisation and does not explain how.
        </p>
        <UsedBy id="polarisation" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          It adds a second kind of map of the same sky.
        </p>
        <Links items={[{ key: 'planckPolarisation', finds: 'ESA’s page of figures for Planck’s instruments' }]} />
      </Card>

      <Card id="component-separation" title="Component separation: taking the sky apart">
        <p style={paragraph}>
          <Label>What it is.</Label>
          Computer methods that take apart the mixture of microwaves from the sky, to leave only the oldest light.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          Taking a steady hum out of a recording. If you know exactly what the hum sounds like, you can subtract it and keep the music.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          ESA’s Planck archive names four methods: Commander, NILC, SEVEM and SMICA. It says, for example, that SMICA “produces CMB maps by linearly combining Planck input channels with multipole-dependent weights”, that NILC is “a blind component separation method”, and that SEVEM uses “template fitting in real space”. This page’s plain account of why it can work is that the glow of dust and the other foregrounds changes with frequency in a different way from the oldest light, so many frequencies allow them to be told apart (Drawing 20).
        </p>
        <DrawingComponents />
        {drawingComponentsCaption()}
        <UsedBy id="component-separation" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          The cleaned map is what the study of the oldest light is read from.
        </p>
        <Links items={[{ key: 'planckComponents', finds: 'ESA’s archive page on Planck’s maps of the oldest light' }]} />
      </Card>

      <Card id="sz-clusters" title="Sunyaev-Zeldovich cluster detection">
        <p style={paragraph}>
          <Label>What it is.</Label>
          Finding clusters of galaxies by the mark that their hot gas leaves on the oldest light as it passes through.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          Warm air over a hot road makes the scene behind it shimmer. You can tell the warm air is there by what it does to the light, without seeing it.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          ESA says that the cluster gas’s interaction with the oldest light “imprints a distinctive signature on the CMB signal at various frequencies”: the light “appears fainter at low frequencies and brighter at high frequencies, with the transition value corresponding to {SZ_TRANSITION_GHZ} GHz”, and ESA calls the effect a way of detecting galaxy clusters “even at high redshift” (Drawing 21). This card gives no count of the clusters Planck found: ESA’s pages give only an early sample.
        </p>
        <DrawingSz />
        {drawingSzCaption()}
        <UsedBy id="sz-clusters" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          ESA says that it can find clusters even at high redshift, which means very far away.
        </p>
        <Links items={[{ key: 'planckSz', finds: 'ESA’s page on hunting for clusters with Planck' }]} />
      </Card>

      <Card id="dipole-calibration" title="Dipole calibration: a signal of known size">
        <p style={paragraph}>
          <Label>What it is.</Label>
          Using a signal whose size is known to set the scale of the detectors. The signal comes from our own motion through the oldest light, which makes the sky a little hotter in the direction we are moving towards and a little cooler behind us. That pattern is called a <strong>dipole</strong>.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          Driving through falling snow, more flakes strike the windscreen than the back window. How many more tells you how fast you are driving.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          ESA’s page says that “our calibration is based on a combination of the orbital dipole plus the solar dipole”, caused “respectively by the motion of the Planck spacecraft with respect to the Sun and by motion of the solar system with respect to the cosmic microwave background rest frame”, and that the solar dipole is “a signal of a few mK”, a few thousandths of a degree. An earlier chapter of this project (the Cosmology group’s chapter on the cosmic microwave background) puts it at about one part in 810 of 2.725 K, which is about {solarDipoleMilliK().toFixed(1)} thousandths of a degree.
        </p>
        <UsedBy id="dipole-calibration" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          It is far larger than the sky’s tiny variations and its size is known, so it sets the scale for measuring them.
        </p>
        <Links items={[{ key: 'planckDipole', finds: 'ESA’s page on how Planck was calibrated' }]} />
      </Card>

      {/* ---------------- 10. X-ray tricks ---------------- */}
      <h4 id="toolbox-xray" style={familyHeading}>
        10. X-ray tricks
      </h4>
      <p style={paragraph}>X-rays cannot be focused the way light is, so Chandra’s mirrors are built differently. Chandra’s instruments that split X-rays into a spectrum are in family 4.</p>

      <Card id="nested-mirrors" title="Nested X-ray mirrors">
        <p style={paragraph}>
          <Label>What it is.</Label>
          Mirrors for X-rays: long, nearly flat tubes, set so that X-rays just graze them, and nested one inside the other.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          A flat stone skipped across a pond bounces if it arrives at a shallow angle and sinks if it arrives steeply.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          Chandra’s page says that its telescope system “consists of four pairs of mirrors” and that “just as bullets ricochet when they hit a wall at a grazing angle, so too will X-rays ricochet off mirrors”. NASA’s Imagine the Universe page says that “if an X-ray just barely glances the surface of the mirror then it will be reflected, behaving just as an optical photon would”, that X-ray telescopes “use cylindrical mirrors and nest them, one inside the other”, and that the result looks “a bit like an onion” (Drawing 22). The phrase “grazing incidence” is NASA Imagine’s, not Chandra’s.
        </p>
        <DrawingNestedMirrors />
        {drawingNestedMirrorsCaption()}
        <UsedBy id="nested-mirrors" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          It is what lets an X-ray telescope make a sharp image at all, which is the first step before any of Chandra’s instruments can measure what it sees.
        </p>
        <Links items={[{ key: 'chandraMirrors', finds: 'Chandra’s page on its mirrors' }, { key: 'nasaImagineXray', finds: 'NASA’s plain page on how X-ray telescopes work' }]} />
      </Card>

      {/* ---------------- 11. Putting two kinds of evidence together ---------------- */}
      <h4 id="toolbox-combining" style={familyHeading}>
        11. Putting two kinds of evidence together
      </h4>
      <p style={paragraph}>Some striking results come from setting one telescope’s picture beside another’s, or one kind of signal beside another’s.</p>

      <Card id="gas-vs-lensing" title="Hot gas against lensing mass: the Bullet Cluster">
        <p style={paragraph}>
          <Label>What it is.</Label>
          Two galaxy clusters that have collided, seen two ways at once: an X-ray picture of their hot gas, and a map of their mass made from how the mass bends the light of galaxies behind it.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          Two vans, each loaded with feathers and marbles, driven through each other. The marbles pass through; the feathers are slowed by the air and left behind in the middle.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          Chandra’s page of 30 June 2025 says that “Chandra used its X-ray vision to capture the hot gas that pervades both colliding clusters (pink)”, that Webb captured the galaxies in near-infrared light, and that “the blue represents the dark matter, which was precisely mapped by researchers with Webb’s detailed imaging”. It explains: “Dark matter is invisible to all telescopes since it does not emit, reflect, or absorb light. However, astronomers can map its location by studying how the light from background galaxies is warped by the gravity of material in the cluster through a process known as ‘gravitational lensing.’” The hot gas “was slowed by a drag force ... during the collision, separating it from the dark matter and the galaxies, which were observed to pass straight through each other” (Drawing 23). The page gives the cluster’s distance as about 3.7 billion light-years, and Chandra’s observation time as 140 hours. Chandra does not make the lensing map itself: it supplies the gas picture that the map is compared with.
        </p>
        <DrawingBullet />
        {drawingBulletCaption()}
        <UsedBy id="gas-vs-lensing" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          NASA’s page says that dark matter accounts for most of the total mass in the colliding clusters, and that most of the ordinary matter is the hot gas. Setting the gas picture beside the mass map shows where each one is.
        </p>
        <Links items={[{ key: 'chandraBullet', finds: 'Chandra’s page on the Bullet Cluster, with the two-telescope picture' }]} />
      </Card>

      <Card id="multi-messenger" title="Following up a gravitational-wave source">
        <p style={paragraph}>
          <Label>What it is.</Label>
          A detector of gravitational waves (ripples in space, from the Gravitational Waves group of this project) can tell that something happened, but only roughly where. Telescopes then search that patch of sky for light from the event.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          A smoke alarm tells you that there is a fire somewhere in the building. Going to look tells you where it is and what is burning.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          NASA’s page says that on 17 August 2017 LIGO and Virgo both detected gravitational waves from two neutron stars colliding, and that “within 12 hours observatories had identified the source of the event within the lenticular galaxy NGC 4993”. Hubble “observed the kilonova gradually fading over the course of six days”, in observations between 22 and 28 August. A kilonova is the flare that follows such a collision. NASA says that, with its visible and infrared sight, Hubble “examined the flare through its spectrum” and that this revealed “the motion and chemical composition of the kilonova’s aftermath”, and calls it “the first time the optical counterpart of a gravitational wave event was observed”. The page does not say when Hubble first looked.
        </p>
        <UsedBy id="multi-messenger" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          One signal says that it happened. The other says where and what it was.
        </p>
        <Links items={[{ key: 'hubbleKilonova', finds: 'NASA’s page on Hubble and the 2017 neutron-star collision' }]} />
      </Card>

      {/* ---------------- 12. The craft inside the telescope ---------------- */}
      <h4 id="toolbox-craft" style={familyHeading}>
        12. The craft inside the telescope
      </h4>
      <p style={paragraph}>A technique is of no use if the telescope itself is not good enough. These cards are about what is done inside a telescope to make it good enough.</p>

      <Card id="mirror-alignment" title="Aligning mirror segments">
        <p style={paragraph}>
          <Label>What it is.</Label>
          Webb’s big mirror is made of separate pieces (segments) that must be lined up so that they work as one smooth mirror.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          A jigsaw puzzle laid out on a table: every piece has to sit exactly level with its neighbours, or the picture is broken at every join.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          NASA’s page of 20 September 2017 describes the work done on the ground: “by analyzing the interference signal, engineers determine the mirror shape”, using a laser to measure the mirror. It says that the actuators that move the segments move them in steps “about 1/10,000th the diameter of a human hair”. This page describes testing on the ground and the actuators only; it does not describe how the mirror was lined up in orbit.
        </p>
        <UsedBy id="mirror-alignment" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          Light from all the segments has to arrive in step, or the picture blurs.
        </p>
        <Links items={[{ key: 'webbMirrors', finds: 'NASA’s page on aligning Webb’s mirror segments with light' }]} />
      </Card>

      <Card id="deformable-mirrors" title="Deformable mirrors">
        <p style={paragraph}>
          <Label>What it is.</Label>
          A thin mirror with many tiny pushers (actuators) under it, that can change its shape by tiny amounts to cancel small errors in the light.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          A funhouse mirror bends your reflection. A deformable mirror is bent on purpose to cancel a flaw in the opposite way.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          NASA says that Roman’s Coronagraph Instrument includes “self-flexing mirrors” and, in the page on direct imaging, that deformable mirrors “help counteract small imperfections that reduce image quality”. The page on the coronagraph describes two such mirrors with thousands of actuators (Drawing 24). Roman’s coronagraph is a technology demonstration, so its use is planned.
        </p>
        <DrawingDeformable />
        {drawingDeformableCaption()}
        <UsedBy id="deformable-mirrors" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          A coronagraph needs the light to be very clean, so that almost all of the star’s glare can be blocked.
        </p>
        <Links items={[{ key: 'romanCoronagraph', finds: 'NASA’s page on Roman’s Coronagraph Instrument' }, { key: 'romanDirectImaging', finds: 'NASA’s page on how Roman will image planets' }]} />
      </Card>

      <Card id="cooled-detectors" title="Cooled detectors">
        <p style={paragraph}>
          <Label>What it is.</Label>
          Holding a detector at a very low temperature, so that its own warmth does not drown the faint signal.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          It is hard to hear a whisper in a noisy room. Quieten the room and the whisper becomes clear. A cold detector is a quiet room.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          ESA says that Planck’s high-frequency detectors were cooled to about one-tenth of a degree above absolute zero ({planckDetectorCelsius().toFixed(2)} °C), roughly {Math.round(planckDetectorTimesColder())} times colder than the sky itself (Chapter 3). This page’s plain reason: a detector that is warmer than the signal it measures would glow brighter than the signal. Chapter 3 gives the stages that were used to reach the low temperature.
        </p>
        <UsedBy id="cooled-detectors" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          It is what allows a signal of a few millionths of a degree to be measured at all.
        </p>
        <Links items={[{ key: 'planckInstruments', finds: 'ESA’s page on Planck’s instruments and their cooling' }]} />
      </Card>
    </>
  )
}
