import type { ReactNode } from 'react'

// Gravity and Curved Spacetime 1 to 9, opening hooks (2020-12-20 draft wording approved by the owner on 2026-12-20): a boxed callout in the
// style of Cosmology 1 and Relativity 1 to 11 (title, two paragraphs, a source line). Each hook states real, sourced facts and nothing that
// answers its chapter's prediction (CLAUDE.md §12). Figures are quoted from the pages named in each source line.

function GravityHook({ testId, title, source, children }: { testId: string; title: string; source: string; children: ReactNode }) {
  return (
    <div
      data-testid={testId}
      style={{ borderLeft: '5px solid #d97706', background: 'rgba(217, 119, 6, 0.07)', borderRadius: '0 8px 8px 0', padding: '0.9rem 1.1rem', marginBottom: '1.25rem', color: 'var(--text)' }}
    >
      <p style={{ margin: '0 0 0.5rem', fontSize: '1.125rem', fontWeight: 'bold' }}>{title}</p>
      {children}
      <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>Where these facts come from: {source} As of December 2026.</p>
    </div>
  )
}

const p = { margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.6 } as const

export function EquivalenceHook() {
  return (
    <GravityHook
      testId="equivalence-hook"
      title="A hammer, a feather and a TV camera"
      source="NASA&rsquo;s Apollo 15 feather-drop page (NSSDC) and CNES&rsquo;s MICROSCOPE page."
    >
      <p style={p}>
        During the last minutes of their third moonwalk, Apollo 15&rsquo;s commander David Scott held a 1.32-kilogram aluminum hammer and a
        0.03-kilogram falcon feather at about the same height and let go of both at once, in front of the TV camera.
      </p>
      <p style={p}>
        Years later, a satellite called MICROSCOPE, launched on 25 April 2016, ran a far more careful version of the same kind of test, with two
        metal weights and a precision CNES gives as about one part in a million billion. Make your guess first, then watch.
      </p>
    </GravityHook>
  )
}

export function TimeDilationHook() {
  return (
    <GravityHook
      testId="gravity-time-hook"
      title="Clocks a pencil tip apart"
      source="NIST&rsquo;s 2010 news release on aluminum-ion clocks and JILA&rsquo;s February 2022 release."
    >
      <p style={p}>
        In 2010, NIST physicists put two atomic clocks about 33 centimetres, roughly a foot, apart in height and compared them. In 2022, JILA
        scientists went much further: they compared two parts of a single cloud of about 100,000 ultracold strontium atoms, separated by just a
        millimetre, the width of a sharp pencil tip.
      </p>
      <p style={p}>Why would anyone build clocks this precise to compare places so close together? You will guess what they were looking for.</p>
    </GravityHook>
  )
}

export function TidalHook() {
  return (
    <GravityHook testId="tidal-hook" title="A comet that came back in pieces" source="NASA&rsquo;s page on Comet Shoemaker-Levy 9.">
      <p style={p}>
        In July 1992 a comet passed close to Jupiter. When it was photographed on 18 March 1993 by Carolyn and Gene Shoemaker and David Levy, it had
        become more than 20 pieces. From 16 to 22 July 1994 those pieces hit Jupiter one after another, sending up plumes 2,000 to 3,000
        kilometres high.
      </p>
      <p style={p}>This chapter looks at something much smaller than a comet and a planet: two balls dropped side by side. You will guess what they do.</p>
    </GravityHook>
  )
}

export function CurvedSpacetimeHook() {
  return (
    <GravityHook testId="curved-spacetime-hook" title="Spheres smoother than anything" source="the Stanford Gravity Probe B mission page.">
      <p style={p}>
        NASA&rsquo;s Gravity Probe B flew 642 kilometres above the Earth carrying gyroscope spheres. Their roundness had to be within 50 nanometres,
        and the team achieved less than 10.
      </p>
      <p style={p}>
        The mission was built to test ideas about space itself. In this chapter you will not need a spacecraft, only two travelers walking in
        straight lines.
      </p>
    </GravityHook>
  )
}

export function CurvatureSourceHook() {
  return (
    <GravityHook testId="curvature-source-hook" title="One heavyweight" source="NASA&rsquo;s Sun facts page (updated September 2026).">
      <p style={p}>
        NASA says the Sun holds 99.8 percent of the mass of our whole Solar System, and it would take more than 330,000 Earths to match it.
      </p>
      <p style={p}>
        That is a lot more than a planet. Does it matter, for what space and clocks do near an object? You will change two things in this chapter,
        how much stuff there is and how far away you are, and guess first.
      </p>
    </GravityHook>
  )
}

export function OrbitHook() {
  return (
    <GravityHook
      testId="orbit-hook"
      title="Five miles every second"
      source="NASA&rsquo;s International Space Station facts and figures page (updated July 2024)."
    >
      <p style={p}>
        NASA says the International Space Station travels at five miles per second. In 24 hours it makes 16 orbits of the Earth, so the crew pass
        through 16 sunrises and 16 sunsets. People have lived on board without a break since November 2000.
      </p>
      <p style={p}>Something moving that fast does not fly off into space, and it does not drop to the ground. Why? You will guess first.</p>
    </GravityHook>
  )
}

export function BlackHoleHook() {
  return (
    <GravityHook
      testId="black-hole-hook"
      title="A shadow 40 billion kilometres wide"
      source="ESO&rsquo;s releases eso1907 (April 2019) and eso2208 (May 2022)."
    >
      <p style={p}>
        On 10 April 2019, the Event Horizon Telescope collaboration showed the first picture of a black hole. It sits at the centre of the galaxy
        M87, 55 million light-years away, and has a mass 6.5 billion times that of the Sun. The dark shadow in the picture is just under 40 billion
        kilometres across.
      </p>
      <p style={p}>
        Three years later it did the same for the black hole in our own galaxy, about 27,000 light-years away. What is a black hole, to leave a
        shadow like that? You will guess first.
      </p>
    </GravityHook>
  )
}

export function LightBendingHook() {
  return (
    <GravityHook testId="light-bending-hook" title="29 May 1919" source="Royal Museums Greenwich&rsquo;s page on the 1919 eclipse.">
      <p style={p}>
        On 29 May 1919 there was a total eclipse of the Sun. Arthur Eddington organised two groups of astronomers, one on the northern coast of
        Brazil and one just off the west coast of Africa, to photograph the stars around the darkened Sun.
      </p>
      <p style={p}>
        They wanted to see whether those stars would appear in a different place from where they sit in the night sky. You will guess what the real
        universe does.
      </p>
    </GravityHook>
  )
}

export function GpsClocksHook() {
  return (
    <GravityHook testId="gps-clocks-hook" title="Two satellites in the wrong orbits" source="ESA&rsquo;s December 2018 page on the Galileo satellites.">
      <p style={p}>
        In 2014, a malfunctioning upper stage of a Soyuz rocket left two Galileo navigation satellites, 5 and 6, in the wrong orbits. Their orbits
        stayed stretched out of shape, so each satellite climbs and falls about 8,500 kilometres twice a day.
      </p>
      <p style={p}>
        It was a launch failure, but scientists found a use for it. This chapter uses the clocks on real navigation satellites to show why. (These
        two were Galileo satellites, Europe&rsquo;s system, not GPS.)
      </p>
    </GravityHook>
  )
}
