import { ExternalLink } from './Experiment8'

// Relativity of Time and Motion, Experiment 11, added detail, interface part 1: the "Going further" list, shown only after the tutor has explained
// (docs/audit/relativity-of-time-and-motion/11-enrichment-draft-wording.md, section 4; approved 2026-12-08, "all defaults"). The two Pittsburgh pages
// moved here from the list above Part 1 because "Special Relativity Simultaneity" says outright that two signals arrive at the midpoint together while
// observers disagree. Each entry says what it is. Read on 2026-12-08 through summarising tools; Mattingly about a third; Salgado's abstract only (its PDF
// could not be read, so it is not cited for how the axes lean). NOT linked: Lorentz 1904 (a scan that could not be read), Giacomini's review (used for the
// history, named in the source note, not linked), Kostelecky and Russell (abstract only), Fermilab and APS (HTTP 403), CERN's Yellow Report (unreadable).
export const GOING_FURTHER_LINKS = [
  {
    href: 'https://sites.pitt.edu/~jdnorton/teaching/HPS_0410/chapters/spacetime_rel_sim/index.html',
    label: 'John Norton, "Spacetime and the Relativity of Simultaneity"',
    what: 'about fifteen diagrams of a moving observer’s tilted "same moment" lines, with everyday comparisons such as maps turned to different directions. A university course chapter (University of Pittsburgh, "Einstein for Everyone"), updated 2024; it says outright where the light signals meet.',
  },
  {
    href: 'https://sites.pitt.edu/~jdnorton/teaching/HPS_0410/chapters/Special_relativity_rel_sim/index.html',
    label: 'John Norton, "Special Relativity Simultaneity"',
    what: 'a thought experiment with light flashes and observers on a platform, with scans of Einstein’s 1905 paper. A university course chapter, updated 2024; it says outright that two signals can arrive at the midpoint together while observers disagree about whether the events were simultaneous.',
  },
  {
    href: 'https://www.fourmilab.ch/etexts/einstein/specrel/www/',
    label: 'Einstein, 1905, "On the Electrodynamics of Moving Bodies" (section 3 is the Lorentz transformation)',
    what: 'the rule as Einstein first derived it, in his own words. A paper: heavy, with long formulas. Its section 3 is called "Theory of the Transformation of Co-ordinates and Times from a Stationary System to another System in Uniform Motion of Translation Relatively to the Former". (Fourmilab’s copy, which says it is in the public domain.)',
  },
  {
    href: 'https://en.wikisource.org/wiki/Space_and_Time_(Saha)',
    label: 'Minkowski, 1908, "Space and Time" (Saha’s English translation)',
    what: 'the lecture that first drew space and time together on one diagram, and the source of the sentence at the top of this page. A paper (a translation, 1920). Heavy.',
  },
  {
    href: 'https://ar5iv.labs.arxiv.org/html/1409.7951',
    label: 'Botermann and others, 2014, "Test of time dilation using stored Li+ ions as clocks at relativistic speed"',
    what: 'lithium ions racing round a ring at about a third of the speed of light, used to test the time part of the rule. A paper (Physical Review Letters). I read its abstract and result: the ions agreed with the rule to within (1.5 ± 2.3) parts in a billion.',
  },
  {
    href: 'https://idw-online.de/en/news239308',
    label: 'Max Planck Institute for Nuclear Physics, 2007 press release (a repost on idw-online)',
    what: 'an earlier ring test, with ions at up to 6.5 percent of the speed of light, and its ancestor, the 1938 Ives and Stilwell experiment. A press release, reposted by a news service and not on the institute’s own site.',
  },
  {
    href: 'https://case.edu/ech/articles/m/michelson-morley-experiment',
    label: 'Case Western Reserve University, Encyclopedia of Cleveland History: "Michelson-Morley experiment"',
    what: 'the 1887 experiment that found no sign of the Earth’s motion through a light-carrying "aether". An encyclopedia entry (updated October 2024), not a page from a space agency.',
  },
  {
    href: 'https://ar5iv.arxiv.org/html/gr-qc/0502097',
    label: 'Mattingly, 2005, "Modern Tests of Lorentz Invariance" (Living Reviews in Relativity)',
    what: 'a survey of how the rule has been tested in atoms, particles and astronomy. A review for specialists; I read about a third of it.',
  },
  {
    href: 'https://arxiv.org/abs/1111.7254',
    label: 'Salgado, "Relativity on Rotated Graph Paper"',
    what: 'how to read a spacetime diagram by counting boxes on graph paper turned 45 degrees. A paper (American Journal of Physics, 2016); I read only its abstract.',
  },
]

export function GoingFurther11() {
  return (
    <div style={{ margin: '1.5rem 0 0', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
      <p style={{ marginTop: 0, marginBottom: '0.25rem' }}>
        <strong>Going further.</strong> These pages come after the tutor&rsquo;s explanation because some of them say outright what the block&rsquo;s clocks
        show. Each says what it is. Checked on 8 December 2026. They open in a new tab.
      </p>
      <ul style={{ marginTop: 0, marginBottom: '0.5rem', paddingLeft: '1.25rem' }}>
        {GOING_FURTHER_LINKS.map((link) => (
          <li key={link.href}>
            <ExternalLink href={link.href}>{link.label}</ExternalLink> &mdash; {link.what}
          </li>
        ))}
      </ul>
      <p style={{ marginTop: 0, marginBottom: 0 }}>
        <strong>Not linked:</strong> Lorentz&rsquo;s own 1904 paper (its English text is a scan that could not be read) and the other pages searched. No
        plain page from NASA, ESA, CERN, Fermilab, NIST or LIGO that explains the Lorentz transformation itself was found; Einstein Online is the closest
        official source.
      </p>
    </div>
  )
}
